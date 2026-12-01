
// MOBILE NAVIGATION
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav");

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    navigation.classList.toggle("open");
  });

  navigation.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
    });
  });
}


// MOTORCYCLE SEARCH AND CATEGORY FILTERS
const bikeSearch = document.getElementById("bikeSearch");
const filterButtons = document.querySelectorAll(".filter-btn");
const bikeCards = document.querySelectorAll(".inventory-grid .bike-card");
const noResults = document.getElementById("noResults");

let selectedCategory = "all";

function filterMotorcycles() {
  if (!bikeCards.length) return;

  const searchTerm = bikeSearch
    ? bikeSearch.value.toLowerCase().trim()
    : "";

  let visibleCount = 0;

  bikeCards.forEach(card => {
    const category = card.dataset.category;
    const name = card.dataset.name.toLowerCase();

    const matchesCategory =
      selectedCategory === "all" || category === selectedCategory;

    const matchesSearch = name.includes(searchTerm);

    if (matchesCategory && matchesSearch) {
      card.style.display = "";
      visibleCount++;
    } else {
      card.style.display = "none";
    }
  });

  if (noResults) {
    noResults.hidden = visibleCount !== 0;
  }
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(item => item.classList.remove("active"));

    button.classList.add("active");
    selectedCategory = button.dataset.filter;

    filterMotorcycles();
  });
});

if (bikeSearch) {
  bikeSearch.addEventListener("input", filterMotorcycles);
}


// CONTACT ENQUIRY FORM
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    const formMessage = document.getElementById("formMessage");

    if (!name || !email || !subject || !message) {
      formMessage.textContent = "Please complete all the fields.";
      return;
    }

    // Replace this address with your actual business email.
    const businessEmail = "info@jamalsrides.example";

    const emailSubject = encodeURIComponent(subject);
    const emailBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    window.location.href =
      `mailto:${businessEmail}?subject=${emailSubject}&body=${emailBody}`;

    formMessage.textContent =
      "Your email application should open with your enquiry. Send it there to complete the process.";
  });
}
