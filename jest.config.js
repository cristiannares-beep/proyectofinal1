module.exports = {
    testEnvironment: 'node',
    testMatch: ['**/__tests__/**/*.test.js'],
    collectCoverageFrom: ['routes/**/*.js', 'middleware/**/*.js', 'models/**/*.js'],
    coveragePathIgnorePatterns: ['/node_modules/'],
    testTimeout: 10000,
    verbose: true
};
