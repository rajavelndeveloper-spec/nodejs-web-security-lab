# Lesson 21: ObjectId in MongoDB

## 1. Introduction

`ObjectId` is a BSON data type that MongoDB commonly uses as the default unique identifier for documents.

Every document in a collection must have an `_id` field.

If we don't provide `_id`, MongoDB automatically generates an ObjectId.

### Example

```javascript
db.students.insertOne({
    name: "Arun",
    age: 25,
    department: "IT"
})
```

MongoDB automatically creates an `_id`:

```javascript
{
    _id: ObjectId("691edb1234567890abcdef12"),
    name: "Arun",
    age: 25,
    department: "IT"
}
```

Important:
- `_id` is the document's identifier field.
- `ObjectId()` represents the BSON ObjectId value.
- `_id` must be unique within a collection.
- MongoDB automatically creates an index on `_id`.

---

## 2. Structure of ObjectId

An ObjectId is a 12-byte value, normally displayed as a 24-character hexadecimal string.

It contains four bytes for the timestamp, five bytes for the random value, and three bytes for the counter.

| Component | Size | Purpose |
|---|---:|---|
| Timestamp | 4 bytes | Creation time in seconds since Unix epoch |
| Random value | 5 bytes | Random process-specific value |
| Counter | 3 bytes | Incrementing counter within the process |

**Total:**

```text
4 + 5 + 3 = 12 bytes
```

Each byte is represented by two hexadecimal characters:

```text
12 bytes = 24 hexadecimal characters
```

Important:
- The timestamp is stored in big-endian format.
- ObjectId is designed to be highly likely to be unique.
- It is not guaranteed to be globally unique.

---

## 3. Generate ObjectId Manually

You can generate an ObjectId using `ObjectId()` in `mongosh`.

```javascript
ObjectId()
```

Example output:

```javascript
ObjectId("691edb1234567890abcdef12")
```

Generate another one:

```javascript
const id = ObjectId()

id
```

You can also generate an ObjectId using a hexadecimal string:

```javascript
ObjectId("691edb1234567890abcdef12")
```

The string must contain exactly 24 valid hexadecimal characters.

---

## 4. Insert a Document with a Manually Generated ObjectId

Example:

```javascript
const studentId = ObjectId()

db.objectid_students.insertOne({
    _id: studentId,
    name: "Arun",
    age: 25,
    department: "IT"
})
```

Verify:

```javascript
db.objectid_students.find()
```

Here, we generated the ObjectId ourselves and passed it as `_id`.

MongoDB also allows other `_id` types, such as strings and numbers, provided the value is unique within the collection.

Example:

```javascript
db.objectid_students.insertOne({
    _id: "STU001",
    name: "Priya",
    age: 23
})
```

MongoDB does not require every `_id` to be an ObjectId.

---

## 5. Query Documents Using ObjectId

Suppose a document has:

```javascript
{
    _id: ObjectId("691edb1234567890abcdef12"),
    name: "Arun",
    age: 25
}
```

To find this document:

```javascript
db.objectid_students.find({
    _id: ObjectId("691edb1234567890abcdef12")
})
```

### Important: ObjectId vs String

ObjectId and String are different BSON types.

This query will not match the ObjectId value:

```javascript
db.objectid_students.find({
    _id: "691edb1234567890abcdef12"
})
```

Why?

- The first query uses an ObjectId value.
- The second query uses a String value.

MongoDB compares values using their BSON types.

---

## 6. Extract Timestamp from ObjectId

One useful feature of ObjectId is that its first four bytes represent a timestamp.

Extract it using:

```javascript
const id = ObjectId()

id.getTimestamp()
```

Example output:

```javascript
ISODate("2026-11-20T...")
```

You can also use:

```javascript
ObjectId("691edb1234567890abcdef12").getTimestamp()
```

This returns the timestamp portion of the ObjectId as a date.

**Important:** This timestamp represents the ObjectId generation time, not necessarily the exact time the document was inserted into the database.

---

## 7. Compare ObjectIds

MongoDB ObjectIds can be compared.

Example:

```javascript
const id1 = ObjectId()
const id2 = ObjectId()

id1.equals(id2)
```

Output:

```javascript
false
```

Use `.equals()` to compare ObjectId values in JavaScript.

Avoid relying on JavaScript's `===` to compare separately created ObjectId objects because it compares object references rather than their underlying values.

---

## 8. ObjectId vs String ID

| Feature | ObjectId | String ID |
|---|---|---|
| BSON type | ObjectId | String |
| Size | 12 bytes | Variable |
| Format | 24 hexadecimal characters | Any valid string |
| Automatically generated | Yes, when `_id` is omitted | No |
| Timestamp information | Contains a timestamp component | Not inherently |
| Example | `ObjectId("...")` | `"STU001"` |

Both can be used as `_id`.

The choice depends on application requirements.

---

## 9. ObjectId in Node.js

The MongoDB Node.js Driver provides the `ObjectId` class.

Install the MongoDB driver:

```bash
npm install mongodb
```

Import ObjectId:

```javascript
const { ObjectId } = require("mongodb")
```

### Generate an ObjectId

```javascript
const id = new ObjectId()

console.log(id)
```

### Find a document using ObjectId

```javascript
const student = await db.collection("students").findOne({
    _id: new ObjectId("691edb1234567890abcdef12")
})
```

### API Route Parameter Example

Suppose your API endpoint is:

```text
GET /students/691edb1234567890abcdef12
```

Route parameters arrive as strings.

You need to convert the string into an ObjectId before querying.

```javascript
const { ObjectId } = require("mongodb")

const studentId = req.params.id

if (!ObjectId.isValid(studentId)) {
    return res.status(400).json({
        message: "Invalid student ID"
    })
}

const student = await db.collection("students").findOne({
    _id: new ObjectId(studentId)
})
```

This is a common requirement when integrating MongoDB with Express or NestJS.

---

## 10. Real-World Use Cases

ObjectId is commonly used for:

- Identifying users.
- Identifying products.
- Identifying orders.
- Finding individual documents.
- Referencing documents in other collections.
- Extracting approximate document creation time.

Example:

```javascript
db.orders.findOne({
    _id: ObjectId("691edb1234567890abcdef12")
})
```

---

## 11. Practical Exercises

Use a new collection called `objectid_students`.

1. Insert three students without specifying `_id`.
2. Check the automatically generated ObjectIds.
3. Generate an ObjectId manually using `ObjectId()`.
4. Insert a student using the manually generated ObjectId.
5. Find a student using their ObjectId.
6. Try finding the same student using the ObjectId as a string. Observe the difference.
7. Extract the timestamp using `.getTimestamp()`.
8. Generate two ObjectIds and compare them using `.equals()`.

---

## 12. Interview Questions

1. What is ObjectId in MongoDB?
2. How many bytes does an ObjectId contain?
3. Why is ObjectId 24 characters long when displayed?
4. What are the components of ObjectId?
5. Is ObjectId guaranteed to be globally unique?
6. Can we manually generate ObjectId?
7. Can we use a string instead of ObjectId as `_id`?
8. What is the difference between ObjectId and String?
9. How do you extract a timestamp from ObjectId?
10. Why do we convert API route parameters into ObjectId before querying?

---

## 13. Key Takeaways

- ObjectId is a BSON data type.
- MongoDB automatically generates ObjectId when `_id` is omitted.
- ObjectId contains 12 bytes and is displayed as 24 hexadecimal characters.
- Its structure includes timestamp, random value, and counter.
- ObjectId can be generated manually using `ObjectId()`.
- ObjectId and String are different data types.
- `.getTimestamp()` extracts the timestamp component.
- Node.js applications use `new ObjectId()` to convert string IDs into ObjectId values.

**Next Lesson: Lesson 22 – MongoDB Schema Design**