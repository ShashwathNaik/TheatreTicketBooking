import express, { type NextFunction, type Request, type Response } from "express";
import path from "path";

interface TheatreBooking {
  bookingId: number;
  customerName: string;
  movieName: string;
  showDate: string;
  showTime: string;
  seatsBooked: number;
  unitPrice: number;
  totalAmount: number;
}

interface BookingInput {
  customerName: string;
  movieName: string;
  showDate: string;
  showTime: string;
  seatsBooked: number;
  unitPrice: number;
  totalAmount: number;
}

const ALLOWED_MOVIES = new Set([
  "Inception",
  "Interstellar",
  "The Dark Knight",
  "Dune",
  "Oppenheimer",
  "Avatar",
  "Avengers Endgame",
]);
const ALLOWED_SHOW_TIMES = new Set([
  "09:30 AM IST",
  "12:30 PM IST",
  "03:30 PM IST",
  "06:30 PM IST",
  "09:30 PM IST",
]);
const ALLOWED_PRICES = new Set([150, 200, 250, 300, 350, 400, 450, 500]);
const CUSTOMER_NAME_REGEX = /^[A-Za-z\s]+$/;
const SHOW_DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const UNIT_PRICE_DIGITS_REGEX = /^\d{1,8}(\.\d{1,2})?$/;

function isValidIsoDate(value: string): boolean {
  if (!SHOW_DATE_REGEX.test(value)) return false;
  const [yearStr, monthStr, dayStr] = value.split("-");
  const year = Number(yearStr);
  const month = Number(monthStr);
  const day = Number(dayStr);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

function validateBookingPayload(
  body: unknown
): { data: BookingInput } | { error: string } {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { error: "Invalid JSON or date/time value in request body." };
  }

  const raw = body as Record<string, unknown>;
  const errors: string[] = [];

  const customerName =
    typeof raw.customerName === "string" ? raw.customerName.trim() : "";
  if (!customerName) {
    errors.push("customerName: Customer name is required");
  } else if (customerName.length > 100) {
    errors.push("customerName: Customer name must not exceed 100 characters");
  } else if (!CUSTOMER_NAME_REGEX.test(customerName)) {
    errors.push("customerName: Customer name must contain only letters and spaces");
  }

  const movieName = typeof raw.movieName === "string" ? raw.movieName.trim() : "";
  if (!movieName) {
    errors.push("movieName: Movie name is required");
  } else if (movieName.length > 100) {
    errors.push("movieName: Movie name must not exceed 100 characters");
  } else if (!ALLOWED_MOVIES.has(movieName)) {
    errors.push("movieName: Please select a valid movie from the list");
  }

  const showDate = typeof raw.showDate === "string" ? raw.showDate.trim() : "";
  if (!showDate) {
    errors.push("showDate: Show date is required");
  } else if (!isValidIsoDate(showDate)) {
    return { error: "Invalid JSON or date/time value in request body." };
  }

  const showTime = typeof raw.showTime === "string" ? raw.showTime.trim() : "";
  if (!showTime) {
    errors.push("showTime: Show time is required");
  } else if (!ALLOWED_SHOW_TIMES.has(showTime)) {
    errors.push("showTime: Please select a valid show time from the list");
  }

  const seatsNum = Number(raw.seatsBooked);
  if (raw.seatsBooked === undefined || raw.seatsBooked === null || raw.seatsBooked === "") {
    errors.push("seatsBooked: Seats booked is required");
  } else if (!Number.isInteger(seatsNum) || seatsNum < 1) {
    errors.push("seatsBooked: Seats booked must be greater than zero");
  }

  const priceNum = Number(raw.unitPrice);
  if (raw.unitPrice === undefined || raw.unitPrice === null || raw.unitPrice === "") {
    errors.push("unitPrice: Unit price is required");
  } else if (!Number.isFinite(priceNum) || !ALLOWED_PRICES.has(priceNum)) {
    errors.push("unitPrice: Please select a valid ticket price from the list");
  } else if (!UNIT_PRICE_DIGITS_REGEX.test(String(raw.unitPrice))) {
    errors.push("unitPrice: Unit price can have at most 2 decimal places");
  }

  if (errors.length > 0) {
    return { error: errors.join("; ") };
  }

  const unitPrice = Number(priceNum.toFixed(2));
  const totalAmount = Number((unitPrice * seatsNum).toFixed(2));

  return {
    data: {
      customerName,
      movieName,
      showDate,
      showTime,
      seatsBooked: seatsNum,
      unitPrice,
      totalAmount,
    },
  };
}

function parseId(param: string | string[]): number | null {
  const value = Array.isArray(param) ? param[0] : param;
  if (!/^\d+$/.test(value)) return null;
  const id = Number(value);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

const app = express();
const PORT = Number(process.env.PORT) || 3000;

// In-memory store replacing MySQL/JPA persistence
const initialBookings: TheatreBooking[] = [
  {
    bookingId: 1,
    customerName: "Rahul",
    movieName: "Avatar",
    showDate: "2026-12-10",
    showTime: "09:30 AM IST",
    seatsBooked: 2,
    unitPrice: 150,
    totalAmount: 300,
  },
  {
    bookingId: 2,
    customerName: "Priya",
    movieName: "Interstellar",
    showDate: "2026-12-11",
    showTime: "06:30 PM IST",
    seatsBooked: 3,
    unitPrice: 250,
    totalAmount: 750,
  },
  {
    bookingId: 3,
    customerName: "Arjun",
    movieName: "Dune",
    showDate: "2026-12-12",
    showTime: "09:30 PM IST",
    seatsBooked: 4,
    unitPrice: 400,
    totalAmount: 1600,
  },
  {
    bookingId: 4,
    customerName: "Sneha",
    movieName: "Inception",
    showDate: "2026-12-10",
    showTime: "12:30 PM IST",
    seatsBooked: 2,
    unitPrice: 300,
    totalAmount: 600,
  },
  {
    bookingId: 5,
    customerName: "Kiran",
    movieName: "Oppenheimer",
    showDate: "2026-12-13",
    showTime: "03:30 PM IST",
    seatsBooked: 5,
    unitPrice: 500,
    totalAmount: 2500,
  },
];

const bookings = new Map<number, TheatreBooking>(
  initialBookings.map((booking) => [booking.bookingId, booking])
);
let nextBookingId = initialBookings.length + 1;

app.use((req: Request, res: Response, next: NextFunction) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") {
    res.sendStatus(204);
    return;
  }
  next();
});

app.use(express.json());

app.use((err: unknown, _req: Request, res: Response, next: NextFunction) => {
  if (
    err instanceof SyntaxError &&
    "status" in err &&
    (err as { status?: number }).status === 400 &&
    "body" in err
  ) {
    res.status(400).json({ error: "Invalid JSON or date/time value in request body." });
    return;
  }
  next(err);
});

const router = express.Router();

router.post("/", (req: Request, res: Response) => {
  const result = validateBookingPayload(req.body);
  if ("error" in result) {
    res.status(400).json({ error: result.error });
    return;
  }
  const booking: TheatreBooking = {
    bookingId: nextBookingId++,
    ...result.data,
  };
  bookings.set(booking.bookingId, booking);
  res.status(201).json(booking);
});

router.get("/", (_req: Request, res: Response) => {
  res.json(Array.from(bookings.values()));
});

router.get("/reports/date", (req: Request, res: Response) => {
  const showDate = typeof req.query.showDate === "string" ? req.query.showDate.trim() : "";
  if (!isValidIsoDate(showDate)) {
    res.status(400).json({ error: "Invalid or missing showDate parameter (expected YYYY-MM-DD)." });
    return;
  }
  const matches = Array.from(bookings.values()).filter((b) => b.showDate === showDate);
  res.json(matches);
});

router.get("/reports/movie", (req: Request, res: Response) => {
  const movieName = typeof req.query.movieName === "string" ? req.query.movieName.trim() : "";
  if (!movieName) {
    res.status(400).json({ error: "Missing movieName parameter." });
    return;
  }
  const target = movieName.toLowerCase();
  const matches = Array.from(bookings.values()).filter(
    (b) => b.movieName.toLowerCase() === target
  );
  res.json(matches);
});

router.get("/reports/customer", (req: Request, res: Response) => {
  const customerName =
    typeof req.query.customerName === "string" ? req.query.customerName.trim() : "";
  if (!customerName) {
    res.status(400).json({ error: "Missing customerName parameter." });
    return;
  }
  const target = customerName.toLowerCase();
  const matches = Array.from(bookings.values()).filter(
    (b) => b.customerName.toLowerCase() === target
  );
  res.json(matches);
});

router.get("/:id", (req: Request, res: Response) => {
  const id = parseId(req.params.id);
  if (id === null) {
    res.status(400).json({ error: "Invalid booking id." });
    return;
  }
  const booking = bookings.get(id);
  if (!booking) {
    res.status(404).json({ error: `Booking not found with id: ${id}` });
    return;
  }
  res.json(booking);
});

router.put("/:id", (req: Request, res: Response) => {
  const id = parseId(req.params.id);
  if (id === null) {
    res.status(400).json({ error: "Invalid booking id." });
    return;
  }
  if (!bookings.has(id)) {
    res.status(404).json({ error: `Booking not found with id: ${id}` });
    return;
  }
  const result = validateBookingPayload(req.body);
  if ("error" in result) {
    res.status(400).json({ error: result.error });
    return;
  }
  const updated: TheatreBooking = {
    bookingId: id,
    ...result.data,
  };
  bookings.set(id, updated);
  res.json(updated);
});

router.delete("/:id", (req: Request, res: Response) => {
  const id = parseId(req.params.id);
  if (id === null) {
    res.status(400).json({ error: "Invalid booking id." });
    return;
  }
  if (!bookings.has(id)) {
    res.status(404).json({ error: `Booking not found with id: ${id}` });
    return;
  }
  bookings.delete(id);
  res.status(204).send();
});

app.use("/api/v1/theatre-bookings", router);

const publicDir = path.resolve(process.cwd(), "public");
app.use(
  express.static(publicDir, {
    setHeaders: (res) => {
      res.setHeader("Cache-Control", "no-cache");
    },
  })
);

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Theatre Ticket Booking server running on http://0.0.0.0:${PORT}`);
});
