// /llms-full.txt: everything in llms.txt plus every service page's details
// and the full text of every guide (see lib/llms.ts).
import { llmsText } from "@/lib/llms";

export const dynamic = "force-dynamic";

export const GET = () => llmsText(true);
