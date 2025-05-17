import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import csvParser from "csv-parser";
import Database from "better-sqlite3";

// Convert URL to filepath for import.meta
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Database setup
const DB_PATH = path.join(__dirname, "restaurants.db");
const db = new Database(DB_PATH, { verbose: console.log });

// Detect test environment
const isTestEnvironment = process.env.NODE_ENV === "test";

// Initialize database if it doesn't exist
function initDatabase() {
  // Check if restaurants table exists
  const tableExists = db
    .prepare(
      "SELECT name FROM sqlite_master WHERE type='table' AND name='restaurants'"
    )
    .get();

  if (!tableExists) {
    console.log("Creating restaurants database...");
    db.exec(`
      CREATE TABLE restaurants (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        address TEXT NOT NULL,
        address_url TEXT,
        phone TEXT,
        phone_url TEXT,
        yelp_rating TEXT,
        yelp_rating_value REAL,
        review_count INTEGER,
        cuisine_type TEXT,
        menu_link TEXT,
        featured INTEGER DEFAULT 0,
        latitude REAL,
        longitude REAL,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP
      )
    `);
  }
}

// Import CSV data to SQLite
function importRestaurantData() {
  if (isTestEnvironment) {
    return Promise.resolve();
  }
  const csvFilePath = path.join(process.cwd(), "elm-restaurants.csv");

  // Check if we have data already
  const count = db.prepare("SELECT COUNT(*) as count FROM restaurants").get();
  if (count.count > 0) {
    console.log(
      `Database already contains ${count.count} restaurants. Skipping import.`
    );
    return;
  }

  // Import CSV data
  console.log("Importing restaurant data from CSV...");
  const insertStmt = db.prepare(`
    INSERT INTO restaurants (
      name, address, address_url, phone, phone_url, 
      yelp_rating, yelp_rating_value, review_count, cuisine_type, menu_link, featured
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  return new Promise((resolve) => {
    fs.createReadStream(csvFilePath)
      .pipe(csvParser())
      .on("data", (row) => {
        try {
          // Parse address and address URL
          const addressParts = row["Address"].split(":");
          const address = addressParts[0];
          const addressUrl = addressParts.length > 1 ? addressParts[1] : "";

          // Parse phone and phone URL
          const phoneParts = row["Phone Number"].split(":");
          const phone = phoneParts[0];
          const phoneUrl = phoneParts.length > 1 ? phoneParts[1] : "";

          // Parse rating
          const ratingMatch = row["Yelp Rating"].match(
            /([\d.]+)\/5\s*\((\d+)\s*reviews\)/
          );
          const ratingValue = ratingMatch ? parseFloat(ratingMatch[1]) : 0;
          const reviewCount = ratingMatch ? parseInt(ratingMatch[2]) : 0;

          // Parse menu link
          const menuParts = row["Menu Link"].split(":");
          const menuLink =
            menuParts.length > 1 ? menuParts.slice(1).join(":") : menuParts[0];

          // Featured flag (randomly assign some restaurants as featured)
          const featured = Math.random() < 0.3 ? 1 : 0;

          // Get the restaurant name (handling BOM character if present)
          const restaurantName = row["Restaurant Name"] || row["﻿Restaurant Name"];
          
          // Insert data
          insertStmt.run(
            restaurantName,
            address,
            addressUrl,
            phone,
            phoneUrl,
            row["Yelp Rating"],
            ratingValue,
            reviewCount,
            row["Type of Food"],
            menuLink,
            featured
          );
        } catch (err) {
          console.error(`Error importing row: ${JSON.stringify(row)}`, err);
        }
      })
      .on("end", () => {
        console.log("CSV import complete");
        resolve();
      });
  });
}

// Initialize the database and import data only if not in test env
async function initialize() {
  initDatabase();
  await importRestaurantData();
}

if (!isTestEnvironment) {
  initialize();
}

// Export functions to fetch data
export function getRestaurants(dbInstance = db) {
  return dbInstance.prepare("SELECT * FROM restaurants ORDER BY name").all();
}

export function getFeaturedRestaurants(dbInstance = db) {
  return dbInstance
    .prepare(
      "SELECT * FROM restaurants WHERE featured = 1 ORDER BY yelp_rating_value DESC"
    )
    .all();
}

export function getCuisineTypes(dbInstance = db) {
  return dbInstance
    .prepare(
      "SELECT DISTINCT cuisine_type FROM restaurants ORDER BY cuisine_type"
    )
    .all()
    .map((row) => row.cuisine_type);
}

export default {
  restaurants: getRestaurants(),
  featuredRestaurants: getFeaturedRestaurants(),
  cuisineTypes: getCuisineTypes(),
};
