# Lesson 45: Mongoose Middleware / Hooks

## 1. What is Mongoose Middleware?

Mongoose Middleware, also called Mongoose Hooks, allows us to execute functions automatically before or after specific database operations.

### Real-World Examples

- Automatically hash passwords before saving users.
- Log information after an employee is created.
- Update fields before saving a document.
- Perform cleanup after deleting a document.
- Automatically filter active records.

### How Middleware Works

1. Client sends a request.
2. Express receives the request.
3. Mongoose executes the registered pre middleware.
4. MongoDB performs the database operation.
5. Mongoose executes the registered post middleware.

### Example

```javascript
employeeSchema.pre("save", function() {
    console.log("Before saving employee");
});

employeeSchema.post("save", function(doc) {
    console.log("Employee saved:", doc.name);
});
```

## 2. Types of Mongoose Middleware

Mongoose has four main middleware categories.

| Middleware | Purpose |
|---|---|
| Document middleware | Runs on document operations |
| Query middleware | Runs on query operations |
| Model middleware | Runs on model-level operations |
| Aggregate middleware | Runs on aggregation operations |

Two important hook methods:

- `pre()` – Executes before an operation.
- `post()` – Executes after an operation.

## 3. Document Middleware

Document middleware runs on individual Mongoose documents.

Common hooks include:

- `validate`
- `save`

### A. Pre-save Middleware

`pre("save")` executes before a document is saved.

```javascript
employeeSchema.pre("save", function() {
    console.log("Before saving employee");
});
```

Usage:

```javascript
const employee = new Employee({
    name: "Arun",
    email: "arun@gmail.com"
});

await employee.save();
```

### B. Post-save Middleware

`post("save")` executes after a document has been successfully saved.

```javascript
employeeSchema.post("save", function(doc) {
    console.log("Employee saved:", doc.name);
});
```

Here, `doc` represents the saved document.

### Execution Order

1. Pre-save middleware.
2. MongoDB save operation.
3. Post-save middleware.

## 4. Practical Example: Automatically Update a Field

Suppose we want to remove unnecessary spaces from an employee's name before saving.

```javascript
employeeSchema.pre("save", function() {
    this.name = this.name.trim();
});
```

Usage:

```javascript
const employee = new Employee({
    name: "  Arun  ",
    email: "arun@gmail.com"
});

await employee.save();
```

Stored name:

```text
Arun
```

**Important:** In document middleware, `this` refers to the current document. Use a normal function when you need access to `this`.

## 5. Async Pre Middleware

Middleware can perform asynchronous operations using `async/await`.

```javascript
employeeSchema.pre("save", async function() {
    console.log("Checking employee before saving");

    await someAsyncOperation();
});
```

Mongoose waits for the asynchronous middleware to finish before continuing.

Common use cases:

- Password hashing.
- Checking related information.
- Generating values.
- Performing asynchronous preparation.

`someAsyncOperation()` is only a placeholder, not a built-in Mongoose function.

## 6. Real-World Example: Password Hashing

One of the most common uses of Mongoose middleware is automatically hashing passwords before saving users.

Install Argon2:

```bash
npm install argon2
```

**models/user.model.js**

```javascript
const mongoose = require("mongoose");
const argon2 = require("argon2");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    password: {
        type: String,
        required: true
    }
});

// Runs before saving a user
userSchema.pre("save", async function() {

    // Hash only when password is new or modified
    if (!this.isModified("password")) {
        return;
    }

    this.password = await argon2.hash(this.password);
});

const User = mongoose.model("User", userSchema);

module.exports = User;
```

### Register a User

```javascript
const user = await User.create({
    name: "Arun",
    email: "arun@gmail.com",
    password: "mypassword123"
});
```

The password is hashed before MongoDB stores the document.

Example stored password:

```text
$argon2id$v=19$m=65536,t=3,p=4$...
```

The actual hash will be different for each password operation.

### Why use isModified("password")?

Imagine a user changes their name but not their password.

If we hash the password again, we would accidentally hash the already-hashed password.

This check prevents that:

```javascript
if (!this.isModified("password")) {
    return;
}
```

**Important:**

- `save` middleware runs for document saves.
- It does not automatically run for `findByIdAndUpdate()` or `updateOne()`.
- Handle password hashing separately when passwords are updated through query operations.

## 7. Query Middleware

Query middleware runs before or after Mongoose query operations.

Common query middleware methods:

- `find`
- `findOne`
- `findOneAndUpdate`
- `findOneAndDelete`
- `updateOne`
- `updateMany`
- `deleteOne`
- `deleteMany`

### A. Pre-find Middleware

```javascript
employeeSchema.pre("find", function() {
    console.log("Executing find query");
});
```

Usage:

```javascript
const employees = await Employee.find();
```

The middleware executes before the query runs.

### B. Post-find Middleware

```javascript
employeeSchema.post("find", function(docs) {
    console.log("Employees retrieved:", docs.length);
});
```

Here, `docs` contains the documents returned by the query.

### C. Query Middleware with Conditions

Suppose we want to retrieve only active employees automatically.

```javascript
employeeSchema.pre("find", function() {
    this.where({
        isActive: true
    });
});
```

Now:

```javascript
const employees = await Employee.find();
```

Only active employees are returned.

### Understanding this in Query Middleware

In query middleware, `this` refers to the Mongoose Query object, not the employee document.

Example:

```javascript
employeeSchema.pre("updateOne", function() {
    console.log(this.getFilter());
});
```

To inspect the update:

```javascript
employeeSchema.pre("updateOne", function() {
    console.log(this.getUpdate());
});
```

## 8. Model Middleware

Model middleware runs on model-level operations.

A commonly used model middleware operation is `insertMany()`.

```javascript
employeeSchema.pre("insertMany", function() {
    console.log("Preparing to insert multiple employees");
});

employeeSchema.post("insertMany", function(docs) {
    console.log("Inserted employees:", docs.length);
});
```

Usage:

```javascript
await Employee.insertMany([
    {
        name: "Arun",
        email: "arun@gmail.com"
    },
    {
        name: "Priya",
        email: "priya@gmail.com"
    }
]);
```

The pre hook executes before bulk insertion, and the post hook executes after successful insertion.

**Important:** `insertMany()` does not trigger normal `save` middleware for each inserted document. Use its own middleware hooks when required.

## 9. Aggregate Middleware

Aggregate middleware runs when MongoDB aggregation pipelines are executed.

Example:

```javascript
employeeSchema.pre("aggregate", function() {
    console.log("Aggregation is starting");
});
```

Usage:

```javascript
const result = await Employee.aggregate([
    {
        $match: {
            department: "IT"
        }
    },
    {
        $group: {
            _id: "$department",
            totalEmployees: {
                $sum: 1
            }
        }
    }
]);
```

### Inspect the Aggregation Pipeline

```javascript
employeeSchema.pre("aggregate", function() {
    console.log(this.pipeline());
});
```

`this.pipeline()` returns the aggregation stages.

### Real-World Example

Suppose an application wants to automatically filter active employees in aggregation queries.

```javascript
employeeSchema.pre("aggregate", function() {
    this.pipeline().unshift({
        $match: {
            isActive: true
        }
    });
});
```

This adds an active employee filter at the beginning of the aggregation pipeline.

For multi-tenant applications, do not rely only on middleware for tenant security. Enforce tenant authorization across the application and restrict direct database access.

## 10. Pre-validate and Post-validate Middleware

Mongoose also provides middleware for document validation.

- `pre("validate")` executes before validation.
- `post("validate")` executes after validation succeeds.

Example:

```javascript
employeeSchema.pre("validate", function() {
    console.log("Before employee validation");
});

employeeSchema.post("validate", function(doc) {
    console.log("Employee validation completed:", doc.name);
});
```

### Execution Order

When saving a document:

1. `pre("validate")`
2. Document validation
3. `post("validate")`
4. `pre("save")`
5. MongoDB save operation
6. `post("save")`

This is useful when we need to prepare data before validation or perform an action after validation succeeds.

## 11. Error-Handling Middleware

Mongoose supports special post middleware for handling errors.

Example: When a user registers with an existing email, MongoDB can return a duplicate key error.

```javascript
userSchema.post("save", function(error, doc, next) {
    if (error.code === 11000) {
        next(new Error("Email already exists"));
    } else {
        next(error);
    }
});
```

### Understanding the Arguments

- `error`: Contains the database error.
- `doc`: Document involved in the operation.
- `next()`: Passes the error to the next error handler.

This is called post error-handling middleware.

**Important:** Error middleware can transform or forward errors. It cannot make a failed database operation successful.

## 12. Important Middleware Rules

### Rule 1: Register Middleware Before Creating the Model

Correct:

```javascript
const employeeSchema = new mongoose.Schema({
    name: String
});

employeeSchema.pre("save", function() {
    console.log("Before saving");
});

const Employee = mongoose.model("Employee", employeeSchema);
```

Avoid registering middleware after model compilation:

```javascript
const Employee = mongoose.model("Employee", employeeSchema);

// Avoid adding middleware after model compilation
employeeSchema.pre("save", function() {
    console.log("Before saving");
});
```

### Rule 2: Use Normal Functions When You Need this

```javascript
employeeSchema.pre("save", function() {
    console.log(this.name);
});
```

Arrow functions do not have their own `this` binding.

### Rule 3: Async Middleware Supports async/await

```javascript
employeeSchema.pre("save", async function() {
    await someAsyncOperation();
});
```

With async middleware, you do not need to call `next()` when the operation succeeds. Throw an error or reject the Promise if it fails.

### Rule 4: Save Middleware and Update Middleware Are Different

| Operation | Middleware |
|---|---|
| `document.save()` | `pre("save")`, `post("save")` |
| `Model.create()` | Save middleware for created documents |
| `Model.find()` | `pre("find")`, `post("find")` |
| `Model.updateOne()` | `pre("updateOne")`, `post("updateOne")` |
| `Model.findByIdAndUpdate()` | Find-and-update query middleware |
| `Model.insertMany()` | `pre("insertMany")`, `post("insertMany")` |
| `Model.aggregate()` | `pre("aggregate")`, `post("aggregate")` |

### Rule 5: Middleware Does Not Run for Every Database Operation

Always understand which operation triggers which hook.

For example, `findByIdAndUpdate()` does not trigger `save` middleware.

## 13. Mongoose Middleware vs Express Middleware

Both are called middleware, but they work at different levels.

| Express Middleware | Mongoose Middleware |
|---|---|
| Works at HTTP request/response level | Works at database operation level |
| Executes during request processing | Executes during Mongoose operations |
| Uses `req`, `res`, `next` | Uses document, query or aggregation context |
| Used for authentication, logging and CORS | Used for hashing, query modification and database hooks |

### Express Middleware Example

```javascript
app.use((req, res, next) => {
    console.log("Request received:", req.method);
    next();
});
```

### Mongoose Middleware Example

```javascript
employeeSchema.pre("save", function() {
    console.log("Saving employee:", this.name);
});
```

**Remember:**

- Express middleware handles HTTP requests.
- Mongoose middleware handles database operations.

## 14. Practical Exercise

Create a User Management application using Mongoose middleware.

### Requirements

1. Create a User Schema with name, email and password.
2. Use `pre("save")` to hash passwords using Argon2.
3. Use `isModified("password")` to prevent unnecessary rehashing.
4. Use `post("save")` to log successful registration.
5. Use `pre("find")` to filter active users.
6. Use `pre("updateOne")` to log the update filter.
7. Use `pre("insertMany")` to log bulk insert operations.
8. Use `pre("aggregate")` to inspect the aggregation pipeline.
9. Test duplicate email handling.
10. Verify that passwords are stored as hashes in MongoDB Compass.

**Testing reminder:** Test password updates separately. A password update through `findByIdAndUpdate()` will not trigger `pre("save")`.

## 15. Interview Questions

**1. What is Mongoose Middleware?**

Mongoose middleware is a function that executes automatically before or after a specific Mongoose operation.

**2. What is the difference between pre and post middleware?**

`pre()` executes before an operation, while `post()` executes after the operation.

**3. What are the types of Mongoose middleware?**

Document middleware, query middleware, model middleware and aggregate middleware.

**4. What is pre-save middleware?**

It executes before a document is saved to MongoDB.

**5. How can you hash a password automatically?**

Use `pre("save")` middleware with a password hashing library such as Argon2.

**6. What is query middleware?**

It executes before or after query operations such as `find()`, `updateOne()` and `findOneAndUpdate()`.

**7. What does this refer to in document middleware?**

It refers to the current Mongoose document.

**8. What does this refer to in query middleware?**

It refers to the current Mongoose Query object.

**9. Does findByIdAndUpdate() trigger pre-save middleware?**

No. It triggers the appropriate query middleware, not document save middleware.

**10. Why should middleware be registered before mongoose.model()?**

Middleware should be registered before model compilation so the compiled model includes the hooks.

**11. Does insertMany() trigger save middleware?**

No. It has its own model middleware hooks and does not run normal save middleware for each document.

**12. What is aggregate middleware?**

It runs before or after aggregation operations and can inspect or modify the aggregation pipeline.

## 16. Lesson 45 Summary

- Learned what Mongoose Middleware and Hooks are.
- Understood `pre()` and `post()` middleware.
- Practiced document middleware and query middleware.
- Learned model middleware using `insertMany()`.
- Learned aggregate middleware.
- Implemented automatic password hashing using Argon2.
- Understood `isModified("password")`.
- Learned validation hooks and error-handling middleware.
- Compared Express middleware with Mongoose middleware.
- Understood important middleware execution rules and limitations.

**Next Lesson: Lesson 46 – Mongoose Population (`populate()`)**

We will learn how to retrieve related documents using references, similar to SQL JOIN operations.