# Lesson 49: Transactions with Mongoose

## 1. What is a Transaction?

A transaction is a group of database operations treated as one logical unit.

Either **all operations succeed**, or **all operations are rolled back**.

Transactions follow the ACID properties:

| Property | Meaning |
|---|---|
| Atomicity | All operations succeed or none do |
| Consistency | Data remains valid |
| Isolation | Concurrent transactions are handled safely |
| Durability | Committed changes are persisted |

### Real-World Example

Suppose a customer transfers ₹1,000 from Account A to Account B.

- Deduct ₹1,000 from Account A.
- Add ₹1,000 to Account B.

If the second operation fails, the first operation should also be rolled back.

That is the purpose of a transaction.

---

## 2. Why Do We Need Transactions in MongoDB?

MongoDB supports atomic writes at the single-document level.

But sometimes one business operation modifies multiple documents or collections.

Examples:

- E-commerce order and inventory updates.
- Bank transfers between accounts.
- Wallet debit and credit.
- Booking and seat allocation.
- Payment and order status updates.

Transactions ensure that related changes are committed together.

---

## 3. MongoDB Transaction Requirements

MongoDB transactions require a **replica set or sharded cluster**.

They do not work on a standalone MongoDB server.

Since a local MongoDB replica set was configured earlier, it can be used for transaction practice.

Check the replica set:

```javascript
rs.status();
```

Check the current connection:

```javascript
db.hello();
```

Look for the replica set name in the output.

If you see a `setName` such as `rs0`, your connection is to a replica set.

---

## 4. Mongoose Transaction Methods

Mongoose provides session-based transaction methods.

| Method | Purpose |
|---|---|
| `mongoose.startSession()` | Creates a session |
| `session.startTransaction()` | Starts a transaction |
| `session.commitTransaction()` | Saves all transaction changes |
| `session.abortTransaction()` | Rolls back transaction changes |
| `session.endSession()` | Ends the session |

A session represents a logical connection context used to group database operations.

All operations belonging to the transaction must use the same session.

---

## 5. Basic Transaction Example

Assume we have two accounts.

**Account A:**

```javascript
{
  name: "Arun",
  balance: 5000
}
```

**Account B:**

```javascript
{
  name: "Priya",
  balance: 2000
}
```

We want to transfer ₹1,000 from Arun to Priya.

### Implementation

```javascript
const mongoose = require("mongoose");

const transferMoney = async () => {
  const session = await mongoose.startSession();

  try {
    session.startTransaction();

    await Account.updateOne(
      { name: "Arun" },
      { $inc: { balance: -1000 } },
      { session }
    );

    await Account.updateOne(
      { name: "Priya" },
      { $inc: { balance: 1000 } },
      { session }
    );

    await session.commitTransaction();

    console.log("Transaction committed successfully");

  } catch (error) {
    await session.abortTransaction();

    console.error("Transaction failed:", error);

  } finally {
    await session.endSession();
  }
};
```

### Important: Why Do We Pass `{ session }`?

```javascript
{ session }
```

This tells Mongoose that the operation belongs to the current transaction.

If we forget to pass the session to an operation, that operation will not participate in the transaction.

**Remember:** All related database operations must use the same session.

---

## 6. What Happens If an Operation Fails?

Suppose the first operation succeeds:

```javascript
await Account.updateOne(
  { name: "Arun" },
  { $inc: { balance: -1000 } },
  { session }
);
```

But the second operation fails:

```javascript
await Account.updateOne(
  { name: "Priya" },
  { $inc: { balance: 1000 } },
  { session }
);
```

The catch block executes:

```javascript
await session.abortTransaction();
```

The first operation is also rolled back.

### Transaction Flow

1. Start transaction.
2. Debit Account A.
3. Credit Account B.
4. If successful, commit.
5. If any operation fails, abort.
6. End the session.

This prevents partial database updates.

---

## 7. Check Whether Updates Actually Happened

A transaction can execute without throwing an error even when an update matches zero documents.

For example:

```javascript
await Account.updateOne(
  { name: "Arun" },
  { $inc: { balance: -1000 } },
  { session }
);
```

If Arun does not exist, MongoDB may simply return `matchedCount: 0`.

We should check the result.

### Debit Operation

```javascript
const debit = await Account.updateOne(
  {
    name: "Arun",
    balance: { $gte: 1000 }
  },
  {
    $inc: { balance: -1000 }
  },
  { session }
);

if (debit.matchedCount !== 1) {
  throw new Error(
    "Account not found or insufficient balance"
  );
}
```

### Credit Operation

```javascript
const credit = await Account.updateOne(
  { name: "Priya" },
  { $inc: { balance: 1000 } },
  { session }
);

if (credit.matchedCount !== 1) {
  throw new Error("Destination account not found");
}
```

If either condition fails, the transaction should be aborted.

The balance condition protects against deducting more money than is available. The update is atomic at the document level.

---

## 8. Recommended Approach: `session.withTransaction()`

Mongoose also supports MongoDB's `withTransaction()` API.

It handles transaction commit, abort and certain retryable transaction errors automatically.

### Example

```javascript
const transferMoney = async () => {
  const session = await mongoose.startSession();

  try {
    await session.withTransaction(async () => {

      const debit = await Account.updateOne(
        {
          name: "Arun",
          balance: { $gte: 1000 }
        },
        {
          $inc: { balance: -1000 }
        },
        { session }
      );

      if (debit.matchedCount !== 1) {
        throw new Error(
          "Insufficient balance or account not found"
        );
      }

      const credit = await Account.updateOne(
        { name: "Priya" },
        { $inc: { balance: 1000 } },
        { session }
      );

      if (credit.matchedCount !== 1) {
        throw new Error("Destination account not found");
      }
    });

    console.log("Money transferred successfully");

  } catch (error) {
    console.error("Transfer failed:", error);
    throw error;

  } finally {
    await session.endSession();
  }
};
```

### Why Is This Approach Useful?

- Automatically commits when the callback succeeds.
- Aborts when the callback throws an error.
- Handles certain transient transaction errors with retries.
- Reduces manual transaction management code.

Prefer `withTransaction()` for most application-level transaction implementations.

### Important Rules

1. The callback may execute more than once because of automatic retries.
2. Do not perform external side effects such as sending emails or charging a payment provider inside the callback.
3. Do not run parallel operations such as `Promise.all()` inside one transaction session.
4. Keep transactions short to reduce conflicts and resource usage.

---

## 9. Real-World Example: E-commerce Order

Suppose we have three models:

- `Product`
- `Order`
- `Payment`

When a customer places an order:

1. Check product stock.
2. Reduce product stock.
3. Create the order.
4. Create the payment record.
5. Commit everything together.

### Transaction Implementation

```javascript
const mongoose = require("mongoose");

const placeOrder = async (productId, quantity, userId) => {
  const session = await mongoose.startSession();

  try {
    let createdOrder;

    await session.withTransaction(async () => {

      // 1. Reduce stock only if sufficient stock exists
      const product = await Product.findOneAndUpdate(
        {
          _id: productId,
          stock: { $gte: quantity }
        },
        {
          $inc: { stock: -quantity }
        },
        {
          new: true,
          session
        }
      );

      if (!product) {
        throw new Error(
          "Product not found or insufficient stock"
        );
      }

      // 2. Calculate total
      const totalAmount = product.price * quantity;

      // 3. Create order
      const [order] = await Order.create(
        [{
          user: userId,
          product: productId,
          quantity,
          totalAmount,
          status: "confirmed"
        }],
        { session }
      );

      // 4. Create payment record
      await Payment.create(
        [{
          order: order._id,
          user: userId,
          amount: totalAmount,
          status: "pending"
        }],
        { session }
      );

      createdOrder = order;
    });

    return createdOrder;

  } finally {
    await session.endSession();
  }
};
```

All three database operations participate in the same transaction.

If order creation fails after stock reduction, the stock reduction is rolled back too.

**Payment note:** This example creates a database payment record only. Actual payment gateway processing must be handled separately using an appropriate payment workflow, idempotency and reconciliation. A MongoDB transaction cannot roll back an external payment.

---

## 10. Manual Transaction vs `withTransaction()`

| Manual Transaction | `withTransaction()` |
|---|---|
| Call `startTransaction()` | Starts transaction automatically |
| Call `commitTransaction()` | Commits automatically |
| Call `abortTransaction()` | Aborts on callback error |
| More control over transaction flow | Less repetitive code |
| More cleanup responsibility | Handles common retry cases |

For normal application development, `withTransaction()` is generally easier to maintain.

---

## 11. Important Transaction Concepts

### A. Transaction Isolation

MongoDB transactions provide snapshot isolation.

This means operations inside a transaction read from a consistent snapshot of data, subject to MongoDB's transaction and concurrency rules.

### B. Write Concern

Write concern controls how strongly MongoDB acknowledges writes.

Example:

```javascript
await session.withTransaction(
  async () => {
    await Account.updateOne(
      { name: "Arun" },
      { $inc: { balance: -1000 } },
      { session }
    );
  },
  {
    writeConcern: {
      w: "majority"
    }
  }
);
```

`w: "majority"` requests acknowledgment from a majority of voting members.

### C. Transaction Limitations

- Requires a replica set or sharded cluster.
- Transactions have additional performance overhead.
- Long-running transactions can increase resource usage.
- Concurrent updates can cause write conflicts.
- Keep transactions short.
- Avoid unnecessary operations inside a transaction.
- MongoDB's default transaction lifetime is generally 60 seconds, subject to server configuration.

---

## 12. MongoDB Transactions vs PostgreSQL Transactions

| MongoDB | PostgreSQL |
|---|---|
| `startSession()` | Transaction connection/context |
| `startTransaction()` | `BEGIN` |
| `commitTransaction()` | `COMMIT` |
| `abortTransaction()` | `ROLLBACK` |
| `{ session }` | Same database transaction connection |
| `withTransaction()` | Transaction callback patterns in application libraries |

Both databases support ACID transactions, but their transaction APIs and underlying data models differ.

---

## 13. Practical Exercise: Banking Application

Build a simple Banking Application using Mongoose transactions.

### Requirements

1. Create an Account model.
2. Create two accounts.
3. Implement money transfer.
4. Deduct money from the source account.
5. Add money to the destination account.
6. Prevent transfers when the balance is insufficient.
7. Handle missing accounts.
8. Use `session.withTransaction()`.
9. Test successful transfers.
10. Test failed transfers and verify that balances remain unchanged.

### Test Cases

| Scenario | Expected Result |
|---|---|
| Transfer ₹1,000 successfully | Both balances updated |
| Insufficient balance | Transaction aborted |
| Destination account missing | Transaction aborted |
| Database operation fails | Transaction aborted |
| Successful commit | All changes persisted |

---

## 14. Interview Questions

1. What is a MongoDB transaction?
2. What are ACID properties?
3. Why do we need transactions?
4. What is a MongoDB session?
5. Why do MongoDB transactions require a replica set?
6. What is the difference between `commitTransaction()` and `abortTransaction()`?
7. What is `session.withTransaction()`?
8. What happens if one operation fails inside a transaction?
9. Why must we pass `{ session }` to every operation?
10. What is snapshot isolation?
11. What is a write conflict?
12. Can we use `Promise.all()` inside one transaction?
13. Why should transactions be kept short?
14. Can a MongoDB transaction roll back a payment gateway operation?
15. What is the difference between MongoDB and PostgreSQL transactions?

---

## 15. Lesson Summary

- Learned MongoDB transactions and ACID properties.
- Understood why transactions are required for multi-document operations.
- Learned MongoDB session management.
- Practiced `startTransaction()`, `commitTransaction()` and `abortTransaction()`.
- Implemented transactions using Mongoose.
- Learned the recommended `session.withTransaction()` approach.
- Implemented an e-commerce order transaction.
- Understood transaction limitations and production best practices.

**Next Lesson: Phase 5 – Production MongoDB Concepts**