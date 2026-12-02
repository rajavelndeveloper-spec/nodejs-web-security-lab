# **ACID Properties in Database – Detailed Explanation**

ACID is one of the most important concepts in database management systems. It is especially important when working with transactions in **MongoDB, PostgreSQL, MySQL, and other databases**.

ACID stands for:

- **A – Atomicity**
- **C – Consistency**
- **I – Isolation**
- **D – Durability**

These four properties ensure that database transactions are reliable, even when errors, application crashes, or concurrent operations happen.

Let's understand each property using a real-world example: **transferring ₹1,000 from Account A to Account B.**

## **1. First, what is a transaction?**

A transaction is a group of database operations treated as one logical unit of work.

Suppose:

- Account A has ₹5,000.
- Account B has ₹2,000.
- You want to transfer ₹1,000 from A to B.

Two database operations are required:

1. Deduct ₹1,000 from Account A.
2. Add ₹1,000 to Account B.

Before the transaction:

| Account   | Balance    |
| --------- | ---------- |
| A         | ₹5,000     |
| B         | ₹2,000     |
| **Total** | **₹7,000** |

After a successful transaction:

| Account   | Balance    |
| --------- | ---------- |
| A         | ₹4,000     |
| B         | ₹3,000     |
| **Total** | **₹7,000** |

Both operations must work together correctly. This is where ACID properties become important.

# **2. A – Atomicity**

All or Nothing

### **Definition**

Atomicity means **a transaction must be completed entirely or not executed at all.**

There should be no partially completed transaction.

### **Why do we need Atomicity?**

Imagine you transfer ₹1,000 from Account A to Account B.

The database successfully performs the first operation:

```
UPDATE accounts
SET balance = balance - 1000
WHERE account_id = 'A';
```

Account A's balance becomes ₹4,000.

But suppose the application crashes before executing the second operation:

```
UPDATE accounts
SET balance = balance + 1000
WHERE account_id = 'B';
```

Now:

| Account | Balance |
| ------- | ------- |
| A       | ₹4,000  |
| B       | ₹2,000  |
| Total   | ₹6,000  |

Where did ₹1,000 go? It was deducted from A but never credited to B.

This is a partially completed transaction.

Atomicity prevents this situation.

### **How does Atomicity work?**

A transaction has two important outcomes:

- `COMMIT` – Save all changes permanently.
- `ROLLBACK` – Cancel the transaction and undo its changes.

Conceptually:

**Bank transfer transaction**

Deduct ₹1,000 from Account A

Add ₹1,000 to Account B

**Both succeed**

**COMMIT**

**Any failure**

**ROLLBACK**

### **PostgreSQL practical example**

```
BEGIN;

UPDATE accounts
SET balance = balance - 1000
WHERE account_id = 'A';

UPDATE accounts
SET balance = balance + 1000
WHERE account_id = 'B';

COMMIT;
```

If an operation fails, the application should roll back the transaction:

```
ROLLBACK;
```

**Remember:** Atomicity means either both account updates happen or neither happens.

# **3. C – Consistency**

Valid State to Valid State

### **Definition**

Consistency means **a transaction must move the database from one valid state to another valid state while maintaining all defined rules and constraints.**

A transaction should never leave the database in a state that violates its integrity rules.

### **Why do we need Consistency?**

Imagine your banking application has this business rule:

> An account balance cannot be negative.

Account A has ₹500.

You try to withdraw ₹1,000.

Without proper validation or constraints, the database might store:

```
{
    accountId: "A",
    balance: -500
}
```

This violates the business rule.

Consistency ensures that database constraints and business rules are maintained.

### **How does Consistency work?**

Databases support different constraints:

| Constraint        | Purpose                               |
| ----------------- | ------------------------------------- |
| `NOT NULL`        | Prevents null values                  |
| `UNIQUE`          | Prevents duplicate values             |
| `PRIMARY KEY`     | Uniquely identifies records           |
| `FOREIGN KEY`     | Maintains relationships               |
| `CHECK`           | Enforces a condition                  |
| Schema validation | Enforces document structure and types |

### **PostgreSQL practical example**

Create a table with a balance constraint:

```
CREATE TABLE accounts (
    account_id VARCHAR(10) PRIMARY KEY,
    balance NUMERIC(10, 2) CHECK (balance >= 0)
);
```

Now try:

```
UPDATE accounts
SET balance = -500
WHERE account_id = 'A';
```

Rejected

PostgreSQL rejects the update because it violates the `CHECK` constraint.

### **Important distinction**

Consistency does not mean that the database automatically understands every business rule.

You must define the rules using constraints, validations, and application logic.

For example:

- Account balance cannot be negative.
- Email must be unique.
- Expense amount must be greater than zero.
- Order quantity must be positive.

**Remember:** Consistency means database rules must remain valid before and after a successful transaction.

# **4. I – Isolation**

Transactions should not interfere with each other

### **Definition**

Isolation means **multiple transactions running at the same time should not interfere with each other's intermediate changes.**

Each transaction should behave as though it is executing independently, according to the database's isolation level.

### **Why do we need Isolation?**

Imagine Account A has ₹5,000.

Two transactions happen at almost the same time:

- Transaction 1 wants to withdraw ₹1,000.
- Transaction 2 wants to withdraw ₹2,000.

Both transactions read the balance before either update is completed.

**Initial balance: ₹5,000**

**Transaction 1**

Reads balance

**₹5,000**

Withdraws ₹1,000

**Expected: ₹4,000**

**Transaction 2**

Reads balance

**₹5,000**

Withdraws ₹2,000

**Expected: ₹3,000**

**Potential problem:**

If both transactions overwrite the balance using their old reads, the final balance could become ₹3,000 or ₹4,000 instead of the correct ₹2,000.

This is an example of a concurrency problem called a **lost update**.

### **How does Isolation work?**

Databases use different mechanisms to control concurrent transactions:

- Locks – Prevent conflicting operations from happening simultaneously.
- MVCC (Multi-Version Concurrency Control) – Maintains different versions of data so transactions can read consistent snapshots.
- Transaction isolation levels – Define how much one transaction can observe changes made by another.

### **Four common isolation levels**

| Isolation level  | Simple explanation                                                                              |
| ---------------- | ----------------------------------------------------------------------------------------------- |
| Read Uncommitted | May allow reading uncommitted changes                                                           |
| Read Committed   | Reads only committed data                                                                       |
| Repeatable Read  | Repeated reads of the same row remain consistent within the transaction                         |
| Serializable     | Provides the strongest isolation, making concurrent transactions behave like a serial execution |

Different databases implement these levels differently.

### **PostgreSQL practical example**

```
BEGIN TRANSACTION ISOLATION LEVEL SERIALIZABLE;

SELECT balance
FROM accounts
WHERE account_id = 'A';

UPDATE accounts
SET balance = balance - 1000
WHERE account_id = 'A';

COMMIT;
```

PostgreSQL may abort one of two conflicting serializable transactions. Your application must be prepared to retry the transaction.

**Remember:** Isolation protects transactions from concurrency problems when multiple users access or modify the same data.

# **5. D – Durability**

Committed data should survive failures

### **Definition**

Durability means **once a transaction is successfully committed, its changes should remain saved even if the application or database crashes or the server restarts.**

### **Why do we need Durability?**

Imagine:

1. You transfer ₹1,000 from Account A to Account B.
2. The transaction completes successfully.
3. The database returns a successful response.
4. Suddenly, the server loses power.

After restarting, what should happen?

The transaction should still be present.

Account A should have ₹4,000, and Account B should have ₹3,000.

The committed transaction must not disappear simply because the server crashed.

### **How does Durability work?**

Databases use mechanisms such as:

- Write-Ahead Logging (WAL).
- Transaction logs.
- Database journals.
- Recovery mechanisms.
- Replication and backups for additional resilience.

### **PostgreSQL example**

PostgreSQL uses Write-Ahead Logging (WAL).

The simplified process is:

**Transaction changes**

Account A and Account B updated

**WAL records written**

Transaction changes recorded in the log

**COMMIT**

Commit is acknowledged after the required WAL durability conditions are met

**Crash recovery**

Committed changes can be recovered after a crash

**What is WAL?**

WAL stands for Write-Ahead Logging.

It means the database records the required changes in its transaction log before the corresponding data pages need to be written to their final locations.

If a crash happens, PostgreSQL can use the WAL to recover committed changes.

**Remember:** Durability means committed data should survive a crash or restart, subject to the database's configured durability guarantees and storage reliability.

# **6. Real-world example – All four properties together**

Let's bring everything together using the same bank transfer.

You transfer ₹1,000 from Account A to Account B.

| ACID property   | What it guarantees                                   |
| --------------- | ---------------------------------------------------- |
| **Atomicity**   | Both debit and credit happen, or neither happens.    |
| **Consistency** | Account balances and database rules remain valid.    |
| **Isolation**   | Concurrent transactions don't interfere incorrectly. |
| **Durability**  | Once committed, changes survive a crash or restart.  |

**Bank transfer – ACID in action**

1. **Atomicity**

   Debit ₹1,000 from A and credit ₹1,000 to B as one transaction.
2. **Consistency**

   Ensure account balances cannot become negative.
3. **Isolation**

   Prevent concurrent withdrawals from incorrectly overwriting each other's updates.
4. **Durability**

   Ensure the committed transfer survives a server restart.

# **7. How does ACID apply to MongoDB?**

Since you're learning MongoDB, this is important.

MongoDB supports ACID transactions.

There are two important cases:

**A. Single-document operations**

MongoDB guarantees atomicity for writes to a single document.

For example:

```
db.accounts.updateOne(
    { _id: 1 },
    {
        $inc: { balance: -1000 }
    }
);
```

The update to that single document is atomic.

**B. Multi-document transactions**

Suppose you need to update two different account documents as part of one bank transfer.

MongoDB supports transactions for this:

```
const session = db.getMongo().startSession();

try {
    const accounts = session
        .getDatabase("bank")
        .accounts;

    session.startTransaction();

    accounts.updateOne(
        { _id: 1 },
        { $inc: { balance: -1000 } }
    );

    accounts.updateOne(
        { _id: 2 },
        { $inc: { balance: 1000 } }
    );

    session.commitTransaction();

} catch (error) {
    session.abortTransaction();
    print(error);
} finally {
    session.endSession();
}
```

This is a `mongosh` example. Multi-document transactions require a replica set or sharded cluster; a standalone MongoDB server does not support them.

# **8. Common interview questions**

| Interview question     | Expected answer                                                    |
| ---------------------- | ------------------------------------------------------------------ |
| What is ACID?          | Four properties that ensure reliable database transactions.        |
| What is Atomicity?     | All operations succeed or all are rolled back.                     |
| What is Consistency?   | Transactions preserve defined database rules and constraints.      |
| What is Isolation?     | Concurrent transactions are protected from improper interference.  |
| What is Durability?    | Committed changes survive failures.                                |
| What is a dirty read?  | Reading data written by another transaction that hasn't committed. |
| What is a lost update? | One transaction overwrites another transaction's update.           |
| What is a rollback?    | Undoing the changes of an uncommitted transaction.                 |
| What is a commit?      | Successfully completing a transaction.                             |

# **9. Final summary – Easy way to remember**

# **A**

**Atomicity**

All or nothing.

# **C**

**Consistency**

Valid state to valid state.

# **I**

**Isolation**

Transactions don't interfere incorrectly.

# **D**

**Durability**

Committed data stays saved.

**My interview tip:** If an interviewer asks you to explain ACID, don't just give definitions. Use the bank transfer example. It makes all four properties easy to explain and demonstrates that you understand how transactions work in real-world applications.
