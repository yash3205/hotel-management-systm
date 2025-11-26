// ------------------ SCROLL TO BOOKING ------------------
function scrollToBooking() {
    document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
}

// ------------------ ROOM DATA (STATIC or API) ------------------
const rooms = [
    {
        name: "Deluxe Room",
        price: 2500,
        img: "https://images.unsplash.com/photo-1505692794403-34b648af5e43"
    },
    {
        name: "Suite Room",
        price: 4500,
        img: "https://images.unsplash.com/photo-1554995207-c18c203602cb"
    },
    {
        name: "Single Room",
        price: 1500,
        img: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4"
    },
    {
        name: "Double Room",
        price: 1800,
        img: "https://images.unsplash.com/photo-1522156373667-4c7234bbd804"
    }
];

// ------------------ DISPLAY ROOMS ------------------
function loadRooms() {
    const container = document.getElementById("roomList");
    container.innerHTML = "";

    rooms.forEach(room => {
        container.innerHTML += `
            <div class="room-card">
                <img src="${room.img}" />
                <div class="info">
                    <h3>${room.name}</h3>
                    <p>Price: ₹${room.price} / night</p>
                </div>
            </div>
        `;
    });
}

loadRooms();

// ------------------ BOOKING FORM ------------------
document.getElementById("bookingForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let roomType = document.getElementById("roomType").value;
    let checkin = document.getElementById("checkin").value;
    let checkout = document.getElementById("checkout").value;

    document.getElementById("bookingMsg").innerHTML =
        `Thank you, <b>${name}</b>! Your booking for <b>${roomType}</b> from <b>${checkin}</b> to <b>${checkout}</b> has been received. We will contact you at <b>${phone}</b>.`;

    document.getElementById("bookingForm").reset();
});
