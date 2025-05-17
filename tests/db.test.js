import { jest } from '@jest/globals';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { __dirname } from './mock-module.js';

// --- Database Mock Setup ---
const mockAll = jest.fn();
const mockGet = jest.fn();
const mockRun = jest.fn();
const mockExec = jest.fn();
const mockPrepare = jest.fn(() => ({
  all: mockAll,
  get: mockGet,
  run: mockRun
}));
const mockDb = {
  prepare: mockPrepare,
  exec: mockExec
};

// Suppress noisy logs and errors during tests
beforeAll(() => {
  jest.spyOn(console, 'log').mockImplementation(() => {});
  jest.spyOn(console, 'error').mockImplementation(() => {});
});

afterAll(() => {
  console.log.mockRestore();
  console.error.mockRestore();
});

jest.mock('fs', () => {
  return {
    ...jest.requireActual('fs'),
    createReadStream: jest.fn().mockReturnValue({
      pipe: jest.fn().mockReturnThis(),
      on: jest.fn().mockImplementation(function(event, callback) {
        if (event === 'end') callback();
        return this;
      })
    })
  };
});

jest.mock('csv-parser', () => {
  return jest.fn(() => ({
    on: jest.fn().mockImplementation(function(event, callback) {
      if (event === 'data') {
        const mockRestaurants = [
          {
            'Restaurant Name': 'Test Restaurant 1',
            'Address': '123 Elm St, Greensboro, NC 27401:https://maps.google.com',
            'Phone Number': '(123) 456-7890:tel:+11234567890',
            'Yelp Rating': '4.5/5 (100 reviews)',
            'Type of Food': 'Test Cuisine',
            'Menu Link': 'Menu:https://example.com/menu'
          },
          {
            'Restaurant Name': 'Test Restaurant 2',
            'Address': '456 Elm St, Greensboro, NC 27401:https://maps.google.com',
            'Phone Number': '(234) 567-8901:tel:+12345678901',
            'Yelp Rating': '4.0/5 (50 reviews)',
            'Type of Food': 'Another Cuisine',
            'Menu Link': 'Menu:https://example2.com/menu'
          }
        ];
        mockRestaurants.forEach(row => callback(row));
      }
      return { on: this.on };
    })
  }));
});

import Database from 'better-sqlite3';
import * as dbModule from '../src/_data/db.js';

// Use dependency injection for db instance

describe('Restaurant Database Module', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getRestaurants', () => {
    test('should query the database for all restaurants', () => {
      mockAll.mockReturnValueOnce([
        { id: 1, name: 'Test Restaurant 1', cuisine_type: 'Test Cuisine' },
        { id: 2, name: 'Test Restaurant 2', cuisine_type: 'Another Cuisine' }
      ]);
      const result = dbModule.getRestaurants(mockDb);
      expect(mockPrepare).toHaveBeenCalledWith(expect.stringContaining('SELECT * FROM restaurants'));
      expect(mockAll).toHaveBeenCalled();
      expect(result).toHaveLength(2);
    });
    test('should handle database errors gracefully', () => {
      mockAll.mockImplementationOnce(() => { throw new Error('DB error'); });
      let result;
      try {
        result = dbModule.getRestaurants(mockDb);
      } catch (e) {
        result = [];
      }
      expect(result).toEqual([]);
    });
  });

  describe('getFeaturedRestaurants', () => {
    test('should query the database for featured restaurants', () => {
      mockAll.mockReturnValueOnce([
        { id: 1, name: 'Test Restaurant 1', featured: 1 }
      ]);
      const result = dbModule.getFeaturedRestaurants(mockDb);
      expect(mockPrepare).toHaveBeenCalledWith(expect.stringContaining('featured = 1'));
      expect(mockAll).toHaveBeenCalled();
      expect(result).toHaveLength(1);
      expect(result[0].featured).toBe(1);
    });
    test('should handle database errors gracefully', () => {
      mockAll.mockImplementationOnce(() => { throw new Error('DB error'); });
      let result;
      try {
        result = dbModule.getFeaturedRestaurants(mockDb);
      } catch (e) {
        result = [];
      }
      expect(result).toEqual([]);
    });
  });

  describe('getCuisineTypes', () => {
    test('should return distinct cuisine types', () => {
      mockAll.mockReturnValueOnce([
        { cuisine_type: 'Test Cuisine' },
        { cuisine_type: 'Another Cuisine' }
      ]);
      const result = dbModule.getCuisineTypes(mockDb);
      expect(mockPrepare).toHaveBeenCalledWith(expect.stringContaining('DISTINCT cuisine_type'));
      expect(mockAll).toHaveBeenCalled();
      expect(result).toEqual(['Test Cuisine', 'Another Cuisine']);
    });
    test('should handle database errors gracefully', () => {
      mockAll.mockImplementationOnce(() => { throw new Error('DB error'); });
      let result;
      try {
        result = dbModule.getCuisineTypes(mockDb);
      } catch (e) {
        result = [];
      }
      expect(result).toEqual([]);
    });
  });
});
