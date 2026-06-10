# 💼 Employee Payroll Management System — MongoDB

A NoSQL database project implementing a fully functional Employee Payroll Management System using **MongoDB Atlas**. The project covers database design, collection modelling, CRUD operations, aggregation pipelines, and indexing — developed as part of the Advanced Database Management System course at Punjab University of Information Technology.

---


## 📁 Repository Structure

| File | Description |
|------|-------------|
| `Employee_Payroll_mongodb.js` | Complete MongoDB script — collection creation, data insertion, CRUD operations, aggregation pipelines, and indexes |
| `employee_payroll_mongodb_report.pdf` | Full project report with database design, schema, query screenshots, and analysis |

---

## 🗄️ Database Overview

**Database Name:** `EmployeePayrollDB`  
**Platform:** MongoDB Atlas (Free Tier M0, AWS — Mumbai)  
**MongoDB Version:** 8.0.21  
**Connection:** MongoDB Shell (mongosh 2.8.2)

### Collections

| Collection | Description |
|------------|-------------|
| `employees` | Core employee records with embedded allowances & deductions |
| `departments` | Department names and manager references |
| `jobs` | Job titles and basic salary information |
| `payroll` | Monthly salary records per employee |
| `attendance` | Daily attendance status per employee |
| `leave_records` | Leave applications and approval status |
| `salary_history` | Historical salary changes per job role |

### Net Salary Formula
```
Net Salary = Basic Salary + Total Allowances − Total Deductions
```

---

## ⚙️ How to Run

1. Install [MongoDB Shell (mongosh)](https://www.mongodb.com/try/download/shell) or connect via MongoDB Atlas.
2. Connect to your Atlas cluster:
   ```bash
   mongosh "mongodb+srv://<your-cluster-url>" --apiVersion 1 --username <your-username>
   ```
3. Select the database:
   ```js
   use EmployeePayrollDB
   ```
4. Run the script:
   ```bash
   load("Employee_Payroll_mongodb.js")
   ```

---

## 🔍 Key Features

- **Embedded documents** — allowances and deductions stored inside each employee record for fast retrieval
- **Cross-collection referencing** — via `emp_id`, `dept_id`, and `job_id` fields
- **Aggregation pipelines** — average net salary per department, highest paid employee
- **Indexes** — on `email`, `dept_id`, `emp_id`, and `att_date` for optimized query performance
- **Full CRUD** — insert, find, filter, update (`$set`), and delete operations demonstrated
