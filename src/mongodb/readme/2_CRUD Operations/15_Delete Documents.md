# Lesson 15: Delete Documents in MongoDB

## 1. Introduction

MongoDB provides two main methods to delete documents from a collection:

1. `deleteOne()`
2. `deleteMany()`

These methods allow us to remove individual documents or multiple documents based on specified filter conditions.

---

## 2. Prepare the Collection

Switch to the database:

```javascript
use student_management
```

Insert sample documents:

```javascript
db.delete_students.insertMany([
    {
        name: "Arun",
        age: 21,
        department: "IT",
        marks: 85,
        status: "Active"
    },
    {
        name: "Priya",
        age: 23,
        department: "CSE",
        marks: 92,
        status: "Active"
    },
    {
        name: "Vijay",
        age: 20,
        department: "ECE",
        marks: 78,
        status: "Inactive"
    },
    {
        name: "Divya",
        age: 24,
        department: "IT",
        marks: 88,
        status: "Inactive"
    },
    {
        name: "Karthik",
        age: 25,
        department: "Mechanical",
        marks: 65,
        status: "Active"
    }
])
```

Verify the documents:

```javascript
db.delete_students.find()
```

---

## 3. deleteOne() – Delete a Single Document

`deleteOne()` deletes only the first document that matches the given filter.

### Syntax

```javascript
db.collectionName.deleteOne(
    { field: value }
)
```

### Example

Delete the student named Arun:

```javascript
db.delete_students.deleteOne({
    name: "Arun"
})
```

Possible output:

```javascript
{
    acknowledged: true,
    deletedCount: 1
}
```

Verify:

```javascript
db.delete_students.find()
```

**Important:** Even if multiple documents match the filter, `deleteOne()` deletes only one matching document.

Example:

```javascript
db.delete_students.deleteOne({
    department: "IT"
})
```

Only one matching IT student will be deleted. MongoDB does not guarantee which matching document is selected unless the selection is controlled separately.

---

## 4. deleteMany() – Delete Multiple Documents

`deleteMany()` deletes all documents that match the given filter.

### Syntax

```javascript
db.collectionName.deleteMany(
    { field: value }
)
```

### Example

Delete all inactive students:

```javascript
db.delete_students.deleteMany({
    status: "Inactive"
})
```

Possible output:

```javascript
{
    acknowledged: true,
    deletedCount: 2
}
```

Verify:

```javascript
db.delete_students.find()
```

All documents with `status: "Inactive"` will be deleted.

---

## 5. Delete Using Comparison Operators

We can use MongoDB query operators inside deletion filters.

### Example 1: Delete students whose age is greater than 23

```javascript
db.delete_students.deleteMany({
    age: {
        $gt: 23
    }
})
```

### Example 2: Delete students whose marks are less than 70

```javascript
db.delete_students.deleteMany({
    marks: {
        $lt: 70
    }
})
```

### Example 3: Delete students belonging to IT or CSE

```javascript
db.delete_students.deleteMany({
    department: {
        $in: ["IT", "CSE"]
    }
})
```

### Example 4: Combine logical and comparison operators

Delete students whose age is at least 20 and whose status is inactive:

```javascript
db.delete_students.deleteMany({
    $and: [
        { age: { $gte: 20 } },
        { status: "Inactive" }
    ]
})
```

---

## 6. Delete Using an Empty Filter `{}`

An empty filter matches every document in the collection.

```javascript
db.delete_students.deleteMany({})
```

**Result:**
- Deletes all documents.
- Keeps the collection.
- Existing collection indexes remain.

**Warning:** Execute this only when you intentionally want to delete every document.

Using an empty filter with `deleteOne()`:

```javascript
db.delete_students.deleteOne({})
```

Deletes only one document from the collection.

---

## 7. deleteOne() vs deleteMany()

| Feature | deleteOne() | deleteMany() |
|---|---|---|
| Purpose | Delete one document | Delete all matching documents |
| Matching documents | Deletes one | Deletes all |
| Filter | Optional | Optional |
| Empty filter `{}` | Deletes one document | Deletes all documents |
| Result | `deletedCount` | `deletedCount` |

Both methods return a result containing:

- `acknowledged`: Indicates whether MongoDB acknowledged the operation.
- `deletedCount`: Number of documents deleted.

---

## 8. Delete Documents vs Drop Collection vs Drop Database

These operations are different.

### Delete all documents

```javascript
db.delete_students.deleteMany({})
```

- Removes all documents.
- Keeps the collection.
- Keeps collection indexes.

### Drop the collection

```javascript
db.delete_students.drop()
```

- Removes the entire collection.
- Removes its documents and indexes.
- The collection no longer exists.

### Drop the database

```javascript
db.dropDatabase()
```

- Removes the current database and its collections.

| Operation | What gets deleted? |
|---|---|
| `deleteOne()` | One matching document |
| `deleteMany()` | All matching documents |
| `deleteMany({})` | All documents |
| `drop()` | Entire collection |
| `dropDatabase()` | Entire database |

---

## 9. Practical Exercises

Use the `delete_students` collection.

1. Insert five new student documents.
2. Delete the student named Vijay using `deleteOne()`.
3. Delete all students belonging to the ECE department using `deleteMany()`.
4. Delete students whose marks are below 60.
5. Delete students whose status is `Inactive`.
6. Check how many documents remain:

```javascript
db.delete_students.countDocuments()
```

7. Delete all remaining documents but keep the collection:

```javascript
db.delete_students.deleteMany({})
```

8. Verify that the collection still exists:

```javascript
show collections
```

---

## 10. Common Mistakes

| Mistake | Explanation |
|---|---|
| Using `{}` accidentally | Deletes all matching documents |
| Using `deleteOne()` expecting all matches to be deleted | It deletes only one |
| Using `drop()` instead of `deleteMany()` | Removes the entire collection |
| Incorrect field name | Filter may not match any document |
| Incorrect value case | String matching is case-sensitive by default |

---

## 11. Interview Questions

1. What is the difference between `deleteOne()` and `deleteMany()`?
2. What happens when we execute `deleteMany({})`?
3. Does `deleteMany()` remove the collection?
4. What does `deletedCount` represent?
5. What is the difference between `deleteMany({})` and `drop()`?
6. Can we use `$gt`, `$lt`, and `$in` inside a delete filter?
7. What happens if the filter does not match any document?

---

## 12. Key Takeaways

- `deleteOne()` deletes one matching document.
- `deleteMany()` deletes all matching documents.
- Both methods support query operators in their filters.
- `deletedCount` tells us how many documents were deleted.
- `deleteMany({})` removes all documents but keeps the collection.
- `drop()` removes the entire collection.
- `dropDatabase()` removes the current database.

**Next Lesson: Lesson 16 – Sorting and Limiting Documents (`sort()`, `limit()`)**