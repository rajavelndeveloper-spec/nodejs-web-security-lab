# Lesson 9: Insert Documents in MongoDB

## 1. Document Insertion in MongoDB

MongoDB stores data as documents inside collections.

Example document:

```json
{
  "_id": "generated ObjectId",
  "name": "Arun",
  "age": 22,
  "department": "Computer Science",
  "skills": ["Python", "MongoDB", "Node.js"]
}
```

- Collection: `students`
- Document: Individual record
- Field: Key inside the document
- BSON: MongoDB's internal document storage format

---

## 2. `insertOne()` – Insert a Single Document

`insertOne()` inserts one document into a collection.

### Syntax

```javascript
db.collectionName.insertOne(document)
```

### Example

```javascript
db.students.insertOne({
    name: "Arun",
    age: 22,
    department: "Computer Science",
    email: "arun@example.com",
    isActive: true
})
```

### Expected Output

```javascript
{
  acknowledged: true,
  insertedId: ObjectId('...')
}
```

### What happens internally?

1. MongoDB receives the document.
2. MongoDB checks whether `_id` is present.
3. If `_id` is missing, MongoDB generates an ObjectId.
4. The document is inserted into the collection.
5. MongoDB returns the inserted ID.

---

## 3. Understanding `_id`

Every MongoDB document must contain an `_id` field that is unique within the collection.

MongoDB automatically generates `_id` if it is not provided.

### Example

```javascript
db.students.insertOne({
    name: "Arun",
    age: 22
})
```

MongoDB automatically generates:

```javascript
{
    _id: ObjectId("..."),
    name: "Arun",
    age: 22
}
```

### Manually Providing `_id`

`_id` can also be manually provided.

#### Number

```javascript
db.students.insertOne({
    _id: 101,
    name: "Priya",
    age: 23
})
```

#### String

```javascript
db.students.insertOne({
    _id: "STU-001",
    name: "Karthik",
    age: 24
})
```

### Important

- `_id` must be unique within the collection.
- Duplicate `_id` values result in a duplicate key error.
- MongoDB generates ObjectId automatically when `_id` is omitted.

---

## 4. `insertMany()` – Insert Multiple Documents

`insertMany()` inserts multiple documents in a single operation.

### Syntax

```javascript
db.collectionName.insertMany([
    document1,
    document2,
    document3
])
```

### Example

```javascript
db.students.insertMany([
    {
        name: "Vijay",
        age: 21,
        department: "IT",
        isActive: true
    },
    {
        name: "Divya",
        age: 22,
        department: "Computer Science",
        isActive: true
    },
    {
        name: "Ajith",
        age: 23,
        department: "ECE",
        isActive: false
    }
])
```

### Expected Output

```javascript
{
  acknowledged: true,
  insertedIds: {
    '0': ObjectId('...'),
    '1': ObjectId('...'),
    '2': ObjectId('...')
  }
}
```

MongoDB automatically generates `_id` for documents that don't have one.

---

## 5. `insertOne()` vs `insertMany()`

| Feature | `insertOne()` | `insertMany()` |
|---|---|---|
| Documents inserted | One | Multiple |
| Input | Single document | Array of documents |
| `_id` generation | Automatic if missing | Automatic for each document if missing |
| Use case | Individual record insertion | Bulk insertion |

---

## 6. Ordered and Unordered Insertion

### Ordered Insertion

By default, `insertMany()` performs ordered insertion.

```javascript
db.students.insertMany([
    { _id: 201, name: "Student A" },
    { _id: 202, name: "Student B" },
    { _id: 201, name: "Student C" },
    { _id: 203, name: "Student D" }
])
```

The third document contains a duplicate `_id`.

With ordered insertion:

- MongoDB attempts to insert documents in order.
- If an insertion fails, subsequent documents are not attempted.
- Previously successful inserts remain inserted.

### Unordered Insertion

```javascript
db.students.insertMany(
    [
        { _id: 301, name: "Student A" },
        { _id: 302, name: "Student B" },
        { _id: 301, name: "Student C" },
        { _id: 303, name: "Student D" }
    ],
    { ordered: false }
)
```

With `ordered: false`:

- MongoDB attempts all documents.
- Failed documents do not prevent the remaining insertion attempts.
- Successfully inserted documents remain inserted.
- MongoDB reports insertion errors.

### Comparison

| Feature | Ordered | Unordered |
|---|---|---|
| Default | Yes | No |
| Processes in order | Yes | Not guaranteed |
| Stops attempting after an error | Yes | No |
| Attempts remaining documents after error | No | Yes |
| Use case | Order-dependent insertion | Bulk insertion of independent records |

---

## 7. Nested Documents

MongoDB supports embedded documents.

```javascript
db.students.insertOne({
    name: "Sathish",
    age: 22,
    department: "IT",
    address: {
        city: "Chennai",
        state: "Tamil Nadu",
        country: "India"
    }
})
```

The `address` field contains a nested document.

MongoDB supports nested objects within documents.

---

## 8. Arrays in Documents

MongoDB supports arrays inside documents.

```javascript
db.students.insertOne({
    name: "Ram",
    age: 23,
    skills: ["Node.js", "Angular", "MongoDB"],
    marks: [85, 90, 78]
})
```

- `skills` is an array of strings.
- `marks` is an array of numbers.

Arrays can contain strings, numbers, objects, and other supported BSON values.

---

## 9. Insert Documents Using JavaScript Variables

`mongosh` supports JavaScript variables.

### Single Document

```javascript
const student = {
    name: "Manoj",
    age: 24,
    department: "IT"
}

db.students.insertOne(student)
```

### Multiple Documents

```javascript
const students = [
    {
        name: "Student 1",
        age: 21
    },
    {
        name: "Student 2",
        age: 22
    }
]

db.students.insertMany(students)
```

This is JavaScript syntax supported by MongoDB Shell.

---

## 10. Verify Inserted Documents

### Read All Documents

```javascript
db.students.find()
```

### Read All Documents in a Readable Format

```javascript
db.students.find().pretty()
```

### Read a Single Document

```javascript
db.students.findOne()
```

### Count Documents

```javascript
db.students.countDocuments()
```

---

## 11. MongoDB Compass Insertion

Steps:

1. Open MongoDB Compass.
2. Connect to the local MongoDB server.
3. Open `student_management`.
4. Open the `students` collection.
5. Click **Add Data**.
6. Select **Insert Document**.
7. Enter the document in JSON format.
8. Click **Insert**.

Example:

```json
{
  "name": "Bala",
  "age": 22,
  "department": "IT",
  "skills": ["Python", "MongoDB"]
}
```

Compass provides a graphical interface for inserting and managing documents.

---

## 12. Practical Exercise: Student Management System

Database: `student_management`

Collection: `students`

### Task 1: Insert a Single Student

Insert a student with:

- Name: Ravi
- Age: 21
- Department: IT
- Email: ravi@example.com
- `isActive`: true

Use `insertOne()`.

### Task 2: Insert Multiple Students

Insert three different students using `insertMany()`.

Fields:

- `name`
- `age`
- `department`
- `isActive`

### Task 3: Manually Provide `_id`

Insert a student using:

```javascript
_id: "STU-1001"
```

### Task 4: Insert a Nested Document

Create a student with an `address` object containing:

- `city`
- `state`
- `country`

### Task 5: Insert an Array

Create a student with:

```javascript
skills: ["Python", "MongoDB", "FastAPI"]
```

### Task 6: Verify

```javascript
db.students.find()
```

```javascript
db.students.countDocuments()
```

Verify the inserted data using MongoDB Compass.

---

## 13. Interview Questions

### Q1. What is `insertOne()`?

`insertOne()` inserts one document into a MongoDB collection.

```javascript
db.students.insertOne({
    name: "Arun",
    age: 22
})
```

### Q2. What is `insertMany()`?

`insertMany()` inserts multiple documents using an array.

```javascript
db.students.insertMany([
    { name: "Arun", age: 22 },
    { name: "Priya", age: 23 }
])
```

### Q3. What happens if `_id` is not provided?

MongoDB automatically generates an ObjectId.

### Q4. Can `_id` be a string or number?

Yes. `_id` can use different BSON types, but it must be unique within the collection.

### Q5. What happens when duplicate `_id` values are inserted?

MongoDB throws a duplicate key error because `_id` has a unique index.

### Q6. What is the difference between ordered and unordered insertion?

- Ordered insertion is the default. MongoDB stops attempting subsequent inserts after an insertion error.
- Unordered insertion attempts the remaining documents even when some documents fail.

### Q7. Can MongoDB store arrays and nested objects