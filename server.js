const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Temporary storage
let orders = [];
let riders = [];

// Home
app.get("/", (req, res) => {
    res.json({
        project: "Tomato Live",
        message: "Backend is running successfully"
    });
});

// Create Order
app.post("/api/orders", (req, res) => {
    const { customer_id, restaurant_id, total } = req.body;

    if (!customer_id || !restaurant_id || total == null) {
        return res.status(400).json({
            error: "Missing order details"
        });
    }

    const order = {
        id: String(orders.length + 1),
        customer_id,
        restaurant_id,
        total,
        status: "PLACED"
    };

    orders.push(order);
    res.status(201).json(order);
});

// Get All Orders
app.get("/api/orders", (req, res) => {
    res.json(orders);
});

// Get Order By ID
app.get("/api/orders/:id", (req, res) => {
    const order = orders.find(o => o.id === req.params.id);

    if (!order) {
        return res.status(404).json({
            error: "Order not found"
        });
    }

    res.json(order);
});

// Update Order Status
app.post("/api/orders/:id/status", (req, res) => {
    const order = orders.find(o => o.id === req.params.id);

    if (!order) {
        return res.status(404).json({
            error: "Order not found"
        });
    }

    const nextStatus = {
        PLACED: "ACCEPTED",
        ACCEPTED: "READY",
        READY: "PICKED_UP",
        PICKED_UP: "DELIVERED"
    };

    if (nextStatus[order.status] !== req.body.status) {
        return res.status(400).json({
            error: "Invalid status transition"
        });
    }

    order.status = req.body.status;
    res.json(order);
});

// Register Rider
app.post("/api/riders", (req, res) => {
    const rider = {
        id: String(riders.length + 1),
        name: req.body.name,
        capacity: req.body.capacity || 1,
        available: true
    };

    riders.push(rider);
    res.status(201).json(rider);
});

// Get Riders
app.get("/api/riders", (req, res) => {
    res.json(riders);
});

// Start Server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Tomato Live running on port ${PORT}`);
});