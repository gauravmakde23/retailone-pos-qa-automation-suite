# RetailOne POS QA Automation Suite

> A fictional enterprise retail POS modernization QA automation portfolio project.
> All data is 100% synthetic. No real company, customer, employee, or production data is used.

![API Tests](https://github.com/gauravmakde23/retailone-pos-qa-automation-suite/actions/workflows/api-tests.yml/badge.svg)
![UI Tests](https://github.com/gauravmakde23/retailone-pos-qa-automation-suite/actions/workflows/playwright.yml/badge.svg)

---

## Project Overview

RetailOne is a fictional retail company replacing its legacy POS system with a
modern cloud-connected platform across selected stores. This portfolio project
tests the new POS ecosystem end-to-end — covering product data, pricing, sales,
returns, payments, reconciliation, role-based access, and monitoring.

Built as a self-learning portfolio project to demonstrate 6 years of manual
testing experience converting into hands-on automation testing skills.

---

## What This Project Demonstrates

| Skill | Evidence |
|---|---|
| Manual test case design | 12 modules with test scenarios and defect samples in `/docs` |
| API testing | 10 endpoints, 26 assertions via Postman + Newman |
| UI automation | 17 Playwright tests across 3 modules |
| Page Object Model | Separate page classes in `/playwright-tests/pages` |
| Synthetic test data | CSV and JSON data files in `/test-data` |
| CI/CD pipeline | GitHub Actions running on every push |
| Mock API design | Node.js Express server in `/mock-api` |
| Documentation | Full test plan, RTM, defect reports in `/docs` |

---

## Tech Stack

| Tool | Version | Purpose |
|---|---|---|
| Node.js | v24 LTS | Mock API runtime |
| Express | v4 | Mock API framework |
| Postman | v12 | API test collection |
| Newman | v6 | CLI test runner |
| Playwright | v1.44 | UI automation framework |
| GitHub Actions | — | CI/CD pipeline |

---

## Modules Covered

Product Master Data      — add, update, barcode, status validation
Pricing and Promotions   — base, markdown, clearance, effective date
Data Ingestion Adapter   — payload, retry, status, acknowledgement
POS Sales                — scan, quantity, payment, receipt, export
Returns and Refunds      — with/without receipt, refund modes
Cash Office              — till open/close, pay-in/out, reconciliation
Payment and Reconciliation — card, gift card, mixed, mismatch
Tax Calculation          — store-wise, category-wise, reversal
Transaction Export       — sales, returns, non-trade, sequence
Role-Based Access        — 8 user roles, permissions, least privilege
Monitoring and Alerts    — ingestion, retry, queue, payment alerts
Cutover and Regression   — migration checklist, go-live validation

---

## Test Summary

| Type | Tool | Count | Status |
|---|---|---|---|
| API Tests | Postman + Newman | 26 assertions | ✅ Passing |
| UI Tests | Playwright | 17 test cases | ✅ Passing |
| Manual Test Cases | Docs | 50+ scenarios | ✅ Documented |
| **Total** | | **43+ automated** | **✅ All green** |

---

## How to Run Locally

### Prerequisites
- Node.js v20 or higher
- Newman: `npm install -g newman`
- Newman HTML reporter: `npm install -g newman-reporter-htmlextra`

### 1. Clone the repository
```bash
git clone https://github.com/gauravmakde23/retailone-pos-qa-automation-suite.git
cd retailone-pos-qa-automation-suite
```

### 2. Install dependencies
```bash
cd mock-api && npm install && cd ..
npm install
```

### 3. Start the mock API server
```bash
cd mock-api
node server.js
```
Server runs at: `http://localhost:3000`

### 4. Run API tests
```bash
newman run postman/collection.json \
  -e postman/environment.json \
  --reporters cli,htmlextra \
  --reporter-htmlextra-export reports/api-test-report.html
```

### 5. Run UI tests
```bash
npx playwright test
npx playwright show-report reports/playwright-report
```

### 6. Run everything
```bash
npm run test:all
```

---

## Project Structure

retailone-pos-qa-automation-suite/
├── .github/workflows/          # GitHub Actions CI/CD
│   ├── api-tests.yml           # Newman API test pipeline
│   └── playwright.yml          # Playwright UI test pipeline
├── docs/                       # Manual testing documents
│   ├── test-plan.md
│   ├── test-scenarios.md
│   ├── manual-test-cases.md
│   ├── defect-report-samples.md
│   └── rtm.md
├── mock-api/                   # Node.js Express mock server
│   ├── data/                   # Synthetic JSON data files
│   ├── public/                 # Demo UI for Playwright tests
│   └── server.js               # API routes and logic
├── postman/                    # Postman collection and environment
│   ├── collection.json
│   └── environment.json
├── playwright-tests/           # Playwright UI automation
│   ├── pages/                  # Page Object Model classes
│   │   ├── LoginPage.js
│   │   ├── ProductPage.js
│   │   └── SalePage.js
│   └── tests/                  # Test spec files
│       ├── login.spec.js
│       ├── product-search.spec.js
│       └── sale-transaction.spec.js
├── test-data/                  # Synthetic CSV and JSON data
├── ai-assisted-qa-workflow/    # AI tool usage documentation
├── interview-prep/             # Interview Q&A answers
└── reports/                    # Test reports and screenshots

---

## CI/CD Pipeline

Every push to this repository automatically:
1. Starts the mock API server
2. Runs 10 API requests with 26 assertions via Newman
3. Runs 17 Playwright UI tests across 3 modules
4. Uploads HTML test reports as downloadable artifacts

---

## About This Project

- **Built by:** Gaurav
- **Background:** 6 years manual QA experience
- **Purpose:** Self-learning portfolio — manual to automation transition
- **Data:** 100% synthetic — safe for public GitHub
- **AI tools used:** Claude (learning support and documentation)
  - All outputs manually reviewed and validated
  - No confidential or production data involved