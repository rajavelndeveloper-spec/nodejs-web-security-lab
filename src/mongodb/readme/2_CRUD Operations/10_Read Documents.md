# Lesson 10: Read Documents in MongoDB

## 1. Reading Documents in MongoDB

Reading data means retrieving stored documents from a MongoDB collection.

In PostgreSQL:

```sql
SELECT * FROM students;
```

In MongoDB:

```javascript
db.students.find()
```

MongoDB retrieves documents from collections using query methods.

---

## 2. `find()` – Retrieve All Documents

`find()` retrieves documents from a collection.

### Syntax

```javascript
db.collectionName.find()
```

### Example

```javascript
db.students.find()
```

This retrieves all documents from the `students` collection.

### `find().pretty()`

```javascript
db.students.find().pretty()
```

`pretty()` formats the output for readability. Modern `mongosh` already formats results, so `.pretty()` may not visibly change the output.

---

## 3. `find()` with a Filter

We can retrieve documents matching specific conditions.

### Syntax

```javascript
db.collectionName.find({ field: value })
```

### Find IT students

```javascript
db.students.find({
    department: "IT"
})
```

### Find students aged 22

```javascript
db.students.find({
    age: 22
})
```

### Find active students

```javascript
db.students.find({
    isActive: true
})
```

### Find students with 92 marks

```javascript
db.students.find({
    marks: 92
})
```

---

## 4. `findOne()` – Retrieve a Single Document

`findOne()` retrieves a single matching document.

### Syntax

```javascript
db.collectionName.findOne(filter)
```

### Example

```javascript
db.students.findOne({
    department: "IT"
})
```

### Find a student by name

```javascript
db.students.findOne({
    name: "Priya"
})
```

### Find an active student

```javascript
db.students.findOne({
    isActive: true
})
```

`findOne()` returns one matching document or `null` if no document matches.

---

## 5. `find()` vs `findOne()`

| Feature | `find()` | `findOne()` |
|---|---|---|
| Returns | Cursor to matching documents | Single document or `null` |
| Multiple matching documents | Can retrieve multiple | Returns only one |
| No filter | Retrieves all documents | Returns one document |
| Use case | Lists and searches | Individual record lookup |

---

## 6. Querying Using Multiple Fields

MongoDB implicitly applies AND when multiple conditions are specified in the same filter object.

### Example

Find IT students who are active:

```javascript
db.students.find({
    department: "IT",
    isActive: true
})
```

Both conditions must match.

### Example

Find students aged 23 who scored 92 marks:

```javascript
db.students.find({
    age: 23,
    marks: 92
})
```

### PostgreSQL Comparison

```sql
SELECT * FROM students
WHERE department = 'IT'
AND isActive = true;
```

---

## 7. Querying Nested Fields

MongoDB supports querying nested documents using dot notation.

### Example Document

```javascript
{
    name: "Sathish",
    age: 22,
    address: {
        city: "Chennai",
        state: "Tamil Nadu"
    }
}
```

### Query

```javascript
db.students.find({
    "address.city": "Chennai"
})
```

Dot notation allows querying fields inside embedded documents.

---

## 8. Querying Array Fields

MongoDB supports querying array fields.

### Example Document

```javascript
{
    name: "Arun",
    skills: ["Python", "MongoDB", "Node.js"]
}
```

### Query

Find students whose skills contain MongoDB:

```javascript
db.students.find({
    skills: "MongoDB"
})
```

MongoDB matches documents where the array contains the specified value.

---

## 9. MongoDB Compass – Read Operations

MongoDB Compass provides a Filter box for querying documents.

Steps:

1. Open MongoDB Compass.
2. Connect to your MongoDB server.
3. Open `student_management`.
4. Open the `students` collection.
5. Go to the Documents tab.
6. Enter the query inside the Filter box.
7. Click Find.

### Example: Find IT Students

```json
{ "department": "IT" }
```

### Example: Find Active Students

```json
{ "isActive": true }
```

### Example: Find Students Aged 22

```json
{ "age": 22 }
```

### Example: Find IT Students Who Are Active

```json
{ "department": "IT", "isActive": true }
```

---

## 10. Common Mistakes

| Mistake | Correct Approach |
|---|---|
| `db.students.find("IT")` | `db.students.find({ department: "IT" })` |
| `db.students.find(department = "IT")` | `db.students.find({ department: "IT" })` |
| `db.students.find({ Department: "IT" })` | Use the actual field name and case |
| `db.students.find({ address.city: "Chennai" })` | `db.students.find({ "address.city": "Chennai" })` |
| Expecting `find()` to return one object | Use `findOne()` when one document is needed |

MongoDB field names are case-sensitive.

---

## 11. Practical Exercise: Student Management System

Database: `student_management`

Collection: `students`

### Task 1: Retrieve All Students

```javascript
db.students.find()
```

### Task 2: Retrieve IT Students

```javascript
db.students.find({
    department: "IT"
})
```

### Task 3: Retrieve a Student Named Arun

```javascript
db.students.findOne({
    name: "Arun"
})
```

### Task 4: Retrieve Active Students

```javascript
db.students.find({
    isActive: true
})
```

### Task 5: Retrieve Students Aged 24

```javascript
db.students.find({
    age: 24
})
```

### Task 6: Retrieve IT Students With 88 Marks

```javascript
db.students.find({
    department: "IT",
    marks: 88
})
```

### Task 7: Retrieve Students From Chennai

```javascript
db.students.find({
    "address.city": "Chennai"
})
```

### Task 8: Retrieve Students With Python in Their Skills

```javascript
db.students.find({
    skills: "Python"
})
```

### Task 9: Verify Using Compass

Perform at least three of the above queries using the Compass Filter box.

---

## 12. Interview Questions

### Q1. What is the difference between `find()` and `findOne()`?

- `find()` returns a cursor that can be used to retrieve multiple matching documents.
- `findOne()` returns a single matching document or `null`.

### Q2. How do you retrieve all documents?

```javascript
db.students.find()
```

### Q3. How do you retrieve documents matching a condition?

```javascript
db.students.find({
    age: 22
})
```

### Q4. How do you retrieve documents using multiple conditions?

```javascript
db.students.find({
    department: "IT",
    isActive: true
})
```

MongoDB implicitly applies AND to these conditions.

### Q5. How do you query nested fields?

Using dot notation:

```javascript
db.students.find({
    "address.city": "Chennai"
})
```

### Q6. Can we query array fields?

Yes.

```javascript
db.students.find({
    skills: "Python"
})
```

### Q7. What does `find()` return?

`find()` returns a cursor to matching documents.

### Q8. What happens if `findOne()` doesn't find a matching document?

It returns `null`.

---

## 13. Key Takeaways

- `find()` retrieves documents from a collection.
- `find()` without a filter retrieves all documents.
- `findOne()` retrieves one matching document or `null`.
- Filters are passed as objects.
- Multiple fields in the filter implicitly use AND.
- Nested fields can be queried using dot notation.
- Array fields can be queried by matching array elements.
- `find()` returns a cursor.
- MongoDB Compass supports querying through the Filter box.

---

## Lesson 10 Completion

**Topics covered:**

- `find()`
- `find().pretty()`
- `find()` with filters
- `findOne()`
- `find()` vs `findOne()`
- Multiple field conditions
- Nested document queries
- Array field queries
- MongoDB Compass filtering
- Practical read operations
