// Serves the static site, with one canonical address per page:
// the bare domain goes to www, and old .html links go to clean URLs.
const CANONICAL_HOST = "www.virtouswomenofdestiny.org";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    let redirect = false;

    if (url.hostname === "virtouswomenofdestiny.org") {
      url.hostname = CANONICAL_HOST;
      redirect = true;
    }
    if (url.pathname.endsWith(".html")) {
      url.pathname = url.pathname === "/index.html" ? "/" : url.pathname.slice(0, -5);
      redirect = true;
    }
    if (redirect) return Response.redirect(url.toString(), 301);

    const response = await env.ASSETS.fetch(request);
    if (url.hostname.endsWith(".workers.dev")) {
      const copy = new Response(response.body, response);
      copy.headers.set("X-Robots-Tag", "noindex");
      return copy;
    }
    return response;
  },
};
