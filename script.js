const galleryContainer = document.getElementById("gallery");
const toggleButton = document.getElementById("toggle-theme");
const filterButton = document.getElementById("filter-favorites");

let showFavoritesOnly = false;

function renderGallery(items) {
  galleryContainer.innerHTML = "";

  const filteredItems = showFavoritesOnly
    ? items.filter((item) => item.favorite)
    : items;

  filteredItems.forEach((item) => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `
      <img src="${item.url}" alt="${item.caption}">
      <p>${item.caption}</p>
    `;
    galleryContainer.appendChild(div);
  });
}

toggleButton.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

filterButton.addEventListener("click", () => {
  showFavoritesOnly = !showFavoritesOnly;
  filterButton.textContent = showFavoritesOnly
    ? "Show All"
    : "Show Favorites Only";
  renderGallery(galleryItems);
});

renderGallery(galleryItems);
