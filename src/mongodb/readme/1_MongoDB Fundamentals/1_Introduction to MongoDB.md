# Lesson 1 – Introduction to MongoDB

## 1. What is MongoDB?

MongoDB is a NoSQL, document-oriented database used to store and manage data.

Unlike relational databases such as PostgreSQL, which store data in tables and rows, MongoDB stores data in collections and documents.

MongoDB stores documents in BSON (Binary JSON) format.

### Example

A MongoDB student document:

```javascript
{
  _id: ObjectId("673a12345678901234567890"),
  name: "Raj",
  age: 24,
  course: "Angular"
}
```

## 2. What is NoSQL?

NoSQL means "Not Only SQL".

It refers to databases that don't primarily follow the traditional relational table-based structure.

### Four major types of NoSQL databases

| Type | Description | Example |
|---|---|---|
| Document | Stores JSON-like documents | MongoDB |
| Key-Value | Stores key-value pairs | Redis |
| Column-Family | Stores data in column families | Apache Cassandra |
| Graph | Stores nodes and relationships | Neo4j |

MongoDB is a Document Database.

## 3. Why do we use MongoDB?

Important advantages:

1. Flexible document structure.
2. Supports nested objects and arrays.
3. Horizontal scalability through sharding.
4. Powerful aggregation framework.
5. Supports replication and high availability.
6. Integrates naturally with JavaScript and Node.js applications.

**Important:** Flexible schema does not mean that schema design is unnecessary. Maintaining consistent document structures is still important.

## 4. Where is MongoDB used?

Common use cases:

- E-commerce applications.
- Content Management Systems (CMS).
- Real-time applications.
- Product catalogues.
- User profile management.
- Event and log management.
- IoT applications.

## 5. MongoDB vs PostgreSQL

| Feature | MongoDB | PostgreSQL |
|---|---|---|
| Database type | NoSQL | Relational |
| Data structure | Documents | Tables |
| Data format | BSON | Rows and columns |
| Schema | Flexible | Defined schema |
| Relationships | Embedding / References | Foreign keys |
| Query language | MongoDB Query API | SQL |
| Transactions | Supported | Supported |
| Scaling | Sharding | Various scaling approaches |

Neither database is universally better. The choice depends on application requirements and data structure.

## 6. Important MongoDB Terminology

| MongoDB Term | Description | PostgreSQL Equivalent |
|---|---|---|
| Database | Container holding collections | Database |
| Collection | Group of related documents | Table |
| Document | Individual data record | Row |
| Field | Key-value pair | Column (conceptually) |

### Document Example

```javascript
{
  _id: ObjectId("673a12345678901234567890"),
  name: "Raj",
  age: 24,
  skills: ["Angular", "Node.js"],
  address: {
    city: "Chennai",
    country: "India"
  }
}
```

In this example:
- `_id`, `name`, `age`, `skills`, and `address` are fields.
- `skills` is an array.
- `address` is an embedded document.

## 7. Key Takeaways

- MongoDB is a NoSQL document-oriented database.
- MongoDB stores data in BSON format.
- Collections contain documents.
- Documents contain fields.
- MongoDB supports nested objects and arrays.
- MongoDB supports transactions, replication and sharding.
- MongoDB is commonly used with Node.js applications.

## 8. Interview Questions

**Q1. What is MongoDB?**

MongoDB is a NoSQL document-oriented database that stores data in BSON documents.

**Q2. What is NoSQL?**

NoSQL means Not Only SQL. It refers to databases that use data models other than the traditional relational model.

**Q3. What is the difference between SQL and NoSQL?**

SQL databases generally use relational tables and predefined schemas. NoSQL databases support different data models, including documents, key-value pairs and graphs.

**Q4. What is a collection in MongoDB?**

A collection is a group of related documents. It is conceptually similar to a table in PostgreSQL.

**Q5. What is a document in MongoDB?**

A document is an individual record containing key-value pairs, stored internally in BSON format.

**Q6. What is BSON?**

BSON stands for Binary JSON. It is the binary-encoded document format used by MongoDB.

**Q7. Does MongoDB support transactions?**

Yes. MongoDB supports multi-document ACID transactions.

**Q8. Is MongoDB schema-less?**

MongoDB has a flexible schema by default, but it supports schema validation to enforce document structures.

---

## Lesson 1 Status

- [x] MongoDB Introduction
- [x] NoSQL Fundamentals
- [x] Types of NoSQL Databases
- [x] MongoDB Advantages and Use Cases
- [x] MongoDB vs PostgreSQL
- [x] Database, Collection, Document and Field
- [x] Knowledge Check



