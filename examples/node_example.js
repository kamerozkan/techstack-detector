// Run techstack-detector on Apify and print the results. npm install apify-client
import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });
const input = {
  "urls": [
    "stripe.com",
    "shopify.com",
    "webflow.com"
  ],
  "maxItems": 10,
  "includeMeta": true
};
const run = await client.actor('kamerozkan/techstack-detector').call(input);
const { items } = await client.dataset(run.defaultDatasetId).listItems();
console.log(items);
