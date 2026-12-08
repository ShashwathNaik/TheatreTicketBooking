# 🎭 Theatre Ticket Booking Management System

A full-stack **Theatre Ticket Booking Management System** built with **Node.js**, **Express**, **TypeScript**, **HTML5**, **CSS3**, **Bootstrap 5**, and **Vanilla JavaScript**.

This application enables theatre staff or users to create, view, edit, and cancel ticket bookings, automatically calculate total ticket prices, validate inputs on both the client and server, and generate filtered booking reports by show date, movie name, or customer name.

---

## 📸 Screenshots

### 1. Dashboard (`index.html`)

![Theatre Ticket Booking Dashboard](src/assets/images/dashboard_page_clean_1796721618975.jpg)

### 2. Add / Edit Booking (`booking-form.html`)

![Add / Edit Booking Page](src/assets/images/add_booking_page_1796721591325.jpg)

### 3. All Bookings (`bookings.html`)

![Bookings Page](src/assets/images/bookings_page_1796721591879.jpg)

### 4. Booking Reports (`reports.html`)

![Booking Reports Page](src/assets/images/reports_page_clean_1796721619360.jpg)

---

## ✨ Features

- **Dedicated Multi-Page Navigation**: Separate views for **Dashboard**, **Add Booking**, **Bookings**, and **Reports** connected by a shared navigation bar.
- **Dashboard Overview**: Real-time summary cards for Total Bookings, Total Seats Booked, Total Revenue (INR), and Movies Booked, plus quick action shortcuts and recent bookings.
- **Add & Edit Bookings**: Create new bookings or click **Edit** on any booking to load it into the form with validated customer details, selectable movies, Indian Standard Time (IST) showtimes, seat counts, and selectable ticket prices (150–500).
- **Cancel Bookings**: Two-click inline confirmation (`Cancel` → `Confirm?`) to safely delete bookings inside any browser or iframe.
- **Pre-Seeded Sample Data**: Starts with 5 sample bookings across multiple movies, dates, and IST showtimes.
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
| **Data Store** | In-memory `Map` storage with pre-seeded sample bookings |

---

## 📁 Project Structure

```text
.
├── public/
│   ├── css/
│   │   └── style.css          # Custom Bootstrap overrides and table styles
│   ├── js/
│   │   └── app.js             # Multi-page form handling, dashboard stats, API calls, and filters
│   ├── booking-form.html      # Add / Edit Booking page
│   ├── bookings.html          # All Bookings management page
│   ├── index.html             # Dashboard page (KPI cards, quick actions, recent bookings)
│   └── reports.html           # Booking Reports & filtering page
├── src/
│   └── assets/
│       └── images/
│           ├── dashboard_page_clean_1796721618975.jpg
│           ├── add_booking_page_1796721591325.jpg
│           ├── bookings_page_1796721591879.jpg
│           └── reports_page_clean_1796721619360.jpg
├── .env.example               # Environment variable template (PORT, optional DB vars)
├── metadata.json              # Application metadata
├── package.json               # Scripts and dependencies
├── README.md                  # Project documentation
├── server.ts                  # Express server, validation logic, sample data, and REST API routes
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
