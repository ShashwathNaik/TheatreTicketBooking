# 🎭 Theatre Ticket Booking Management System

A full-stack Theatre Ticket Booking Management System developed using Java 17, Spring Boot, Spring Data JPA, MySQL, HTML5, Bootstrap 5 and JavaScript.

This application helps manage theatre ticket bookings efficiently. Users can add, view, edit and cancel bookings. It also provides booking reports based on show date, movie name and customer name.

## ✨ Features

- Add new theatre ticket bookings.
- View all booking records.
- Edit existing booking details.
- Cancel bookings.
- Search bookings by booking ID.
- Generate reports by show date.
- Generate reports by movie name.
- Generate reports by customer name.
- Display all bookings.
- Automatically calculate the total ticket amount.
- Store booking details in a MySQL database.
- User-friendly and responsive interface.

## 🛠️ Technologies Used

**Backend**

- Java 17
- Spring Boot
- Spring Data JPA
- Hibernate
- Maven

**Frontend**

- HTML5
- CSS3
- Bootstrap 5
- JavaScript

**Database**

- MySQL

**Tools**

- Spring Tool Suite (STS)
- Visual Studio Code
- MySQL Workbench
- Postman
- Git and GitHub

## 📋 Booking Details

The system maintains the following information:

| Field         | Description          |
| ------------- | -------------------- |
| Booking ID    | Unique booking ID    |
| Customer Name | Name of the customer |
| Movie Name    | Name of the movie    |
| Show Date     | Date of the show     |
| Show Time     | Time of the show     |
| Seats Booked  | Number of seats      |
| Ticket Price  | Price per seat       |
| Total Amount  | Total booking amount |

## ✅ Validation Rules

- Customer name is required.
- Movie name is required.
- Show date is mandatory.
- Show time must be in HH\:mm format.
- Number of seats must be at least 1.
- Ticket price must be greater than zero.
- Total amount is calculated automatically.
- Invalid booking details are handled with appropriate error responses.

**Total Amount = Number of Seats × Ticket Price per Seat**

## 🗄️ Database Setup

1. Install MySQL Server.
2. Open MySQL Workbench.
3. Create a database using the following command:

```sql
CREATE DATABASE theatre_booking_db;
```

4. Open `application.properties` in the project.
5. Configure the database connection:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/theatre_booking_db
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

6. Replace `YOUR_PASSWORD` with your MySQL password.

**Note:** Do not upload actual database passwords to GitHub.

## 🚀 How to Run the Project

**Prerequisites**

- JDK 17
- Maven
- MySQL Server
- Spring Tool Suite (STS) or Eclipse IDE

**Step 1: Clone the repository**

```bash
git clone https://github.com/ShashwathNaik/TheatreTicketBooking.git
```

**Step 2: Import the project**

- Open Spring Tool Suite.
- Select File → Import.
- Choose Existing Maven Projects.
- Browse and select the downloaded project folder.
- Click Finish.

**Step 3: Configure the database**

Create the MySQL database and update the database credentials in `application.properties`.

**Step 4: Run the application**

Run the main Spring Boot application class or execute:

```bash
mvn spring-boot:run
```

**Step 5: Open the application**

Open your browser and visit:

```text
http://localhost:8080
```

## 🔗 API Endpoints

Base URL: `/api/v1/theatre-bookings`

| HTTP Method | Endpoint                                    | Description                 |
| ----------- | ------------------------------------------- | --------------------------- |
| POST        | `/api/v1/theatre-bookings`                  | Create a booking            |
| GET         | `/api/v1/theatre-bookings`                  | View all bookings           |
| GET         | `/api/v1/theatre-bookings/{id}`             | Get booking by ID           |
| PUT         | `/api/v1/theatre-bookings/{id}`             | Update booking              |
| DELETE      | `/api/v1/theatre-bookings/{id}`             | Cancel booking              |
| GET         | `/api/v1/theatre-bookings/reports/date`     | Filter bookings by date     |
| GET         | `/api/v1/theatre-bookings/reports/movie`    | Filter bookings by movie    |
| GET         | `/api/v1/theatre-bookings/reports/customer` | Filter bookings by customer |

## 🌐 Live Demo

**Deployed Application:**

[https://theatreticketbooking-production.up.railway.app/](https://theatreticketbooking-production.up.railway.app/)

**GitHub Repository:**

[https://github.com/ShashwathNaik/TheatreTicketBooking](https://github.com/ShashwathNaik/TheatreTicketBooking)

## 📸 Screenshots

### 1. Add / Edit Booking

<img width="905" height="397" alt="Screenshot 2026-12-03 140614" src="https://github.com/user-attachments/assets/4802f669-bd20-4e94-9c89-8777dfef23f4" />


### 2. Booking Records

<img width="900" height="194" alt="Screenshot 2026-12-03 140314" src="https://github.com/user-attachments/assets/11fb0b4d-5d89-4ab3-acd0-4656f113b543" />


### 3. Booking Reports

<img width="878" height="152" alt="Screenshot 2026-12-03 140336" src="https://github.com/user-attachments/assets/ad8c295d-d250-4a33-8a5e-af01ef319f5c" />


### 4. Booking Reports – Filtered Results
<img width="868" height="283" alt="Screenshot 2026-12-03 141207" src="https://github.com/user-attachments/assets/4d56dcf7-7c65-4494-952a-c89a0f73f8a2" />



## 👨‍💻 Author

**Name:** SHASHWATH NAIK

**USN:** 4AL24CS186

**GitHub:** [https://github.com/ShashwathNaik](https://github.com/ShashwathNaik)

---

**Project:** Theatre Ticket Booking Management System

**Developed as part of academic project work.**
