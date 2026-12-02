# Lesson 38: MongoDB Performance Optimization

## 1. What is Performance Optimization?

Performance optimization means improving how efficiently MongoDB handles database operations.

### Main Goals

- Reduce query execution time.
- Reduce unnecessary document scanning.
- Reduce CPU and memory usage.
- Improve read and write performance.
- Handle more concurrent users.

Example:

An application has 10 million customer documents. Finding a customer by email without an index may require MongoDB to scan many documents.

Performance optimization helps MongoDB locate and process the required data more efficiently.

---

## 2. COLLSCAN vs IXSCAN

These are two important MongoDB query execution stages.

### COLLSCAN – Collection Scan

MongoDB scans documents in a collection to find matching records.

Example:

```javascript
db.customers.find({
  email: "arun@example.com"
});
```

If there is no suitable index, MongoDB may perform a collection scan.

### IXSCAN – Index Scan

MongoDB uses an index to locate matching documents.

Create an index:

```javascript
db.customers.createIndex({
  email: 1
});
```

Execute the query:

```javascript
db.customers.find({
  email: "arun@example.com"
});
```

MongoDB can use the email index.

### Comparison

| COLLSCAN | IXSCAN |
|---|---|
| Scans collection documents | Scans index entries |
| Can be slow for large collections | Often faster for selective queries |
| Does not require an index | Requires a suitable index |
| May examine many documents | Can examine fewer documents |

Note: IXSCAN is not automatically faster for every query. A collection scan can be more efficient when a query returns a large percentage of the collection.

---

## 3. Analyze Queries Using explain()

`explain()` helps us understand how MongoDB executes a query.

Example:

```javascript
db.customers.find({
  email: "arun@example.com"
}).explain("executionStats");
```

### Important Fields

| Field | Meaning |
|---|---|
| `winningPlan` | Execution plan selected by MongoDB |
| `stage` | Execution stage, such as COLLSCAN or IXSCAN |
| `totalDocsExamined` | Number of documents examined |
| `totalKeysExamined` | Number of index keys examined |
| `nReturned` | Number of documents returned |
| `executionTimeMillis` | Reported execution time in milliseconds |

### Example Without Index

```javascript
{
  totalDocsExamined: 1000000,
  totalKeysExamined: 0,
  nReturned: 1
}
```

MongoDB examined one million documents to return one result.

### Example With Index

```javascript
{
  totalDocsExamined: 1,
  totalKeysExamined: 1,
  nReturned: 1
}
```

MongoDB examined far fewer documents.

These values are illustrative; actual results depend on the data and execution plan.

---

## 4. Create Proper Indexes

Indexes are one of the most important ways to improve query performance.

Example:

```javascript
db.orders.createIndex({
  customerId: 1
});
```

Query:

```javascript
db.orders.find({
  customerId: 101
});
```

### Compound Index

A compound index contains multiple fields.

```javascript
db.orders.createIndex({
  customerId: 1,
  status: 1
});
```

Useful for:

```javascript
db.orders.find({
  customerId: 101,
  status: "completed"
});
```

### Compound Index Field Order

For the index:

```javascript
{
  customerId: 1,
  status: 1
}
```

It can support queries using:

- `customerId`
- `customerId` and `status`

It generally cannot efficiently support a query using only `status` through this index.

### Avoid Too Many Indexes

Every index:
- Consumes disk space and memory.
- Adds overhead to inserts.
- Adds overhead to updates and deletes.

Create indexes based on actual application query patterns.

---

## 5. Use Projection

Projection allows us to retrieve only the required fields.

Example document:

```javascript
{
  name: "Arun",
  email: "arun@example.com",
  age: 25,
  address: {...},
  orders: [...],
  passwordHash: "hashed-value"
}
```

If the API only needs name and email:

```javascript
db.customers.find(
  { email: "arun@example.com" },
  {
    name: 1,
    email: 1,
    _id: 0
  }
);
```

### Benefits

- Less data transferred.
- Lower network usage.
- Smaller application responses.
- Avoids retrieving unnecessary fields.

Projection does not replace authorization or access control.

---

## 6. Pagination

Pagination retrieves data in smaller portions instead of returning an entire collection.

### Using limit()

```javascript
db.products.find({})
  .limit(10);
```

### Using skip() and limit()

First page:

```javascript
db.products.find({})
  .skip(0)
  .limit(10);
```

Second page:

```javascript
db.products.find({})
  .skip(10)
  .limit(10);
```

Third page:

```javascript
db.products.find({})
  .skip(20)
  .limit(10);
```

### Problem with Large skip Values

```javascript
db.products.find({})
  .skip(500000)
  .limit(10);
```

MongoDB may need to scan and discard many earlier results.

### Range-Based or Cursor-Based Pagination

First page:

```javascript
db.products.find({})
  .sort({ _id: 1 })
  .limit(10);
```

For the next page, use the last `_id` from the previous page:

```javascript
db.products.find({
  _id: {
    $gt: ObjectId("674abc123456789012345678")
  }
})
.sort({ _id: 1 })
.limit(10);
```

This can perform better for large datasets when the pagination field is indexed.

---

## 7. Optimize Aggregation Pipelines

Aggregation pipelines should avoid processing unnecessary documents.

### Rule 1: Use $match Early

Better approach:

```javascript
db.orders.aggregate([
  {
    $match: {
      status: "completed"
    }
  },
  {
    $project: {
      customerId: 1,
      status: 1,
      total: 1
    }
  }
]);
```

An early `$match` can reduce the number of documents passed to later stages.

MongoDB can also automatically optimize some aggregation pipeline operations.

### Rule 2: Use Indexes for Filtering

```javascript
db.orders.createIndex({
  status: 1
});
```

This can help queries filtering by status.

### Rule 3: Avoid Unnecessary $lookup

`$lookup` joins documents from another collection.

Too many unnecessary lookups can increase processing work.

Ensure the joined field in the foreign collection is appropriately indexed.

### Rule 4: Avoid Unnecessary $unwind

`$unwind` creates separate pipeline documents for array elements.

An array containing 100 elements can produce 100 pipeline documents.

Use it only when required.

---

## 8. Avoid Unbounded Arrays

An unbounded array is an array that keeps growing without a practical limit.

Example:

```javascript
{
  name: "Arun",
  notifications: [
    {...},
    {...},
    {...}
  ]
}
```

If notifications continuously grow, the document can become very large.

MongoDB has a maximum BSON document size of **16 MiB**.

### Problems

- Larger document reads and writes.
- Increased memory usage.
- Document size-limit problems.

### Better Approach: Separate Collection

Users collection:

```javascript
{
  _id: ObjectId("674abc123456789012345678"),
  name: "Arun"
}
```

Notifications collection:

```javascript
{
  userId: ObjectId("674abc123456789012345678"),
  message: "Your order was shipped",
  createdAt: new Date()
}
```

Create an index:

```javascript
db.notifications.createIndex({
  userId: 1,
  createdAt: -1
});
```

This makes retrieving notifications for a particular user more efficient.

---

## 9. Connection Pooling

Connection pooling means maintaining reusable database connections.

Instead of creating a new connection for every API request, the application reuses available connections.

### Node.js Example

```javascript
const { MongoClient } = require("mongodb");

const client = new MongoClient(
  "mongodb://localhost:27017",
  {
    maxPoolSize: 50,
    minPoolSize: 5
  }
);

async function connectDB() {
  await client.connect();

  console.log("MongoDB connected");

  return client.db("ecommerce");
}
```

### Important Options

| Option | Meaning |
|---|---|
| `maxPoolSize` | Maximum number of connections in the pool |
| `minPoolSize` | Minimum number of connections to maintain |
| `maxConnecting` | Maximum number of connections being established concurrently |
| `waitQueueTimeoutMS` | Maximum time an operation waits for a connection |

Important: Create and reuse the MongoDB client instead of creating a new client for every API request.

---

## 10. Read Concern and Write Concern

These settings control read guarantees and write acknowledgement in distributed MongoDB deployments.

### Read Concern

Read concern controls the consistency and isolation guarantees for data returned by read operations.

Example:

```javascript
db.orders.find().readConcern("majority");
```

`majority` means the read returns data acknowledged by a majority of replica set members.

### Write Concern

Write concern controls the acknowledgement level required for a write operation.

Example:

```javascript
db.orders.insertOne(
  {
    customerId: 101,
    total: 2500
  },
  {
    writeConcern: {
      w: "majority"
    }
  }
);
```

`w: "majority"` means MongoDB waits for acknowledgement from a majority of voting members.

### Comparison

| Read Concern | Write Concern |
|---|---|
| Controls read guarantees | Controls write acknowledgement |
| Affects read operations | Affects write operations |
| Determines what data can be returned | Determines when a write is acknowledged |

Higher guarantees can involve additional latency.

---

## 11. Redis Caching

Caching stores frequently accessed data temporarily so that repeated requests do not always need to reach MongoDB.

### Without Cache

```text
Client
  |
  v
Node.js API
  |
  v
MongoDB
  |
  v
Response
```

### With Redis Cache

```text
Client
  |
  v
Node.js API
  |
  v
Redis Cache
  |
  | Cache Miss
  v
MongoDB
  |
  v
Redis Cache
  |
  v
Response
```

### Cache-Aside Flow

1. Client requests product categories.
2. Node.js checks Redis.
3. If data exists, return it from Redis.
4. If data does not exist, fetch it from MongoDB.
5. Store the result in Redis with an expiry time.
6. Return the result.

### Benefits

- Reduces repeated database queries.
- Improves response time for frequently accessed data.
- Reduces database workload.

Cache expiry and invalidation must be managed when the original data changes.

---

## 12. Monitor MongoDB Performance

Monitoring helps identify slow queries and database bottlenecks.

### 12.1 Server Status

```javascript
db.serverStatus();
```

Provides information about:
- Connections.
- Memory.
- Operations.
- Network.
- Storage engine statistics.

### 12.2 Database Statistics

```javascript
db.stats();
```

Provides:
- Database size.
- Collection count.
- Object count.
- Storage information.

### 12.3 Collection Statistics

```javascript
db.customers.stats();
```

Provides collection-level statistics.

### 12.4 Current Operations

```javascript
db.currentOp();
```

Helps inspect currently running database operations.

### 12.5 Slow Query Profiling

MongoDB's database profiler can record operations that meet configured profiling criteria.

Example:

```javascript
db.setProfilingLevel(1, {
  slowms: 100
});
```

Inspect recorded operations:

```javascript
db.system.profile.find()
  .sort({ ts: -1 })
  .limit(10);
```

Disable profiling:

```javascript
db.setProfilingLevel(0);
```

Production warning: Profiling can add overhead and may record sensitive query details. Configure and review it carefully.

---

## 13. Performance Optimization Checklist

| Technique | Purpose |
|---|---|
| Proper indexing | Reduce unnecessary document scans |
| `explain()` | Understand query execution |
| Projection | Return only required fields |
| Pagination | Avoid huge result sets |
| Compound indexes | Support common multi-field queries |
| Early `$match` | Reduce aggregation workload |
| Avoid unbounded arrays | Prevent document growth problems |
| Connection pooling | Reuse database connections |
| Redis caching | Reduce repeated database reads |
| Monitoring | Identify performance bottlenecks |
| Read/write concerns | Select suitable consistency guarantees |
| Sharding | Distribute large workloads across servers |

---

## 14. Practical Exercise

Create a practice database and collection:

```javascript
use performance_practice

db.products.insertMany([
  {
    name: "Laptop",
    category: "Electronics",
    price: 65000,
    brand: "ASUS"
  },
  {
    name: "Mobile",
    category: "Electronics",
    price: 25000,
    brand: "Samsung"
  },
  {
    name: "Keyboard",
    category: "Accessories",
    price: 2000,
    brand: "Logitech"
  },
  {
    name: "Mouse",
    category: "Accessories",
    price: 1000,
    brand: "Logitech"
  }
]);
```

### Tasks

1. Query products using `category`.
2. Check the execution plan using `explain("executionStats")`.
3. Create an index on `category`.
4. Execute the query again and compare execution statistics.
5. Create a compound index on `category` and `price`.
6. Retrieve only `name` and `price` using projection.
7. Retrieve the first two products using `limit()`.
8. Sort products by price in descending order.
9. Explain why connection pooling is useful in Node.js applications.
10. Explain how Redis caching can reduce MongoDB workload.

---

## 15. Interview Questions

1. What is MongoDB performance optimization?
2. What is the difference between COLLSCAN and IXSCAN?
3. What is `explain("executionStats")`?
4. What is the purpose of `totalDocsExamined`?
5. Why should we avoid creating too many indexes?
6. What is a compound index?
7. Why is projection useful?
8. What is cursor-based pagination?
9. How do you optimize aggregation pipelines?
10. Why should we avoid unbounded arrays?
11. What is connection pooling?
12. What is the difference between read concern and write concern?
13. How can Redis improve MongoDB performance?
14. How do you identify slow queries?
15. When should we consider sharding?

---

## 16. Lesson 38 Summary

In this lesson, we learned:

- MongoDB performance optimization fundamentals.
- COLLSCAN vs IXSCAN.
- Query analysis using `explain()`.
- Proper index selection.
- Projection and pagination.
- Aggregation pipeline optimization.
- Avoiding unbounded arrays.
- Connection pooling in Node.js.
- Read concern and write concern.
- Redis caching.
- MongoDB monitoring and slow-query profiling.

### Important Concepts to Remember

| Concept | Purpose |
|---|---|
| COLLSCAN | Scans collection documents |
| IXSCAN | Uses an index |
| explain() | Analyzes query execution |
| Compound Index | Indexes multiple fields |
| Projection | Returns selected fields |
| Cursor Pagination | Retrieves records using a range or cursor |
| Connection Pooling | Reuses database connections |
| Redis Cache | Stores frequently accessed data |
| Read Concern | Controls read guarantees |
| Write Concern | Controls write acknowledgement |
| Profiler | Records operations matching profiling criteria |

### Final Takeaway

Before adding more database servers or introducing sharding, identify the actual performance bottleneck.

Well-designed queries, suitable indexes, efficient pagination, connection pooling, and caching can solve many performance problems.