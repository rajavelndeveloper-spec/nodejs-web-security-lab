# Lesson 2 – SQL vs NoSQL

## 1. What is an SQL Database?

SQL stands for Structured Query Language.

SQL databases store data in tables consisting of rows and columns.

Examples:
- PostgreSQL
- MySQL
- Microsoft SQL Server
- Oracle Database

### Example: Students Table

| id | name | age | course_id |
|---|---|---|---|
| 1 | Raj | 24 | 101 |
| 2 | Arun | 25 | 102 |

SQL query:

```sql
SELECT * FROM students;
```

### Important Characteristics

- Structured data.
- Usually predefined schemas.
- Relationships using foreign keys.
- JOIN operations.
- ACID transactions.

## 2. What is a NoSQL Database?

NoSQL means Not Only SQL.

NoSQL databases use different data models instead of relying primarily on relational tables.

Examples:
- MongoDB – Document Database
- Redis – Key-Value Database
- Apache Cassandra – Column-Family Database
- Neo4j – Graph Database

### MongoDB Example

```javascript
{
  _id: 1,
  name: "Raj",
  age: 24,
  course: {
    name: "Angular",
    duration: "3 months"
  }
}
```

### Important Characteristics

- Supports different data models.
- MongoDB stores documents in BSON format.
- Flexible schema.
- Supports nested objects and arrays.
- Supports different scaling approaches.
- MongoDB supports ACID transactions.

## 3. SQL vs NoSQL – Comparison

| Feature | SQL | NoSQL |
|---|---|---|
| Structure | Tables | Different data models |
| Schema | Usually predefined | Often flexible |
| Relationships | Foreign keys | Embedding / References in MongoDB |
| Query | SQL | Database-specific APIs |
| Scaling | Vertical and horizontal approaches | Often designed for horizontal scaling |
| Transactions | ACID | Depends on database; MongoDB supports ACID |
| Data structure | Rows and columns | Documents, key-value, graphs, etc. |
| Joins | Commonly used | Depends on database |

**Important:** NoSQL does not mean transactions or consistency are unavailable.

## 4. Real-World Example: E-commerce Application

Consider an application containing two entities:

- Users
- Orders

One user can have multiple orders.

### Approach A: PostgreSQL

We create two separate tables.

#### Users Table

| id | name | email |
|---|---|---|
| 1 | Raj | raj@gmail.com |
| 2 | Arun | arun@gmail.com |

#### Orders Table

| id | user_id | product | amount |
|---|---|---|---|
| 101 | 1 | Laptop | 50000 |
| 102 | 1 | Mouse | 1000 |
| 103 | 2 | Keyboard | 2000 |

Here, `user_id` is a foreign key referencing the users table.

To retrieve users and their orders:

```sql
SELECT
    users.name,
    orders.product,
    orders.amount
FROM users
JOIN orders
ON users.id = orders.user_id;
```

This is called a relational approach.

### Approach B: MongoDB

We can embed orders inside a user document.

```javascript
{
  _id: 1,
  name: "Raj",
  email: "raj@gmail.com",
  orders: [
    {
      product: "Laptop",
      amount: 50000
    },
    {
      product: "Mouse",
      amount: 1000
    }
  ]
}
```

Now user information and orders are stored together.

This approach is called **Embedding**.

**Important:** MongoDB also supports referencing documents. We should choose embedding or referencing based on data access patterns and relationship requirements.

## 5. When Should We Choose SQL?

Choose SQL databases such as PostgreSQL when:

1. Data has complex relationships.
2. Strong relational constraints are required.
3. Complex joins and reporting are needed.
4. Financial transactions are involved.
5. Data structure is relatively predictable.

### Examples

- Banking systems.
- Payroll systems.
- Inventory management.
- Enterprise ERP applications.

## 6. When Should We Choose NoSQL (MongoDB)?

Choose MongoDB when:

1. Data naturally fits a document structure.
2. Application uses nested objects and arrays.
3. Flexible document structures are useful.
4. Horizontal scaling through sharding is required.
5. Access patterns benefit from storing related data together.

### Examples

- Product catalogues.
- Content Management Systems.
- User profile management.
- Event and log management.

**Note:** These are guidelines, not strict restrictions. Both databases can support many types of applications.

## 7. Can PostgreSQL Scale?

Yes. PostgreSQL supports multiple scaling approaches.

### Vertical Scaling

Increasing the resources of an existing database server.

Example:
- 8 GB RAM → 32 GB RAM.
- 4 CPU cores → 16 CPU cores.

### Horizontal Scaling

Distributing database workloads across multiple servers.

PostgreSQL supports:

- Streaming replication.
- Read replicas.
- Logical replication.
- Partitioning.
- Sharding through extensions or external architectures.

MongoDB also supports horizontal scaling through sharding.

**Key Takeaway:** PostgreSQL is not limited to vertical scaling.

## 8. CAP Theorem

CAP theorem describes trade-offs in distributed systems.

CAP stands for:

### 1. Consistency (C)

Reads return the latest committed value according to the system's consistency guarantees.

### 2. Availability (A)

Every request to a non-failing node receives a response.

### 3. Partition Tolerance (P)

The system continues operating despite network communication failures between nodes.

### Important Concept

When a network partition occurs, a distributed system must trade off consistency and availability for the affected operations.

MongoDB provides configurable read and write concerns that influence consistency and availability behavior.

## 9. Important Interview Questions

**Q1. What is the main difference between SQL and NoSQL?**

SQL databases primarily store data in relational tables, whereas NoSQL databases support different data models such as documents, key-value pairs and graphs.

**Q2. Is MongoDB completely schema-less?**

No. MongoDB has a flexible schema by default, but schema validation can enforce document structures.

**Q3. Can MongoDB support relationships?**

Yes. MongoDB supports embedding and referencing between documents.

**Q4. Does MongoDB support ACID transactions?**

Yes. MongoDB supports ACID transactions, including multi-document transactions.

**Q5. Can PostgreSQL handle large-scale applications?**

Yes. PostgreSQL supports replication, partitioning, read replicas and horizontal scaling architectures.

**Q6. Which database is better for an e-commerce application?**

Both can work. The decision depends on relationships, transactions, query patterns, data structure and scalability requirements.

## 10. Practical Exercise – Employee Management System

Consider developing an Employee Management System containing:

- Employees
- Departments
- Salaries
- Attendance

Answer the following questions:

1. Which database would you choose: PostgreSQL or MongoDB?
2. Why would you choose it?
3. How would you represent the relationship between employees and departments?
4. Would you store attendance inside the employee document or separately? Why?

## 11. Key Takeaways

- SQL databases primarily use relational tables.
- NoSQL databases support different data models.
- MongoDB is a document-oriented database.
- MongoDB supports embedding and referencing.
- MongoDB supports ACID transactions.
- PostgreSQL supports horizontal scaling approaches.
- CAP theorem explains consistency and availability trade-offs during network partitions.
- Database selection depends on application requirements.

---

## Lesson 2 – Completion Checklist

- [x] SQL Database Fundamentals
- [x] NoSQL Database Fundamentals
- [x] SQL vs NoSQL Comparison
- [x] Relational Data vs Embedded Documents
- [x] When to Use SQL
- [x] When to Use MongoDB
- [x] PostgreSQL Scaling
- [x] CAP Theorem
- [x] Interview Questions
- [x] Practical Exercise


In MongoDB, **Partition Tolerance (P)** in the CAP theorem happens when MongoDB servers in a Replica Set cannot communicate with each other because of a network failure.

This is typically demonstrated in a **MongoDB Replica Set**, not when you're running a single MongoDB server locally.

## **1. Where does Partition Tolerance happen?**

Imagine you have 3 MongoDB servers in a Replica Set:

**Node 1**

Primary

Accepts writes

**Node 2**

Secondary

Replicates data

**Node 3**

Secondary

Replicates data

Normal condition: All 3 nodes communicate.

Normally:

- Node 1 is the Primary.
- Node 2 and Node 3 are Secondaries.
- The Primary replicates data to the Secondaries.
- All nodes communicate through the network.

## **2. What happens when a network partition occurs?**

Suppose a network failure separates Node 1 from Nodes 2 and 3.

**Network Group A**

**Node 1**

Previously Primary

Network Partition

Nodes cannot communicate across this separation

**Network Group B**

**Node 2**

Secondary

**Node 3**

Secondary

Imagine this network failure occurs:

- Node 1 cannot communicate with Node 2 or Node 3.
- Node 2 and Node 3 can still communicate with each other.

**This network separation is called a partition.**

The database cluster now has a communication failure between parts of the cluster.

## **3. What does MongoDB do during this partition?**

Because MongoDB Replica Sets use elections and majority voting:

| Node   | Situation                       | Result                   |
| ------ | ------------------------------- | ------------------------ |
| Node 1 | Isolated from the other 2 nodes | Cannot maintain majority |
| Node 2 | Can communicate with Node 3     | Participates in election |
| Node 3 | Can communicate with Node 2     | Participates in election |

**Node 2 + Node 3 = Majority (2/3)**

They can elect a new Primary, assuming election requirements are met.

Node 1, which was previously the Primary, will lose its Primary status when it can no longer maintain the required majority.

- Node 2 or Node 3 can become the new Primary.
- Node 1 cannot continue accepting majority-confirmed writes as Primary while isolated.
- The majority side can continue operating, depending on the operation and configuration.

## **4. How does this demonstrate CAP?**

| CAP property            | MongoDB Replica Set example                                     |
| ----------------------- | --------------------------------------------------------------- |
| C – Consistency         | Majority-based operations help maintain consistency guarantees. |
| A – Availability        | The majority partition can continue accepting operations.       |
| P – Partition Tolerance | The Replica Set handles communication failure between nodes.    |

**During a network partition, MongoDB prioritizes consistency for majority-committed writes rather than allowing both sides to accept conflicting writes independently.**

This is why MongoDB is commonly described as CP in the CAP context of a partition, particularly for majority-committed writes.

### **5. Where can you actually experience this?**

You can practice this using:

- MongoDB Replica Set — 3 MongoDB instances.
- Docker — run the 3 instances in containers.
- Network isolation — disconnect one node or isolate a group of nodes to simulate a partition.

Your current single MongoDB instance on `localhost:27017` cannot demonstrate a Replica Set network partition in a meaningful way.

If you'd like, we can build a **3-node MongoDB Replica Set using Docker and practically simulate a network partition**.

Partition Tolerance: 
https://www.youtube.com/watch?v=4IybLLTiIt4 