# Lesson 4 – BSON (JSON vs BSON)

## 1. What is JSON?

JSON stands for JavaScript Object Notation.

It is a lightweight, text-based data format used to exchange data between applications.

JSON is commonly used in REST APIs to transfer data between frontend and backend applications.

### Example

```json
{
  "name": "Raj",
  "age": 24,
  "isDeveloper": true,
  "skills": ["Angular", "Node.js"]
}
```

### JSON Data Types

- String
- Number
- Boolean
- Array
- Object
- Null

**Important:** JSON does not have native Date, ObjectId or Decimal128 types.

## 2. What is BSON?

BSON stands for Binary JSON.

It is a binary-encoded format used by MongoDB to store documents.

### JSON vs BSON

- JSON is a text-based data format.
- BSON is a binary-encoded data format.
- Both represent structured data.
- BSON supports additional data types such as ObjectId, Date and Decimal128.

## 3. Why Does MongoDB Use BSON Instead of JSON?

Consider an Employee Management System.

We need to store:

- Employee name
- Age
- Joining date
- Salary
- Employee ID

### JSON Example

```json
{
  "name": "Raj",
  "age": 24,
  "salary": 45000,
  "joiningDate": "2026-01-15"
}
```

Here, `joiningDate` is represented as a string because JSON does not have a native Date type.

Similarly, JSON does not have native types for:

- ObjectId
- Date
- Binary data
- Decimal128

### BSON Example

```javascript
{
  name: "Raj",
  age: 24,
  salary: Decimal128("45000.50"),
  joiningDate: ISODate("2026-01-15T00:00:00Z"),
  employeeId: ObjectId("673a12345678901234567890")
}
```

BSON supports these additional data types.

## 4. JSON vs BSON – Detailed Comparison

| Feature | JSON | BSON |
|---|---|---|
| Full form | JavaScript Object Notation | Binary JSON |
| Format | Text | Binary |
| Human-readable | Yes | Not directly |
| Data types | Basic types | Additional BSON types |
| Date | No native Date type | Native Date type |
| ObjectId | No native type | ObjectId |
| Binary data | No native binary type | Binary |
| Decimal128 | No native type | Supported |
| Main purpose | Data exchange | MongoDB document representation |

## 5. Important BSON Data Types

| BSON Type | Example | Usage |
|---|---|---|
| String | `"Raj"` | Text |
| Int32 | `NumberInt(24)` | 32-bit integer |
| Int64 | `NumberLong("9000000000")` | 64-bit integer |
| Double | `24.5` | Floating-point number |
| Boolean | `true` | True / False |
| ObjectId | `ObjectId()` | Unique document identifier |
| Date | `ISODate()` | Date and time |
| Array | `["JS", "Node"]` | Multiple values |
| Object | `{city: "Chennai"}` | Nested document |
| Decimal128 | `Decimal128("99.99")` | Precise decimal values |
| Binary | Binary data | Files and binary content |
| Null | `null` | Empty value |

## 6. Real-World Example – E-commerce Application

Consider an e-commerce application that needs to store orders.

### Order Document

```javascript
{
  _id: ObjectId(),
  customerName: "Raj",
  totalAmount: Decimal128("59999.99"),
  orderDate: ISODate("2026-11-17T10:00:00Z"),
  isPaid: true,
  products: [
    {
      name: "Laptop",
      quantity: 1
    },
    {
      name: "Mouse",
      quantity: 2
    }
  ]
}
```

### Understanding the Fields

- `_id` → ObjectId identifies the order.
- `customerName` → String.
- `totalAmount` → Decimal128.
- `orderDate` → Date.
- `isPaid` → Boolean.
- `products` → Array.
- Each product → Embedded document.

## 7. Does MongoDB Store JSON or BSON?

MongoDB stores documents internally in BSON format, not plain JSON.

However, when interacting with MongoDB through applications, developers commonly work with JavaScript objects or JSON-compatible data.

### Node.js Example

```javascript
const employee = {
  name: "Raj",
  age: 24
};

await db.collection("employees").insertOne(employee);
```

Here:

1. We create a JavaScript object.
2. We pass it to the MongoDB Node.js driver.
3. The driver converts the object into BSON during communication.
4. MongoDB stores the document in BSON format.

The developer does not need to manually convert every object into BSON.

## 8. Why is BSON Useful?

Important benefits:

1. Supports additional data types such as ObjectId and Date.
2. Provides a binary representation suitable for database storage and processing.
3. Stores type information explicitly.
4. Supports nested documents and arrays.
5. Supports efficient traversal of encoded document elements.

**Important:** BSON is not always smaller or faster than JSON. Its primary benefit is its richer type system and binary document representation.

## 9. Important Interview Questions

**Q1. What is BSON?**

BSON stands for Binary JSON. It is a binary-encoded document format used by MongoDB.

**Q2. What is the difference between JSON and BSON?**

JSON is text-based, whereas BSON is binary-encoded and supports additional data types such as ObjectId, Date and Decimal128.

**Q3. Why does MongoDB use BSON?**

BSON provides a binary representation and supports additional types useful for database storage and processing.

**Q4. Does JSON support Date natively?**

No. JSON does not have a native Date type. Dates are commonly represented as strings or numbers.

**Q5. Does BSON support ObjectId?**

Yes. ObjectId is a native BSON type.

**Q6. Does MongoDB store plain JSON?**

No. MongoDB stores documents internally in BSON format.

**Q7. Does the Node.js developer need to manually convert objects into BSON?**

No. The MongoDB Node.js driver handles BSON serialization and deserialization.

## 10. Practical Exercise

Consider this employee document:

```javascript
{
  name: "Arun",
  age: 25,
  salary: 55000.75,
  joiningDate: "2025-05-10",
  isActive: true,
  skills: ["Python", "FastAPI"],
  address: {
    city: "Chennai",
    country: "India"
  }
}
```

### Exercise Questions

1. Which fields are strings?
2. Which field is a boolean?
3. Which field is an array?
4. Which field is an embedded document?
5. Why might we convert `joiningDate` into a BSON Date?
6. Why might we use Decimal128 for salary?

## 11. Key Takeaways

- JSON stands for JavaScript Object Notation.
- BSON stands for Binary JSON.
- JSON is text-based.
- BSON is binary-encoded.
- MongoDB stores documents internally in BSON format.
- BSON supports additional types such as ObjectId, Date and Decimal128.
- MongoDB Node.js driver handles BSON serialization and deserialization.
- BSON is designed for MongoDB's document storage and processing requirements.

---

## Lesson 4 – Completion Checklist

- [x] What is JSON?
- [x] What is BSON?
- [x] JSON vs BSON
- [x] Why MongoDB uses BSON
- [x] Important BSON Data Types
- [x] Real-world BSON Example
- [x] How Node.js Converts Objects into BSON
- [x] Interview Questions
- [x] Practical Exercise
