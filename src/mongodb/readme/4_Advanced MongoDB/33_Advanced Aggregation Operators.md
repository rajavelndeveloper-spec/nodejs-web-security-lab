# Lesson 33: Advanced Aggregation Operators in MongoDB

## 1. What are Aggregation Operators?

Aggregation operators are expressions used inside aggregation stages to perform calculations, comparisons, string operations and data transformations.

Example:

```javascript
db.expenses.aggregate([
    {
        $project: {
            title: 1,
            amount: 1,
            doubleAmount: {
                $multiply: ["$amount", 2]
            }
        }
    }
])
```

Here:

- `$project` is an aggregation stage.
- `$multiply` is an aggregation expression.
- `"$amount"` refers to the document's amount field.
- `doubleAmount` contains the calculated result in the output.

## 2. Prepare the Dataset

Create a separate collection for advanced aggregation practice:

```javascript
use student_management

db.advanced_expenses.insertMany([
    {
        title: "Lunch",
        category: "Food",
        amount: 200,
        user: "Arun",
        status: "completed",
        tags: ["food", "daily"],
        createdAt: ISODate("2026-11-20T10:00:00Z")
    },
    {
        title: "Bus Ticket",
        category: "Travel",
        amount: 500,
        user: "Arun",
        status: "completed",
        tags: ["travel", "transport"],
        createdAt: ISODate("2026-11-21T09:00:00Z")
    },
    {
        title: "Dinner",
        category: "Food",
        amount: 300,
        user: "Priya",
        status: "pending",
        tags: ["food", "family"],
        createdAt: ISODate("2026-11-22T18:00:00Z")
    },
    {
        title: "Shopping",
        category: "Shopping",
        amount: 1500,
        user: "Arun",
        status: "completed",
        tags: ["shopping", "personal"],
        createdAt: ISODate("2026-11-23T12:00:00Z")
    },
    {
        title: "Groceries",
        category: "Food",
        amount: 700,
        user: "Priya",
        status: "completed",
        tags: ["food", "home"],
        createdAt: ISODate("2026-11-24T08:00:00Z")
    }
])
```

Verify:

```javascript
db.advanced_expenses.find()
```

## 3. Arithmetic Operators

Arithmetic operators perform mathematical calculations on document values.

| Operator | Purpose |
|---|---|
| `$add` | Addition |
| `$subtract` | Subtraction |
| `$multiply` | Multiplication |
| `$divide` | Division |
| `$mod` | Remainder |
| `$abs` | Absolute value |
| `$ceil` | Round up to an integer |
| `$floor` | Round down to an integer |
| `$round` | Round to specified decimal places |

### `$add` – Addition

Calculate a 50-unit additional charge:

```javascript
db.advanced_expenses.aggregate([
    {
        $project: {
            title: 1,
            amount: 1,
            finalAmount: {
                $add: ["$amount", 50]
            }
        }
    }
])
```

### `$subtract` – Subtraction

Calculate the remaining balance after a payment:

```javascript
db.advanced_expenses.aggregate([
    {
        $project: {
            title: 1,
            amount: 1,
            remaining: {
                $subtract: [2000, "$amount"]
            }
        }
    }
])
```

### `$multiply` – Multiplication

Calculate 10% tax:

```javascript
db.advanced_expenses.aggregate([
    {
        $project: {
            title: 1,
            amount: 1,
            tax: {
                $multiply: ["$amount", 0.10]
            }
        }
    }
])
```

### `$divide` – Division

Calculate an expense split between two people:

```javascript
db.advanced_expenses.aggregate([
    {
        $project: {
            title: 1,
            amount: 1,
            perPerson: {
                $divide: ["$amount", 2]
            }
        }
    }
])
```

### `$round` – Rounding

Round an amount to two decimal places:

```javascript
db.advanced_expenses.aggregate([
    {
        $project: {
            amount: 1,
            roundedAmount: {
                $round: ["$amount", 2]
            }
        }
    }
])
```

These operators are useful for calculating totals, taxes, discounts, balances and shared expenses.

## 4. Conditional Operators

Conditional operators allow MongoDB to make decisions based on document values.

Common operators:

- `$cond`
- `$ifNull`
- `$switch`

### `$cond` – If-Else Condition

Syntax:

```javascript
{
    $cond: {
        if: <condition>,
        then: <value_if_true>,
        else: <value_if_false>
    }
}
```

Example: Categorize expenses as High or Normal.

```javascript
db.advanced_expenses.aggregate([
    {
        $project: {
            title: 1,
            amount: 1,
            expenseType: {
                $cond: {
                    if: { $gte: ["$amount", 500] },
                    then: "High Expense",
                    else: "Normal Expense"
                }
            }
        }
    }
])
```

### `$ifNull` – Handle Null or Missing Values

```javascript
db.advanced_expenses.aggregate([
    {
        $project: {
            title: 1,
            description: {
                $ifNull: [
                    "$description",
                    "No description available"
                ]
            }
        }
    }
])
```

If `description` is missing or null, MongoDB returns the fallback value.

### `$switch` – Multiple Conditions

```javascript
db.advanced_expenses.aggregate([
    {
        $project: {
            title: 1,
            amount: 1,
            expenseLevel: {
                $switch: {
                    branches: [
                        {
                            case: { $lt: ["$amount", 300] },
                            then: "Low"
                        },
                        {
                            case: { $lt: ["$amount", 1000] },
                            then: "Medium"
                        },
                        {
                            case: { $gte: ["$amount", 1000] },
                            then: "High"
                        }
                    ],
                    default: "Unknown"
                }
            }
        }
    }
])
```

This is similar to `if-else if-else` or `switch` statements in JavaScript.

## 5. Comparison Operators

Comparison expressions compare two values and return `true` or `false`.

| Operator | Meaning |
|---|---|
| `$eq` | Equal |
| `$ne` | Not equal |
| `$gt` | Greater than |
| `$gte` | Greater than or equal |
| `$lt` | Less than |
| `$lte` | Less than or equal |

Example: Check whether each expense is greater than 500.

```javascript
db.advanced_expenses.aggregate([
    {
        $project: {
            title: 1,
            amount: 1,
            isHighExpense: {
                $gt: ["$amount", 500]
            }
        }
    }
])
```

Example: Check whether an expense is completed.

```javascript
db.advanced_expenses.aggregate([
    {
        $project: {
            title: 1,
            status: 1,
            isCompleted: {
                $eq: ["$status", "completed"]
            }
        }
    }
])
```

**Important:** These are aggregation expressions. They use arrays of operands, unlike query filters where operators such as `$gt` are used inside objects.

## 6. String Operators

String operators help manipulate text values inside documents.

| Operator | Purpose |
|---|---|
| `$concat` | Combine strings |
| `$toUpper` | Convert to uppercase |
| `$toLower` | Convert to lowercase |
| `$trim` | Remove whitespace from both ends |
| `$substr` | Extract part of a string |
| `$split` | Split a string into an array |
| `$strLenCP` | Count Unicode code points |

### `$concat` – Combine Strings

```javascript
db.advanced_expenses.aggregate([
    {
        $project: {
            title: 1,
            label: {
                $concat: ["$title", " - ", "$category"]
            }
        }
    }
])
```

Example output:

```javascript
{
    title: "Lunch",
    label: "Lunch - Food"
}
```

### `$toUpper` – Uppercase

```javascript
db.advanced_expenses.aggregate([
    {
        $project: {
            title: 1,
            upperCategory: {
                $toUpper: "$category"
            }
        }
    }
])
```

### `$toLower` – Lowercase

```javascript
db.advanced_expenses.aggregate([
    {
        $project: {
            title: 1,
            lowerCategory: {
                $toLower: "$category"
            }
        }
    }
])
```

### `$split` – Split a String

```javascript
db.advanced_expenses.aggregate([
    {
        $project: {
            title: 1,
            words: {
                $split: ["$title", " "]
            }
        }
    }
])
```

For `"Bus Ticket"`, the output is:

```javascript
{
    words: ["Bus", "Ticket"]
}
```

These operators are useful for formatting API responses and preparing data for reports.

## 7. Array Operators

Array operators help process arrays stored inside MongoDB documents.

Example:

```javascript
{
    title: "Lunch",
    tags: ["food", "daily"]
}
```

Common operators:

| Operator | Purpose |
|---|---|
| `$size` | Get array length |
| `$arrayElemAt` | Get an element by index |
| `$filter` | Filter array elements |
| `$map` | Transform every array element |
| `$in` | Check whether a value exists in an array |
| `$concatArrays` | Combine arrays |
| `$isArray` | Check whether a value is an array |

### `$size` – Get Array Length

```javascript
db.advanced_expenses.aggregate([
    {
        $project: {
            title: 1,
            tagCount: {
                $size: "$tags"
            }
        }
    }
])
```

For Lunch, `tagCount` is 2.

### `$arrayElemAt` – Get an Array Element

```javascript
db.advanced_expenses.aggregate([
    {
        $project: {
            title: 1,
            firstTag: {
                $arrayElemAt: ["$tags", 0]
            }
        }
    }
])
```

MongoDB array indexes start at zero.

### `$in` – Check Array Membership

```javascript
db.advanced_expenses.aggregate([
    {
        $project: {
            title: 1,
            hasFoodTag: {
                $in: ["food", "$tags"]
            }
        }
    }
])
```

### `$filter` – Filter Array Elements

Create a practice collection:

```javascript
db.array_practice.insertMany([
    {
        student: "Arun",
        scores: [40, 65, 80, 30, 90]
    },
    {
        student: "Priya",
        scores: [75, 85, 95, 60]
    }
])
```

Find scores greater than or equal to 60:

```javascript
db.array_practice.aggregate([
    {
        $project: {
            qualifiedScores: {
                $filter: {
                    input: "$scores",
                    as: "score",
                    cond: {
                        $gte: ["$$score", 60]
                    }
                }
            }
        }
    }
])
```

Output:

```javascript
{
    qualifiedScores: [65, 80, 90]
}
```

`$$score` refers to the variable declared using `as`.

### `$map` – Transform Array Elements

Increase every score by 10:

```javascript
db.array_practice.aggregate([
    {
        $project: {
            updatedScores: {
                $map: {
                    input: "$scores",
                    as: "score",
                    in: {
                        $add: ["$$score", 10]
                    }
                }
            }
        }
    }
])
```

`$map` transforms every array element and returns a new array.

## 8. Date Operators

Date operators are useful for generating monthly reports, filtering expenses by date and calculating durations.

| Operator | Purpose |
|---|---|
| `$year` | Extract year |
| `$month` | Extract month |
| `$dayOfMonth` | Extract day |
| `$hour` | Extract hour |
| `$minute` | Extract minute |
| `$dateToString` | Format a date |
| `$dateDiff` | Calculate difference between dates |

### Extract the Year

```javascript
db.advanced_expenses.aggregate([
    {
        $project: {
            title: 1,
            year: {
                $year: "$createdAt"
            }
        }
    }
])
```

### Extract the Month

```javascript
db.advanced_expenses.aggregate([
    {
        $project: {
            title: 1,
            month: {
                $month: "$createdAt"
            }
        }
    }
])
```

### Format a Date

```javascript
db.advanced_expenses.aggregate([
    {
        $project: {
            title: 1,
            formattedDate: {
                $dateToString: {
                    format: "%Y-%m-%d",
                    date: "$createdAt"
                }
            }
        }
    }
])
```

Example output:

```javascript
{
    title: "Lunch",
    formattedDate: "2026-11-20"
}
```

### Group Expenses by Month

```javascript
db.advanced_expenses.aggregate([
    {
        $group: {
            _id: {
                year: { $year: "$createdAt" },
                month: { $month: "$createdAt" }
            },
            totalExpense: {
                $sum: "$amount"
            }
        }
    },
    {
        $sort: {
            "_id.year": 1,
            "_id.month": 1
        }
    }
])
```

This is useful for monthly expense reports.

**Important:** MongoDB stores BSON Date values as UTC-based timestamps. Use the appropriate timezone when generating reports for a specific region.

## 9. Type Conversion Operators

Sometimes documents contain values in different data types.

Example:

```javascript
{
    amount: "500"
}
```

Here, `amount` is a string, not a number.

Common operators:

| Operator | Purpose |
|---|---|
| `$toInt` | Convert to integer |
| `$toDouble` | Convert to double |
| `$toString` | Convert to string |
| `$toDate` | Convert to date |
| `$toBool` | Convert to boolean |
| `$convert` | Convert with custom error and null handling |
| `$type` | Identify a value's BSON type |
| `$isNumber` | Check whether a value is numeric |

### `$toInt` – Convert to Integer

```javascript
db.conversion_practice.aggregate([
    {
        $project: {
            amount: 1,
            convertedAmount: {
                $toInt: "$amount"
            }
        }
    }
])
```

### `$toString` – Convert to String

```javascript
db.advanced_expenses.aggregate([
    {
        $project: {
            title: 1,
            amount: 1,
            amountAsString: {
                $toString: "$amount"
            }
        }
    }
])
```

### `$type` – Identify BSON Type

```javascript
db.advanced_expenses.aggregate([
    {
        $project: {
            title: 1,
            amountType: {
                $type: "$amount"
            }
        }
    }
])
```

### `$convert` – Controlled Conversion

```javascript
db.conversion_practice.aggregate([
    {
        $project: {
            amount: 1,
            convertedAmount: {
                $convert: {
                    input: "$amount",
                    to: "int",
                    onError: 0,
                    onNull: 0
                }
            }
        }
    }
])
```

Explanation:

- `input`: Value to convert.
- `to`: Target data type.
- `onError`: Value returned if conversion fails.
- `onNull`: Value returned if the input is null or missing.

## 10. Null and Missing Field Handling

In real-world applications, not every document contains every field.

Example:

```javascript
{
    title: "Lunch",
    amount: 200
}
```

This document does not contain a `description` field.

Use `$ifNull`:

```javascript
db.advanced_expenses.aggregate([
    {
        $project: {
            title: 1,
            description: {
                $ifNull: [
                    "$description",
                    "No description available"
                ]
            }
        }
    }
])
```

You can also check whether a field is missing using `$type`:

```javascript
db.advanced_expenses.aggregate([
    {
        $project: {
            title: 1,
            descriptionType: {
                $type: "$description"
            }
        }
    }
])
```

For a missing field, `$type` returns `"missing"`.

### Why is this useful?

- Handling incomplete user data.
- Preparing consistent API responses.
- Avoiding unexpected null values.
- Processing optional fields.

## 11. Real-World Example – Expense Tracker Analytics

### Requirement

Generate an expense report with:

- Expense title.
- Category in uppercase.
- Original amount.
- Tax of 5%.
- Final amount including tax.
- Expense classification.

```javascript
db.advanced_expenses.aggregate([
    {
        $project: {
            _id: 0,
            title: 1,

            category: {
                $toUpper: "$category"
            },

            amount: 1,

            tax: {
                $multiply: ["$amount", 0.05]
            },

            finalAmount: {
                $round: [
                    {
                        $multiply: ["$amount", 1.05]
                    },
                    2
                ]
            },

            expenseLevel: {
                $switch: {
                    branches: [
                        {
                            case: {
                                $lt: ["$amount", 300]
                            },
                            then: "Low"
                        },
                        {
                            case: {
                                $lt: ["$amount", 1000]
                            },
                            then: "Medium"
                        }
                    ],
                    default: "High"
                }
            }
        }
    }
])
```

This example combines:

- `$project`
- `$toUpper`
- `$multiply`
- `$round`
- `$switch`
- `$lt`

These expressions help generate calculated, API-ready data.

## 12. Important Operators – Quick Reference

| Category | Operators |
|---|---|
| Arithmetic | `$add`, `$subtract`, `$multiply`, `$divide`, `$mod`, `$round` |
| Conditional | `$cond`, `$ifNull`, `$switch` |
| Comparison | `$eq`, `$ne`, `$gt`, `$gte`, `$lt`, `$lte` |
| String | `$concat`, `$toUpper`, `$toLower`, `$trim`, `$split` |
| Array | `$size`, `$arrayElemAt`, `$filter`, `$map`, `$in` |
| Date | `$year`, `$month`, `$dayOfMonth`, `$dateToString`, `$dateDiff` |
| Conversion | `$toInt`, `$toDouble`, `$toString`, `$toDate`, `$convert` |
| Type checking | `$type`, `$isNumber` |

## 13. Practical Exercise

Create a collection named `array_practice`:

```javascript
db.array_practice.insertMany([
    {
        student: "Arun",
        scores: [40, 65, 80, 30, 90]
    },
    {
        student: "Priya",
        scores: [75, 85, 95, 60]
    }
])
```

### Beginner exercises

1. Calculate the amount after adding 100 using `$add`.
2. Calculate a 10% tax using `$multiply`.
3. Calculate half of each expense using `$divide`.
4. Convert category names to uppercase using `$toUpper`.
5. Combine the title and category using `$concat`.

### Intermediate exercises

6. Categorize expenses as Low, Medium or High using `$switch`.
7. Provide a default description using `$ifNull`.
8. Find the number of tags using `$size`.
9. Retrieve the first tag using `$arrayElemAt`.
10. Check whether the `food` tag exists using `$in`.

### Advanced exercises

11. Filter scores greater than or equal to 60 using `$filter`.
12. Add 10 marks to every score using `$map`.
13. Extract the year and month from `createdAt`.
14. Group expenses by month and calculate the total.
15. Convert string amounts into numbers using `$convert`.

## 14. Interview Questions

**1. What are aggregation operators in MongoDB?**

They are expressions used inside aggregation stages to perform calculations, comparisons, string operations and data transformations.

**2. What is the difference between `$cond` and `$switch`?**

`$cond` handles an if-else condition, while `$switch` handles multiple conditional branches.

**3. What is `$ifNull`?**

It returns an alternative value when an expression evaluates to null or refers to a missing field.

**4. What is `$multiply`?**

It multiplies numeric values inside aggregation expressions.

**5. What is the difference between `$map` and `$filter`?**

- `$map` transforms every element in an array.
- `$filter` selects elements that satisfy a condition.

**6. What is `$arrayElemAt`?**

It returns an array element at a specified index.

**7. What is `$dateToString`?**

It formats a date value into a string using a specified format.

**8. What is `$convert`?**

It converts a value from one data type to another and allows custom handling of conversion errors and null values.

**9. What is the purpose of `$type`?**

It identifies the BSON data type of a value.

**10. Can we combine multiple aggregation operators in one `$project` stage?**

Yes. Multiple expressions can be used together inside `$project` to create calculated fields and transform documents.

## 15. Lesson 33 – Summary

In this lesson, we learned:

- Aggregation operators and expressions.
- Arithmetic operators for mathematical calculations.
- Conditional operators: `$cond`, `$ifNull`, and `$switch`.
- Comparison operators for evaluating values.
- String operators for text manipulation.
- Array operators: `$size`, `$arrayElemAt`, `$filter`, and `$map`.
- Date operators for extracting and formatting dates.
- Type conversion using `$toInt`, `$toString`, and `$convert`.
- Handling null and missing fields.
- Building a real-world Expense Tracker analytics pipeline.

**Lesson 33 Completed: Advanced Aggregation Operators in MongoDB**