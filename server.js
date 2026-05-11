const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
<<<<<<< HEAD
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");

const app = express();
const PORT = 3000;

// ✅ Middleware
app.use(cors());
app.use(express.json());
// ✅ Default route → login page
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "login.html"));
});

// ✅ Serve frontend files
app.use(express.static(path.join(__dirname, "public")));



// 🔥 Create HTTP server + Socket.IO
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" }
});

// 🔌 Socket Connection
io.on("connection", (socket) => {
  console.log("⚡ User connected:", socket.id);

  socket.on("disconnect", () => {
    console.log("❌ User disconnected");
  });
});

// 🗄️ MySQL Connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Mohankrishna@1",
  database: "food_order"
});

db.connect((err) => {
  if (err) {
    console.error("❌ MySQL Connection Error:", err);
  } else {
    console.log("✅ Connected to MySQL database!");
=======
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
>>>>>>> 7cdb9c57b0fc501c642668c38e9700793f1387ef
  }
});


<<<<<<< HEAD
// ===============================
// ✅ SAVE ORDER
// ===============================
app.post("/save-order", (req, res) => {
  const { orderId, items, total, method } = req.body;
  const customerName = "Mohan";

  if (!orderId || !items || !total || !method) {
    return res.status(400).json({ message: "❌ Missing required fields" });
  }

  const orderSql = `
    INSERT INTO orders (order_id, customer_name, payment_method, total)
    VALUES (?, ?, ?, ?)
  `;

  db.query(orderSql, [orderId, customerName, method, total], (err) => {
    if (err) {
      console.error("❌ Order Insert Error:", err);
      return res.status(500).json({ message: "❌ Order insert failed" });
    }

    const itemSql = `
      INSERT INTO order_items (order_id, item_name, price, quantity)
      VALUES (?, ?, ?, ?)
    `;

    items.forEach(item => {
      db.query(itemSql, [
        orderId,
        item.name,
        item.price,
        item.qty
      ], (err) => {
        if (err) console.error("❌ Item Insert Error:", err);
      });
    });

    res.json({ message: "✅ Order saved successfully!", orderId });
  });
});


// ===============================
// ✅ GET ALL ORDERS (ADMIN)
// ===============================
app.get("/get-orders", (req, res) => {
  const sql = `
    SELECT 
      o.order_id,
      o.customer_name,
      o.payment_method,
      o.total,
      o.status,
      o.created_at,
      i.item_name,
      i.quantity,
      i.price
    FROM orders o
    JOIN order_items i ON o.order_id = i.order_id
    ORDER BY o.created_at DESC
  `;

  db.query(sql, (err, results) => {
    if (err) {
      console.error("❌ DB Error:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.json(results);
  });
});


// ===============================
// ✅ UPDATE ORDER STATUS (REAL-TIME)
// ===============================
app.post("/update-status", (req, res) => {
  const { orderId, status } = req.body;

  if (!orderId || !status) {
    return res.status(400).json({ message: "Missing data" });
  }

  const sql = "UPDATE orders SET status = ? WHERE order_id = ?";

  db.query(sql, [status, orderId], (err) => {
    if (err) {
      console.error("❌ Status Update Error:", err);
      return res.status(500).json({ error: "Status update failed" });
    }

    // 🔥 Real-time update
    io.emit("statusUpdated", { orderId, status });

    res.json({ message: "✅ Status updated successfully" });
  });
});


// ===============================
// ✅ GET SINGLE ORDER STATUS
// ===============================
app.get("/order-status/:orderId", (req, res) => {
  const { orderId } = req.params;

  const sql = "SELECT order_id, status FROM orders WHERE order_id = ?";

  db.query(sql, [orderId], (err, result) => {
    if (err) {
      console.error("❌ DB Error:", err);
      return res.status(500).json({ error: "DB Error" });
    }

    if (result.length === 0) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.json(result[0]);
  });
});


// ===============================
// 🚀 START SERVER
// ===============================
server.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
=======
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
>>>>>>> 7cdb9c57b0fc501c642668c38e9700793f1387ef
