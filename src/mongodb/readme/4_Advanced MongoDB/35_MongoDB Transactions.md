# Lesson 35 – MongoDB Transactions

## 1. Introduction

A transaction is a group of database operations executed as one logical unit.

A transaction ensures that either all operations succeed or none of them are committed.

MongoDB supports ACID transactions.

### Real-world example: Bank money transfer

Suppose Arun transfers ₹1,000 to Priya.

Initial balances:

| User | Balance |
|---|---:|
| Arun | ₹5,000 |
| Priya | ₹2,000 |

Two operations are required:

1. Deduct ₹1,000 from Arun.
2. Add ₹1,000 to Priya.

Expected balances:

| User | Balance |
|---|---:|
| Arun | ₹4,000 |
| Priya | ₹3,000 |

If the first operation succeeds but the second fails, the data becomes inconsistent.

A transaction ensures that both operations are committed together or rolled back together.

---

## 2. Why Do We Need Transactions?

Transactions are important when multiple database operations must succeed together.

### Real-world use cases

- Banking: Transfer money between accounts.
- E-commerce: Create an order and reduce product inventory.
- Expense Tracker: Create an expense and update account balance.
- Booking systems: Reserve a seat and update availability.
- Employee management: Update employee and department-related records.

Without transactions, partial failures can leave data inconsistent.

---

## 3. ACID Properties

MongoDB transactions follow ACID principles.

### A – Atomicity

All operations succeed together or all are rolled back.

**All or nothing.**

### C – Consistency

The transaction must preserve database rules and constraints.

**Database remains in a valid state.**

### I – Isolation

Concurrent transactions should not expose partially committed changes to one another.

**Controlled concurrency.**

### D – Durability

Once committed, changes are persisted according to the transaction's write concern.

**Committed data is durable.**

### ACID example

An e-commerce order requires:

1. Create order.
2. Deduct product stock.
3. Record payment information.

If an operation fails before the database transaction commits, database changes can be rolled back.

Note: External payment gateways are not automatically rolled back by MongoDB transactions. External side effects require separate handling, such as payment reversals, idempotency, or the saga pattern.

---

## 4. Single-Document Atomicity vs Multi-Document Transactions

### Single-document atomicity

MongoDB guarantees atomicity for writes to a single document.

Example:

```javascript
db.accounts.updateOne(
  { _id: 1 },
  {
    $inc: {
      balance: -1000
    }
  }
)
```

The update to that document is atomic.

Even if a document contains nested objects and arrays, a single-document update is atomic as a whole.

### Multi-document transaction

Suppose you need to update two different account documents.

```javascript
db.accounts.updateOne(
  { _id: 1 },
  { $inc: { balance: -1000 } }
)

db.accounts.updateOne(
  { _id: 2 },
  { $inc: { balance: 1000 } }
)
```

These are two independent operations. Without a transaction, the first could succeed while the second fails.

A multi-document transaction allows both changes to be committed together.

| Single-document atomicity | Multi-document transaction |
|---|---|
| One document | Multiple documents |
| Atomic by default | Explicit transaction required |
| Generally simpler and cheaper | More overhead |
| Suitable for embedded data | Suitable for coordinated multi-document changes |

---

## 5. MongoDB Transaction Requirements

MongoDB multi-document transactions require a replica set or sharded cluster.

They are not supported on a standalone MongoDB server.

For local development, configure a single-node replica set.

### Step 1: Check MongoDB deployment

Run in `mongosh`:

```javascript
db.adminCommand({
  hello: 1
})
```

If the response contains `setName`, your server is running as part of a replica set.

If `setName` is absent, you may be using a standalone server.

### Step 2: Configure a single-node replica set on Windows

Find your MongoDB configuration file, commonly:

```text
C:\Program Files\MongoDB\Server\<version>\bin\mongod.cfg
```

Add:

```yaml
replication:
  replSetName: rs0
```

Keep the existing configuration settings. Do not replace the entire file.

Restart MongoDB from PowerShell as Administrator:

```powershell
Restart-Service MongoDB
```

### Step 3: Initialize the replica set

Open `mongosh`:

```javascript
rs.initiate()
```

Check the status:

```javascript
rs.status()
```

The local MongoDB node should become `PRIMARY`.

A single-node replica set is suitable for local learning but does not provide the fault tolerance of a multi-node replica set.

---

## 6. Transaction Operations in MongoDB

MongoDB provides these important transaction methods:

| Method | Purpose |
|---|---|
| `startSession()` | Creates a session |
| `startTransaction()` | Starts a transaction |
| `commitTransaction()` | Commits transaction changes |
| `abortTransaction()` | Rolls back transaction changes |
| `endSession()` | Ends the session |

### Transaction lifecycle

1. Start session.
2. Start transaction.
3. Execute database operations.
4. Commit if all operations succeed.
5. Abort if an operation fails.
6. End the session.

---

## 7. Practical Implementation – Bank Money Transfer

### Step 1: Create database and accounts

```javascript
use banking_db

db.accounts.insertMany([
  {
    _id: 1,
    name: "Arun",
    balance: 5000
  },
  {
    _id: 2,
    name: "Priya",
    balance: 2000
  }
])
```

Check initial balances:

```javascript
db.accounts.find()
```

### Step 2: Start a session

```javascript
const session = db.getMongo().startSession()
```

Get the database through the session:

```javascript
const sessionDB = session.getDatabase("banking_db")
```

Get the accounts collection:

```javascript
const accounts = sessionDB.accounts
```

### Step 3: Start a transaction

```javascript
session.startTransaction()
```

### Step 4: Deduct money from Arun

```javascript
accounts.updateOne(
  { _id: 1, balance: { $gte: 1000 } },
  {
    $inc: {
      balance: -1000
    }
  }
)
```

The balance condition ensures Arun has sufficient funds.

### Step 5: Add money to Priya

```javascript
accounts.updateOne(
  { _id: 2 },
  {
    $inc: {
      balance: 1000
    }
  }
)
```

### Step 6: Commit transaction

```javascript
session.commitTransaction()
```

### Step 7: End session

```javascript
session.endSession()
```

Verify:

```javascript
db.accounts.find()
```

Expected result:

| Account | Initial balance | Final balance |
|---|---:|---:|
| Arun | ₹5,000 | ₹4,000 |
| Priya | ₹2,000 | ₹3,000 |

Important: In a production implementation, check the debit operation's `matchedCount` and abort if it is zero. Also verify the recipient exists and ensure every operation uses the same session.

---

## 8. What Happens When a Transaction Fails?

Suppose Arun has ₹5,000 and tries to transfer ₹10,000.

The debit operation should fail because the balance is insufficient.

### Safe transaction example in mongosh

```javascript
const session = db.getMongo().startSession();

try {
  const bankingDB = session.getDatabase("banking_db");
  const accounts = bankingDB.accounts;

  session.startTransaction();

  const debitResult = accounts.updateOne(
    {
      _id: 1,
      balance: { $gte: 10000 }
    },
    {
      $inc: { balance: -10000 }
    }
  );

  if (debitResult.matchedCount !== 1) {
    throw new Error("Insufficient balance");
  }

  const creditResult = accounts.updateOne(
    { _id: 2 },
    {
      $inc: { balance: 10000 }
    }
  );

  if (creditResult.matchedCount !== 1) {
    throw new Error("Recipient account not found");
  }

  session.commitTransaction();

  print("Transaction completed successfully");

} catch (error) {
  session.abortTransaction();

  print("Transaction failed: " + error.message);

} finally {
  session.endSession();
}
```

### Expected behaviour

- Debit failure causes transaction abort.
- Credit operation is not committed.
- Both account balances remain unchanged.

Every database operation must use the session-associated collection. Operations executed without the session are outside the transaction.

---

## 9. Transaction in Node.js Using MongoDB Driver

The MongoDB Node.js Driver provides `withTransaction()` for transaction management.

It handles important transaction retry scenarios, including certain transient transaction errors and uncertain commit results.

### Example

```javascript
const { MongoClient } = require("mongodb");

const client = new MongoClient(
  "mongodb://localhost:27017/?replicaSet=rs0"
);

async function transferMoney() {
  await client.connect();

  const session = client.startSession();

  try {
    const db = client.db("banking_db");
    const accounts = db.collection("accounts");

    await session.withTransaction(async () => {

      const debitResult = await accounts.updateOne(
        {
          _id: 1,
          balance: { $gte: 1000 }
        },
        {
          $inc: { balance: -1000 }
        },
        { session }
      );

      if (debitResult.matchedCount !== 1) {
        throw new Error("Insufficient balance");
      }

      const creditResult = await accounts.updateOne(
        { _id: 2 },
        {
          $inc: { balance: 1000 }
        },
        { session }
      );

      if (creditResult.matchedCount !== 1) {
        throw new Error("Recipient account not found");
      }

    });

    console.log("Money transferred successfully");

  } catch (error) {
    console.error("Transaction failed:", error.message);

  } finally {
    await session.endSession();
    await client.close();
  }
}

transferMoney();
```

### Understanding `withTransaction()`

```javascript
await session.withTransaction(async () => {
  // Database operations
});
```

The driver manages the transaction lifecycle:

1. Starts the transaction.
2. Executes the callback.
3. Commits if successful.
4. Aborts if the callback fails.
5. Retries certain operations when required.

### Important points

- Every database operation must receive `{ session }`.
- The callback may execute more than once because of retries.
- Avoid sending emails or charging external payment gateways inside the callback.
- External side effects need a separate reliable workflow.

---

## 10. Transaction Limitations and Best Practices

### Limitations

1. Transactions introduce additional performance overhead.
2. Long-running transactions can increase resource usage.
3. Concurrent writes can cause transaction conflicts.
4. Transactions require a replica set or sharded cluster.
5. Transactions have configurable lifetime limits. The default transaction lifetime is typically 60 seconds.
6. Transactions are not a replacement for good schema design.

### Best practices

- Keep transactions short.
- Include only necessary database operations.
- Use proper indexes for queries inside transactions.
- Always commit or abort.
- Always end the session.
- Check `matchedCount` and `modifiedCount` where necessary.
- Handle transaction errors and retries.
- Prefer embedding when related data can be stored and updated atomically in one document.

### When should you avoid transactions?

If you can complete an operation using one atomic document update, a multi-document transaction may not be necessary.

Example:

```javascript
db.orders.updateOne(
  { _id: 101 },
  {
    $set: {
      status: "completed"
    }
  }
)
```

This single-document update is already atomic.

---

## 11. Practical Exercises

### Exercise 1 – Bank Transfer

Create two accounts:

- Arun: ₹10,000
- Priya: ₹5,000

Transfer ₹2,000 from Arun to Priya using a transaction.

Verify final balances.

### Exercise 2 – Insufficient Balance

Try transferring ₹20,000 from Arun when his balance is ₹10,000.

Expected result:

- Transaction should abort.
- Arun's balance should remain unchanged.
- Priya's balance should remain unchanged.

### Exercise 3 – E-commerce Order

Create two collections:

- `products`
- `orders`

Implement a transaction that:

1. Checks product stock.
2. Reduces product stock.
3. Creates an order document.
4. Aborts if stock is insufficient.

### Exercise 4 – Failure Simulation

Intentionally generate an error after reducing stock but before inserting the order.

Verify that the stock update is rolled back.

---

## 12. Interview Questions

1. What is a transaction in MongoDB?
2. Explain ACID properties.
3. Why do we need transactions?
4. What is the difference between single-document atomicity and multi-document transactions?
5. Does MongoDB support transactions on standalone servers?
6. What is a replica set?
7. What is a MongoDB session?
8. What is the difference between `commitTransaction()` and `abortTransaction()`?
9. What is `withTransaction()` in the Node.js Driver?
10. What happens if one operation inside a transaction fails?
11. Why should transactions be kept short?
12. When should you avoid using transactions in MongoDB?

---

## 13. Key Takeaways

- Transactions execute multiple operations as one logical unit.
- MongoDB transactions follow ACID properties.
- Single-document writes are atomic by default.
- Multi-document transactions require a replica set or sharded cluster.
- Sessions manage transaction operations.
- `commitTransaction()` saves the changes.
- `abortTransaction()` rolls back the changes.
- Node.js Driver provides `withTransaction()` for transaction management.
- Transactions should be kept short and used only when necessary.

**Lesson 35 completed – MongoDB Transactions.**

**Next Lesson: Lesson 36 – MongoDB Replication.**
write concern : https://www.youtube.com/watch?v=uXdxhf5QiaU&t=203s

We use **Write Concern** in MongoDB to make sure our data is acknowledged by the required number of servers before MongoDB reports the write as successful. This helps protect our data if the primary server crashes, because other servers may already have a copy of the data. In simple words, it helps us decide how many servers should confirm that our data has been saved successfully.