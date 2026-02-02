
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let inventory = [
  { id: 1, productName: "Notebook", category: "Stationery", price: 120, stock: 50 },
  { id: 2, productName: "Pen", category: "Stationery", price: 20, stock: 200 }
];

app.get("/api/inventory", (req, res) => {
  res.json(inventory);
});

app.get("/api/inventory/:id", (req, res) => {
  const item = inventory.find(p => p.id == req.params.id);
  res.json(item);
});

app.post("/api/inventory", (req, res) => {
  inventory.push(req.body);
  res.json({ message: "Product added" });
});

app.put("/api/inventory/:id", (req, res) => {
  res.json({ message: "Product updated" });
});

app.listen(5000, () => {
  console.log("Inventory backend running on http://localhost:5000");
});
