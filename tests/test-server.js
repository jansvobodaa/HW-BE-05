const express = require("express");
const mongoose = require("mongoose");
const ShoppingList = require("../models/shoppingList");
const shoppingListsRouter = require("../routes/shoppingLists");
const authMiddleware = require("../middleware/auth");

const app = express();
app.use(express.json());

// 1. TEST DB
mongoose.connect("mongodb://localhost:27017/shoppinglists_test");
console.log("TEST-SERVER: Connected to shoppinglists_test");

// 2. DEBUG DATA
mongoose.connection.on('connected', async () => {
  const count = await ShoppingList.countDocuments();
  console.log("TEST-SERVER: DB má", count, "dokumentů");
});

// 3. TEST AUTH
app.use((req, res, next) => {
  console.log("TEST-SERVER: FAKE auth");
  req.user = { id: "test-user-123" }; 
  next();
});

// 4. ROUTER
app.use("/shoppingLists", shoppingListsRouter);

module.exports = app;
