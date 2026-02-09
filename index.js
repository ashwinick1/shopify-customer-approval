const express = require('express');
const axios = require('axios');

const app = express();

/**
 * 🔐 Environment variables (set in Render)
 * Change these ONLY in Render → Environment Variables
 */
const SHOP = process.env.SHOP; // e.g. achavan.myshopify.com or hylunia-pro-staging.myshopify.com
const TOKEN = process.env.SHOPIFY_ACCESS_TOKEN;

// Safety check (helps debugging)
if (!SHOP || !TOKEN) {
  console.error('❌ Missing SHOP or SHOPIFY_ACCESS_TOKEN environment variables');
}

/**
 * ✅ APPROVE ROUTE
 * Called when admin clicks "Approve & Send Activation Link"
 */
app.get('/approve', async (req, res) => {
  let customerId = req.query.customer_id;

  if (!customerId) {
    return res.status(400).send('❌ Customer ID missing');
  }

  /**
   * Convert Shopify GID → numeric ID
   * Example:
   * gid://shopify/Customer/8999262912729 → 8999262912729
   */
  if (customerId.startsWith('gid://')) {
    customerId = customerId.split('/').pop();
  }

  try {
    await axios.post(
      `https://${SHOP}/admin/api/2024-01/customers/${customerId}/send_invite.json`,
      {},
      {
        headers: {
          'X-Shopify-Access-Token': TOKEN,
          'Content-Type': 'application/json'
        }
      }
    );

    res.send('✅ Activation link sent to customer');

  } catch (error) {
    console.error(
      '❌ Shopify API error:',
      error.response?.data || error.message
    );
    res.status(500).send('❌ Failed to send activation link');
  }
});

/**
 * ✅ Home / Health Route
 * Prevents "Cannot GET /"
 */
app.get('/', (req, res) => {
  res.send('✅ Customer Approval App is running');
});

/**
 * 🚀 Start server (Render-safe)
 */
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 App running on port ${PORT}`);
});

