function showGallery(which) {
  if (!which) {
    console.warn("showGallery called with undefined, defaulting to 'big'");
    which = "big";
  }

  console.log("showGallery called with:", which);

  const big = document.getElementById("gallery-big");
  const small = document.getElementById("gallery-small");

  if (!big || !small) {
    console.error("Gallery elements not found!");
    return;
  }

  // Hide both galleries
  big.classList.add("hidden");
  small.classList.add("hidden");

  // Show the selected one
  const galleryToShow = document.getElementById(`gallery-${which}`);
  if (!galleryToShow) {
    console.error(`Gallery ID gallery-${which} not found`);
    return;
  }
  galleryToShow.classList.remove("hidden");

  // Update button active state
  document.querySelectorAll(".gallery-toggle button").forEach(btn =>
    btn.classList.remove("active")
  );
  const button = document.querySelector(`.gallery-toggle button[onclick*="${which}"]`);
  if (button) button.classList.add("active");

  // Save selection in localStorage
  localStorage.setItem("lastGallery", which);
  console.log("Saved to localStorage:", localStorage.getItem("lastGallery"));
}

// Restore last gallery on page load or when navigating back
window.addEventListener("pageshow", () => {
  const lastGallery = localStorage.getItem("lastGallery") || "big";
  console.log("pageshow fired, restoring gallery:", lastGallery);
  showGallery(lastGallery);
});

