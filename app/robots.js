export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/questions?exam="],
        disallow: ["/api/", "/admin/", "/test/", "/report-issue/", "/questions?*"],
      },
      {
        userAgent: [
          "GPTBot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "ClaudeBot",
          "Claude-Web",
          "Google-Extended",
          "PerplexityBot",
          "Perplexity-User",
          "Applebot-Extended",
          "Meta-ExternalAgent",
          "DuckAssistBot",
          "Amazonbot",
          "cohere-ai",
          "facebookexternalhit",
        ],
        allow: [
          "/",
          "/questions?exam=",
          "/llms.txt",
          "/llms-full.txt",
          "/.well-known/ai-plugin.json",
          "/openapi.json",
          "/sitemap.xml",
          "/feed.xml",
        ],
        disallow: ["/api/", "/admin/", "/test/", "/report-issue/", "/questions?*"],
      },
      {
        userAgent: "Googlebot",
        allow: ["/", "/questions?exam="],
        disallow: ["/api/", "/admin/", "/test/", "/report-issue/", "/questions?*"],
      },
    ],
    sitemap: "https://question.maarula.in/sitemap.xml",
    host: "https://question.maarula.in",
  };
}
