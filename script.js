// ================= IMAGE GALLERY =================

// Gallery elements
const galleryItems = document.querySelectorAll(".gallery-item");
const filterButtons = document.querySelectorAll(".filter-btn");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");

const closeBtn = document.getElementById("closeBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");


// Current image
let currentIndex = 0;

// Visible gallery images
let visibleItems = [];


// ================= UPDATE VISIBLE IMAGES =================

function updateVisibleItems() {

    visibleItems = Array.from(galleryItems).filter(item => {

        return window.getComputedStyle(item).display !== "none";

    });

}


// ================= IMAGE FILTER =================

filterButtons.forEach(button => {

    button.addEventListener("click", function () {

        // Remove active class from all buttons
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Add active class to clicked button
        this.classList.add("active");

        const filter = this.dataset.filter;


        // Show / hide gallery items
        galleryItems.forEach(item => {

            const category = item.dataset.category;

            if (filter === "all" || category === filter) {

                item.style.display = "block";

            } else {

                item.style.display = "none";

            }

        });


        // Update visible images
        updateVisibleItems();

    });

});


// ================= OPEN LIGHTBOX =================

galleryItems.forEach(item => {

    item.addEventListener("click", function () {

        updateVisibleItems();

        currentIndex = visibleItems.indexOf(this);

        showImage();

        lightbox.classList.add("active");

        document.body.style.overflow = "hidden";

    });

});


// ================= SHOW CURRENT IMAGE =================

function showImage() {

    if (visibleItems.length === 0) {
        return;
    }

    const image =
        visibleItems[currentIndex].querySelector("img");

    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;

}


// ================= NEXT IMAGE =================

nextBtn.addEventListener("click", function (event) {

    event.stopPropagation();

    currentIndex++;

    if (currentIndex >= visibleItems.length) {

        currentIndex = 0;

    }

    showImage();

});


// ================= PREVIOUS IMAGE =================

prevBtn.addEventListener("click", function (event) {

    event.stopPropagation();

    currentIndex--;

    if (currentIndex < 0) {

        currentIndex = visibleItems.length - 1;

    }

    showImage();

});


// ================= CLOSE LIGHTBOX =================

function closeLightbox() {

    lightbox.classList.remove("active");

    document.body.style.overflow = "auto";

}


// Close button
closeBtn.addEventListener("click", closeLightbox);


// ================= CLOSE WHEN CLICKING BACKGROUND =================

lightbox.addEventListener("click", function (event) {

    if (event.target === lightbox) {

        closeLightbox();

    }

});


// ================= KEYBOARD CONTROLS =================

document.addEventListener("keydown", function (event) {

    // Do nothing if lightbox is closed
    if (!lightbox.classList.contains("active")) {
        return;
    }


    // Right arrow → Next image
    if (event.key === "ArrowRight") {

        currentIndex++;

        if (currentIndex >= visibleItems.length) {
            currentIndex = 0;
        }

        showImage();

    }


    // Left arrow → Previous image
    if (event.key === "ArrowLeft") {

        currentIndex--;

        if (currentIndex < 0) {
            currentIndex = visibleItems.length - 1;
        }

        showImage();

    }


    // Escape → Close
    if (event.key === "Escape") {

        closeLightbox();

    }

});


// ================= INITIAL SETUP =================

updateVisibleItems();