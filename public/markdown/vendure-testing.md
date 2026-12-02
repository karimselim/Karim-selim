# Vendure Testing

*QA automation*

UI and API test suite for an e-commerce storefront, run in CI.

- **68** tests passing in CI
- **19** spec files: 10 UI, 9 API
- **15** bugs logged in the shop

## The problem

An online store has to keep working while it changes: browsing, sorting, product pages, accounts and the cart. Checking that by hand after every change is slow, so I built an automated suite that covers each flow at the UI level and at the API level.

## What I tested

- Products: listing, sorting in both directions, navigation to a product page, including boundary values.
- Consistency: the product card and the product details page must show the same data.
- Data quality: an API check that reports which products are missing required fields.
- Accounts: sign up, login, forgot password and a saved login session, at UI and API level.
- Cart and checkout, and the GraphQL API, with negative auth cases.

## Tools

- Playwright
- TypeScript
- Page Object Model
- Typed API clients
- Fixtures
- GitHub Actions

The CI workflow starts a fresh Vendure shop with a storefront, seeds a test user and runs the whole suite in a real browser. Along the way I logged 15 bugs in the shop: 1 Critical, 4 High, 4 Medium and 6 Low.

## Bugs found along the way

- **Critical**: Login works without a password in API testing
- **High**: Same email can sign up many times
- **High**: Password of 8 spaces accepted
- **High**: Fields documented as required can be skipped. Many required fields, like the password, can be left out of the request.
- **Medium**: Add to cart works again during the success message. Clicking the button while the success message shows adds the product again.
- **Medium**: Search cannot be reset. To see all products again you have to go back to the products page.
- **Low**: Price returned with two extra zeros. A price of 15 comes back as 1500 from the API. The UI shows 15.00.

## Links

- [Repository](https://github.com/karimselim/Vendure-Testing)
- [UI tests](https://github.com/karimselim/Vendure-Testing/tree/main/tests/ui)
- [API tests](https://github.com/karimselim/Vendure-Testing/tree/main/tests/api)
