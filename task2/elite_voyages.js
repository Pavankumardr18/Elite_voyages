let buttons = document.querySelectorAll(".book-btn");

buttons.forEach(button => {
    button.addEventListener("click", (e) => {
        e.preventDefault();

        localStorage.setItem("selectedTrip", button.dataset.trip);
        localStorage.setItem("selectedPrice", button.dataset.price);

        window.location.href = "elite_voyages_booking.html";
    });
});
