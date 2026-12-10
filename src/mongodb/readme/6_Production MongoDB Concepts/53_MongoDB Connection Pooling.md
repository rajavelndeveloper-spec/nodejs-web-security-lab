# Lesson 53 – MongoDB Connection Pooling

## 1. What is a Database Connection?

A database connection is a communication channel between an application and MongoDB.

When a Node.js application executes a query such as:

```javascript
const users = await User.find();
```

Mongoose communicates with MongoDB through an established database connection.

A connection allows the application to:
- Send database queries.
- Insert documents.
- Update documents.
- Delete documents.
- Receive query results.

## 2. What is Connection Pooling?

Connection pooling is a technique where an application maintains a reusable collection of database connections instead of creating a new connection for every database request.

### Without Connection Pooling

Every request may create a new connection, perform the database operation, and close the connection.

```text
Request 1 → Create Connection → Query → Close
Request 2 → Create Connection → Query → Close
Request 3 → Create Connection → Query → Close
```

This creates unnecessary connection-management overhead.

### With Connection Pooling

The application maintains a pool of reusable connections.

```text
Node.js Application
        |
        v
  Connection Pool
   |     |     |
 Conn1 Conn2 Conn3
   |     |     |
        MongoDB
```

The MongoDB driver automatically manages connection checkout and reuse.

## 3. Why Do We Need Connection Pooling?

Imagine an e-commerce application receives 1,000 requests simultaneously.

Each request needs to access MongoDB.

Without connection pooling:
- Many connections may be repeatedly created.
- Connection setup adds overhead.
- MongoDB can become overloaded with connection requests.
- Application performance may decrease.

With connection pooling:
- Existing connections are reused.
- Connection creation overhead is reduced.
- Concurrent database requests can be handled more efficiently.
- Database connection usage can be controlled.

**Important:** Connection pooling does not make every query faster. It reduces connection-management overhead and helps manage concurrent database access.

## 4. How Connection Pooling Works Internally

1. Node.js starts and creates a MongoDB client.
2. The MongoDB driver establishes connections to MongoDB.
3. These connections form a connection pool.
4. An API request needs database access.
5. The driver selects an available connection.
6. The query executes.
7. The connection becomes available for reuse.

### Example

Suppose the connection pool allows a maximum of 10 connections.

- Request 1 uses connection 1.
- Request 2 uses connection 2.
- Request 3 uses connection 3.
- When request 1 finishes, connection 1 can be reused.
- Additional requests wait if all connections are busy.

The MongoDB driver manages these operations automatically.

## 5. Important MongoDB Connection Pool Options

| Option | Purpose |
|---|---|
| `maxPoolSize` | Maximum number of connections in a pool |
| `minPoolSize` | Minimum number of connections maintained |
| `maxConnecting` | Maximum number of connections being established concurrently |
| `waitQueueTimeoutMS` | Maximum time an operation waits to check out a connection |
| `maxIdleTimeMS` | Maximum time an unused connection can remain idle before being closed |

### Example Configuration Using MongoDB Native Driver

```javascript
const { MongoClient } = require("mongodb");

const client = new MongoClient(
    "mongodb://localhost:27017",
    {
        maxPoolSize: 50,
        minPoolSize: 5,
        maxConnecting: 5,
        waitQueueTimeoutMS: 5000,
        maxIdleTimeMS: 60000
    }
);

async function connectDB() {
    await client.connect();

    console.log("MongoDB connected");
}

connectDB();
```

### Explanation

- `maxPoolSize: 50` – At most 50 pooled connections per server.
- `minPoolSize: 5` – Maintain at least 5 connections when possible.
- `maxConnecting: 5` – Establish up to 5 connections concurrently.
- `waitQueueTimeoutMS: 5000` – Wait up to 5 seconds to obtain a connection.
- `maxIdleTimeMS: 60000` – Close connections that remain idle beyond the configured period.

These values are examples and should be tuned based on application workload.

## 6. Connection Pooling with Mongoose

Mongoose uses the MongoDB Node.js Driver internally.

Therefore, Mongoose also supports connection pooling.

Pool options can be configured directly in `mongoose.connect()`.

```javascript
const mongoose = require("mongoose");

async function connectDB() {
    await mongoose.connect(process.env.MONGO_URI, {
        maxPoolSize: 50,
        minPoolSize: 5,
        maxConnecting: 5,
        waitQueueTimeoutMS: 5000,
        maxIdleTimeMS: 60000
    });

    console.log("MongoDB connected successfully");
}

module.exports = connectDB;
```

Mongoose passes these options to the underlying MongoDB driver.

We do not need to manually create a connection pool for every API endpoint.

## 7. Important: Don't Connect to MongoDB on Every Request

### Incorrect Approach

```javascript
app.get("/users", async (req, res) => {
    await mongoose.connect(process.env.MONGO_URI);

    const users = await User.find();

    res.json(users);
});
```

Why should we avoid this?

- Connection setup is repeatedly attempted.
- It adds unnecessary overhead.
- It makes connection management difficult.
- It can create resource and performance problems.

### Recommended Approach

Connect once when the application starts.

```javascript
const express = require("express");
const connectDB = require("./config/database");

const app = express();

async function startServer() {
    await connectDB();

    app.listen(3000, () => {
        console.log("Server running on port 3000");
    });
}

startServer();
```

Reuse the same Mongoose connection throughout the application's lifetime.

## 8. What Happens When All Connections Are Busy?

Imagine the connection pool has a `maxPoolSize` of 5.

Five requests are currently using all five connections.

A sixth request arrives and needs MongoDB.

What happens?

1. The driver cannot immediately provide an available connection.
2. The request waits in the connection checkout queue.
3. When a connection becomes available, the request can use it.
4. If it waits longer than `waitQueueTimeoutMS`, the operation fails with a connection checkout timeout error.

This is why connection pool sizing and timeout configuration are important.

## 9. Connection Pooling in Production

Consider a Node.js backend deployed with three application instances.

- Instance 1: Maximum 50 connections.
- Instance 2: Maximum 50 connections.
- Instance 3: Maximum 50 connections.

The potential pooled connection count to a given MongoDB server can reach 150, not counting monitoring connections.

**Important concepts:**

- Every application process maintains its own MongoClient.
- Each MongoClient maintains connection pools for servers in its MongoDB topology.
- `maxPoolSize` is generally configured per server pool.
- Multiple application instances increase the total potential number of connections.

Consider the following before configuring production pools:

- Number of backend instances.
- Pool size per instance.
- MongoDB server capacity.
- Number of servers in the topology.
- Application concurrency.

Do not blindly increase the pool size.

## 10. Monitoring MongoDB Connections

MongoDB provides a command to inspect connection statistics.

Run in `mongosh`:

```javascript
db.serverStatus().connections
```

Example output:

```javascript
{
    current: 12,
    available: 838848,
    totalCreated: 45
}
```

### Explanation

| Field | Meaning |
|---|---|
| `current` | Current connections to the server |
| `available` | Additional connections the server can accept |
| `totalCreated` | Total connections created since the server started |

These values include connections from different clients and monitoring activity, not just your Node.js application's pool.

### Monitor Mongoose Connection Events

```javascript
mongoose.connection.on("connected", () => {
    console.log("MongoDB connected");
});

mongoose.connection.on("disconnected", () => {
    console.log("MongoDB disconnected");
});

mongoose.connection.on("error", (error) => {
    console.error("MongoDB connection error:", error);
});
```

These events help monitor database connectivity.

The native Node.js driver also provides connection pool monitoring events, including:

- `connectionPoolCreated`
- `connectionCreated`
- `connectionCheckedOut`
- `connectionCheckedIn`
- `connectionCheckOutFailed`
- `connectionPoolCleared`
- `connectionPoolClosed`

These events can help investigate pool usage and connection checkout delays.

## 11. How to Choose the Pool Size?

There is no single correct pool size for every application.

Consider these factors:

| Factor | What to Consider |
|---|---|
| API traffic | Number of concurrent database operations |
| Query duration | How long each operation holds a connection |
| Backend instances | Total number of application processes |
| MongoDB capacity | Maximum connections and available resources |
| Application workload | Read-heavy or write-heavy operations |

Start with a moderate pool size, load-test the application, monitor connection checkout waits and database utilization, and adjust based on actual results.

Increasing `maxPoolSize` does not automatically improve performance. Too many connections can increase resource usage and overload the database.

## 12. Connection Pooling vs Creating New Connections

| Creating New Connections Repeatedly | Connection Pooling |
|---|---|
| Repeated connection setup | Reuses existing connections |
| More connection-management overhead | Less connection-management overhead |
| Harder to control connection usage | Configurable connection limits |
| Can cause unnecessary resource usage | Better management of concurrent operations |

## 13. Practical Exercise

### Task 1 – Configure Mongoose

Add these options to the existing database connection:

```javascript
await mongoose.connect(process.env.MONGO_URI, {
    maxPoolSize: 20,
    minPoolSize: 2,
    maxConnecting: 2,
    waitQueueTimeoutMS: 5000
});
```

### Task 2 – Reuse the Connection

Create an API endpoint that uses the existing Mongoose connection.

```javascript
app.get("/employees", async (req, res) => {
    try {
        const employees = await Employee.find();

        res.json(employees);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch employees"
        });
    }
});
```

### Task 3 – Test Concurrent Requests

Use Postman or a load-testing tool to send multiple requests concurrently.

Observe how the application handles database operations.

### Task 4 – Check MongoDB Connections

Run:

```javascript
db.serverStatus().connections
```

Observe the connection statistics.

### Task 5 – Test Application Restart

Restart the Node.js application and verify that it establishes a new database connection successfully.

## 14. Important Interview Questions

**1. What is MongoDB Connection Pooling?**

Connection pooling is a technique that maintains reusable database connections to reduce connection setup overhead and manage concurrent database operations efficiently.

**2. Why do we need connection pooling?**

It reduces repeated connection creation, controls database connections, and helps applications handle concurrent requests efficiently.

**3. What is `maxPoolSize`?**

It defines the maximum number of connections maintained in a connection pool for a server.

**4. What is `minPoolSize`?**

It specifies the minimum number of connections the driver attempts to maintain in the pool.

**5. What is `waitQueueTimeoutMS`?**

It specifies how long an operation waits to obtain a connection from the pool before timing out.

**6. Does Mongoose support connection pooling?**

Yes. Mongoose uses the MongoDB Node.js Driver internally, which provides connection pooling.

**7. Should we create a MongoDB connection for every API request?**

No. We should establish the database connection during application startup and reuse it throughout the application's lifetime.

**8. What happens when all connections are busy?**

New operations wait for an available connection. If the configured checkout timeout is exceeded, the operation fails.

**9. Does increasing `maxPoolSize` always improve performance?**

No. Too many connections can consume resources and overload MongoDB. Pool size should be selected based on application workload and load testing.

**10. How do you monitor MongoDB connections?**

Use:

```javascript
db.serverStatus().connections
```

It provides information about current, available, and total created connections.

**11. What happens when we deploy multiple Node.js instances?**

Each MongoClient maintains its own connection pools. Therefore, the total potential connection count increases with the number of application instances.

**12. What is the difference between a connection pool and a single database connection?**

A single connection provides one communication channel, while a connection pool manages multiple reusable connections for concurrent operations.

## 15. Lesson Summary

Topics covered:

1. Database connections.
2. Connection pooling.
3. Why connection pooling is required.
4. Internal working of connection pooling.
5. `maxPoolSize` and `minPoolSize`.
6. `maxConnecting` and `waitQueueTimeoutMS`.
7. Connection pooling with Mongoose.
8. Reusing database connections.
9. Handling busy connections.
10. Production connection pool configuration.
11. Monitoring MongoDB connections.
12. Pool sizing and performance considerations.

### Key Interview Takeaway

"In Node.js applications, I use MongoDB connection pooling to reuse database connections instead of creating a new connection for every request. With Mongoose, I configure options such as maxPoolSize, minPoolSize, and waitQueueTimeoutMS, and monitor connection usage to tune performance."

---

**Next Lesson: Lesson 54 – MongoDB Backup and Restore**