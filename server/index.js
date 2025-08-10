const express = require('express');
const webpush = require('web-push');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// 🔐 VAPID keys should be generated only once!
const publicVapidKey = 'BPP7WtnRTwOQUpZ3Qe0-VldsfF1CAbJtrtn8tGh_z89GtxwdyRwyIrvfvZMu3WLjGVwpiY8yUARaHY0sMhWBZOg';
const privateVapidKey = 'UvMjVZCDvssqDXhTdVQodo7rOw2jKBugCDIoFdNWpjo';

webpush.setVapidDetails(
  'mailto:your-email@example.com',
  publicVapidKey,
  privateVapidKey
);

// ✅ Route to handle subscription
app.post('/subscribe', (req, res) => {
  const subscription = req.body;

  const payload = JSON.stringify({
    title: 'ShopEasy Notification',
    body: 'New Offer! 50% OFF on your favorite items 🎉',
  });

  webpush.sendNotification(subscription, payload).catch(err => console.error(err));

  res.status(201).json({ message: 'Notification sent!' });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Backend server started on http://localhost:${PORT}`);
});
