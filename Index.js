const express = require('express');

const app = express();

app.use(express.json());

app.post('/api/webhooks/payment-completion', (req, res) => {
  const event = req.body;
  // Add your database logic here to update the order to PAID
  console.log('Payment received:', event.id);
  res.status(200).send('Webhook received');
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
