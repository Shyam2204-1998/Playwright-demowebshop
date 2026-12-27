@echo off

echo Installing Dependencies
call npm ci
if errorlevel 1 exit /b 1

echo Cleaning Old Allure Results
if exist allure-results rmdir /s /q allure-results

echo Running Smoke Tests
call npm run test:smoke
if errorlevel 1 exit /b 1

echo Running Regression Tests
call npm run test:regression
if errorlevel 1 exit /b 1

echo Generating Allure Report
call npx allure generate allure-results --clean -o allure-final
if errorlevel 1 exit /b 1

echo Execution Completed
exit /b 0
