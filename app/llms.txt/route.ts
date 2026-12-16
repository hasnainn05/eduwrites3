// /llms.txt: a summary of EduWrites for AI assistants (see lib/llms.ts).
import { llmsText } from "@/lib/llms";

// Includes the current prices from Admin > Pricing.
export const dynamic = "force-dynamic";

export const GET = () => llmsText(false);
