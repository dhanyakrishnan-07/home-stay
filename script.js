let stays = [
  {
    name: "Beach Villa",
    price: 2500,
    img: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800"
  },
  {
    name: "City Apartment",
    price: 1800,
    img: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800"
  },
  {
    name: "Mountain Cabin",
    price: 3000,
    img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800"
  }
];

let selectedStay = null;
let currentData = stays;

/* 🔐 LOGIN */
function login() {
  let name = document.getElementById("username").value;

  if (!name) {
    alert("Enter your name");
    return;
  }

  localStorage.setItem("user", name);

  document.getElementById("loginBox").style.display = "none";
  document.getElementById("app").style.display = "block";

  showStays(currentData);
}

/* 🚪 LOGOUT */
function logout() {
  localStorage.removeItem("user");

  document.getElementById("app").style.display = "none";
  document.getElementById("loginBox").style.display = "block";
}

/* 🏠 SHOW STAYS */
function showStays(data) {
  let html = "";

  data.forEach((s, i) => {
    html += `
      <div class="card">
        <img src="${s.img}">
        <h3>${s.name}</h3>
        <p>₹${s.price}/night</p>
        <button onclick="selectStay(${i})">Book</button>
      </div>
    `;
  });

  document.getElementById("listings").innerHTML = html;
}

/* 🧭 SELECT */
function selectStay(i) {
  selectedStay = currentData[i];

  document.getElementById("bookingBox").style.display = "block";
  document.getElementById("stayName").innerText = selectedStay.name;
  document.getElementById("stayPrice").innerText = "₹" + selectedStay.price;
}

/* 💰 BOOK */
function confirmBooking() {
  let checkin = document.getElementById("checkin").value;
  let checkout = document.getElementById("checkout").value;

  let days = (new Date(checkout) - new Date(checkin)) / (1000 * 3600 * 24);

  if (days > 0) {
    let total = days * selectedStay.price;

    document.getElementById("result").innerText = "Total ₹" + total;
    document.getElementById("popup").style.display = "block";

    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

    bookings.push({
      user: localStorage.getItem("user"),
      name: selectedStay.name,
      total: total
    });

    localStorage.setItem("bookings", JSON.stringify(bookings));
  }
}

/* 📦 BOOKINGS */
function showBookings() {
  let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
  let user = localStorage.getItem("user");

  let html = "";

  bookings.forEach(b => {
    if (b.user === user) {
      html += `
        <div class="card">
          <h3>${b.name}</h3>
          <p>₹${b.total}</p>
        </div>
      `;
    }
  });

  document.getElementById("bookingList").innerHTML = html;
}

/* 🔍 FILTER */
function filterStays() {
  let max = document.getElementById("maxPrice").value;

  currentData = max ? stays.filter(s => s.price <= max) : stays;

  showStays(currentData);
}

/* 🔁 AUTO LOGIN */
window.onload = function () {
  let user = localStorage.getItem("user");

  if (user) {
    document.getElementById("loginBox").style.display = "none";
    document.getElementById("app").style.display = "block";
    showStays(stays);
  }
};