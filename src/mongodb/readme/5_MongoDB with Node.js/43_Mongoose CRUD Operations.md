# Lesson 43: Mongoose CRUD Operations

## 1. What is CRUD?

CRUD represents the four basic database operations.

| Operation | Meaning | Mongoose Method |
|---|---|---|
| Create | Insert a document | `create()` |
| Read | Retrieve documents | `find()`, `findById()` |
| Update | Modify documents | `findByIdAndUpdate()` |
| Delete | Remove documents | `findByIdAndDelete()` |

We use CRUD operations to manage data in MongoDB through Mongoose.

## 2. Project Structure

```text
mongoose-crud/
│
├── config/
│   └── database.js
│
├── models/
│   └── employee.model.js
│
├── routes/
│   └── employee.routes.js
│
├── controllers/
│   └── employee.controller.js
│
├── server.js
└── package.json
```

Install dependencies:

```bash
npm init -y
npm install express mongoose
npm install --save-dev nodemon
```

## 3. Database Connection

**config/database.js**

```javascript
const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect(
            "mongodb://localhost:27017/employee_management"
        );

        console.log("MongoDB Connected Successfully");
    } catch (error) {
        console.error("Database Connection Failed:", error.message);
        process.exit(1);
    }
};

module.exports = connectDB;
```

## 4. Employee Model

**models/employee.model.js**

```javascript
const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema(
    {
        employeeCode: {
            type: String,
            required: true,
            unique: true
        },
        name: {
            type: String,
            required: true,
            trim: true
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true
        },
        age: {
            type: Number,
            min: 18,
            max: 60
        },
        department: {
            type: String,
            enum: ["IT", "HR", "Finance", "Sales"],
            required: true
        },
        salary: {
            type: Number,
            min: 0,
            required: true
        },
        isActive: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true
    }
);

const Employee = mongoose.model("Employee", employeeSchema);

module.exports = Employee;
```

## 5. CREATE – Insert Employee

Use `Employee.create()` to create and save an employee document.

```javascript
const employee = await Employee.create({
    employeeCode: "EMP001",
    name: "Arun",
    email: "arun@gmail.com",
    age: 25,
    department: "IT",
    salary: 50000
});
```

Example API:

**POST** `/api/employees`

Request body:

```json
{
    "employeeCode": "EMP001",
    "name": "Arun",
    "email": "arun@gmail.com",
    "age": 25,
    "department": "IT",
    "salary": 50000
}
```

Mongoose validates the document against the schema before saving it.

## 6. READ – Retrieve Employees

### Get all employees

```javascript
const employees = await Employee.find();
```

API:

**GET** `/api/employees`

### Get employee by ID

```javascript
const employee = await Employee.findById(req.params.id);
```

API:

**GET** `/api/employees/:id`

### Get employee by email

```javascript
const employee = await Employee.findOne({
    email: req.params.email
});
```

API:

**GET** `/api/employees/email/:email`

### Check whether an employee exists

```javascript
const employee = await Employee.findById(req.params.id);

if (!employee) {
    return res.status(404).json({
        message: "Employee not found"
    });
}
```

### Important differences

| Method | Purpose |
|---|---|
| `find()` | Returns all matching documents as an array |
| `findOne()` | Returns the first matching document or null |
| `findById()` | Finds a document using `_id` |

## 7. UPDATE – Modify Employee

### Using updateOne()

```javascript
const result = await Employee.updateOne(
    { email: "arun@gmail.com" },
    {
        $set: {
            salary: 60000
        }
    }
);
```

Returns update-result information, not the updated document.

### Using findByIdAndUpdate()

```javascript
const employee = await Employee.findByIdAndUpdate(
    req.params.id,
    req.body,
    {
        new: true,
        runValidators: true
    }
);
```

Important options:

| Option | Purpose |
|---|---|
| `new: true` | Returns the updated document |
| `runValidators: true` | Runs applicable schema validators during the update |

### Using updateMany()

```javascript
await Employee.updateMany(
    { department: "IT" },
    {
        $set: {
            isActive: true
        }
    }
);
```

Updates all documents matching the filter.

## 8. PUT vs PATCH

Both HTTP methods are used for updates, but their intended meanings differ.

| PUT | PATCH |
|---|---|
| Intended for full resource replacement | Intended for partial updates |
| Client sends the complete resource representation | Client sends only the fields to change |
| Commonly used for full updates | Commonly used for partial updates |

Example PATCH request:

**PATCH** `/api/employees/EMPLOYEE_ID`

```json
{
    "salary": 70000
}
```

Only the salary field is changed.

For partial updates, use `findByIdAndUpdate()` with the appropriate update payload.

## 9. DELETE – Remove Employee

### Using deleteOne()

```javascript
const result = await Employee.deleteOne({
    email: "arun@gmail.com"
});
```

### Using findByIdAndDelete()

```javascript
const employee = await Employee.findByIdAndDelete(
    req.params.id
);
```

`findByIdAndDelete()` returns the deleted document or null if no matching document exists.

### Important differences

| Method | Return value |
|---|---|
| `deleteOne()` | Delete-result information |
| `deleteMany()` | Delete-result information |
| `findByIdAndDelete()` | Deleted document or null |

## 10. Filtering, Sorting and Pagination

Real-world APIs require filtering, sorting and pagination to retrieve data efficiently.

### Filtering

```javascript
const employees = await Employee.find({
    department: "IT"
});
```

### Salary range filtering

```javascript
const employees = await Employee.find({
    salary: {
        $gte: 30000,
        $lte: 70000
    }
});
```

### Sorting

```javascript
const employees = await Employee.find()
    .sort({ salary: -1 });
```

- `1` = Ascending order.
- `-1` = Descending order.

### Limiting

```javascript
const employees = await Employee.find()
    .limit(5);
```

### Pagination

```javascript
const page = 2;
const limit = 5;

const employees = await Employee.find()
    .skip((page - 1) * limit)
    .limit(limit);
```

Pagination formula:

```text
skip = (page - 1) * limit
```

Example:

| Page | Limit | Skip |
|---|---:|---:|
| 1 | 5 | 0 |
| 2 | 5 | 5 |
| 3 | 5 | 10 |
| 4 | 5 | 15 |

For large datasets, cursor-based pagination is often more efficient than large skip values.

## 11. Complete API Query Examples

```text
GET /api/employees

GET /api/employees?department=IT

GET /api/employees?minSalary=30000&maxSalary=70000

GET /api/employees?sortBy=salary&order=desc

GET /api/employees?page=2&limit=5

GET /api/employees?department=IT&sortBy=salary&order=asc&page=1&limit=10
```

## 12. Express Routes

**routes/employee.routes.js**

```javascript
const express = require("express");

const {
    createEmployee,
    getEmployees,
    getEmployeeById,
    getEmployeeByEmail,
    updateEmployee,
    deleteEmployee
} = require("../controllers/employee.controller");

const router = express.Router();

router.post("/", createEmployee);

router.get("/", getEmployees);

router.get("/email/:email", getEmployeeByEmail);

router.get("/:id", getEmployeeById);

router.patch("/:id", updateEmployee);

router.put("/:id", updateEmployee);

router.delete("/:id", deleteEmployee);

module.exports = router;
```

Note: The email route should appear before the `/:id` route to avoid treating `email` as an ID.

## 13. Express Server Configuration

**server.js**

```javascript
const express = require("express");
const connectDB = require("./config/database");

const employeeRoutes = require("./routes/employee.routes");

const app = express();

app.use(express.json());

app.use("/api/employees", employeeRoutes);

const PORT = 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();
```

Run:

```bash
node server.js
```

Base URL:

```text
http://localhost:5000/api/employees
```

## 14. Common Error Handling

| Error | Example | HTTP Status |
|---|---|---:|
| Validation error | Missing required name | 400 |
| Duplicate key | Existing email | 409 |
| Invalid ObjectId | Invalid ID format | 400 |
| Document not found | No matching employee | 404 |
| Database failure | MongoDB unavailable | 500 |

MongoDB duplicate key errors can be identified using error code `11000`.

Production applications should validate request payloads and handle these errors separately rather than returning every error as a generic response.

## 15. Important Mongoose CRUD Methods

| Method | Description |
|---|---|
| `create()` | Create and save document |
| `insertMany()` | Insert multiple documents |
| `find()` | Retrieve matching documents |
| `findOne()` | Retrieve one matching document |
| `findById()` | Retrieve by `_id` |
| `updateOne()` | Update first matching document |
| `updateMany()` | Update all matching documents |
| `findByIdAndUpdate()` | Update by ID and optionally return updated document |
| `deleteOne()` | Delete first matching document |
| `deleteMany()` | Delete all matching documents |
| `findByIdAndDelete()` | Delete by ID and return deleted document |
| `countDocuments()` | Count matching documents |

## 16. Practical Exercise

Build an Employee Management API using Node.js, Express and Mongoose.

Requirements:

1. Create an employee.
2. Retrieve all employees.
3. Retrieve one employee by ID.
4. Retrieve one employee by email.
5. Update employee salary using PATCH.
6. Update employee details using PUT.
7. Delete an employee.
8. Filter employees by department.
9. Sort employees by salary.
10. Implement pagination.

Test all endpoints using Postman and verify the documents in MongoDB Compass.

## 17. Interview Questions

1. What are CRUD operations in Mongoose?
2. What is the difference between `find()` and `findOne()`?
3. What is the difference between `findById()` and `findOne()`?
4. What does `findByIdAndUpdate()` return?
5. Why do we use `runValidators: true`?
6. What is the difference between PUT and PATCH?
7. How do you implement pagination in MongoDB?
8. How do you filter documents using Mongoose?
9. How do you handle duplicate key errors?
10. What is the difference between `deleteOne()` and `findByIdAndDelete()`?

## 18. Lesson 43 Summary

- Learned all four CRUD operations using Mongoose.
- Implemented Create, Read, Update and Delete APIs.
- Integrated Express routes, controllers and models.
- Practiced important Mongoose model methods.
- Learned filtering, sorting and pagination.
- Understood PUT vs PATCH.
- Learned basic API error handling.

**Next Lesson: Lesson 44 – Mongoose Validation**

We will learn built-in validation, custom validation, asynchronous validation and validation error handling in real-world Node.js applications.