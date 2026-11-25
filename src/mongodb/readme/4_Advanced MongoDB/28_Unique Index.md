# Lesson 28: Unique Index in MongoDB

## 1. What is a Unique Index?

A **Unique Index** ensures that the indexed field or combination of fields contains no duplicate values.

For example, in a users collection, every user should have a different email address.

MongoDB prevents inserting or updating a document if it violates the unique constraint.

## 2. Create a Unique Index

Syntax:

```javascript
db.collection.createIndex(
    { fieldName: 1 },
    { unique: true }
)
```

Example:

```javascript
use unique_index_practice

db.users.insertMany([
    { name: "Arun", email: "arun@gmail.com" },
    { name: "Priya", email: "priya@gmail.com" },
    { name: "Vijay", email: "vijay@gmail.com" }
])

db.users.createIndex(
    { email: 1 },
    { unique: true }
)
```

MongoDB now ensures that each email address is unique.

## 3. Test Duplicate Values

Try inserting another user with an existing email:

```javascript
db.users.insertOne({
    name: "Kumar",
    email: "arun@gmail.com"
})
```

MongoDB rejects the operation with an error similar to:

```text
E11000 duplicate key error
```

This means the unique index detected a duplicate value.

## 4. Normal Index vs Unique Index

| Normal Index | Unique Index |
|---|---|
| Improves query performance | Improves query performance and enforces uniqueness |
| Allows duplicate values | Prevents duplicate indexed values |
| Created without `unique: true` | Created with `unique: true` |

Example:

```javascript
// Normal index
db.users.createIndex({ email: 1 })

// Unique index
db.users.createIndex(
    { email: 1 },
    { unique: true }
)
```

## 5. Compound Unique Index

A compound unique index ensures that the **combination of indexed fields** is unique.

Example: A student should not enroll in the same course more than once.

```javascript
db.enrollments.createIndex(
    {
        studentId: 1,
        courseId: 1
    },
    {
        unique: true
    }
)
```

These records are allowed:

```javascript
{ studentId: 101, courseId: 501 }
{ studentId: 101, courseId: 502 }
{ studentId: 102, courseId: 501 }
```

This record is rejected because the combination already exists:

```javascript
{ studentId: 101, courseId: 501 }
```

**Important:** This does not make `studentId` or `courseId` individually unique. Only their combination must be unique.

## 6. Unique Index and Missing or Null Fields

For a regular single-field unique index:

```javascript
db.users.createIndex(
    { email: 1 },
    { unique: true }
)
```

MongoDB indexes a missing field as a null index entry.

Therefore, only one document can have a missing email field, and only one can have an explicit `null` email value in that index.

A unique index does not make a field mandatory.

Use schema validation with `required` when a field must always be present.

## 7. Sparse Unique Index

A sparse index skips documents that do not contain the indexed field.

Example:

```javascript
db.users.createIndex(
    { email: 1 },
    {
        unique: true,
        sparse: true
    }
)
```

Behaviour:

- Multiple documents can have no email field.
- Existing email values must be unique.
- An explicit `null` value is still indexed.

Use this when the field is optional and documents without the field should not participate in the index.

## 8. Partial Unique Index

A partial unique index applies uniqueness only to documents matching a specified filter.

Example:

```javascript
db.users.createIndex(
    { email: 1 },
    {
        unique: true,
        partialFilterExpression: {
            email: { $type: "string" }
        }
    }
)
```

This means:

- Documents with string email values must have unique emails.
- Documents without an email field are excluded.
- Documents with `email: null` are also excluded.

Partial indexes are useful when uniqueness should apply only to a particular group of documents.

## 9. Case-Insensitive Unique Index

By default, MongoDB treats strings with different letter cases as different values.

For example:

```text
arun@gmail.com
ARUN@gmail.com
```

To enforce case-insensitive uniqueness, use collation:

```javascript
db.users.createIndex(
    { email: 1 },
    {
        unique: true,
        collation: {
            locale: "en",
            strength: 2
        }
    }
)
```

Queries that need to use this collation should specify the matching collation:

```javascript
db.users.find({
    email: "ARUN@gmail.com"
}).collation({
    locale: "en",
    strength: 2
})
```

**Note:** Collation handles case-insensitive comparison. It does not automatically remove spaces or normalize email addresses.

## 10. Finding Duplicate Values Before Creating a Unique Index

If duplicate values already exist, MongoDB cannot create a unique index on that field.

First, identify duplicates using aggregation:

```javascript
db.users.aggregate([
    {
        $group: {
            _id: "$email",
            count: {
                $sum: 1
            },
            users: {
                $push: "$name"
            }
        }
    },
    {
        $match: {
            count: {
                $gt: 1
            }
        }
    }
])
```

Explanation:

- `$group`: Groups documents by email.
- `_id: "$email"`: Uses email as the grouping key.
- `$sum: 1`: Counts documents in each group.
- `$push`: Collects the names in each group.
- `$match`: Returns only groups with more than one document.

After identifying and resolving duplicates, create the unique index.

## 11. View and Delete Indexes

View all indexes:

```javascript
db.users.getIndexes()
```

Delete a particular index:

```javascript
db.users.dropIndex("email_1")
```

Delete all removable indexes:

```javascript
db.users.dropIndexes()
```

MongoDB does not allow dropping the default `_id` index while the collection exists.

## 12. Real-World Use Cases

| Collection | Field or Combination | Purpose |
|---|---|---|
| users | email | Prevent duplicate accounts |
| employees | employeeCode | Unique employee identification |
| products | sku | Prevent duplicate product codes |
| students | admissionNumber | Unique student registration |
| enrollments | studentId + courseId | Prevent duplicate enrollment |
| payments | paymentReference | Prevent duplicate payment references |

## 13. Important Concepts

- A unique index prevents duplicate indexed values.
- A compound unique index enforces uniqueness on a combination of fields.
- A regular unique index has special behaviour for missing and null values.
- Sparse indexes exclude documents missing the indexed field.
- Partial indexes apply only to documents matching their filter.
- Collation can provide case-insensitive uniqueness.
- Existing duplicate data must be resolved before creating a unique index.
- Unique indexes protect against concurrent duplicate inserts, unlike an application-only check.

## 14. Practical Exercise

Create a database:

```javascript
use student_management
```

Create a users collection:

```javascript
db.users.insertMany([
    {
        name: "Arun",
        email: "arun@gmail.com",
        employeeCode: "EMP101"
    },
    {
        name: "Priya",
        email: "priya@gmail.com",
        employeeCode: "EMP102"
    },
    {
        name: "Vijay",
        email: "vijay@gmail.com",
        employeeCode: "EMP103"
    }
])
```

Complete these tasks:

1. Create a unique index on `email`.
2. Try inserting a duplicate email.
3. Create a unique index on `employeeCode`.
4. Create an `enrollments` collection.
5. Create a compound unique index on `studentId` and `courseId`.
6. Insert two different student-course combinations.
7. Try inserting the same combination again.
8. Identify duplicate emails using aggregation.
9. View all indexes using `getIndexes()`.
10. Drop the unique email index and verify the result.

## 15. Interview Questions

**1. What is a unique index in MongoDB?**

An index that prevents duplicate values in the indexed field or combination of fields.

**2. What happens when we insert a duplicate value?**

MongoDB rejects the operation with an `E11000 duplicate key error`.

**3. What is the difference between a normal index and a unique index?**

A normal index allows duplicates, whereas a unique index prevents them.

**4. What is a compound unique index?**

It enforces uniqueness on the combination of multiple indexed fields.

**5. Can a unique index contain multiple documents with a missing field?**

Not with a regular, non-sparse single-field unique index. Missing fields are indexed as null entries. A sparse or suitable partial unique index can exclude missing fields.

**6. What is a sparse unique index?**

A unique index that skips documents where the indexed field is missing.

**7. What is a partial unique index?**

An index that enforces uniqueness only for documents matching a specified filter.

**8. Can we create a unique index when duplicate values already exist?**

No. We must resolve the duplicates first.

**9. How can we create a case-insensitive unique index?**

Use a unique index with an appropriate collation, such as `strength: 2`.

**10. Why is a unique index better than checking duplicates in application code?**

An application-level check can have race conditions when multiple requests arrive simultaneously. A unique index enforces the constraint inside MongoDB.

## 16. Lesson 28 – Summary

In this lesson, we learned:

- Unique indexes and duplicate prevention.
- Normal index vs unique index.
- Compound unique indexes.
- Missing and null field behaviour.
- Sparse and partial unique indexes.
- Case-insensitive unique indexes using collation.
- Finding duplicates using aggregation.
- Viewing and dropping indexes.
- Real-world use cases and practical exercises.

**Lesson 28 Completed: Unique Index in MongoDB**