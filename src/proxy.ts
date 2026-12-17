import { NextResponse, type NextRequest } from "next/server";

/**
 * One app, two sites.
 * - experiences.xanemedia.consulting (and experiences.localhost in dev) is served
 *   from the internal /experiences/* routes.
 * - On the main domain, /experiences/* redirects to the subdomain, so each page
 *   has exactly one public address.
 */
const EXP_PREFIX = "/experiences";

export function proxy(request: NextRequest) {
  const host = (request.headers.get("host") ?? "").toLowerCase();
  const { pathname, search } = request.nextUrl;
  // xane-experiences.vercel.app is the preview address for Experiences before the real domain is live.
  const isExperiencesHost = host.startsWith("experiences.") || host.startsWith("xane-experiences.");

  if (isExperiencesHost) {
    if (pathname.startsWith(EXP_PREFIX)) {
      // Keep one address: strip the internal prefix.
      const clean = pathname.slice(EXP_PREFIX.length) || "/";
      return NextResponse.redirect(new URL(clean + search, request.url), 308);
    }
    const url = request.nextUrl.clone();
    url.pathname = EXP_PREFIX + (pathname === "/" ? "" : pathname);
    return NextResponse.rewrite(url);
  }

  if (pathname === EXP_PREFIX || pathname.startsWith(EXP_PREFIX + "/")) {
    const isLocal = host.startsWith("localhost") || host.startsWith("127.0.0.1");
    const target = new URL(request.url);
    target.host = isLocal
      ? `experiences.${host}`
      : host.endsWith(".vercel.app")
        ? "xane-experiences.vercel.app"
        : "experiences.xanemedia.consulting";
    target.pathname = pathname.slice(EXP_PREFIX.length) || "/";
    return NextResponse.redirect(target, 308);
  }

  return NextResponse.next();
}

export const config = {
  // Skip Next internals, images and files with an extension.
  matcher: ["/((?!_next/|images/|favicon|robots.txt|sitemap.xml|.*\\.[a-zA-Z0-9]+$).*)"],
};
