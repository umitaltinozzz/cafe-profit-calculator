# Cafe Profit Calculator

**Simple financial scenario calculator for estimating a cafe's monthly revenue, costs, taxes, and net profit.**

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-4.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Create React App](https://img.shields.io/badge/Create_React_App-5-09D3AC?style=for-the-badge&logo=createreactapp&logoColor=white)](https://create-react-app.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)
[![Status](https://img.shields.io/badge/Status-Completed-success?style=for-the-badge)]()

---

## Overview

Cafe Profit Calculator is a lightweight web tool for estimating how much revenue and profit a cafe can generate based on daily sales volume, product prices, unit costs, fixed expenses, staff costs, and tax rates.

The app was built as a practical business calculator for quick "what if" scenarios: changing rent, staff count, coffee sales, dessert margins, VAT, corporate tax, and withholding assumptions to see how they affect monthly profitability.

## Problem

Opening or operating a cafe often starts with rough assumptions:

- How many coffees should be sold daily to cover rent and payroll?
- Which product category contributes the most profit?
- How much does VAT separation change the real revenue?
- What happens after corporate tax and profit distribution withholding?
- How long would it take to recover an initial investment?

This project turns those assumptions into a simple interactive calculator.

## Features

- Fixed expense inputs for rent, staff count, salary, and other monthly costs
- Product-level calculations for coffee, dessert, tea, and water
- Daily sales volume, sale price, and unit cost inputs
- VAT, corporate tax, and withholding rate controls
- Monthly revenue, cost, gross profit, and net profit calculation
- Product-level margin and unit profit table
- Estimated investment payback period
- Responsive single-page interface

## Project Status

Completed portfolio utility. This repository is kept public as a small React business calculator prototype; it is not a financial, accounting, or tax advisory tool.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React, TypeScript |
| Styling | Tailwind CSS |
| UI Icons | lucide-react |
| Tooling | Create React App, npm |

## Local Development

```bash
npm install
npm start
```

Production build:

```bash
npm run build
```

## Notes

All calculations are scenario-based and depend on user-entered assumptions. Real cafe profitability can vary based on location, seasonality, supplier costs, rent contracts, payroll obligations, tax rules, and operational efficiency.

## License

MIT License. See [LICENSE](LICENSE).
