// Put image files in the /photos folder, then list them here.
// `caption` is optional.
const PHOTOS = [
  { src: "photos/DSC_0161.jpg", alt: "Snowy peaks reflected in an alpine lake" },
  { src: "photos/IMG_0436.jpg", alt: "Sunlit rocky peak under storm clouds" },
  { src: "photos/DSC_0426.jpg", alt: "River running through pines toward a granite peak" },
  { src: "photos/IMG_0338.jpg", alt: "Green hills under a bright sky" },
  { src: "photos/DSC_0156.jpg", alt: "Storm clouds over a dark mountain" },
  { src: "photos/DSC_0288.jpg", alt: "Wide view of a mountain range under clouds" },
  { src: "photos/DSC_0283.jpg", alt: "River winding through a mountain valley" },
  { src: "photos/IMG_0524.jpg", alt: "Dried flowers in snow" },
  { src: "photos/DSC_3205.jpg", alt: "Chicago skyline across the lake" },
  { src: "photos/DSC_3146.jpg", alt: "Cyclist crossing a Chicago street" },
  { src: "photos/IMG_1719.jpg", alt: "Stone colonnade against a blue sky" },
  { src: "photos/DSC_3426.jpg", alt: "Person looking across the water at a city skyline" },
  { src: "photos/DSC_3214.jpg", alt: "Tree along a curved lakeshore path" },
  { src: "photos/DSC_3271.jpg", alt: "Backlit evergreen branches" },
  { src: "photos/DSC_0147.jpg", alt: "Red car in a desert mountain landscape" },
  { src: "photos/IMG_0421.jpg", alt: "Two figures on a snowy ridge" },
  { src: "photos/DSC_3830.jpg", alt: "Rocks in the surf" },
  { src: "photos/IMG_2082.jpg", alt: "Person walking along a sunny beach" },
  { src: "photos/DSC_3768.jpg", alt: "Person walking on a foggy beach" },
  { src: "photos/IMG_0547.jpg", alt: "Under the Yangtze River Bridge in Wuhan" },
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

  PHOTOS.forEach(({ src, caption, alt }) => {
    const figure = document.createElement("figure");
    const img = document.createElement("img");
    img.src = src;
    img.alt = alt || caption || "";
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
