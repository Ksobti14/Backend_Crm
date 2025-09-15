const redis = require("../utils/redisClient");
const Customer = require("../models/Customer");

async function consumeCustomers() {
  while (true) {
    const response = await redis.xRead(
      { key: "customers_stream", id: "0" },
      { BLOCK: 5000, COUNT: 1 }
    );

    if (response) {
      const [stream] = response;
      const [id, fields] = stream.messages[0];
      await Customer.create(fields);
      console.log("✅ Customer saved:", fields);
    }
  }
}

consumeCustomers();
