const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const Razorpay = require("razorpay");

const app = express();
app.use(cors());
app.use(express.json());

// 🔥 Razorpay LIVE Keys
const razorpay = new Razorpay({
  key_id: "rzp_live_YOUR_KEY",
  key_secret: "YOUR_SECRET"
});

// 🔥 MySQL (Cloud DB)
const db = mysql.createConnection({
  host: "YOUR_DB_HOST",
  user: "YOUR_DB_USER",
  password: "YOUR_DB_PASSWORD",
  database: "food_order"
});

db.connect(err => {
  if (err) console.log(err);
  else console.log("✅ DB Connected");
});


// ✅ CREATE ORDER (Razorpay)
app.post("/create-order", async (req, res) => {
  const { amount } = req.body;

  const options = {
    amount: amount * 100,
    currency: "INR",
    receipt: "order_" + Date.now()
  };

  try {
    const order = await razorpay.orders.create(options);
    res.json(order);
  } catch (err) {
    res.status(500).send(err);
  }
});


// ✅ SAVE ORDER (ALL PAYMENTS)
app.post("/save-order", (req, res) => {
  const { orderId, items, total, method } = req.body;

  const sql = `
    INSERT INTO orders (order_id, items, total, payment_method)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [orderId, JSON.stringify(items), total, method],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ success: true });
    }
  );
});

app.listen(3000, () => console.log("Server running"));