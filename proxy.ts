import { NextResponse, type NextRequest } from "next/server";
import { BASE_URL } from "./lib/business";
import { isNegotiablePath, prefersMarkdown, renderMarkdownForPath } from "./lib/markdown";

const CANONICAL_HOSTS = new Set(["chelseyfanning.com"]);

const DISCOVERY_LINK_HEADER = `<${BASE_URL}/llms.txt>; rel="llms-txt", <${BASE_URL}/.well-known/agent.json>; rel="service-desc"`;

function isCanonicalHost(host: string | null): boolean {
  if (!host) return true;
  const bare = host.split(":")[0]?.toLowerCase() ?? "";
  return CANONICAL_HOSTS.has(bare);
}

export function proxy(request: NextRequest) {
  const host = request.headers.get("host")?.toLowerCase() ?? null;
  if (host?.split(":")[0] === "www.chelseyfanning.com") {
    const url = new URL(request.nextUrl.pathname + request.nextUrl.search, BASE_URL);
    return NextResponse.redirect(url, 301);
  }

  const { pathname } = request.nextUrl;
  const method = request.method;
  const negotiate = isNegotiablePath(pathname);

  if ((method === "GET" || method === "HEAD") && negotiate) {
    const wantsMd = pathname.endsWith(".md") || prefersMarkdown(request.headers.get("accept"));
    if (wantsMd) {
      const result = renderMarkdownForPath(pathname);
      const headers = new Headers({
        "Content-Type": "text/markdown; charset=utf-8",
        Vary: "Accept",
        Link: DISCOVERY_LINK_HEADER,
      });
      if (!isCanonicalHost(host)) {
        headers.set("X-Robots-Tag", "noindex, nofollow");
      }
      return new NextResponse(method === "HEAD" ? null : result.body, {
        status: result.status,
        headers,
      });
    }
  }

  const response = NextResponse.next();
  if (negotiate) {
    response.headers.set(
      "Vary",
      "rsc, next-router-state-tree, next-router-prefetch, next-router-segment-prefetch, Accept"
    );
    response.headers.set("Link", DISCOVERY_LINK_HEADER);
  }
  if (!isCanonicalHost(host)) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
