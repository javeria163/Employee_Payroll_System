// ============================================================
// EMPLOYEE PAYROLL MANAGEMENT SYSTEM - MongoDB
// ============================================================
// HOW TO USE:
// 1. Open MongoDB Atlas → Data Explorer
// 2. Create a database named: EmployeePayrollDB
// 3. Open Mongosh (shell) in Atlas
// 4. Copy and paste each section one by one
// ============================================================


// ============================================================
// STEP 1: SELECT DATABASE
// ============================================================
use("EmployeePayrollDB");


// ============================================================
// STEP 2: INSERT DEPARTMENTS
// ============================================================
db.departments.insertMany([
  { _id: 1, dept_name: "Human Resources", manager_id: 1 },
  { _id: 2, dept_name: "Information Technology", manager_id: 2 },
  { _id: 3, dept_name: "Finance", manager_id: 3 },
  { _id: 4, dept_name: "Marketing", manager_id: 4 },
  { _id: 5, dept_name: "Operations", manager_id: 5 }
]);


// ============================================================
// STEP 3: INSERT JOBS
// ============================================================
db.jobs.insertMany([
  { _id: 1, job_title: "HR Manager", basic_salary: 85000 },
  { _id: 2, job_title: "Software Engineer", basic_salary: 95000 },
  { _id: 3, job_title: "Finance Analyst", basic_salary: 80000 },
  { _id: 4, job_title: "Marketing Executive", basic_salary: 70000 },
  { _id: 5, job_title: "Operations Manager", basic_salary: 90000 },
  { _id: 6, job_title: "Junior Developer", basic_salary: 60000 },
  { _id: 7, job_title: "Accountant", basic_salary: 65000 }
]);


// ============================================================
// STEP 4: INSERT EMPLOYEES
// ============================================================
db.employees.insertMany([
  {
    _id: 1,
    emp_name: "Ali Hassan",
    email: "ali.hassan@company.com",
    hire_date: new Date("2020-03-15"),
    dept_id: 1,
    job_id: 1,
    allowances: [
      { allow_type: "Medical", amount: 5000, date_assigned: new Date("2020-03-15") },
      { allow_type: "Travel", amount: 3000, date_assigned: new Date("2020-03-15") }
    ],
    deductions: [
      { deduct_type: "Tax", amount: 8000, date_applicable: new Date("2020-03-15") },
      { deduct_type: "Insurance", amount: 2000, date_applicable: new Date("2020-03-15") }
    ]
  },
  {
    _id: 2,
    emp_name: "Sara Khan",
    email: "sara.khan@company.com",
    hire_date: new Date("2019-07-01"),
    dept_id: 2,
    job_id: 2,
    allowances: [
      { allow_type: "Medical", amount: 5000, date_assigned: new Date("2019-07-01") },
      { allow_type: "Internet", amount: 2000, date_assigned: new Date("2019-07-01") }
    ],
    deductions: [
      { deduct_type: "Tax", amount: 9500, date_applicable: new Date("2019-07-01") },
      { deduct_type: "Loan", amount: 5000, date_applicable: new Date("2022-01-01") }
    ]
  },
  {
    _id: 3,
    emp_name: "Usman Malik",
    email: "usman.malik@company.com",
    hire_date: new Date("2021-01-10"),
    dept_id: 3,
    job_id: 3,
    allowances: [
      { allow_type: "Travel", amount: 4000, date_assigned: new Date("2021-01-10") }
    ],
    deductions: [
      { deduct_type: "Tax", amount: 7500, date_applicable: new Date("2021-01-10") },
      { deduct_type: "Insurance", amount: 1500, date_applicable: new Date("2021-01-10") }
    ]
  },
  {
    _id: 4,
    emp_name: "Ayesha Raza",
    email: "ayesha.raza@company.com",
    hire_date: new Date("2022-05-20"),
    dept_id: 4,
    job_id: 4,
    allowances: [
      { allow_type: "Medical", amount: 3000, date_assigned: new Date("2022-05-20") }
    ],
    deductions: [
      { deduct_type: "Tax", amount: 6000, date_applicable: new Date("2022-05-20") }
    ]
  },
  {
    _id: 5,
    emp_name: "Bilal Ahmed",
    email: "bilal.ahmed@company.com",
    hire_date: new Date("2018-11-05"),
    dept_id: 5,
    job_id: 5,
    allowances: [
      { allow_type: "Medical", amount: 5000, date_assigned: new Date("2018-11-05") },
      { allow_type: "Travel", amount: 4000, date_assigned: new Date("2018-11-05") },
      { allow_type: "Housing", amount: 10000, date_assigned: new Date("2018-11-05") }
    ],
    deductions: [
      { deduct_type: "Tax", amount: 9000, date_applicable: new Date("2018-11-05") },
      { deduct_type: "Insurance", amount: 2500, date_applicable: new Date("2018-11-05") }
    ]
  },
  {
    _id: 6,
    emp_name: "Fatima Zaidi",
    email: "fatima.zaidi@company.com",
    hire_date: new Date("2023-02-14"),
    dept_id: 2,
    job_id: 6,
    allowances: [
      { allow_type: "Internet", amount: 1500, date_assigned: new Date("2023-02-14") }
    ],
    deductions: [
      { deduct_type: "Tax", amount: 5000, date_applicable: new Date("2023-02-14") }
    ]
  },
  {
    _id: 7,
    emp_name: "Hassan Tariq",
    email: "hassan.tariq@company.com",
    hire_date: new Date("2020-09-01"),
    dept_id: 3,
    job_id: 7,
    allowances: [
      { allow_type: "Travel", amount: 2000, date_assigned: new Date("2020-09-01") },
      { allow_type: "Medical", amount: 3000, date_assigned: new Date("2020-09-01") }
    ],
    deductions: [
      { deduct_type: "Tax", amount: 5500, date_applicable: new Date("2020-09-01") },
      { deduct_type: "Loan", amount: 3000, date_applicable: new Date("2023-01-01") }
    ]
  }
]);


// ============================================================
// STEP 5: INSERT PAYROLL
// ============================================================
db.payroll.insertMany([
  {
    _id: 1, emp_id: 1, job_id: 1,
    basic_salary: 85000,
    total_allowance: 8000, allowance_count: 2,
    total_deduction: 10000, deduction_count: 2,
    net_salary: 83000,
    pay_date: new Date("2025-04-30")
  },
  {
    _id: 2, emp_id: 2, job_id: 2,
    basic_salary: 95000,
    total_allowance: 7000, allowance_count: 2,
    total_deduction: 14500, deduction_count: 2,
    net_salary: 87500,
    pay_date: new Date("2025-04-30")
  },
  {
    _id: 3, emp_id: 3, job_id: 3,
    basic_salary: 80000,
    total_allowance: 4000, allowance_count: 1,
    total_deduction: 9000, deduction_count: 2,
    net_salary: 75000,
    pay_date: new Date("2025-04-30")
  },
  {
    _id: 4, emp_id: 4, job_id: 4,
    basic_salary: 70000,
    total_allowance: 3000, allowance_count: 1,
    total_deduction: 6000, deduction_count: 1,
    net_salary: 67000,
    pay_date: new Date("2025-04-30")
  },
  {
    _id: 5, emp_id: 5, job_id: 5,
    basic_salary: 90000,
    total_allowance: 19000, allowance_count: 3,
    total_deduction: 11500, deduction_count: 2,
    net_salary: 97500,
    pay_date: new Date("2025-04-30")
  },
  {
    _id: 6, emp_id: 6, job_id: 6,
    basic_salary: 60000,
    total_allowance: 1500, allowance_count: 1,
    total_deduction: 5000, deduction_count: 1,
    net_salary: 56500,
    pay_date: new Date("2025-04-30")
  },
  {
    _id: 7, emp_id: 7, job_id: 7,
    basic_salary: 65000,
    total_allowance: 5000, allowance_count: 2,
    total_deduction: 8500, deduction_count: 2,
    net_salary: 61500,
    pay_date: new Date("2025-04-30")
  }
]);


// ============================================================
// STEP 6: INSERT ATTENDANCE
// ============================================================
db.attendance.insertMany([
  { _id: 1,  emp_id: 1, att_date: new Date("2025-04-28"), status: "Present" },
  { _id: 2,  emp_id: 2, att_date: new Date("2025-04-28"), status: "Present" },
  { _id: 3,  emp_id: 3, att_date: new Date("2025-04-28"), status: "Absent" },
  { _id: 4,  emp_id: 4, att_date: new Date("2025-04-28"), status: "Present" },
  { _id: 5,  emp_id: 5, att_date: new Date("2025-04-28"), status: "Leave" },
  { _id: 6,  emp_id: 6, att_date: new Date("2025-04-28"), status: "Present" },
  { _id: 7,  emp_id: 7, att_date: new Date("2025-04-28"), status: "Present" },
  { _id: 8,  emp_id: 1, att_date: new Date("2025-04-29"), status: "Present" },
  { _id: 9,  emp_id: 2, att_date: new Date("2025-04-29"), status: "Absent" },
  { _id: 10, emp_id: 3, att_date: new Date("2025-04-29"), status: "Present" }
]);


// ============================================================
// STEP 7: INSERT LEAVE RECORDS
// ============================================================
db.leave_records.insertMany([
  {
    _id: 1, emp_id: 3,
    type: "Medical",
    start_date: new Date("2025-04-28"), end_date: new Date("2025-04-30"),
    status: "Approved"
  },
  {
    _id: 2, emp_id: 5,
    type: "Annual",
    start_date: new Date("2025-04-28"), end_date: new Date("2025-05-02"),
    status: "Approved"
  },
  {
    _id: 3, emp_id: 2,
    type: "Casual",
    start_date: new Date("2025-05-05"), end_date: new Date("2025-05-05"),
    status: "Pending"
  },
  {
    _id: 4, emp_id: 6,
    type: "Unpaid",
    start_date: new Date("2025-03-10"), end_date: new Date("2025-03-12"),
    status: "Rejected"
  },
  {
    _id: 5, emp_id: 7,
    type: "Annual",
    start_date: new Date("2025-06-01"), end_date: new Date("2025-06-07"),
    status: "Pending"
  }
]);


// ============================================================
// STEP 8: INSERT SALARY HISTORY
// ============================================================
db.salary_history.insertMany([
  { _id: 1, job_id: 1, basic_salary: 75000, salary_date: new Date("2022-01-01") },
  { _id: 2, job_id: 1, basic_salary: 80000, salary_date: new Date("2023-01-01") },
  { _id: 3, job_id: 1, basic_salary: 85000, salary_date: new Date("2024-01-01") },
  { _id: 4, job_id: 2, basic_salary: 80000, salary_date: new Date("2022-01-01") },
  { _id: 5, job_id: 2, basic_salary: 88000, salary_date: new Date("2023-01-01") },
  { _id: 6, job_id: 2, basic_salary: 95000, salary_date: new Date("2024-01-01") }
]);


// ============================================================
// STEP 9: CRUD OPERATIONS
// ============================================================

// ---------- CREATE (INSERT) ----------

// Insert a new employee
db.employees.insertOne({
  _id: 8,
  emp_name: "Zara Siddiqui",
  email: "zara.siddiqui@company.com",
  hire_date: new Date("2024-01-15"),
  dept_id: 2,
  job_id: 6,
  allowances: [
    { allow_type: "Internet", amount: 1500, date_assigned: new Date("2024-01-15") }
  ],
  deductions: [
    { deduct_type: "Tax", amount: 4500, date_applicable: new Date("2024-01-15") }
  ]
});


// ---------- READ (FIND) ----------

// Find all employees
db.employees.find();

// Find a specific employee by name
db.employees.find({ emp_name: "Sara Khan" });

// Find all employees in IT department (dept_id: 2)
db.employees.find({ dept_id: 2 });

// Find employees hired after 2021
db.employees.find({ hire_date: { $gt: new Date("2021-01-01") } });

// Find employees sorted by hire date (newest first)
db.employees.find().sort({ hire_date: -1 });

// Find all approved leave records
db.leave_records.find({ status: "Approved" });

// Find all absent attendance records
db.attendance.find({ status: "Absent" });

// Find payroll where net salary is greater than 80000
db.payroll.find({ net_salary: { $gt: 80000 } });


// ---------- UPDATE ----------

// Update employee email
db.employees.updateOne(
  { _id: 1 },
  { $set: { email: "ali.hassan.updated@company.com" } }
);

// Give all IT employees a new allowance
db.employees.updateMany(
  { dept_id: 2 },
  { $push: { allowances: { allow_type: "Performance Bonus", amount: 5000, date_assigned: new Date() } } }
);

// Approve a pending leave
db.leave_records.updateOne(
  { _id: 3 },
  { $set: { status: "Approved" } }
);

// Update net salary for employee 1
db.payroll.updateOne(
  { emp_id: 1 },
  { $set: { net_salary: 85000 } }
);


// ---------- DELETE ----------

// Delete a specific leave record
db.leave_records.deleteOne({ _id: 4 });

// Delete all attendance records with status Absent
db.attendance.deleteMany({ status: "Absent" });


// ============================================================
// STEP 10: FILTER AND SORT QUERIES
// ============================================================

// Employees in Finance department sorted by name
db.employees.find({ dept_id: 3 }).sort({ emp_name: 1 });

// Payroll sorted by net salary descending (highest paid first)
db.payroll.find().sort({ net_salary: -1 });

// Employees hired between 2019 and 2022
db.employees.find({
  hire_date: {
    $gte: new Date("2019-01-01"),
    $lte: new Date("2022-12-31")
  }
});

// Leave records of type Medical or Annual
db.leave_records.find({
  type: { $in: ["Medical", "Annual"] }
});

// Attendance for a specific date
db.attendance.find({ att_date: new Date("2025-04-28") }).sort({ emp_id: 1 });


// ============================================================
// STEP 11: AGGREGATION QUERIES
// ============================================================

// AGGREGATION 1: Average net salary per department
// (joins payroll with employees to group by dept_id)
db.payroll.aggregate([
  {
    $lookup: {
      from: "employees",
      localField: "emp_id",
      foreignField: "_id",
      as: "employee_info"
    }
  },
  { $unwind: "$employee_info" },
  {
    $group: {
      _id: "$employee_info.dept_id",
      avg_net_salary: { $avg: "$net_salary" },
      total_employees: { $sum: 1 }
    }
  },
  { $sort: { avg_net_salary: -1 } }
]);


// AGGREGATION 2: Total payroll cost per month
db.payroll.aggregate([
  {
    $group: {
      _id: { $month: "$pay_date" },
      total_payroll_cost: { $sum: "$net_salary" },
      total_employees_paid: { $sum: 1 }
    }
  },
  { $sort: { "_id": 1 } }
]);


// AGGREGATION 3: Count attendance status per employee
db.attendance.aggregate([
  {
    $group: {
      _id: "$emp_id",
      present_days: {
        $sum: { $cond: [{ $eq: ["$status", "Present"] }, 1, 0] }
      },
      absent_days: {
        $sum: { $cond: [{ $eq: ["$status", "Absent"] }, 1, 0] }
      },
      leave_days: {
        $sum: { $cond: [{ $eq: ["$status", "Leave"] }, 1, 0] }
      }
    }
  },
  { $sort: { _id: 1 } }
]);


// AGGREGATION 4: Highest paid employee
db.payroll.aggregate([
  { $sort: { net_salary: -1 } },
  { $limit: 1 },
  {
    $lookup: {
      from: "employees",
      localField: "emp_id",
      foreignField: "_id",
      as: "employee_info"
    }
  },
  { $unwind: "$employee_info" },
  {
    $project: {
      emp_name: "$employee_info.emp_name",
      net_salary: 1,
      dept_id: "$employee_info.dept_id"
    }
  }
]);


// ============================================================
// STEP 12: INDEXING (for performance)
// ============================================================

// Index on employee email for fast lookup
db.employees.createIndex({ email: 1 }, { unique: true });

// Index on dept_id for fast department queries
db.employees.createIndex({ dept_id: 1 });

// Index on emp_id in payroll
db.payroll.createIndex({ emp_id: 1 });

// Index on attendance date
db.attendance.createIndex({ att_date: 1 });


// ============================================================
// END OF PROJECT
// Collections used:
// 1. departments
// 2. jobs
// 3. employees (with embedded allowances & deductions)
// 4. payroll
// 5. attendance
// 6. leave_records
// 7. salary_history
// ============================================================
