import { llmsTxt } from "@/lib/llms";

export const dynamic = "force-static";

/** /llms.txt (llmstxt.org): what Truss is, and a link with one line for every page. */
export function GET() {
  return new Response(llmsTxt(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
