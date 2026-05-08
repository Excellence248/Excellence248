# Mobile Banking App

A simple Node.js mobile-friendly banking app that shows the account balance and allows withdrawals.

## Setup

1. Open the project folder in Terminal.
2. Run `npm install`.
3. Run `npm start`.
4. Open `http://localhost:3000` in your browser.

## Features

- View current account balance
- Withdraw funds with validation
- Responsive UI for mobile screens

## API Endpoints

- `GET /api/balance`
- `POST /api/withdraw` with JSON body `{ "amount": 100 }`
