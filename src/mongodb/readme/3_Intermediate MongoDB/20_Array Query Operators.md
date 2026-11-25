# Lesson 20: Array Query Operators in MongoDB

## 1. Introduction

MongoDB provides special query operators to search and filter documents containing arrays.

In this lesson, we covered:

1. `$all` – Match all specified elements.
2. `$size` – Match arrays with an exact number of elements.
3. `$elemMatch` – Match array elements satisfying multiple conditions.
4. `$in` – Match at least one value from a list.
5. `$exists` – Check whether an array field exists.

---

## 2. Prepare the Collection

Switch to the database:

```javascript
use student_management
```

Insert sample documents:

```javascript
db.array_operator_students.insertMany([
    {
        name: "Arun",
        age: 21,
        skills: ["JavaScript", "Node.js", "MongoDB"],
        marks: [85, 90, 95]
    },
    {
        name: "Priya",
        age: 23,
        skills: ["Python", "Django", "PostgreSQL"],
        marks: [90, 92, 88]
    },
    {
        name: "Vijay",
        age: 20,
        skills: ["JavaScript", "React"],
        marks: [75, 80, 85]
    },
    {
        name: "Divya",
        age: 24,
        skills: ["Angular", "TypeScript", "Node.js"],
        marks: [88, 91, 94]
    },
    {
        name: "Karthik",
        age: 25,
        skills: ["Python", "MongoDB"],
        marks: [65, 70]
    }
])
```

Verify:

```javascript
db.array_operator_students.find()
```

Insert additional documents containing embedded arrays:

```javascript
db.array_operator_students.insertMany([
    {
        name: "Suresh",
        results: [
            { subject: "Maths", marks: 85 },
            { subject: "Science", marks: 65 }
        ]
    },
    {
        name: "Meena",
        results: [
            { subject: "Maths", marks: 95 },
            { subject: "Science", marks: 90 }
        ]
    }
])
```

---

## 3. $all – Match All Specified Array Elements

The `$all` operator selects documents whose array contains all the specified values.

### Syntax

```javascript
db.collectionName.find({
    arrayField: {
        $all: [value1, value2]
    }
})
```

### Example 1: Find students who have both JavaScript and MongoDB

```javascript
db.array_operator_students.find({
    skills: {
        $all: ["JavaScript", "MongoDB"]
    }
})
```

Expected result: Arun.

### Example 2: Find students who have both Python and MongoDB

```javascript
db.array_operator_students.find({
    skills: {
        $all: ["Python", "MongoDB"]
    }
})
```

Expected result: Karthik.

**Important:**
- All specified values must be present.
- The order of values does not matter.
- The array can contain additional elements.

---

## 4. $size – Match an Exact Array Length

The `$size` operator matches documents where an array contains exactly the specified number of elements.

### Syntax

```javascript
db.collectionName.find({
    arrayField: {
        $size: number
    }
})
```

### Example 1: Find students with exactly 2 skills

```javascript
db.array_operator_students.find({
    skills: {
        $size: 2
    }
})
```

Expected results:
- Vijay
- Karthik

### Example 2: Find students with exactly 3 skills

```javascript
db.array_operator_students.find({
    skills: {
        $size: 3
    }
})
```

Expected results:
- Arun
- Priya
- Divya

**Important points:**
- `$size` checks the exact number of elements.
- It does not directly support range conditions.

Invalid example:

```javascript
db.array_operator_students.find({
    skills: {
        $size: {
            $gt: 2
        }
    }
})
```

For array length greater than a particular number, we can explore aggregation and other approaches.

---

## 5. $elemMatch – Match Array Elements Using Multiple Conditions

The `$elemMatch` operator selects documents where at least one array element satisfies all the specified conditions.

It is especially useful when an array contains embedded documents.

### Example: Find students who scored more than 80 in Maths

```javascript
db.array_operator_students.find({
    results: {
        $elemMatch: {
            subject: "Maths",
            marks: {
                $gt: 80
            }
        }
    }
})
```

Expected results:
- Suresh
- Meena

Both conditions must match within the same embedded array element.

### Why is $elemMatch important?

Consider this query without `$elemMatch`:

```javascript
db.array_operator_students.find({
    "results.subject": "Maths",
    "results.marks": {
        $gt: 80
    }
})
```

This query can match a document because:
- One array element has `subject: "Maths"`.
- An array element has `marks` greater than 80.

These conditions are not necessarily satisfied by the same array element.

With `$elemMatch`, MongoDB ensures both conditions match the same element.

**Remember:**
- Without `$elemMatch`, conditions on an array of embedded documents can be satisfied by different elements.
- With `$elemMatch`, at least one single array element must satisfy every specified condition.

---

## 6. $in – Match Any Value from a List

The `$in` operator selects documents where an array contains at least one value from the specified list.

### Syntax

```javascript
db.collectionName.find({
    arrayField: {
        $in: [value1, value2]
    }
})
```

### Example 1: Find students who have either JavaScript or Python

```javascript
db.array_operator_students.find({
    skills: {
        $in: ["JavaScript", "Python"]
    }
})
```

Expected results:
- Arun
- Vijay
- Priya
- Karthik

MongoDB checks whether the `skills` array contains at least one of the specified values.

### $in vs $all

| Operator | Meaning |
|---|---|
| `$in` | At least one specified value must match |
| `$all` | Every specified value must be present |

Example using `$in`:

```javascript
db.array_operator_students.find({
    skills: {
        $in: ["JavaScript", "MongoDB"]
    }
})
```

Example using `$all`:

```javascript
db.array_operator_students.find({
    skills: {
        $all: ["JavaScript", "MongoDB"]
    }
})
```

---

## 7. $exists – Check Whether an Array Field Exists

The `$exists` operator checks whether a field exists in a document.

### Syntax

```javascript
db.collectionName.find({
    fieldName: {
        $exists: true
    }
})
```

### Example 1: Find documents that contain a skills field

```javascript
db.array_operator_students.find({
    skills: {
        $exists: true
    }
})
```

### Example 2: Find documents that do not contain a skills field

```javascript
db.array_operator_students.find({
    skills: {
        $exists: false
    }
})
```

Expected results:
- Suresh
- Meena

Their documents contain `results` instead of `skills`.

**Important:** `$exists: true` checks whether the field exists, even if its value is `null`. It does not check whether the array is non-empty.

---

## 8. Quick Comparison of Array Query Operators

| Operator | Purpose | Example |
|---|---|---|
| `$all` | Match all specified values | `{ skills: { $all: ["JavaScript", "MongoDB"] } }` |
| `$size` | Match exact array length | `{ skills: { $size: 2 } }` |
| `$elemMatch` | Match multiple conditions in one array element | `{ results: { $elemMatch: { marks: { $gt: 80 } } } }` |
| `$in` | Match at least one specified value | `{ skills: { $in: ["Python", "JavaScript"] } }` |
| `$exists` | Check whether a field exists | `{ skills: { $exists: true } }` |

---

## 9. Real-World Examples

### Example 1: Find products containing both RAM and SSD features

```javascript
db.products.find({
    features: {
        $all: ["16GB RAM", "512GB SSD"]
    }
})
```

### Example 2: Find orders containing a product with quantity greater than 2

```javascript
db.orders.find({
    items: {
        $elemMatch: {
            product: "Laptop",
            quantity: {
                $gt: 2
            }
        }
    }
})
```

### Example 3: Find users having either admin or editor roles

```javascript
db.users.find({
    roles: {
        $in: ["admin", "editor"]
    }
})
```

### Example 4: Find documents that contain a skills field

```javascript
db.employees.find({
    skills: {
        $exists: true
    }
})
```

---

## 10. SQL Comparison

| MongoDB | PostgreSQL equivalent |
|---|---|
| `$all` | Array containment `@>` |
| `$size` | `cardinality()` |
| `$in` | `= ANY(array)` or `IN` |
| `$elemMatch` | Often `EXISTS` with JSONB array expansion |
| `$exists` | JSONB key existence using `?` |

### PostgreSQL examples

Array contains both values:

```sql
SELECT *
FROM students
WHERE skills @> ARRAY['JavaScript', 'MongoDB'];
```

Array contains exactly 2 elements:

```sql
SELECT *
FROM students
WHERE cardinality(skills) = 2;
```

---

## 11. Practical Exercises

Use the `array_operator_students` collection.

1. Find students who have both JavaScript and MongoDB.
2. Find students who have either Python or Angular.
3. Find students with exactly two skills.
4. Find students with exactly three skills.
5. Find students who scored more than 80 in Maths using `$elemMatch`.
6. Find documents that contain the `results` field.
7. Find documents that do not contain the `skills` field.
8. Create an employee document with an array of projects and find employees who have a project with status `Completed` and duration greater than 10.

---

## 12. Interview Questions

1. What is the purpose of `$all`?
2. What is the difference between `$all` and `$in`?
3. Can `$size` support `$gt` and `$lt` directly?
4. What is `$elemMatch`?
5. Why is `$elemMatch` useful for arrays of embedded documents?
6. What is the difference between `$exists: true` and `$exists: false`?
7. Can MongoDB arrays contain embedded documents?
8. How would you find an order containing a product with quantity greater than 2?

---

## 13. Key Takeaways

- `$all` checks whether all specified values exist in an array.
- `$size` matches an exact array length.
- `$elemMatch` checks multiple conditions against the same array element.
- `$in` matches at least one value from a specified list.
- `$exists` checks whether a field is present in a document.
- These operators are useful for querying skills, product features, order items, and nested records.

**Next Lesson: Lesson 21 – ObjectId in MongoDB**