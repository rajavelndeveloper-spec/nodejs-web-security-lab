# Lesson 31: Aggregation Framework in MongoDB

## 1. What is the Aggregation Framework?

The **Aggregation Framework** is a MongoDB feature used to process documents, perform calculations, group data, filter results and generate reports.

For example, in an Expense Tracker application, we may want to calculate:

- Total expenses.
- Total amount spent on each category.
- Highest expense.
- Average expense.
- Total expenses for each user.

MongoDB can perform these operations directly using aggregation instead of fetching all documents and calculating everything in Node.js.

### Real-world use cases

- Expense reports.
- E-commerce sales reports.
- Employee statistics.
- Monthly revenue calculations.
- Dashboard analytics.

## 2. What is an Aggregation Pipeline?

MongoDB aggregation works using a sequence of stages called an **Aggregation Pipeline**.

Each stage receives documents from the previous stage, processes them and passes the results to the next stage.

Example pipeline:

```text
Input Documents
      |
      v
   $match
(Filter documents)
      |
      v
   $group
(Group and calculate totals)
      |
      v
   $sort
(Sort results)
      |
      v
 Final Result
```

Some commonly used aggregation stages:

| Stage | Purpose |
|---|---|
| `$match` | Filters documents |
| `$group` | Groups documents and calculates values |
| `$sort` | Sorts documents |
| `$project` | Selects or reshapes fields |
| `$limit` | Limits the number of results |

## 3. Basic Aggregation Syntax

General syntax:

```javascript
db.collection.aggregate([
    {
        stage1: {}
    },
    {
        stage2: {}
    },
    {
        stage3: {}
    }
])
```

Example:

```javascript
db.products.aggregate([
    {
        $match: {
            category: "Electronics"
        }
    }
])
```

### Explanation

- `aggregate()` executes the aggregation pipeline.
- `[]` contains the pipeline stages.
- `$match` filters documents.
- Each stage processes the output from the previous stage.

## 4. Prepare a Practical Dataset

Create an expense collection:

```javascript
use student_management

db.expenses.insertMany([
    {
        title: "Lunch",
        category: "Food",
        amount: 200,
        user: "Arun",
        status: "completed"
    },
    {
        title: "Bus Ticket",
        category: "Travel",
        amount: 500,
        user: "Arun",
        status: "completed"
    },
    {
        title: "Dinner",
        category: "Food",
        amount: 300,
        user: "Priya",
        status: "completed"
    },
    {
        title: "Shopping",
        category: "Shopping",
        amount: 1000,
        user: "Arun",
        status: "pending"
    },
    {
        title: "Train Ticket",
        category: "Travel",
        amount: 200,
        user: "Priya",
        status: "completed"
    },
    {
        title: "Groceries",
        category: "Food",
        amount: 700,
        user: "Arun",
        status: "completed"
    }
])
```

Verify the records:

```javascript
db.expenses.find()
```

## 5. First Aggregation – Filter Documents Using `$match`

Suppose you want to retrieve only Food expenses.

Using `find()`:

```javascript
db.expenses.find({
    category: "Food"
})
```

Using aggregation:

```javascript
db.expenses.aggregate([
    {
        $match: {
            category: "Food"
        }
    }
])
```

Both return matching Food expense documents.

Aggregation becomes more useful when we combine filtering with grouping, calculations, sorting and other operations in one pipeline.

## 6. Calculate Total Expenses Using `$group`

Suppose you want to calculate the total amount spent by all users.

Use `$group` with `$sum`:

```javascript
db.expenses.aggregate([
    {
        $group: {
            _id: null,
            totalExpense: {
                $sum: "$amount"
            }
        }
    }
])
```

Expected result:

```javascript
{
    _id: null,
    totalExpense: 2900
}
```

### Explanation

- `$group`: Groups documents together.
- `_id: null`: Places all documents into one group.
- `$sum`: Adds the values together.
- `"$amount"`: Refers to the `amount` field in each document.

Why `_id: null`?

Because we don't want separate groups. We want one group containing all expenses.

## 7. Group Expenses by Category

Calculate the total amount spent in each category:

```javascript
db.expenses.aggregate([
    {
        $group: {
            _id: "$category",
            totalExpense: {
                $sum: "$amount"
            }
        }
    }
])
```

Expected result:

```javascript
[
    {
        _id: "Food",
        totalExpense: 1200
    },
    {
        _id: "Travel",
        totalExpense: 700
    },
    {
        _id: "Shopping",
        totalExpense: 1000
    }
]
```

### Grouping expressions

| Grouping expression | Meaning |
|---|---|
| `_id: null` | Put all documents into one group |
| `_id: "$category"` | Create one group for each category |
| `_id: "$user"` | Create one group for each user |

## 8. Combine Multiple Aggregation Stages

Suppose you want to:

1. Find completed expenses.
2. Group them by category.
3. Calculate the total amount for each category.
4. Sort categories by total expense in descending order.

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
            }
        }
    },
    {
        $sort: {
            totalExpense: -1
        }
    }
])
```

Expected result:

```javascript
[
    {
        _id: "Food",
        totalExpense: 1200
    },
    {
        _id: "Travel",
        totalExpense: 700
    }
]
```

The Shopping expense is excluded because its status is `pending`.

**Important:** The output of one stage becomes the input of the next stage.

## 9. Aggregation vs `find()`

| `find()` | `aggregate()` |
|---|---|
| Retrieves matching documents | Processes documents through pipeline stages |
| Supports filtering | Supports filtering and complex transformations |
| Supports projection and sorting | Supports grouping, calculations, joins and more |
| Suitable for normal CRUD queries | Suitable for reports and analytics |

Examples:

```javascript
// Find Food expenses
db.expenses.find({
    category: "Food"
})

// Calculate total Food expenses
db.expenses.aggregate([
    {
        $match: {
            category: "Food"
        }
    },
    {
        $group: {
            _id: null,
            total: {
                $sum: "$amount"
            }
        }
    }
])
```

## 10. Aggregation vs SQL GROUP BY

### MongoDB aggregation

```javascript
db.expenses.aggregate([
    {
        $group: {
            _id: "$category",
            totalExpense: {
                $sum: "$amount"
            }
        }
    }
])
```

### PostgreSQL

```sql
SELECT
    category,
    SUM(amount) AS total_expense
FROM expenses
GROUP BY category;
```

### Comparison

| MongoDB | PostgreSQL |
|---|---|
| `$match` | `WHERE` |
| `$group` | `GROUP BY` |
| `$sum` | `SUM()` |
| `$sort` | `ORDER BY` |
| `$limit` | `LIMIT` |
| `$project` | `SELECT` |

## 11. Important Aggregation Concepts

- Aggregation uses a pipeline of stages.
- Each stage processes documents received from the previous stage.
- `$match` filters documents.
- `$group` groups documents.
- `$sum` calculates totals.
- `$sort` sorts documents.
- Aggregation can perform calculations without fetching all records into Node.js.
- Aggregation normally returns a cursor that can be iterated.
- Aggregation does not modify the original collection unless you use stages such as `$out` or `$merge`.

## 12. Practical Exercise

Use the `expenses` collection created in this lesson.

Complete these tasks:

1. Display only Food expenses using `$match`.
2. Calculate the total amount of all expenses.
3. Calculate the total expense for each category.
4. Calculate the total expense for each user.
5. Find only completed expenses and group them by category.
6. Sort category totals from highest to lowest.
7. Find the total amount spent by Arun.
8. Find the total amount spent by Priya.

## 13. Interview Questions

**1. What is the Aggregation Framework in MongoDB?**

It is a framework used to process documents, perform calculations, group data and generate reports.

**2. What is an aggregation pipeline?**

A sequence of stages where each stage processes the documents received from the previous stage.

**3. What is `$match`?**

It filters documents based on specified conditions.

**4. What is `$group`?**

It groups documents based on a specified field or expression and can perform calculations.

**5. What does `_id: null` mean inside `$group`?**

It groups all input documents into one group.

**6. What is `$sum`?**

It calculates the sum of numeric values.

**7. Can we use multiple stages in one aggregation pipeline?**

Yes. We can combine multiple stages to perform complex data-processing operations.

**8. What is the difference between `find()` and `aggregate()`?**

`find()` retrieves documents based on query conditions, while `aggregate()` processes documents through multiple pipeline stages.

**9. Does aggregation modify the original documents?**

Normally, no. Stages such as `$out` and `$merge` can write results to collections.

**10. What is the SQL equivalent of MongoDB `$group`?**

SQL `GROUP BY`.

## 14. Lesson 31 – Summary

In this lesson, we learned:

- What the MongoDB Aggregation Framework is.
- The aggregation pipeline and how stages work.
- Filtering documents using `$match`.
- Grouping using `$group`.
- Calculating totals using `$sum`.
- Combining `$match`, `$group` and `$sort`.
- Comparing MongoDB aggregation with PostgreSQL `GROUP BY`.
- Real-world expense reporting examples.

**Lesson 31 Completed: Aggregation Framework in MongoDB**