import {
  getRestaurants,
  getFeaturedRestaurants,
  getCuisineTypes,
} from "./db.js";

// Export all data needed for templates
export default async function () {
  return {
    all: getRestaurants(),
    featured: getFeaturedRestaurants(),
    cuisineTypes: getCuisineTypes(),
  };
}
