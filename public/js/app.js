const API = "/api/v1/theatre-bookings";
const $ = id => document.getElementById(id);
let currentBookingsUrl = API;

function showMessage(message, type = "success") {
  const box = $("message");
  if (!box) return;
  box.textContent = message;
  box.className = `alert alert-${type}`;
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function clearMessage() {
  const box = $("message");
  if (box) box.className = "alert d-none";
}

async function request(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: { "Content-Type": "application/json", ...(options.headers || {}) }
  });
  if (response.status === 204) return null;
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || data.message || `Request failed (${response.status})`);
  return data;
}

function updateTotal() {
  if (!$("seatsBooked") || !$("unitPrice") || !$("totalAmount")) return;
  const seats = Number($("seatsBooked").value || 0);
  const price = Number($("unitPrice").value || 0);
  $("totalAmount").value = seats > 0 && price > 0 ? (seats * price).toFixed(2) : "";
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, ch => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  }[ch]));
}

function renderBookings(bookings) {
  const tbody = $("bookingRows");
  if (!tbody) return;
  if (!bookings.length) {
    tbody.innerHTML = '<tr><td colspan="8" class="text-center">No bookings found</td></tr>';
    return;
  }
  tbody.innerHTML = bookings.map(b => `
    <tr>
      <td>${b.bookingId}</td><td>${escapeHtml(b.customerName)}</td>
      <td>${escapeHtml(b.movieName)}</td><td>${escapeHtml(b.showDate)}</td>
      <td>${escapeHtml(b.showTime)}</td><td>${b.seatsBooked}</td>
      <td>${Number(b.totalAmount).toFixed(2)}</td>
      <td>
        <button class="btn btn-sm btn-warning me-1" data-edit="${b.bookingId}">Edit</button>
        <button class="btn btn-sm btn-danger" data-delete="${b.bookingId}">Cancel</button>
      </td>
    </tr>`).join("");
}

function updateDashboardStats(bookings) {
  if (!$("dashboardStats")) return;
  const totalSeats = bookings.reduce((sum, b) => sum + Number(b.seatsBooked || 0), 0);
  const totalRevenue = bookings.reduce((sum, b) => sum + Number(b.totalAmount || 0), 0);
  const uniqueMovies = new Set(bookings.map(b => b.movieName)).size;
  $("statTotalBookings").textContent = String(bookings.length);
  $("statTotalSeats").textContent = String(totalSeats);
  $("statTotalRevenue").textContent = totalRevenue.toFixed(2);
  $("statTotalMovies").textContent = String(uniqueMovies);
}

async function loadBookings(url = API) {
  if (!$("bookingRows") && !$("dashboardStats")) return;
  currentBookingsUrl = url;
  try {
    const bookings = await request(url);
    updateDashboardStats(bookings);
    renderBookings(bookings);
  } catch (error) { showMessage(error.message, "danger"); }
}

function resetForm() {
  if (!$("bookingForm")) return;
  $("bookingForm").reset();
  $("bookingId").value = "";
  $("movieName").value = "";
  $("showTime").value = "";
  $("unitPrice").value = "";
  $("totalAmount").value = "";
  if (window.location.search.includes("edit=")) {
    window.history.replaceState({}, "", window.location.pathname);
  }
}

async function loadBookingIntoForm(id) {
  try {
    const b = await request(`${API}/${id}`);
    $("bookingId").value = b.bookingId;
    $("customerName").value = b.customerName;
    $("movieName").value = b.movieName;
    $("showDate").value = b.showDate;
    $("showTime").value = b.showTime;
    $("seatsBooked").value = b.seatsBooked;
    $("unitPrice").value = b.unitPrice;
    $("totalAmount").value = b.totalAmount;
    updateTotal();
    showMessage("Booking loaded. Edit the fields and save.", "info");
    window.scrollTo({ top: 0, behavior: "smooth" });
  } catch (error) { showMessage(error.message, "danger"); }
}

if ($("bookingForm")) {
  $("seatsBooked").addEventListener("input", updateTotal);
  $("unitPrice").addEventListener("change", updateTotal);
  $("resetBtn").addEventListener("click", resetForm);

  $("bookingForm").addEventListener("submit", async event => {
    event.preventDefault();
    clearMessage();
    const id = $("bookingId").value;
    const payload = {
      customerName: $("customerName").value.trim(),
      movieName: $("movieName").value.trim(),
      showDate: $("showDate").value,
      showTime: $("showTime").value,
      seatsBooked: Number($("seatsBooked").value),
      unitPrice: Number($("unitPrice").value)
    };
    if (!/^[A-Za-z\s]+$/.test(payload.customerName)) {
      showMessage("Customer name must contain only letters and spaces.", "danger"); return;
    }
    if (!payload.movieName) {
      showMessage("Please select a movie from the list.", "danger"); return;
    }
    if (!payload.showTime) {
      showMessage("Please select a show time from the list.", "danger"); return;
    }
    if (payload.seatsBooked <= 0) {
      showMessage("Seats booked must be greater than zero.", "danger"); return;
    }
    if (![150, 200, 250, 300, 350, 400, 450, 500].includes(payload.unitPrice)) {
      showMessage("Please select a ticket price from the list.", "danger"); return;
    }
    try {
      await request(id ? `${API}/${id}` : API, {
        method: id ? "PUT" : "POST", body: JSON.stringify(payload)
      });
      showMessage(id ? "Booking updated successfully." : "Booking created successfully.");
      resetForm();
      if ($("bookingRows") || $("dashboardStats")) {
        await loadBookings();
      }
    } catch (error) { showMessage(error.message, "danger"); }
  });

  const editParam = new URLSearchParams(window.location.search).get("edit");
  if (editParam) {
    loadBookingIntoForm(editParam);
  }
}

if ($("bookingRows")) {
  $("bookingRows").addEventListener("click", async event => {
    const editBtn = event.target.closest("[data-edit]");
    const deleteBtn = event.target.closest("[data-delete]");
    const editId = editBtn?.dataset.edit;
    const deleteId = deleteBtn?.dataset.delete;
    if (editId) {
      if ($("bookingForm")) {
        await loadBookingIntoForm(editId);
      } else {
        window.location.href = `booking-form.html?edit=${encodeURIComponent(editId)}`;
      }
      return;
    }
    if (deleteId) {
      if (deleteBtn.dataset.confirm !== "true") {
        deleteBtn.dataset.confirm = "true";
        deleteBtn.textContent = "Confirm?";
        deleteBtn.className = "btn btn-sm btn-outline-danger";
        setTimeout(() => {
          if (deleteBtn.isConnected && deleteBtn.dataset.confirm === "true") {
            deleteBtn.dataset.confirm = "";
            deleteBtn.textContent = "Cancel";
            deleteBtn.className = "btn btn-sm btn-danger";
          }
        }, 3000);
        return;
      }
      try {
        await request(`${API}/${deleteId}`, { method: "DELETE" });
        if ($("bookingId") && $("bookingId").value === String(deleteId)) resetForm();
        showMessage("Booking cancelled.");
        await loadBookings(currentBookingsUrl);
      } catch (error) { showMessage(error.message, "danger"); }
    }
  });

  if ($("refreshBtn")) {
    $("refreshBtn").addEventListener("click", () => loadBookings(currentBookingsUrl));
  }
  loadBookings();
}

if ($("filterDate")) {
  $("filterDate").addEventListener("click", () => {
    clearMessage();
    if (!$("reportDate").value) return showMessage("Select a show date.", "warning");
    loadBookings(`${API}/reports/date?showDate=${encodeURIComponent($("reportDate").value)}`);
  });
}
if ($("filterMovie")) {
  $("filterMovie").addEventListener("click", () => {
    clearMessage();
    const value = $("reportMovie").value.trim();
    if (!value) return showMessage("Select a movie name.", "warning");
    loadBookings(`${API}/reports/movie?movieName=${encodeURIComponent(value)}`);
  });
}
if ($("filterCustomer")) {
  $("filterCustomer").addEventListener("click", () => {
    clearMessage();
    const value = $("reportCustomer").value.trim();
    if (!value) return showMessage("Enter a customer name.", "warning");
    loadBookings(`${API}/reports/customer?customerName=${encodeURIComponent(value)}`);
  });
}
if ($("showAll")) {
  $("showAll").addEventListener("click", () => {
    clearMessage();
    loadBookings(API);
  });
}
