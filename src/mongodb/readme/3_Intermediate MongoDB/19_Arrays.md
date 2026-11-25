# Lesson 19: Arrays in MongoDB

## 1. Introduction

An array is a collection of multiple values stored inside a single field.

Instead of creating separate fields such as `skill1`, `skill2`, and `skill3`, MongoDB allows us to store multiple values using an array.

### Example

```javascript
{
    name: "Arun",
    age: 25,
    skills: ["JavaScript", "Node.js", "MongoDB", "React"]
}
```

Here:
- `name` is a string.
- `age` is a number.
- `skills` is an array.
- The `skills` array contains four string values.

MongoDB supports arrays containing:
- Strings
- Numbers
- Booleans
- Objects
- Embedded documents
- Mixed data types

---

## 2. Create a Collection with Array Fields

Switch to the database:

```javascript
use student_management
```

Insert sample documents:

```javascript
db.array_students.insertMany([
    {
        name: "Arun",
        age: 21,
        department: "IT",
        skills: ["JavaScript", "Node.js", "MongoDB"],
        marks: [85, 90, 95]
    },
    {
        name: "Priya",
        age: 23,
        department: "CSE",
        skills: ["Python", "Django", "PostgreSQL"],
        marks: [90, 92, 88]
    },
    {
        name: "Vijay",
        age: 20,
        department: "ECE",
        skills: ["C", "Embedded Systems"],
        marks: [75, 80, 85]
    },
    {
        name: "Divya",
        age: 24,
        department: "IT",
        skills: ["Angular", "TypeScript", "Node.js"],
        marks: [88, 91, 94]
    }
])
```

Verify:

```javascript
db.array_students.find()
```

---

## 3. Access Array Elements Using Index

MongoDB arrays use zero-based indexing, just like JavaScript arrays.

Example:

```javascript
{
    name: "Arun",
    skills: ["JavaScript", "Node.js", "MongoDB"]
}
```

| Index | Value |
|---:|---|
| 0 | JavaScript |
| 1 | Node.js |
| 2 | MongoDB |

To query an array element using its index, use dot notation.

### Example 1: Find students whose first skill is JavaScript

```javascript
db.array_students.find({
    "skills.0": "JavaScript"
})
```

### Example 2: Find students whose second skill is Django

```javascript
db.array_students.find({
    "skills.1": "Django"
})
```

**Remember:** Array indexes start from `0`, not `1`.

---

## 4. Find Documents Using an Array Value

MongoDB allows us to search for a specific value inside an array.

### Example 1: Find students who have Node.js as one of their skills

```javascript
db.array_students.find({
    skills: "Node.js"
})
```

Expected result:
- Arun
- Divya

MongoDB checks whether the array contains the given value. We do not need to specify the array index.

### Example 2: Find students who have Angular

```javascript
db.array_students.find({
    skills: "Angular"
})
```

Expected result: Divya.

---

## 5. Match an Exact Array

Sometimes we want to match the entire array, not just one element.

Example:

```javascript
db.array_students.find({
    skills: ["JavaScript", "Node.js", "MongoDB"]
})
```

This matches Arun's document.

Important:
- The array must contain exactly the same elements.
- The order must also match.

For example, this will not match Arun:

```javascript
db.array_students.find({
    skills: ["Node.js", "JavaScript", "MongoDB"]
})
```

Because the array order is different.

---

## 6. Arrays Can Contain Numbers

Example: Find students whose marks array contains 95.

```javascript
db.array_students.find({
    marks: 95
})
```

Expected result: Arun.

We can also use comparison operators on array elements.

### Find students who have at least one mark greater than 90

```javascript
db.array_students.find({
    marks: {
        $gt: 90
    }
})
```

This matches students whose marks array contains at least one value greater than 90.

---

## 7. Arrays Can Contain Embedded Documents

MongoDB also allows objects inside arrays.

Example:

```javascript
{
    name: "Arun",

    projects: [
        {
            title: "Expense Tracker",
            technology: "Angular",
            status: "Completed"
        },
        {
            title: "CRM Application",
            technology: "Node.js",
            status: "In Progress"
        }
    ]
}
```

Here:
- `projects` is an array.
- Each array element is an embedded document.
- Each project contains its own fields.

### Query an embedded document inside an array

Find employees who have a project using Angular:

```javascript
db.employees.find({
    "projects.technology": "Angular"
})
```

This uses dot notation to search inside the embedded documents in the array.

---

## 8. Projection with Arrays

We can retrieve only the array field using projection.

```javascript
db.array_students.find(
    {},
    {
        name: 1,
        skills: 1,
        _id: 0
    }
)
```

Expected output:

```javascript
{
    name: "Arun",
    skills: ["JavaScript", "Node.js", "MongoDB"]
}
```

We can also retrieve a specific array element using its index in projection:

```javascript
db.array_students.find(
    {},
    {
        name: 1,
        "skills.0": 1,
        _id: 0
    }
)
```

This returns the first skill for each student.

---

## 9. Real-World Examples

### E-commerce Product

```javascript
{
    productName: "Laptop",
    brand: "ASUS",
    price: 85000,
    features: [
        "16GB RAM",
        "512GB SSD",
        "RTX Graphics"
    ]
}
```

### User with Multiple Roles

```javascript
{
    username: "arun",
    roles: ["admin", "editor", "viewer"]
}
```

### Order with Multiple Products

```javascript
{
    orderId: 101,
    customerName: "Arun",
    items: [
        {
            product: "Laptop",
            quantity: 1,
            price: 85000
        },
        {
            product: "Mouse",
            quantity: 2,
            price: 1500
        }
    ]
}
```

Arrays help store multiple related values or documents together.

---

## 10. SQL Comparison

| MongoDB | PostgreSQL |
|---|---|
| Array field | Array column or JSON/JSONB |
| `skills: ["Node.js", "MongoDB"]` | `skills TEXT[]` |
| Array of objects | Usually JSONB array or related table |

MongoDB example:

```javascript
db.array_students.find({
    skills: "Node.js"
})
```

PostgreSQL array example:

```sql
SELECT *
FROM students
WHERE 'Node.js' = ANY(skills);
```

---

## 11. Practical Exercises

Use the `array_students` collection.

1. Insert a student with five skills.
2. Find students who have MongoDB as a skill.
3. Find students whose first skill is Python.
4. Find students whose marks array contains 90.
5. Find students who have at least one mark greater than 90.
6. Match an exact skills array.
7. Create an employee document containing an array of embedded projects.
8. Find employees who have an Angular project.
9. Retrieve only student names and their skills.

---

## 12. Interview Questions

1. What is an array in MongoDB?
2. Can MongoDB arrays contain different data types?
3. Does MongoDB support arrays of embedded documents?
4. How does zero-based indexing work in MongoDB arrays?
5. How do you find documents containing a particular array value?
6. What is the difference between matching an array element and matching an exact array?
7. How do you query embedded documents inside an array?
8. Can we use projection with arrays?

---

## 13. Key Takeaways

- Arrays store multiple values inside a single field.
- MongoDB supports arrays of strings, numbers, objects, and mixed data types.
- Array indexes start from `0`.
- Dot notation can access array elements by index.
- MongoDB can match individual values inside arrays.
- Exact array matching considers both elements and order.
- Arrays can contain embedded documents.
- Arrays are useful for skills, roles, product features, and order items.

**Next Lesson: Lesson 20 – Array Query Operators in MongoDB**