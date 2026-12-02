# Lesson 36 – MongoDB Replication

## 1. Introduction

Replication is the process of maintaining multiple copies of the same data across different MongoDB servers.

These servers are called members of a **Replica Set**.

A typical replica set contains:

- One Primary node.
- One or more Secondary nodes.

The Primary handles writes, and Secondary members replicate data from the Primary.

If the Primary goes down, eligible members can elect a new Primary.

### Main Purpose

Replication helps improve:

- High availability.
- Fault tolerance.
- Data redundancy.
- Read scalability.
- Disaster recovery.

**Important:** Replication is not a replacement for backups. Accidental deletes and unwanted updates can also replicate to other members.

---

## 2. Why Do We Need Replication?

Consider an e-commerce application with thousands of users.

The MongoDB database stores:

- Customers.
- Products.
- Orders.
- Payments.
- Inventory.

If the only database server crashes, users may not be able to access the application.

Replication helps solve this problem.

| Benefit | Explanation |
|---|---|
| High availability | Another eligible member can become Primary |
| Fault tolerance | System can tolerate certain server failures |
| Data redundancy | Multiple members maintain copies of data |
| Read scalability | Secondary members can serve some reads |
| Disaster recovery | Additional copies can help recover from failures |

---

## 3. What Is a Replica Set?

### Definition

A Replica Set is a group of MongoDB servers that maintain the same dataset and coordinate to provide redundancy and availability.

A typical replica set contains:

- One Primary.
- One or more Secondary members.

### Primary Node

The Primary is the main node responsible for accepting writes.

Example:

```javascript
db.products.insertOne({
  name: "Laptop",
  price: 75000
})
```

Update example:

```javascript
db.products.updateOne(
  { name: "Laptop" },
  {
    $set: {
      price: 72000
    }
  }
)
```

### Secondary Node

Secondary nodes replicate changes from the Primary.

They continuously apply operations from the Primary's operation log.

By default, applications read from the Primary. Secondary reads can be configured using read preferences.

---

## 4. How Does Replication Work Internally?

MongoDB uses an **Oplog (Operation Log)** to replicate changes.

The oplog is a special capped collection named:

```javascript
local.oplog.rs
```

### Replication Process

1. Application writes data to the Primary.
2. Primary records the operation in the oplog.
3. Secondary members fetch new oplog entries.
4. Secondary members apply the operations to their own datasets.
5. Members continue synchronizing new changes.

### Example

Primary executes:

```javascript
db.users.insertOne({
  name: "Arun",
  city: "Chennai"
})
```

The operation is recorded in the oplog.

Secondary members retrieve and apply the operation so that they also contain Arun's document.

**Important:** Replication is asynchronous in normal operation. A Secondary may temporarily lag behind the Primary.

---

## 5. What Is Oplog in MongoDB?

### Definition

Oplog stands for Operations Log.

It is a special capped collection that records operations used to replicate data between replica set members.

Its namespace is:

```javascript
local.oplog.rs
```

### Inspect the Oplog

```javascript
use local

db.oplog.rs.find()
  .sort({ $natural: -1 })
  .limit(5)
```

### Important Fields

| Field | Description |
|---|---|
| `ts` | Operation timestamp |
| `op` | Operation type |
| `ns` | Database and collection namespace |
| `o` | Operation details |

### Example Oplog Entry

```javascript
{
  op: "i",
  ns: "company.users",
  o: {
    _id: 1,
    name: "Arun"
  }
}
```

### Important Points

- Oplog is stored in the `local` database.
- It is a capped collection.
- It stores replication operations, not a permanent history of every change.
- Old entries are eventually removed when the oplog reaches its configured size.
- A Secondary that falls too far behind may need to perform Initial Sync again.

---

## 6. What Happens When the Primary Goes Down?

MongoDB uses an election mechanism to select a new Primary when the existing Primary becomes unavailable.

### Example

Initially:

- Server 1 – Primary.
- Server 2 – Secondary.
- Server 3 – Secondary.

If Server 1 crashes, the remaining eligible voting members participate in an election.

After a successful election, Server 2 or Server 3 can become the new Primary.

### Important Points

- Elections happen automatically.
- Voting members participate in elections.
- A majority of votes is required to elect a Primary.
- Writes may temporarily fail during an election.
- When the old Primary returns, it normally rejoins as a Secondary and catches up.

### Real-world Example

If an e-commerce database's Primary server crashes, another eligible member can take over without requiring manual promotion.

---

## 7. What Is an Arbiter?

### Definition

An Arbiter is a replica set member that participates in elections but does not store the replicated dataset.

It contributes a vote to help establish an election majority.

### Example

A replica set can contain:

- Server 1 – Primary.
- Server 2 – Secondary.
- Server 3 – Arbiter.

### Important Points

- Arbiter does not store application data.
- It participates in elections.
- It cannot become Primary.
- It does not provide an additional data copy.
- It is not a replacement for a data-bearing replica set member.

For production, three data-bearing members are generally preferable to two data-bearing members plus an Arbiter.

---

## 8. What Is Read Preference?

### Definition

Read Preference determines which replica set members MongoDB clients use to read data.

By default, MongoDB reads from the Primary.

### Read Preference Modes

| Mode | Behaviour |
|---|---|
| `primary` | Reads only from Primary |
| `primaryPreferred` | Reads from Primary when available; otherwise an eligible Secondary |
| `secondary` | Reads only from Secondary members |
| `secondaryPreferred` | Reads from Secondary when available; otherwise Primary |
| `nearest` | Reads from a suitable member with the lowest network latency |

### Example in Node.js

```javascript
const {
  MongoClient,
  ReadPreference
} = require("mongodb");

const client = new MongoClient(
  "mongodb://localhost:27017/?replicaSet=rs0",
  {
    readPreference: ReadPreference.SECONDARY
  }
);
```

### Why Use Secondary Reads?

Imagine an application where:

- Users frequently browse products.
- Admins frequently update product information.

You can route some product reads to Secondary members to distribute read traffic.

**Important:** Secondary reads can return stale data because replication is asynchronous.

---

## 9. What Is Write Concern?

### Definition

Write Concern controls how much acknowledgement MongoDB requires before considering a write successful.

In simple words:

**How many replica set members must acknowledge a write?**

### Common Write Concern Settings

| Setting | Meaning |
|---|---|
| `w: 1` | Primary acknowledges the write |
| `w: "majority"` | A majority of voting members acknowledge the write |
| `w: 0` | No acknowledgement is requested |

### Example: Primary Acknowledgement

```javascript
db.users.insertOne(
  {
    name: "Arun"
  },
  {
    writeConcern: {
      w: 1
    }
  }
)
```

The Primary acknowledges the write.

### Example: Majority Acknowledgement

```javascript
db.users.insertOne(
  {
    name: "Priya"
  },
  {
    writeConcern: {
      w: "majority"
    }
  }
)
```

MongoDB waits for acknowledgement from a majority of voting members.

For a three-voting-member replica set, a majority means two members.

### What Is `j: true`?

You can also request journal acknowledgement:

```javascript
db.users.insertOne(
  {
    name: "Vijay"
  },
  {
    writeConcern: {
      w: "majority",
      j: true
    }
  }
)
```

This requests that the required acknowledgement also satisfy the journal durability condition.

### Read Preference vs Write Concern

| Read Preference | Write Concern |
|---|---|
| Controls where reads are directed | Controls write acknowledgement requirements |
| Primary or Secondary selection | Number/type of acknowledgements |
| Used for read operations | Used for write operations |

---

## 10. What Is Initial Sync?

### Definition

Initial Sync is the process through which a new Secondary member obtains the existing dataset from another member of the replica set.

### Process

1. A new Secondary joins the replica set.
2. It synchronizes existing databases and collections.
3. It copies the required data.
4. It fetches oplog entries generated during synchronization.
5. It applies operations to catch up with the replica set.

Once synchronization is complete, the new member continues replicating ongoing changes.

### Real-world Example

Your company adds a third MongoDB server to an existing two-node deployment.

Initial Sync helps populate its data.

---

## 11. What Is Replication Lag?

### Definition

Replication Lag is the delay between an operation being applied on the Primary and that operation being applied on a Secondary.

### Example

The Primary inserts a customer at 10:00:00 AM.

The Secondary applies that operation at 10:00:03 AM.

Replication lag is approximately 3 seconds.

### Causes

- Heavy write traffic.
- Slow network connections.
- Insufficient CPU or memory.
- Long-running operations.
- Secondary cannot apply operations quickly enough.

### Why Is It Important?

Suppose a user updates their profile and immediately reads from a Secondary.

If the Secondary has not replicated the latest update, the application may return old information.

This is called a **Stale Read**.

### Monitor Replication Lag

```javascript
rs.status()
```

Inspect the `optimeDate` values for Primary and Secondary members.

You can also use:

```javascript
rs.printSecondaryReplicationInfo()
```

**Important:** Replication lag is normal to some extent because replication is asynchronous. Large or continuously increasing lag needs investigation.

---

## 12. What Are Priority and Votes?

MongoDB replica set configuration allows you to control which members are eligible for elections and how strongly they are preferred.

### Priority

Priority influences the likelihood that a member will be elected Primary.

Example:

```javascript
{
  _id: 0,
  host: "server1:27017",
  priority: 2
}
```

A member with higher priority is generally preferred over an eligible member with lower priority.

A member with `priority: 0` cannot become Primary.

### Votes

The `votes` setting determines whether a member participates in elections.

Example:

```javascript
{
  _id: 2,
  host: "server3:27017",
  votes: 0
}
```

This member does not participate in elections.

### Priority vs Votes

| Priority | Votes |
|---|---|
| Influences Primary election preference | Determines election participation |
| `0` means cannot become Primary | `0` means does not vote |
| Higher value means stronger preference | A voting member normally has one vote |

A replica set supports a maximum of seven voting members.

---

## 13. Practical: Inspect Your Existing Replica Set

Since you configured a single-node replica set, practise with it.

### Step 1: Check Replica Set Status

```javascript
rs.status()
```

Check:

- `set` – Replica set name.
- `members` – Available members.
- `stateStr` – Member state.
- `health` – Member health.

Your single-node replica set should show one member in `PRIMARY` state.

### Step 2: Check Replica Set Configuration

```javascript
rs.conf()
```

This displays:

- Replica set name.
- Member IDs.
- Member hostnames.
- Priorities.
- Voting configuration.

### Step 3: Check Replica Set Name

```javascript
rs.status().set
```

### Step 4: Check Current Primary

```javascript
db.hello()
```

Look for:

```javascript
isWritablePrimary: true
```

### Step 5: Inspect Oplog Information

```javascript
use local

db.oplog.rs.find()
  .sort({ $natural: -1 })
  .limit(5)
```

### Step 6: Check Replication Information

```javascript
rs.printReplicationInfo()
```

This provides information about the Primary's oplog window.

```javascript
rs.printSecondaryReplicationInfo()
```

This displays replication status for Secondary members.

Because the current setup has only one node, there are no Secondary members to inspect.

---

## 14. Replication vs Transactions

| Transactions | Replication |
|---|---|
| Ensures multiple database operations succeed together | Maintains copies of data across servers |
| Provides atomicity and consistency | Provides availability and redundancy |
| Uses sessions and commit/abort | Uses Primary, Secondary and oplog |
| Handles multi-document operations | Handles server failures and data synchronization |
| Example: Bank transfer | Example: Automatic Primary election |

Transactions and Replication solve different problems. They work together in production MongoDB deployments.

---

## 15. Replication vs Sharding

| Replication | Sharding |
|---|---|
| Maintains copies of data | Distributes data across multiple shards |
| Focuses on availability and redundancy | Focuses on horizontal scaling |
| Each replica set member maintains the dataset | Each shard stores part of the overall dataset |
| Primary and Secondary members | Shards, config servers and mongos routers |
| Helps tolerate server failures | Helps handle large datasets and workloads |

A production MongoDB sharded cluster commonly uses replica sets for its shards and config servers.

---

## 16. Practical Exercises

### Exercise 1 – Inspect Replica Set

Run:

```javascript
rs.status()
rs.conf()
db.hello()
```

Identify the replica set name and current Primary.

### Exercise 2 – Understand Oplog

Insert a few documents:

```javascript
use replication_practice

db.students.insertMany([
  { name: "Arun", marks: 85 },
  { name: "Priya", marks: 92 },
  { name: "Vijay", marks: 78 }
])
```

Inspect the oplog:

```javascript
use local

db.oplog.rs.find()
  .sort({ $natural: -1 })
  .limit(10)
```

Identify the database, collection and operation type in the returned entries.

### Exercise 3 – Configure Read Preference

Using the Node.js MongoDB Driver, configure:

```javascript
readPreference: "secondary"
```

Understand why this configuration requires an available Secondary member.

### Exercise 4 – Understand Failover

Explain what happens when the Primary goes down in a three-member replica set.

Cover:

- Heartbeats.
- Election.
- Majority voting.
- New Primary selection.
- Application reconnection.

### Exercise 5 – Write Concern

Compare:

```javascript
{ w: 1 }
```

and:

```javascript
{ w: "majority" }
```

Explain their acknowledgement differences.

---

## 17. Interview Questions

1. What is MongoDB replication?
2. What is a replica set?
3. What is the difference between Primary and Secondary?
4. What is an oplog?
5. How does MongoDB replication work internally?
6. What happens when a Primary server goes down?
7. What is an election in MongoDB?
8. What is an Arbiter?
9. What is Initial Sync?
10. What is replication lag?
11. What is Read Preference?
12. What is Write Concern?
13. What is the difference between `w: 1` and `w: "majority"`?
14. What are Priority and Votes?
15. What is the difference between Replication and Sharding?
16. Is replication a replacement for database backups?

---

## 18. Key Takeaways

- Replication maintains multiple copies of database data.
- Replica Set is a group of MongoDB servers working together.
- Primary accepts writes.
- Secondary members replicate data from the Primary.
- Oplog records operations used for replication.
- Election selects a new Primary when necessary.
- Arbiter participates in elections without storing data.
- Read Preference controls where reads are directed.
- Write Concern controls write acknowledgement requirements.
- Initial Sync copies existing data to a new member.
- Replication Lag is the delay between Primary and Secondary updates.

**Lesson 36 completed – MongoDB Replication.**

**Next Lesson: Lesson 37 – MongoDB Sharding.**