# Lesson 11 – MongoDB Query Operators

## 1. Introduction

MongoDB Query Operators help us filter documents based on conditions such as greater than, less than, equal to, not equal to, and matching multiple values.

Instead of retrieving every document, query operators allow us to retrieve only the documents that satisfy specific conditions.

---

## 2. Practice Collection

We created the following collection:

`student_management.query_operator_students`

### Sample Data

```javascript
db.query_operator_students.insertMany([
    { name: "Arun", age: 21, department: "IT", marks: 85 },
    { name: "Priya", age: 23, department: "CSE", marks: 92 },
    { name: "Vijay", age: 20, department: "ECE", marks: 78 },
    { name: "Divya", age: 24, department: "IT", marks: 88 },
    { name: "Karthik", age: 25, department: "Mechanical", marks: 65 },
    { name: "Ram", age: 22, department: "CSE", marks: 95 }
])
```

---

## 3. Comparison Operators

### `$gt` – Greater Than

Returns documents where the field value is greater than the specified value.

```javascript
db.query_operator_students.find({
    age: { $gt: 22 }
})
```

### `$lt` – Less Than

Returns documents where the field value is less than the specified value.

```javascript
db.query_operator_students.find({
    age: { $lt: 22 }
})
```

### `$gte` – Greater Than or Equal To

```javascript
db.query_operator_students.find({
    age: { $gte: 23 }
})
```

### `$lte` – Less Than or Equal To

```javascript
db.query_operator_students.find({
    age: { $lte: 22 }
})
```

### `$eq` – Equal To

```javascript
db.query_operator_students.find({
    marks: { $eq: 95 }
})
```

Direct matching is also possible:

```javascript
db.query_operator_students.find({
    marks: 95
})
```

### `$ne` – Not Equal To

```javascript
db.query_operator_students.find({
    department: { $ne: "CSE" }
})
```

Returns documents where department is not CSE. It can also match documents where the field is missing.

---

## 4. Membership Operators

### `$in` – Match Any Value

Returns documents where the field matches any value in the given array.

```javascript
db.query_operator_students.find({
    department: { $in: ["IT", "CSE"] }
})
```

### `$nin` – Match None of the Values

```javascript
db.query_operator_students.find({
    department: { $nin: ["IT", "Mechanical"] }
})
```

Returns documents where the department is not IT or Mechanical. It can also match documents where the field is missing.

---

## 5. Combining Comparison Operators

We can combine multiple comparison operators on the same field.

### Age Between 21 and 24

```javascript
db.query_operator_students.find({
    age: {
        $gte: 21,
        $lte: 24
    }
})
```

### Marks Greater Than 80 and Less Than 95

```javascript
db.query_operator_students.find({
    marks: {
        $gt: 80,
        $lt: 95
    }
})
```

Both conditions must be satisfied.

---

## 6. Query Operators Summary

| Operator | Description |
|---|---|
| `$gt` | Greater than |
| `$lt` | Less than |
| `$gte` | Greater than or equal to |
| `$lte` | Less than or equal to |
| `$eq` | Equal to |
| `$ne` | Not equal to |
| `$in` | Matches any value from a list |
| `$nin` | Matches none of the values in a list |

---

## 7. Practical Exercises

Practice the following queries using `mongosh` and MongoDB Compass.

1. Find students whose age is greater than 21.
2. Find students whose marks are less than 85.
3. Find students whose age is greater than or equal to 23.
4. Find students whose marks are less than or equal to 78.
5. Find students whose department is not CSE.
6. Find students whose marks are equal to 95 using `$eq`.
7. Find students belonging to IT, ECE, or Mechanical using `$in`.
8. Find students whose department is neither IT nor Mechanical using `$nin`.
9. Find students whose age is between 20 and 23 inclusive.
10. Find students whose marks are greater than 80 and less than 95.

---

## 8. Interview Questions

### 1. What are MongoDB Query Operators?

Query operators allow us to filter, match, compare, and retrieve documents based on specific conditions.

### 2. What is the difference between `$gt` and `$gte`?

- `$gt` matches values greater than the given value.
- `$gte` matches values greater than or equal to the given value.

### 3. What is the difference between `$lt` and `$lte`?

- `$lt` matches values less than the given value.
- `$lte` matches values less than or equal to the given value.

### 4. What is the difference between `$eq` and direct matching?

Both can match a field against a specific value.

```javascript
{ age: 22 }
```

```javascript
{ age: { $eq: 22 } }
```

Both are equivalent for this basic query.

### 5. What is the difference between `$in` and `$nin`?

- `$in` matches documents containing any of the specified values.
- `$nin` matches documents whose field value is not among the specified values, including documents where the field is missing.

### 6. Can we combine multiple operators on the same field?

Yes. We can combine multiple comparison operators on a single field.

```javascript
db.query_operator_students.find({
    age: {
        $gte: 20,
        $lte: 24
    }
})
```

---

## 9. Key Takeaways

- Learned MongoDB comparison operators.
- Practiced `$gt`, `$lt`, `$gte`, `$lte`, `$eq`, and `$ne`.
- Learned membership operators `$in` and `$nin`.
- Combined multiple conditions on the same field.
- Practiced query filtering using `mongosh` and MongoDB Compass.
- Applied operators to practical student data queries.
