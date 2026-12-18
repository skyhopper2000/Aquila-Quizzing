// Cloudflare Worker entry point.
// Runs for requests that don't match a file in public/.
// `env` holds the bindings from wrangler.jsonc: env.DB (D1) and env.ASSETS (public/).

export default {
  async fetch(request, env): Promise<Response> {
    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<Env>;
