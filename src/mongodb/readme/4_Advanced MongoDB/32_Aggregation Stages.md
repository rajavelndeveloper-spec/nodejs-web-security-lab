# Lesson 32: Aggregation Stages in MongoDB

## 1. What is an Aggregation Stage?

An **aggregation stage** is an individual operation inside an aggregation pipeline.

Each stage performs a specific task, such as:

- Filtering documents.
- Selecting fields.
- Sorting results.
- Grouping documents.
- Calculating totals.
- Limiting results.
- Skipping results.
- Joining collections.

Example:

```javascript
db.expenses.aggregate([
    { $match: { status: "completed" } },
    { $group: { _id: "$category", total: { $sum: "$amount" } } },
    { $sort: { total: -1 } }
])
```

This pipeline has three stages:

1. `$match` – filters completed expenses.
2. `$group` – calculates totals by category.
3. `$sort` – sorts totals from highest to lowest.

## 2. Prepare the Dataset

Continue using the `expenses` collection from Lesson 31.

```javascript
use student_management

db.expenses.find()
```

Our sample records:

| Title | Category | Amount | User | Status |
|---|---|---:|---|---|
| Lunch | Food | 200 | Arun | completed |
| Bus Ticket | Travel | 500 | Arun | completed |
| Dinner | Food | 300 | Priya | completed |
| Shopping | Shopping | 1000 | Arun | pending |
| Train Ticket | Travel | 200 | Priya | completed |
| Groceries | Food | 700 | Arun | completed |

## 3. `$match` – Filter Documents

**Definition:** `$match` filters documents based on specified conditions.

It is similar to SQL's `WHERE` clause.

Example:

```javascript
db.expenses.aggregate([
    {
        $match: {
            status: "completed"
        }
    }
])
```

Multiple conditions:

```javascript
db.expenses.aggregate([
    {
        $match: {
            status: "completed",
            category: "Food"
        }
    }
])
```

Using comparison operators:

```javascript
db.expenses.aggregate([
    {
        $match: {
            amount: { $gt: 300 }
        }
    }
])
```

## 4. `$project` – Select or Reshape Fields

**Definition:** `$project` controls which fields appear in the output and can create calculated fields.

It is conceptually similar to SQL's `SELECT`.

Example:

```javascript
db.expenses.aggregate([
    {
        $project: {
            title: 1,
            category: 1,
            amount: 1,
            _id: 0
        }
    }
])
```

### Create calculated fields

Calculate a 10% service charge:

```javascript
db.expenses.aggregate([
    {
        $project: {
            title: 1,
            amount: 1,
            serviceCharge: {
                $multiply: ["$amount", 0.10]
            },
            totalAmount: {
                $multiply: ["$amount", 1.10]
            }
        }
    }
])
```

For a Lunch expense of 200:

- Original amount: 200.
- Service charge: 20.
- Total amount: 220.

**Important:** `$project` shapes the aggregation output. It does not update the original documents.

## 5. `$sort` – Sort Documents

**Definition:** `$sort` arranges documents in ascending or descending order.

- `1` – Ascending order.
- `-1` – Descending order.

Example:

```javascript
db.expenses.aggregate([
    {
        $sort: {
            amount: -1
        }
    }
])
```

Multi-field sorting:

```javascript
db.expenses.aggregate([
    {
        $sort: {
            category: 1,
            amount: -1
        }
    }
])
```

SQL equivalent:

```sql
SELECT *
FROM expenses
ORDER BY category ASC, amount DESC;
```

## 6. `$limit` – Limit Results

**Definition:** `$limit` restricts the number of documents passed to the next stage.

Example – get the top three expenses:

```javascript
db.expenses.aggregate([
    {
        $sort: {
            amount: -1
        }
    },
    {
        $limit: 3
    }
])
```

SQL equivalent:

```sql
SELECT *
FROM expenses
ORDER BY amount DESC
LIMIT 3;
```

## 7. `$skip` – Skip Documents

**Definition:** `$skip` skips a specified number of documents before passing the remaining documents to the next stage.

Example:

```javascript
db.expenses.aggregate([
    {
        $sort: {
            amount: -1
        }
    },
    {
        $skip: 2
    }
])
```

### `$skip` and `$limit` for pagination

Example – page 2 with three expenses per page:

```javascript
const page = 2;
const pageSize = 3;

db.expenses.aggregate([
    {
        $sort: {
            amount: -1,
            _id: 1
        }
    },
    {
        $skip: (page - 1) * pageSize
    },
    {
        $limit: pageSize
    }
])
```

Explanation:

- Page 1 skips 0 documents.
- Page 2 skips 3 documents.
- Page 3 skips 6 documents.

This is a common pagination pattern in backend applications.

## 8. `$addFields` – Add New Fields

**Definition:** `$addFields` adds new fields to existing documents or overwrites existing fields.

Example:

```javascript
db.expenses.aggregate([
    {
        $addFields: {
            tax: {
                $multiply: ["$amount", 0.05]
            }
        }
    }
])
```

Calculate multiple fields:

```javascript
db.expenses.aggregate([
    {
        $addFields: {
            tax: {
                $multiply: ["$amount", 0.05]
            },
            totalAmount: {
                $multiply: ["$amount", 1.05]
            }
        }
    }
])
```

**Important:** `$addFields` does not update the original collection. It only changes documents flowing through the pipeline.

## 9. `$unset` – Remove Fields from Aggregation Output

**Definition:** `$unset` removes one or more fields from documents flowing through the aggregation pipeline.

Example:

```javascript
db.expenses.aggregate([
    {
        $unset: ["status", "user"]
    }
])
```

You can also use a string:

```javascript
db.expenses.aggregate([
    {
        $unset: "status"
    }
])
```

**Important:** `$unset` in an aggregation pipeline does not delete fields from the original collection.

## 10. `$count` – Count Documents

**Definition:** `$count` counts the number of documents that reach that stage.

Example – count all expenses:

```javascript
db.expenses.aggregate([
    {
        $count: "totalExpenses"
    }
])
```

Expected result:

```javascript
{
    totalExpenses: 6
}
```

Count only completed expenses:

```javascript
db.expenses.aggregate([
    {
        $match: {
            status: "completed"
        }
    },
    {
        $count: "completedExpenses"
    }
])
```

Expected result:

```javascript
{
    completedExpenses: 5
}
```

## 11. `$unwind` – Deconstruct Arrays

**Definition:** `$unwind` converts an array field into multiple documents, producing one document for each array element.

Example order document:

```javascript
{
    orderId: 101,
    customer: "Arun",
    items: [
        { product: "Laptop", quantity: 1 },
        { product: "Mouse", quantity: 2 },
        { product: "Keyboard", quantity: 1 }
    ]
}
```

Run:

```javascript
db.orders.aggregate([
    {
        $unwind: "$items"
    }
])
```

The output contains three documents, one for each item.

### Why is `$unwind` useful?

Calculate the total quantity sold for each product:

```javascript
db.orders.aggregate([
    {
        $unwind: "$items"
    },
    {
        $group: {
            _id: "$items.product",
            totalQuantity: {
                $sum: "$items.quantity"
            }
        }
    }
])
```

Real-world use cases:

- Product sales reports.
- Order item analytics.
- Employee skills analysis.
- Analysing arrays of embedded documents.

**Important:** By default, `$unwind` does not output documents when the array is missing, null or empty.

You can retain those documents using:

```javascript
db.orders.aggregate([
    {
        $unwind: {
            path: "$items",
            preserveNullAndEmptyArrays: true
        }
    }
])
```

## 12. `$lookup` – Join Collections

**Definition:** `$lookup` combines documents from another collection using a matching field.

It is similar to a SQL `LEFT OUTER JOIN`.

Create a customers collection:

```javascript
db.customers.insertMany([
    {
        _id: 1,
        name: "Arun"
    },
    {
        _id: 2,
        name: "Priya"
    }
])
```

Create an orders collection:

```javascript
db.orders.insertMany([
    {
        orderId: 101,
        customerId: 1,
        amount: 2000
    },
    {
        orderId: 102,
        customerId: 2,
        amount: 3000
    },
    {
        orderId: 103,
        customerId: 1,
        amount: 1500
    }
])
```

Join orders with customers:

```javascript
db.orders.aggregate([
    {
        $lookup: {
            from: "customers",
            localField: "customerId",
            foreignField: "_id",
            as: "customerDetails"
        }
    }
])
```

### Understand the fields

| Field | Meaning |
|---|---|
| `from` | Collection to join |
| `localField` | Field in the current collection |
| `foreignField` | Matching field in the other collection |
| `as` | Name of the resulting array field |

The matching customer documents are placed inside `customerDetails`.

**Important:** `$lookup` returns an array, even when only one customer matches.

Use `$unwind` to convert that array into an individual object:

```javascript
db.orders.aggregate([
    {
        $lookup: {
            from: "customers",
            localField: "customerId",
            foreignField: "_id",
            as: "customerDetails"
        }
    },
    {
        $unwind: "$customerDetails"
    }
])
```

## 13. Important Aggregation Stages – Quick Reference

| Stage | Purpose | SQL concept |
|---|---|---|
| `$match` | Filter documents | `WHERE` |
| `$project` | Select or reshape fields | `SELECT` |
| `$sort` | Sort documents | `ORDER BY` |
| `$limit` | Limit results | `LIMIT` |
| `$skip` | Skip documents | `OFFSET` |
| `$group` | Group and calculate | `GROUP BY` |
| `$addFields` | Add calculated fields | Calculated columns |
| `$unset` | Remove fields | Excluding columns |
| `$count` | Count documents | `COUNT()` |
| `$unwind` | Expand array elements | Similar to expanding rows |
| `$lookup` | Join collections | `LEFT JOIN` |

## 14. Real-World Example – Expense Tracker Report

### Requirement

- Only completed expenses.
- Group by category.
- Calculate total expense.
- Count the number of expenses.
- Sort from highest to lowest.
- Display only the top two categories.

```javascript
db.expenses.aggregate([
    {
        $match: {
            status: "completed"
        }
    },
    {
        $group: {
            _id: "$category",
            totalExpense: {
                $sum: "$amount"
            },
            expenseCount: {
                $sum: 1
            }
        }
    },
    {
        $sort: {
            totalExpense: -1
        }
    },
    {
        $limit: 2
    },
    {
        $project: {
            _id: 0,
            category: "$_id",
            totalExpense: 1,
            expenseCount: 1
        }
    }
])
```

Expected result:

```javascript
[
    {
        category: "Food",
        totalExpense: 1200,
        expenseCount: 3
    },
    {
        category: "Travel",
        totalExpense: 700,
        expenseCount: 2
    }
]
```

This is an example of how MongoDB aggregation can generate dashboard-ready data.

## 15. How Aggregation Works Internally

At a high level, MongoDB processes documents through the pipeline in sequence.

Example:

```javascript
db.expenses.aggregate([
    { $match: { status: "completed" } },
    { $group: { _id: "$category", total: { $sum: "$amount" } } },
    { $sort: { total: -1 } }
])
```

Processing flow:

1. MongoDB reads documents from the collection.
2. `$match` filters out pending expenses.
3. `$group` groups the remaining documents by category.
4. `$sort` arranges the grouped results.
5. MongoDB returns the final results through a cursor.

### Aggregation performance tips

- Put selective `$match` stages early when possible.
- Create indexes on frequently filtered fields.
- Use `$project` when reducing unnecessary fields is beneficial.
- Avoid unnecessarily expanding large arrays using `$unwind`.
- Use `$limit` when you only need a limited number of results.
- Use `explain()` to investigate query performance.

Example:

```javascript
db.expenses.explain("executionStats").aggregate([
    {
        $match: {
            status: "completed"
        }
    }
])
```

## 16. Practical Exercise

Use the `expenses` collection and complete these tasks.

### Beginner exercises

1. Display only completed expenses using `$match`.
2. Display only `title`, `category` and `amount` using `$project`.
3. Sort expenses by amount in descending order.
4. Display the top three expenses using `$limit`.
5. Skip the first two expenses using `$skip`.

### Intermediate exercises

6. Add a `tax` field calculated as 5% of the amount using `$addFields`.
7. Remove the `status` field using `$unset`.
8. Count all completed expenses using `$count`.
9. Calculate total expenses for each category using `$group`.
10. Calculate total expenses for each user.

### Advanced practice

11. Create an `orders` collection with an array of products.
12. Use `$unwind` to separate order items.
13. Calculate the total quantity sold for each product.
14. Create a `customers` collection.
15. Use `$lookup` to join orders with customers.

## 17. Interview Questions

**1. What is an aggregation stage?**

An individual operation in an aggregation pipeline that processes documents.

**2. What is the purpose of `$match`?**

It filters documents based on specified conditions.

**3. What is the difference between `$project` and `$addFields`?**

`$project` controls the output fields and can reshape documents. `$addFields` adds or overwrites fields while retaining other existing fields.

**4. What is `$unwind`?**

It converts an array field into multiple documents, one for each array element.

**5. What is `$lookup`?**

It joins documents from another collection based on matching fields.

**6. What is the difference between `$skip` and `$limit`?**

`$skip` ignores a specified number of documents, whereas `$limit` restricts the number of documents passed forward.

**7. What does `$count` do?**

It counts the documents reaching that pipeline stage.

**8. Does `$addFields` modify the original collection?**

No. It modifies documents flowing through the aggregation pipeline.

**9. What is the SQL equivalent of `$lookup`?**

It is similar to SQL `LEFT OUTER JOIN`.

**10. Why should `$match` generally be placed early in a pipeline?**

It reduces the number of documents processed by subsequent stages, which can improve performance.

## 18. Lesson 32 – Summary

In this lesson, we learned:

- What aggregation stages are and how they work.
- `$match` – filtering documents.
- `$project` – selecting and reshaping fields.
- `$sort` – sorting results.
- `$limit` and `$skip` – controlling result count and pagination.
- `$addFields` – creating calculated fields.
- `$unset` – removing fields from pipeline results.
- `$count` – counting documents.
- `$unwind` – expanding array elements.
- `$lookup` – joining collections.
- Combining multiple stages to build an Expense Tracker report.
- Aggregation performance basics and practical exercises.

**Lesson 32 Completed: Aggregation Stages in MongoDB**