# Nexora POS

# 02 - System Blueprint

Version: 1.0

---

# Purpose

This document defines the complete architecture of Nexora POS.

It describes how every module connects together before implementation begins.

This document is the technical foundation of the project.

---

# System Overview

Nexora POS is built as a modular business platform.

Every module is independent but connected through shared business data.

The architecture must support:

- Single Shop
- Distributor
- Multi Warehouse
- Future Multi Branch
- Future Multi Business

without rewriting the system.

---

# Core Architecture

```
                        Dashboard
                            │
     ┌──────────────────────┼──────────────────────┐
     │                      │                      │
     ▼                      ▼                      ▼
  Products             Customers             Suppliers
     │                      │                      │
     └──────────────┬────────┴──────────────┬──────┘
                    ▼                       ▼
               Purchase                 Sales (POS)
                    │                       │
                    ▼                       ▼
                Warehouse             Payments
                    │                       │
                    └──────────────┬────────┘
                                   ▼
                              Inventory
                                   │
                                   ▼
                                Reports
```

---

# Module List

## Dashboard

Purpose

Display business status immediately after login.

Functions

- Today's Sales
- Today's Profit
- Cash Balance
- Customer Credit
- Supplier Payable
- Low Stock
- Pending Deliveries
- Purchase Waiting

---

## Products

Purpose

Manage every product sold by the business.

Contains

- Products
- Categories
- Brands
- Units
- Barcode
- SKU
- Selling Price
- Purchase Price
- Reorder Level

---

## Customers

Purpose

Manage customers and customer credit.

Contains

- Customer Profile
- Credit Balance
- Payment History
- Purchase History
- Outstanding Balance

---

## Suppliers

Purpose

Manage suppliers and purchasing.

Contains

- Supplier Profile
- Purchase History
- Payable Balance
- Contact Information

---

## Purchase

Purpose

Receive products from suppliers.

Workflow

Supplier

↓

Purchase Order

↓

Goods Receive

↓

Warehouse

↓

Inventory Update

---

## Warehouse

Purpose

Physical stock management.

Contains

- Warehouse List
- Stock Transfer
- Stock Adjustment
- Damaged Stock
- Receiving
- Dispatch

---

## Inventory

Purpose

Maintain current stock quantity.

Contains

- Current Stock
- Stock Ledger
- Stock Movement
- Opening Stock
- Closing Stock

---

## POS (Sales)

Purpose

Sell products quickly.

Workflow

Barcode

↓

Product

↓

Quantity

↓

Discount

↓

Payment

↓

Receipt

↓

Inventory Update

↓

Report Update

---

## Payments

Purpose

Manage incoming money.

Supports

- Cash
- Credit
- Partial Payment
- Payment History

---

## Expenses

Purpose

Track business expenses.

Examples

- Fuel
- Salary
- Internet
- Electricity
- Office Expense

---

## Reports

Purpose

Generate business reports automatically.

Contains

- Daily Sales
- Monthly Sales
- Profit
- Inventory
- Customer
- Supplier
- Cash Flow

---

## Settings

Purpose

Configure the system.

Contains

- Business Information
- Printer
- Currency
- Language
- Backup
- Restore
- User Management

---

End of Part 1