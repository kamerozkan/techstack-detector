"""Run techstack-detector on Apify and print the results. pip install apify-client"""
import os

from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])
run_input = {'urls': ['stripe.com', 'shopify.com', 'webflow.com'], 'maxItems': 10, 'includeMeta': True}
run = client.actor("kamerozkan/techstack-detector").call(run_input=run_input)
for item in client.dataset(run["defaultDatasetId"]).iterate_items():
    print(item)
