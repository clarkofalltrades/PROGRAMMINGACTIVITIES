const PRICES = { coffee: 250, tea: 180, mug: 320 };
const ITEM_NAMES = { coffee: "Coffee beans", tea: "Loose-leaf tea", mug: "Ceramic mug" };
const DELIVERY_FEES = { pickup: 0, standard: 50, express: 120 };
const GIFT_WRAP_FEE = 30;
const MIN_QTY = 1;
const MAX_QTY = 20;
const EXPRESS_MAX_QTY = 10;
const BULK_QTY = 10;     // 10% discount from this quantity up and more
const BULK_RATE = 0.10;

const form = document.getElementById("orderForm");
const successBox = document.getElementById("success");
const errorBox = document.getElementById("errorBox");
const errorList = document.getElementById("errorList");

const peso = (n) => "PHP " + n.toLocaleString("en-PH", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

form.addEventListener("submit", function (event) {
  event.preventDefault();

  // In this part it reads and convert values from the form and trims the text values
  const name = document.getElementById("customerName").value.trim();
  const item = document.getElementById("item").value;
  const qtyText = document.getElementById("quantity").value.trim();
  const quantity = qtyText === "" ? NaN : Number(qtyText);
  const checkedRadio = form.querySelector('input[name="delivery"]:checked');
  const delivery = checkedRadio ? checkedRadio.value : "";
  const giftWrap = document.getElementById("giftWrap").checked;
  const confirmed = document.getElementById("confirm").checked;

  // Validation: in here we check for errors and build an array of error messages
  const errors = [];
  if (name === "") errors.push("Customer name is required.");
  if (item === "") errors.push("Choose an item.");
  if (delivery === "") errors.push("Choose a delivery method.");
  if (!confirmed) errors.push("Confirm that your order details are correct.");

  if (qtyText === "") {
    errors.push("Quantity is required.");
  } else if (Number.isNaN(quantity) || !Number.isInteger(quantity)) {
    errors.push("Quantity must be a whole number.");
  } else if (quantity < MIN_QTY || quantity > MAX_QTY) {
    errors.push("Quantity must be between " + MIN_QTY + " and " + MAX_QTY + ".");
  }

  // Selection condition: express delivery only for small orders
  if (delivery === "express" && quantity > EXPRESS_MAX_QTY) {
    errors.push("Express delivery is only available for " + EXPRESS_MAX_QTY + " items or fewer.");
  }

  // Show result
  successBox.hidden = true;
  errorBox.hidden = true;
  errorList.innerHTML = "";

  if (errors.length > 0) {
    errors.forEach(function (msg) {
      const li = document.createElement("li");
      li.textContent = msg;
      errorList.appendChild(li);
    });
    errorBox.hidden = false;
    return;
  }

  // Computed result
  const subtotal = PRICES[item] * quantity;
  const discount = quantity >= BULK_QTY ? subtotal * BULK_RATE : 0;
  const total = subtotal - discount + DELIVERY_FEES[delivery] + (giftWrap ? GIFT_WRAP_FEE : 0);

  successBox.innerHTML = "";
  const msg = document.createElement("p");
  msg.textContent = "Thank you, " + name + "! Your order for " + quantity + " x " + ITEM_NAMES[item] +
    " (" + delivery + ", " + (giftWrap ? "gift wrapped" : "no gift wrap") + ") was placed.";
  const totalLine = document.createElement("p");
  totalLine.className = "total";
  totalLine.textContent = "Total: " + peso(total) + (discount > 0 ? " (includes 10% bulk discount)" : "");
  successBox.append(msg, totalLine);
  successBox.hidden = false;
  form.reset();
});