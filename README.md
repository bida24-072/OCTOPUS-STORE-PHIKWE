# 🐙 Octopus Store - E-Commerce Website

A clean, modern, and fully responsive multi-page e-commerce website built for **Octopus**, a premium footwear and sports gear store based in **Selibe Phikwe, Botswana**. 

This project was built using pure HTML, CSS, and Vanilla JavaScript, taking layout inspiration from top-tier retail sites like Zappos and Schuh, while maintaining W3Schools best practices for clean, readable code.

## ✨ Features

* **Multi-Page Architecture:** Includes a Homepage (`index.html`) and a full Store Page (`shop.html`).
* **Dynamic Product Grid:** Products are rendered dynamically using JavaScript arrays.
* **Fully Functional Cart:** Add to cart, remove from cart, and calculate totals. Cart data is saved using `localStorage`, so it persists even if the user refreshes the page.
* **WhatsApp Checkout Integration:** Seamlessly generates a formatted order summary and opens a direct WhatsApp chat with the store owner.
* **Cookie Consent Popup:** A non-intrusive popup that remembers the user's choice (Accept/Reject) using `localStorage`.
* **Mobile-Friendly Design:** Responsive CSS Grid and Flexbox layouts ensure the site looks great on phones, tablets, and desktops.
* **Real Product Images:** Uses high-quality, real-world images for Jordans, Airforce 1s, Timberlands, and sports gear.

## 🛠️ Technologies Used

* **HTML5:** Semantic structure.
* **CSS3:** Custom styling, Flexbox, CSS Grid, and animations.
* **JavaScript (ES6):** DOM manipulation, Local Storage, and WhatsApp API integration.
* **Font Awesome:** For clean, scalable icons.
* **Google Fonts:** Using the 'Inter' font family for a modern look.

## 🚀 How to Run the Project

1. Clone or download this repository to your local machine.
2. Ensure all files (`index.html`, `shop.html`, `style.css`, `script.js`, and this `README.md`) are in the same folder.
3. Simply double-click `index.html` to open it in your web browser. 

*(No build tools, Node.js, or local servers are required. It runs entirely in the browser).*

## ⚙️ Customization Guide

### 1. Updating the WhatsApp Number
To receive orders directly to your phone, you need to update the WhatsApp number in **two places**:
* Open `script.js` and find `const phoneNumber = "26771234567";` (Line ~118). Change it to your actual business number (include the country code `267` without the `+`).
* Open `index.html` and `shop.html`, find the floating WhatsApp button (`<a href="https://wa.me/26771234567...`) and update the number there as well.

### 2. Adding or Changing Products
To add new shoes or gear, open `script.js` and locate the `const products = [...]` array at the top of the file. 

Add a new object like this:
```javascript
{
    id: 9, // Ensure this ID is unique
    name: "Adidas Yeezy Boost 350",
    brand: "Adidas",
    price: 2800.00,
    image: "URL_TO_YOUR_IMAGE_HERE"
}.hero {
    background: url('YOUR_NEW_IMAGE_URL') center/cover;
}
