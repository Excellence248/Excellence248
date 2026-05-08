const express = require('express');
const path = require('path');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const userAccount = {
  name: 'Customer',
  balance: 5000,
};

app.get('/api/balance', (req, res) => {
  res.json({
    name: userAccount.name,
    balance: userAccount.balance,
  });
});

app.post('/api/withdraw', (req, res) => {
  const amount = Number(req.body.amount);

  if (!amount || amount <= 0) {
    return res.status(400).json({ success: false, message: 'Enter a valid withdrawal amount.' });
  }
  if (amount > userAccount.balance) {
    return res.status(400).json({ success: false, message: 'Insufficient funds.' });
  }

  userAccount.balance -= amount;
  return res.json({ success: true, message: 'Withdrawal successful.', balance: userAccount.balance });
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(port, () => {
  console.log(`Mobile banking app running at http://localhost:${port}`);
});
