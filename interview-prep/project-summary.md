# RetailOne POS — Interview Preparation

## Tell Me About This Project

"I built the RetailOne POS QA Automation Suite as a self-learning portfolio
project to convert my 6 years of manual testing experience into hands-on
automation skills. The project simulates a fictional enterprise retail POS
modernization — the type of complex integration project I have worked on
in my manual testing career.

I built a Node.js Express mock API with 10 endpoints, wrote a Postman
collection with 26 automated assertions, created 17 Playwright UI tests
across login, product search, and sale transaction modules, and set up
GitHub Actions CI/CD pipelines that run all tests automatically on every
push. Everything is documented — test plan, test scenarios, defect samples,
RTM, and interview explanations."

---

## What Was Your Role?

"This is a solo portfolio project. I acted as QA Lead, test designer,
automation engineer, and DevOps engineer. I designed the test strategy,
created synthetic test data, built the mock API, wrote all automation
scripts, configured CI/CD, and documented everything."

---

## How Did You Convert Manual Test Cases to Automation?

"I followed a direct mapping approach. For every manual test case I had
documented — for example TC001 Login with valid cashier — I created an
equivalent Playwright test with the same ID, same steps, and same
expected result. The manual test case became the specification for the
automation script. I used the Page Object Model so test steps read almost
identically to manual test case steps."

---

## What Challenges Did You Face?

"Three main challenges. First, Express static file serving was intercepting
my health check API route — I fixed it by moving the route above the static
middleware. Second, Postman environment variables were exported with empty
values — I learned that Initial Value and Current Value are separate fields
and both must be filled. Third, GitHub Actions authentication required a
Personal Access Token instead of a password — a common first-time Git issue."

---

## How Did You Handle Test Data?

"I created 100% synthetic data — fake users, products, prices, transactions,
payments, and alerts. All data files include a disclaimer confirming no real
company or production data is used. This is the same principle I applied in
real projects — never use live data in test environments."

---

## How Did You Use GitHub Actions?

"I created two separate workflows — one for API tests using Newman and one
for UI tests using Playwright. Both trigger on every push to the master branch.
The workflow starts the mock API server in the background, installs dependencies,
runs the full test suite, and uploads HTML reports as downloadable artifacts.
Both pipelines show green status badges on the repository README."

---

## What Is Your Automation Framework Structure?

"I used the Page Object Model pattern for Playwright. Each screen has its own
page class — LoginPage, ProductPage, SalePage — containing all locators and
actions for that screen. Test files import these page objects and use them to
write clean, readable test scenarios. This separates page interaction logic from
test assertion logic, making the framework easy to maintain."

---

## What Would You Improve Next?

"I would add data-driven testing using external CSV files for Playwright,
implement Allure reporting for richer test history, add a returns and refunds
UI module to increase test coverage, and build the Selenium Java TestNG
framework as a second automation option for companies that require Java."

---

## How Did You Use AI Tools?

"I used Claude as a learning assistant — to understand automation concepts,
debug errors, and improve documentation. Every output was manually reviewed
and validated before being added to the project. I never blindly copied
AI-generated code. AI helped me learn faster but my QA judgment, test
design decisions, and understanding of every line of code are entirely my own."