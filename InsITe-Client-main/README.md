# InsITe - Client

This is the **frontend** (client-side) application for the InsITe system — an IT Ticketing and Asset Management platform built using React, Tailwind CSS, and React Router.

It allows end users and IT operators to:
- Submit and view support tickets
- Register and manage IT assets
- Communicate with real-time updates
- Navigate through a secure and role-based dashboard

---

## 🚀 Tech Stack

- **React** — Frontend framework
- **Vite** — Lightning-fast build tool
- **Tailwind CSS** — Utility-first styling
- **React Router** — Routing and navigation
- **Font Awesome** — Icons
- **Date-fns** — Time formatting
- **Context API** — Global auth/session state
- **Protected Routes** — Role-based access control

---

## 📂 Project Structure

InsITe-Client/
├── src/
│ ├── components/ # Reusable UI components (TicketCard, AssetForm, etc.)
│ ├── pages/ # Route-level pages (DashboardPage, TicketDetailPage, etc.)
│ ├── contexts/ # Global state providers (e.g., AuthContext)
│ ├── utils/ # API utilities and helpers
│ ├── routes/ # (Optional) Centralized route config
│ ├── styles/ # Tailwind CSS and custom styles
├── public/ # Static assets
├── index.html
├── App.jsx
└── main.jsx

---

## ⚙️ Getting Started

### 1. Clone the Repository
git clone https://github.com/your-org/InsITe-Client.git
cd InsITe-Client

### 2. Install Dependencies
Make sure you have Node.js installed, then run:
npm install

In your client folder, run:
npm install qrcode.react
This gives you the <QRCode /> component.

### 3. Start the Development Server
npm run dev
Open your browser at:
👉 http://localhost:5173

## 🔐 Authentication
The app uses AuthContext to manage login state. Pages are protected via ProtectedRoute. Ensure a valid login before accessing:

/dashboard

/tickets

/itam

## 📌 Notes
The system is under active development.

Some pages (like TicketDetailPage) use mock data temporarily.

API integration is in progress; replace mocks with fetch logic as endpoints are completed.