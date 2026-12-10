
const eventData = {
    wedding: {
        image: "wedding.jpg",
        decoration: 15000,
        veg: 400,
        nonveg: 600,
        both: 700
    },
    birthday: {
        image: "birthday.jpg",
        decoration: 8000,
        veg: 300,
        nonveg: 400,
        both: 500
    },
    engagement: {
        image: "engagement.jpg",
        decoration: 12000,
        veg: 350,
        nonveg: 500,
        both: 600
    },
    corporate: {
        image: "corporate.jpg",
        decoration: 20000,
        veg: 400,
        nonveg: 550,
        both: 650
    },
    baby: {
        image: "baby-shower.jpg",
        decoration: 7000,
        veg: 300,
        nonveg: 400,
        both: 450
    }
};

const bookingForm = document.querySelector("#bookingForm");
const eventType = document.querySelector("#eventType");
const eventImage = document.querySelector("#eventImage");
const guests = document.querySelector("#guests");
const dining = document.querySelector("#dining");

const decorationPrice = document.querySelector("#decorationPrice");
const diningPrice = document.querySelector("#diningPrice");
const totalPrice = document.querySelector("#totalPrice");
const bookingSummary = document.querySelector("#bookingSummary");

const eventDate = document.querySelector("#eventDate");

const today = new Date();
const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

eventDate.min = localToday;

function updatePrice() {
    const selectedEvent = eventData[eventType.value];
    const guestCount = Number(guests.value) || 0;
    const diningType = dining.value;

    const decorationCost = selectedEvent.decoration;
    const diningCost = guestCount * selectedEvent[diningType];
    const totalCost = decorationCost + diningCost;

    eventImage.src = selectedEvent.image;
    eventImage.alt = eventType.options[eventType.selectedIndex].text;

    decorationPrice.textContent = "₹" + decorationCost.toLocaleString("en-IN");
    diningPrice.textContent = "₹" + diningCost.toLocaleString("en-IN");
    totalPrice.textContent = "₹" + totalCost.toLocaleString("en-IN");

    return {
        decorationCost,
        diningCost,
        totalCost,
        guestCount
    };
}

eventType.addEventListener("change", updatePrice);
guests.addEventListener("input", updatePrice);
dining.addEventListener("change", updatePrice);

updatePrice();

bookingForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (!bookingForm.checkValidity()) {
        bookingForm.reportValidity();
        return;
    }

    const customerName = document.querySelector("#customerName").value.trim();
    const customerEmail = document.querySelector("#customerEmail").value.trim();
    const customerPhone = document.querySelector("#customerPhone").value.trim();
    const eventLocation = document.querySelector("#eventLocation").value.trim();
    const guestCount = Number(guests.value);

    if (guestCount < 1 || guestCount > 10000) {
        alert("Please enter a guest count between 1 and 10000.");
        return;
    }

    if (!/^[0-9]{10}$/.test(customerPhone)) {
        alert("Please enter a valid 10-digit phone number.");
        return;
    }

    const selectedDate = eventDate.value;

    if (selectedDate < localToday) {
        alert("Please select today or a future date.");
        return;
    }

    const price = updatePrice();

    const eventName = eventType.options[eventType.selectedIndex].text;
    const diningName = dining.options[dining.selectedIndex].text;

    bookingSummary.innerHTML = "";

    const heading = document.createElement("h3");
    heading.textContent = "Booking Confirmation";

    const details = document.createElement("p");

    details.textContent =
        "Customer Name: " + customerName + "\n" +
        "Email: " + customerEmail + "\n" +
        "Phone: " + customerPhone + "\n" +
        "Event: " + eventName + "\n" +
        "Date: " + selectedDate + "\n" +
        "Location: " + eventLocation + "\n" +
        "Guests: " + price.guestCount + "\n" +
        "Dining: " + diningName + "\n" +
        "Decoration Price: ₹" + price.decorationCost.toLocaleString("en-IN") + "\n" +
        "Dining Price: ₹" + price.diningCost.toLocaleString("en-IN") + "\n" +
        "Total Amount: ₹" + price.totalCost.toLocaleString("en-IN");

    bookingSummary.append(heading, details);
    bookingSummary.style.display = "block";

    bookingSummary.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});

const contactForm = document.querySelector("#contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
    }

    alert("Thank you! Your message has been submitted.");

    contactForm.reset();
});

