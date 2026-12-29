import { NextResponse } from "next/server";
import { getGenSessionActor } from "./lib/gen-auth";
import { allowArmenia, allowGenWrite, genHeaders, regionDenied, renderPrivacyNotice } from "./lib/gen-policy";
import { applySecurityHeaders } from "./lib/security";
import privacyNotice from "./features/privacy.html";
import genAccount from "./features/gen/account.html";
import genDesktop from "./public/gen/index.html";
import genMobile from "./public/gen/mobile.html";
import genStats from "./public/gen/mobile-stats.html";
import genBackup from "./public/gen/backup.html";
import genAbout from "./public/gen/mobile-about.html";
import genAuthor from "./public/gen/mobile-author.html";
import genContact from "./public/gen/mobile-contact.html";
import genHelp from "./public/gen/mobile-help.html";

function isHttpsRequest(request) {
  const proto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim();
  return proto === "https" || request.nextUrl.protocol === "https:";
}

function getHostname(request) {
  const raw = request.headers.get("x-forwarded-host") || request.headers.get("host") || request.nextUrl.hostname || "";
  return raw.split(",")[0].trim().toLowerCase().split(":")[0];
}

export function proxy(request) {
  const { pathname } = request.nextUrl;
  const hostname = getHostname(request);
  const isDev = process.env.NODE_ENV === "development";

  // Keep privacy notice accessible
  if (["/privacy", "/privacy/", "/gen/privacy.html"].includes(pathname)) {
    const headers = new Headers({ "Content-Type": "text/html; charset=utf-8" });
    applySecurityHeaders(headers, { isHttps: isHttpsRequest(request), hostname });
    genHeaders(headers);
    const html = renderPrivacyNotice(
      privacyNotice,
      process.env.ROYALARM_OPERATOR_NAME,
      process.env.ROYALARM_OPERATOR_ADDRESS,
      process.env.ROYALARM_PRIVACY_EMAIL,
    );
    return new Response(request.method === "HEAD" ? null : html, { headers });
  }

  // Enforce Armenia-only access in production (or when behind Cloudflare headers)
  const enforceGeo = process.env.GEN_DISABLE_GEO_CHECK !== "1";
  if (enforceGeo && !allowArmenia(request.headers, isDev)) {
    return regionDenied(pathname.startsWith("/api/"), request.method === "HEAD");
  }

  if (pathname === "/robots.txt") {
    return new Response("User-agent: *\nDisallow: /\n", {
      headers: {
        "content-type": "text/plain; charset=utf-8",
        "cache-control": "public, max-age=3600",
        "x-robots-tag": "noindex, nofollow",
      },
    });
  }

  // Protect API mutations
  if (/^\/api\/gen(?:\/|$)/i.test(pathname)) {
    if (!allowGenWrite(request)) {
      return NextResponse.json(
        { ok: false, error: "Անթույլատրելի հարցման աղբյուր։" },
        { status: 403, headers: genHeaders(new Headers()) },
      );
    }
    const response = NextResponse.next();
    genHeaders(response.headers);
    return response;
  }

  // Legacy gate.html bookmark -> /login
  if (pathname === "/gate.html" || pathname === "/gen/gate.html") {
    const dest = request.nextUrl.clone();
    dest.pathname = "/login";
    return NextResponse.redirect(dest, 302);
  }

  const infoMap = {
    "/mobile-about.html": genAbout,
    "/gen/mobile-about.html": genAbout,
    "/mobile-author.html": genAuthor,
    "/gen/mobile-author.html": genAuthor,
    "/mobile-contact.html": genContact,
    "/gen/mobile-contact.html": genContact,
    "/mobile-help.html": genHelp,
    "/gen/mobile-help.html": genHelp,
  };
  if (infoMap[pathname]) {
    const headers = new Headers({
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "public, max-age=300",
      "X-Robots-Tag": "noindex, nofollow",
    });
    applySecurityHeaders(headers, { isHttps: isHttpsRequest(request), hostname });
    genHeaders(headers);
    return new Response(request.method === "HEAD" ? null : infoMap[pathname], { headers });
  }

  const desktop = ["/", "/gen", "/gen/", "/index.html", "/gen/index.html"].includes(pathname);
  const share = pathname === "/share" || pathname === "/gen/share";
  const mobile = pathname === "/mobile.html" || pathname === "/gen/mobile.html";
  const login = pathname === "/login" || pathname === "/gen/login";
  const register = pathname === "/register" || pathname === "/gen/register";
  const forgot = pathname === "/forgot-password" || pathname === "/gen/forgot-password";
  const reset = pathname === "/reset-password" || pathname === "/gen/reset-password";
  const stats = pathname === "/mobile-stats.html" || pathname === "/gen/mobile-stats.html";
  const backup = pathname === "/backup.html" || pathname === "/gen/backup.html";

  if (desktop || share || mobile || login || register || forgot || reset || stats || backup) {
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response(null, { status: 405, headers: { Allow: "GET, HEAD" } });
    }
    const authenticated = !!getGenSessionActor(request);
    let html = genAccount;
    if (share) {
      html = genDesktop;
    } else if (login) {
      html = genAccount.replace(/data-view="(?:login|register)"/, 'data-view="login"')
        .replace(/<title>(?:Գրանցում|Մուտք)/, "<title>Մուտք");
    } else if (register) {
      html = genAccount.replace(/data-view="(?:login|register)"/, 'data-view="register"')
        .replace(/<title>(?:Գրանցում|Մուտք)/, "<title>Գրանցում");
    } else if (forgot) {
      html = genAccount.replace(/data-view="(?:login|register)"/, 'data-view="forgot"')
        .replace(/<title>(?:Գրանցում|Մուտք)/, "<title>Վերականգնում");
    } else if (reset) {
      html = genAccount.replace(/data-view="(?:login|register)"/, 'data-view="reset"')
        .replace(/<title>(?:Գրանցում|Մուտք)/, "<title>Նոր գաղտնաբառ");
    } else if (authenticated && !register) {
      if (mobile) html = genMobile;
      else if (stats) html = genStats;
      else if (backup) html = genBackup;
      else html = genDesktop;
    }
    const headers = new Headers({
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "private, no-store",
      Vary: "Cookie",
      "X-Robots-Tag": "noindex, nofollow",
    });
    applySecurityHeaders(headers, { isHttps: isHttpsRequest(request), hostname });
    genHeaders(headers);
    return new Response(request.method === "HEAD" ? null : html, { headers });
  }

  if (pathname.startsWith("/gen/")) {
    const res = NextResponse.next();
    if (pathname.endsWith(".html")) genHeaders(res.headers);
    res.headers.set("X-Robots-Tag", "noindex, nofollow");
    return res;
  }

  const destination = request.nextUrl.clone();
  if (pathname === "/manifest.webmanifest") {
    destination.pathname = "/gen/manifest.webmanifest";
  } else if (pathname === "/sw.js") {
    destination.pathname = "/gen/sw.js";
  } else if (!pathname.startsWith("/api") && !pathname.startsWith("/_next")) {
    destination.pathname = `/gen${pathname}`;
  }

  const res = NextResponse.rewrite(destination);
  if (destination.pathname.endsWith(".html")) genHeaders(res.headers);
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  if (pathname === "/sw.js") {
    res.headers.set("Service-Worker-Allowed", "/gen/");
  }
  return res;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon\\.ico).*)"],
};
