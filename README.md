# Techstack Detector - Website Technology and CMS Lookup

Detect website technology stacks in bulk without login or API keys. Identify 150+ CMS, ecommerce, frontend, CDN, analytics, CRM, payment, and chat tools from HTTP headers, cookies, meta tags, and HTML for lead enrichment and B2B research.

**[Run it on Apify Store](https://apify.com/kamerozkan/techstack-detector)**: no servers, no proxies to manage, results as JSON, CSV or Excel, or straight into your app through the API.

## Why use it

- Runs in the cloud on [Apify](https://apify.com/kamerozkan/techstack-detector); start it from the browser, the API, a schedule, or tools like Make, n8n and Zapier.
- Pay only for results. The current price and plan discounts are always on the [Store page](https://apify.com/kamerozkan/techstack-detector).
- Cap the cost of any run with the maximum cost per run setting.

## Quick start

1. Open the [Actor page](https://apify.com/kamerozkan/techstack-detector) and click **Try for free**.
2. Paste an input like the one below and click **Start**.
3. Download the dataset or read it over the API.

```json
{
  "urls": [
    "stripe.com",
    "shopify.com",
    "webflow.com"
  ],
  "maxItems": 10,
  "includeMeta": true
}
```

## Use it from code

Python ([examples/python_example.py](examples/python_example.py)), Node.js ([examples/node_example.js](examples/node_example.js)) and cURL ([examples/curl.sh](examples/curl.sh)) examples are in the `examples` folder. All of them need an [Apify API token](https://console.apify.com/settings/integrations).

## Use in n8n & Make

- **n8n:** Import [integrations/n8n-workflow.json](integrations/n8n-workflow.json) directly into your n8n workspace, set your `APIFY_TOKEN` environment variable (or Bearer token header), and click **Execute Workflow**.
- **Make / Zapier:** Call the Apify **Run an Actor** module with Actor ID `kamerozkan/techstack-detector` and the JSON input above, or POST to `https://api.apify.com/v2/acts/kamerozkan~techstack-detector/run-sync-get-dataset-items`.

## Use with AI Agents (Apify MCP)

This Actor works with Claude Desktop, Cursor, Windsurf and any MCP-compatible AI agent through the official [Apify MCP Server](https://mcp.apify.com). Copy [integrations/mcp-config.json](integrations/mcp-config.json) into your MCP client configuration and replace `YOUR_APIFY_TOKEN` with your token.

## Sample output

Real rows from a recent run, with any contact details masked. Full sample: [sample-output.json](sample-output.json).

```json
[
  {
    "inputUrl": "gymshark.com",
    "finalUrl": "https://us.checkout.gymshark.com/",
    "domain": "us.checkout.gymshark.com",
    "statusCode": 200,
    "responseTimeMs": 199,
    "blocked": false,
    "technologyCount": 4,
    "technologies": [
      "Bazaarvoice",
      "Cloudflare",
      "Shop Pay",
      "Shopify"
    ],
    "categories": {
      "CDN & Hosting": [
        "Cloudflare"
      ],
      "Ecommerce": [
        "Shopify"
      ],
      "Payments": [
        "Shop Pay"
      ],
      "Reviews": [
        "Bazaarvoice"
      ]
    },
    "cms": [],
    "ecommerce": [
      "Shopify"
    ],
    "frontend": [],
    "cdn": [
      "Cloudflare"
    ],
    "analytics": [],
    "marketing": [],
    "payments": [
      "Shop Pay"
    ],
    "chat": [],
    "detectedDetails": [
      {
        "name": "Cloudflare",
        "category": "CDN & Hosting",
        "version": null,
        "confidence": 100,
        "evidence": [
          "header:cf-ray",
          "header:server"
        ]
      },
      {
        "name": "Shopify",
        "category": "Ecommerce",
        "version": null,
        "confidence": 100,
        "evidence": [
          "header:powered-by",
          "cookie:_shopify_analytics",
          "html"
        ]
      },
      {
        "name": "Shop Pay",
        "category": "Payments",
        "version": null,
        "confidence": 80,
        "evidence": [
          "html"
        ]
      },
      {
        "name": "Bazaarvoice",
        "category": "Reviews",
        "version": null,
        "confidence": 80,
        "evidence": [
          "html"
        ]
      }
    ],
    "hasSsl": true,
    "server": "cloudflare",
    "generator": null,
    "checkedAt": "2026-12-03T06:19:17.591191+00:00",
    "pageTitle": null,
    "metaDescription": null,
    "language": null,
    "socialLinks": {}
  }
]
```

## Support

Found a problem or need a field? Open an issue on the [Actor's Issues tab](https://apify.com/kamerozkan/techstack-detector/issues) and include your run link.

---
This repository holds usage examples and sample data. The Actor itself runs on Apify.
