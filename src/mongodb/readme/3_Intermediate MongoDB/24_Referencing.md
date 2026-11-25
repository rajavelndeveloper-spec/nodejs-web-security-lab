# Lesson 24 – Referencing in MongoDB

## 1. What is Referencing?

Referencing is a way of connecting documents stored in different collections using their document IDs.

Instead of storing the complete related document, we store only its `_id`.

**Example:** In an Employee Management System, an employee belongs to a department.

**Departments collection:**

```javascript
{
    _id: 101,
    name: "IT",
    location: "Chennai"
}
```

**Employees collection:**

```javascript
{
    _id: 1,
    name: "Arun",
    email: "arun@example.com",
    departmentId: 101
}
```

Here:

- `departmentId` stores the department's `_id`.
- Both documents are stored in separate collections.
- We use the ID to retrieve the related department.

**Important:** MongoDB does not automatically enforce foreign key constraints like PostgreSQL. The application must maintain references correctly.

## 2. Types of Referencing

Two commonly used approaches are:

1. Manual Referencing
2. Referencing using `$lookup`

## 3. Manual Referencing

Manual referencing means storing the referenced document's ID and retrieving it using a separate query.

### Step 1: Create Departments

```javascript
db.departments.insertMany([
    {
        _id: 101,
        name: "IT",
        location: "Chennai"
    },
    {
        _id: 102,
        name: "HR",
        location: "Bangalore"
    }
])
```

### Step 2: Create Employees

```javascript
db.employees.insertMany([
    {
        name: "Arun",
        email: "arun@example.com",
        departmentId: 101
    },
    {
        name: "Priya",
        email: "priya@example.com",
        departmentId: 102
    },
    {
        name: "Vijay",
        email: "vijay@example.com",
        departmentId: 101
    }
])
```

Here, employees reference departments using `departmentId`.

### Step 3: Retrieve an Employee

```javascript
db.employees.findOne({
    name: "Arun"
})
```

### Step 4: Retrieve the Related Department

```javascript
db.departments.findOne({
    _id: 101
})
```

We used two separate queries to retrieve employee and department information. This is called manual referencing.

## 4. Referencing with `$lookup`

`$lookup` is an aggregation stage that retrieves matching documents from another collection.

It is conceptually similar to a SQL LEFT JOIN.

### Example

```javascript
db.employees.aggregate([
    {
        $lookup: {
            from: "departments",
            localField: "departmentId",
            foreignField: "_id",
            as: "department"
        }
    }
])
```

### Understanding `$lookup` Fields

| Field | Meaning |
|---|---|
| `from` | Collection to retrieve data from |
| `localField` | Reference field in the current collection |
| `foreignField` | Matching field in the other collection |
| `as` | Name of the output field |

### Example Output

```javascript
{
    name: "Arun",
    email: "arun@example.com",
    departmentId: 101,
    department: [
        {
            _id: 101,
            name: "IT",
            location: "Chennai"
        }
    ]
}
```

**Important:** `$lookup` returns matching documents inside an array, even when only one document matches.

## 5. Using `$unwind` with `$lookup`

`$unwind` converts an array field into individual documents by deconstructing its elements.

```javascript
db.employees.aggregate([
    {
        $lookup: {
            from: "departments",
            localField: "departmentId",
            foreignField: "_id",
            as: "department"
        }
    },
    {
        $unwind: "$department"
    }
])
```

Now the department array becomes a single embedded object for each matching employee.

### Preserve Documents with Empty Arrays

By default, `$unwind` removes documents where the array is empty or missing.

To preserve those documents:

```javascript
{
    $unwind: {
        path: "$department",
        preserveNullAndEmptyArrays: true
    }
}
```

This keeps employees even when no matching department is found.

## 6. Referencing with Arrays

Sometimes one document needs to reference multiple documents.

**Example:** One student can enroll in multiple courses.

**Students collection:**

```javascript
{
    _id: 1,
    name: "Arun",
    courseIds: [101, 102, 103]
}
```

**Courses collection:**

```javascript
{
    _id: 101,
    name: "MongoDB"
}
```

```javascript
{
    _id: 102,
    name: "Node.js"
}
```

```javascript
{
    _id: 103,
    name: "Python"
}
```

Here, `courseIds` stores multiple references.

### Retrieve All Courses for a Student

```javascript
db.students.aggregate([
    {
        $match: {
            _id: 1
        }
    },
    {
        $lookup: {
            from: "courses",
            localField: "courseIds",
            foreignField: "_id",
            as: "courses"
        }
    }
])
```

MongoDB matches values in the `courseIds` array against the `_id` values in the courses collection.

The student's document contains the matching course documents inside the `courses` array.

## 7. Manual Referencing vs `$lookup`

| Manual Referencing | `$lookup` |
|---|---|
| Uses separate queries | Uses aggregation |
| Application retrieves related data | MongoDB retrieves related data |
| Requires additional application logic | Combines matching data in the result |
| Useful for simple retrieval | Useful for combined query results |

Both approaches are valid. Choose based on how your application needs to retrieve data.

## 8. Updating Referenced Documents

One advantage of referencing is that related documents can be updated independently.

Suppose the department location changes.

**Before:**

```javascript
{
    _id: 101,
    name: "IT",
    location: "Chennai"
}
```

Update the department:

```javascript
db.departments.updateOne(
    { _id: 101 },
    {
        $set: {
            location: "Coimbatore"
        }
    }
)
```

Now retrieve the employee's department using `$lookup` again.

The updated location will be returned because the employee document still references department ID `101`.

We don't need to update every employee document.

## 9. Maintaining Referential Integrity

Referential integrity means ensuring that references point to valid documents.

MongoDB does not automatically enforce foreign key constraints.

For example:

```javascript
{
    name: "Arun",
    departmentId: 999
}
```

If department `999` does not exist, this reference is invalid.

### How to Prevent Invalid References

Before inserting an employee:

1. Check whether the department exists.
2. If it exists, insert the employee.
3. If it does not exist, return a validation error.

Example in `mongosh`:

```javascript
const department = db.departments.findOne({
    _id: 101
});

if (department) {
    db.employees.insertOne({
        name: "Arun",
        departmentId: 101
    });
} else {
    print("Department not found");
}
```

In a real application, perform this validation in your service or business logic.

## 10. Advantages and Disadvantages of Referencing

### Advantages

- Reduces unnecessary data duplication.
- Related documents can be updated independently.
- Suitable for large relationships.
- Prevents parent documents from growing indefinitely.
- Supports reusable shared information.

### Disadvantages

- May require multiple queries.
- `$lookup` adds aggregation complexity.
- Application must maintain reference validity.
- Retrieving related information can involve additional processing.

## 11. PostgreSQL Comparison

In PostgreSQL, we generally use foreign keys.

**PostgreSQL:**

```sql
CREATE TABLE departments (
    id INT PRIMARY KEY,
    name VARCHAR(100)
);

CREATE TABLE employees (
    id INT PRIMARY KEY,
    name VARCHAR(100),
    department_id INT,
    FOREIGN KEY (department_id)
        REFERENCES departments(id)
);
```

PostgreSQL can enforce that an employee's `department_id` refers to an existing department.

In MongoDB, we typically store the referenced ID ourselves:

```javascript
{
    name: "Arun",
    departmentId: 101
}
```

MongoDB does not automatically enforce that relationship.

| PostgreSQL | MongoDB |
|---|---|
| Foreign key | Manual reference |
| JOIN | `$lookup` |
| Referential integrity can be enforced by database constraints | Usually maintained through application logic |

## 12. Practical Exercise

Create an Employee Management database with two collections:

- `departments`
- `employees`

### Requirements

1. Create three departments: IT, HR, and Finance.
2. Create five employees.
3. Each employee should reference a department using `departmentId`.
4. Find all employees belonging to IT.
5. Retrieve an employee's department using manual referencing.
6. Retrieve employees with department information using `$lookup`.
7. Update a department's location and verify the updated information using `$lookup`.
8. Try inserting an employee with an invalid department ID and implement a validation check.

## 13. Interview Questions

**1. What is referencing in MongoDB?**

Referencing is storing the `_id` of another document to establish a relationship between documents in different collections.

**2. Does MongoDB support foreign keys?**

MongoDB does not provide automatic foreign key constraints like relational databases.

**3. What is manual referencing?**

Storing a document's ID and retrieving the referenced document using a separate query.

**4. What is `$lookup`?**

An aggregation stage used to retrieve matching documents from another collection.

**5. What is the difference between manual referencing and `$lookup`?**

Manual referencing uses separate queries, whereas `$lookup` combines related documents through an aggregation pipeline.

**6. Can we reference multiple documents?**

Yes. We can store multiple document IDs in an array.

**7. Why is referencing useful?**

It reduces duplication and allows related documents to be managed independently.

**8. How do we maintain referential integrity in MongoDB?**

By validating references in application logic and using appropriate database operations and transactions where needed.

**9. What happens when a referenced document is deleted?**

MongoDB does not automatically delete documents that reference it. The application must decide how to handle those references.

**10. What is `$unwind`?**

It deconstructs an array field and outputs a document for each array element.

## 14. Key Takeaways

- Referencing connects documents using their `_id` values.
- Manual referencing retrieves related documents using separate queries.
- `$lookup` retrieves related documents using aggregation.
- Arrays can store multiple document references.
- MongoDB does not automatically enforce foreign key constraints.
- Referencing allows related documents to be updated independently.
- Application logic is responsible for maintaining valid references.

---

**Status:** Covered manual referencing, `$lookup`, `$unwind`, array references, referential integrity, and PostgreSQL comparison.