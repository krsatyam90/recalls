# US vehicle recall lookup

Search public NHTSA recall campaigns by vehicle make, model and year. Each result includes the campaign number, affected component, summary and remedy when available.

## Run locally

From the extracted repository, run `python serve.py` and open [the search page](http://127.0.0.1:8013). Enter the vehicle details and run the search. The lookup requires an internet connection and no API key.

Results apply to model-year campaigns. For an individual vehicle, confirm the VIN through [NHTSA](https://www.nhtsa.gov/recalls) or the manufacturer.

## Verify

Run `node test.cjs` with Node.js 20 or later. The tests use a simulated response to check query encoding, invalid responses and campaign display without calling the live service.
