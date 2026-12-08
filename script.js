const searchInput = document.querySelector("#planet-search");
const filterButtons = document.querySelectorAll(".filter-chip");
const planetCards = document.querySelectorAll(".planet-card");
const resultsCount = document.querySelector("#results-count");
const noResults = document.querySelector("#no-results");

let activeFilter = "all";

function updatePlanets() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  planetCards.forEach((card) => {
    const matchesName = card.dataset.name.includes(searchTerm);
    const matchesType = activeFilter === "all" || card.dataset.type === activeFilter;
    const isVisible = matchesName && matchesType;

    card.hidden = !isVisible;
    if (isVisible) visibleCount += 1;
  });

  resultsCount.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? "planet" : "planets"}`;
  noResults.hidden = visibleCount > 0;
}

searchInput.addEventListener("input", updatePlanets);

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("is-active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    });
    updatePlanets();
  });
});

const galleryDialog = document.querySelector("#gallery-dialog");
const dialogPlanet = document.querySelector("#dialog-planet");
const dialogTitle = document.querySelector("#dialog-title");
const dialogCaption = document.querySelector("#dialog-caption");
const galleryItems = document.querySelectorAll(".gallery-item");

galleryItems.forEach((item) => {
  item.addEventListener("click", () => {
    dialogPlanet.className = `dialog-planet visual-${item.dataset.planet}`;
    dialogPlanet.setAttribute("aria-label", `Illustration of ${item.dataset.title}`);
    dialogTitle.textContent = item.dataset.title;
    dialogCaption.textContent = item.dataset.caption;
    galleryDialog.showModal();
  });
});
