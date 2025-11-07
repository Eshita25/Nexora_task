// db/mockData.js
let products = [
  { id: 1, name: "Wireless Mouse", price: 599 },
  { id: 2, name: "Bluetooth Keyboard", price: 1299 },
  { id: 3, name: "USB-C Charger", price: 799 },
  { id: 4, name: "Headphones", price: 1499 },
  { id: 5, name: "Laptop Stand", price: 999 },
  { id: 6, name: "HD Webcam", price: 1799 },
  { id: 7, name: "Headphones", price: 1499 },
  { id: 8, name: "Laptop Stand", price: 999 },
  { id: 9, name: "HD Webcam", price: 1799 },
  { id: 10, name: "Headphones", price: 1499 },
  { id: 11, name: "Laptop Stand", price: 999 },
  { id: 12, name: "HD Webcam", price: 1799 },
];

let cart = []; // { id, productId, name, price, qty }

module.exports = { products, cart };
