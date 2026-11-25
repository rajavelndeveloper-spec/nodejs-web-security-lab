# Lesson 23 – Relationships in MongoDB

## 1. What are Relationships in MongoDB?

Relationships describe how documents in different collections are connected.

For example, in an Employee Management System:

- One department can have many employees.
- One employee can have one profile.
- One employee can work on multiple projects.

MongoDB supports relationships using two approaches:

1. Embedding
2. Referencing

## 2. Types of Relationships

There are three main relationship types:

1. One-to-One (1:1)
2. One-to-Many (1:N)
3. Many-to-Many (N:N)

## 3. One-to-One Relationship (1:1)

One document is associated with exactly one other document.

**Example:** One user has one profile.

### Approach 1: Embedding

Store the profile inside the user document.

```javascript
db.users.insertOne({
    name: "Arun",
    email: "arun@example.com",
    profile: {
        age: 25,
        city: "Chennai",
        phone: "9876543210"
    }
})
```

Here, profile information is embedded inside the user document.

Retrieve both user and profile:

```javascript
db.users.findOne({
    name: "Arun"
})
```

**When to use:**
- Profile data is small.
- Profile data is frequently accessed with the user.
- Both pieces of information are usually managed together.

### Approach 2: Referencing

Store the user and profile in separate collections.

**Users collection:**

```javascript
{
    _id: 1,
    name: "Arun",
    email: "arun@example.com",
    profileId: 101
}
```

**Profiles collection:**

```javascript
{
    _id: 101,
    age: 25,
    city: "Chennai",
    phone: "9876543210"
}
```

Retrieve the profile:

```javascript
db.profiles.findOne({
    _id: 101
})
```

**When to use:**
- Profile data is large.
- Profile information is accessed independently.
- Profile data is managed separately from user data.

## 4. One-to-Many Relationship (1:N)

One document is associated with multiple documents.

**Example:** One department has many employees.

### Approach 1: Embedding an Array

```javascript
db.departments.insertOne({
    name: "IT",
    employees: [
        {
            name: "Arun",
            email: "arun@example.com"
        },
        {
            name: "Priya",
            email: "priya@example.com"
        }
    ]
})
```

Here, multiple employee documents are embedded inside the department document.

**When to use:**
- The number of employees is small and predictable.
- Employee data is usually accessed with department data.
- The embedded array does not grow indefinitely.

### Approach 2: Referencing

Store employees in a separate collection and keep the department ID in each employee document.

**Departments collection:**

```javascript
{
    _id: 101,
    name: "IT"
}
```

**Employees collection:**

```javascript
{
    name: "Arun",
    departmentId: 101
}
```

```javascript
{
    name: "Priya",
    departmentId: 101
}
```

Find all employees in the IT department:

```javascript
db.employees.find({
    departmentId: 101
})
```

**When to use:**
- A department can have many employees.
- Employee records are managed independently.
- The number of employees can grow significantly.

**Important:** For one-to-many relationships with potentially many child documents, storing the parent's ID in each child document is often a good approach.

## 5. Many-to-Many Relationship (N:N)

Multiple documents can be associated with multiple other documents.

**Example:** Students and Courses.

- One student can enroll in multiple courses.
- One course can have multiple students.

### Approach 1: Store References in Arrays

**Students collection:**

```javascript
{
    _id: 1,
    name: "Arun",
    courseIds: [101, 102]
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

Here, the student document stores multiple course IDs.

**When to use:**
- The number of related courses is small and predictable.
- The relationship is simple.
- The array does not grow indefinitely.

### Approach 2: Separate Relationship Collection

Create a separate `enrollments` collection to manage the relationship.

**Students collection:**

```javascript
{
    _id: 1,
    name: "Arun"
}
```

**Courses collection:**

```javascript
{
    _id: 101,
    name: "MongoDB"
}
```

**Enrollments collection:**

```javascript
{
    studentId: 1,
    courseId: 101,
    enrolledAt: new Date()
}
```

Another enrollment:

```javascript
{
    studentId: 1,
    courseId: 102,
    enrolledAt: new Date()
}
```

Find all enrollments for a student:

```javascript
db.enrollments.find({
    studentId: 1
})
```

Find all students enrolled in a course:

```javascript
db.enrollments.find({
    courseId: 101
})
```

**When to use:**
- The relationship is many-to-many.
- Relationships need independent management.
- Additional information such as enrollment date, status, or grade must be stored.

## 6. Relationship Comparison

| Relationship | Example | Common approach |
|---|---|---|
| One-to-One | User → Profile | Embedding or referencing |
| One-to-Many | Department → Employees | Parent ID in child documents |
| Many-to-Many | Students ↔ Courses | Separate relationship collection |

These are common approaches, not strict rules. Select the structure based on application requirements, data growth, and query patterns.

## 7. Using `$lookup` to Retrieve Related Documents

`$lookup` is an aggregation stage used to retrieve matching documents from another collection.

It is conceptually similar to a SQL LEFT JOIN.

**Example:** Retrieve employees along with their department information.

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

- `from`: Collection from which related data is retrieved.
- `localField`: Field in the current collection.
- `foreignField`: Matching field in the other collection.
- `as`: Name of the output array containing matching documents.

### Example Output

```javascript
{
    name: "Arun",
    departmentId: 101,
    department: [
        {
            _id: 101,
            name: "IT"
        }
    ]
}
```

**Important:** `$lookup` returns matching documents inside an array, even when only one document matches.

## 8. Using `$unwind` with `$lookup`

`$unwind` converts an array field into individual documents by deconstructing its elements.

Example:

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

After `$unwind`, the department array becomes a single embedded object for each matching employee.

## 9. SQL JOIN vs MongoDB `$lookup`

**PostgreSQL:**

```sql
SELECT
    employees.name,
    departments.name AS department
FROM employees
LEFT JOIN departments
    ON employees.department_id = departments.id;
```

**MongoDB:**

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

Both retrieve related information from separate tables or collections.

The main difference is that MongoDB also supports embedding related information directly inside documents.

## 10. Practical Exercise – Student Course Management

Create three collections:

- `students`
- `courses`
- `enrollments`

### Requirements

1. A student can enroll in multiple courses.
2. A course can have multiple students.
3. Each enrollment should store:
   - `studentId`
   - `courseId`
   - `enrolledAt`
   - `status`

### Tasks

1. Create the three collections.
2. Insert sample student documents.
3. Insert sample course documents.
4. Create enrollment documents.
5. Find all courses for a particular student.
6. Find all students for a particular course.
7. Use `$lookup` to retrieve student information along with enrollment records.

## 11. Interview Questions

**1. What is a relationship in MongoDB?**

A relationship represents how documents in different collections are associated.

**2. What are the three main relationship types?**

One-to-One, One-to-Many, and Many-to-Many.

**3. How can we implement a One-to-One relationship?**

Using embedding or referencing.

**4. How can we implement a One-to-Many relationship?**

By embedding a small number of child documents or storing the parent ID in each child document.

**5. How do we implement a Many-to-Many relationship?**

Using references, often through a separate relationship collection.

**6. What is `$lookup`?**

`$lookup` is an aggregation stage that retrieves matching documents from another collection.

**7. Is `$lookup` similar to SQL JOIN?**

Yes. It performs a similar role to a SQL LEFT OUTER JOIN.

**8. Why use a separate relationship collection?**

To manage many-to-many relationships independently and store additional relationship information.

**9. What is `$unwind`?**

`$unwind` deconstructs an array field and produces separate output documents for its elements.

**10. Can MongoDB relationships be created without foreign key constraints?**

Yes. MongoDB commonly uses document IDs as references, but it does not automatically enforce relational foreign key constraints like PostgreSQL.

## 12. Key Takeaways

- MongoDB supports One-to-One, One-to-Many, and Many-to-Many relationships.
- Relationships can be implemented using embedding or referencing.
- Use a separate relationship collection when many-to-many relationships need independent management.
- `$lookup` retrieves related documents from another collection.
- `$unwind` converts array elements into individual output documents.
- Choose relationship structures based on application requirements and query patterns.

---

**Status:** Covered One-to-One, One-to-Many, Many-to-Many relationships, embedding, referencing, `$lookup`, and `$unwind` with practical examples.