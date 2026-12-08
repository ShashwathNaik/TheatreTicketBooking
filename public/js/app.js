const API = "/api/v1/theatre-bookings";
const $ = id => document.getElementById(id);

function showMessage(message, type = "success") {
  const box = $("message");
  box.textContent = message;
  box.className = `alert alert-${type}`;
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function clearMessage() { $("message").className = "alert d-none"; }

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
  const seats = Number($("seatsBooked").value || 0);
  const price = Number($("unitPrice").value || 0);
  $("totalAmount").value = seats > 0 && price > 0 ? (seats * price).toFixed(2) : "";
}
$("seatsBooked").addEventListener("input", updateTotal);
$("unitPrice").addEventListener("change", updateTotal);

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, ch => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  }[ch]));
}
function renderBookings(bookings) {
  const tbody = $("bookingRows");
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
async function loadBookings(url = API) {
  try { renderBookings(await request(url)); }
  catch (error) { showMessage(error.message, "danger"); }
}
function resetForm() {
  $("bookingForm").reset();
  $("bookingId").value = "";
  $("movieName").value = "";
  $("showTime").value = "";
  $("unitPrice").value = "";
  $("totalAmount").value = "";
}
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
    await loadBookings();
  } catch (error) { showMessage(error.message, "danger"); }
});
$("bookingRows").addEventListener("click", async event => {
  const editId = event.target.dataset.edit;
  const deleteId = event.target.dataset.delete;
  if (editId) {
    try {
      const b = await request(`${API}/${editId}`);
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
  if (deleteId && confirm("Cancel this booking?")) {
    try {
      await request(`${API}/${deleteId}`, { method: "DELETE" });
      showMessage("Booking cancelled.");
      await loadBookings();
    } catch (error) { showMessage(error.message, "danger"); }
  }
});
$("filterDate").addEventListener("click", () => {
  if (!$("reportDate").value) return showMessage("Select a show date.", "warning");
  loadBookings(`${API}/reports/date?showDate=${encodeURIComponent($("reportDate").value)}`);
});
$("filterMovie").addEventListener("click", () => {
  const value = $("reportMovie").value.trim();
  if (!value) return showMessage("Enter a movie name.", "warning");
  loadBookings(`${API}/reports/movie?movieName=${encodeURIComponent(value)}`);
});
$("filterCustomer").addEventListener("click", () => {
  const value = $("reportCustomer").value.trim();
  if (!value) return showMessage("Enter a customer name.", "warning");
  loadBookings(`${API}/reports/customer?customerName=${encodeURIComponent(value)}`);
});
$("showAll").addEventListener("click", () => loadBookings());
$("refreshBtn").addEventListener("click", () => loadBookings());
$("resetBtn").addEventListener("click", resetForm);
loadBookings();
