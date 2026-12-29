const HOST = "bariqfirjatullah.my.id";

const worker = {
  /**
   * Mengalihkan www dan http ke https://bariqfirjatullah.my.id.
   *
   * @param {Request} request
   * @param {{ ASSETS: { fetch: typeof fetch } }} env
   */
  fetch(request, env) {
    const url = new URL(request.url);
    // cf-visitor hanya dikirim oleh edge Cloudflare, jadi `wrangler dev` tidak ikut dialihkan.
    const isHttp = request.headers.get("cf-visitor")?.includes('"http"');
    if (url.hostname === `www.${HOST}` || isHttp) {
      return Response.redirect(`https://${HOST}${url.pathname}${url.search}`, 301);
    }
    return env.ASSETS.fetch(request);
  },
};

export default worker;
