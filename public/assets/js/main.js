document.addEventListener("DOMContentLoaded", () => {
  initFilters();
  initLocationSort();
  setupFormValidation();
});

/**
 * Initialize restaurant filters
 */
function initFilters() {
  const filterForm = document.getElementById("filter-form");
  if (!filterForm) return;

  const cuisineFilter = document.getElementById("cuisine-filter");
  const ratingFilter = document.getElementById("rating-filter");
  const restaurantItems = document.querySelectorAll(".restaurant-item");

  filterForm.addEventListener("change", () => {
    const selectedCuisine = cuisineFilter.value;
    const selectedRating = parseFloat(ratingFilter.value) || 0;

    restaurantItems.forEach((item) => {
      const cuisine = item.dataset.cuisine;
      const rating = parseFloat(item.dataset.rating) || 0;

      const cuisineMatch =
        selectedCuisine === "all" || cuisine === selectedCuisine;
      const ratingMatch = rating >= selectedRating;

      if (cuisineMatch && ratingMatch) {
        item.classList.remove("hidden");
      } else {
        item.classList.add("hidden");
      }
    });

    // Update UI with count of visible restaurants
    updateVisibleCount();
  });

  function updateVisibleCount() {
    const visibleItems = document.querySelectorAll(
      ".restaurant-item:not(.hidden)"
    );
    const countElement = document.getElementById("results-count");
    if (countElement) {
      countElement.textContent = visibleItems.length;
    }
  }
}

/**
 * Initialize location-based sorting
 */
function initLocationSort() {
  const sortByLocationBtn = document.getElementById("sort-by-location");
  if (!sortByLocationBtn) return;

  sortByLocationBtn.addEventListener("click", () => {
    // Check if geolocation is available
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser");
      return;
    }

    // Show loading state
    sortByLocationBtn.textContent = "Finding your location...";
    sortByLocationBtn.disabled = true;

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const userLat = position.coords.latitude;
        const userLng = position.coords.longitude;

        const restaurantContainer = document.getElementById(
          "restaurant-container"
        );
        const restaurants = Array.from(
          document.querySelectorAll(".restaurant-item")
        );

        // Calculate distance for each restaurant
        restaurants.forEach((restaurant) => {
          const lat = parseFloat(restaurant.dataset.lat);
          const lng = parseFloat(restaurant.dataset.lng);

          if (lat && lng) {
            const distance = calculateDistance(userLat, userLng, lat, lng);
            restaurant.dataset.distance = distance;
          }
        });

        // Sort restaurants by distance
        const sortedRestaurants = restaurants
          .filter((r) => r.dataset.distance)
          .sort(
            (a, b) =>
              parseFloat(a.dataset.distance) - parseFloat(b.dataset.distance)
          );

        // Re-append restaurants in sorted order
        sortedRestaurants.forEach((restaurant) => {
          restaurantContainer.appendChild(restaurant);
        });

        // Restore button state
        sortByLocationBtn.textContent = "Sort by Distance";
        sortByLocationBtn.disabled = false;

        // Show a small notification
        const notification = document.createElement("div");
        notification.className =
          "fixed bottom-4 right-4 bg-primary text-white px-4 py-2 rounded-md shadow-lg";
        notification.textContent = "Restaurants sorted by distance!";
        document.body.appendChild(notification);

        setTimeout(() => {
          notification.remove();
        }, 3000);
      },
      (error) => {
        console.error("Error getting location:", error);
        sortByLocationBtn.textContent = "Sort by Distance";
        sortByLocationBtn.disabled = false;
        alert(
          "Unable to access your location. Please check your browser permissions."
        );
      }
    );
  });

  // Calculate distance between two coordinates using Haversine formula
  function calculateDistance(lat1, lng1, lat2, lng2) {
    const R = 6371; // Earth radius in km
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLng = ((lng2 - lng1) * Math.PI) / 180;

    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLng / 2) *
        Math.sin(dLng / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }
}

/**
 * Initialize form validation for contact form
 */
function setupFormValidation() {
  const contactForm = document.getElementById("contact-form");
  if (!contactForm) return;

  contactForm.addEventListener("submit", (event) => {
    let isValid = true;
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const subjectInput = document.getElementById("subject");
    const messageInput = document.getElementById("message");

    // Reset error states
    [nameInput, emailInput, subjectInput, messageInput].forEach((input) => {
      input.classList.remove("border-red-500");
      const errorEl = input.parentNode.querySelector(".error-message");
      if (errorEl) errorEl.remove();
    });

    // Validate name
    if (!nameInput.value.trim()) {
      showError(nameInput, "Name is required");
      isValid = false;
    }

    // Validate email
    if (!emailInput.value.trim()) {
      showError(emailInput, "Email is required");
      isValid = false;
    } else if (!isValidEmail(emailInput.value)) {
      showError(emailInput, "Please enter a valid email address");
      isValid = false;
    }

    // Validate subject
    if (!subjectInput.value.trim()) {
      showError(subjectInput, "Subject is required");
      isValid = false;
    }

    // Validate message
    if (!messageInput.value.trim()) {
      showError(messageInput, "Message is required");
      isValid = false;
    }

    if (!isValid) {
      event.preventDefault();
    }
  });

  function showError(input, message) {
    input.classList.add("border-red-500");
    const errorDiv = document.createElement("div");
    errorDiv.className = "error-message text-red-500 text-sm mt-1";
    errorDiv.textContent = message;
    input.parentNode.appendChild(errorDiv);
  }

  function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  }
}
