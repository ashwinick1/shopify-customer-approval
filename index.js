const express = require('express');
const axios = require('axios');

const app = express();

/**
 * 🔧 CONFIG — UPDATE THESE
 */
const SHOP = 'achavan.myshopify.com'; // ✅ your store



/**
 * ✅ APPROVE ROUTE
 * This route is called when admin clicks the Approve button
 */
app.get('/approve', async (req, res) => {
  let customerId = req.query.customer_id;

  if (!customerId) {
    return res.status(400).send('❌ Customer ID missing');
  }

  /**
   * ✅ FIX: Convert Shopify GID → numeric ID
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
    console.error('Shopify API error:', error.response?.data || error.message);
    res.status(500).send('❌ Failed to send activation link');
  }
});

/**
 * Optional home route (prevents "Cannot GET /")
 */
app.get('/', (req, res) => {
  res.send('Customer Approval App is running');
});

/**
 * Start server
 */
app.listen(3000, () => {
  console.log('🚀 App running on port 3000');
});
