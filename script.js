const items = document.querySelectorAll(".item");
const lightbox = document.querySelector(".lightbox");
const lightboxImg = document.querySelector(".lightbox-img");
const closeBtn = document.querySelector(".close");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");
const filterBtns = document.querySelectorAll(".filter-bar button");

let currentIndex = 0;
let visibleItems = [];

// Open lightbox on image click
items.forEach(item => {
  item.addEventListener("click", () => {
    // sirf visible images lo (filter ke baad bhi kaam kare)
    visibleItems = Array.from(items).filter(
      el => el.style.display !== "none"
    );

    currentIndex = visibleItems.indexOf(item);
    showImage();
    lightbox.style.display = "flex";
  });
});

function showImage() {
  const img = visibleItems[currentIndex].querySelector("img");
  lightboxImg.src = img.src;
}

// Close lightbox
closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
});

// Next image
nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % visibleItems.length;
  showImage();
});

// Previous image
prevBtn.addEventListener("click", () => {
  currentIndex =
    (currentIndex - 1 + visibleItems.length) % visibleItems.length;
  showImage();
});

// Filter functionality
filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;

    items.forEach(item => {
      if (filter === "all" || item.classList.contains(filter)) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    });
  });
});