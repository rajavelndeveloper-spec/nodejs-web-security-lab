# Lesson 16: Sorting and Limiting Documents in MongoDB

## 1. Introduction

MongoDB provides two important methods to control query results:

1. `sort()` – Arranges documents in ascending or descending order.
2. `limit()` – Restricts the number of documents returned.

These methods are useful when building leaderboards, employee listings, product catalogs, and pagination features.

---

## 2. Prepare the Collection

Switch to the database:

```javascript
use student_management
```

Insert sample documents:

```javascript
db.sort_students.insertMany([
    { name: "Arun", age: 21, department: "IT", marks: 85 },
    { name: "Priya", age: 23, department: "CSE", marks: 92 },
    { name: "Vijay", age: 20, department: "ECE", marks: 78 },
    { name: "Divya", age: 24, department: "IT", marks: 88 },
    { name: "Karthik", age: 25, department: "Mechanical", marks: 65 },
    { name: "Ram", age: 22, department: "CSE", marks: 95 }
])
```

Verify:

```javascript
db.sort_students.find()
```

---

## 3. sort() – Sorting Documents

The `sort()` method arranges documents based on one or more fields.

### Syntax

```javascript
db.collectionName.find().sort({
    fieldName: sortingOrder
})
```

MongoDB uses these values:

| Value | Meaning |
|---|---|
| `1` | Ascending order |
| `-1` | Descending order |

### Example 1: Sort by age in ascending order

```javascript
db.sort_students.find().sort({
    age: 1
})
```

Expected order:

| Name | Age |
|---|---:|
| Vijay | 20 |
| Arun | 21 |
| Ram | 22 |
| Priya | 23 |
| Divya | 24 |
| Karthik | 25 |

### Example 2: Sort by age in descending order

```javascript
db.sort_students.find().sort({
    age: -1
})
```

Expected order:

| Name | Age |
|---|---:|
| Karthik | 25 |
| Divya | 24 |
| Priya | 23 |
| Ram | 22 |
| Arun | 21 |
| Vijay | 20 |

### Example 3: Sort by marks in ascending order

```javascript
db.sort_students.find().sort({
    marks: 1
})
```

### Example 4: Sort by marks in descending order

```javascript
db.sort_students.find().sort({
    marks: -1
})
```

This displays the highest-scoring students first.

---

## 4. Sorting Using Multiple Fields

MongoDB allows sorting using multiple fields.

Example:

```javascript
db.sort_students.find().sort({
    department: 1,
    age: -1
})
```

Execution:

1. First, MongoDB sorts students by department in ascending order.
2. If multiple students belong to the same department, it sorts those students by age in descending order.

Another example:

```javascript
db.sort_students.find().sort({
    department: 1,
    marks: -1
})
```

This sorts departments alphabetically and students within each department by highest marks first.

**Important:** A secondary sorting field is used when documents have equal values in the preceding sorting field.

---

## 5. limit() – Limit the Number of Documents

The `limit()` method restricts how many documents MongoDB returns.

### Syntax

```javascript
db.collectionName.find().limit(number)
```

### Example 1: Get only the first 3 students

```javascript
db.sort_students.find().limit(3)
```

MongoDB returns at most three documents.

### Example 2: Get the top 3 students based on marks

```javascript
db.sort_students.find()
    .sort({ marks: -1 })
    .limit(3)
```

Expected result:

| Name | Marks |
|---|---:|
| Ram | 95 |
| Priya | 92 |
| Divya | 88 |

This is useful for leaderboards and top-performing employee lists.

---

## 6. Combining sort() and limit()

We can combine both methods to retrieve specific results.

### Example 1: Get the youngest 2 students

```javascript
db.sort_students.find()
    .sort({ age: 1 })
    .limit(2)
```

### Example 2: Get the oldest 3 students

```javascript
db.sort_students.find()
    .sort({ age: -1 })
    .limit(3)
```

### Example 3: Get the top 2 students from IT

```javascript
db.sort_students.find({
    department: "IT"
})
.sort({ marks: -1 })
.limit(2)
```

Execution:

1. Filter students belonging to IT.
2. Sort them by marks in descending order.
3. Return at most two documents.

---

## 7. Sorting When Multiple Documents Have the Same Value

Consider these documents:

```javascript
{ name: "Arun", marks: 85 }
{ name: "Priya", marks: 85 }
{ name: "Vijay", marks: 85 }
```

If we execute:

```javascript
db.sort_students.find().sort({
    marks: -1
})
```

The relative order of documents with equal marks is not guaranteed.

To get consistent ordering, add another field as a tie-breaker:

```javascript
db.sort_students.find().sort({
    marks: -1,
    name: 1
})
```

Now:

- Marks are sorted from highest to lowest.
- Students with equal marks are sorted alphabetically by name.

---

## 8. Real-World Use Cases

### Top 5 highest-paid employees

```javascript
db.employees.find()
    .sort({ salary: -1 })
    .limit(5)
```

### 10 most expensive products

```javascript
db.products.find()
    .sort({ price: -1 })
    .limit(10)
```

### Latest 10 leads

```javascript
db.leads.find()
    .sort({ createdAt: -1 })
    .limit(10)
```

### Top 5 students

```javascript
db.students.find()
    .sort({ marks: -1 })
    .limit(5)
```

---

## 9. SQL Comparison

| MongoDB | SQL |
|---|---|
| `sort({ age: 1 })` | `ORDER BY age ASC` |
| `sort({ age: -1 })` | `ORDER BY age DESC` |
| `limit(5)` | `LIMIT 5` |

SQL example:

```sql
SELECT *
FROM students
ORDER BY marks DESC
LIMIT 3;
```

MongoDB equivalent:

```javascript
db.sort_students.find()
    .sort({ marks: -1 })
    .limit(3)
```

---

## 10. Practical Exercises

Use the `sort_students` collection.

1. Sort all students by age in ascending order.
2. Sort all students by marks in descending order.
3. Retrieve only the first 3 students.
4. Find the top 3 students based on marks.
5. Find the youngest 2 students.
6. Sort students by department ascending and marks descending.
7. Find the top 2 students belonging to CSE.
8. Sort students by marks descending and name ascending to handle equal marks consistently.

---

## 11. Interview Questions

1. What is the purpose of `sort()` in MongoDB?
2. What does `1` represent in sorting?
3. What does `-1` represent?
4. How can we sort documents using multiple fields?
5. What is the purpose of `limit()`?
6. How do you retrieve the top 5 highest-paid employees?
7. What happens if multiple documents have the same sorting value?
8. What is the SQL equivalent of MongoDB's `sort()` and `limit()`?

---

## 12. Key Takeaways

- `sort({ field: 1 })` sorts in ascending order.
- `sort({ field: -1 })` sorts in descending order.
- Multiple fields can be used for sorting.
- `limit(n)` returns at most `n` documents.
- Combining `sort()` and `limit()` is useful for top-N queries.
- Add a tie-breaker field when deterministic sorting is required.

**Next Lesson: Lesson 17 – Projection in MongoDB (`projection`, inclusion and exclusion)**