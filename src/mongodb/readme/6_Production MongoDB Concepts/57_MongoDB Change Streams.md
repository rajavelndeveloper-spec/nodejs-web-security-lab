# Lesson 57 – MongoDB Change Streams

## 1. What are MongoDB Change Streams?

Change Streams allow applications to listen for real-time changes happening in MongoDB.

Instead of repeatedly checking whether data has changed, MongoDB sends change notifications to applications when supported database operations occur.

### Example

Imagine an e-commerce application with an `orders` collection.

Whenever:
- A new order is inserted.
- An existing order is updated.
- An order is deleted.

Your Node.js backend can receive notifications about these changes using Change Streams.

### Why do we need Change Streams?

Without Change Streams, applications might repeatedly query MongoDB using polling.

**Polling approach:**

```javascript
const orders = await db.collection("orders")
    .find({ status: "pending" })
    .toArray();
```

Problems:
- Repeated database queries.
- Unnecessary database load.
- Changes may not be detected immediately.
- Additional application logic is required.

**Change Streams approach:**

MongoDB notifies the application when relevant changes happen.

Benefits:

1. Real-time notifications.
2. Reduced need for repeated polling.
3. Event-driven application architecture.
4. Easier integration with background workers.
5. Useful for synchronization between services.

---

## 2. How Change Streams Work Internally

Change Streams use MongoDB's replication infrastructure to provide change notifications.

### Internal Flow

1. Application performs a database operation.
2. MongoDB records the change in the oplog.
3. Change Stream watches for relevant changes.
4. MongoDB processes the change event.
5. Application receives the event.

### Important Concepts

**Oplog (Operation Log)**

The oplog is a special capped collection used by MongoDB replica sets to record data-changing operations.

Change Streams use this underlying replication information to provide change notifications.

**Event**

An event represents a database change, such as insert, update, or delete.

**Resume Token**

A resume token uniquely identifies a change event and allows an application to resume watching from a previously processed position, provided the required oplog history is available.

---

## 3. Requirements for Change Streams

Change Streams require MongoDB to run as:

- A replica set.
- A sharded cluster.

A standalone MongoDB server does not support Change Streams.

**Practical note:** The existing local MongoDB replica set named `rs0` can be used for Change Streams practice.

---

## 4. Watch a Collection Using Change Streams

MongoDB provides the `watch()` method to listen for database changes.

### Syntax

```javascript
db.collection.watch()
```

Example:

```javascript
db.orders.watch()
```

### Practical Example Using mongosh

**Step 1: Open Terminal 1**

Connect to MongoDB:

```bash
mongosh
```

Select the database:

```javascript
use company
```

Start watching the employees collection:

```javascript
const changeStream = db.employees.watch()
```

Read incoming events:

```javascript
while (changeStream.hasNext()) {
    printjson(changeStream.next())
}
```

**Step 2: Open Terminal 2**

Connect to the same replica set:

```javascript
use company

db.employees.insertOne({
    name: "Ajay",
    department: "IT",
    salary: 50000
})
```

Terminal 1 receives an event describing the insertion.

### Test Update

```javascript
db.employees.updateOne(
    { name: "Ajay" },
    { $set: { salary: 60000 } }
)
```

### Test Delete

```javascript
db.employees.deleteOne({
    name: "Ajay"
})
```

**What did we achieve?**

We listened to MongoDB changes without repeatedly executing `find()` queries.

---

## 5. Understanding Change Event Structure

A Change Stream returns an event document.

Example:

```javascript
{
    _id: {
        _data: "..."
    },
    operationType: "insert",
    clusterTime: Timestamp(...),
    wallTime: ISODate("..."),
    ns: {
        db: "company",
        coll: "employees"
    },
    documentKey: {
        _id: ObjectId("...")
    },
    fullDocument: {
        _id: ObjectId("..."),
        name: "Ajay",
        department: "IT",
        salary: 50000
    }
}
```

### Important Fields

| Field | Meaning |
|---|---|
| `_id` | Resume token for the event |
| `operationType` | Type of change |
| `clusterTime` | Logical timestamp associated with the change |
| `wallTime` | Approximate server wall-clock time |
| `ns` | Database and collection information |
| `documentKey` | Identifier of the affected document |
| `fullDocument` | Full document when available for the event |

### Important Operation Types

| Operation Type | Meaning |
|---|---|
| `insert` | New document inserted |
| `update` | Existing document updated |
| `replace` | Existing document replaced |
| `delete` | Document deleted |
| `drop` | Collection dropped |
| `rename` | Collection renamed |
| `invalidate` | Change Stream invalidated |

You can use `operationType` to decide what action your application should perform.

---

## 6. Listen to Specific Operations Using Pipeline

Sometimes we don't want to receive every database event.

MongoDB allows filtering using an aggregation pipeline.

### Listen Only for Insert Operations

```javascript
const changeStream = db.orders.watch([
    {
        $match: {
            operationType: "insert"
        }
    }
])
```

Now the stream only returns insert events matching the condition.

### Listen for Insert and Update Operations

```javascript
const changeStream = db.orders.watch([
    {
        $match: {
            operationType: {
                $in: ["insert", "update"]
            }
        }
    }
])
```

### Real-World Example

Imagine an e-commerce application.

| Database Event | Application Action |
|---|---|
| Order inserted | Send order confirmation |
| Order updated | Update order status |
| Order deleted | Trigger cleanup process |

Filtering avoids processing events that your application does not need.

---

## 7. Get the Updated Document Using fullDocument

By default, an update event does not necessarily contain the complete updated document.

It provides information about the changes through `updateDescription`.

Example:

```javascript
{
    operationType: "update",
    updateDescription: {
        updatedFields: {
            salary: 60000
        },
        removedFields: []
    }
}
```

What if we want the complete document after the update?

We can use `fullDocument: "updateLookup"`.

```javascript
const changeStream = db.employees.watch(
    [],
    {
        fullDocument: "updateLookup"
    }
)
```

Now, for update events, MongoDB looks up the document's current version.

Example:

```javascript
{
    operationType: "update",
    fullDocument: {
        name: "Ajay",
        department: "IT",
        salary: 60000
    }
}
```

**Important:** `updateLookup` retrieves the document's current version when the lookup occurs. It is not guaranteed to represent the exact document state at the original update moment if another update happens in between.

---

## 8. Watch an Entire Database

So far, we have watched only one collection.

MongoDB also allows us to watch an entire database.

### Syntax

```javascript
db.watch()
```

Example:

```javascript
const changeStream = db.watch()
```

This watches supported changes across collections in the current database.

For example:

- Employees collection changes.
- Orders collection changes.
- Products collection changes.

### Watch an Entire Deployment

```javascript
db.getMongo().watch()
```

This watches changes across databases, subject to deployment permissions and supported operations.

### Difference

| Method | Watches |
|---|---|
| `db.collection.watch()` | Specific collection |
| `db.watch()` | Entire database |
| `db.getMongo().watch()` | Entire deployment |

---

## 9. Change Streams in Node.js Backend

Change Streams can be implemented using the official MongoDB Node.js driver.

### Install MongoDB Driver

```bash
npm install mongodb
```

### Example: Listen for New Employee Records

```javascript
const { MongoClient } = require("mongodb");

const client = new MongoClient(
    "mongodb://localhost:27017/?replicaSet=rs0"
);

async function watchEmployees() {
    await client.connect();

    const db = client.db("company");
    const employees = db.collection("employees");

    const changeStream = employees.watch();

    console.log("Watching employee changes...");

    changeStream.on("change", (event) => {
        console.log("Database change detected!");

        console.log("Operation:", event.operationType);
        console.log("Document:", event.fullDocument);
    });

    changeStream.on("error", (error) => {
        console.error("Change stream error:", error);
    });
}

watchEmployees();
```

### How Does This Work?

1. Connect Node.js to MongoDB.
2. Select the database and collection.
3. Call `watch()` to create a Change Stream.
4. Listen for the `change` event.
5. Process incoming database changes.

### Connection with Node.js EventEmitter

Think of Change Streams as an event listener in Node.js.

```javascript
eventEmitter.on("employeeCreated", () => {
    console.log("Employee created");
});
```

The difference is that MongoDB generates events based on actual database changes.

---

## 10. Resume Tokens – Resume Change Stream After Interruption

Resume Tokens are important for production applications.

Imagine:

1. Node.js application is listening to MongoDB.
2. MongoDB sends an event.
3. Application crashes.
4. Application restarts.

How can it continue listening from where it stopped?

MongoDB provides Resume Tokens.

Every change event contains an `_id` field that acts as its resume token.

### Step 1: Capture the Resume Token

```javascript
changeStream.on("change", async (event) => {
    const resumeToken = event._id;

    console.log("Resume token:", resumeToken);
});
```

### Step 2: Save the Resume Token

Save the token in a separate MongoDB collection or another durable storage system.

```javascript
await db.collection("stream_checkpoints").updateOne(
    { name: "employee-stream" },
    {
        $set: {
            resumeToken: event._id
        }
    },
    { upsert: true }
);
```

### Step 3: Resume After Application Restart

Read the saved token:

```javascript
const checkpoint = await db
    .collection("stream_checkpoints")
    .findOne({ name: "employee-stream" });
```

Resume the stream:

```javascript
const changeStream = employees.watch(
    [],
    {
        resumeAfter: checkpoint.resumeToken
    }
);
```

MongoDB resumes listening after the specified event, provided the required history is available.

### Important Resume Options

| Option | Purpose |
|---|---|
| `resumeAfter` | Resume after a previously processed event |
| `startAfter` | Start after a previous event, including certain invalidation scenarios |
| `startAtOperationTime` | Start from a specified logical operation time |

### Production Tip

Process an event successfully before saving its resume token.

Ideally, save the business result and checkpoint atomically when both are stored in the same database.

Otherwise, a crash can cause events to be skipped or processed more than once.

Change Streams should be designed with idempotent event processing.

---

## 11. Close a Change Stream

Change Streams keep a database cursor open while listening for changes.

When your application no longer needs the stream, close it.

```javascript
await changeStream.close();
```

Example:

```javascript
process.on("SIGINT", async () => {
    console.log("Closing Change Stream...");

    await changeStream.close();
    await client.close();

    process.exit(0);
});
```

This helps clean up resources when the application shuts down.

---

## 12. Real-World Use Cases

| Use Case | Example |
|---|---|
| E-commerce order notifications | Notify customers when new orders are inserted |
| Inventory management | Monitor product stock changes |
| Real-time analytics | Update analytical systems when data changes |
| Real-time messaging | Detect new messages and notify clients |
| Microservices synchronization | Notify other services about database changes |

### Examples

**E-commerce:** When a new order is inserted, trigger an order confirmation notification.

**Inventory:** When product stock changes, update inventory monitoring.

**Analytics:** Listen to database changes and update analytical systems.

**Messaging:** Detect message changes and notify connected application clients.

**Microservices:** Notify other services about relevant database changes.

---

## 13. Change Streams vs Polling

| Feature | Polling | Change Streams |
|---|---|---|
| Working | Repeatedly checks database | Receives change events |
| Database requests | Repeated requests | Stream-based listening |
| Notification | Depends on polling interval | Near real-time |
| Database load | Can be unnecessarily high | Avoids repeated polling queries |
| Implementation | Simple | Requires stream management |
| Resume capability | Must implement separately | Resume tokens supported |

**Interview Point:**

Change Streams are useful when an application needs near-real-time notifications without repeatedly querying the database.

---

## 14. Production Considerations and Limitations

Before using Change Streams in production, understand these points:

1. **Replica set requirement:** MongoDB must run as a replica set or sharded cluster.
2. **Oplog history:** If the required history is no longer available, the application may not be able to resume using its old token.
3. **Resource management:** Long-running streams consume database and application resources.
4. **Error handling:** Handle disconnections and reconnect when appropriate.
5. **Duplicate processing:** Your event handler should be idempotent.
6. **Event ordering:** Do not assume independent asynchronous handlers finish in the same order that events arrive.
7. **Security:** Use appropriate database permissions to watch collections or databases.
8. **Event size:** Large event documents and full-document lookups should be considered when designing the stream.

---

## 15. Practical Exercise – MongoDB Change Streams

Practise using your existing local MongoDB replica set.

### Task 1 – Create Sample Collection

```javascript
use company

db.employees.insertMany([
    { name: "Ajay", department: "IT", salary: 50000 },
    { name: "Ravi", department: "HR", salary: 40000 }
])
```

### Task 2 – Start Watching Changes

Open Terminal 1:

```javascript
const stream = db.employees.watch()

while (stream.hasNext()) {
    printjson(stream.next())
}
```

### Task 3 – Insert a New Document

Open Terminal 2:

```javascript
db.employees.insertOne({
    name: "Kumar",
    department: "Finance",
    salary: 45000
})
```

Observe the event in Terminal 1.

### Task 4 – Update an Employee

```javascript
db.employees.updateOne(
    { name: "Ajay" },
    { $set: { salary: 70000 } }
)
```

Observe the update event.

### Task 5 – Listen Only for Insert Operations

```javascript
const stream = db.employees.watch([
    {
        $match: {
            operationType: "insert"
        }
    }
])

while (stream.hasNext()) {
    printjson(stream.next())
}
```

### Task 6 – Capture the Resume Token

```javascript
const stream = db.employees.watch()

const event = stream.next()

printjson(event._id)
```

Save the token and practise resuming with `resumeAfter`.

### Task 7 – Close the Stream

```javascript
stream.close()
```

**Exercise Goal:** Understand how to monitor MongoDB changes, receive events, filter events, capture resume tokens, and resume streams.

---

## 16. Important Interview Questions

### 1. What are MongoDB Change Streams?

Change Streams allow applications to listen to real-time database changes such as insert, update, replace, and delete operations.

### 2. Why do we use Change Streams?

To build event-driven applications, real-time notifications, database synchronization, and background processing without repeatedly polling the database.

### 3. What is the requirement for Change Streams?

MongoDB must run as a replica set or sharded cluster.

### 4. What is the oplog?

The oplog is MongoDB's operation log that records data-changing operations for replication. Change Streams use this information to generate change events.

### 5. What is a Resume Token?

A Resume Token uniquely identifies a change event and allows an application to resume watching from a previously processed position.

### 6. What is the difference between resumeAfter and startAfter?

`resumeAfter` resumes after a previous event. `startAfter` can also resume after certain invalidation events where `resumeAfter` cannot be used.

### 7. How do you listen only to insert events?

Use `$match` in the Change Stream aggregation pipeline.

```javascript
db.orders.watch([
    {
        $match: {
            operationType: "insert"
        }
    }
])
```

### 8. What is fullDocument: "updateLookup"?

It requests the current version of the updated document for update events.

### 9. What happens if the application crashes while listening?

The application can save the last processed resume token and use it to resume after restarting, provided the required oplog history remains available.

### 10. Can Change Streams replace polling?

For applications requiring database change notifications, Change Streams can replace repeated polling queries. However, polling may still be suitable for scheduled checks or other use cases.

### 11. Give a real-world example of Change Streams.

"In an e-commerce project, I can use Change Streams to monitor the orders collection. When a new order is inserted, the application receives an event and triggers order confirmation or background processing."

### 12. What are the limitations of Change Streams?

They require a replica set or sharded cluster, depend on available oplog history for resuming, and need proper error handling, resource management, and duplicate-event protection.

---

## 17. Lesson 57 Summary

Today we learned:

1. What are MongoDB Change Streams?
2. Why Change Streams are required.
3. Internal working of Change Streams.
4. Oplog and change events.
5. Watching individual collections.
6. Understanding change event structure.
7. Filtering events using aggregation pipelines.
8. Getting updated documents using `fullDocument`.
9. Watching entire databases and deployments.
10. Implementing Change Streams in Node.js.
11. Resume Tokens and stream recovery.
12. Closing Change Streams.
13. Real-world use cases.
14. Change Streams vs Polling.
15. Production considerations and limitations.
16. Practical exercises and interview questions.

### Key Interview Takeaway

"MongoDB Change Streams provide real-time notifications when database changes occur. They use the oplog internally and support watching collections, databases, or entire deployments. In Node.js, we can use the MongoDB driver's `watch()` method to listen for events. We can also use resume tokens to recover from application interruptions and build reliable event-driven applications."

---

**Next Lesson: Lesson 58 – MongoDB Performance Optimization**