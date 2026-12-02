# Lesson 40: Mongoose Introduction

## 1. What is Mongoose?

**Mongoose is an ODM (Object Data Modeling) library for MongoDB and Node.js.**

It provides a structured way to interact with MongoDB using JavaScript objects.

Using Mongoose, we can:

- Connect to MongoDB.
- Define schemas.
- Create models.
- Validate data.
- Perform CRUD operations.
- Define relationships between documents.
- Use middleware (hooks).
- Manage document behaviour.

### Example Without Mongoose

Using the MongoDB Native Driver:

```javascript
const result = await employees.insertOne({
    name: "Arun",
    age: 25,
    department: "IT"
});
```

### Example With Mongoose

```javascript
const employee = new Employee({
    name: "Arun",
    age: 25,
    department: "IT"
});

await employee.save();
```

Mongoose allows us to work with a model representing our employee data.

---

## 2. Why Do We Need Mongoose?

Imagine developing an Employee Management System.

Your application receives this request from the frontend:

```json
{
    "name": "Arun",
    "age": "twenty-five",
    "email": "invalid-email"
}
```

Without application-level validation, the native MongoDB Driver can store documents with different structures and data types unless we implement validation ourselves or configure MongoDB schema validation.

This can create inconsistent data.

Mongoose helps by providing:

1. Schema definition.
2. Data type validation.
3. Required field validation.
4. Default values.
5. Custom validation.
6. Model-based database operations.

For example, we can define:

- `name` must be a string.
- `age` must be a number.
- `email` must be a valid email.
- `department` is required.

Mongoose validates documents against the schema before saving them.

---

## 3. Mongoose vs MongoDB Native Driver

| MongoDB Native Driver | Mongoose |
|---|---|
| Official MongoDB library | ODM library |
| Directly communicates with MongoDB | Uses the MongoDB Driver internally |
| No Mongoose-style schema/model layer | Provides schemas and models |
| Validation must be implemented separately or through MongoDB validation | Built-in schema validation |
| More direct control | More structured development |
| Works directly with collections and documents | Works primarily with models and documents |

**Important:** Mongoose does not replace MongoDB. MongoDB is still the database, and Mongoose is a library that helps Node.js applications work with it.

---

## 4. How Mongoose Works Internally

```text
Angular Frontend
       |
       v
Node.js / Express API
       |
       v
Mongoose
       |
       +----------------+
       |                |
       v                v
     Schema           Model
       |                |
       +----------------+
                |
                v
           MongoDB Driver
                |
                v
           MongoDB Server
                |
                v
             Database
                |
                v
             Collection
                |
                v
             Documents
```

### Important Terms

| Concept | Meaning |
|---|---|
| Schema | Defines document structure and rules |
| Model | Provides methods to interact with a MongoDB collection |
| Document | An individual record created using a model |

---

## 5. Install Mongoose

Create a new project:

```powershell
mkdir mongoose-practice
cd mongoose-practice
npm init -y
```

Install Mongoose:

```powershell
npm install mongoose
```

Verify installation:

```powershell
npm list mongoose
```

---

## 6. Connect Mongoose to MongoDB

Create `server.js`:

```javascript
const mongoose = require("mongoose");

async function connectDB() {
    try {
        await mongoose.connect(
            "mongodb://localhost:27017/company"
        );

        console.log("MongoDB connected using Mongoose");

    } catch (error) {
        console.error("Database connection failed:", error);
        process.exit(1);
    }
}

connectDB();
```

Run:

```powershell
node server.js
```

Expected output:

```text
MongoDB connected using Mongoose
```

### Understand the Connection URL

```text
mongodb://localhost:27017/company
```

- `mongodb://` – MongoDB connection protocol.
- `localhost` – Database server address.
- `27017` – Default MongoDB port.
- `company` – Database name.

Mongoose establishes the connection and manages the underlying MongoDB connection pool.

---

## 7. Check MongoDB Connection Status

Mongoose provides connection events and properties.

```javascript
console.log(mongoose.connection.readyState);
```

### Possible Values

| Value | Meaning |
|---|---|
| `0` | Disconnected |
| `1` | Connected |
| `2` | Connecting |
| `3` | Disconnecting |

### Listen to Connection Events

```javascript
mongoose.connection.on("connected", () => {
    console.log("Database connected");
});

mongoose.connection.on("disconnected", () => {
    console.log("Database disconnected");
});

mongoose.connection.on("error", (error) => {
    console.error("MongoDB error:", error);
});
```

These events help monitor database connectivity.

---

## 8. First Mongoose Example

Create `employee.js`:

```javascript
const mongoose = require("mongoose");

// 1. Define schema
const employeeSchema = new mongoose.Schema({
    name: String,
    age: Number,
    department: String
});

// 2. Create model
const Employee = mongoose.model(
    "Employee",
    employeeSchema
);

// 3. Export model
module.exports = Employee;
```

Update `server.js`:

```javascript
const mongoose = require("mongoose");
const Employee = require("./employee");

async function startServer() {
    try {
        await mongoose.connect(
            "mongodb://localhost:27017/company"
        );

        console.log("MongoDB connected");

        const employee = new Employee({
            name: "Arun",
            age: 25,
            department: "IT"
        });

        const result = await employee.save();

        console.log("Employee saved:", result);

    } catch (error) {
        console.error("Error:", error);
    } finally {
        await mongoose.disconnect();
    }
}

startServer();
```

Run:

```powershell
node server.js
```

### What Happens Internally?

1. Connect to MongoDB.
2. Create an Employee document.
3. Validate it against the schema.
4. Save it into MongoDB.
5. Return the saved document.

Verify the document using MongoDB Compass.

---

## 9. Important Mongoose Concepts

| Concept | Purpose |
|---|---|
| Schema | Defines document structure and validation rules |
| Model | Provides database operations for a collection |
| Document | Represents an individual record |
| Validation | Checks whether data follows defined rules |
| Middleware / Hooks | Executes logic before or after certain operations |
| Population | Retrieves related documents |
| Query Building | Builds database queries |
| Transactions | Groups multiple operations into one logical unit |

These concepts will be covered in detail in upcoming lessons.

---

## 10. Mongoose vs PostgreSQL with Sequelize

| PostgreSQL + Sequelize | MongoDB + Mongoose |
|---|---|
| Sequelize | Mongoose |
| Model | Model |
| Data types and model definition | Schema |
| Instance | Document |
| Table | Collection |
| Row | Document |
| Associations | References and population |
| Hooks | Middleware |

Both libraries help structure how Node.js applications interact with databases, but they work with different database models.

---

## 11. Practical Exercise

Create a small Mongoose project.

### Project Structure

```text
mongoose-practice/
│
├── server.js
├── employee.js
├── package.json
└── .env
```

Install dependencies:

```powershell
npm install mongoose dotenv
```

Create `.env`:

```env
MONGODB_URI=mongodb://localhost:27017/company
```

### Tasks

1. Install Mongoose.
2. Connect Node.js to MongoDB.
3. Create an Employee Schema.
4. Create an Employee Model.
5. Insert one employee.
6. Verify the document in MongoDB Compass.
7. Disconnect from MongoDB after the operation.
8. Try inserting an employee with a different data type and observe what happens.

---

## 12. Interview Questions

1. What is Mongoose?
2. What is ODM?
3. What is the difference between Mongoose and the MongoDB Native Driver?
4. Does Mongoose replace MongoDB?
5. Does Mongoose use the MongoDB Driver internally?
6. What is a Mongoose Schema?
7. What is a Mongoose Model?
8. What is a Mongoose Document?
9. What is the purpose of `mongoose.connect()`?
10. How do you check the MongoDB connection status in Mongoose?

---

## 13. Lesson 40 Summary

In this lesson, we learned:

- What Mongoose is and why it is used.
- What ODM means.
- Mongoose vs MongoDB Native Driver.
- How Mongoose works internally.
- Installing Mongoose in Node.js.
- Connecting Mongoose to MongoDB.
- Monitoring connection status.
- Creating a basic Schema and Model.
- Saving an employee document.
- Comparing Mongoose with PostgreSQL ORMs.

### Important Takeaway

Mongoose provides a structured way to work with MongoDB through schemas, models, documents, and validation.

It internally uses the MongoDB Node.js Driver to communicate with MongoDB.