import { saveAdTracking } from "@/lib/metaCapi";
import { NextResponse } from "next/server";
import { getUserFromToken, handle, unauthorized } from "@/lib/auth";
import { getPrices } from "@/lib/pricingStore";
import { MAX_FILE_MB, addOrderFile, checkUpload, createOrder, findOrderByClientRef, getOrder, setPaymentChoice, type OrderOut } from "@/lib/orders";
import { checkoutUrlFor } from "@/lib/payments";
import { linkOrderToLead } from "@/lib/leads";
import { stripeEnabled } from "@/lib/stripe";
import { bankAccountFor, getBankSettings } from "@/lib/bankTransfer";
import { sendNewOrderEmails } from "@/lib/orderEmails";
import { afterResponse } from "@/lib/db";
import { currencyForRequest } from "@/lib/currency";
import { apiText, requestLang } from "@/lib/i18n/server";
import { fill } from "@/lib/i18n/format";
import { PAPER_TYPES, asSpacing, spacingFactor, MAX_PAGES, WORDS_PER_PAGE, calculatePrice, deadlineFactorForHours, wordsFor, type OrderType } from "@/lib/orderPricing";

const text = (fd: FormData, key: string, max = 200) => {
  const v = fd.get(key);
  return typeof v === "string" && v.trim() ? v.trim().slice(0, max) : undefined;
};

/**
 * With Stripe on, the order is saved as "unpaid" and the reply carries a
 * Stripe Checkout link; it counts as placed (emails and all) once paid.
 * Without Stripe, it is placed straight away as before.
 */
async function reply(req: Request, order: OrderOut | null, status: number, fresh = false) {
  if (!order || order.status !== "unpaid") return NextResponse.json(order, { status });
  // Bank transfer: the profile shows the account details and takes the receipt.
  if (order.paymentChoice === "bank_transfer") return NextResponse.json({ ...order, bankTransfer: true }, { status });
  try {
    const checkoutUrl = await checkoutUrlFor(order, new URL(req.url).origin, fresh);
    return NextResponse.json({ ...((checkoutUrl ? order : await getOrder(order._id)) ?? order), checkoutUrl }, { status });
  } catch (err) {
    console.error("Stripe checkout failed:", err instanceof Error ? err.message : err);
    // The order is saved; the student can pay from their profile.
    return NextResponse.json({ ...order, checkoutUrl: null, checkoutError: true }, { status });
  }
}

/** Place an order. The student must be signed in with a verified email. */
export const POST = handle(async (req: Request) => {
  const m = apiText(req);
  const user = await getUserFromToken();
  if (!user) return unauthorized();
  if (!user.emailVerified) {
    return NextResponse.json(
      { message: m.verifyFirst, needsVerification: true },
      { status: 403 },
    );
  }

  const fd = await req.formData();
  const clientRef = text(fd, "clientRef", 64);
  // Independent lookups at once (each is a round trip to the database).
  const [existing, { prices }, bankSettings] = await Promise.all([
    clientRef ? findOrderByClientRef(user.id, clientRef) : Promise.resolve(null),
    getPrices(),
    getBankSettings(),
  ]);

  // How to pay: bank transfer if chosen (and offered in this currency), else
  // card through Stripe; with neither switched on, the order is placed as is.
  const currency = currencyForRequest(req);
  const bankOn = Boolean(bankAccountFor(bankSettings, currency));
  const cardOn = stripeEnabled();
  const paymentChoice =
    bankOn && (fd.get("paymentMethod") === "bank" || !cardOn) ? "bank_transfer" : cardOn ? "card" : undefined;

  // The same checkout again (a retry after a dropped connection, or the
  // student came back from Stripe and clicked again): return that order,
  // with the way to pay they picked this time, instead of making a duplicate.
  if (existing) {
    const prev = await getOrder(existing);
    if (prev?.status === "unpaid" && paymentChoice && prev.paymentChoice !== paymentChoice) {
      await setPaymentChoice(existing, paymentChoice);
      return reply(req, await getOrder(existing), 200);
    }
    return reply(req, prev, 200);
  }
  const uploads = fd
    .getAll("attachment")
    .map(checkUpload)
    .filter((f) => f !== null);
  const tooBig = uploads.find((f) => typeof f === "string");
  if (tooBig) return NextResponse.json({ message: fill(m.fileTooBig, { n: MAX_FILE_MB }) }, { status: 400 });
  if (uploads.length > 10) return NextResponse.json({ message: m.tooManyFiles }, { status: 400 });

  // Recompute the price on the server; never trust a price from the browser.
  const orderType: OrderType = fd.get("orderType") === "editing" ? "editing" : "writing";
  const academicLevel = text(fd, "academicLevel", 40) ?? "undergraduate";
  // Older pages send singleSpaced=true|false instead of spacing.
  const spacing = asSpacing(fd.get("spacing") ?? (fd.get("singleSpaced") === "true" ? "single" : "double"));
  const wordCount = Math.min(Math.max(Math.round(Number(fd.get("wordCount")) || 0), 0), wordsFor(MAX_PAGES, "single"));
  const writerTier = text(fd, "writerTier", 20) ?? "standard";
  const references = Math.min(Math.max(Math.round(Number(fd.get("references")) || 0), 0), 500);
  const citationStyle = text(fd, "citationStyle", 40) ?? "any";

  const deadlineDate = new Date(String(fd.get("deadline") ?? ""));
  if (Number.isNaN(deadlineDate.getTime()) || deadlineDate.getTime() < Date.now()) {
    return NextResponse.json({ message: m.deadlinePast }, { status: 400 });
  }
  const hoursLeft = Math.max((deadlineDate.getTime() - Date.now()) / 3_600_000, 1);
  const perPageWords = WORDS_PER_PAGE * spacingFactor(spacing);
  const pages = Math.max(1, Math.round(wordCount / perPageWords) || 1);
  const { price } = calculatePrice({
    type: orderType,
    level: academicLevel,
    pages,
    spacing,
    deadlineFactor: deadlineFactorForHours(hoursLeft),
    writerTier,
    prices,
    // Data analysis is a package price (see lib/orderPricing.ts).
    dataAnalysis: text(fd, "serviceType", 60) === "data-analysis",
    hours: hoursLeft,
    // The paper type is stored by its English label (see OrderForm).
    paper: PAPER_TYPES.writing.find((t) => t.label === text(fd, "paperType", 120))?.value,
  });

  let id: string;
  try {
    id = await createOrder({
      userId: user.id,
      clientRef,
      fullName: user.row.name,
      email: user.row.email,
      whatsapp: text(fd, "whatsapp", 40),
      service: text(fd, "serviceType", 60),
      orderType,
    currency,
    locale: requestLang(req),
      packageType: text(fd, "packageType", 60),
      wordCount,
      deadline: deadlineDate.toISOString(),
      budget: price,
      academicLevel,
      language: text(fd, "language", 60),
      subject: text(fd, "subject", 120),
      subjectDetail: text(fd, "subjectDetail", 150),
      paperType: text(fd, "paperType", 120),
      references,
      citationStyle,
      writerTier,
      description: text(fd, "description", 20_000),
      status: paymentChoice ? "unpaid" : "pending",
      paymentChoice,
    });
  } catch (err) {
    // Two copies of the same checkout arrived at once: return the first.
    const again = clientRef ? await findOrderByClientRef(user.id, clientRef) : null;
    if (again) return reply(req, await getOrder(again), 200);
    throw err;
  }
  // Files go to storage side by side rather than one after another.
  await Promise.all([
    ...(uploads as File[]).map((file) => addOrderFile(id, "attachment", file)),
    saveAdTracking(id, fd, req),
  ]);

  const order = await getOrder(id);
  // CRM: if this person is a lead (same email or phone), mark it Ordered.
  if (order) await afterResponse(linkOrderToLead(order));
  // Paid straight away (no Stripe): emails go out after the reply, so the
  // student isn't kept waiting. With Stripe they go out once paid.
  if (order && order.status !== "unpaid") await afterResponse(sendNewOrderEmails(order));
  return reply(req, order, 201, true);
});
