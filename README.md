# 💇‍♀️ Smart Salon Scheduler

A production-grade React application for booking salon appointments — built to impress.

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 16
- npm or yarn

### Install & Run

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```
src/
├── components/         # Reusable UI components
│   ├── Carousel/       # Home page image carousel
│   ├── Footer/         # Site footer
│   ├── Navbar/         # Sticky navigation bar
│   ├── SalonCard/      # Salon listing card
│   ├── StarRating/     # Star rating display
│   └── WaitBadge/      # Live wait time badge
│
├── data/
│   └── salons.js       # All salon/service data
│
├── hooks/
│   ├── useAuth.js      # Authentication context & hook
│   └── useBooking.js   # Booking confirmation context & hook
│
├── pages/
│   ├── Home/           # Landing page with carousel, features, CTA
│   ├── Salons/         # Salon listing with search + filters
│   ├── SalonDetail/    # Individual salon page
│   ├── Booking/        # Multi-step booking form
│   ├── Confirmation/   # Booking success page
│   ├── Dashboard/      # Salon owner dashboard
│   └── Login/          # Customer / Salon login
│
├── styles/
│   └── global.css      # Design tokens, utilities, reset
│
├── App.js              # Route definitions
└── index.js            # App entry point
```

---

## ✨ Features

| Feature | Details |
|---|---|
| **Multi-page routing** | React Router v6 with clean URL paths |
| **Search & filters** | Filter salons by name, area, and service tags |
| **Sort options** | Top rated / Lowest wait / Most reviewed |
| **Live wait times** | Colour-coded Low / Moderate / Busy badge |
| **Booking flow** | Service picker → Date/Time → Summary → Confirmation |
| **Owner dashboard** | Stats, booking management, wait time editor |
| **Auth context** | Customer and Salon login with validation |
| **Password strength** | Live strength meter on login forms |
| **Responsive** | Mobile-first, works on all screen sizes |
| **Smooth animations** | CSS fade-up, carousel transitions, hover effects |

---

## 🛠 Tech Stack

- **React 18** — UI library
- **React Router v6** — Client-side routing
- **CSS Modules (per-component)** — Scoped styling, no library needed
- **React Context API** — Global auth and booking state
- **Google Fonts** — Playfair Display + DM Sans

---

## 📝 Demo Credentials

Any valid email + password ≥ 8 characters will log you in.

- **Customer login** → redirects to Salons page
- **Salon login** → redirects to Owner Dashboard

---

## 🔮 Future Enhancements

- Backend API integration (Node.js / Firebase)
- Real-time WebSocket wait time updates
- Payment gateway (Razorpay / Stripe)
- Push notifications
- Admin analytics charts

---

Made with ❤️ in India
