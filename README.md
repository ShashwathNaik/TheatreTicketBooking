# Theatre Ticket Booking Management System

A full-stack mini project using Java 17, Spring Boot, Spring Data JPA, MySQL, HTML5, Bootstrap 5 and Vanilla JavaScript. The browser calls the REST API using `fetch()`; booking records are persisted in MySQL (no mock data).

## 1. Requirements
- JDK 17 or later
- Maven 3.8+
- MySQL 8+

## 2. Database configuration
Create the database in MySQL:
```sql
CREATE DATABASE theatre_booking_db;
```
Edit `src/main/resources/application.properties` and set your MySQL credentials, or define environment variables `DB_URL`, `DB_USERNAME`, and `DB_PASSWORD`. Defaults are for local development only. Hibernate creates/updates the table at startup.

**Schema note:** The supplied specification asks the service to calculate `TotalAmount = SeatsBooked * UnitPrice` but does not list `UnitPrice` as a column. This implementation adds `UnitPrice DECIMAL(10,2) NOT NULL` to `TheatreBookings`, because otherwise the original price cannot be retained for later editing. `TotalAmount` is calculated on the server; any client-sent `totalAmount` is ignored.

## 3. Run the application
From the project root:
```bash
mvn clean spring-boot:run
```
Open http://localhost:8080. The UI is served by Spring Boot from `src/main/resources/static/`.

## 4. REST API documentation
Base URL: `/api/v1/theatre-bookings`

| Method | URL | Purpose | Success status |
|---|---|---|---|
| POST | `/api/v1/theatre-bookings` | Create booking | 201 |
| GET | `/api/v1/theatre-bookings` | List bookings | 200 |
| GET | `/api/v1/theatre-bookings/{id}` | Get booking by ID | 200 |
| PUT | `/api/v1/theatre-bookings/{id}` | Update booking | 200 |
| DELETE | `/api/v1/theatre-bookings/{id}` | Cancel booking | 204 |
| GET | `/api/v1/theatre-bookings/reports/date?showDate=2027-01-15` | Report by date | 200 |
| GET | `/api/v1/theatre-bookings/reports/movie?movieName=Interstellar` | Report by movie | 200 |
| GET | `/api/v1/theatre-bookings/reports/customer?customerName=Asha%20Rao` | Report by customer | 200 |

### Create/update request JSON
```json
{
  "customerName": "Asha Rao",
  "movieName": "Interstellar",
  "showDate": "2027-01-15",
  "showTime": "18:30",
  "seatsBooked": 2,
  "unitPrice": 180.00
}
```
`bookingId` and `totalAmount` are response fields. The server computes `totalAmount` as `2 * 180.00 = 360.00`.

### Example create response (201)
```json
{
  "bookingId": 1,
  "customerName": "Asha Rao",
  "movieName": "Interstellar",
  "showDate": "2027-01-15",
  "showTime": "18:30",
  "seatsBooked": 2,
  "unitPrice": 180.00,
  "totalAmount": 360.00
}
```

Errors return JSON such as `{"error":"Seats booked must be greater than zero"}` with 400 for invalid input and 404 for an unknown booking ID.

## 5. Architecture / package structure
- `controller`: REST endpoints and HTTP status codes
- `service`: service interface and business logic/calculation
- `repository`: `JpaRepository` and derived report queries
- `entity`: JPA mapping to `TheatreBookings`
- `dto`: validated request/response model
- `exception`: centralized JSON error handling
- `resources/static`: HTML, CSS and JavaScript frontend

## 6. Validation and business rules
- Customer and movie names are required (maximum 100 characters).
- Show date is required.
- Show time must use 24-hour `HH:mm` format.
- Seats booked must be at least 1.
- Unit price must be greater than zero.
- Total amount is calculated by the service and rounded to two decimal places.

## 7. Git and lab evidence
Initialize source control and commit the implementation:
```bash
git init
git add .
git commit -m "Initial theatre booking management system"
```
For evaluation, capture your own screenshots after running the application: (1) booking form and list, (2) successful create/update alert, (3) each report filter result, (4) MySQL `SELECT * FROM TheatreBookings;`, and (5) an API test showing status codes. Do not use fabricated screenshots; capture the live application on your machine.
