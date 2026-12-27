call npm run test:smoke && call npm run test:regression
allure generate allure-results -o allure-final --clean
allure open allure-final