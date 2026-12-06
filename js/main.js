// Lab 7 &8: Campus Cafe page (index.html). Test after each step.
// If you use an AI tool, describe how you used it in a comment here.
// I used ChatGPT to help understand the assignment guidelines and understand the code requirements.

// PART B: CHANGE THE PAGE
// - Set the h1 (#pageTitle) text to a title of your choice.
const pageTitle = document.querySelector("#pageTitle");
pageTitle.textContent = "Campus Cafe Food and Drinks";
// - Hide note button (#noteBtn): toggle the class d-none on #note,
const note = document.querySelector("#note");
const noteBtn = document.querySelector("#noteBtn");

noteBtn.addEventListener("click", () => {
    const isHidden = note.classList.toggle("d-none");
    noteBtn.textContent = isHidden ? "Show note" : "Hide note";

//   change the button text between "Hide note" and "Show note",
    noteBtn.textContent = isHidden ? "Show note" : "Hide note";
//   and update aria-expanded.
    noteBtn.setAttribute("aria-expanded", !isHidden);
});
// - Dark mode button (#themeBtn): switch data-bs-theme on <html>
//   between "light" and "dark", change its text, and update aria-pressed.
const themeBtn = document.querySelector("#themeBtn");

themeBtn.addEventListener("click", () => {
    const root = document.documentElement;
    const goDark = root.getAttribute("data-bs-theme") !== "dark";
    root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
    themeBtn.textContent = goDark ? "Light Mode" : "Dark Mode";
    themeBtn.setAttribute("aria-pressed", goDark);
});

// PART C: CARDS FROM THE ARRAY
// - priceLabel(price): "Free" if 0, "Under $5" if less than 5, else "$" + price.
// - cardHTML(item): returns the HTML for one card
//   (col-12 md:col-6 lg:col-4, card h-100, card-body).
//   It shows title, category, priceLabel(price) and a Save button with
//   class "save-btn", a data-id, and aria-pressed="false".
// - Draw the cards into #tourList with map and join.
// - Save buttons toggle is-saved, the text Save / Saved and aria-pressed.
//   #savedCount always shows how many items are saved.

