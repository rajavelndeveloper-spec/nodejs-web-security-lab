# Lesson 58 – MongoDB Production Best Practices

## 1. Introduction

Production best practices are guidelines that help us build MongoDB applications that are:

- Secure
- Fast
- Reliable
- Scalable
- Easy to maintain

In production applications, MongoDB must handle large amounts of data, multiple users, frequent database operations, and security requirements.

This lesson covers four major areas:

1. Schema Design
2. Indexing
3. Security
4. Performance Optimization

It also covers monitoring and maintenance.

---

# 2. Schema Design Best Practices

Schema design means deciding how documents and collections should be structured.

MongoDB supports two main ways to represent relationships.

## 2.1 Embedding

Embedding means storing related data inside the same document.

Example:

```javascript
{
  _id: 101,
  name: "Ajay",
  email: "ajay@example.com",
  address: {
    city: "Chennai",
    state: "Tamil Nadu"
  }
}
```

Here, address information is stored inside the customer document.

### When to Use Embedding

- Related data is usually accessed together.
- Child data is small.
- The relationship is one-to-one or one-to-few.
- Embedded data does not grow without limits.

### Advantages

- Fewer database queries in common cases.
- Related information can be retrieved together.
- Supports atomic updates within a single document.

## 2.2 Referencing

Referencing means storing related data in separate collections and connecting them using IDs.

Customers collection:

```javascript
{
  _id: 101,
  name: "Ajay"
}
```

Orders collection:

```javascript
{
  _id: 501,
  customerId: 101,
  totalAmount: 2500
}
```

Here, `customerId` connects an order to its customer.

### When to Use Referencing

- Related data can grow significantly.
- Multiple documents share the same related data.
- Related data needs independent updates.
- Embedding would create large documents.

### Embedding vs Referencing

| Embedding | Referencing |
|---|---|
| Same document | Separate documents |
| Fewer queries in common cases | May require multiple queries or `$lookup` |
| Good for bounded related data | Good for large or shared relationships |
| Can duplicate data | Avoids some duplication |

## 2.3 Avoid Unbounded Arrays

An unbounded array is an array that keeps growing without a clear limit.

Bad example:

```javascript
{
  _id: 101,
  name: "Ajay",
  orders: [
    // Thousands or millions of orders
  ]
}
```

### Problems

- Document size keeps increasing.
- MongoDB documents have a maximum size of 16 MB.
- Reading and updating documents can become expensive.

### Better Approach

Store orders in a separate collection and reference customers using `customerId`.

## 2.4 Use Appropriate Data Types

Choose suitable data types for each field.

Example:

```javascript
{
  name: "Ajay",
  age: 28,
  isActive: true,
  createdAt: new Date(),
  salary: Decimal128("50000.50")
}
```

Avoid storing every value as a string.

Bad example:

```javascript
{
  age: "28",
  isActive: "true"
}
```

Correct data types improve validation, sorting, filtering, and calculations.

## 2.5 Use Schema Validation

MongoDB supports JSON Schema validation to enforce document structures.

Example:

```javascript
db.createCollection("employees", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["name", "email", "age"],
      properties: {
        name: {
          bsonType: "string"
        },
        email: {
          bsonType: "string"
        },
        age: {
          bsonType: "int",
          minimum: 18
        }
      }
    }
  }
});
```

### Benefits

- Ensures required fields are present.
- Prevents invalid data types.
- Enforces basic data rules.
- Maintains consistent document structures.

**Real-world example:** An employee collection should not accept documents without a name, email, or valid age.

---

# 3. Indexing Best Practices

Indexes help MongoDB find documents faster without scanning the entire collection.

## 3.1 Create Indexes for Frequently Queried Fields

Suppose we frequently search employees by email.

```javascript
db.employees.find({
  email: "ajay@example.com"
});
```

Without an index, MongoDB may perform a collection scan (`COLLSCAN`).

Create an index:

```javascript
db.employees.createIndex(
  { email: 1 },
  { unique: true }
);
```

### Benefits

- Faster searches in suitable queries.
- Efficient data retrieval.
- Unique indexes prevent duplicate indexed values.

## 3.2 Use Compound Indexes

A compound index contains multiple fields.

Example query:

```javascript
db.employees.find({
  department: "IT",
  status: "active"
});
```

Create a compound index:

```javascript
db.employees.createIndex({
  department: 1,
  status: 1
});
```

**Important:** Field order matters in compound indexes. Choose the order based on your application's actual query patterns.

## 3.3 Avoid Too Many Indexes

Indexes improve read performance, but they also have costs.

- Require additional storage.
- Slow down insert operations.
- Slow down updates and deletes when indexed fields change.
- Require maintenance.

Create indexes based on actual query patterns instead of indexing every field.

## 3.4 Analyze Queries Using explain()

```javascript
db.employees
  .find({ email: "ajay@example.com" })
  .explain("executionStats");
```

Important fields:

| Field | Meaning |
|---|---|
| `executionTimeMillis` | Query execution time |
| `totalDocsExamined` | Number of documents examined |
| `totalKeysExamined` | Number of index keys examined |
| `nReturned` | Number of documents returned |

### COLLSCAN vs IXSCAN

- `COLLSCAN`: MongoDB scans documents in a collection.
- `IXSCAN`: MongoDB scans an index to locate matching documents.

A collection scan is not automatically bad. It can be reasonable for small collections or queries that need most documents.

---

# 4. Security Best Practices

Database security protects sensitive information from unauthorized access.

## 4.1 Enable Authentication

Never expose a production MongoDB server without authentication.

Example:

```bash
mongosh "mongodb://localhost:27017/company" \
  --username admin \
  --authenticationDatabase admin
```

MongoDB supports different authentication mechanisms, including username/password authentication.

## 4.2 Follow the Principle of Least Privilege

Least privilege means giving users only the permissions they need.

Example:

```javascript
db.createUser({
  user: "appUser",
  pwd: passwordPrompt(),
  roles: [
    {
      role: "readWrite",
      db: "company"
    }
  ]
});
```

Examples of database access:

- Application user: required application permissions.
- Reporting user: read-only access.
- Database administrator: administrative permissions.

Avoid giving every application user the `root` role.

## 4.3 Enable Network Restrictions

Do not expose MongoDB to the public internet unnecessarily.

Use:

- Firewall rules.
- IP allowlists.
- Private networks.
- VPN or private connectivity.

Bind MongoDB to trusted network interfaces unless a deliberate, secured deployment design requires otherwise.

## 4.4 Enable TLS

TLS encrypts communication between the application and MongoDB.

Without encryption, data transmitted over an insecure network may be exposed.

Use TLS certificates and configure both the MongoDB server and client correctly.

## 4.5 Protect Database Credentials

Never hardcode database passwords in source code.

Bad example:

```javascript
const uri =
  "mongodb://admin:password123@localhost:27017/company";
```

Better example:

```javascript
const uri = process.env.MONGODB_URI;
```

For production, use a secure secrets manager and restrict access to credentials.

## 4.6 Take Regular Backups

Backups help recover data after:

- Accidental deletion.
- Data corruption.
- Infrastructure failure.
- Deployment mistakes.

Production backup planning should include:

- Automated backups.
- Appropriate backup frequency.
- Separately protected backup copies.
- Point-in-time recovery where required.
- Regular restore testing.

**Important:** A backup is useful only if you can successfully restore it.

---

# 5. Performance Optimization

Performance optimization means reducing query execution time and unnecessary resource usage.

## 5.1 Avoid Returning Unnecessary Fields

Bad example:

```javascript
db.employees.find({
  department: "IT"
});
```

This returns all fields by default.

Better example:

```javascript
db.employees.find(
  { department: "IT" },
  { name: 1, email: 1 }
);
```

This is called projection.

Projection returns only the required fields.

### Benefits

- Reduces unnecessary data transfer.
- Reduces response payload size.
- Can reduce application memory usage.

## 5.2 Use Pagination

Avoid loading thousands of documents in a single request.

Example:

```javascript
db.employees.find()
  .sort({ _id: 1 })
  .skip(0)
  .limit(10);
```

Next page:

```javascript
db.employees.find()
  .sort({ _id: 1 })
  .skip(10)
  .limit(10);
```

For very large datasets, consider range-based pagination instead of large skip values.

Example:

```javascript
db.employees.find({
  _id: { $gt: lastSeenId }
})
.sort({ _id: 1 })
.limit(10);
```

Here, `lastSeenId` is the last document ID from the previous page.

## 5.3 Use Bulk Operations

Bulk operations allow multiple write operations to be sent together.

Example:

```javascript
db.employees.bulkWrite([
  {
    insertOne: {
      document: {
        name: "Arun",
        department: "IT"
      }
    }
  },
  {
    updateOne: {
      filter: { name: "Ajay" },
      update: {
        $set: { department: "HR" }
      }
    }
  }
]);
```

### Benefits

- Reduces communication overhead.
- Useful for batch processing.
- Can improve write efficiency.

## 5.4 Use Connection Pooling

Connection pooling reuses existing database connections instead of creating a new connection for every request.

Node.js example:

```javascript
const client = new MongoClient(
  process.env.MONGODB_URI,
  {
    maxPoolSize: 50
  }
);

await client.connect();
```

Create and reuse the client across application requests.

Do not create a new `MongoClient` for every API request.

### Benefits

- Reduces connection creation overhead.
- Improves resource utilization.
- Helps handle concurrent requests.

## 5.5 Avoid Expensive Queries

Use `explain("executionStats")` to investigate slow queries.

Check:

- Whether useful indexes are being used.
- How many documents are examined.
- Whether sorting requires an in-memory operation.
- Whether the query returns more data than necessary.

---

# 6. Production Monitoring and Maintenance

A production database should be monitored continuously.

Important metrics:

| Metric | What to Monitor |
|---|---|
| Connections | Active and available connections |
| Query performance | Slow queries and execution time |
| CPU | High CPU usage |
| Memory | Memory consumption |
| Disk | Storage usage and disk space |
| Replication | Replication lag |
| Indexes | Index usage and efficiency |
| Errors | Database errors and failed operations |

Useful MongoDB commands:

```javascript
db.serverStatus();

db.currentOp();

db.getProfilingStatus();

rs.status();
```

### Monitoring Tools

- MongoDB Atlas Monitoring
- Prometheus
- Grafana
- Datadog
- AWS CloudWatch

These tools help track database health, resource consumption, and performance problems.

---

# 7. Real-World Production Architecture

Consider an e-commerce application.

Typical request flow:

1. Customer sends a request to the backend API.
2. Backend validates the request.
3. Backend connects to MongoDB using a reusable connection pool.
4. MongoDB executes queries using appropriate indexes.
5. Schema validation protects document structure.
6. Authentication and authorization protect database access.
7. Monitoring tracks database performance and errors.
8. Backups and replication support availability and recovery.

---

# 8. Practical Exercises

Use the existing `company` database.

## Task 1 – Schema Validation

Create an `employees` collection with these required fields:

- `name`
- `email`
- `age`

Requirements:

- Name must be a string.
- Email must be a string.
- Age must be an integer.
- Age must be greater than or equal to 18.

## Task 2 – Indexing

Create a unique index on the email field.

```javascript
db.employees.createIndex(
  { email: 1 },
  { unique: true }
);
```

## Task 3 – Query Performance

Run:

```javascript
db.employees
  .find({ email: "ajay@example.com" })
  .explain("executionStats");
```

Check whether MongoDB uses `IXSCAN`.

## Task 4 – Projection

Retrieve only employee name and email.

```javascript
db.employees.find(
  {},
  {
    name: 1,
    email: 1
  }
);
```

## Task 5 – Security

Create a user with only `readWrite` access to the `company` database.

## Task 6 – Pagination

Retrieve employees in pages of 10 records.

```javascript
db.employees.find()
  .sort({ _id: 1 })
  .limit(10);
```

---

# 9. MongoDB Production Interview Questions

1. What are MongoDB production best practices?
2. When should you use embedding versus referencing?
3. Why should we avoid unbounded arrays?
4. What is schema validation?
5. Why should we avoid creating too many indexes?
6. What is a compound index?
7. How do you identify a slow query?
8. What is the difference between COLLSCAN and IXSCAN?
9. What is the principle of least privilege?
10. Why should we enable TLS?
11. Why is connection pooling important?
12. What is the difference between offset pagination and range-based pagination?
13. How do you plan MongoDB backups?
14. How do you monitor MongoDB in production?
15. How would you improve the performance of a MongoDB application?

---

# 10. Important Interview Answer

**Question: How do you make MongoDB production-ready?**

Answer:

"To make MongoDB production-ready, I focus on schema design, indexing, security, and performance optimization.

First, I design schemas based on application access patterns and choose embedding or referencing appropriately. I avoid unbounded arrays and use schema validation to maintain data consistency.

Second, I create indexes for frequently queried fields and use explain execution statistics to identify slow queries. I also avoid unnecessary indexes because they affect write performance.

For security, I enable authentication, follow the principle of least privilege, configure TLS, restrict network access, and protect database credentials.

For performance, I use projections, pagination, bulk operations, and connection pooling.

Finally, I monitor database metrics, configure backups, and regularly test recovery procedures."

---

# 11. Lesson 58 – Final Summary

- Schema design: Use embedding and referencing appropriately.
- Avoid unbounded arrays.
- Use appropriate data types and schema validation.
- Index frequently queried fields.
- Avoid unnecessary indexes.
- Analyze queries using `explain("executionStats")`.
- Enable authentication and authorization.
- Follow least privilege.
- Enable TLS and network restrictions.
- Protect database credentials.
- Take regular backups and test restores.
- Use projection and pagination.
- Use bulk operations when appropriate.
- Reuse database connections through connection pooling.
- Monitor database health and performance.

**Key takeaway:** MongoDB production readiness is not only about writing queries. It involves good schema design, efficient indexing, strong security, performance optimization, monitoring, and reliable backup strategies.

---

**Completed:** Lesson 58 – Production Best Practices

**Next suggested lesson:** MongoDB Advanced Performance Tuning and Real-World Optimization.