# Lesson 3 – MongoDB Architecture

## 1. MongoDB Architecture Overview

MongoDB organizes data using the following hierarchy:

```text
MongoDB Server
    |
    └── Database: company
            |
            ├── Collection: employees
            |       ├── Document 1
            |       ├── Document 2
            |       └── Document 3
            |
            └── Collection: departments
                    ├── Document 1
                    └── Document 2
```

The three important concepts are:

1. Database
2. Collection
3. Document

## 2. What is a Database?

A database is a container that holds collections.

Example:

```javascript
use company
```

This switches the current database context to `company`.

**Important:** MongoDB generally creates the database physically when data is first stored in it, not merely when executing `use`.

## 3. What is a Collection?

A collection is a group of related documents.

It is conceptually similar to a table in PostgreSQL.

Example:

Database: `company`

Collection: `employees`

A collection can contain multiple employee documents.

### Create Collection

```javascript
db.createCollection("employees")
```

### Show Collections

```javascript
show collections
```

### Get Collection Names

```javascript
db.getCollectionNames()
```

## 4. What is a Document?

A document is an individual record inside a collection.

MongoDB stores documents internally using BSON (Binary JSON).

### Example

```javascript
{
  _id: ObjectId("673a12345678901234567890"),
  name: "Raj",
  age: 24,
  designation: "Frontend Developer",
  skills: ["Angular", "Node.js", "MongoDB"],
  address: {
    city: "Chennai",
    country: "India"
  }
}
```

### Understanding Document Fields

| Field | Value | Type |
|---|---|---|
| `_id` | ObjectId | ObjectId |
| `name` | Raj | String |
| `age` | 24 | Number |
| `designation` | Frontend Developer | String |
| `skills` | Angular, Node.js, MongoDB | Array |
| `address` | Nested object | Embedded document |

Important points:

- Documents contain key-value pairs.
- Documents can contain arrays.
- Documents can contain nested objects.
- Documents are stored in BSON format.

## 5. SQL vs MongoDB Architecture

| PostgreSQL | MongoDB |
|---|---|
| Database | Database |
| Table | Collection |
| Row | Document |
| Column | Field |
| Primary key | `_id` |
| JSON / JSONB | BSON document |

### PostgreSQL Example

Database: `company`

Table: `employees`

| id | name | age |
|---|---|---|
| 1 | Raj | 24 |
| 2 | Arun | 25 |

### MongoDB Example

Database: `company`

Collection: `employees`

```javascript
{ _id: 1, name: "Raj", age: 24 }

{ _id: 2, name: "Arun", age: 25 }
```

**Note:** These are conceptual equivalents, not exact technical equivalents.

## 6. Understanding `_id` in MongoDB

Every MongoDB document must have an `_id` field.

Example:

```javascript
{
  _id: ObjectId("673a12345678901234567890"),
  name: "Raj",
  age: 24
}
```

### Why do we need `_id`?

It uniquely identifies a document within its collection.

Important points:

- `_id` is the primary identifier of a document.
- MongoDB automatically generates an ObjectId if `_id` is not provided.
- `_id` must be unique within its collection.
- You can provide your own unique `_id` value.

ObjectId will be covered in detail in a later lesson.

## 7. Practical Exercise – E-commerce Database

Create the following database structure.

### Database

`ecommerce`

### Collections

- users
- products
- orders
- categories

### User Document

```javascript
{
  _id: ObjectId(),
  name: "Raj",
  email: "raj@gmail.com",
  age: 24,
  address: {
    city: "Chennai",
    country: "India"
  }
}
```

### Product Document

```javascript
{
  _id: ObjectId(),
  name: "Gaming Laptop",
  price: 75000,
  category: "Electronics",
  stock: 10
}
```

### Exercise Questions

1. Identify the database name.
2. Identify the collection names.
3. Identify the individual documents.
4. Identify the fields in the user document.
5. Identify the embedded document.
6. Identify the array fields if present.

## 8. Important Interview Questions

**Q1. What is a collection in MongoDB?**

A collection is a group of related documents. It is conceptually similar to a table in a relational database.

**Q2. What is a document?**

A document is an individual record containing key-value pairs stored in BSON format.

**Q3. Can a MongoDB document contain another document?**

Yes. MongoDB supports embedded documents and nested objects.

**Q4. Is `_id` mandatory in MongoDB?**

Yes. Every document must have an `_id`. MongoDB automatically generates one if you don't provide it.

**Q5. What happens when we execute `use company`?**

It switches the current database context to `company`. The database is generally created when data is first stored in it.

**Q6. Can a collection contain documents with different fields?**

Yes. MongoDB supports flexible document structures, although schema validation can enforce consistency.

## 9. Key Takeaways

- MongoDB organizes data into databases, collections and documents.
- A database contains collections.
- A collection contains documents.
- A document contains fields.
- MongoDB documents support nested objects and arrays.
- MongoDB stores documents in BSON format.
- Every document has a unique `_id` within its collection.
- MongoDB has a flexible schema by default.

---

## Lesson 3 – Completion Checklist

- [x] MongoDB Server Architecture
- [x] Database
- [x] Collection
- [x] Document
- [x] Fields and BSON Documents
- [x] MongoDB `_id`
- [x] SQL vs MongoDB Architecture
- [x] Practical Database Design
- [x] Interview Questions
