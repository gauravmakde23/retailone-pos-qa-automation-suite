![API Tests](https://github.com/gauravmakde23/retailone-pos-qa-automation-suite/actions/workflows/api-tests.yml/badge.svg)
![UI Tests](https://github.com/gauravmakde23/retailone-pos-qa-automation-suite/actions/workflows/playwright.yml/badge.svg)

# RetailOne POS QA Automation Suite

> A fictional enterprise retail POS modernization QA automation portfolio project.
> All data is 100% synthetic. No real company, customer, or production data is used.

---

## Project Overview

RetailOne is a fictional retail company replacing its legacy POS system with a 
modern cloud-connected platform. This project tests the new POS ecosystem including 
product data, pricing, sales, returns, payments, reconciliation, and role-based access.

Built as a self-learning portfolio project to demonstrate manual testing experience 
combined with hands-on automation testing skills.

---

## Tech Stack

| Tool | Purpose |
|---|---|
| Node.js + Express | Mock API server |
| Postman | API test collection |
| Newman | CLI test runner |
| Playwright | UI automation (Day 2) |
| GitHub Actions | CI/CD pipeline |

---

## Modules Covered

1. Product Master Data
2. Pricing and Promotions
3. Data Ingestion Adapter
4. POS Sales
5. Returns and Refunds
6. Cash Office
7. Payment and Reconciliation
8. Tax Calculation
9. Transaction Export
10. Role-Based Access
11. Monitoring and Alerts
12. Cutover and Regression

---

## How to Run

### 1. Start the Mock API
```bash
cd mock-api
npm install
node server.js
```

### 2. Run API Tests via Newman
```bash
newman run postman/collection.json -e postman/environment.json --reporters cli,htmlextra --reporter-htmlextra-export reports/api-test-report.html
```

---

## Test Results

![API Test Report](reports/screenshots/api-test-report-screenshot.png)

---

## About This Project

- Built by: Gaurav
- Purpose: QA automation portfolio and self-learning
- Data: 100% synthetic — safe for public GitHub
- AI tools used: Claude (learning support and documentation assistance)
- All outputs manually reviewed and validated