# Lesson 13 – Update Documents in MongoDB

## 1. Introduction

Updating in MongoDB means modifying existing documents without deleting them.

MongoDB provides three main methods for updating documents:

| Method | Purpose |
|---|---|
| `updateOne()` | Updates the first matching document |
| `updateMany()` | Updates all matching documents |
| `replaceOne()` | Replaces the entire matching document |

---

## 2. Practice Collection

We used the following collection:

`student_management.query_operator_students`

### View Existing Documents

```javascript
db.query_operator_students.find()
```

Sample data:

| Name | Age | Department | Marks |
|---|---:|---|---:|
| Arun | 21 | IT | 85 |
| Priya | 23 | CSE | 92 |
| Vijay | 20 | ECE | 78 |
| Divya | 24 | IT | 88 |
| Karthik | 25 | Mechanical | 65 |
| Ram | 22 | CSE | 95 |

---

## 3. `updateOne()` – Update a Single Document

`updateOne()` updates the first document that matches the filter condition.

### Syntax

```javascript
db.collection.updateOne(
    { filter_condition },
    { update_operation }
)
```

### Example 1: Update Arun's Age

```javascript
db.query_operator_students.updateOne(
    { name: "Arun" },
    {
        $set: {
            age: 22
        }
    }
)
```

This changes Arun's age from 21 to 22.

### Verify the Update

```javascript
db.query_operator_students.find({
    name: "Arun"
})
```

### Example 2: Update Multiple Fields

```javascript
db.query_operator_students.updateOne(
    { name: "Arun" },
    {
        $set: {
            age: 23,
            marks: 90
        }
    }
)
```

Both age and marks are updated. Other fields remain unchanged.

### Example 3: Update Using a Comparison Condition

```javascript
db.query_operator_students.updateOne(
    { marks: { $lt: 70 } },
    {
        $set: {
            marks: 75
        }
    }
)
```

Updates the first student whose marks are less than 70.

---

## 4. `updateMany()` – Update Multiple Documents

`updateMany()` updates all documents that match the filter condition.

### Syntax

```javascript
db.collection.updateMany(
    { filter_condition },
    { update_operation }
)
```

### Example 1: Add Status to All IT Students

```javascript
db.query_operator_students.updateMany(
    { department: "IT" },
    {
        $set: {
            status: "Active"
        }
    }
)
```

Adds `status: "Active"` to all IT students.

### Example 2: Update All CSE Students

```javascript
db.query_operator_students.updateMany(
    { department: "CSE" },
    {
        $set: {
            status: "Passed"
        }
    }
)
```

Updates the status of Priya and Ram.

### Example 3: Update Students Scoring 90 or Above

```javascript
db.query_operator_students.updateMany(
    { marks: { $gte: 90 } },
    {
        $set: {
            grade: "A"
        }
    }
)
```

Adds `grade: "A"` to all matching students.

---

## 5. `replaceOne()` – Replace an Entire Document

`replaceOne()` replaces the entire matching document with a new document, except for its existing `_id`.

Unlike `$set`, it removes old fields that are not included in the replacement document.

### Syntax

```javascript
db.collection.replaceOne(
    { filter_condition },
    { replacement_document }
)
```

### Example: Replace Vijay's Document

```javascript
db.query_operator_students.replaceOne(
    { name: "Vijay" },
    {
        name: "Vijay",
        age: 21,
        department: "IT",
        marks: 85,
        status: "Active"
    }
)
```

The resulting document:

```javascript
{
    name: "Vijay",
    age: 21,
    department: "IT",
    marks: 85,
    status: "Active"
}
```

### Important Notes

- The entire document is replaced.
- Old fields not included in the replacement are removed.
- The existing `_id` is preserved.
- You cannot change an existing document's `_id`.

---

## 6. What is `$set`?

`$set` is an update operator used to assign values to fields.

If the field exists, `$set` changes its value.

If the field doesn't exist, `$set` creates it.

### Example 1: Modify an Existing Field

```javascript
db.query_operator_students.updateOne(
    { name: "Priya" },
    {
        $set: {
            age: 24
        }
    }
)
```

### Example 2: Add a New Field

```javascript
db.query_operator_students.updateOne(
    { name: "Priya" },
    {
        $set: {
            city: "Chennai"
        }
    }
)
```

### Example 3: Update Multiple Fields

```javascript
db.query_operator_students.updateOne(
    { name: "Priya" },
    {
        $set: {
            age: 24,
            city: "Chennai",
            status: "Active"
        }
    }
)
```

Only the specified fields are modified.

---

## 7. Understanding Update Results

When an update operation executes, MongoDB returns information about the operation.

Example:

```javascript
db.query_operator_students.updateOne(
    { name: "UnknownStudent" },
    {
        $set: {
            age: 25
        }
    }
)
```

If no matching document is found, the result will typically look like:

```javascript
{
    acknowledged: true,
    matchedCount: 0,
    modifiedCount: 0
}
```

### Update Result Fields

| Field | Meaning |
|---|---|
| `acknowledged` | Whether MongoDB acknowledged the operation |
| `matchedCount` | Number of documents matching the filter |
| `modifiedCount` | Number of documents actually modified |

Important:

If a document matches but already contains the value being assigned, `matchedCount` can be 1 while `modifiedCount` is 0.

---

## 8. Upsert – Update or Insert

Upsert means:

- If a matching document exists, update it.
- If no matching document exists, insert a new document.

Enable it using:

```javascript
{ upsert: true }
```

### Example

```javascript
db.query_operator_students.updateOne(
    { name: "Suresh" },
    {
        $set: {
            age: 22,
            department: "IT",
            marks: 80
        }
    },
    { upsert: true }
)
```

If Suresh doesn't exist, MongoDB inserts a new document.

Upsert is supported by methods such as `updateOne()`, `updateMany()` and `replaceOne()`.

---

## 9. Difference Between Update Methods

| Feature | `updateOne()` | `updateMany()` | `replaceOne()` |
|---|---|---|---|
| Number of documents | First match only | All matches | First match only |
| Modifies specific fields | Yes, using update operators | Yes, using update operators | No, replaces document |
| Preserves other fields | Yes | Yes | No |
| Can create missing fields using `$set` | Yes | Yes | Replacement defines fields |
| Main use case | Update one student | Update all IT students | Replace one student's document |

---

## 10. Practical Exercises

Use `query_operator_students` for the following exercises.

1. Update Arun's age to 26 using `updateOne()`.
2. Update Priya's marks to 98.
3. Add `status: "Active"` to all ECE students using `updateMany()`.
4. Add `city: "Chennai"` to all IT students.
5. Update marks to 100 for all students whose marks are greater than 90.
6. Replace Karthik's entire document using `replaceOne()` with:
   - Name: Karthik
   - Age: 26
   - Department: IT
   - Marks: 80
   - Status: Active
7. Try updating a document using a name that doesn't exist and observe `matchedCount`.
8. Update two fields in the same document using `$set`.

**Note:** These exercises modify existing documents. Use a separate practice collection if you want to preserve the original sample data.

---

## 11. Interview Questions

### 1. What is the difference between `updateOne()` and `updateMany()`?

- `updateOne()` modifies the first matching document.
- `updateMany()` modifies all matching documents.

### 2. What is the difference between `updateOne()` and `replaceOne()`?

- `updateOne()` modifies specific fields using update operators.
- `replaceOne()` replaces the entire document, except its `_id`.

### 3. What is `$set`?

`$set` modifies an existing field or creates a new field if it doesn't exist.

### 4. Does `updateOne()` update all matching documents?

No. It updates only one matching document.

### 5. What happens if the filter doesn't match any document?

MongoDB returns `matchedCount: 0` and `modifiedCount: 0`, unless upsert is enabled.

### 6. Can we update multiple fields using `updateOne()`?

Yes.

```javascript
db.query_operator_students.updateOne(
    { name: "Arun" },
    {
        $set: {
            age: 25,
            marks: 95
        }
    }
)
```

### 7. Does `replaceOne()` remove old fields?

Yes. It replaces the document with the new replacement document, preserving the original `_id`.

### 8. What is upsert?

Upsert updates a matching document or inserts a new document if no match is found.

---

## 12. Key Takeaways

- Learned `updateOne()`.
- Learned `updateMany()`.
- Learned `replaceOne()`.
- Understood `$set`.
- Practiced updating existing fields.
- Practiced adding new fields.
- Understood `matchedCount` and `modifiedCount`.
- Learned the basics of upsert.
- Practiced updating documents using mongosh.

**Lesson 13 Completed – Update Documents in MongoDB.**
