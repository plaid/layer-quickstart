const PLAID_ENV = (process.env.PLAID_ENV || "sandbox").toLowerCase();
import { PlaidClient, PlaidEnvironment } from "plaid";

const PLAID_ENVIRONMENTS = {
  sandbox: PlaidEnvironment.Sandbox,
  production: PlaidEnvironment.Production,
};

// The client sends requests to production when no environment is set, so
// fail fast on an unknown PLAID_ENV.
if (!Object.hasOwn(PLAID_ENVIRONMENTS, PLAID_ENV)) {
  throw new Error(`Unknown PLAID_ENV '${PLAID_ENV}'`);
}

// Set up the Plaid client library
const plaidClient = new PlaidClient({
  environment: PLAID_ENVIRONMENTS[PLAID_ENV],
  clientId: process.env.PLAID_CLIENT_ID,
  secret: process.env.PLAID_SECRET,
  version: "2020-09-14",
});

export default plaidClient;
