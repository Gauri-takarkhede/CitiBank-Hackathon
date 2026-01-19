const express = require("express");
const router = express.Router();
const plaidClient = require("./plaidClient");

// TEMP storage (replace with DB later)
let ACCESS_TOKEN = null;

/* 1️⃣ Create Link Token */
router.post("/create-link-token", async (req, res) => {
  const response = await plaidClient.linkTokenCreate({
    user: { client_user_id: "user-1" },
    client_name: "My Fintech App",
    products: ["auth", "transactions", "identity"],
    country_codes: ["US"],
    language: "en",
  });

  res.json(response.data);
});

/* 2️⃣ Exchange Public Token */
router.post("/exchange-public-token", async (req, res) => {
  const { public_token } = req.body;

  const response = await plaidClient.itemPublicTokenExchange({
    public_token,
  });

  ACCESS_TOKEN = response.data.access_token;
  res.json({ status: "linked" });
});

/* 3️⃣ Get Accounts */
router.get("/accounts", async (req, res) => {
  const response = await plaidClient.accountsGet({
    access_token: ACCESS_TOKEN,
  });
  res.json(response.data.accounts);
});

/* 4️⃣ Get Transactions */
router.get("/transactions", async (req, res) => {
  const response = await plaidClient.transactionsGet({
    access_token: ACCESS_TOKEN,
    start_date: "2023-01-01",
    end_date: "2025-12-31",
  });
  res.json(response.data.transactions);
});

/* 5️⃣ Get Identity */
router.get("/identity", async (req, res) => {
  const response = await plaidClient.identityGet({
    access_token: ACCESS_TOKEN,
  });
  res.json(response.data.accounts);
});

router.post("/sandbox/public-token", async (req, res) => {
  const response = await plaidClient.sandboxPublicTokenCreate({
    institution_id: "ins_109508", // Sandbox Bank
    initial_products: ["transactions", "auth", "identity"],
  });
  console.log(response.data);

  res.json(response.data);
});

module.exports = router;
