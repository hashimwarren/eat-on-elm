// jest.config.js
export default {
  testEnvironment: "jest-environment-jsdom",
  transform: {},
  moduleNameMapper: {
    '^(\\.{1,2}/.*)\\.js$': '$1',
  },
  verbose: true
};
