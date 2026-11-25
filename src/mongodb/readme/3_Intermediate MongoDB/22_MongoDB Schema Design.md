# Lesson 22 – MongoDB Schema Design

## 1. What is Schema Design?

Schema design is the process of deciding how data should be structured and stored inside MongoDB documents and collections.

It defines:
- What collections we need.
- What fields each document should contain.
- Which fields should be embedded.
- Which data should be stored in separate collections.
- How collections are related to each other.

**Example:**

An employee management application may contain:

- `employees`
- `departments`
- `projects`

We need to decide how these collections store and access related information.

## 2. Why is Schema Design Important?

Good schema design improves:

1. **Query Performance:** Helps retrieve data efficiently with fewer queries.
2. **Application Scalability:** Supports growing data and increasing users.
3. **Data Consistency:** Helps maintain accurate and reliable information.
4. **Maintainability:** Makes the database structure easier to understand and modify.
5. **Database Efficiency:** Avoids unnecessary duplication and excessive document growth.

## 3. Understand Application Requirements First

Before designing a schema, understand how the application uses its data.

Consider these questions:

- What data needs to be stored?
- Which data is frequently accessed together?
- Which fields are frequently queried?
- How often does the data change?
- How many records can be created?
- What are the relationships between entities?

**Important:** Design your schema based on application query patterns, not only on how the data looks.

## 4. Embedding Documents

Embedding means storing related data inside the same document as a nested document or array.

**Example:**

```javascript
{
    _id: 1,
    name: "Arun",
    department: "IT",
    address: {
        city: "Chennai",
        state: "Tamil Nadu"
    }
}
```

Here, `address` is embedded inside the employee document.

### Advantages

- Related data can be retrieved in a single query.
- Reduces the need for separate queries.
- Makes related data easier to manage together.
- Supports atomic updates within a single document.

### Disadvantages

- Documents can become large.
- Data duplication may occur.
- Frequently changing embedded data can be difficult to maintain.
- Unbounded arrays can cause document growth problems.

## 5. Referencing Documents

Referencing means storing the `_id` of another document instead of embedding the entire document.

**Example:**

Employees collection:

```javascript
{
    _id: 1,
    name: "Arun",
    departmentId: 101
}
```

Departments collection:

```javascript
{
    _id: 101,
    name: "IT",
    location: "Chennai"
}
```

Here, `departmentId` references the department document.

### Advantages

- Avoids unnecessary duplication.
- Related data can be managed independently.
- Suitable for large or frequently changing related data.
- Helps prevent documents from becoming too large.

### Disadvantages

- May require multiple queries.
- Retrieving related information can be more complex.
- Requires additional application logic or aggregation using `$lookup`.

## 6. When Should We Use Embedding and Referencing?

### Use Embedding When:

- Related data is frequently accessed together.
- The embedded data is relatively small.
- The relationship is one-to-one or one-to-few.
- The embedded data does not grow indefinitely.

**Example:**

```javascript
{
    name: "Arun",
    address: {
        city: "Chennai",
        pincode: 600001
    }
}
```

### Use Referencing When:

- Related data is large.
- Related data changes independently.
- Multiple documents share the same data.
- The relationship is many-to-many.
- Embedding would create very large documents.

**Example:**

```javascript
{
    name: "Arun",
    departmentId: 101
}
```

## 7. Relationship Cardinality

Cardinality describes how many documents can be associated with other documents.

### One-to-One (1:1)

One document is associated with one other document.

**Example:** One user has one profile.

```javascript
{
    name: "Arun",
    profile: {
        age: 25,
        city: "Chennai"
    }
}
```

Embedding is suitable when the profile is small and accessed with the user.

### One-to-Many (1:N)

One document is associated with multiple documents.

**Example:** One department has multiple employees.

Department:

```javascript
{
    _id: 101,
    name: "IT"
}
```

Employees:

```javascript
{
    name: "Arun",
    departmentId: 101
}
```

For a department with many employees, referencing employees back to the department is often a suitable approach.

### Many-to-Many (N:N)

Multiple documents can be associated with multiple other documents.

**Example:** Students can enroll in multiple courses, and each course can have multiple students.

Student:

```javascript
{
    _id: 1,
    name: "Arun"
}
```

Course:

```javascript
{
    _id: 101,
    name: "MongoDB"
}
```

Enrollment:

```javascript
{
    studentId: 1,
    courseId: 101
}
```

A separate enrollment collection is a suitable approach when the relationship needs to be managed independently.

## 8. Avoid Unbounded Arrays

An unbounded array is an array that can continue growing without a predictable limit.

**Bad Example:**

```javascript
{
    name: "Arun",
    comments: [
        "Comment 1",
        "Comment 2",
        "Comment 3"
        // More comments keep growing...
    ]
}
```

If thousands or millions of comments are added, the document can become too large.

MongoDB has a maximum BSON document size of **16 MiB**.

### Better Approach

Store comments in a separate collection and reference the parent document.

Posts collection:

```javascript
{
    _id: 1,
    title: "MongoDB Introduction"
}
```

Comments collection:

```javascript
{
    postId: 1,
    comment: "Very useful article"
}
```

This prevents the post document from growing indefinitely.

## 9. Normalization and Denormalization

### Normalization

Normalization means storing related information separately to reduce unnecessary duplication.

Example:

```javascript
// Employees
{
    _id: 1,
    name: "Arun",
    departmentId: 101
}

// Departments
{
    _id: 101,
    name: "IT"
}
```

**Benefits:**
- Reduces duplicate data.
- Makes updates easier.
- Maintains a single source of truth.

### Denormalization

Denormalization means intentionally duplicating some data to improve read performance.

Example:

```javascript
{
    orderId: 501,
    customerId: 1,
    customerName: "Arun",
    totalAmount: 5000
}
```

Here, `customerName` is duplicated inside the order document.

**Benefits:**
- Reduces additional queries.
- Makes frequently accessed data available together.
- Improves read performance in suitable use cases.

**Important:** Denormalization is not always bad. It is an intentional design decision.

## 10. Real-World Example – Employee Management System

Consider an application with employees, departments, and projects.

### Employees Collection

```javascript
{
    _id: 1,
    name: "Arun",
    email: "arun@example.com",
    departmentId: 101,
    address: {
        city: "Chennai",
        state: "Tamil Nadu"
    },
    skills: ["Node.js", "MongoDB"]
}
```

### Departments Collection

```javascript
{
    _id: 101,
    name: "IT",
    location: "Chennai"
}
```

### Projects Collection

```javascript
{
    _id: 201,
    name: "CRM Application",
    employeeIds: [1, 2, 3]
}
```

### Design Decisions

| Data | Approach | Reason |
|---|---|---|
| Employee address | Embed | Small data accessed with employee |
| Employee skills | Embed | Usually a manageable array |
| Department | Reference | Multiple employees share departments |
| Projects | Reference | Projects can involve multiple employees |

## 11. MongoDB Schema Design Best Practices

1. Design based on application query patterns.
2. Embed data that is frequently accessed together.
3. Reference large or independently managed data.
4. Avoid unbounded arrays.
5. Consider the 16 MiB BSON document size limit.
6. Use denormalization when it improves read performance.
7. Avoid unnecessary data duplication.
8. Consider indexing fields used frequently in queries.
9. Think about how data will grow in the future.
10. Choose a structure that is easy to maintain.

## 12. Practical Exercise

Design a MongoDB schema for an Employee Management System.

Create these collections:

- `employees`
- `departments`
- `projects`

Requirements:

1. Each employee should have a name, email, age, and address.
2. Each employee belongs to one department.
3. Each employee can have multiple skills.
4. Each department can have multiple employees.
5. Each project can have multiple employees.
6. Employees can participate in multiple projects.

**Tasks:**

- Decide which fields should be embedded.
- Decide which fields should be referenced.
- Create sample documents.
- Explain why you selected embedding or referencing for each relationship.
- Avoid storing an unlimited number of projects or comments inside employee documents.

## 13. Interview Questions

**1. What is schema design in MongoDB?**

Schema design is the process of structuring collections and documents based on application requirements and query patterns.

**2. What is embedding?**

Embedding means storing related data inside the same document as nested objects or arrays.

**3. What is referencing?**

Referencing means storing another document's `_id` to establish a relationship between documents.

**4. When should we use embedding?**

When related data is small, frequently accessed together, and does not grow indefinitely.

**5. When should we use referencing?**

When related data is large, shared, independently managed, or frequently updated separately.

**6. What is an unbounded array?**

An array that continues growing without a predictable limit, potentially making the document too large.

**7. What is the maximum MongoDB document size?**

16 MiB.

**8. What is denormalization?**

Intentionally duplicating selected data to improve read performance.

**9. Is data duplication always bad in MongoDB?**

No. Controlled duplication can improve read performance, but updates must be handled carefully to maintain consistency.

**10. What factors should be considered before designing a schema?**

Application requirements, query patterns, data relationships, document growth, read/write frequency, and performance.

## 14. Key Takeaways

- Schema design determines how application data is structured in MongoDB.
- Embedding stores related data inside a document.
- Referencing connects separate documents using their IDs.
- Choose embedding or referencing based on application requirements.
- Avoid unbounded arrays and oversized documents.
- Normalization reduces duplication, while denormalization can improve read performance.
- Good schema design improves performance, scalability, and maintainability.

---

**Status:** Schema design fundamentals, embedding, referencing, relationship cardinality, unbounded arrays, normalization, and denormalization covered.

