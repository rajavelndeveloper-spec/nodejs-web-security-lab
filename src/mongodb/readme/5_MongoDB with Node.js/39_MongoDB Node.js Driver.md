# Lesson 39: MongoDB Node.js Driver

## 1. What is the MongoDB Node.js Driver?

The **MongoDB Node.js Driver** is the official library that allows Node.js applications to communicate with MongoDB.

Using this driver, we can:

- Connect to MongoDB.
- Create databases and collections.
- Insert documents.
- Read documents.
- Update documents.
- Delete documents.
- Execute aggregation pipelines.
- Manage transactions.
- Create indexes.

### Architecture

```text
Angular Frontend
      |
      v
Node.js / Express API
      |
      v
MongoDB Node.js Driver
      |
      v
MongoDB Server
      |
      v
Database and Collections
```

The driver acts as a communication layer between the Node.js application and MongoDB.

---

## 2. MongoDB Driver vs Mongoose

There are two common approaches for working with MongoDB in Node.js.

1. MongoDB Native Driver.
2. Mongoose.

| MongoDB Native Driver | Mongoose |
|---|---|
| Official MongoDB library | ODM library built on the MongoDB Driver |
| Direct database operations | Provides models and schemas |
| More control over database operations | Provides additional structure and features |
| Flexible document handling | Schema-based application modelling |
| Application-level validation is managed by us | Provides schema validation features |

**Important:** Mongoose internally uses the MongoDB Node.js Driver. They are not competing database technologies.

We first learn the native driver and then Mongoose.

---

## 3. Install MongoDB Node.js Driver

Create a new project:

```powershell
mkdir mongodb-node-practice
cd mongodb-node-practice
npm init -y
```

Install the MongoDB Driver:

```powershell
npm install mongodb
```

Verify installation:

```powershell
npm list mongodb
```

---

## 4. Connect Node.js to MongoDB

Make sure the MongoDB server is running.

Check the Windows service:

```powershell
Get-Service MongoDB
```

Start the service if it is stopped:

```powershell
Start-Service MongoDB
```

Default MongoDB connection URL:

```text
mongodb://localhost:27017
```

### Create server.js

```javascript
const { MongoClient } = require("mongodb");

const uri = "mongodb://localhost:27017";

const client = new MongoClient(uri);

async function connectDB() {
    try {
        await client.connect();

        console.log("MongoDB connected successfully");

        const db = client.db("company");

        console.log("Database selected:", db.databaseName);

    } catch (error) {
        console.error("MongoDB connection failed:", error);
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
MongoDB connected successfully
Database selected: company
```

---

## 5. Understand Important MongoDB Objects

There are three important objects.

### 5.1 MongoClient

```javascript
const client = new MongoClient(uri);
```

`MongoClient` represents the connection manager for MongoDB.

It manages connections and provides access to databases.

### 5.2 Database

```javascript
const db = client.db("company");
```

Selects the `company` database.

### 5.3 Collection

```javascript
const employees = db.collection("employees");
```

Selects the `employees` collection.

### Object Relationship

```text
MongoClient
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

### PostgreSQL Comparison

| MongoDB | PostgreSQL |
|---|---|
| Database | Database |
| Collection | Table |
| Document | Row |
| Field | Column |
| MongoClient | Pool / Client connection management |

---

## 6. Insert Documents Using Node.js

### insertOne()

```javascript
const { MongoClient } = require("mongodb");

const client = new MongoClient(
    "mongodb://localhost:27017"
);

async function insertEmployee() {
    try {
        await client.connect();

        const db = client.db("company");

        const employees = db.collection("employees");

        const result = await employees.insertOne({
            name: "Arun",
            age: 25,
            department: "IT",
            salary: 35000
        });

        console.log("Inserted ID:", result.insertedId);

    } catch (error) {
        console.error(error);
    } finally {
        await client.close();
    }
}

insertEmployee();
```

Important result fields:

- `acknowledged`
- `insertedId`

### insertMany()

```javascript
const result = await employees.insertMany([
    {
        name: "Priya",
        age: 24,
        department: "HR",
        salary: 30000
    },
    {
        name: "Vijay",
        age: 28,
        department: "IT",
        salary: 45000
    },
    {
        name: "Divya",
        age: 26,
        department: "Finance",
        salary: 40000
    }
]);

console.log(result.insertedIds);
```

`insertMany()` inserts multiple documents.

---

## 7. Read Documents Using Node.js

### Find All Documents

```javascript
const result = await employees.find({}).toArray();

console.log(result);
```

Important:

- `find()` returns a cursor.
- `toArray()` collects cursor results into a JavaScript array.

### Find One Document

```javascript
const employee = await employees.findOne({
    name: "Arun"
});

console.log(employee);
```

### Find With Conditions

```javascript
const result = await employees.find({
    age: { $gt: 25 }
}).toArray();

console.log(result);
```

### Projection

```javascript
const result = await employees.find(
    {},
    {
        projection: {
            name: 1,
            department: 1,
            _id: 0
        }
    }
).toArray();

console.log(result);
```

Projection retrieves only the required fields.

---

## 8. Update Documents Using Node.js

### updateOne()

```javascript
const result = await employees.updateOne(
    {
        name: "Arun"
    },
    {
        $set: {
            salary: 50000
        }
    }
);

console.log(result);
```

### updateMany()

```javascript
const result = await employees.updateMany(
    {
        department: "IT"
    },
    {
        $inc: {
            salary: 5000
        }
    }
);

console.log(result);
```

Important result fields:

- `matchedCount`
- `modifiedCount`
- `upsertedCount`
- `upsertedId`

---

## 9. Delete Documents Using Node.js

### deleteOne()

```javascript
const result = await employees.deleteOne({
    name: "Arun"
});

console.log(result.deletedCount);
```

### deleteMany()

```javascript
const result = await employees.deleteMany({
    department: "HR"
});

console.log(result.deletedCount);
```

---

## 10. Connection Lifecycle and Connection Pooling

A real application should generally create one reusable `MongoClient` and reuse its connection pool.

Avoid creating and closing a new MongoClient for every API request.

### database.js

```javascript
const { MongoClient } = require("mongodb");

const uri = "mongodb://localhost:27017";

const client = new MongoClient(uri);

let db;

async function connectDB() {
    if (!db) {
        await client.connect();

        db = client.db("company");

        console.log("MongoDB connected");
    }

    return db;
}

async function closeDB() {
    await client.close();
}

module.exports = {
    connectDB,
    closeDB
};
```

### Why Connection Pooling?

Imagine 1,000 users accessing your application.

Creating a new database connection for every request creates unnecessary overhead.

Connection pooling maintains reusable connections so multiple operations can use the available connections efficiently.

---

## 11. Integrate MongoDB with Express.js

Install Express:

```powershell
npm install express
```

### server.js

```javascript
const express = require("express");
const { connectDB, closeDB } = require("./database");

const app = express();

app.use(express.json());

let employees;

app.get("/employees", async (req, res) => {
    try {
        const result = await employees.find({}).toArray();

        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch employees"
        });
    }
});

app.post("/employees", async (req, res) => {
    try {
        const result = await employees.insertOne(req.body);

        res.status(201).json({
            message: "Employee created",
            insertedId: result.insertedId
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to create employee"
        });
    }
});

async function startServer() {
    try {
        const db = await connectDB();

        employees = db.collection("employees");

        app.listen(3000, () => {
            console.log("Server running on port 3000");
        });
    } catch (error) {
        console.error("Application startup failed:", error);
        process.exit(1);
    }
}

startServer();

async function shutdown() {
    try {
        await closeDB();
        process.exit(0);
    } catch (error) {
        console.error("Shutdown failed:", error);
        process.exit(1);
    }
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
```

### Test Using Postman

**GET**

```text
http://localhost:3000/employees
```

**POST**

```text
http://localhost:3000/employees
```

Request body:

```json
{
    "name": "Arun",
    "age": 25,
    "department": "IT",
    "salary": 35000
}
```

This is a basic integration example. Production applications should also include request validation, centralized error handling, authentication, and robust graceful shutdown handling.

---

## 12. MongoDB Driver vs PostgreSQL Node.js Integration

| PostgreSQL (pg) | MongoDB Driver |
|---|---|
| `Pool` | `MongoClient` |
| `pool.query()` | Collection methods |
| SQL queries | MongoDB query filters |
| Tables | Collections |
| Rows | Documents |
| `INSERT INTO` | `insertOne()` |
| `SELECT` | `find()` |
| `UPDATE` | `updateOne()` |
| `DELETE` | `deleteOne()` |

### PostgreSQL Example

```javascript
const result = await pool.query(
    "SELECT * FROM employees WHERE age > $1",
    [25]
);
```

### MongoDB Example

```javascript
const result = await employees.find({
    age: { $gt: 25 }
}).toArray();
```

---

## 13. Important MongoDB Driver Methods

| Method | Purpose |
|---|---|
| `client.connect()` | Connect to MongoDB |
| `client.db()` | Select a database |
| `db.collection()` | Select a collection |
| `insertOne()` | Insert one document |
| `insertMany()` | Insert multiple documents |
| `find()` | Find multiple documents |
| `findOne()` | Find one document |
| `updateOne()` | Update one document |
| `updateMany()` | Update multiple documents |
| `deleteOne()` | Delete one document |
| `deleteMany()` | Delete multiple documents |
| `countDocuments()` | Count matching documents |
| `createIndex()` | Create an index |
| `aggregate()` | Execute an aggregation pipeline |
| `client.close()` | Close the client connection |

---

## 14. Working with ObjectId

When using Express route parameters, MongoDB IDs arrive as strings.

Convert them into `ObjectId` before querying by `_id`.

```javascript
const { ObjectId } = require("mongodb");

const employee = await employees.findOne({
    _id: new ObjectId(req.params.id)
});
```

Validate the ID before conversion:

```javascript
if (!ObjectId.isValid(req.params.id)) {
    return res.status(400).json({
        message: "Invalid employee ID"
    });
}
```

---

## 15. Practical Exercise

Build an Employee Management API using Express.js and the MongoDB Driver.

### Project Structure

```text
mongodb-node-practice/
│
├── database.js
├── server.js
├── package.json
└── .env
```

Install dependencies:

```powershell
npm install express mongodb dotenv
```

Use `.env`:

```env
MONGODB_URI=mongodb://localhost:27017
PORT=3000
```

### Tasks

1. Connect Node.js to MongoDB.
2. Create an `employee_management` database.
3. Create an `employees` collection.
4. Implement Create Employee API.
5. Implement Get All Employees API.
6. Implement Get Employee By ID API.
7. Implement Update Employee API.
8. Implement Delete Employee API.
9. Test all APIs using Postman.
10. Verify documents using MongoDB Compass.

---

## 16. Interview Questions

1. What is the MongoDB Node.js Driver?
2. What is the difference between MongoDB Driver and Mongoose?
3. What is `MongoClient`?
4. What is the purpose of `client.connect()`?
5. What is the difference between `find()` and `findOne()`?
6. Why does `find()` return a cursor?
7. What is the purpose of `toArray()`?
8. What is connection pooling?
9. Why should we reuse MongoClient?
10. What is the difference between `insertOne()` and `insertMany()`?
11. How do you update a document using the MongoDB Driver?
12. How do you convert a string ID into an ObjectId?
13. How do you implement MongoDB transactions using the Driver?
14. How do you handle MongoDB connection failures?

---

## 17. Lesson 39 Summary

In this lesson, we learned:

- What the MongoDB Node.js Driver is.
- MongoDB Driver vs Mongoose.
- Installing the MongoDB Driver.
- Connecting Node.js to MongoDB.
- Understanding MongoClient, Database, and Collection.
- Performing CRUD operations using JavaScript.
- Reading documents using cursors.
- Managing MongoDB connection lifecycle.
- Integrating MongoDB with Express.js.
- Connection pooling.
- Comparing MongoDB and PostgreSQL integration.

### Important Takeaway

The MongoDB Node.js Driver is the official library that allows Node.js applications to communicate directly with MongoDB.

Mongoose builds on top of this driver and provides additional schema and modelling features.