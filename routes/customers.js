const express = require("express");
const router = express.Router();
const redis = require("../utils/redisClient");

/**
 * Ingest customers (pub-sub)
 */
router.post("/", async (req, res) => {
  try {
    const { name, email, city, totalSpend, visits } = req.body;
    if (!name || !email) return res.status(400).json({ error: "Missing fields" });

    await redis.xAdd("customers_stream", "*", { name, email, city, totalSpend, visits });
    res.status(202).json({ message: "Customer queued" });
  } catch (err) {
    res.status(500).json({ error: "Failed" });
  }
});

module.exports = router;
