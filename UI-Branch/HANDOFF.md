# Crave Wala Bite - Website Handoff

Welcome to the new Crave Wala Bite website! This system is designed to be highly optimized, incredibly fast, and easy for you to manage without needing to know any complex coding.

## 🔗 Critical Links
- **Staging URL:** (To be provided by your developer)
- **Production Domain:** `https://cravewalabite.in` (Recommended)

## 📋 How to Update Your Menu (`menuData.js`)
You do not need to edit complex HTML to change your menu. All food items, prices, and categories are stored in a simple file called `menuData.js`.

1. Open `menuData.js` in any text editor.
2. You will see a list of categories like `"Burgers"` or `"Pizzas"`.
3. To change a price, simply find the item and change the number:
   ```javascript
   { name: "Classic Burger", price: 79, image: "..." }
   // Change to:
   { name: "Classic Burger", price: 89, image: "..." }
   ```
4. To swap a photo, just paste a new image link into the `image: "..."` field.
5. Save the file. The website will automatically update the Menu Page **AND** the Homepage featured grid!

## 📞 How to Update Contact Info (`business.js`)
If you ever change your phone number, WhatsApp number, or Instagram handle, you only need to update it in **one** place.

1. Open `business.js`.
2. At the very top, you will see `BusinessConfig`:
   ```javascript
   const BusinessConfig = {
       name: "Crave Wala Bite",
       phone: "+919876543210",
       whatsappText: "Hi Crave Wala Bite, I'd like to place an order.",
       // ...
   };
   ```
3. Change the phone number. All "Order Now", "Call", and "WhatsApp" buttons across the entire website will instantly redirect to the new number.

## 📊 Viewing Analytics
The website has been pre-configured with Google Analytics 4 (GA4). It actively tracks:
- How many people view the site
- How many people click "Order Now"
- How many people click "Get Directions"
- Which food categories (Burgers, Pizzas) are clicked the most on the menu.

*Developer Note: Replace `G-XXXXXXXXXX` in `business.js` and `patch_analytics.py` with your actual GA4 Measurement ID before launch to start seeing data.*

## 🖨️ Physical Table Assets
We have generated a high-resolution QR Code (`menu-qr-code.png`) that links directly to your digital menu. You can print this file and place it on tables, counter standees, or takeaway flyers so customers can instantly scan and view your food.

## 🚀 Hosting & Deployment
This website is completely static and optimized. It requires **zero** expensive backend servers. 
You can host this entire folder for **free** on platforms like **Vercel** or **Netlify**. Simply drag and drop the folder into Vercel, link your custom domain (`cravewalabite.in`), and you're live!
