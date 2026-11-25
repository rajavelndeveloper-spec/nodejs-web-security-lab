# Lesson 12 – Logical Operators in MongoDB

## 1. Introduction

Logical operators in MongoDB help us combine multiple conditions when querying documents.

They allow us to retrieve documents based on:

- All conditions being true.
- At least one condition being true.
- A condition being negated.
- None of the specified conditions being true.

MongoDB provides four primary logical operators:

| Operator | Meaning |
|---|---|
| `$and` | All conditions must be true |
| `$or` | At least one condition must be true |
| `$not` | Negates a condition |
| `$nor` | None of the conditions should be true |

---

## 2. Practice Collection

We used the following collection:

`student_management.query_operator_students`

### Sample Data

```javascript
db.query_operator_students.find()
```

| Name | Age | Department | Marks |
|---|---:|---|---:|
| Arun | 21 | IT | 85 |
| Priya | 23 | CSE | 92 |
| Vijay | 20 | ECE | 78 |
| Divya | 24 | IT | 88 |
| Karthik | 25 | Mechanical | 65 |
| Ram | 22 | CSE | 95 |

---

## 3. `$and` – All Conditions Must Be True

The `$and` operator returns documents where all specified conditions are satisfied.

### Syntax

```javascript
db.collection.find({
    $and: [
        { condition1 },
        { condition2 }
    ]
})
```

### Example: IT department AND marks greater than 80

```javascript
db.query_operator_students.find({
    $and: [
        { department: "IT" },
        { marks: { $gt: 80 } }
    ]
})
```

Expected result: Arun and Divya.

### Example: Age greater than 21 AND marks greater than 90

```javascript
db.query_operator_students.find({
    $and: [
        { age: { $gt: 21 } },
        { marks: { $gt: 90 } }
    ]
})
```

Expected result: Priya and Ram.

### Implicit AND

MongoDB automatically applies AND when multiple field conditions are specified in the same filter.

```javascript
db.query_operator_students.find({
    department: "IT",
    marks: { $gt: 80 }
})
```

This is equivalent to:

```javascript
db.query_operator_students.find({
    $and: [
        { department: "IT" },
        { marks: { $gt: 80 } }
    ]
})
```

Explicit `$and` is not required for simple conditions on different fields.

---

## 4. `$or` – At Least One Condition Must Be True

The `$or` operator returns documents when at least one condition is satisfied.

### Syntax

```javascript
db.collection.find({
    $or: [
        { condition1 },
        { condition2 }
    ]
})
```

### Example: IT OR CSE

```javascript
db.query_operator_students.find({
    $or: [
        { department: "IT" },
        { department: "CSE" }
    ]
})
```

Expected result: Arun, Priya, Divya and Ram.

### Example: Age greater than 23 OR marks greater than 90

```javascript
db.query_operator_students.find({
    $or: [
        { age: { $gt: 23 } },
        { marks: { $gt: 90 } }
    ]
})
```

Expected result: Priya, Divya, Karthik and Ram.

Only one condition needs to be satisfied.

---

## 5. `$not` – Negate a Condition

The `$not` operator reverses the result of a condition.

### Syntax

```javascript
db.collection.find({
    field: {
        $not: {
            operator: value
        }
    }
})
```

### Example: Marks NOT greater than 80

```javascript
db.query_operator_students.find({
    marks: {
        $not: {
            $gt: 80
        }
    }
})
```

Expected result: Vijay and Karthik.

### Example: Age NOT greater than or equal to 23

```javascript
db.query_operator_students.find({
    age: {
        $not: {
            $gte: 23
        }
    }
})
```

Expected result: Arun, Vijay and Ram.

### `$not` vs `$ne`

| `$not` | `$ne` |
|---|---|
| Negates another operator or condition | Checks inequality against a value |
| `{ marks: { $not: { $gt: 80 } } }` | `{ marks: { $ne: 85 } }` |
| Commonly used with field-level operators | Directly compares a field to a value |

---

## 6. `$nor` – None of the Conditions Must Be True

The `$nor` operator returns documents that fail all the specified conditions.

### Syntax

```javascript
db.collection.find({
    $nor: [
        { condition1 },
        { condition2 }
    ]
})
```

### Example: Neither IT nor CSE

```javascript
db.query_operator_students.find({
    $nor: [
        { department: "IT" },
        { department: "CSE" }
    ]
})
```

Expected result: Vijay and Karthik.

### Example: Age NOT greater than 23 AND marks NOT greater than 90

```javascript
db.query_operator_students.find({
    $nor: [
        { age: { $gt: 23 } },
        { marks: { $gt: 90 } }
    ]
})
```

Expected result: Arun and Vijay.

Both conditions must fail for a document to be returned.

---

## 7. `$or` vs `$nor`

| `$or` | `$nor` |
|---|---|
| At least one condition must be true | All conditions must be false |
| Includes documents satisfying any condition | Excludes documents satisfying any listed condition |
| IT OR CSE | Neither IT nor CSE |

### `$or` example

```javascript
db.query_operator_students.find({
    $or: [
        { department: "IT" },
        { department: "CSE" }
    ]
})
```

### `$nor` example

```javascript
db.query_operator_students.find({
    $nor: [
        { department: "IT" },
        { department: "CSE" }
    ]
})
```

---

## 8. Combining Logical Operators

Logical operators can be combined with comparison operators and other logical operators.

### Example 1: IT students with marks above 80 OR CSE students with marks above 90

```javascript
db.query_operator_students.find({
    $or: [
        {
            department: "IT",
            marks: { $gt: 80 }
        },
        {
            department: "CSE",
            marks: { $gt: 90 }
        }
    ]
})
```

Expected result: Arun, Divya, Priya and Ram.

### Example 2: Age between 20 and 23 AND department IT or CSE

```javascript
db.query_operator_students.find({
    age: {
        $gte: 20,
        $lte: 23
    },
    $or: [
        { department: "IT" },
        { department: "CSE" }
    ]
})
```

Expected result: Arun, Priya and Ram.

### Example 3: Neither IT nor CSE AND marks greater than 70

```javascript
db.query_operator_students.find({
    marks: { $gt: 70 },
    $nor: [
        { department: "IT" },
        { department: "CSE" }
    ]
})
```

Expected result: Vijay.

---

## 9. MongoDB Compass

Logical operator queries can also be executed in MongoDB Compass.

Steps:

1. Open MongoDB Compass.
2. Select `student_management`.
3. Open `query_operator_students`.
4. Go to Documents.
5. Enter the query in the Filter box.
6. Click Find.

### Compass Filter Example

```json
{
  "$or": [
    { "department": "IT" },
    { "department": "CSE" }
  ]
}
```

---

## 10. Practical Exercises

1. Find students whose department is IT AND marks are greater than 85.
2. Find students whose department is CSE OR ECE.
3. Find students whose age is greater than 22 OR marks are greater than 90.
4. Find students whose marks are NOT greater than 80 using `$not`.
5. Find students who are neither IT nor CSE using `$nor`.
6. Find students whose age is between 21 and 24 inclusive AND marks are greater than 80.
7. Find students who belong to IT with marks greater than 80 OR CSE with marks greater than 90.
8. Find students whose department is neither Mechanical nor ECE AND marks are greater than 80.

---

## 11. Interview Questions

### 1. What are logical operators in MongoDB?

Logical operators are used to combine, organize or negate query conditions.

### 2. What is `$and`?

Returns documents where all specified conditions are satisfied.

### 3. What is `$or`?

Returns documents where at least one specified condition is satisfied.

### 4. What is `$not`?

Negates the result of a field-level query condition.

### 5. What is `$nor`?

Returns documents that fail all the specified conditions.

### 6. What is the difference between `$or` and `$nor`?

- `$or` matches at least one condition.
- `$nor` matches none of the conditions.

### 7. Do we always need `$and`?

No. MongoDB implicitly applies AND when multiple field conditions are specified in the same filter.

```javascript
db.query_operator_students.find({
    age: { $gt: 20 },
    department: "IT"
})
```

### 8. Can logical operators be combined with comparison operators?

Yes. Logical operators can be combined with comparison operators and other logical operators to build complex queries.

---

## 12. Key Takeaways

- Learned `$and`.
- Learned `$or`.
- Learned `$not`.
- Learned `$nor`.
- Understood implicit AND.
- Compared `$or` and `$nor`.
- Combined logical and comparison operators.
- Practiced building complex queries using `mongosh` and MongoDB Compass.

**Lesson 12 Completed – Logical Operators in MongoDB.**
