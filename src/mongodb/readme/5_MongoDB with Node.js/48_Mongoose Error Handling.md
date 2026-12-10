# Lesson 48: Mongoose Error Handling

## 1. What is Error Handling?

Error handling is the process of identifying, catching, and responding to errors that occur while an application is running.

In a Mongoose application, errors can occur during:

- Database connection.
- Document validation.
- Duplicate record insertion.
- Invalid ObjectId conversion.
- Finding or updating documents.
- Database operations and network communication.

Example:

```javascript
try {
  const employee = await Employee.create({
    name: "Arun",
    email: "invalid-email"
  });

  res.status(201).json(employee);

} catch (error) {
  res.status(400).json({
    message: error.message
  });
}
```

`try...catch` prevents an unhandled error from escaping the request handler.

---

## 2. Why Do We Need Error Handling?

Without proper error handling:

- Applications may crash due to unhandled errors.
- Users receive unclear error messages.
- Developers struggle to debug production issues.
- Internal database details may accidentally be exposed.
- Different errors may receive incorrect HTTP status codes.

A good API should return consistent and meaningful error responses.

---

## 3. Common Mongoose Errors

### A. ValidationError

Occurs when document data does not satisfy Mongoose schema validation rules.

Example schema:

```javascript
const employeeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  age: {
    type: Number,
    min: 18
  }
});
```

Invalid data:

```javascript
await Employee.create({
  name: "",
  age: 15
});
```

Mongoose throws a `ValidationError`.

Handle it:

```javascript
catch (error) {
  if (error.name === "ValidationError") {
    return res.status(400).json({
      message: "Validation failed",
      errors: Object.values(error.errors).map(
        item => item.message
      )
    });
  }
}
```

### B. CastError

Occurs when Mongoose cannot convert a supplied value into the expected schema type.

Example:

```javascript
await Employee.findById("invalid-id");
```

If the ID cannot be converted to the expected ObjectId type, Mongoose throws a `CastError`.

Handle it:

```javascript
catch (error) {
  if (error.name === "CastError") {
    return res.status(400).json({
      message: "Invalid ID format"
    });
  }
}
```

### C. Duplicate Key Error – E11000

Occurs when we try to insert a duplicate value into a unique index.

Example schema:

```javascript
email: {
  type: String,
  unique: true
}
```

If the email already exists:

```javascript
await Employee.create({
  name: "Arun",
  email: "arun@example.com"
});
```

MongoDB returns a duplicate key error with code `11000`.

Handle it:

```javascript
catch (error) {
  if (error.code === 11000) {
    return res.status(409).json({
      message: "Email already exists"
    });
  }
}
```

Note: `unique: true` creates a MongoDB unique index. It is not a Mongoose validator.

### D. MongoServerError

Represents errors returned by the MongoDB server, such as certain command, permission or database operation errors.

```javascript
catch (error) {
  if (error.name === "MongoServerError") {
    console.error(error);
  }
}
```

Do not expose raw database error messages to API users.

### E. MongoNetworkError

Occurs when the application has network or connectivity problems communicating with MongoDB.

Possible reasons:

- MongoDB server is unavailable.
- Network connection is interrupted.
- Atlas network access is not configured correctly.
- DNS or connection configuration problems.

```javascript
catch (error) {
  if (error.name === "MongoNetworkError") {
    console.error("MongoDB network issue:", error);
  }
}
```

---

## 4. Handling Errors in Express Controllers

Example controller:

```javascript
const createEmployee = async (req, res) => {
  try {
    const employee = await Employee.create(req.body);

    res.status(201).json({
      message: "Employee created successfully",
      data: employee
    });

  } catch (error) {
    console.error(error);

    if (error.name === "ValidationError") {
      return res.status(400).json({
        message: "Validation failed"
      });
    }

    if (error.code === 11000) {
      return res.status(409).json({
        message: "Duplicate employee details"
      });
    }

    res.status(500).json({
      message: "Internal server error"
    });
  }
};
```

This works, but repeating error-handling logic in many controllers becomes difficult to maintain.

A better approach is centralized error handling.

---

## 5. Centralized Error Handling

Centralized error handling means handling application errors in one common Express middleware instead of writing response logic in every controller.

### Error Flow

1. Client sends a request.
2. Express routes the request.
3. Controller executes business logic.
4. Mongoose communicates with MongoDB.
5. If an error occurs, the controller passes it using `next(error)`.
6. Centralized error middleware receives the error.
7. Middleware returns a consistent JSON response.

### Step 1: Create Error Middleware

Create `middlewares/error.middleware.js`:

```javascript
const errorHandler = (err, req, res, next) => {
  console.error(err);

  if (err.name === "ValidationError") {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: Object.values(err.errors).map(
        item => item.message
      )
    });
  }

  if (err.name === "CastError") {
    return res.status(400).json({
      success: false,
      message: "Invalid ID format"
    });
  }

  if (err.code === 11000) {
    return res.status(409).json({
      success: false,
      message: "Duplicate value already exists"
    });
  }

  res.status(500).json({
    success: false,
    message: "Internal server error"
  });
};

module.exports = errorHandler;
```

Express identifies this as error-handling middleware because it has four parameters:

```javascript
(err, req, res, next)
```

### Step 2: Use `next(error)` in Controllers

```javascript
const createEmployee = async (req, res, next) => {
  try {
    const employee = await Employee.create(req.body);

    res.status(201).json({
      success: true,
      data: employee
    });

  } catch (error) {
    next(error);
  }
};
```

`next(error)` passes the error to centralized error middleware.

### Step 3: Register the Middleware

In `server.js`:

```javascript
const express = require("express");
const errorHandler = require("./middlewares/error.middleware");

const app = express();

app.use(express.json());

// Register routes
app.use("/api/employees", employeeRoutes);

// Register error middleware after routes
app.use(errorHandler);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
```

Important: Register error middleware after your routes so errors forwarded from those routes can reach it.

---

## 6. Custom Error Classes

Sometimes we want to generate our own application errors.

Examples:

- Employee not found.
- Unauthorized access.
- Insufficient permissions.
- Invalid business operation.

Create `utils/AppError.js`:

```javascript
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);

    this.statusCode = statusCode;
    this.status = `${statusCode}`.startsWith("4")
      ? "fail"
      : "error";

    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = AppError;
```

### Usage in Controller

```javascript
const AppError = require("../utils/AppError");

const getEmployee = async (req, res, next) => {
  try {
    const employee = await Employee.findById(req.params.id);

    if (!employee) {
      return next(
        new AppError("Employee not found", 404)
      );
    }

    res.status(200).json({
      success: true,
      data: employee
    });

  } catch (error) {
    next(error);
  }
};
```

The centralized error middleware can use the custom status code:

```javascript
const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    message: err.isOperational
      ? err.message
      : "Internal server error"
  });
};
```

This separates application-specific errors from unexpected technical errors.

---

## 7. Handling Async Errors

Most controllers use `async/await`.

### Express 4

Express 4 does not automatically forward rejected promises from async route handlers to error middleware.

We need `try...catch` with `next(error)`, or a reusable async wrapper.

Create `utils/asyncHandler.js`:

```javascript
const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next))
      .catch(next);
  };
};

module.exports = asyncHandler;
```

Use it in a route:

```javascript
router.get(
  "/",
  asyncHandler(async (req, res) => {
    const employees = await Employee.find();

    res.json({
      data: employees
    });
  })
);
```

### Express 5

Express 5 automatically forwards rejected promises from async route handlers to error middleware.

Example:

```javascript
router.get("/", async (req, res) => {
  const employees = await Employee.find();

  res.json({
    data: employees
  });
});
```

No async wrapper is required for this purpose in Express 5.

**Interview point:** Know which Express version your project uses. Express 4 and Express 5 handle rejected async route promises differently.

---

## 8. Handling 404 – Resource Not Found

Suppose the user requests:

```http
GET /api/employees/123
```

But the employee does not exist.

This should return HTTP `404`.

Controller:

```javascript
const employee = await Employee.findById(req.params.id);

if (!employee) {
  return next(
    new AppError("Employee not found", 404)
  );
}
```

We should also handle unknown routes.

Register this middleware after all route registrations and before the error handler:

```javascript
app.use((req, res, next) => {
  next(
    new AppError(
      `Route ${req.originalUrl} not found`,
      404
    )
  );
});
```

This handles requests to routes that do not exist.

---

## 9. Handling MongoDB Connection Errors

Database connection:

```javascript
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected successfully");

  } catch (error) {
    console.error("MongoDB connection failed:", error);

    process.exit(1);
  }
};

module.exports = connectDB;
```

Start the application only after the database connection succeeds:

```javascript
const app = require("./app");
const connectDB = require("./config/database");

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error("Application startup failed:", error);
    process.exit(1);
  }
};

startServer();
```

Why is this important?

If your API starts accepting requests before the database is ready, those requests may fail unexpectedly.

For production applications, configure appropriate database connection monitoring and recovery behavior.

---

## 10. Common HTTP Status Codes for Mongoose APIs

| Status | Meaning | Example |
|---|---|---|
| `200` | OK | Employee retrieved |
| `201` | Created | Employee created |
| `400` | Bad Request | Validation or invalid ID |
| `401` | Unauthorized | Missing or invalid authentication |
| `403` | Forbidden | User lacks permission |
| `404` | Not Found | Employee does not exist |
| `409` | Conflict | Duplicate email |
| `500` | Internal Server Error | Unexpected application error |
| `503` | Service Unavailable | Database/service temporarily unavailable |

Choose the status code based on the actual failure. A database outage should not automatically be reported as a validation error.

---

## 11. Production Error-Handling Best Practices

1. **Use centralized error middleware:** Keep response formatting in one place.
2. **Use custom errors:** Create reusable application errors with appropriate HTTP status codes.
3. **Validate incoming data:** Validate request payloads before database operations.
4. **Handle duplicate key errors:** Use MongoDB error code `11000`.
5. **Validate ObjectIds:** Check IDs before querying where appropriate.
6. **Avoid exposing internal errors:** Never send stack traces, database connection strings or sensitive details to clients.
7. **Log errors:** Store useful information for debugging and monitoring.
8. **Handle connection failures:** Ensure the application has a clear startup and recovery strategy.
9. **Use async error forwarding:** Follow the correct approach for your Express version.
10. **Handle graceful shutdown:** Close database connections and stop accepting new requests when the process is shutting down.

### Process-Level Error Handling

Node.js provides process-level events:

```javascript
process.on("unhandledRejection", (reason) => {
  console.error("Unhandled Rejection:", reason);
  process.exit(1);
});

process.on("uncaughtException", (error) => {
  console.error("Uncaught Exception:", error);
  process.exit(1);
});
```

These are last-resort safety mechanisms, not replacements for normal request-level error handling.

After an uncaught exception, the application should terminate and be restarted by its process manager.

For graceful shutdown, handle termination signals and close the HTTP server and Mongoose connection before exiting.

---

## 12. Complete Project Structure

```text
employee-management/
│
├── config/
│   └── database.js
│
├── models/
│   └── employee.model.js
│
├── controllers/
│   └── employee.controller.js
│
├── routes/
│   └── employee.routes.js
│
├── middlewares/
│   └── error.middleware.js
│
├── utils/
│   ├── AppError.js
│   └── asyncHandler.js
│
├── app.js
├── server.js
└── .env
```

Responsibilities:

- `models`: Mongoose schemas and models.
- `controllers`: Business logic and database operations.
- `routes`: API endpoints.
- `middlewares`: Centralized error handling.
- `utils`: Reusable error classes and helper functions.
- `config`: Database connection.
- `app.js`: Express application configuration.
- `server.js`: Application startup.

---

## 13. Practical Exercise

Build an Employee Management API with centralized error handling.

### Requirements

1. Create an employee.
2. Retrieve all employees.
3. Retrieve an employee by ID.
4. Update an employee.
5. Delete an employee.
6. Handle Mongoose validation errors.
7. Handle duplicate email errors.
8. Handle invalid ObjectId errors.
9. Return 404 when an employee does not exist.
10. Implement a custom `AppError` class.
11. Implement centralized error middleware.
12. Handle MongoDB connection failure.

### Test Scenarios

| Scenario | Expected Status |
|---|---:|
| Create valid employee | 201 |
| Create employee with invalid data | 400 |
| Create duplicate email | 409 |
| Get employee with invalid ID | 400 |
| Get employee that does not exist | 404 |
| Request unknown API route | 404 |
| Unexpected server error | 500 |

---

## 14. Interview Questions

1. What is Mongoose error handling?
2. What is the difference between `ValidationError` and `CastError`?
3. What is MongoDB error code `11000`?
4. How do you handle duplicate key errors?
5. What is centralized error handling in Express?
6. What are the four parameters of Express error middleware?
7. What is the purpose of `next(error)`?
8. What is a custom error class?
9. How does Express 4 handle rejected async route promises compared with Express 5?
10. How do you handle invalid ObjectIds?
11. How do you handle MongoDB connection failures?
12. What is the difference between operational and unexpected errors?
13. Why should we avoid exposing stack traces to API clients?
14. What is the purpose of `unhandledRejection`?
15. How do you implement graceful shutdown in Node.js?

---

## 15. Lesson Summary

- Learned common Mongoose errors: `ValidationError`, `CastError`, duplicate key and database errors.
- Practiced handling errors using `try...catch`.
- Implemented centralized Express error middleware.
- Created reusable custom error classes.
- Learned async error handling in Express 4 and Express 5.
- Handled 404 errors and MongoDB connection failures.
- Learned production error-handling and logging practices.

**Next Lesson: Lesson 49 – Transactions with Mongoose**