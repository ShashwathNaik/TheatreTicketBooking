
# 🎭 Theatre Ticket Booking Management System

<p align="center">
  <strong>A Full-Stack Web Application for Efficient Theatre Booking Management</strong>
</p>

<p align="center">
  <a href="https://theatreticketbooking-production.up.railway.app/">
    <img src="https://img.shields.io/badge/🚀_LIVE_DEMO-Railway-7B2CBF?style=for-the-badge" alt="Live Demo">
  </a>
  <img src="https://img.shields.io/badge/Node.js-v22+-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js">
  <img src="https://img.shields.io/badge/TypeScript-Backend-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Bootstrap-5.3-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white" alt="Bootstrap">
</p>

---

## 🌐 Live Deployment

**Experience the application live:**

🔗 **Live Website:** https://theatreticketbooking-production.up.railway.app/

🚀 Deployed and hosted using **Railway**.

---

## 📌 Project Overview

The **Theatre Ticket Booking Management System** is a full-stack web application developed to simplify and streamline theatre ticket booking operations.

Built using Node.js, Express.js, TypeScript, HTML5, CSS3, Bootstrap 5, and Vanilla JavaScript, the application provides an intuitive interface for managing customer bookings, movie selections, show schedules, ticket prices, and booking reports.

The system supports complete booking management operations, including creating, viewing, editing, and cancelling reservations. It also provides automatic ticket price calculations, client-side and server-side validation, and advanced filtering options.

The application is designed with a modular multi-page architecture and RESTful API integration.

---

## 📸 Application Screenshots

### 1. Dashboard
Displays booking statistics, revenue summaries, total seats booked, and recent bookings.

![Theatre Ticket Booking Dashboard](src/assets/images/dashboard_page_clean_1796721618975.jpg)

### 2. Add / Edit Booking
Allows users to create new bookings and update existing reservations.

![Add / Edit Booking Page](src/assets/images/add_booking_page_1796721591325.jpg)

### 3. All Bookings
Provides an overview of all customer bookings with editing and cancellation options.

![Bookings Page](src/assets/images/bookings_page_1796721591879.jpg)

### 4. Booking Reports
Provides filtering capabilities based on show date, movie name, and customer name.

![Booking Reports Page](src/assets/images/reports_page_clean_1796721619360.jpg)

---

## ✨ Key Features

### 📊 Interactive Dashboard
- Total bookings overview.
- Total seats booked.
- Total revenue calculation (INR).
- Movies booked statistics.
- Recent booking information.
- Quick navigation shortcuts.

### 🎟️ Booking Management
- Create new theatre ticket bookings.
- View all existing bookings.
- Edit customer and booking information.
- Cancel bookings with confirmation.
- Automatically generated booking IDs.

### 💰 Automatic Price Calculation
- Dynamic ticket price selection.
- Automatic total amount calculation.
- Real-time price updates.
- Server-side total verification.

**Calculation:**

`Total Amount = Seats Booked × Ticket Price per Seat`

### 🔍 Booking Reports & Filtering
- Filter bookings by show date.
- Search by movie name.
- Filter by customer name.
- Case-insensitive filtering.
- Reset filters to display all bookings.
- Refresh booking records.

### 🛡️ Validation & Error Handling
- Client-side input validation.
- Server-side API validation.
- Customer name validation.
- Date and showtime validation.
- Seat quantity validation.
- Ticket price validation.
- Descriptive error messages.

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Runtime | Node.js v22+ |
| Backend | Express.js |
| Programming Language | TypeScript |
| TypeScript Runner | tsx |
| Frontend | HTML5, CSS3 |
| UI Framework | Bootstrap 5.3 |
| Client-side Scripting | Vanilla JavaScript |
| Data Storage | In-memory Map |
| API Architecture | REST API |
| Deployment | Railway |
| Package Manager | npm |

---

## 🏗️ System Architecture

The application follows a client-server architecture.

```text
              USER
                |
                v
        FRONTEND INTERFACE
        HTML / CSS / Bootstrap
                |
                v
        VANILLA JAVASCRIPT
                |
                v
          REST API REQUESTS
                |
                v
        EXPRESS.JS SERVER
                |
                v
       TYPESCRIPT BUSINESS LOGIC
                |
                v
          IN-MEMORY MAP
                |
                v
        JSON API RESPONSES
                |
                v
        UPDATED USER INTERFACE
```

---

## 📁 Project Structure

```text
Theatre-Ticket-Booking-Management-System/
│
├── public/
│   ├── css/
│   │   └── style.css
│   │
│   ├── js/
│   │   └── app.js
│   │
│   ├── booking-form.html
│   ├── bookings.html
│   ├── index.html
│   └── reports.html
│
├── src/
│   └── assets/
│       └── images/
│           ├── dashboard_page_clean_1796721618975.jpg
│           ├── add_booking_page_1796721591325.jpg
│           ├── bookings_page_1796721591879.jpg
│           └── reports_page_clean_1796721619360.jpg
│
├── .env.example
├── metadata.json
├── package.json
├── README.md
├── server.ts
└── tsconfig.json
```

---

## 📋 Booking Fields & Validation

| Field | Validation |
|---|---|
| Booking ID | Automatically generated |
| Customer Name | Required, maximum 100 characters, letters and spaces only |
| Movie Name | Must be selected from the available movie list |
| Show Date | Valid YYYY-MM-DD date |
| Show Time | Valid predefined IST showtime |
| Seats Booked | Integer greater than or equal to 1 |
| Ticket Price | Must be between ₹150 and ₹500 from predefined options |
| Total Amount | Automatically calculated |

### Available Movies

- Inception
- Interstellar
- The Dark Knight
- Dune
- Oppenheimer
- Avatar
- Avengers Endgame

### Available Showtimes

- 09:30 AM IST
- 12:30 PM IST
- 03:30 PM IST
- 06:30 PM IST
- 09:30 PM IST

### Ticket Price Options

₹150, ₹200, ₹250, ₹300, ₹350, ₹400, ₹450, ₹500.

---

## 🔗 REST API Documentation

**Base Endpoint:**

```text
/api/v1/theatre-bookings
```

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/theatre-bookings` | Create booking |
| GET | `/api/v1/theatre-bookings` | Retrieve all bookings |
| GET | `/api/v1/theatre-bookings/:id` | Retrieve booking by ID |
| PUT | `/api/v1/theatre-bookings/:id` | Update booking |
| DELETE | `/api/v1/theatre-bookings/:id` | Cancel booking |
| GET | `/api/v1/theatre-bookings/reports/date` | Filter by date |
| GET | `/api/v1/theatre-bookings/reports/movie` | Filter by movie |
| GET | `/api/v1/theatre-bookings/reports/customer` | Filter by customer |

### Sample API Request

**POST /api/v1/theatre-bookings**

```json
{
  "customerName": "Sneha",
  "movieName": "Inception",
  "showDate": "2026-12-10",
  "showTime": "06:30 PM IST",
  "seatsBooked": 4,
  "unitPrice": 250
}
```

### Sample API Response

```json
{
  "bookingId": 1,
  "customerName": "Sneha",
  "movieName": "Inception",
  "showDate": "2026-12-10",
  "showTime": "06:30 PM IST",
  "seatsBooked": 4,
  "unitPrice": 250,
  "totalAmount": 1000
}
```

### HTTP Status Codes

| Status Code | Description |
|---|---|
| 200 | Successful request |
| 201 | Booking created |
| 204 | Booking cancelled |
| 400 | Invalid request or validation error |
| 404 | Booking not found |
| 500 | Internal server error |

---

## ⚙️ Installation & Setup

### Prerequisites

- Node.js v22 or above
- npm
- Git

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to Project Directory

```bash
cd Theatre-Ticket-Booking-Management-System
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file using `.env.example`.

```env
PORT=3000
```

### 5. Run Development Server

```bash
npm run dev
```

### 6. Open in Browser

```text
http://localhost:3000
```

### 7. Production Build

```bash
npm run lint
npm run build
npm start
```

---

## 🚀 Deployment

The application is deployed using **Railway**, providing a publicly accessible web application.

**Deployment Platform:** Railway

**Live Application:**

https://theatreticketbooking-production.up.railway.app/

---

## 🔮 Future Enhancements

- Database integration using MySQL or MongoDB.
- User authentication and role-based access.
- Online payment gateway integration.
- Interactive theatre seat selection.
- Automated ticket generation.
- Email booking confirmations.
- PDF ticket downloads.
- Movie and theatre management modules.

---

## 👨‍💻 Author

**SHASHWATH NAIK**

- **USN:** 4AL24CS186
- **GitHub:** [ShashwathNaik](https://github.com/ShashwathNaik)

---

## 🎓 Project Information

**Project Name:** Theatre Ticket Booking Management System

**Project Type:** Full-Stack Web Application

**Developed As:** Academic Project

**Deployment:** Railway

---

<p align="center">
  <strong>🎭 Theatre Ticket Booking Management System</strong>
  <br>
  Simplifying Theatre Booking and Management Through Technology.
  <br><br>
  ⭐ If you find this project useful, consider giving it a star!
</p>
