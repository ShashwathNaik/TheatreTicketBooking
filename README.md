# 🎭 Theatre Ticket Booking Management System

A full-stack **Theatre Ticket Booking Management System** built with **Node.js**, **Express**, **TypeScript**, **HTML5**, **CSS3**, **Bootstrap 5**, and **Vanilla JavaScript**.

This application enables theatre staff or users to create, view, edit, and cancel ticket bookings, automatically calculate total ticket prices, validate inputs on both the client and server, and generate filtered booking reports by show date, movie name, or customer name.

---

## 📸 Screenshot

### Theatre Ticket Booking Dashboard

![Theatre Ticket Booking Dashboard](src/assets/images/theatre_booking_readme_1796720222688.jpg)

---

## ✨ Features

- **Add New Bookings**: Create ticket bookings with validated customer details, selectable movies, Indian Standard Time (IST) showtimes, seat counts, and selectable ticket prices.
- **Edit & Load Bookings**: Load any existing booking back into the form to update details and recalculate totals.
- **Cancel Bookings**: Delete bookings directly from the bookings table with confirmation.
- **View All Bookings**: Live table displaying Booking ID, Customer Name, Movie Name, Show Date, Show Time (IST), Seats, Total Amount, and Actions.
- **Automatic Total Calculation**: Automatically computes `Total Amount = Seats Booked × Ticket Price per Seat` in real time and verifies it server-side.
- **Booking Reports & Filtering**:
  - Filter bookings by **Show Date** (`YYYY-MM-DD`)
  - Filter bookings by **Movie Name** (dropdown list, case-insensitive)
  - Filter bookings by **Customer Name** (case-insensitive)
  - Reset to **Show All** or **Refresh** records at any time
- **Client & Server Validation**: Enforces strict field validation on both the browser form and Express REST API with descriptive error alerts.

---

## 🛠️ Technologies Used

| Layer | Technology |
| --- | --- |
| **Runtime** | Node.js (v22+) |
| **Backend** | Express, TypeScript, `tsx` |
| **Frontend** | HTML5, CSS3, Bootstrap 5.3, Vanilla JavaScript |
| **Data Store** | In-memory `Map` storage (ready for Cloud SQL / external DB integration) |

---

## 📁 Project Structure

```text
.
├── public/
│   ├── css/
│   │   └── style.css          # Custom Bootstrap overrides and table styles
│   ├── js/
│   │   └── app.js             # Frontend form handling, API calls, and report filters
│   └── index.html             # Single-page Bootstrap 5 user interface
├── src/
│   └── assets/
│       └── images/
│           └── theatre_booking_readme_1796720222688.jpg
├── .env.example               # Environment variable template (PORT, optional DB vars)
├── metadata.json              # Application metadata
├── package.json               # Scripts and dependencies
├── README.md                  # Project documentation
├── server.ts                  # Express server, validation logic, and REST API routes
└── tsconfig.json              # TypeScript compiler configuration
```

---

## 📋 Booking Fields & Validation Rules

| Field | Type / Input Control | Validation Rules |
| --- | --- | --- |
| **Booking ID** | Auto-increment Integer | Generated automatically by the server starting at `1`. |
| **Customer Name** | Text Input | Required, max `100` characters, **letters and spaces only** (`/^[A-Za-z\s]+$/`). |
| **Movie Name** | Select Dropdown | Required, must be selected from: `Inception`, `Interstellar`, `The Dark Knight`, `Dune`, `Oppenheimer`, `Avatar`, `Avengers Endgame`. |
| **Show Date** | Date Picker | Required, must be a valid calendar date in `YYYY-MM-DD` format. |
| **Show Time (IST)** | Select Dropdown | Required, Indian Standard Time (12-hour AM/PM): `09:30 AM IST`, `12:30 PM IST`, `03:30 PM IST`, `06:30 PM IST`, `09:30 PM IST`. |
| **Seats Booked** | Number Input | Required, integer greater than or equal to `1`. |
| **Ticket Price per Seat** | Select Dropdown | Required, selectable from `150`, `200`, `250`, `300`, `350`, `400`, `450`, `500`. |
| **Total Amount** | Read-only Output | Automatically calculated as `Seats Booked × Ticket Price per Seat` rounded to 2 decimal places. |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 22+
- **npm**

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Configuration

Review `.env.example` for supported environment variables:

```env
PORT=3000
```

### 3. Run in Development Mode

Starts the Express + TypeScript server on port `3000`:

```bash
npm run dev
```

Open your browser and visit:

```text
http://localhost:3000
```

### 4. Build, Lint, and Run Production Build

```bash
# Type-check without emitting files
npm run lint

# Compile TypeScript to dist/
npm run build

# Run compiled server
npm start
```

---

## 🔗 REST API Reference

**Base URL:** `/api/v1/theatre-bookings`

| HTTP Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/v1/theatre-bookings` | Create a new booking (`201 Created`) |
| `GET` | `/api/v1/theatre-bookings` | Retrieve all bookings (`200 OK`) |
| `GET` | `/api/v1/theatre-bookings/:id` | Retrieve a single booking by ID (`200 OK` / `404 Not Found`) |
| `PUT` | `/api/v1/theatre-bookings/:id` | Update an existing booking by ID (`200 OK` / `404 Not Found`) |
| `DELETE` | `/api/v1/theatre-bookings/:id` | Cancel/delete a booking by ID (`204 No Content` / `404 Not Found`) |
| `GET` | `/api/v1/theatre-bookings/reports/date?showDate=YYYY-MM-DD` | Filter bookings by show date |
| `GET` | `/api/v1/theatre-bookings/reports/movie?movieName=...` | Filter bookings by movie name (case-insensitive) |
| `GET` | `/api/v1/theatre-bookings/reports/customer?customerName=...` | Filter bookings by customer name (case-insensitive) |

### Example Request (`POST /api/v1/theatre-bookings`)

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

### Example Response (`201 Created`)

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

### Error Responses

- **`400 Bad Request`**: Returned when JSON is malformed or validation rules fail (e.g., non-alphabetic customer name, unselected dropdown, invalid date, or price outside the list):
  ```json
  {
    "error": "customerName: Customer name must contain only letters and spaces"
  }
  ```
- **`404 Not Found`**: Returned when requesting, updating, or deleting a non-existent booking ID:
  ```json
  {
    "error": "Booking not found with id: 99"
  }
  ```

---

## 👨‍💻 Author

**Name:** SHASHWATH NAIK  
**USN:** 4AL24CS186  
**GitHub:** [https://github.com/ShashwathNaik](https://github.com/ShashwathNaik)

---

**Project:** Theatre Ticket Booking Management System  
**Developed as part of academic project work.**
