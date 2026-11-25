# Lesson 17: Projection in MongoDB

## 1. Introduction

Projection means selecting which fields should be included or excluded from the returned documents.

Instead of retrieving every field, we can retrieve only the fields required by our application.

MongoDB supports projection through the second argument of `find()` and `findOne()`.

### Syntax

```javascript
db.collectionName.find(
    { filter },
    { projection }
)
```

- First argument: Filter condition.
- Second argument: Fields to include or exclude.

---

## 2. Prepare the Collection

Switch to the database:

```javascript
use student_management
```

Insert sample documents:

```javascript
db.projection_students.insertMany([
    {
        name: "Arun",
        age: 21,
        department: "IT",
        marks: 85,
        email: "arun@gmail.com",
        city: "Chennai"
    },
    {
        name: "Priya",
        age: 23,
        department: "CSE",
        marks: 92,
        email: "priya@gmail.com",
        city: "Coimbatore"
    },
    {
        name: "Vijay",
        age: 20,
        department: "ECE",
        marks: 78,
        email: "vijay@gmail.com",
        city: "Madurai"
    },
    {
        name: "Divya",
        age: 24,
        department: "IT",
        marks: 88,
        email: "divya@gmail.com",
        city: "Chennai"
    }
])
```

Verify:

```javascript
db.projection_students.find()
```

---

## 3. Inclusion Projection – Include Specific Fields

To retrieve only particular fields, use `1`.

### Example: Retrieve only name and department

```javascript
db.projection_students.find(
    {},
    {
        name: 1,
        department: 1
    }
)
```

Expected output:

```javascript
{
    _id: ObjectId("..."),
    name: "Arun",
    department: "IT"
}
{
    _id: ObjectId("..."),
    name: "Priya",
    department: "CSE"
}
```

**Important:** MongoDB includes `_id` automatically unless you explicitly exclude it.

### Exclude `_id`

```javascript
db.projection_students.find(
    {},
    {
        name: 1,
        department: 1,
        _id: 0
    }
)
```

Now the output contains only `name` and `department`.

---

## 4. Exclusion Projection – Exclude Specific Fields

To retrieve all fields except a few, use `0`.

### Example: Exclude email and city

```javascript
db.projection_students.find(
    {},
    {
        email: 0,
        city: 0
    }
)
```

Expected output:

```javascript
{
    _id: ObjectId("..."),
    name: "Arun",
    age: 21,
    department: "IT",
    marks: 85
}
```

All fields are returned except `email` and `city`.

---

## 5. Inclusion vs Exclusion

| Feature | Inclusion (`1`) | Exclusion (`0`) |
|---|---|---|
| Purpose | Return selected fields | Hide selected fields |
| Example | `{ name: 1 }` | `{ email: 0 }` |
| Other fields | Excluded | Included |
| `_id` | Included by default | Included unless excluded |

### Important Rule

You cannot mix inclusion and exclusion in the same projection, except for `_id`.

Invalid example:

```javascript
db.projection_students.find(
    {},
    {
        name: 1,
        email: 0
    }
)
```

This produces a projection error.

Valid inclusion:

```javascript
{
    name: 1,
    department: 1,
    _id: 0
}
```

Valid exclusion:

```javascript
{
    email: 0,
    city: 0
}
```

---

## 6. Projection with Filter Conditions

We can combine filtering and projection.

### Example: Retrieve names and marks of IT students

```javascript
db.projection_students.find(
    {
        department: "IT"
    },
    {
        name: 1,
        marks: 1,
        _id: 0
    }
)
```

Execution:

1. Filter documents where department is IT.
2. Return only `name` and `marks`.
3. Exclude `_id`.

Expected output:

```javascript
{
    name: "Arun",
    marks: 85
}
{
    name: "Divya",
    marks: 88
}
```

---

## 7. Projection with findOne()

Projection also works with `findOne()`.

Example:

```javascript
db.projection_students.findOne(
    {
        name: "Priya"
    },
    {
        name: 1,
        email: 1,
        _id: 0
    }
)
```

Expected output:

```javascript
{
    name: "Priya",
    email: "priya@gmail.com"
}
```

Remember:

- `find()` returns a cursor containing matching documents.
- `findOne()` returns one matching document or `null`.
- Both support projection.

---

## 8. Projection with Nested Documents

Consider this document:

```javascript
{
    name: "Arun",
    address: {
        city: "Chennai",
        state: "Tamil Nadu",
        country: "India"
    }
}
```

We can retrieve only the nested city field using dot notation.

```javascript
db.employees.find(
    {},
    {
        name: 1,
        "address.city": 1,
        _id: 0
    }
)
```

Expected output:

```javascript
{
    name: "Arun",
    address: {
        city: "Chennai"
    }
}
```

We can also exclude a nested field:

```javascript
db.employees.find(
    {},
    {
        "address.country": 0
    }
)
```

This returns all fields except `address.country`.

---

## 9. Real-World Use Case

Imagine building an employee listing API.

We need employee names, email addresses, and departments, but we don't need salary or other personal information.

```javascript
db.employees.find(
    {
        isActive: true
    },
    {
        name: 1,
        email: 1,
        department: 1,
        _id: 0
    }
)
```

Benefits:

- Returns only the required fields.
- Reduces unnecessary data transfer.
- Helps avoid exposing sensitive fields in API responses.
- Makes query results easier to work with.

**Note:** Projection is useful for reducing returned data, but it is not a replacement for proper authorization and access control.

---

## 10. SQL Comparison

| MongoDB | SQL |
|---|---|
| `{ name: 1 }` | `SELECT name` |
| `{ name: 1, email: 1 }` | `SELECT name, email` |
| `{ email: 0 }` | Select all columns except email (requires explicitly listing the other columns) |

SQL example:

```sql
SELECT name, email
FROM students;
```

MongoDB equivalent:

```javascript
db.projection_students.find(
    {},
    {
        name: 1,
        email: 1,
        _id: 0
    }
)
```

---

## 11. Practical Exercises

Use the `projection_students` collection.

1. Retrieve only the `name` field.
2. Retrieve `name`, `age`, and `department`.
3. Retrieve `name` and `marks`, excluding `_id`.
4. Retrieve all fields except `email`.
5. Retrieve only the names of students belonging to IT.
6. Retrieve `name` and `email` using `findOne()`.
7. Try mixing inclusion and exclusion fields and observe the error.
8. Create an employee document with a nested `address` object and retrieve only `address.city`.

---

## 12. Interview Questions

1. What is projection in MongoDB?
2. Why does MongoDB return `_id` by default?
3. What is the difference between inclusion and exclusion projection?
4. Can we mix `1` and `0` in the same projection?
5. Can we use projection with `findOne()`?
6. How do we retrieve nested fields using projection?
7. How does projection help improve API responses?

---

## 13. Key Takeaways

- Projection controls which fields are returned.
- `1` means include a field.
- `0` means exclude a field.
- `_id` is included by default.
- `_id: 0` excludes the `_id` field.
- Inclusion and exclusion cannot be mixed, except for `_id`.
- Projection works with both `find()` and `findOne()`.

**Next Lesson: Lesson 18 – Embedded Documents in MongoDB**