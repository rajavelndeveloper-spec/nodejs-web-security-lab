# Lesson 46: Mongoose Population (populate())

## 1. What is Mongoose Population?

`populate()` is a Mongoose feature that replaces a referenced document ID with the actual document from another collection.

In MongoDB, we commonly store references using ObjectIds.

### Example

**Users collection**

```javascript
{
    _id: ObjectId("..."),
    name: "Arun",
    email: "arun@gmail.com"
}
```

**Orders collection**

```javascript
{
    _id: ObjectId("..."),
    product: "Laptop",
    amount: 75000,
    user: ObjectId("...")
}
```

The `user` field stores the user's ObjectId.

Without `populate()`:

```javascript
{
    product: "Laptop",
    user: "USER_OBJECT_ID"
}
```

With `populate("user")`:

```javascript
{
    product: "Laptop",
    user: {
        name: "Arun",
        email: "arun@gmail.com"
    }
}
```

## 2. Why Do We Need populate()?

Consider an e-commerce application with:

- Users collection.
- Products collection.
- Orders collection.

An order stores the user ID and product ID.

When retrieving an order, we may also need:

- Customer name.
- Customer email.
- Product name.
- Product price.

Without `populate()`, we would need to query each collection separately and combine the results in application code.

With `populate()`, Mongoose handles the reference resolution for us.

**Important:** `populate()` is not a database foreign-key JOIN. Mongoose retrieves referenced documents using additional database queries and combines the results.

## 3. Define Referenced Schemas

Let's create two collections: Users and Orders.

### models/user.model.js

```javascript
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true
    }
});

module.exports = mongoose.model("User", userSchema);
```

### models/order.model.js

```javascript
const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
    product: {
        type: String,
        required: true
    },

    amount: {
        type: Number,
        required: true
    },

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
});

module.exports = mongoose.model("Order", orderSchema);
```

### Understanding ref

```javascript
user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
}
```

- `ObjectId`: Stores the referenced document's ID.
- `ref: "User"`: Identifies the Mongoose model to use during population.
- The `ref` value must match the registered model name.

## 4. Create User and Order Documents

First, create a user.

```javascript
const User = require("./models/user.model");
const Order = require("./models/order.model");

const user = await User.create({
    name: "Arun",
    email: "arun@gmail.com"
});
```

Now create an order using the user's ID.

```javascript
const order = await Order.create({
    product: "Laptop",
    amount: 75000,
    user: user._id
});
```

MongoDB stores the user's ObjectId in the order document.

Stored order:

```javascript
{
    _id: ObjectId("..."),
    product: "Laptop",
    amount: 75000,
    user: ObjectId("...")
}
```

## 5. Basic populate() Example

Retrieve orders with user details:

```javascript
const orders = await Order.find()
    .populate("user");
```

Mongoose retrieves the referenced User document and replaces the ObjectId in the returned result with the populated document.

Example result:

```javascript
[
    {
        _id: "...",
        product: "Laptop",
        amount: 75000,
        user: {
            _id: "...",
            name: "Arun",
            email: "arun@gmail.com"
        }
    }
]
```

Populate a single order:

```javascript
const order = await Order.findById(orderId)
    .populate("user");
```

## 6. Select Specific Fields Using populate()

Sometimes we don't need all user information.

We can use the `select` option.

```javascript
const orders = await Order.find()
    .populate("user", "name email");
```

Example result:

```javascript
[
    {
        product: "Laptop",
        amount: 75000,
        user: {
            name: "Arun",
            email: "arun@gmail.com"
        }
    }
]
```

We can also exclude fields using `-`.

```javascript
const orders = await Order.find()
    .populate("user", "-email");
```

This retrieves user information without the email field.

**Real-world use:** Avoid returning unnecessary or sensitive information, such as password hashes.

## 7. Populate with Conditions Using match

Suppose we want to populate only users whose name is Arun.

We can use `match`.

```javascript
const orders = await Order.find()
    .populate({
        path: "user",
        match: {
            name: "Arun"
        }
    });
```

Important behaviour:

- Original orders are still returned.
- If the referenced user does not match, `user` becomes `null`.
- `match` does not filter the original orders.

Example result:

```javascript
[
    {
        product: "Laptop",
        amount: 75000,
        user: {
            name: "Arun"
        }
    },
    {
        product: "Mobile",
        amount: 30000,
        user: null
    }
]
```

If you want to filter orders based on user fields, consider MongoDB aggregation with `$lookup` and `$match`.

## 8. Populate Multiple References

Suppose an order contains both user and product references.

### models/product.model.js

```javascript
const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    name: String,
    price: Number
});

module.exports = mongoose.model("Product", productSchema);
```

Update the Order Schema:

```javascript
const orderSchema = new mongoose.Schema({
    amount: Number,

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },

    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product"
    }
});
```

Populate both references:

```javascript
const orders = await Order.find()
    .populate("user")
    .populate("product");
```

Alternatively:

```javascript
const orders = await Order.find()
    .populate([
        { path: "user", select: "name email" },
        { path: "product", select: "name price" }
    ]);
```

Example result:

```javascript
[
    {
        amount: 75000,
        user: {
            name: "Arun",
            email: "arun@gmail.com"
        },
        product: {
            name: "Laptop",
            price: 75000
        }
    }
]
```

## 9. Populate Arrays of References

Suppose one user has multiple orders.

We can store an array of ObjectIds.

### User Schema

```javascript
const userSchema = new mongoose.Schema({
    name: String,

    email: String,

    orders: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Order"
        }
    ]
});
```

Create orders and add their IDs to the user:

```javascript
const order1 = await Order.create({
    product: "Laptop",
    amount: 75000,
    user: userId
});

const order2 = await Order.create({
    product: "Mobile",
    amount: 30000,
    user: userId
});

await User.findByIdAndUpdate(
    userId,
    {
        $push: {
            orders: {
                $each: [order1._id, order2._id]
            }
        }
    }
);
```

Retrieve the user with all orders:

```javascript
const user = await User.findById(userId)
    .populate("orders");
```

Example result:

```javascript
{
    name: "Arun",
    email: "arun@gmail.com",
    orders: [
        {
            product: "Laptop",
            amount: 75000
        },
        {
            product: "Mobile",
            amount: 30000
        }
    ]
}
```

**Important:** An ever-growing array of order IDs can become unbounded. For large applications, it is often better to store `user` on each order and retrieve orders using:

```javascript
const orders = await Order.find({
    user: userId
});
```

## 10. Nested Population

Sometimes a referenced document contains another reference.

Example:

```text
User
 └── Orders
      └── Product
```

We want to retrieve user information, orders and product information.

Use nested `populate()`:

```javascript
const user = await User.findById(userId)
    .populate({
        path: "orders",
        populate: {
            path: "product"
        }
    });
```

Select specific fields:

```javascript
const user = await User.findById(userId)
    .populate({
        path: "orders",
        select: "amount product",
        populate: {
            path: "product",
            select: "name price"
        }
    });
```

Nested population is useful for:

- E-commerce applications.
- Blog systems.
- Order management systems.
- Applications with multiple related collections.

## 11. Virtual Populate

Virtual Populate allows us to retrieve related documents without storing an array of their ObjectIds in the parent document.

Example:

- User collection.
- Order collection.
- Each order stores the user's ObjectId.
- User does not store an array of order IDs.

We can still retrieve all orders belonging to a user.

### Define Virtual Populate

In the User Schema:

```javascript
const userSchema = new mongoose.Schema(
    {
        name: String,
        email: String
    },
    {
        toJSON: { virtuals: true },
        toObject: { virtuals: true }
    }
);

userSchema.virtual("orders", {
    ref: "Order",
    localField: "_id",
    foreignField: "user"
});
```

### Understanding the Options

| Option | Meaning |
|---|---|
| `ref` | Referenced model |
| `localField` | Field in the current model |
| `foreignField` | Matching field in the referenced model |

### Retrieve User with Orders

```javascript
const user = await User.findById(userId)
    .populate("orders");
```

Mongoose finds orders where:

```javascript
Order.find({
    user: userId
});
```

The orders are attached to the returned user object as a virtual field.

**Important:** Virtual populate does not store an `orders` field in the user document. It retrieves related documents when you populate the virtual.

## 12. populate() vs SQL JOIN vs MongoDB $lookup

| Feature | Mongoose populate() | SQL JOIN | MongoDB $lookup |
|---|---|---|---|
| Used with | Mongoose | Relational databases | MongoDB aggregation |
| Purpose | Resolve document references | Combine table rows | Combine collection documents |
| Execution | Additional database queries | Database query execution | Aggregation pipeline |
| Result | Populated Mongoose documents | Joined rows | Joined documents in an array |
| Works without Mongoose | No | Yes | Yes |

### SQL JOIN Example

```sql
SELECT
    orders.product,
    orders.amount,
    users.name,
    users.email
FROM orders
JOIN users
    ON orders.user_id = users.id;
```

### MongoDB $lookup Example

```javascript
db.orders.aggregate([
    {
        $lookup: {
            from: "users",
            localField: "user",
            foreignField: "_id",
            as: "userDetails"
        }
    }
]);
```

### Mongoose populate() Example

```javascript
const orders = await Order.find()
    .populate("user");
```

**Remember:**

- SQL uses JOIN.
- MongoDB aggregation uses `$lookup`.
- Mongoose uses `populate()`.

They solve similar data-retrieval problems, but their internal execution is different.

## 13. populate() in Express API

Let's implement a real-world API.

**controllers/order.controller.js**

```javascript
const Order = require("../models/order.model");

const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find()
            .populate("user", "name email")
            .populate("product", "name price");

        return res.status(200).json({
            success: true,
            count: orders.length,
            data: orders
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    getAllOrders
};
```

### Route

```javascript
const express = require("express");

const {
    getAllOrders
} = require("../controllers/order.controller");

const router = express.Router();

router.get("/", getAllOrders);

module.exports = router;
```

API:

**GET** `/api/orders`

Example response:

```json
{
    "success": true,
    "count": 1,
    "data": [
        {
            "amount": 75000,
            "user": {
                "name": "Arun",
                "email": "arun@gmail.com"
            },
            "product": {
                "name": "Laptop",
                "price": 75000
            }
        }
    ]
}
```

## 14. Performance Considerations

`populate()` is convenient, but we should use it carefully in production.

### 1. Select Only Required Fields

```javascript
const orders = await Order.find()
    .populate("user", "name email");
```

Avoid retrieving unnecessary fields.

### 2. Avoid Deep Population

Populating multiple levels can increase database queries and response size.

Use nested population only when required.

### 3. Use Pagination

```javascript
const orders = await Order.find()
    .skip(0)
    .limit(10)
    .populate("user", "name email");
```

### 4. Index Reference Fields

If we frequently query orders by user ID, create an index:

```javascript
orderSchema.index({ user: 1 });
```

### 5. Handle Missing References

If the referenced document does not exist:

- A single populated reference generally becomes `null`.
- An array of populated references generally omits missing documents.

### 6. Understand populate() Execution

`populate()` is not a free operation. Mongoose retrieves referenced documents using additional database queries and combines the results.

For complex reporting or server-side filtering across collections, MongoDB aggregation with `$lookup` may be more suitable.

## 15. Important populate() Syntax

| Syntax | Purpose |
|---|---|
| `.populate("user")` | Populate user reference |
| `.populate("user", "name email")` | Select specific user fields |
| `.populate({ path: "user", match: {...} })` | Populate with a condition |
| `.populate(["user", "product"])` | Populate multiple references |
| `.populate({ path: "orders", populate: {...} })` | Nested population |
| `.populate("orders")` | Populate an array of references |
| `.populate("orders")` on a virtual | Retrieve virtual related documents |

## 16. Practical Exercise

Build an E-commerce Order Management application.

### Collections

**Users**
- name
- email

**Products**
- name
- price
- category

**Orders**
- user (ObjectId reference)
- product (ObjectId reference)
- quantity
- totalAmount

### Tasks

1. Create User, Product and Order Schemas.
2. Add `ref` to the Order Schema.
3. Create at least three users.
4. Create at least five products.
5. Create orders for different users.
6. Retrieve all orders using `populate()`.
7. Retrieve only user name and email.
8. Populate both user and product references.
9. Retrieve a user with all their orders.
10. Implement virtual populate for user orders.
11. Implement an Express API to retrieve populated orders.
12. Test the results in Postman.

## 17. Interview Questions

**1. What is Mongoose populate()?**

It is a Mongoose feature that replaces referenced document IDs with actual documents from another collection.

**2. Why do we use populate()?**

To retrieve related information without manually querying and combining each collection in application code.

**3. What is the purpose of ref?**

It identifies the Mongoose model associated with a referenced ObjectId.

**4. What is the difference between populate() and $lookup?**

`populate()` is a Mongoose feature that retrieves referenced documents using additional queries. `$lookup` is a MongoDB aggregation stage that combines collection data within an aggregation pipeline.

**5. How do you populate multiple references?**

```javascript
Order.find()
    .populate("user")
    .populate("product");
```

**6. What is nested population?**

It means populating a referenced document that itself contains another reference.

**7. What is virtual populate?**

It retrieves related documents without storing an array of their ObjectIds in the parent document.

**8. What happens if a referenced document does not exist?**

A single populated reference generally becomes `null`.

**9. Can we select specific fields while populating?**

Yes. Use the `select` option.

**10. Does populate() work like a SQL JOIN internally?**

They have similar purposes, but they work differently. Mongoose generally uses additional queries, whereas SQL JOIN is executed by the relational database engine.

## 18. Lesson 46 Summary

- Learned what Mongoose Population is.
- Understood how `ref` connects Mongoose models.
- Retrieved referenced documents using `populate()`.
- Learned field selection using `select`.
- Applied conditions using `match`.
- Populated multiple references.
- Learned arrays of references and nested population.
- Implemented virtual populate.
- Compared `populate()`, SQL JOIN and MongoDB `$lookup`.
- Understood performance considerations.
- Implemented populated data retrieval through Express APIs.

**Next Lesson: Lesson 47 – Mongoose Query Building**

We will learn how to build advanced database queries using filtering, sorting, projection, chaining, comparison operators and dynamic query conditions.