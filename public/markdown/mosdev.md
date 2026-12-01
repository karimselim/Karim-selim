# MOSDEV Admin Dashboard

*QA of a real product*

Quality for the admin dashboard of a company in the UAE, as the only tester.

- **300+** bugs reported across MOSDEV and Again Please
- **393** test cases across MOSDEV and Again Please

## The problem

MOSDEV is the admin dashboard of a company in the UAE. Staff use it to create products, assets and users, manage location information, scan many products at once, handle invoices and more. I was the only tester in the company and owned quality for it, and I took part in management meetings with the operations manager, the head of engineering and the CEO.

## What I tested

- Creating products, assets and users, and the forms behind them.
- Location information.
- Scanning many products.
- Invoices.
- Dashboard figures and the data returned by the backend.

## Tools

Jira

I wrote test cases for each feature, every one starting with "Verify ...". I reported bugs in Jira with steps to reproduce and screenshots, and re-tested each fix. The dashboard is a private tool behind a login, so there is no public link. Names, addresses and ticket numbers are left out on purpose.

## A selection of the bugs I reported

- **High**: Dashboard info icon fetches data using the wrong date range
- **Medium**: Zip/Postal Code field is missing in the returned brand data
- **Medium**: Max Capacity field allows the value 0 in the Assets creation form
- **Medium**: Required field can be skipped: form allows submission without Max. Packing Capacity
- **Low**: Inconsistent modal action button label between Profile, Brands, and Locations

