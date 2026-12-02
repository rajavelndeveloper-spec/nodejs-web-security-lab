# Lesson 34 – Advanced Aggregation Pipeline Techniques in MongoDB

## 1. Introduction

Advanced aggregation stages help perform complex data processing, reporting, analytics, and transformations in MongoDB.

In this lesson, we covered:

1. `$bucket`
2. `$bucketAuto`
3. `$facet`
4. `$sortByCount`
5. `$set`
6. `$replaceRoot`
7. `$replaceWith`
8. `$sample`
9. `$unionWith`
10. `$out`
11. `$merge`
12. `$graphLookup`

These stages are useful when building production applications, dashboards, reporting systems, and analytics APIs.

---

## 2. `$bucket` – Group Documents into Specific Ranges

### Definition

`$bucket` groups documents into predefined ranges based on a specified field.

### Syntax

```javascript
{
  $bucket: {
    groupBy: "$amount",
    boundaries: [0, 300, 700, 2000],
    default: "Other",
    output: {
      count: { $sum: 1 },
      totalAmount: { $sum: "$amount" }
    }
  }
}
```

### Practical Example

```javascript
db.advanced_expenses.aggregate([
  {
    $bucket: {
      groupBy: "$amount",
      boundaries: [0, 300, 700, 2000],
      default: "Other",
      output: {
        count: { $sum: 1 },
        totalAmount: { $sum: "$amount" }
      }
    }
  }
])
```

### Important Points

- `groupBy` specifies the field used for grouping.
- `boundaries` defines the bucket ranges.
- `default` handles values outside the defined boundaries.
- `output` specifies the calculations.
- Lower boundaries are inclusive and upper boundaries are exclusive.

### Real-world Usage

- Expense range classification.
- Customer spending categories.
- Product price ranges.
- Employee salary ranges.

---

## 3. `$bucketAuto` – Automatically Create Ranges

### Definition

`$bucketAuto` automatically calculates bucket boundaries based on the input data.

### Example

```javascript
db.advanced_expenses.aggregate([
  {
    $bucketAuto: {
      groupBy: "$amount",
      buckets: 3,
      output: {
        count: { $sum: 1 },
        totalAmount: { $sum: "$amount" }
      }
    }
  }
])
```

### Important Points

- `groupBy` specifies the field.
- `buckets` specifies the approximate number of groups.
- MongoDB calculates the boundaries automatically.
- Documents are distributed across buckets with approximately equal counts where possible.

### `$bucket` vs `$bucketAuto`

| `$bucket` | `$bucketAuto` |
|---|---|
| Manually defined boundaries | Automatically calculated boundaries |
| Fixed business ranges | Data-driven ranges |
| Useful for predefined categories | Useful for exploratory analytics |

---

## 4. `$facet` – Execute Multiple Pipelines Together

### Definition

`$facet` allows multiple independent aggregation pipelines to process the same input documents.

### Why Do We Need It?

Suppose an Expense Tracker dashboard needs:

- Total expense summary.
- Category-wise expense breakdown.
- Status-wise expense count.

Instead of executing three separate aggregation queries, `$facet` can produce all three results in one aggregation command.

### Example

```javascript
db.advanced_expenses.aggregate([
  {
    $facet: {
      summary: [
        {
          $group: {
            _id: null,
            totalExpenses: { $sum: 1 },
            totalAmount: { $sum: "$amount" }
          }
        }
      ],

      categoryBreakdown: [
        {
          $group: {
            _id: "$category",
            totalAmount: { $sum: "$amount" }
          }
        },
        {
          $sort: { totalAmount: -1 }
        }
      ],

      statusCount: [
        {
          $group: {
            _id: "$status",
            count: { $sum: 1 }
          }
        }
      ]
    }
  }
])
```

### How It Works

1. MongoDB passes the input documents to `$facet`.
2. Each named pipeline processes the same input independently.
3. Each pipeline produces its own result array.
4. All results are returned together in one output document.

### Important Points

- Each facet has an independent pipeline.
- Results are returned as arrays.
- `$facet` is useful for dashboard APIs.
- It has memory and output-document size limits.
- It does not automatically make every aggregation faster.

### Real-world Usage

- Dashboard statistics.
- Product filtering and category counts.
- Pagination with total count.
- Analytics reports.

---

## 5. `$sortByCount` – Group and Count Documents

### Definition

`$sortByCount` groups documents by an expression, counts documents in each group, and sorts the groups by count in descending order.

### Example

```javascript
db.advanced_expenses.aggregate([
  {
    $sortByCount: "$category"
  }
])
```

### Equivalent Pipeline

```javascript
db.advanced_expenses.aggregate([
  {
    $group: {
      _id: "$category",
      count: { $sum: 1 }
    }
  },
  {
    $sort: {
      count: -1
    }
  }
])
```

### Real-world Usage

- Most frequently purchased categories.
- Most common expense categories.
- Number of orders by status.
- Most visited pages.

---

## 6. `$set` – Add or Modify Fields in Aggregation

### Definition

`$set` is an aggregation stage used to add new fields or replace existing fields in pipeline documents.

It is an alias of `$addFields`.

### Example

```javascript
db.advanced_expenses.aggregate([
  {
    $set: {
      tax: {
        $multiply: ["$amount", 0.05]
      },
      totalWithTax: {
        $multiply: ["$amount", 1.05]
      }
    }
  }
])
```

### Important Points

- Adds new fields.
- Can replace existing fields.
- Does not modify source documents by itself.
- `$set` and `$addFields` have the same aggregation-stage functionality.

### Aggregation `$set` vs Update `$set`

| Aggregation `$set` | Update `$set` |
|---|---|
| Aggregation stage | Update operator |
| Modifies pipeline output | Modifies stored documents |
| Does not persist by itself | Persists changes |

---

## 7. `$replaceRoot` and `$replaceWith`

### Definition

These stages replace the entire current document with another document or embedded object.

### Sample Document

```javascript
{
  _id: 1,
  name: "Arun",
  details: {
    city: "Chennai",
    department: "IT"
  }
}
```

### Using `$replaceRoot`

```javascript
db.employees.aggregate([
  {
    $replaceRoot: {
      newRoot: "$details"
    }
  }
])
```

### Using `$replaceWith`

```javascript
db.employees.aggregate([
  {
    $replaceWith: "$details"
  }
])
```

### Output

```javascript
{
  city: "Chennai",
  department: "IT"
}
```

### Important Points

- Both stages replace the current document root.
- `$replaceWith` is an alternative to `$replaceRoot`.
- The replacement value must resolve to a document.
- Missing, null, or non-object replacement values can cause errors.

### Real-world Usage

- Transforming nested API response data.
- Flattening embedded documents.
- Restructuring data for reporting.

---

## 8. `$sample` – Retrieve Random Documents

### Definition

`$sample` randomly selects a specified number of documents from the input.

### Example

```javascript
db.advanced_expenses.aggregate([
  {
    $sample: {
      size: 2
    }
  }
])
```

### Real-world Usage

- Display random products.
- Select random examination questions.
- Choose random users for surveys.
- Generate sample datasets for testing.

The returned documents may differ each time the query runs.

---

## 9. `$unionWith` – Combine Documents from Collections

### Definition

`$unionWith` combines the results from another collection with the current aggregation pipeline.

It is similar to SQL `UNION ALL`.

### Example

```javascript
db.advanced_expenses.aggregate([
  {
    $unionWith: {
      coll: "archived_expenses"
    }
  }
])
```

### Example with an Additional Pipeline

```javascript
db.advanced_expenses.aggregate([
  {
    $unionWith: {
      coll: "archived_expenses",
      pipeline: [
        {
          $match: {
            status: "completed"
          }
        }
      ]
    }
  }
])
```

### Important Points

- Combines results from multiple collections.
- Does not automatically remove duplicate documents.
- Does not automatically sort the combined results.
- Collections should ideally have compatible document structures.

### Real-world Usage

- Combining current and archived transactions.
- Combining historical and current order records.
- Generating consolidated reports.

---

## 10. `$out` – Save Aggregation Results

### Definition

`$out` writes the final aggregation results into a specified collection.

### Example

```javascript
db.advanced_expenses.aggregate([
  {
    $group: {
      _id: "$category",
      totalAmount: {
        $sum: "$amount"
      }
    }
  },
  {
    $out: "expense_category_reports"
  }
])
```

### Verify Results

```javascript
db.expense_category_reports.find()
```

### Important Points

- `$out` must be the final pipeline stage.
- Creates the output collection if it does not exist.
- Replaces the contents of an existing output collection.
- Does not modify the source collection.
- Use carefully with important existing data.

### Real-world Usage

- Generating daily reports.
- Storing precomputed analytics.
- Creating reporting collections.

---

## 11. `$merge` – Save or Update Aggregation Results

### Definition

`$merge` writes aggregation results into another collection and allows control over matching and non-matching documents.

### Example

```javascript
db.advanced_expenses.aggregate([
  {
    $group: {
      _id: "$category",
      totalAmount: {
        $sum: "$amount"
      },
      expenseCount: {
        $sum: 1
      }
    }
  },
  {
    $merge: {
      into: "expense_category_reports",
      on: "_id",
      whenMatched: "replace",
      whenNotMatched: "insert"
    }
  }
])
```

### Important Options

| Option | Description |
|---|---|
| `into` | Target collection |
| `on` | Field used to identify matching documents |
| `whenMatched` | Action when a matching document exists |
| `whenNotMatched` | Action when no matching document exists |

### `whenMatched` Options

- `replace` – replace the existing document.
- `merge` – merge fields into the existing document.
- `keepExisting` – retain the existing document.
- `fail` – stop if a matching document exists.

### `whenNotMatched` Options

- `insert` – insert the new document.
- `discard` – ignore the new document.
- `fail` – stop if no matching document exists.

### `$out` vs `$merge`

| `$out` | `$merge` |
|---|---|
| Replaces output collection contents | Can update matching documents |
| Simpler output generation | More control over writes |
| Existing output data is replaced | Existing data can be preserved or updated |
| Must be final stage | Must be final stage |

### Real-world Usage

- Updating daily expense reports.
- Maintaining analytics collections.
- Storing precomputed summaries.

---

## 12. `$graphLookup` – Recursive Relationship Lookup

### Definition

`$graphLookup` performs recursive searches across documents to find related documents.

### Sample Employee Collection

```javascript
db.employees.insertMany([
  { _id: 1, name: "CEO", reportsTo: null },
  { _id: 2, name: "Manager A", reportsTo: 1 },
  { _id: 3, name: "Manager B", reportsTo: 1 },
  { _id: 4, name: "Employee 1", reportsTo: 2 },
  { _id: 5, name: "Employee 2", reportsTo: 2 },
  { _id: 6, name: "Employee 3", reportsTo: 3 }
])
```

### Aggregation Example

```javascript
db.employees.aggregate([
  {
    $match: {
      _id: 1
    }
  },
  {
    $graphLookup: {
      from: "employees",
      startWith: "$_id",
      connectFromField: "_id",
      connectToField: "reportsTo",
      as: "allSubordinates",
      depthField: "level"
    }
  }
])
```

### Important Fields

| Field | Description |
|---|---|
| `from` | Collection to search |
| `startWith` | Starting value |
| `connectFromField` | Field followed during recursion |
| `connectToField` | Field matched during recursion |
| `as` | Output array field |
| `depthField` | Recursion depth field |

### Real-world Usage

- Employee reporting hierarchies.
- Category and subcategory trees.
- Product category relationships.
- Dependency relationships.

Use `$graphLookup` carefully with large hierarchies because recursive searches can be expensive.

---

## 13. Quick Reference

| Stage | Purpose |
|---|---|
| `$bucket` | Group documents into predefined ranges |
| `$bucketAuto` | Automatically calculate ranges |
| `$facet` | Execute multiple pipelines together |
| `$sortByCount` | Group, count and sort |
| `$set` | Add or modify pipeline fields |
| `$replaceRoot` | Replace the root document |
| `$replaceWith` | Alternative to `$replaceRoot` |
| `$sample` | Retrieve random documents |
| `$unionWith` | Combine collection results |
| `$out` | Save results by replacing output collection |
| `$merge` | Save or update matching results |
| `$graphLookup` | Perform recursive relationship lookup |

---

## 14. Practical Exercises

### Exercise 1 – Expense Range Classification

Use `$bucket` to group expenses:

- ₹0–299: Low
- ₹300–699: Medium
- ₹700–1999: High

Display the expense count and total amount for each range.

### Exercise 2 – Dashboard Using `$facet`

Create one aggregation query that returns:

- Total expense count and amount.
- Category-wise expense totals.
- Status-wise expense counts.
- Top three expenses by amount.

### Exercise 3 – Category Statistics

Use `$sortByCount` to find which expense category has the most documents.

### Exercise 4 – Combine Collections

Create an `archived_expenses` collection with at least three documents. Use `$unionWith` to combine current and archived expenses.

### Exercise 5 – Save Reports

Use `$group` and `$merge` to generate category-wise reports in `expense_category_reports`.

Run the aggregation again and verify that matching category documents are updated rather than creating duplicate category documents.

### Exercise 6 – Employee Hierarchy

Create the employee hierarchy using the sample employee collection. Retrieve all subordinates of the CEO using `$graphLookup`.

---

## 15. Interview Questions

1. What is the difference between `$bucket` and `$bucketAuto`?
2. What is `$facet`, and where would you use it?
3. What is the difference between `$sortByCount` and `$group`?
4. What is the difference between `$set` and `$addFields`?
5. What is the difference between `$replaceRoot` and `$replaceWith`?
6. What is the difference between `$out` and `$merge`?
7. How does `$unionWith` work?
8. What is `$graphLookup`, and where is it useful?
9. Does `$unionWith` automatically remove duplicate documents?
10. Why should `$out` be used carefully on an existing collection?

---

## 16. Key Takeaways

- `$bucket` and `$bucketAuto` are used for range-based grouping.
- `$facet` executes multiple independent aggregation pipelines.
- `$sortByCount` simplifies grouping and counting.
- `$set` and `$addFields` add or modify pipeline fields.
- `$replaceRoot` and `$replaceWith` restructure documents.
- `$sample` retrieves random documents.
- `$unionWith` combines documents from multiple collections.
- `$out` and `$merge` persist aggregation results.
- `$graphLookup` handles recursive relationships.

**Lesson 34 completed – Advanced Aggregation Pipeline Techniques in MongoDB.**

**Next Lesson: Lesson 35 – MongoDB Transactions.**