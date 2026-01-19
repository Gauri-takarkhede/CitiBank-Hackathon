require("dotenv").config();
const express = require("express");
const app = express();

app.use(express.json());

const plaidRoutes = require("./routes");
app.use("/api/plaid", plaidRoutes);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
