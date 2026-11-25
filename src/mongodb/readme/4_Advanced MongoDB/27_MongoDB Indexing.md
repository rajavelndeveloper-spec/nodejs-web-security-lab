# Lesson 27 – MongoDB Indexing

## 1. What is Indexing?

An index is a special data structure that MongoDB maintains to make document retrieval faster.

Without an index, MongoDB may need to examine documents one by one to find matching records.

With an index, MongoDB can locate matching documents more efficiently.

**Example:**

```javascript
db.employees.find({
    email: "arun@example.com"
})
```

If the collection contains millions of documents, an appropriate index on `email` can improve query performance.

**Real-world comparison:**

- Without an index: Search a book page by page.
- With an index: Find the topic in the book's index and go directly to the relevant page.

## 2. How Does MongoDB Indexing Work?

MongoDB uses a B-tree-based index structure (more precisely, a B+ tree implementation in its storage engine).

An index stores indexed field values along with references to the corresponding documents.

**Example employee documents:**

```javascript
[
    {
        _id: 1,
        name: "Arun",
        email: "arun@example.com"
    },
    {
        _id: 2,
        name: "Priya",
        email: "priya@example.com"
    },
    {
        _id: 3,
        name: "Vijay",
        email: "vijay@example.com"
    }
]
```

When we create an index on `email`, MongoDB maintains an ordered index structure containing email values and references to their documents.

When we execute:

```javascript
db.employees.find({
    email: "priya@example.com"
})
```

MongoDB can use the index to locate the matching document instead of scanning every document.

## 3. Collection Scan vs Index Scan

### Collection Scan (`COLLSCAN`)

MongoDB examines documents in the collection to find matching records.

```javascript
db.employees.find({
    email: "arun@example.com"
})
```

If no suitable index exists, MongoDB may perform a collection scan.

### Index Scan (`IXSCAN`)

MongoDB uses an available index to find matching records.

```javascript
db.employees.createIndex({
    email: 1
})
```

Now MongoDB can use the email index for suitable queries.

**Important:** Having an index does not guarantee that MongoDB will use it. The query planner chooses a suitable execution plan based on the query and available indexes.

## 4. Creating an Index in MongoDB

MongoDB provides the `createIndex()` method to create indexes.

### Syntax

```javascript
db.collectionName.createIndex({
    fieldName: 1
})
```

- `1` means ascending index.
- `-1` means descending index.

### Step 1: Create a Database

```javascript
use indexing_practice
```

### Step 2: Insert Sample Employees

```javascript
db.employees.insertMany([
    {
        name: "Arun",
        age: 25,
        department: "IT",
        email: "arun@example.com",
        salary: 50000
    },
    {
        name: "Priya",
        age: 28,
        department: "HR",
        email: "priya@example.com",
        salary: 45000
    },
    {
        name: "Vijay",
        age: 30,
        department: "IT",
        email: "vijay@example.com",
        salary: 60000
    },
    {
        name: "Divya",
        age: 24,
        department: "Finance",
        email: "divya@example.com",
        salary: 40000
    },
    {
        name: "Karthik",
        age: 32,
        department: "IT",
        email: "karthik@example.com",
        salary: 70000
    }
])
```

### Step 3: Check Existing Indexes

```javascript
db.employees.getIndexes()
```

MongoDB automatically creates an index on `_id`.

### Step 4: Create an Index on Email

```javascript
db.employees.createIndex({
    email: 1
})
```

Expected result:

```javascript
email_1
```

### Step 5: Query Using the Indexed Field

```javascript
db.employees.find({
    email: "arun@example.com"
})
```

MongoDB can use the email index to locate the matching employee.

## 5. Ascending vs Descending Index

MongoDB supports two index directions.

### Ascending Index

```javascript
db.employees.createIndex({
    age: 1
})
```

### Descending Index

```javascript
db.employees.createIndex({
    salary: -1
})
```

| Value | Meaning |
|---|---|
| `1` | Ascending order |
| `-1` | Descending order |

For a single-field index, MongoDB can generally scan the index in either direction.

The direction becomes especially important for compound indexes and sort patterns.

## 6. Checking Existing Indexes

Use `getIndexes()` to see all indexes in a collection.

```javascript
db.employees.getIndexes()
```

Example output:

```javascript
[
    {
        v: 2,
        key: {
            _id: 1
        },
        name: "_id_"
    },
    {
        v: 2,
        key: {
            email: 1
        },
        name: "email_1"
    },
    {
        v: 2,
        key: {
            age: 1
        },
        name: "age_1"
    }
]
```

This shows:

- `_id_`: Automatically created index.
- `email_1`: Index created on email.
- `age_1`: Index created on age.

## 7. Understanding `explain()`

We can use `explain()` to verify whether MongoDB uses an index.

### Example

```javascript
db.employees.find({
    email: "arun@example.com"
}).explain("executionStats")
```

This provides information about query execution.

### Important Fields

| Field | Meaning |
|---|---|
| `winningPlan` | Execution plan selected by MongoDB |
| `stage` | Execution stage, such as `COLLSCAN` or `IXSCAN` |
| `totalDocsExamined` | Number of documents examined |
| `totalKeysExamined` | Number of index keys examined |
| `nReturned` | Number of documents returned |

### Collection Scan

If no suitable index is available, the execution plan may contain:

```javascript
{
    stage: "COLLSCAN"
}
```

### Index Scan

If MongoDB uses the email index, the execution plan may contain:

```javascript
{
    stage: "IXSCAN",
    indexName: "email_1"
}
```

**Important:** The exact explain output can vary by MongoDB version and query plan. Check the winning plan and execution statistics rather than relying on one field alone.

## 8. Benefits of Indexing

1. **Faster Read Operations:** Helps retrieve matching documents efficiently.
2. **Faster Sorting:** Suitable indexes can help MongoDB return sorted results without an in-memory sort.
3. **Efficient Filtering:** Helps queries using indexed fields.
4. **Improved Query Performance:** Reduces unnecessary document examination for suitable queries.
5. **Efficient Range Queries:** Useful for `$gt`, `$lt`, `$gte`, and `$lte`.

Example:

```javascript
db.employees.find({
    age: {
        $gte: 25,
        $lte: 30
    }
})
```

An index on `age` can help MongoDB execute this range query efficiently.

## 9. Disadvantages of Indexing

1. **Storage:** Indexes consume additional disk space.
2. **Insert Overhead:** MongoDB must update relevant indexes when inserting documents.
3. **Update Overhead:** Changes to indexed fields may require index maintenance.
4. **Delete Overhead:** MongoDB must remove corresponding index entries.
5. **Memory Usage:** Frequently accessed indexes can consume RAM through the WiredTiger cache and operating-system caching.

**Important:** Creating indexes on every field is not a good practice.

Create indexes based on frequently executed queries and actual performance requirements.

## 10. Dropping an Index

Sometimes an index is no longer needed.

MongoDB provides `dropIndex()`.

### Drop an Index Using Its Name

```javascript
db.employees.dropIndex("email_1")
```

### Drop an Index Using Its Key

```javascript
db.employees.dropIndex({
    age: 1
})
```

### Drop All Indexes Except `_id`

```javascript
db.employees.dropIndexes()
```

**Important:** The default `_id` index cannot be dropped while the collection exists.

## 11. How to Decide Which Fields Need Indexes?

Consider an application with these employee queries:

```javascript
db.employees.find({
    email: "arun@example.com"
})
```

```javascript
db.employees.find({
    department: "IT"
})
```

```javascript
db.employees.find({
    age: {
        $gte: 25
    }
})
```

These fields may benefit from indexes if the queries are frequent and performance testing supports it.

```javascript
db.employees.createIndex({
    email: 1
})

db.employees.createIndex({
    department: 1
})

db.employees.createIndex({
    age: 1
})
```

Before creating indexes, consider:

- Query frequency.
- Number of matching documents.
- Selectivity of the field.
- Sorting requirements.
- Insert and update frequency.
- Existing indexes.

For example, a boolean field with only two possible values may not benefit much from an individual index if most queries match a large portion of the collection.

## 12. Practical Exercise – Employee Indexing

Use the `indexing_practice` database and `employees` collection.

### Tasks

1. Display all existing indexes.
2. Create an ascending index on `name`.
3. Create a descending index on `salary`.
4. Create an index on `department`.
5. Run queries using `email`, `age`, and `department`.
6. Use `explain("executionStats")` to inspect query execution.
7. Identify `COLLSCAN` and `IXSCAN` in execution plans.
8. Compare documents examined before and after creating an appropriate index.
9. Drop the index on `name`.
10. Display all indexes again.

## 13. Interview Questions

**1. What is indexing in MongoDB?**

Indexing is a technique that helps MongoDB retrieve documents efficiently without scanning the entire collection in suitable queries.

**2. What happens if we don't create an index?**

MongoDB may perform a collection scan (`COLLSCAN`) to find matching documents.

**3. What is `IXSCAN`?**

It is an execution stage where MongoDB scans an index to locate matching records.

**4. What is the default index in MongoDB?**

MongoDB automatically creates a unique index on the `_id` field.

**5. What is the difference between ascending and descending indexes?**

Ascending indexes use `1`, while descending indexes use `-1`.

**6. How do we create an index?**

Using `createIndex()`.

```javascript
db.employees.createIndex({
    email: 1
})
```

**7. How do we check existing indexes?**

Using `getIndexes()`.

**8. How do we delete an index?**

Using `dropIndex()` or `dropIndexes()`.

**9. What are the disadvantages of indexing?**

Indexes consume storage and add overhead to insert, update, and delete operations.

**10. How can we check whether MongoDB uses an index?**

Using `explain("executionStats")` and checking the winning execution plan.

## 14. Key Takeaways

- Indexing improves query performance.
- MongoDB uses B-tree-based index structures.
- `COLLSCAN` means collection scan.
- `IXSCAN` means index scan.
- MongoDB automatically creates an index on `_id`.
- `createIndex()` creates an index.
- `getIndexes()` displays existing indexes.
- `explain("executionStats")` helps analyze query performance.
- `dropIndex()` removes an individual index.
- Indexes improve read performance but add write and storage overhead.
- Create indexes based on actual query patterns.

---

**Status:** Covered MongoDB indexing fundamentals, B-tree-based index structures, collection scans, index scans, ascending and descending indexes, `createIndex()`, `getIndexes()`, `explain("executionStats")`, and index management.