# Lesson 25 – Embedding vs Referencing in MongoDB

## 1. Introduction

In MongoDB, related data can be stored using two approaches:

1. **Embedding:** Store related data inside the same document.
2. **Referencing:** Store related data in separate documents and connect them using IDs.

Choosing the right approach is important for database performance, scalability, and maintainability.

## 2. Embedding vs Referencing – Basic Difference

### Embedding Example

```javascript
{
    _id: 1,
    name: "Arun",
    department: {
        name: "IT",
        location: "Chennai"
    }
}
```

Here, employee and department information are stored together.

### Referencing Example

**Employees collection:**

```javascript
{
    _id: 1,
    name: "Arun",
    departmentId: 101
}
```

**Departments collection:**

```javascript
{
    _id: 101,
    name: "IT",
    location: "Chennai"
}
```

Here, employee and department information are stored separately and connected using `departmentId`.

## 3. Comparison Between Embedding and Referencing

| Feature | Embedding | Referencing |
|---|---|---|
| Storage | Same document | Separate documents |
| Retrieval | Usually one query | Multiple queries or `$lookup` |
| Data duplication | Can occur | Usually reduced |
| Updates | Related data updated in parent document | Related documents updated independently |
| Document size | Can grow | Keeps documents separate |
| Best suited for | Small, closely related data | Large or independently managed data |

## 4. When Should We Use Embedding?

Use embedding when:

1. Related data is frequently accessed together.
2. Related data is relatively small.
3. The relationship is one-to-one or one-to-few.
4. Related data does not grow indefinitely.
5. You want to retrieve everything with one query.

### Real-World Example – User and Address

```javascript
db.users.insertOne({
    name: "Arun",
    email: "arun@example.com",
    addresses: [
        {
            type: "Home",
            city: "Chennai",
            pincode: 600001
        },
        {
            type: "Office",
            city: "Coimbatore",
            pincode: 641001
        }
    ]
})
```

Retrieve the user and addresses:

```javascript
db.users.findOne({
    name: "Arun"
})
```

**Why embedding?**

- Addresses are accessed with the user.
- The number of addresses is expected to remain limited.
- No additional query is needed to retrieve addresses.

## 5. When Should We Use Referencing?

Use referencing when:

1. Related data is large.
2. Related data changes frequently and independently.
3. Multiple documents share the same information.
4. The relationship is many-to-many.
5. Embedding would create unbounded arrays.
6. Related records need to be managed separately.

### Real-World Example – Department and Employees

**Departments collection:**

```javascript
db.departments.insertOne({
    _id: 101,
    name: "IT",
    location: "Chennai"
})
```

**Employees collection:**

```javascript
db.employees.insertMany([
    {
        name: "Arun",
        departmentId: 101
    },
    {
        name: "Priya",
        departmentId: 101
    },
    {
        name: "Vijay",
        departmentId: 101
    }
])
```

Find employees belonging to IT:

```javascript
db.employees.find({
    departmentId: 101
})
```

Retrieve employees with department information:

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

**Why referencing?**

- A department can have many employees.
- Employee records are managed independently.
- Department information is shared by multiple employees.
- We avoid duplicating department details in every employee document.

## 6. Real-World Examples

### Example 1: E-commerce Application

Consider an order containing multiple products.

**Orders collection:**

```javascript
{
    _id: 501,
    customerId: 1,
    items: [
        {
            productId: 101,
            productName: "Laptop",
            quantity: 1,
            price: 75000
        },
        {
            productId: 102,
            productName: "Mouse",
            quantity: 2,
            price: 1000
        }
    ],
    totalAmount: 77000
}
```

Here:

- `customerId` references the customer.
- `items` is an embedded array.
- Product details such as name and price are stored as an order-time snapshot.

**Why this design?**

- Order items are usually retrieved with the order.
- The original product price must be preserved.
- Historical orders should not change when the current product price changes.

### Example 2: Social Media Application

Consider users and their posts.

**Users collection:**

```javascript
{
    _id: 1,
    name: "Arun",
    email: "arun@example.com"
}
```

**Posts collection:**

```javascript
{
    _id: 101,
    userId: 1,
    content: "Learning MongoDB",
    createdAt: new Date()
}
```

**Why referencing?**

- A user can create thousands of posts.
- Posts are independently managed.
- Posts can be queried and paginated separately.
- Embedding every post inside the user could create an oversized document.

### Example 3: User and Profile

```javascript
{
    _id: 1,
    name: "Arun",
    profile: {
        age: 25,
        city: "Chennai"
    }
}
```

**Why embedding?**

Profile information is small and usually accessed together with user information.

## 7. What is a Hybrid Approach?

A hybrid approach means using both embedding and referencing in the same schema.

This is common in real-world MongoDB applications.

### Example – E-commerce Order

```javascript
{
    _id: 501,

    customerId: 1,

    shippingAddress: {
        city: "Chennai",
        state: "Tamil Nadu",
        pincode: 600001
    },

    items: [
        {
            productId: 101,
            productName: "Laptop",
            quantity: 1,
            price: 75000
        },
        {
            productId: 102,
            productName: "Mouse",
            quantity: 2,
            price: 1000
        }
    ],

    totalAmount: 77000
}
```

### Design Decisions

| Field | Approach | Reason |
|---|---|---|
| `customerId` | Referencing | Customer is managed separately |
| `shippingAddress` | Embedding | Address snapshot belongs to the order |
| `items` | Embedding | Items are retrieved with the order |
| `productId` | Referencing-style ID | Identifies the original product |

**Important:** A hybrid schema is not a special MongoDB feature. It means combining embedding and referencing where each makes sense.

## 8. Performance Considerations

### Embedding

```javascript
db.users.findOne({
    _id: 1
})
```

The user and embedded profile are retrieved together.

### Referencing

```javascript
const employee = db.employees.findOne({
    name: "Arun"
});

const department = db.departments.findOne({
    _id: employee.departmentId
});
```

Two separate queries are used.

Alternatively, use `$lookup` to retrieve related information in one aggregation pipeline.

### Important Performance Points

- Embedding can reduce the number of queries.
- Referencing can reduce duplication and document growth.
- `$lookup` is useful for combining referenced data, but it has processing cost.
- Index fields used frequently for filtering and joining.
- Consider actual query patterns and data size before choosing.

## 9. Atomicity Difference

MongoDB guarantees atomicity for writes to a single document.

### Embedding Example

```javascript
db.orders.updateOne(
    { _id: 501 },
    {
        $set: {
            "items.0.quantity": 2
        }
    }
)
```

The update to the order document is atomic.

### Referencing Example

Suppose we need to update both an employee document and a department document.

These are separate documents. If both updates must succeed or fail together, use a MongoDB transaction.

**Important:** Referencing does not automatically mean transactions are required. Use transactions when multiple document changes must be atomic.

## 10. Decision-Making Guide

Use this simple guide when designing your MongoDB schema.

| Question | Suggested approach |
|---|---|
| Is related data small and accessed together? | Embedding |
| Can related data grow indefinitely? | Referencing |
| Is the data shared by multiple documents? | Referencing |
| Is related data managed independently? | Referencing |
| Do you need both approaches? | Hybrid schema |

## 11. Practical Exercise – E-commerce Database Design

Design an e-commerce database with these collections:

- `users`
- `products`
- `categories`
- `orders`
- `reviews`

### Requirements

1. One user can place multiple orders.
2. One order can contain multiple products.
3. One product belongs to one category.
4. One product can have multiple reviews.
5. One user can write multiple reviews.
6. Product prices may change over time.
7. Orders must preserve the original product price.

### Tasks

1. Decide which fields should be embedded.
2. Decide which fields should be referenced.
3. Create sample documents for all five collections.
4. Use `$lookup` to retrieve an order with customer information.
5. Use `$lookup` to retrieve a product with its category.
6. Explain why you selected embedding or referencing for each relationship.

## 12. Interview Questions

**1. What is the difference between embedding and referencing?**

Embedding stores related data inside the same document, whereas referencing stores related data separately and connects it using document IDs.

**2. When should we use embedding?**

When related data is small, frequently accessed together, and does not grow indefinitely.

**3. When should we use referencing?**

When related data is large, shared, independently managed, or can grow significantly.

**4. Can we use embedding and referencing together?**

Yes. This is called a hybrid schema design.

**5. What is an unbounded array?**

An array that continues growing without a predictable limit, potentially causing document size problems.

**6. What is the maximum MongoDB document size?**

16 MiB.

**7. Why do e-commerce orders embed product information?**

To preserve historical information such as product name and price at the time of purchase.

**8. Does embedding always improve performance?**

No. It can reduce additional queries, but large embedded documents can increase document size and update costs.

**9. Does referencing always require `$lookup`?**

No. We can retrieve referenced documents using separate queries or combine them using `$lookup`.

**10. What is a hybrid schema?**

A schema that combines embedding and referencing based on application requirements.

## 13. Key Takeaways

- Embedding stores related information inside the same document.
- Referencing stores related documents separately using IDs.
- Embedding is suitable for small, closely related data.
- Referencing is suitable for large, shared, or independently managed data.
- Hybrid schema design combines both approaches.
- E-commerce orders commonly embed order items and reference customers.
- Always design based on query patterns, data growth, and application requirements.

---

**Status:** Covered embedding, referencing, hybrid schema design, performance considerations, atomicity, and real-world e-commerce and social media examples.