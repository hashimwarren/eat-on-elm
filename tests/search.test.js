/**
 * @jest-environment jsdom
 */
import { jest } from "@jest/globals";

describe("Restaurant Search and Filter Functionality", () => {
  let restaurantItems;
  let cuisineFilter;
  let ratingFilter;

  // Set up DOM elements before tests
  beforeEach(() => {
    // Create mock DOM elements
    document.body.innerHTML = `
      <form id="filter-form">
        <select id="cuisine-filter">
          <option value="all">All Cuisines</option>
          <option value="french">French</option>
          <option value="american">American</option>
        </select>
        <select id="rating-filter">
          <option value="0">Any Rating</option>
          <option value="3">3+ Stars</option>
          <option value="4">4+ Stars</option>
        </select>
      </form>
      <div id="results-count">6</div>
      <div id="restaurant-container">
        <div class="restaurant-item" data-cuisine="french" data-rating="4.7"></div>
        <div class="restaurant-item" data-cuisine="american" data-rating="4.5"></div>
        <div class="restaurant-item" data-cuisine="french" data-rating="3.8"></div>
        <div class="restaurant-item" data-cuisine="american" data-rating="3.2"></div>
        <div class="restaurant-item" data-cuisine="cajun" data-rating="4.6"></div>
        <div class="restaurant-item" data-cuisine="peruvian" data-rating="4.3"></div>
      </div>
    `;

    // Get reference to DOM elements
    restaurantItems = document.querySelectorAll(".restaurant-item");
    cuisineFilter = document.getElementById("cuisine-filter");
    ratingFilter = document.getElementById("rating-filter");

    // Mock function for updateVisibleCount
    global.updateVisibleCount = jest.fn();

    // Load our script code into a function we can test
    global.initFilters = function () {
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
    };

    // Initialize the filter functionality
    initFilters();
  });

  test("should show all restaurants initially", () => {
    // Check all items are visible initially
    restaurantItems.forEach((item) => {
      expect(item.classList.contains("hidden")).toBe(false);
    });
  });

  test("should filter restaurants by cuisine", () => {
    // Set cuisine filter to French
    cuisineFilter.value = "french";
    cuisineFilter.dispatchEvent(new Event("change", { bubbling: true }));

    // Trigger the form change event
    document.getElementById("filter-form").dispatchEvent(new Event("change"));

    // Check that only French restaurants are visible
    restaurantItems.forEach((item) => {
      if (item.dataset.cuisine === "french") {
        expect(item.classList.contains("hidden")).toBe(false);
      } else {
        expect(item.classList.contains("hidden")).toBe(true);
      }
    });
  });

  test("should filter restaurants by rating", () => {
    // Set rating filter to 4+
    ratingFilter.value = "4";

    // Trigger the form change event
    document.getElementById("filter-form").dispatchEvent(new Event("change"));

    // Check that only 4+ rated restaurants are visible
    restaurantItems.forEach((item) => {
      const rating = parseFloat(item.dataset.rating);
      if (rating >= 4) {
        expect(item.classList.contains("hidden")).toBe(false);
      } else {
        expect(item.classList.contains("hidden")).toBe(true);
      }
    });
  });

  test("should combine cuisine and rating filters", () => {
    // Set both filters
    cuisineFilter.value = "american";
    ratingFilter.value = "4";

    // Trigger the form change event
    document.getElementById("filter-form").dispatchEvent(new Event("change"));

    // Check correct filtering
    restaurantItems.forEach((item) => {
      const cuisine = item.dataset.cuisine;
      const rating = parseFloat(item.dataset.rating);

      if (cuisine === "american" && rating >= 4) {
        expect(item.classList.contains("hidden")).toBe(false);
      } else {
        expect(item.classList.contains("hidden")).toBe(true);
      }
    });
  });
});
// No local imports to update in this file.
