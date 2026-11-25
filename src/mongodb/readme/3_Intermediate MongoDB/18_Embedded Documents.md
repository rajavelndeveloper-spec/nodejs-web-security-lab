# Lesson 18: Embedded Documents in MongoDB

## 1. Introduction

An embedded document is a document nested inside another document.

MongoDB allows us to store related information together using nested documents.

For example, an employee can have:
- Personal information
- Address information
- Contact information
- Job information

Instead of storing everything as separate flat fields, we can group related information inside embedded documents.

### Example

```javascript
{
    name: "Arun",
    age: 25,
    department: "IT",

    address: {
        street: "Anna Nagar",
        city: "Chennai",
        state: "Tamil Nadu",
        pincode: 600040
    }
}
```

Here:
- `name`, `age`, and `department` are normal fields.
- `address` is an embedded document.
- `street`, `city`, `state`, and `pincode` are fields inside the embedded document.

---

## 2. Prepare the Collection

Switch to the database:

```javascript
use student_management
```

Insert sample documents:

```javascript
db.embedded_employees.insertMany([
    {
        name: "Arun",
        age: 25,
        department: "IT",
        salary: 50000,
        address: {
            street: "Anna Nagar",
            city: "Chennai",
            state: "Tamil Nadu",
            pincode: 600040
        }
    },
    {
        name: "Priya",
        age: 27,
        department: "HR",
        salary: 45000,
        address: {
            street: "RS Puram",
            city: "Coimbatore",
            state: "Tamil Nadu",
            pincode: 641002
        }
    },
    {
        name: "Vijay",
        age: 24,
        department: "Finance",
        salary: 40000,
        address: {
            street: "KK Nagar",
            city: "Madurai",
            state: "Tamil Nadu",
            pincode: 625020
        }
    }
])
```

Verify:

```javascript
db.embedded_employees.find()
```

---

## 3. Access Embedded Fields Using Dot Notation

MongoDB uses dot notation (`.`) to access fields inside embedded documents.

### Example 1: Find employees from Chennai

```javascript
db.embedded_employees.find({
    "address.city": "Chennai"
})
```

This checks the `city` field inside the `address` document.

### Example 2: Find employees from Tamil Nadu

```javascript
db.embedded_employees.find({
    "address.state": "Tamil Nadu"
})
```

### Example 3: Find employees with pincode 641002

```javascript
db.embedded_employees.find({
    "address.pincode": 641002
})
```

**Important:** Always use quotes around dotted field names in JavaScript object query syntax.

---

## 4. Query Using Multiple Embedded Fields

We can combine multiple conditions.

### Example: Find employees from Chennai whose pincode is 600040

```javascript
db.embedded_employees.find({
    "address.city": "Chennai",
    "address.pincode": 600040
})
```

MongoDB applies an implicit AND between these conditions.

### Example: Find employees whose pincode is greater than 600000

```javascript
db.embedded_employees.find({
    "address.pincode": {
        $gt: 600000
    }
})
```

---

## 5. Exact Embedded Document Matching

There are two ways to query embedded documents.

### Method 1: Dot Notation

```javascript
db.embedded_employees.find({
    "address.city": "Chennai"
})
```

This checks only the specified nested field.

### Method 2: Exact Embedded Document Matching

```javascript
db.embedded_employees.find({
    address: {
        street: "Anna Nagar",
        city: "Chennai",
        state: "Tamil Nadu",
        pincode: 600040
    }
})
```

This checks whether the entire embedded document matches.

### Difference

| Dot notation | Exact embedded matching |
|---|---|
| Checks a specific nested field | Checks the entire embedded document |
| Other nested fields can exist | The embedded document must match exactly |
| Field order does not matter for the individual field query | Field order matters in embedded document equality |

**Recommendation:** Prefer dot notation when querying individual nested fields.

---

## 6. Projection with Embedded Documents

We can retrieve only selected fields from an embedded document.

Example: Retrieve employee name and address city.

```javascript
db.embedded_employees.find(
    {},
    {
        name: 1,
        "address.city": 1,
        _id: 0
    }
)
```

Expected output:

```javascript
{
    name: "Arun",
    address: {
        city: "Chennai"
    }
}
```

---

## 7. Update Embedded Documents

We can update nested fields using dot notation with update operators.

### Example: Update Arun's city

Change Chennai to Bangalore:

```javascript
db.embedded_employees.updateOne(
    {
        name: "Arun"
    },
    {
        $set: {
            "address.city": "Bangalore"
        }
    }
)
```

Verify:

```javascript
db.embedded_employees.findOne({
    name: "Arun"
})
```

Only the city field changes. Other address fields remain unchanged.

### Important: Updating the Entire Embedded Document

```javascript
db.embedded_employees.updateOne(
    {
        name: "Arun"
    },
    {
        $set: {
            address: {
                city: "Mumbai"
            }
        }
    }
)
```

This replaces the existing `address` value with the new embedded document.

The previous `street`, `state`, and `pincode` fields are removed.

**Remember:**
- Use `"address.city"` to update one nested field.
- Use `address` to replace the entire embedded document.

---

## 8. Delete an Embedded Field

We can remove a nested field using `$unset`.

Example: Remove the pincode from Arun's address.

```javascript
db.embedded_employees.updateOne(
    {
        name: "Arun"
    },
    {
        $unset: {
            "address.pincode": ""
        }
    }
)
```

The remaining address fields are preserved.

---

## 9. Real-World Example – E-commerce Order

Consider an e-commerce order:

```javascript
{
    orderId: 101,
    customerName: "Arun",

    shippingAddress: {
        street: "Anna Nagar",
        city: "Chennai",
        state: "Tamil Nadu",
        pincode: 600040
    },

    payment: {
        method: "UPI",
        status: "Completed",
        amount: 2500
    }
}
```

Here:
- `shippingAddress` is an embedded document.
- `payment` is another embedded document.

### Find orders from Chennai

```javascript
db.orders.find({
    "shippingAddress.city": "Chennai"
})
```

### Find completed UPI payments

```javascript
db.orders.find({
    "payment.method": "UPI",
    "payment.status": "Completed"
})
```

Embedded documents are useful when related data is commonly accessed together.

---

## 10. Embedded Documents vs Flat Structure

### Flat Structure

```javascript
{
    name: "Arun",
    street: "Anna Nagar",
    city: "Chennai",
    state: "Tamil Nadu",
    pincode: 600040
}
```

### Embedded Structure

```javascript
{
    name: "Arun",
    address: {
        street: "Anna Nagar",
        city: "Chennai",
        state: "Tamil Nadu",
        pincode: 600040
    }
}
```

| Flat structure | Embedded structure |
|---|---|
| All fields are at the same level | Related fields are grouped together |
| Can become difficult to manage with many related fields | Better organization for related data |
| No nested access required | Uses dot notation for nested access |

---

## 11. Practical Exercises

Use the `embedded_employees` collection.

1. Insert an employee with an embedded `address` document.
2. Find employees from Coimbatore.
3. Find employees from Tamil Nadu with pincode greater than 600000.
4. Retrieve only employee names and address cities.
5. Update an employee's nested city using `$set`.
6. Change an employee's entire address document.
7. Remove an employee's nested pincode using `$unset`.
8. Find employees whose salary is greater than 40000 and whose address city is Chennai.

---

## 12. Interview Questions

1. What is an embedded document in MongoDB?
2. How do you access nested fields?
3. What is dot notation?
4. What is the difference between dot notation and exact embedded document matching?
5. How do you update a nested field?
6. What happens when you update an entire embedded document using `$set`?
7. How do you delete a nested field?
8. What are the advantages of embedded documents?

---

## 13. Key Takeaways

- An embedded document is a document nested inside another document.
- MongoDB supports nested objects directly.
- Dot notation (`address.city`) is used to access nested fields.
- Dot notation is useful for filtering, projection, updating, and deleting nested fields.
- Updating `"address.city"` changes only that nested field.
- Updating `address` replaces the entire embedded document value.
- Embedded documents help organize related information.

**Next Lesson: Lesson 19 – Arrays in MongoDB**