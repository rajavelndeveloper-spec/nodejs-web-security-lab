# Lesson 47: Mongoose Query Building

## 1. What is Mongoose Query Building?

Mongoose Query Building means creating flexible MongoDB queries step by step using Mongoose methods and conditions.

It allows us to:
- Filter documents.
- Combine multiple conditions.
- Select specific fields.
- Sort records.
- Implement pagination.
- Search dynamically.
- Improve read performance.

Example:

```javascript
const employees = await Employee.find({
  department: "IT",
  salary: { $gt: 50000 }
});
```

This retrieves employees in the IT department whose salary is greater than 50,000.

---

## 2. Why Do We Need Query Building?

In real-world applications, users expect flexible search functionality.

For example, in an Employee Management System:

- Find employees by department.
- Find employees earning above ₹50,000.
- Search employees by name.
- Sort employees by salary.
- Display records page by page.
- Return only required fields.

Query building helps us handle different combinations without writing separate queries for every scenario.

---

## 3. Mongoose Query Object

Consider:

```javascript
const query = Employee.find({
  department: "IT"
});
```

Mongoose creates a Query object. The database query has not necessarily executed yet.

We can add more conditions:

```javascript
query
  .where("salary")
  .gt(50000)
  .sort({ salary: -1 })
  .limit(5);
```

Execute using `await`:

```javascript
const employees = await query;
```

Or use `.exec()`:

```javascript
const employees = await query.exec();
```

### Query Execution Flow

1. Build the query.
2. Add filters and conditions.
3. Add sorting, projection and limit.
4. Execute using `await` or `.exec()`.
5. MongoDB returns matching documents.

### Important Points

- Mongoose queries are thenable, but they are not normal Promise instances.
- `find()` returns a Query object.
- Executing the query returns the matching documents.
- A query should generally be executed only once.
- Trying to execute the same query again can produce a "Query was already executed" error.

---

## 4. Comparison Operators

Mongoose supports MongoDB comparison operators.

| Operator | Meaning |
|---|---|
| `$gt` | Greater than |
| `$gte` | Greater than or equal |
| `$lt` | Less than |
| `$lte` | Less than or equal |
| `$ne` | Not equal |
| `$in` | Matches any value in an array |
| `$nin` | Matches none of the values |
| `$exists` | Checks whether a field exists |

### Examples

Greater than:

```javascript
await Employee.find({
  salary: { $gt: 50000 }
});
```

Greater than or equal:

```javascript
await Employee.find({
  age: { $gte: 25 }
});
```

Less than:

```javascript
await Employee.find({
  salary: { $lt: 80000 }
});
```

Range condition:

```javascript
await Employee.find({
  age: {
    $gte: 25,
    $lte: 35
  }
});
```

Match multiple departments:

```javascript
await Employee.find({
  department: {
    $in: ["IT", "HR"]
  }
});
```

Not equal:

```javascript
await Employee.find({
  isActive: { $ne: false }
});
```

Note: `$ne` and `$nin` can also match documents where the queried field is missing.

---

## 5. Logical Operators

Logical operators combine multiple conditions.

### `$or`

At least one condition must match.

```javascript
await Employee.find({
  $or: [
    { department: "IT" },
    { salary: { $gt: 80000 } }
  ]
});
```

### `$and`

All conditions must match.

```javascript
await Employee.find({
  $and: [
    { department: "IT" },
    { salary: { $gt: 50000 } }
  ]
});
```

Different fields in a normal filter already use implicit AND.

### `$nor`

Returns documents that fail all specified conditions.

```javascript
await Employee.find({
  $nor: [
    { department: "HR" },
    { isActive: false }
  ]
});
```

### `$not`

Negates a field condition.

```javascript
await Employee.find({
  salary: {
    $not: { $gt: 50000 }
  }
});
```

---

## 6. Projection Using `.select()`

Projection means selecting only the required fields from a document.

Include specific fields:

```javascript
const employees = await Employee.find()
  .select("name email salary");
```

Exclude a field:

```javascript
const employees = await Employee.find()
  .select("-password");
```

Exclude `_id`:

```javascript
const employees = await Employee.find()
  .select("name email -_id");
```

### Important Points

- `1` or field names include fields.
- `0` or a minus sign excludes fields.
- `_id` is included by default.
- Inclusion and exclusion cannot normally be mixed, except for `_id`.

Projection is useful for reducing unnecessary data returned by the database and avoiding accidental exposure of sensitive fields.

---

## 7. Sorting Using `.sort()`

Sorting arranges documents in ascending or descending order.

Ascending:

```javascript
const employees = await Employee.find()
  .sort({ salary: 1 });
```

Descending:

```javascript
const employees = await Employee.find()
  .sort({ salary: -1 });
```

Multiple-field sorting:

```javascript
const employees = await Employee.find()
  .sort({
    department: 1,
    salary: -1
  });
```

Here:
- First, sort by department in ascending order.
- If department values are equal, sort by salary in descending order.

For consistent results when sort values tie, include a unique tie-breaker such as `_id`.

---

## 8. Pagination Using `.skip()` and `.limit()`

Pagination displays records page by page.

Example: Display 10 employees per page.

```javascript
const page = 2;
const limit = 10;

const employees = await Employee.find()
  .skip((page - 1) * limit)
  .limit(limit);
```

### Pagination Calculation

| Page | Skip | Limit |
|---|---:|---:|
| 1 | 0 | 10 |
| 2 | 10 | 10 |
| 3 | 20 | 10 |
| 4 | 30 | 10 |

### Reusable Pagination Example

```javascript
const page = Math.max(
  1,
  Number(req.query.page) || 1
);

const limit = Math.min(
  100,
  Math.max(1, Number(req.query.limit) || 10)
);

const employees = await Employee.find()
  .sort({ _id: 1 })
  .skip((page - 1) * limit)
  .limit(limit);

const total = await Employee.countDocuments();

res.json({
  data: employees,
  page,
  limit,
  total,
  totalPages: Math.ceil(total / limit)
});
```

### Important Production Note

Large `skip()` values can become slow because MongoDB has to scan past skipped records.

For large datasets, consider cursor-based or range-based pagination using an indexed field such as `_id`.

---

## 9. Query Builder Methods

Mongoose provides methods to construct conditions without directly writing the complete MongoDB filter object.

Example:

```javascript
const employees = await Employee.find()
  .where("department")
  .equals("IT")
  .where("salary")
  .gt(50000)
  .where("age")
  .lt(40);
```

### Useful Query Builder Methods

| Method | Purpose |
|---|---|
| `.where()` | Selects a field for filtering |
| `.equals()` | Matches an exact value |
| `.gt()` | Greater than |
| `.gte()` | Greater than or equal |
| `.lt()` | Less than |
| `.lte()` | Less than or equal |
| `.in()` | Matches values from an array |
| `.regex()` | Matches using a regular expression |

Example:

```javascript
const employees = await Employee.find()
  .where("department").equals("IT")
  .where("salary").gte(50000)
  .where("age").lte(35);
```

These methods are alternatives to filter objects. Choose the style that makes the query easier to understand.

---

## 10. `.lean()` for Better Read Performance

By default, Mongoose returns full Mongoose Document objects.

These documents support:
- `.save()`
- Document methods
- Change tracking
- Mongoose document behavior

For read-only operations, use `.lean()`.

```javascript
const employees = await Employee.find()
  .lean();
```

This returns plain JavaScript objects (POJOs).

### Normal Query vs Lean Query

| Normal Query | Lean Query |
|---|---|
| Returns Mongoose documents | Returns plain JavaScript objects |
| Supports `.save()` | Does not support `.save()` |
| Has change tracking | No change tracking |
| More document features | Lower processing overhead |
| Useful for document operations | Useful for read-heavy APIs |

Example:

```javascript
const employee = await Employee.findById(employeeId)
  .lean();

console.log(employee.name);
```

Use `.lean()` when you only need to read and return data.

Note: Normal Mongoose document behavior, including virtuals and getters, is not automatically applied in the same way to lean results.

---

## 11. Other Useful Query Methods

### `countDocuments()`

Counts matching documents.

```javascript
const totalITEmployees = await Employee.countDocuments({
  department: "IT"
});
```

### `distinct()`

Returns unique values for a field.

```javascript
const departments = await Employee.distinct("department");
```

Example output:

```javascript
["IT", "HR", "Finance", "Sales"]
```

### `exists()`

Checks whether a matching document exists.

```javascript
const employeeExists = await Employee.exists({
  email: "arun@example.com"
});

if (employeeExists) {
  console.log("Employee exists");
}
```

Important: `exists()` returns a minimal object containing `_id`, or `null`. It does not return a Boolean.

---

## 12. Dynamic Query Building in Express

Dynamic query building is one of the most important concepts for real-world applications.

Example API:

```http
GET /api/employees?department=IT&minSalary=50000&isActive=true
```

### Controller Example

```javascript
const getEmployees = async (req, res) => {
  try {
    const filter = {};

    if (req.query.department) {
      filter.department = req.query.department;
    }

    if (req.query.minSalary) {
      const minSalary = Number(req.query.minSalary);

      if (!Number.isFinite(minSalary)) {
        return res.status(400).json({
          message: "Invalid minimum salary"
        });
      }

      filter.salary = {
        $gte: minSalary
      };
    }

    if (req.query.isActive !== undefined) {
      if (!["true", "false"].includes(req.query.isActive)) {
        return res.status(400).json({
          message: "Invalid isActive value"
        });
      }

      filter.isActive = req.query.isActive === "true";
    }

    const employees = await Employee.find(filter)
      .select("name email department salary isActive")
      .sort({ createdAt: -1 })
      .lean();

    res.status(200).json({
      data: employees
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch employees"
    });
  }
};
```

### Supported API Examples

```http
GET /api/employees?department=IT

GET /api/employees?minSalary=50000

GET /api/employees?department=HR&isActive=true

GET /api/employees?minSalary=60000&isActive=false
```

### Security Best Practices

Never directly pass untrusted `req.query` into MongoDB:

```javascript
// Avoid this
Employee.find(req.query);
```

Instead:

- Build filters using an allowlist of permitted fields.
- Validate incoming values.
- Convert strings into the correct data types.
- Control which operators users can supply.
- Escape user-provided regular-expression input rather than accepting arbitrary regex patterns.

---

## 13. Mongoose Query Building vs PostgreSQL SQL

| Mongoose | PostgreSQL SQL |
|---|---|
| `find()` | `SELECT` |
| Filter object | `WHERE` |
| `.select()` | `SELECT column` |
| `.sort()` | `ORDER BY` |
| `.skip()` | `OFFSET` |
| `.limit()` | `LIMIT` |
| `countDocuments()` | `COUNT(*)` |
| `distinct()` | `SELECT DISTINCT` |

### Mongoose Example

```javascript
const employees = await Employee.find({
  department: "IT",
  salary: { $gt: 50000 }
})
.select("name salary")
.sort({ salary: -1 })
.limit(10);
```

### Equivalent SQL

```sql
SELECT name, salary
FROM employees
WHERE department = 'IT'
  AND salary > 50000
ORDER BY salary DESC
LIMIT 10;
```

---

## 14. Practical Exercise: Employee Search API

Implement an Employee Search API using your existing Employee model.

### Requirements

1. Filter employees by department.
2. Filter by minimum and maximum salary.
3. Filter by active status.
4. Search employees by name.
5. Select only name, email, department and salary.
6. Sort by salary.
7. Implement pagination.
8. Return total records and total pages.
9. Use `.lean()` for read performance.
10. Validate all incoming query parameters.

### Expected API Examples

```http
GET /api/employees?department=IT

GET /api/employees?minSalary=30000&maxSalary=80000

GET /api/employees?isActive=true&page=1&limit=10

GET /api/employees?department=HR&minSalary=40000&sortBy=salary&order=desc
```

---

## 15. Interview Questions

1. What is a Mongoose Query object?
2. What is the difference between `await query` and `query.exec()`?
3. Does `find()` immediately execute the database query?
4. What is the purpose of `.select()`?
5. What is the difference between `.sort()` and `.limit()`?
6. Why can large `skip()` values affect performance?
7. What is the difference between a Mongoose document and a lean object?
8. What is the difference between `countDocuments()` and `estimatedDocumentCount()`?
9. How do you build dynamic filters using Express query parameters?
10. Why should we avoid passing `req.query` directly into `find()`?
11. What is the purpose of `.distinct()`?
12. What does `.exists()` return?
13. What is cursor-based pagination?
14. Why is `.lean()` useful for read-heavy APIs?

---

## 16. Lesson Summary

- Mongoose Query objects allow us to build queries step by step.
- Comparison and logical operators help create flexible filters.
- `.select()` controls returned fields.
- `.sort()`, `.skip()` and `.limit()` support sorting and pagination.
- `.lean()` returns plain JavaScript objects and reduces document-processing overhead.
- `countDocuments()`, `distinct()` and `exists()` provide useful query utilities.
- Dynamic query building is important for real-world REST APIs.
- Always validate user input and build safe filters.

**Next Lesson: Lesson 48 – Mongoose Error Handling**