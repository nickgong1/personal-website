// Put image files in the /photos folder, then list them here.
// `caption` is optional.
const PHOTOS = [
  // { src: "photos/example.jpg", caption: "Somewhere beautiful, 2026" },
];

const PLACEHOLDER_COUNT = 6;

(function renderGallery() {
  const gallery = document.getElementById("gallery");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");

  if (PHOTOS.length === 0) {
    const heights = [220, 300, 260, 200, 320, 240];
    for (let i = 0; i < PLACEHOLDER_COUNT; i++) {
      const tile = document.createElement("figure");
      tile.className = "placeholder-tile";
      tile.style.height = heights[i % heights.length] + "px";
      tile.textContent = "Photo coming soon";
      gallery.appendChild(tile);
    }
    return;
  }

  PHOTOS.forEach(({ src, caption }) => {
    const figure = document.createElement("figure");
    const img = document.createElement("img");
    img.src = src;
    img.alt = caption || "";
    img.loading = "lazy";
    figure.appendChild(img);

    if (caption) {
      const figcaption = document.createElement("figcaption");
      figcaption.textContent = caption;
      figure.appendChild(figcaption);
    }

    figure.addEventListener("click", () => {
      lightboxImg.src = src;
      lightboxImg.alt = caption || "";
      lightboxCaption.textContent = caption || "";
      lightbox.classList.add("open");
    });

    gallery.appendChild(figure);
  });

  const close = () => lightbox.classList.remove("open");
  lightbox.addEventListener("click", close);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });
})();
