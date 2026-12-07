// ---------- Mobile menu button ----------
const menuButton = document.getElementById("menu-button");
const mainNav = document.getElementById("main-nav");

menuButton.addEventListener("click", function () {
    // Show or hide the links by adding or removing the class "open"
    mainNav.classList.toggle("open");

    // Change the button word to match
    if (mainNav.classList.contains("open")) {
        menuButton.textContent = "Close";
    } else {
        menuButton.textContent = "Pages";
    }
});

// ---------- Menu filter (only works on menu.html) ----------
const filterBar = document.getElementById("filter-bar");

// This runs only if the page has the filter bar
if (filterBar !== null) {
    const filterButtons = document.querySelectorAll(".filter-button");
    const menuCards = document.querySelectorAll(".menu-card");
    const categories = ["tea", "cold", "milkshakes", "snacks", "sandwiches", "meals", "desserts"];

    // Show the cards of one category and hide the others
    function showCategory(chosen) {
        for (const card of menuCards) {
            if (chosen === "all" || card.classList.contains(chosen)) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }
        }
    }

    // One click listener on the whole bar (event delegation)
    filterBar.addEventListener("click", function (e) {
        const clicked = e.target;

        // Ignore clicks that are not on a filter button
        if (!clicked.classList.contains("filter-button")) {
            return;
        }

        // Move the "active" look to the clicked button
        for (const button of filterButtons) {
            button.classList.remove("active");
        }
        clicked.classList.add("active");

        // Find which category the clicked button belongs to
        let chosen = "all";
        for (const name of categories) {
            if (clicked.classList.contains(name)) {
                chosen = name;
            }
        }

        showCategory(chosen);
    });
}
