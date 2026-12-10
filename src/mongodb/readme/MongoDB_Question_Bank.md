# MongoDB Complete Question Bank (Lessons 1–58)

A comprehensive, interview-ready and practice-oriented question bank compiled from all 59 lesson markdown files across Phases 1–6 in this repository. Each question is tagged with its **Difficulty** (`Easy`, `Medium`, `Hard`) and **Type** (`Conceptual`, `Practical / Code`, `Scenario / Comparison`).

---

## Coverage Summary

| Phase | Folder | Lessons Covered | Source Files | Questions |
|---|---|---|---|---|
| **Phase 1** | `1_MongoDB Fundamentals` | Lessons 1–7 | 7 | 78 |
| **Phase 2** | `2_CRUD Operations` | Lessons 8–17 | 10 | 116 |
| **Phase 3** | `3_Intermediate MongoDB` | Lessons 18–26 | 9 | 120 |
| **Phase 4** | `4_Advanced MongoDB` | Lessons 27–38 (+ ACID) | 13 | 191 |
| **Phase 5** | `5_MongoDB with Node.js` | Lessons 39–49 | 11 | 178 |
| **Phase 6** | `6_Production MongoDB Concepts` | Lessons 50–58 | 9 | 146 |
| **Total** | — | **Lessons 1–58** | **59** | **829** |

---

## Table of Contents

- [Phase 1: MongoDB Fundamentals (Lessons 1–7)](#phase-1-mongodb-fundamentals-lessons-17)
- [Phase 2: CRUD Operations (Lessons 8–17)](#phase-2-crud-operations-lessons-817)
- [Phase 3: Intermediate MongoDB (Lessons 18–26)](#phase-3-intermediate-mongodb-lessons-1826)
- [Phase 4: Advanced MongoDB (Lessons 27–38 & ACID)](#phase-4-advanced-mongodb-lessons-2738--acid)
- [Phase 5: MongoDB with Node.js & Mongoose (Lessons 39–49)](#phase-5-mongodb-with-nodejs--mongoose-lessons-3949)
- [Phase 6: Production MongoDB Concepts (Lessons 50–58)](#phase-6-production-mongodb-concepts-lessons-5058)

---

# Phase 1: MongoDB Fundamentals (Lessons 1–7)

## Lesson 1: Introduction to MongoDB
Source: [`1_Introduction to MongoDB.md`](./1_MongoDB%20Fundamentals/1_Introduction%20to%20MongoDB.md)

1. **[Easy | Conceptual] What is MongoDB?**
   - **Answer:** MongoDB is a NoSQL document-oriented database that stores data in BSON documents.

2. **[Easy | Conceptual] What is NoSQL?**
   - **Answer:** NoSQL means "Not Only SQL". It refers to databases that use data models other than the traditional relational table-based model.

3. **[Easy | Scenario / Comparison] What is the difference between SQL and NoSQL?**
   - **Answer:** SQL databases generally use relational tables and predefined schemas. NoSQL databases support different data models, including documents, key-value pairs, column-family stores, and graphs.

4. **[Easy | Conceptual] What is a collection in MongoDB?**
   - **Answer:** A collection is a group of related documents. It is conceptually similar to a table in PostgreSQL.

5. **[Easy | Conceptual] What is a document in MongoDB?**
   - **Answer:** A document is an individual record containing key-value pairs, stored internally in BSON format.

6. **[Easy | Conceptual] What is BSON?**
   - **Answer:** BSON stands for Binary JSON. It is the binary-encoded document format used by MongoDB.

7. **[Medium | Conceptual] Does MongoDB support transactions?**
   - **Answer:** Yes. MongoDB supports multi-document ACID transactions.

8. **[Medium | Conceptual] Is MongoDB schema-less?**
   - **Answer:** MongoDB has a flexible schema by default, but it supports schema validation to enforce document structures.

9. **[Easy | Conceptual] What are the four major types of NoSQL databases, and which type is MongoDB?**
   - **Answer:**
     - **Document** (stores JSON-like documents) — e.g., **MongoDB**
     - **Key-Value** (stores key-value pairs) — e.g., Redis
     - **Column-Family** (stores data in column families) — e.g., Apache Cassandra
     - **Graph** (stores nodes and relationships) — e.g., Neo4j
     - MongoDB is a **Document Database**.

10. **[Medium | Conceptual] Does MongoDB's flexible schema mean schema design is unnecessary?**
    - **Answer:** No. Flexible schema does not mean schema design is unnecessary. Maintaining consistent document structures is still important.

11. **[Medium | Scenario / Comparison] How do MongoDB and PostgreSQL compare across data structure, relationships, query language, and scaling—and is one universally better?**
    - **Answer:**
      - **Data structure / format:** MongoDB uses collections and BSON documents (`Document` ≈ `Row`, `Collection` ≈ `Table`, `Field` ≈ `Column` conceptually); PostgreSQL uses tables with rows and columns.
      - **Relationships:** MongoDB uses embedding or references; PostgreSQL uses foreign keys.
      - **Query language:** MongoDB Query API vs. SQL.
      - **Scaling:** MongoDB uses sharding; PostgreSQL supports various scaling approaches.
      - **Transactions:** Both support transactions.
      - Neither database is universally better; the choice depends on application requirements and data structure.

12. **[Easy | Practical / Code] Given the document `{ _id: ObjectId("673a12345678901234567890"), name: "Raj", age: 24, skills: ["Angular", "Node.js"], address: { city: "Chennai", country: "India" } }`, identify the fields, array, and embedded document.**
    - **Answer:** `_id`, `name`, `age`, `skills`, and `address` are **fields**; `skills` is an **array**; and `address` is an **embedded document**.

---

## Lesson 2: SQL vs NoSQL
Source: [`2_SQL vs NoSQL.md`](./1_MongoDB%20Fundamentals/2_SQL%20vs%20NoSQL.md)

1. **[Easy | Scenario / Comparison] What is the main difference between SQL and NoSQL?**
   - **Answer:** SQL databases primarily store data in relational tables, whereas NoSQL databases support different data models such as documents, key-value pairs, and graphs.

2. **[Medium | Conceptual] Is MongoDB completely schema-less?**
   - **Answer:** No. MongoDB has a flexible schema by default, but schema validation can enforce document structures.

3. **[Medium | Conceptual] Can MongoDB support relationships?**
   - **Answer:** Yes. MongoDB supports embedding and referencing between documents.

4. **[Medium | Conceptual] Does MongoDB support ACID transactions?**
   - **Answer:** Yes. MongoDB supports ACID transactions, including multi-document transactions.

5. **[Medium | Conceptual] Can PostgreSQL handle large-scale applications?**
   - **Answer:** Yes. PostgreSQL supports replication, partitioning, read replicas, and horizontal scaling architectures.

6. **[Medium | Scenario / Comparison] Which database is better for an e-commerce application?**
   - **Answer:** Both can work. The decision depends on relationships, transactions, query patterns, data structure, and scalability requirements.

7. **[Medium | Practical / Code] How is a one-to-many Users-to-Orders relationship modeled and queried in PostgreSQL versus the Embedding approach in MongoDB?**
   - **Answer:**
     - **PostgreSQL (Relational):** Two separate tables (`users` and `orders`) linked via a `user_id` foreign key, queried with a `JOIN`:
       ```sql
       SELECT users.name, orders.product, orders.amount
       FROM users
       JOIN orders ON users.id = orders.user_id;
       ```
     - **MongoDB (Embedding):** Orders can be stored as an array of nested objects directly inside the user document (`orders: [{ product: "Laptop", amount: 50000 }, ...]`). MongoDB also supports referencing documents depending on data access patterns and relationship requirements.

8. **[Medium | Conceptual] What is the difference between Vertical Scaling and Horizontal Scaling, and how does PostgreSQL scale?**
   - **Answer:**
     - **Vertical Scaling:** Increasing the resources of an existing database server (e.g., 8 GB RAM -> 32 GB RAM, 4 CPU cores -> 16 CPU cores).
     - **Horizontal Scaling:** Distributing database workloads across multiple servers.
     - PostgreSQL is not limited to vertical scaling; it also supports streaming replication, read replicas, logical replication, partitioning, and sharding through extensions or external architectures. MongoDB supports horizontal scaling through sharding.

9. **[Hard | Conceptual] What is the CAP theorem, and how does a 3-node MongoDB Replica Set behave during a network partition?**
   - **Answer:** CAP stands for **Consistency (C)** (reads return the latest committed value per the system's guarantees), **Availability (A)** (every request to a non-failing node receives a response), and **Partition Tolerance (P)** (the system continues operating despite network communication failures between nodes). During a network partition, a distributed system must trade off consistency and availability for affected operations.
   - In a 3-node Replica Set (Node 1 = Primary, Nodes 2 & 3 = Secondaries), if a network partition isolates Node 1 from Nodes 2 and 3:
     - Nodes 2 + 3 form a **majority (2/3)** and can participate in an election to elect a new Primary.
     - Isolated Node 1 cannot maintain majority, loses Primary status, and cannot continue accepting majority-confirmed writes.
     - MongoDB prioritizes consistency for majority-committed writes rather than allowing both sides to accept conflicting writes independently, which is why it is commonly described as **CP** in a partition context.

10. **[Hard | Scenario / Comparison] Why can't a single local MongoDB server on `localhost:27017` demonstrate CAP Partition Tolerance, and how can you practice it?**
    - **Answer:** Partition Tolerance in MongoDB occurs when servers in a Replica Set cannot communicate due to a network failure; a single `localhost:27017` instance cannot demonstrate a Replica Set network partition meaningfully. You can practice it using a **3-node MongoDB Replica Set** (for example, 3 MongoDB instances in Docker containers) and using network isolation to disconnect or isolate one node/group of nodes.

---

## Lesson 3: MongoDB Architecture
Source: [`3_MongoDB Architecture.md`](./1_MongoDB%20Fundamentals/3_MongoDB%20Architecture.md)

1. **[Easy | Conceptual] What is a collection in MongoDB?**
   - **Answer:** A collection is a group of related documents. It is conceptually similar to a table in a relational database.

2. **[Easy | Conceptual] What is a document?**
   - **Answer:** A document is an individual record containing key-value pairs stored in BSON format.

3. **[Easy | Conceptual] Can a MongoDB document contain another document?**
   - **Answer:** Yes. MongoDB supports embedded documents and nested objects.

4. **[Easy | Conceptual] Is `_id` mandatory in MongoDB?**
   - **Answer:** Yes. Every document must have an `_id`. MongoDB automatically generates one if you don't provide it.

5. **[Medium | Practical / Code] What happens when we execute `use company`?**
   - **Answer:** It switches the current database context to `company`. The database is generally created when data is first stored in it.

6. **[Medium | Conceptual] Can a collection contain documents with different fields?**
   - **Answer:** Yes. MongoDB supports flexible document structures, although schema validation can enforce consistency.

7. **[Easy | Conceptual] What are the three main architectural levels inside a MongoDB Server?**
   - **Answer:** **Database** (container holding collections) -> **Collection** (group of related documents) -> **Document** (individual record containing fields, stored in BSON).

8. **[Easy | Practical / Code] Which commands create a collection named `employees`, list collections in the shell, and return collection names programmatically?**
   - **Answer:**
     - Create collection: `db.createCollection("employees")`
     - Show collections: `show collections`
     - Get collection names: `db.getCollectionNames()`

9. **[Medium | Conceptual] Why does MongoDB require `_id`, and can a user supply a custom value for it?**
   - **Answer:** `_id` is the primary identifier of a document and uniquely identifies it within its collection. If `_id` is not provided, MongoDB automatically generates an `ObjectId`, or you can provide your own unique `_id` value (for example, `{ _id: 1, name: "Raj", age: 24 }`).

10. **[Medium | Scenario / Comparison] How do PostgreSQL architectural components map to MongoDB, and what caveat applies to that comparison?**
    - **Answer:** `Database` -> `Database`, `Table` -> `Collection`, `Row` -> `Document`, `Column` -> `Field`, `Primary key` -> `_id`, and `JSON / JSONB` -> `BSON document`. **Caveat:** These are conceptual equivalents, not exact technical equivalents.

---

## Lesson 4: BSON (JSON vs BSON)
Source: [`4_BSON (JSON vs BSON).md`](./1_MongoDB%20Fundamentals/4_BSON%20(JSON%20vs%20BSON).md)

1. **[Easy | Conceptual] What is BSON?**
   - **Answer:** BSON stands for Binary JSON. It is a binary-encoded document format used by MongoDB.

2. **[Easy | Scenario / Comparison] What is the difference between JSON and BSON?**
   - **Answer:** JSON is text-based, whereas BSON is binary-encoded and supports additional data types such as `ObjectId`, `Date`, and `Decimal128`.

3. **[Medium | Conceptual] Why does MongoDB use BSON?**
   - **Answer:** BSON provides a binary representation and supports additional types useful for database storage and processing.

4. **[Easy | Conceptual] Does JSON support Date natively?**
   - **Answer:** No. JSON does not have a native Date type. Dates are commonly represented as strings or numbers.

5. **[Easy | Conceptual] Does BSON support ObjectId?**
   - **Answer:** Yes. `ObjectId` is a native BSON type.

6. **[Easy | Conceptual] Does MongoDB store plain JSON?**
   - **Answer:** No. MongoDB stores documents internally in BSON format.

7. **[Medium | Conceptual] Does the Node.js developer need to manually convert objects into BSON?**
   - **Answer:** No. The MongoDB Node.js driver handles BSON serialization and deserialization.

8. **[Easy | Conceptual] What are the six JSON data types, and what key types are present in BSON but missing from JSON?**
   - **Answer:** JSON supports **String, Number, Boolean, Array, Object, and Null**. BSON additionally supports native **Date (`ISODate`)**, **ObjectId**, **Decimal128**, **Binary**, **Int32 (`NumberInt`)**, and **Int64 (`NumberLong`)** (alongside Double for floating-point numbers).

9. **[Medium | Practical / Code] In BSON documents, how are precise monetary amounts, dates, 32-bit integers, and 64-bit integers represented?**
   - **Answer:**
     - Precise decimals: `Decimal128("59999.99")`
     - Date and time: `ISODate("2026-11-17T10:00:00Z")`
     - 32-bit integer: `NumberInt(24)`
     - 64-bit integer: `NumberLong("9000000000")`

10. **[Medium | Practical / Code] What happens under the hood when a Node.js application executes `await db.collection("employees").insertOne({ name: "Raj", age: 24 })`?**
    - **Answer:**
      1. The developer creates a JavaScript object.
      2. It is passed to the MongoDB Node.js driver.
      3. The driver converts (serializes) the object into BSON during communication.
      4. MongoDB stores the document internally in BSON format.

11. **[Hard | Conceptual] Common Pitfall: Is BSON always smaller or faster than JSON? What are BSON's actual advantages?**
    - **Answer:** No—BSON is **not always smaller or faster than JSON**. Its primary benefits are its richer type system (e.g., `ObjectId`, `Date`, `Decimal128`), a binary representation suitable for database storage and processing, explicit type information, support for nested documents/arrays, and efficient traversal of encoded document elements.

---

## Lesson 5: MongoDB Installation and Environment Setup
Source: [`5_MongoDB Installation and Environment Setup.md`](./1_MongoDB%20Fundamentals/5_MongoDB%20Installation%20and%20Environment%20Setup.md)

1. **[Easy | Conceptual] What is MongoDB Community Server?**
   - **Answer:** It is the database server that stores and manages MongoDB documents.

2. **[Easy | Conceptual] What is `mongosh`?**
   - **Answer:** It is the MongoDB command-line shell used to interact with MongoDB.

3. **[Easy | Conceptual] What is MongoDB Compass?**
   - **Answer:** It is a graphical user interface for managing and exploring MongoDB databases.

4. **[Easy | Conceptual] What is the default MongoDB port?**
   - **Answer:** `27017`.

5. **[Easy | Practical / Code] What is the MongoDB connection string for a local database?**
   - **Answer:** `mongodb://localhost:27017`

6. **[Easy | Scenario / Comparison] What is the difference between `mongod` and `mongosh`?**
   - **Answer:** `mongod` is the MongoDB database server process, while `mongosh` is the command-line client used to interact with the server.

7. **[Medium | Conceptual] Where does MongoDB store its data?**
   - **Answer:** MongoDB stores database files in the directory configured by `storage.dbPath`.

8. **[Easy | Scenario / Comparison] What are the PostgreSQL equivalents for MongoDB Server, `mongosh`, and MongoDB Compass, and what are the default ports for MongoDB, PostgreSQL, Redis, and MySQL?**
   - **Answer:**
     - **Tools:** MongoDB Server -> PostgreSQL Server; `mongosh` -> `psql`; MongoDB Compass -> `pgAdmin / DBeaver`.
     - **Default Ports:** MongoDB (`27017`), PostgreSQL (`5432`), Redis (`6379`), MySQL (`3306`).

9. **[Medium | Practical / Code] Which PowerShell commands verify, start, stop, and restart the MongoDB Windows service, and how do you check if port 27017 is listening?**
   - **Answer:**
     - Service management: `Get-Service MongoDB`, `Start-Service MongoDB`, `Stop-Service MongoDB`, `Restart-Service MongoDB`.
     - Port check: `netstat -ano | findstr :27017`.

10. **[Medium | Practical / Code] Where is `mongod.cfg` typically located on a Windows MSI installation, and what do `storage.dbPath`, `systemLog.path`, `net.port`, and `net.bindIp` control?**
    - **Answer:** Typical config path: `C:\Program Files\MongoDB\Server\<version>\bin\mongod.cfg` (default data directory: `C:\Program Files\MongoDB\Server\<version>\data\`).
      - `storage.dbPath`: Database storage location.
      - `systemLog.path`: Log file location.
      - `net.port`: MongoDB listening port (default `27017`).
      - `net.bindIp`: Network interfaces MongoDB listens on (e.g., `127.0.0.1`).

11. **[Hard | Scenario / Comparison] How do you troubleshoot these three common Windows setup errors: (a) `mongosh` is not recognized, (b) Connection Refused, and (c) Port 27017 is already in use?**
    - **Answer:**
      - **(a) `mongosh` is not recognized:** Remember `mongosh` is a separate installation from MongoDB Community Server on Windows. Verify installation, add the directory containing `mongosh.exe` to Windows `PATH`, and open a new terminal.
      - **(b) Connection Refused:** Check MongoDB service status (`Get-Service MongoDB`) and logs—possible causes include a stopped service, incorrect port, server startup failure, or incorrect bind address.
      - **(c) Port 27017 already in use:** Run `netstat -ano | findstr :27017` to identify the process using the port before changing MongoDB configuration.

---

## Lesson 6: MongoDB Compass (GUI and Database Management)
Source: [`6_MongoDB Compass (GUI and Database Management).md`](./1_MongoDB%20Fundamentals/6_MongoDB%20Compass%20(GUI%20and%20Database%20Management).md)

1. **[Easy | Conceptual] What is MongoDB Compass?**
   - **Answer:** MongoDB Compass is an official graphical interface used to explore and manage MongoDB databases.

2. **[Easy | Conceptual] Can we perform CRUD operations using Compass?**
   - **Answer:** Yes. We can insert, find, update, and delete documents.

3. **[Easy | Scenario / Comparison] What is the difference between Compass and `mongosh`?**
   - **Answer:** Compass provides a graphical interface, whereas `mongosh` provides a command-line interface.

4. **[Easy | Conceptual] What is the Filter option in Compass?**
   - **Answer:** It allows us to search for documents using MongoDB query expressions.

5. **[Easy | Conceptual] Can we create indexes using Compass?**
   - **Answer:** Yes. We can view and create indexes using the Indexes tab.

6. **[Medium | Conceptual] Does Compass store data separately from MongoDB Server?**
   - **Answer:** No. Compass is a client application. It sends operations to MongoDB Server, where the actual data is stored.

7. **[Medium | Conceptual] What are the three default system databases (`admin`, `config`, `local`) visible in Compass, and what should you avoid doing with them?**
   - **Answer:**
     - `admin`: Administrative operations and authentication-related data.
     - `config`: Metadata used by MongoDB, particularly in sharded clusters.
     - `local`: Instance-specific data, including replication-related data.
     - **Important rule:** Do not modify these system databases during initial practice.

8. **[Medium | Practical / Code] Write the Compass Filter expressions to (a) find employees older than 24 and (b) find employees whose `skills` array contains `"MongoDB"`.**
   - **Answer:**
     - **(a)** `{ age: { $gt: 24 } }`
     - **(b)** `{ skills: "MongoDB" }`

9. **[Medium | Practical / Code] What are the equivalent `mongosh` commands for updating Raj's `designation` to `"Senior Frontend Developer"` and deleting Kumar's document?**
   - **Answer:**
     - Update:
       ```javascript
       db.employees.updateOne(
         { name: "Raj" },
         { $set: { designation: "Senior Frontend Developer" } }
       )
       ```
     - Delete:
       ```javascript
       db.employees.deleteOne({ name: "Kumar" })
       ```

10. **[Easy | Scenario / Comparison] What are the four key tabs in MongoDB Compass, and when is `mongosh` preferable to Compass?**
    - **Answer:**
      - **Tabs:** `Documents` (view, insert, update, delete, filter), `Aggregations` (build aggregation pipelines), `Indexes` (view and create indexes), and `Validation` (configure document validation rules).
      - **Compass vs. `mongosh`:** Both interact with the same MongoDB server, but Compass has limited automation while `mongosh` is **scriptable** and better suited for executing/learning CLI commands.

---

## Lesson 7: MongoDB Shell (`mongosh`)
Source: [`7_MongoDB Shell (mongosh).md`](./1_MongoDB%20Fundamentals/7_MongoDB%20Shell%20(mongosh).md)

1. **[Easy | Conceptual] What is `mongosh`?**
   - **Answer:** `mongosh` is an interactive JavaScript-based shell used to communicate with MongoDB Server.

2. **[Easy | Scenario / Comparison] What is the difference between `mongod` and `mongosh`?**
   - **Answer:** `mongod` runs the MongoDB database server, while `mongosh` is the client shell used to interact with the server.

3. **[Medium | Practical / Code] What does `use company` do?**
   - **Answer:** It switches the current database context to `company`. The database is generally created when data is first stored.

4. **[Easy | Conceptual] What does the `db` object represent?**
   - **Answer:** It represents the current database in `mongosh`.

5. **[Easy | Practical / Code] How do you display all databases?**
   - **Answer:** `show dbs`

6. **[Easy | Practical / Code] How do you display collections?**
   - **Answer:** `show collections`

7. **[Easy | Conceptual] Can we execute JavaScript inside `mongosh`?**
   - **Answer:** Yes. `mongosh` supports JavaScript expressions, variables, functions, and MongoDB operations.

8. **[Medium | Scenario / Comparison] What is the difference between `mongosh` and the MongoDB Node.js Driver?**
   - **Answer:** `mongosh` is an interactive command-line tool, while the Node.js Driver is a library used to integrate MongoDB operations into Node.js applications.

9. **[Easy | Practical / Code] How do you delete a collection?**
   - **Answer:** `db.employees.drop()`

10. **[Easy | Practical / Code] How do you delete the current database?**
    - **Answer:** `db.dropDatabase()`

11. **[Medium | Conceptual] What does the default `test>` prompt indicate upon connecting with `mongosh`, and what is `cls`?**
    - **Answer:** `test>` means `mongosh` is using `test` as the default database context when no other database is specified—it does **not** necessarily mean the `test` database has already been physically created. `cls` is a Windows terminal command to clear the PowerShell/Command Prompt screen, not a MongoDB database command.

12. **[Medium | Practical / Code] What is the difference between `db.employees.find()` and `db.getCollection("employees").find()`?**
    - **Answer:** Both access the `employees` collection in the current database. `db.getCollection("employees")` is especially useful when collection names contain special characters or do not work conveniently with dot notation.

13. **[Easy | Practical / Code] How do you insert one vs. multiple documents, count documents, inspect database stats, and pretty-print query results in `mongosh`?**
    - **Answer:**
      - Insert one: `db.employees.insertOne({ ... })` (returns `{ acknowledged: true, insertedId: ObjectId("...") }`)
      - Insert multiple: `db.employees.insertMany([ { ... }, { ... } ])`
      - Count documents: `db.employees.countDocuments()`
      - Database stats: `db.stats()`
      - Pretty-print query results: `db.employees.find().pretty()`

14. **[Hard | Scenario / Comparison] Common Pitfall: Since `mongosh` is an interactive JavaScript and Node.js REPL, can it serve as your Node.js application runtime or automatically access your app's npm packages?**
    - **Answer:** No. Although `mongosh` supports JavaScript variables, functions, and `console.log`, it is not exactly the same environment as a regular Node.js application—application packages are not automatically available inside `mongosh`, and it is not intended as an application runtime. Backend code uses the **MongoDB Node.js Driver** via `MongoClient` (e.g., `await db.collection("employees").find({}).toArray()`).

---

# Phase 2: CRUD Operations (Lessons 8–17)

## Lesson 8: Create Database and Collections
Source: [`8_Create Database and Collections.md`](./2_CRUD%20Operations/8_Create%20Database%20and%20Collections.md)

1. **[Easy | Practical / Code] How do you create a database in MongoDB?**
   - **Answer:** Use the `use` command (`use company`). MongoDB physically creates the database when data or a collection is created.

2. **[Easy | Practical / Code] How do you create a collection?**
   - **Answer:** `db.createCollection("employees")`

3. **[Easy | Conceptual] Can MongoDB automatically create collections?**
   - **Answer:** Yes. MongoDB automatically creates a collection when inserting a document into a collection that doesn't exist.

4. **[Medium | Conceptual] What is a capped collection?**
   - **Answer:** A fixed-size collection that automatically removes older documents when its configured storage limit is reached.

5. **[Easy | Practical / Code] How do you delete a collection?**
   - **Answer:** `db.employees.drop()`

6. **[Easy | Practical / Code] How do you delete a database?**
   - **Answer:** `db.dropDatabase()`

7. **[Medium | Conceptual] Why might a database selected with `use company` not appear when running `show dbs`?**
   - **Answer:** `use company` only switches the current database context and does not necessarily create the database physically. A database may not appear in `show dbs` until it contains stored data or a collection is created.

8. **[Medium | Practical / Code] How do you create a capped collection named `logs` with a 100,000-byte size limit and a maximum of 1,000 documents, and what are its use cases?**
   - **Answer:**
     ```javascript
     db.createCollection("logs", {
         capped: true,
         size: 100000,
         max: 1000
     })
     ```
     Here `capped` creates a fixed-size collection, `size` sets the maximum storage size in bytes, and `max` sets the maximum number of documents. Use cases include limited log storage and event history.

9. **[Easy | Practical / Code] How do you inspect collections in the current database: list them, check if `"employees"` exists, view its statistics, and access it by name?**
   - **Answer:**
     - List collections: `show collections`
     - Check existence: `db.getCollectionNames().includes("employees")`
     - Get collection statistics: `db.employees.stats()`
     - Access by name: `db.getCollection("employees")`

10. **[Medium | Scenario / Comparison] When should you use explicit collection creation versus automatic collection creation, and how do PostgreSQL terms map to MongoDB?**
    - **Answer:** Use explicit creation (`db.createCollection()`) when collection options (such as capped collection settings) are required, and automatic creation (e.g., `insertOne()`) for normal application inserts. SQL-to-MongoDB mapping: Database -> Database, Table -> Collection, Row -> Document (BSON), Column -> Field.

---

## Lesson 9: Insert Documents
Source: [`9_Insert Documents.md`](./2_CRUD%20Operations/9_Insert%20Documents.md)

1. **[Easy | Practical / Code] What is `insertOne()`?**
   - **Answer:** `insertOne()` inserts one document into a MongoDB collection:
     ```javascript
     db.students.insertOne({ name: "Arun", age: 22 })
     ```

2. **[Easy | Practical / Code] What is `insertMany()`?**
   - **Answer:** `insertMany()` inserts multiple documents using an array:
     ```javascript
     db.students.insertMany([
         { name: "Arun", age: 22 },
         { name: "Priya", age: 23 }
     ])
     ```

3. **[Easy | Conceptual] What happens if `_id` is not provided?**
   - **Answer:** MongoDB automatically generates an `ObjectId`.

4. **[Easy | Conceptual] Can `_id` be a string or number?**
   - **Answer:** Yes. `_id` can use different BSON types (such as numbers like `101` or strings like `"STU-001"`), but it must be unique within the collection.

5. **[Medium | Conceptual] What happens when duplicate `_id` values are inserted?**
   - **Answer:** MongoDB throws a duplicate key error because `_id` has a unique index.

6. **[Medium | Scenario / Comparison] What is the difference between ordered and unordered insertion?**
   - **Answer:**
     - **Ordered insertion** is the default. MongoDB stops attempting subsequent inserts after an insertion error (previously successful inserts remain inserted).
     - **Unordered insertion** (`{ ordered: false }`) attempts the remaining documents even when some documents fail, while reporting insertion errors.

7. **[Easy | Conceptual] Can MongoDB store arrays and nested objects?**
   - **Answer:** Yes. MongoDB supports embedded/nested documents (nested objects inside a document, such as `address: { city, state, country }`) as well as arrays containing strings, numbers, objects, and other supported BSON values.

8. **[Medium | Conceptual] What happens internally during `insertOne()`, and what output does MongoDB return?**
   - **Answer:**
     1. MongoDB receives the document.
     2. It checks whether `_id` is present.
     3. If `_id` is missing, MongoDB generates an `ObjectId`.
     4. The document is inserted into the collection.
     5. MongoDB returns `{ acknowledged: true, insertedId: ObjectId('...') }`.

9. **[Hard | Scenario / Comparison] In `insertMany([{ _id: 201, name: "Student A" }, { _id: 202, name: "Student B" }, { _id: 201, name: "Student C" }, { _id: 203, name: "Student D" }])`, how does execution differ between default ordered mode and `{ ordered: false }`?**
   - **Answer:**
     - **Default (ordered):** Inserts `_id: 201` and `_id: 202`, fails at the third document (duplicate `_id: 201`), and stops—`_id: 203` is never attempted.
     - **Unordered (`{ ordered: false }`):** Processing order is not guaranteed; `_id: 201`, `_id: 202`, and `_id: 203` are inserted, while the duplicate third document fails and MongoDB reports the error.

10. **[Easy | Scenario / Comparison] How do `insertOne()` and `insertMany()` differ in input, return value, and use case?**
    - **Answer:** `insertOne()` takes a single document, returns `insertedId`, and is used for individual record insertion. `insertMany()` takes an array of documents, returns `insertedIds` (indexed `'0'`, `'1'`, etc.), auto-generates `_id` for each document missing one, and is used for bulk insertion.

11. **[Easy | Practical / Code] How can you insert documents stored in JavaScript variables in `mongosh` and verify the inserted documents?**
    - **Answer:** `mongosh` supports JavaScript variables:
      ```javascript
      const student = { name: "Manoj", age: 24, department: "IT" }
      db.students.insertOne(student)
      ```
      Verification commands: `db.students.find()`, `db.students.find().pretty()`, `db.students.findOne()`, and `db.students.countDocuments()`.

---

## Lesson 10: Read Documents
Source: [`10_Read Documents.md`](./2_CRUD%20Operations/10_Read%20Documents.md)

1. **[Easy | Scenario / Comparison] What is the difference between `find()` and `findOne()`?**
   - **Answer:** `find()` returns a cursor that can be used to retrieve multiple matching documents. `findOne()` returns a single matching document or `null`.

2. **[Easy | Practical / Code] How do you retrieve all documents?**
   - **Answer:** `db.students.find()`

3. **[Easy | Practical / Code] How do you retrieve documents matching a condition?**
   - **Answer:** `db.students.find({ age: 22 })`

4. **[Easy | Practical / Code] How do you retrieve documents using multiple conditions?**
   - **Answer:**
     ```javascript
     db.students.find({ department: "IT", isActive: true })
     ```
     MongoDB implicitly applies AND to these conditions.

5. **[Medium | Practical / Code] How do you query nested fields?**
   - **Answer:** Using dot notation:
     ```javascript
     db.students.find({ "address.city": "Chennai" })
     ```

6. **[Easy | Practical / Code] Can we query array fields?**
   - **Answer:** Yes. MongoDB matches documents where the array contains the specified value:
     ```javascript
     db.students.find({ skills: "Python" })
     ```

7. **[Easy | Conceptual] What does `find()` return?**
   - **Answer:** `find()` returns a cursor to matching documents.

8. **[Easy | Conceptual] What happens if `findOne()` doesn't find a matching document?**
   - **Answer:** It returns `null`.

9. **[Medium | Conceptual] What are five common mistakes when writing `find()` queries in `mongosh`, and what is the correct approach for each?**
   - **Answer:**
     1. `db.students.find("IT")` -> Pass a filter object: `db.students.find({ department: "IT" })`.
     2. `db.students.find(department = "IT")` -> Use object key-value syntax: `db.students.find({ department: "IT" })`.
     3. `db.students.find({ Department: "IT" })` -> Use exact field name and case (MongoDB field names are case-sensitive).
     4. `db.students.find({ address.city: "Chennai" })` -> Quote dot-notation paths: `db.students.find({ "address.city": "Chennai" })`.
     5. Expecting `find()` to return one object -> Use `findOne()` when a single document is needed.

10. **[Easy | Conceptual] What does `db.students.find().pretty()` do in modern `mongosh`?**
    - **Answer:** `pretty()` formats output for readability, though modern `mongosh` already formats results automatically, so `.pretty()` may not visibly change the output.

11. **[Medium | Practical / Code] Write a MongoDB query to find active IT students, along with its PostgreSQL equivalent.**
    - **Answer:**
      MongoDB: `db.students.find({ department: "IT", isActive: true })`
      PostgreSQL: `SELECT * FROM students WHERE department = 'IT' AND isActive = true;`

12. **[Easy | Scenario / Comparison] How do you run read filters in MongoDB Compass versus `mongosh`?**
    - **Answer:** In MongoDB Compass, open the collection's **Documents** tab, enter a JSON filter such as `{ "department": "IT", "isActive": true }` into the Filter box, and click **Find**. In `mongosh`, pass the JavaScript filter object to `db.collection.find(...)` or `findOne(...)`.

---

## Lesson 11: MongoDB Query Operators
Source: [`11_MongoDB Query Operators.md`](./2_CRUD%20Operations/11_MongoDB%20Query%20Operators.md)

1. **[Easy | Conceptual] What are MongoDB Query Operators?**
   - **Answer:** Query operators allow us to filter, match, compare, and retrieve documents based on specific conditions.

2. **[Easy | Scenario / Comparison] What is the difference between `$gt` and `$gte`?**
   - **Answer:** `$gt` matches values greater than the given value; `$gte` matches values greater than or equal to the given value.

3. **[Easy | Scenario / Comparison] What is the difference between `$lt` and `$lte`?**
   - **Answer:** `$lt` matches values less than the given value; `$lte` matches values less than or equal to the given value.

4. **[Easy | Scenario / Comparison] What is the difference between `$eq` and direct matching?**
   - **Answer:** Both can match a field against a specific value (`{ age: 22 }` and `{ age: { $eq: 22 } }`). Both are equivalent for this basic query.

5. **[Medium | Scenario / Comparison] What is the difference between `$in` and `$nin`?**
   - **Answer:** `$in` matches documents containing any of the specified values. `$nin` matches documents whose field value is not among the specified values, including documents where the field is missing.

6. **[Medium | Practical / Code] Can we combine multiple operators on the same field?**
   - **Answer:** Yes:
     ```javascript
     db.query_operator_students.find({ age: { $gte: 20, $lte: 24 } })
     ```

7. **[Medium | Conceptual] What edge case do `$ne` and `$nin` share regarding missing fields?**
   - **Answer:** Both `{ field: { $ne: value } }` and `{ field: { $nin: [...] } }` can also match documents where the specified field is missing.

8. **[Medium | Practical / Code] Write a query on `query_operator_students` to retrieve students whose marks are strictly greater than 80 and strictly less than 95.**
   - **Answer:**
     ```javascript
     db.query_operator_students.find({ marks: { $gt: 80, $lt: 95 } })
     ```

9. **[Easy | Practical / Code] Write queries using membership operators to (a) find students in IT, ECE, or Mechanical, and (b) exclude IT and Mechanical.**
   - **Answer:**
     ```javascript
     // (a)
     db.query_operator_students.find({ department: { $in: ["IT", "ECE", "Mechanical"] } })
     // (b)
     db.query_operator_students.find({ department: { $nin: ["IT", "Mechanical"] } })
     ```

10. **[Medium | Scenario / Comparison] Based on the Lesson 11 sample data (Arun 21/IT/85, Priya 23/CSE/92, Vijay 20/ECE/78, Divya 24/IT/88, Karthik 25/Mechanical/65, Ram 22/CSE/95), which students match `{ age: { $gte: 21, $lte: 24 } }` versus `{ age: { $gt: 22 } }`?**
    - **Answer:**
      - `{ age: { $gte: 21, $lte: 24 } }`: Arun (21), Ram (22), Priya (23), Divya (24).
      - `{ age: { $gt: 22 } }`: Priya (23), Divya (24), Karthik (25).

---

## Lesson 12: Logical Operators
Source: [`12_Logical Operators.md`](./2_CRUD%20Operations/12_Logical%20Operators.md)

1. **[Easy | Conceptual] What are logical operators in MongoDB?**
   - **Answer:** Logical operators are used to combine, organize, or negate query conditions.

2. **[Easy | Conceptual] What is `$and`?**
   - **Answer:** Returns documents where all specified conditions are satisfied.

3. **[Easy | Conceptual] What is `$or`?**
   - **Answer:** Returns documents where at least one specified condition is satisfied.

4. **[Easy | Conceptual] What is `$not`?**
   - **Answer:** Negates the result of a field-level query condition.

5. **[Easy | Conceptual] What is `$nor`?**
   - **Answer:** Returns documents that fail all the specified conditions.

6. **[Easy | Scenario / Comparison] What is the difference between `$or` and `$nor`?**
   - **Answer:** `$or` matches at least one condition; `$nor` matches none of the conditions (all conditions must be false).

7. **[Medium | Conceptual] Do we always need `$and`?**
   - **Answer:** No. MongoDB implicitly applies AND when multiple field conditions are specified in the same filter (e.g., `{ age: { $gt: 20 }, department: "IT" }`).

8. **[Medium | Conceptual] Can logical operators be combined with comparison operators?**
   - **Answer:** Yes. Logical operators can be combined with comparison operators and other logical operators to build complex queries.

9. **[Medium | Scenario / Comparison] What is the difference between `$not` and `$ne`?**
   - **Answer:** `$not` negates another operator or field-level condition (e.g., `{ marks: { $not: { $gt: 80 } } }`); `$ne` directly compares a field to a value for inequality (e.g., `{ marks: { $ne: 85 } }`).

10. **[Hard | Practical / Code] Write a query to find IT students with marks above 80 OR CSE students with marks above 90, and identify who matches from the sample data.**
    - **Answer:**
      ```javascript
      db.query_operator_students.find({
          $or: [
              { department: "IT", marks: { $gt: 80 } },
              { department: "CSE", marks: { $gt: 90 } }
          ]
      })
      ```
      Expected matches: Arun, Divya, Priya, and Ram.

11. **[Hard | Practical / Code] Write a query to find students aged between 20 and 23 (inclusive) who belong to either IT or CSE.**
    - **Answer:**
      ```javascript
      db.query_operator_students.find({
          age: { $gte: 20, $lte: 23 },
          $or: [{ department: "IT" }, { department: "CSE" }]
      })
      ```
      Expected matches: Arun, Priya, and Ram.

12. **[Medium | Practical / Code] Write queries to find (a) students whose marks are NOT greater than 80 using `$not`, and (b) students who are neither IT nor CSE AND have marks greater than 70.**
    - **Answer:**
      ```javascript
      // (a) Result: Vijay and Karthik
      db.query_operator_students.find({ marks: { $not: { $gt: 80 } } })

      // (b) Result: Vijay
      db.query_operator_students.find({
          marks: { $gt: 70 },
          $nor: [{ department: "IT" }, { department: "CSE" }]
      })
      ```

---

## Lesson 13: Update Documents
Source: [`13_Update Documents.md`](./2_CRUD%20Operations/13_Update%20Documents.md)

1. **[Easy | Scenario / Comparison] What is the difference between `updateOne()` and `updateMany()`?**
   - **Answer:** `updateOne()` modifies the first matching document; `updateMany()` modifies all matching documents.

2. **[Medium | Scenario / Comparison] What is the difference between `updateOne()` and `replaceOne()`?**
   - **Answer:** `updateOne()` modifies specific fields using update operators (preserving other fields); `replaceOne()` replaces the entire document, except its `_id`.

3. **[Easy | Conceptual] What is `$set`?**
   - **Answer:** `$set` modifies an existing field or creates a new field if it doesn't exist.

4. **[Easy | Conceptual] Does `updateOne()` update all matching documents?**
   - **Answer:** No. It updates only one matching document (the first match).

5. **[Easy | Conceptual] What happens if the filter doesn't match any document?**
   - **Answer:** MongoDB returns `matchedCount: 0` and `modifiedCount: 0` (with `acknowledged: true`), unless upsert is enabled.

6. **[Easy | Practical / Code] Can we update multiple fields using `updateOne()`?**
   - **Answer:** Yes:
     ```javascript
     db.query_operator_students.updateOne(
         { name: "Arun" },
         { $set: { age: 25, marks: 95 } }
     )
     ```

7. **[Medium | Conceptual] Does `replaceOne()` remove old fields?**
   - **Answer:** Yes. It replaces the document with the new replacement document (removing old fields not included in the replacement), while preserving the original `_id`.

8. **[Medium | Conceptual] What is upsert?**
   - **Answer:** Upsert updates a matching document if one exists, or inserts a new document if no match is found.

9. **[Medium | Conceptual] How can an update result show `matchedCount: 1` while `modifiedCount: 0`?**
   - **Answer:** If a document matches the filter but already contains the exact value being assigned, MongoDB matches it (`matchedCount: 1`) without modifying it (`modifiedCount: 0`).

10. **[Medium | Practical / Code] Write an upsert query for student `"Suresh"` (`age: 22`, `department: "IT"`, `marks: 80`), and list which update methods support `{ upsert: true }`.**
    - **Answer:**
      ```javascript
      db.query_operator_students.updateOne(
          { name: "Suresh" },
          { $set: { age: 22, department: "IT", marks: 80 } },
          { upsert: true }
      )
      ```
      Upsert is supported by `updateOne()`, `updateMany()`, and `replaceOne()`.

11. **[Hard | Conceptual] What happens to `_id` when using `replaceOne()`, and can you change an existing document's `_id`?**
    - **Answer:** `replaceOne()` preserves the existing document's `_id` while replacing all other fields with the replacement document. You cannot change an existing document's `_id`.

12. **[Easy | Practical / Code] Write a query to add `grade: "A"` to all students who scored 90 or above.**
    - **Answer:**
      ```javascript
      db.query_operator_students.updateMany(
          { marks: { $gte: 90 } },
          { $set: { grade: "A" } }
      )
      ```

---

## Lesson 14: Update Operators
Source: [`14_Update Operators.md`](./2_CRUD%20Operations/14_Update%20Operators.md)

1. **[Easy | Scenario / Comparison] What is the difference between `$set` and `$inc`?**
   - **Answer:** `$set` assigns a specific value; `$inc` increases or decreases a numeric value by a specified amount.

2. **[Easy | Conceptual] What is `$mul`?**
   - **Answer:** `$mul` multiplies a numeric field by a specified value.

3. **[Easy | Scenario / Comparison] What is the difference between `$min` and `$max`?**
   - **Answer:** `$min` updates only when the new value is smaller than the current value; `$max` updates only when the new value is larger than the current value.

4. **[Easy | Conceptual] What is `$unset`?**
   - **Answer:** `$unset` removes a field completely from a document.

5. **[Easy | Conceptual] What is `$rename`?**
   - **Answer:** `$rename` changes the name of an existing field.

6. **[Medium | Scenario / Comparison] What is the difference between `$push` and `$addToSet`?**
   - **Answer:** `$push` adds the value every time and allows duplicate elements; `$addToSet` adds only if the same value is not already present in the array.

7. **[Easy | Conceptual] What is `$pull`?**
   - **Answer:** `$pull` removes all array elements that match a specified value or condition.

8. **[Easy | Conceptual] What is `$pop`?**
   - **Answer:** `$pop` removes the first or last array element (`-1` removes the first element; `1` removes the last element).

9. **[Medium | Conceptual] Can `$inc` create a field if it doesn't exist?**
   - **Answer:** Yes. It creates the field with the specified increment value.

10. **[Medium | Practical / Code] Can `$push` add multiple elements at once?**
    - **Answer:** Yes. `$push` supports `$each` for adding multiple elements in a single operation.

11. **[Hard | Conceptual] How do `$inc`, `$mul`, `$min`, and `$max` behave when the target field does not exist or has a non-numeric value / repeated execution?**
    - **Answer:**
      - If the field does not exist: `$inc` creates it with the increment value; `$mul` creates it with a value of `0`; `$min` and `$max` create the field.
      - For `$inc`: if the field contains a non-numeric value, the operation fails; `$inc` is atomic at the single-document level.
      - For `$mul`: repeatedly executing `$mul` multiplies the value again.

12. **[Hard | Conceptual] What important limitation applies when using `$addToSet` on arrays of embedded documents?**
    - **Answer:** For embedded documents, `$addToSet` compares the entire document, including field order. It does not enforce uniqueness based on one particular field inside the document.

13. **[Medium | Scenario / Comparison] Compare `$pull` and `$pop`, and show how `$pull` removes all scores below 60.**
    - **Answer:** `$pull` uses values or conditions (like `$in` or `$lt`) and can remove multiple matching elements anywhere in the array; `$pop` uses `1` or `-1` and removes only one element from either end.
      ```javascript
      db.students.updateOne({ name: "Student" }, { $pull: { scores: { $lt: 60 } } })
      ```

14. **[Medium | Practical / Code] Write update queries to: (a) decrease Arun's marks by 5, (b) remove `city` and `status` from Arun, and (c) rename `department` to `dept` and `marks` to `score` across all documents.**
    - **Answer:**
      ```javascript
      // (a)
      db.update_operator_students.updateOne({ name: "Arun" }, { $inc: { marks: -5 } })
      // (b)
      db.update_operator_students.updateOne({ name: "Arun" }, { $unset: { city: "", status: "" } })
      // (c)
      db.update_operator_students.updateMany({}, { $rename: { department: "dept", marks: "score" } })
      ```

15. **[Medium | Practical / Code] How do you add multiple unique elements (`"Python"`, `"Express"`, `"MongoDB"`) to Arun's `skills` array in a single operation?**
    - **Answer:**
      ```javascript
      db.update_operator_students.updateOne(
          { name: "Arun" },
          { $addToSet: { skills: { $each: ["Python", "Express", "MongoDB"] } } }
      )
      ```

---

## Lesson 15: Delete Documents
Source: [`15_Delete Documents.md`](./2_CRUD%20Operations/15_Delete%20Documents.md)

1. **[Easy | Scenario / Comparison] What is the difference between `deleteOne()` and `deleteMany()`?**
   - **Answer:** `deleteOne()` deletes only the first document that matches the filter (or one document if `{}` is passed). `deleteMany()` deletes all documents that match the filter (or all documents if `{}` is passed).

2. **[Medium | Conceptual] What happens when we execute `deleteMany({})`?**
   - **Answer:** An empty filter `{}` matches every document in the collection, so `deleteMany({})` deletes all documents while keeping the collection and its existing indexes.

3. **[Easy | Conceptual] Does `deleteMany()` remove the collection?**
   - **Answer:** No. Even `deleteMany({})` removes only the documents and keeps the collection and its indexes intact.

4. **[Easy | Conceptual] What does `deletedCount` represent?**
   - **Answer:** `deletedCount` indicates the number of documents deleted by the delete operation.

5. **[Medium | Scenario / Comparison] What is the difference between `deleteMany({})` and `drop()`?**
   - **Answer:** `deleteMany({})` deletes all documents from the collection while keeping the collection and its indexes. `drop()` removes the entire collection along with its documents and indexes, so the collection no longer exists.

6. **[Easy | Practical / Code] Can we use `$gt`, `$lt`, and `$in` inside a delete filter?**
   - **Answer:** Yes. Both `deleteOne()` and `deleteMany()` support query operators inside their filters, e.g. `{ age: { $gt: 23 } }`, `{ marks: { $lt: 70 } }`, `{ department: { $in: ["IT", "CSE"] } }`.

7. **[Easy | Conceptual] What happens if the filter does not match any document?**
   - **Answer:** No documents are deleted, and the returned result contains `acknowledged` and `deletedCount: 0`.

8. **[Medium | Conceptual] If multiple students belong to `"IT"`, which document does `db.delete_students.deleteOne({ department: "IT" })` delete?**
   - **Answer:** Only one matching document is deleted. MongoDB does not guarantee which matching document is selected unless the selection is controlled separately.

9. **[Medium | Practical / Code] Write a `deleteMany()` query using logical and comparison operators to delete students aged at least 20 whose status is `"Inactive"`.**
   - **Answer:**
     ```javascript
     db.delete_students.deleteMany({
         $and: [{ age: { $gte: 20 } }, { status: "Inactive" }]
     })
     ```

10. **[Easy | Scenario / Comparison] Compare `deleteMany({})`, `drop()`, and `dropDatabase()`.**
    - **Answer:** `deleteMany({})` deletes all documents (collection and indexes remain); `drop()` deletes the entire collection (documents and indexes); `dropDatabase()` deletes the current database and all of its collections.

11. **[Easy | Conceptual] What are the five common mistakes when deleting documents in MongoDB?**
    - **Answer:**
      1. Using `{}` accidentally (deletes all matching documents).
      2. Using `deleteOne()` expecting all matches to be deleted (it deletes only one).
      3. Using `drop()` instead of `deleteMany()` (removes the entire collection).
      4. Incorrect field name (filter may not match any document).
      5. Incorrect value case (string matching is case-sensitive by default).

---

## Lesson 16: Sorting and Limiting Documents
Source: [`16_Sorting and Limiting Documents.md`](./2_CRUD%20Operations/16_Sorting%20and%20Limiting%20Documents.md)

1. **[Easy | Conceptual] What is the purpose of `sort()` in MongoDB?**
   - **Answer:** `sort()` arranges documents returned by a query in ascending or descending order based on one or more fields.

2. **[Easy | Conceptual] What does `1` represent in sorting?**
   - **Answer:** `1` represents ascending order.

3. **[Easy | Conceptual] What does `-1` represent?**
   - **Answer:** `-1` represents descending order.

4. **[Medium | Practical / Code] How can we sort documents using multiple fields?**
   - **Answer:** Pass multiple field-order pairs in the `sort()` object, e.g.:
     ```javascript
     db.sort_students.find().sort({ department: 1, age: -1 })
     ```
     MongoDB sorts by the first field first, and uses subsequent fields when documents have equal values in the preceding sorting field.

5. **[Easy | Conceptual] What is the purpose of `limit()`?**
   - **Answer:** `limit(n)` restricts the query to return at most `n` documents.

6. **[Easy | Practical / Code] How do you retrieve the top 5 highest-paid employees?**
   - **Answer:**
     ```javascript
     db.employees.find().sort({ salary: -1 }).limit(5)
     ```

7. **[Medium | Conceptual] What happens if multiple documents have the same sorting value?**
   - **Answer:** Their relative order is not guaranteed. To get consistent/deterministic ordering, add another field as a tie-breaker (e.g., `.sort({ marks: -1, name: 1 })`).

8. **[Easy | Scenario / Comparison] What is the SQL equivalent of MongoDB's `sort()` and `limit()`?**
   - **Answer:** `sort({ age: 1 })` <-> `ORDER BY age ASC`; `sort({ age: -1 })` <-> `ORDER BY age DESC`; `limit(5)` <-> `LIMIT 5`.

9. **[Medium | Practical / Code] Write a query to retrieve the top 2 students in the `"IT"` department based on marks, and describe the execution steps.**
   - **Answer:**
     ```javascript
     db.sort_students.find({ department: "IT" }).sort({ marks: -1 }).limit(2)
     ```
     Execution: (1) Filter students belonging to IT, (2) Sort them by marks in descending order, (3) Return at most two documents.

10. **[Easy | Conceptual] When sorting by `{ department: 1, marks: -1 }`, how does MongoDB order the documents?**
    - **Answer:** It sorts departments alphabetically in ascending order, and within the same department (where `department` values are equal), sorts students by `marks` from highest to lowest.

11. **[Easy | Practical / Code] Write MongoDB queries for the 10 most expensive products and the latest 10 leads.**
    - **Answer:**
      ```javascript
      db.products.find().sort({ price: -1 }).limit(10)
      db.leads.find().sort({ createdAt: -1 }).limit(10)
      ```

12. **[Easy | Scenario / Comparison] Convert `SELECT * FROM students ORDER BY marks DESC LIMIT 3;` to a `sort_students` query and identify the expected result from the sample data.**
    - **Answer:**
      ```javascript
      db.sort_students.find().sort({ marks: -1 }).limit(3)
      ```
      Expected result: Ram (95), Priya (92), Divya (88).

---

## Lesson 17: Projection
Source: [`17_Projection.md`](./2_CRUD%20Operations/17_Projection.md)

1. **[Easy | Conceptual] What is projection in MongoDB?**
   - **Answer:** Projection means selecting which fields should be included or excluded from the returned documents via the second argument of `find()` and `findOne()`.

2. **[Medium | Conceptual] Why does MongoDB return `_id` by default?**
   - **Answer:** MongoDB includes `_id` automatically by default in both inclusion and exclusion projections unless you explicitly exclude it with `_id: 0`.

3. **[Easy | Scenario / Comparison] What is the difference between inclusion and exclusion projection?**
   - **Answer:** **Inclusion (`1`)** returns only the selected fields (plus `_id` unless `_id: 0`); all other fields are excluded. **Exclusion (`0`)** hides the selected fields and includes all other fields (including `_id` unless excluded).

4. **[Medium | Conceptual] Can we mix `1` and `0` in the same projection?**
   - **Answer:** No. You cannot mix inclusion (`1`) and exclusion (`0`) in the same projection, **except** for `_id` (e.g., `{ name: 1, department: 1, _id: 0 }` is valid, while `{ name: 1, email: 0 }` produces a projection error).

5. **[Easy | Practical / Code] Can we use projection with `findOne()`?**
   - **Answer:** Yes:
     ```javascript
     db.projection_students.findOne({ name: "Priya" }, { name: 1, email: 1, _id: 0 })
     ```

6. **[Medium | Practical / Code] How do we retrieve nested fields using projection?**
   - **Answer:** Using dot notation in the projection object:
     ```javascript
     db.employees.find({}, { name: 1, "address.city": 1, _id: 0 })
     ```
     Returns `{ name: "Arun", address: { city: "Chennai" } }`.

7. **[Medium | Scenario / Comparison] How does projection help improve API responses?**
   - **Answer:** Projection returns only the required fields, reduces unnecessary data transfer, helps avoid exposing sensitive fields (such as salary or personal info) in API responses, and makes query results easier to work with.

8. **[Medium | Practical / Code] What happens if you execute `db.projection_students.find({}, { name: 1, email: 0 })`, and how do you fix it?**
   - **Answer:** It produces a projection error because inclusion and exclusion cannot be mixed (except for `_id`). Fix it by using pure inclusion (e.g., `{ name: 1, _id: 0 }`) or pure exclusion (e.g., `{ email: 0 }`).

9. **[Medium | Practical / Code] Write a query to retrieve only `name` and `marks` (without `_id`) for IT students in `projection_students`, and state the expected output.**
   - **Answer:**
     ```javascript
     db.projection_students.find({ department: "IT" }, { name: 1, marks: 1, _id: 0 })
     ```
     Expected output: `{ name: "Arun", marks: 85 }` and `{ name: "Divya", marks: 88 }`.

10. **[Medium | Practical / Code] How do you exclude only the nested field `address.country` using projection?**
    - **Answer:**
      ```javascript
      db.employees.find({}, { "address.country": 0 })
      ```

11. **[Hard | Scenario / Comparison] What security limitation applies to projection, and how does `{ email: 0 }` compare to SQL?**
    - **Answer:** While projection helps avoid exposing sensitive fields in API responses, it is **not** a replacement for proper authorization and access control. Compared to SQL, MongoDB's `{ email: 0 }` hides one field concisely, whereas SQL requires explicitly listing all other columns in `SELECT`.


---

# Phase 3: Intermediate MongoDB (Lessons 18–26)

## Lesson 18: Embedded Documents
Source: [`18_Embedded Documents.md`](./3_Intermediate%20MongoDB/18_Embedded%20Documents.md)

1. **[Easy | Conceptual] What is an embedded document in MongoDB?**
   - **Answer:** An embedded document is a document nested inside another document. MongoDB allows storing and grouping related information together using nested objects (e.g., an `address` object inside an employee document) instead of storing everything as flat fields.

2. **[Easy | Practical / Code] How do you access nested fields?**
   - **Answer:** Nested fields inside embedded documents are accessed using dot notation (`.`), with quotes around the dotted field name in JavaScript object query syntax—for example, `db.embedded_employees.find({ "address.city": "Chennai" })`.

3. **[Easy | Conceptual] What is dot notation?**
   - **Answer:** Dot notation (`address.city`) is the syntax MongoDB uses to access fields inside embedded documents. It is used for filtering, projection, updating, and deleting nested fields, and must be wrapped in quotes in JavaScript object query syntax.

4. **[Medium | Scenario / Comparison] What is the difference between dot notation and exact embedded document matching?**
   - **Answer:**
     - **Dot notation:** Checks a specific nested field; other nested fields can exist in the embedded document; field order does not matter for the individual field query.
     - **Exact embedded matching:** Checks the entire embedded document; the embedded document must match exactly; field order matters in embedded document equality.
     - Dot notation is recommended when querying individual nested fields.

5. **[Easy | Practical / Code] How do you update a nested field?**
   - **Answer:** Use dot notation with an update operator such as `$set`:
     ```javascript
     db.embedded_employees.updateOne(
         { name: "Arun" },
         { $set: { "address.city": "Bangalore" } }
     )
     ```
     Only the specified nested field (`city`) changes while other `address` fields remain unchanged.

6. **[Medium | Conceptual] What happens when you update an entire embedded document using `$set`?**
   - **Answer:** Setting the parent embedded field directly (e.g., `$set: { address: { city: "Mumbai" } }`) replaces the entire existing `address` value with the new embedded document, removing previous nested fields such as `street`, `state`, and `pincode`.

7. **[Easy | Practical / Code] How do you delete a nested field?**
   - **Answer:** Use `$unset` with dot notation, which removes only that nested field while preserving the remaining embedded fields:
     ```javascript
     db.embedded_employees.updateOne(
         { name: "Arun" },
         { $unset: { "address.pincode": "" } }
     )
     ```

8. **[Easy | Conceptual] What are the advantages of embedded documents?**
   - **Answer:** Embedded documents group related fields together instead of creating a hard-to-manage flat structure, provide better organization for related data, and are useful when related data is commonly accessed together.

9. **[Medium | Practical / Code] How do you project only a specific nested field from an embedded document while excluding `_id`?**
   - **Answer:** Use dot notation in the projection object with `1` for included fields and `_id: 0`:
     ```javascript
     db.embedded_employees.find({}, { name: 1, "address.city": 1, _id: 0 })
     ```
     Outputs `{ name: "Arun", address: { city: "Chennai" } }`.

10. **[Medium | Conceptual] How does MongoDB evaluate multiple dot-notation conditions on embedded fields in a single query?**
    - **Answer:** MongoDB applies an implicit `AND` between multiple conditions in a query object—for example, `{ "address.city": "Chennai", "address.pincode": 600040 }` matches documents where both conditions hold. Comparison operators like `$gt` can also be used on nested fields (e.g., `{ "address.pincode": { $gt: 600000 } }`).

11. **[Easy | Scenario / Comparison] When comparing flat structure vs. embedded structure, what trade-off exists for field access?**
    - **Answer:** In a flat structure, all fields sit at the same level and require no nested access, though managing many related fields becomes difficult. In an embedded structure, related fields are grouped together for better organization, but accessing them requires dot notation.

12. **[Medium | Practical / Code] In an e-commerce order document containing `shippingAddress` and `payment` embedded documents, how would you query completed UPI orders shipped to Chennai?**
    - **Answer:**
      ```javascript
      db.orders.find({
          "shippingAddress.city": "Chennai",
          "payment.method": "UPI",
          "payment.status": "Completed"
      })
      ```

---

## Lesson 19: Arrays
Source: [`19_Arrays.md`](./3_Intermediate%20MongoDB/19_Arrays.md)

1. **[Easy | Conceptual] What is an array in MongoDB?**
   - **Answer:** An array is a collection of multiple values stored inside a single field (e.g., `skills: ["JavaScript", "Node.js", "MongoDB", "React"]`), avoiding separate fields like `skill1`, `skill2`, and `skill3`.

2. **[Easy | Conceptual] Can MongoDB arrays contain different data types?**
   - **Answer:** Yes. MongoDB supports arrays containing strings, numbers, booleans, objects, embedded documents, and mixed data types.

3. **[Easy | Conceptual] Does MongoDB support arrays of embedded documents?**
   - **Answer:** Yes. MongoDB allows objects/embedded documents inside arrays, where each array element is an embedded document containing its own fields (such as a `projects` array or an `items` array in an order).

4. **[Easy | Conceptual] How does zero-based indexing work in MongoDB arrays?**
   - **Answer:** Just like JavaScript arrays, MongoDB array indexes start at `0` (not `1`). You can query or project a specific element by index using dot notation, such as `"skills.0": "JavaScript"` for the first element or `"skills.1": "Django"` for the second.

5. **[Easy | Practical / Code] How do you find documents containing a particular array value?**
   - **Answer:** Specify the value directly on the array field without specifying an index, e.g., `db.array_students.find({ skills: "Node.js" })`. MongoDB checks whether the array contains that value.

6. **[Medium | Scenario / Comparison] What is the difference between matching an array element and matching an exact array?**
   - **Answer:**
     - **Matching an array element** (e.g., `{ skills: "Node.js" }`) matches any document whose array contains that element at any position.
     - **Matching an exact array** (e.g., `{ skills: ["JavaScript", "Node.js", "MongoDB"] }`) requires the array to contain the exact same elements in the exact same order.

7. **[Medium | Practical / Code] How do you query embedded documents inside an array?**
   - **Answer:** Use dot notation to reference fields inside the embedded documents within the array:
     ```javascript
     db.employees.find({ "projects.technology": "Angular" })
     ```

8. **[Easy | Practical / Code] Can we use projection with arrays?**
   - **Answer:** Yes. You can retrieve the entire array field (`{ name: 1, skills: 1, _id: 0 }`) or retrieve a specific array element by its index using dot notation (`{ name: 1, "skills.0": 1, _id: 0 }`).

9. **[Medium | Conceptual] How do comparison operators behave when applied to a numeric array field like `marks`?**
   - **Answer:** A query like `db.array_students.find({ marks: { $gt: 90 } })` matches documents whose `marks` array contains at least one element greater than `90`.

10. **[Medium | Scenario / Comparison] Why did querying `skills: ["Node.js", "JavaScript", "MongoDB"]` fail to match Arun when Arun's `skills` array is `["JavaScript", "Node.js", "MongoDB"]`?**
    - **Answer:** Because exact array matching checks both the elements and their order. Although both arrays contain the same three skills, the order differs.

11. **[Medium | Scenario / Comparison] How does MongoDB's array storage and querying compare to PostgreSQL?**
    - **Answer:** MongoDB uses an array field (e.g., `skills: ["Node.js", "MongoDB"]`) or array of objects, queried directly with `{ skills: "Node.js" }`. PostgreSQL uses an array column (`skills TEXT[]`) or `JSON`/`JSONB` (or a related table for arrays of objects), queried with SQL such as `WHERE 'Node.js' = ANY(skills)`.

12. **[Easy | Practical / Code] Write a query to retrieve only student names and their first skill (excluding `_id`) from `array_students`.**
    - **Answer:**
      ```javascript
      db.array_students.find({}, { name: 1, "skills.0": 1, _id: 0 })
      ```

---

## Lesson 20: Array Query Operators
Source: [`20_Array Query Operators.md`](./3_Intermediate%20MongoDB/20_Array%20Query%20Operators.md)

1. **[Easy | Conceptual] What is the purpose of `$all`?**
   - **Answer:** `$all` selects documents whose array contains all of the specified values. Order does not matter, and the array may contain additional elements.

2. **[Easy | Scenario / Comparison] What is the difference between `$all` and `$in`?**
   - **Answer:** `$in` matches documents where the array contains **at least one** specified value from the list, whereas `$all` requires **every** specified value to be present in the array.

3. **[Medium | Conceptual] Can `$size` support `$gt` and `$lt` directly?**
   - **Answer:** No. `$size` only checks the exact number of elements in an array (e.g., `{ skills: { $size: 2 } }`) and does not directly support range conditions such as `{ skills: { $size: { $gt: 2 } } }`. Other approaches such as aggregation are needed for length ranges.

4. **[Easy | Conceptual] What is `$elemMatch`?**
   - **Answer:** `$elemMatch` selects documents where at least one single array element satisfies all of the specified conditions.

5. **[Hard | Scenario / Comparison] Why is `$elemMatch` useful for arrays of embedded documents?**
   - **Answer:** Without `$elemMatch`, querying multiple dot-notation conditions (e.g., `"results.subject": "Maths"` and `"results.marks": { $gt: 80 }`) can match a document where one element satisfies the subject and a *different* element satisfies the marks condition. With `$elemMatch`, MongoDB guarantees that a single embedded array element satisfies every specified condition simultaneously.

6. **[Easy | Conceptual] What is the difference between `$exists: true` and `$exists: false`?**
   - **Answer:** `$exists: true` matches documents that contain the specified field (even if its value is `null` or an empty array), whereas `$exists: false` matches documents that do not contain that field at all.

7. **[Easy | Conceptual] Can MongoDB arrays contain embedded documents?**
   - **Answer:** Yes, MongoDB arrays can contain embedded documents (for example, `results: [{ subject: "Maths", marks: 85 }, { subject: "Science", marks: 65 }]` or `items` in an order).

8. **[Medium | Practical / Code] How would you find an order containing a product (`"Laptop"`) with quantity greater than 2?**
   - **Answer:** Using `$elemMatch` on the `items` array:
     ```javascript
     db.orders.find({
         items: {
             $elemMatch: { product: "Laptop", quantity: { $gt: 2 } }
         }
     })
     ```

9. **[Medium | Conceptual] Does `{ skills: { $exists: true } }` verify that the `skills` array is non-empty?**
   - **Answer:** No. `$exists: true` only checks whether the field exists in the document, even if its value is `null` or empty; it does not check whether the array is non-empty.

10. **[Easy | Practical / Code] Write a query to find students in `array_operator_students` who have both `"JavaScript"` and `"MongoDB"` in `skills`, regardless of order or extra skills.**
    - **Answer:**
      ```javascript
      db.array_operator_students.find({ skills: { $all: ["JavaScript", "MongoDB"] } })
      ```

11. **[Hard | Scenario / Comparison] What are the PostgreSQL equivalents for MongoDB's `$all`, `$size`, `$in`, `$elemMatch`, and `$exists`?**
    - **Answer:**
      - `$all` -> Array containment `@>` (e.g., `skills @> ARRAY['JavaScript', 'MongoDB']`)
      - `$size` -> `cardinality()` (e.g., `cardinality(skills) = 2`)
      - `$in` -> `= ANY(array)` or `IN`
      - `$elemMatch` -> Often `EXISTS` with JSONB array expansion
      - `$exists` -> JSONB key existence using `?`

12. **[Easy | Scenario / Comparison] In `array_operator_students`, why do `Suresh` and `Meena` match `{ skills: { $exists: false } }`?**
    - **Answer:** Because their documents contain a `results` array field instead of a `skills` field.

---

## Lesson 21: ObjectId
Source: [`21_ObjectId.md`](./3_Intermediate%20MongoDB/21_ObjectId.md)

1. **[Easy | Conceptual] What is `ObjectId` in MongoDB?**
   - **Answer:** `ObjectId` is a BSON data type that MongoDB commonly uses as the default unique identifier for documents in the mandatory `_id` field (automatically generated when `_id` is omitted).

2. **[Easy | Conceptual] How many bytes does an `ObjectId` contain?**
   - **Answer:** An `ObjectId` is a **12-byte** value (`4 + 5 + 3 = 12` bytes).

3. **[Easy | Conceptual] Why is `ObjectId` 24 characters long when displayed?**
   - **Answer:** Because an `ObjectId` is 12 bytes and each byte is represented by two hexadecimal characters (`12 bytes = 24 hexadecimal characters`).

4. **[Medium | Conceptual] What are the components of `ObjectId`?**
   - **Answer:**
     - **Timestamp (4 bytes):** Creation time in seconds since the Unix epoch (stored in big-endian format).
     - **Random value (5 bytes):** Random process-specific value.
     - **Counter (3 bytes):** Incrementing counter within the process.

5. **[Medium | Conceptual] Is `ObjectId` guaranteed to be globally unique?**
   - **Answer:** No. `ObjectId` is designed to be *highly likely* to be unique, but it is not guaranteed to be globally unique.

6. **[Easy | Practical / Code] Can we manually generate `ObjectId`?**
   - **Answer:** Yes. In `mongosh`, call `ObjectId()` or pass a valid 24-character hex string like `ObjectId("691edb1234567890abcdef12")`, and pass it as `_id` during insertion. In Node.js, use `new ObjectId()`.

7. **[Easy | Conceptual] Can we use a string instead of `ObjectId` as `_id`?**
   - **Answer:** Yes. MongoDB allows other `_id` types such as strings (e.g., `_id: "STU001"`) and numbers, provided the value is unique within the collection.

8. **[Medium | Scenario / Comparison] What is the difference between `ObjectId` and `String`?**
   - **Answer:** `ObjectId` is a 12-byte BSON type displayed as 24 hex characters, auto-generated when `_id` is omitted, and contains a timestamp component. `String` is variable-length, not auto-generated, and has no inherent timestamp. Because MongoDB compares values using their BSON types, querying `_id: "691edb1234567890abcdef12"` (string) will not match a document whose `_id` is `ObjectId("691edb1234567890abcdef12")`.

9. **[Easy | Practical / Code] How do you extract a timestamp from `ObjectId`?**
   - **Answer:** Call `.getTimestamp()` on the `ObjectId`, e.g., `ObjectId("691edb1234567890abcdef12").getTimestamp()`. Note that this represents the `ObjectId` generation time, not necessarily the exact time the document was inserted into the database.

10. **[Medium | Scenario / Comparison] Why do we convert API route parameters into `ObjectId` before querying?**
    - **Answer:** API route parameters (e.g., `GET /students/691edb1234567890abcdef12`) arrive as strings, whereas MongoDB stores `_id` as a BSON `ObjectId` and compares values by BSON type. You must validate the string with `ObjectId.isValid(studentId)` and convert it using `new ObjectId(studentId)` before querying.

11. **[Medium | Conceptual] Why should you use `.equals()` instead of `===` when comparing two `ObjectId` instances in JavaScript?**
    - **Answer:** JavaScript's `===` compares object references rather than their underlying `ObjectId` values, so separately created `ObjectId` objects will not compare equal with `===`. Use `id1.equals(id2)` to compare their underlying values.

12. **[Easy | Conceptual] What rules does MongoDB automatically enforce on the `_id` field of every collection?**
    - **Answer:** Every document in a collection must have an `_id` field, `_id` must be unique within a collection, and MongoDB automatically creates an index on `_id`.

13. **[Medium | Practical / Code] Write a Node.js snippet using the `mongodb` driver to validate an incoming `req.params.id` and query the `students` collection.**
    - **Answer:**
      ```javascript
      const { ObjectId } = require("mongodb")

      const studentId = req.params.id

      if (!ObjectId.isValid(studentId)) {
          return res.status(400).json({ message: "Invalid student ID" })
      }

      const student = await db.collection("students").findOne({
          _id: new ObjectId(studentId)
      })
      ```

14. **[Hard | Conceptual] Why does `ObjectId.getTimestamp()` not necessarily equal the exact insertion timestamp of a document?**
    - **Answer:** The 4-byte timestamp inside an `ObjectId` records when the `ObjectId` itself was generated (which could happen manually in the client/application before the insert command executes), rather than the exact time MongoDB wrote the document to the database.

---

## Lesson 22: MongoDB Schema Design
Source: [`22_MongoDB Schema Design.md`](./3_Intermediate%20MongoDB/22_MongoDB%20Schema%20Design.md)

1. **[Easy | Conceptual] What is schema design in MongoDB?**
   - **Answer:** Schema design is the process of structuring collections and documents based on application requirements and query patterns.

2. **[Easy | Conceptual] What is embedding?**
   - **Answer:** Embedding means storing related data inside the same document as nested objects or arrays.

3. **[Easy | Conceptual] What is referencing?**
   - **Answer:** Referencing means storing another document's `_id` to establish a relationship between documents.

4. **[Medium | Scenario / Comparison] When should we use embedding?**
   - **Answer:** When related data is small, frequently accessed together, and does not grow indefinitely.

5. **[Medium | Scenario / Comparison] When should we use referencing?**
   - **Answer:** When related data is large, shared, independently managed, or frequently updated separately.

6. **[Medium | Conceptual] What is an unbounded array?**
   - **Answer:** An array that continues growing without a predictable limit, potentially making the document too large.

7. **[Easy | Conceptual] What is the maximum MongoDB document size?**
   - **Answer:** 16 MiB.

8. **[Medium | Conceptual] What is denormalization?**
   - **Answer:** Intentionally duplicating selected data to improve read performance.

9. **[Medium | Scenario / Comparison] Is data duplication always bad in MongoDB?**
   - **Answer:** No. Controlled duplication can improve read performance, but updates must be handled carefully to maintain consistency.

10. **[Medium | Conceptual] What factors should be considered before designing a schema?**
    - **Answer:** Application requirements, query patterns, data relationships, document growth, read/write frequency, and performance.

11. **[Hard | Scenario / Comparison] How should an unbounded array of comments on a blog post be redesigned in MongoDB, and why?**
    - **Answer:** Instead of embedding a growing `comments` array inside the post document (which risks hitting the 16 MiB BSON document limit if thousands or millions of comments are added), store comments in a separate `comments` collection and reference the parent post using `postId` (e.g., `{ postId: 1, comment: "Very useful article" }`).

12. **[Medium | Scenario / Comparison] In an Employee Management System with `employees`, `departments`, and `projects`, how does the lesson recommend structuring `address`, `skills`, `department`, and `projects`?**
    - **Answer:**
      - **Employee `address`:** Embed (small data accessed with the employee).
      - **Employee `skills`:** Embed (usually a manageable array).
      - **`department`:** Reference via `departmentId` (multiple employees share departments).
      - **`projects`:** Reference via `employeeIds` (projects can involve multiple employees).

13. **[Medium | Scenario / Comparison] Compare normalization vs. denormalization in MongoDB schema design.**
    - **Answer:** Normalization stores related information separately (e.g., `departmentId` in employees pointing to `departments`) to reduce duplicate data, make updates easier, and maintain a single source of truth. Denormalization intentionally duplicates selected data (e.g., storing `customerName` inside an `orders` document alongside `customerId`) to reduce additional queries, keep frequently accessed data together, and improve read performance.

14. **[Easy | Conceptual] What are the key disadvantages of embedding documents?**
    - **Answer:** Documents can become large, data duplication may occur, frequently changing embedded data can be difficult to maintain, and unbounded arrays can cause document growth problems.

---

## Lesson 23: Relationships
Source: [`23_Relationships.md`](./3_Intermediate%20MongoDB/23_Relationships.md)

1. **[Easy | Conceptual] What is a relationship in MongoDB?**
   - **Answer:** A relationship represents how documents in different collections are associated.

2. **[Easy | Conceptual] What are the three main relationship types?**
   - **Answer:** One-to-One, One-to-Many, and Many-to-Many.

3. **[Easy | Conceptual] How can we implement a One-to-One relationship?**
   - **Answer:** Using embedding or referencing.

4. **[Medium | Conceptual] How can we implement a One-to-Many relationship?**
   - **Answer:** By embedding a small number of child documents or storing the parent ID in each child document.

5. **[Medium | Conceptual] How do we implement a Many-to-Many relationship?**
   - **Answer:** Using references, often through a separate relationship collection.

6. **[Easy | Conceptual] What is `$lookup`?**
   - **Answer:** `$lookup` is an aggregation stage that retrieves matching documents from another collection.

7. **[Easy | Scenario / Comparison] Is `$lookup` similar to SQL JOIN?**
   - **Answer:** Yes. It performs a similar role to a SQL LEFT OUTER JOIN.

8. **[Medium | Scenario / Comparison] Why use a separate relationship collection?**
   - **Answer:** To manage many-to-many relationships independently and store additional relationship information (such as `enrolledAt`, `status`, or `grade`).

9. **[Medium | Conceptual] What is `$unwind`?**
   - **Answer:** `$unwind` deconstructs an array field and produces separate output documents for its elements.

10. **[Medium | Conceptual] Can MongoDB relationships be created without foreign key constraints?**
    - **Answer:** Yes. MongoDB commonly uses document IDs as references, but it does not automatically enforce relational foreign key constraints like PostgreSQL.

11. **[Medium | Practical / Code] Explain the four required parameters of the `$lookup` stage.**
    - **Answer:**
      - `from`: Collection from which related data is retrieved.
      - `localField`: Field in the current collection.
      - `foreignField`: Matching field in the other collection.
      - `as`: Name of the output array containing matching documents.

12. **[Medium | Practical / Code] What type does `$lookup` produce in the output field even if only one document matches, and how do you turn it into a single embedded object?**
    - **Answer:** `$lookup` always returns matching documents inside an array (e.g., `department: [{ _id: 101, name: "IT" }]`), even when only one document matches. Adding `{ $unwind: "$department" }` after `$lookup` converts the array into a single embedded object for each matching employee.

13. **[Hard | Scenario / Comparison] When modeling a Many-to-Many relationship between `students` and `courses`, when would you choose an array of references (`courseIds`) vs. a separate `enrollments` collection?**
    - **Answer:** Store `courseIds` in an array when the number of related courses is small and predictable, the relationship is simple, and the array will not grow indefinitely. Use a separate `enrollments` collection when the relationship needs independent management or when you must store relationship metadata like `enrolledAt`, `status`, or `grade`.

14. **[Medium | Practical / Code] Write an aggregation pipeline on `employees` to join `departments` (matching `departmentId` to `_id`) and unwind the resulting `department` array.**
    - **Answer:**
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
          { $unwind: "$department" }
      ])
      ```

---

## Lesson 24: Referencing
Source: [`24_Referencing.md`](./3_Intermediate%20MongoDB/24_Referencing.md)

1. **[Easy | Conceptual] What is referencing in MongoDB?**
   - **Answer:** Referencing is storing the `_id` of another document to establish a relationship between documents in different collections.

2. **[Easy | Conceptual] Does MongoDB support foreign keys?**
   - **Answer:** MongoDB does not provide automatic foreign key constraints like relational databases.

3. **[Easy | Conceptual] What is manual referencing?**
   - **Answer:** Storing a document's ID and retrieving the referenced document using a separate query.

4. **[Easy | Conceptual] What is `$lookup`?**
   - **Answer:** An aggregation stage used to retrieve matching documents from another collection.

5. **[Medium | Scenario / Comparison] What is the difference between manual referencing and `$lookup`?**
   - **Answer:** Manual referencing uses separate queries (application retrieves related data with extra logic, useful for simple retrieval), whereas `$lookup` combines related documents through an aggregation pipeline (MongoDB retrieves and combines matching data in the result).

6. **[Easy | Conceptual] Can we reference multiple documents?**
   - **Answer:** Yes. We can store multiple document IDs in an array (e.g., `courseIds: [101, 102, 103]`).

7. **[Easy | Conceptual] Why is referencing useful?**
   - **Answer:** It reduces duplication and allows related documents to be managed independently.

8. **[Medium | Scenario / Comparison] How do we maintain referential integrity in MongoDB?**
   - **Answer:** By validating references in application logic (e.g., checking that a department exists before inserting an employee referencing it) and using appropriate database operations and transactions where needed.

9. **[Medium | Conceptual] What happens when a referenced document is deleted?**
   - **Answer:** MongoDB does not automatically delete documents that reference it. The application must decide how to handle those references.

10. **[Easy | Conceptual] What is `$unwind`?**
    - **Answer:** It deconstructs an array field and outputs a document for each array element.

11. **[Hard | Practical / Code] What happens in `$unwind` when a `$lookup` result has an empty or missing array, and how do you preserve those documents?**
    - **Answer:** By default, `$unwind` removes documents where the array is empty or missing. To keep employees even when no matching department is found, pass `preserveNullAndEmptyArrays: true`:
      ```javascript
      {
          $unwind: {
              path: "$department",
              preserveNullAndEmptyArrays: true
          }
      }
      ```

12. **[Medium | Practical / Code] How does `$lookup` work when `localField` is an array of IDs (e.g., `courseIds: [101, 102, 103]`)?**
    - **Answer:** MongoDB automatically matches the values in the `courseIds` array against the `_id` values in the `courses` collection and places the matching course documents into the output `courses` array:
      ```javascript
      db.students.aggregate([
          { $match: { _id: 1 } },
          {
              $lookup: {
                  from: "courses",
                  localField: "courseIds",
                  foreignField: "_id",
                  as: "courses"
              }
          }
      ])
      ```

13. **[Easy | Conceptual] Why does updating a referenced department's `location` not require updating any employee documents?**
    - **Answer:** Because employees store only `departmentId` rather than duplicated department details. Updating the department document once means subsequent `$lookup` or manual reference queries immediately reflect the updated location.

14. **[Medium | Practical / Code] Show how you can validate referential integrity in `mongosh` before inserting an employee with `departmentId: 101`.**
    - **Answer:**
      ```javascript
      const department = db.departments.findOne({ _id: 101 });

      if (department) {
          db.employees.insertOne({ name: "Arun", departmentId: 101 });
      } else {
          print("Department not found");
      }
      ```

---

## Lesson 25: Embedding vs Referencing
Source: [`25_Embedding vs Referencing.md`](./3_Intermediate%20MongoDB/25_Embedding%20vs%20Referencing.md)

1. **[Easy | Scenario / Comparison] What is the difference between embedding and referencing?**
   - **Answer:** Embedding stores related data inside the same document, whereas referencing stores related data separately and connects it using document IDs.

2. **[Medium | Scenario / Comparison] When should we use embedding?**
   - **Answer:** When related data is small, frequently accessed together, and does not grow indefinitely.

3. **[Medium | Scenario / Comparison] When should we use referencing?**
   - **Answer:** When related data is large, shared, independently managed, or can grow significantly.

4. **[Easy | Conceptual] Can we use embedding and referencing together?**
   - **Answer:** Yes. This is called a hybrid schema design.

5. **[Medium | Conceptual] What is an unbounded array?**
   - **Answer:** An array that continues growing without a predictable limit, potentially causing document size problems.

6. **[Easy | Conceptual] What is the maximum MongoDB document size?**
   - **Answer:** 16 MiB.

7. **[Medium | Scenario / Comparison] Why do e-commerce orders embed product information?**
   - **Answer:** To preserve historical information such as product name and price at the time of purchase (an order-time snapshot so historical orders do not change when current product prices change).

8. **[Medium | Scenario / Comparison] Does embedding always improve performance?**
   - **Answer:** No. It can reduce additional queries, but large embedded documents can increase document size and update costs.

9. **[Easy | Conceptual] Does referencing always require `$lookup`?**
   - **Answer:** No. We can retrieve referenced documents using separate queries or combine them using `$lookup`.

10. **[Easy | Conceptual] What is a hybrid schema?**
    - **Answer:** A schema that combines embedding and referencing based on application requirements.

11. **[Hard | Conceptual] How does atomicity differ between embedded data updates and updates across referenced documents?**
    - **Answer:** MongoDB guarantees atomicity for writes to a single document—so updating an embedded field (e.g., `$set: { "items.0.quantity": 2 }` on an order) is atomic automatically. Updating two separate referenced documents (e.g., an employee and a department) is not atomic by default; if both updates must succeed or fail together, a MongoDB transaction is required.

12. **[Medium | Scenario / Comparison] In a social media application with `users` and `posts`, why should `posts` reference `userId` instead of embedding posts inside the `users` document?**
    - **Answer:** Because a user can create thousands of posts, posts are independently managed, posts need to be queried and paginated separately, and embedding every post inside the user document could create an oversized document.

13. **[Hard | Scenario / Comparison] Explain the hybrid design of the e-commerce order document (`customerId`, `shippingAddress`, `items`, `productId`).**
    - **Answer:**
      - `customerId`: Referencing (customer is managed separately).
      - `shippingAddress`: Embedding (address snapshot belongs to the order).
      - `items`: Embedding (items are retrieved with the order and preserve order-time price/name).
      - `productId` inside `items`: Referencing-style ID (identifies the original product).

14. **[Easy | Scenario / Comparison] Summarize the 5-rule decision guide for choosing Embedding, Referencing, or Hybrid schema.**
    - **Answer:**
      - Small and accessed together -> **Embedding**
      - Can grow indefinitely -> **Referencing**
      - Shared by multiple documents -> **Referencing**
      - Managed independently -> **Referencing**
      - Need both approaches -> **Hybrid schema**

---

## Lesson 26: Schema Validation
Source: [`26_Schema Validation.md`](./3_Intermediate%20MongoDB/26_Schema%20Validation.md)

1. **[Easy | Conceptual] What is schema validation in MongoDB?**
   - **Answer:** Schema validation defines rules that documents must satisfy before they are inserted or updated.

2. **[Easy | Conceptual] What is `$jsonSchema`?**
   - **Answer:** It is a MongoDB operator used to define document validation rules based on JSON Schema.

3. **[Easy | Conceptual] What is the purpose of `bsonType`?**
   - **Answer:** It specifies the expected BSON data type of a field. (Note: MongoDB uses `bsonType`, not `type`, in `$jsonSchema` validation syntax.)

4. **[Easy | Scenario / Comparison] What is the difference between `required` and `properties`?**
   - **Answer:** `required` specifies which fields must exist, whereas `properties` defines validation rules for individual fields.

5. **[Easy | Conceptual] What is `enum`?**
   - **Answer:** `enum` restricts a field to a predefined set of allowed values (e.g., `enum: ["IT", "HR", "Finance"]`).

6. **[Medium | Scenario / Comparison] What is the difference between `strict` and `moderate` validation levels?**
   - **Answer:** `strict` (the default) validates all inserts and updates. `moderate` validates new documents and updates to documents that already satisfy validation, allowing older existing invalid documents to still be updated.

7. **[Easy | Conceptual] What is `validationAction`?**
   - **Answer:** It controls whether invalid documents are rejected (`error`, the default) or allowed with a logged warning (`warn`).

8. **[Medium | Practical / Code] How can we add validation to an existing collection?**
   - **Answer:** Using `collMod`:
     ```javascript
     db.runCommand({
         collMod: "employees",
         validator: { $jsonSchema: { ... } },
         validationLevel: "strict",
         validationAction: "error"
     })
     ```
     without deleting and recreating the collection.

9. **[Medium | Practical / Code] Can we bypass schema validation?**
   - **Answer:** Yes. Certain write operations support `bypassDocumentValidation: true`, subject to database privileges (though it should be used carefully to avoid inconsistent data).

10. **[Medium | Conceptual] Does MongoDB validate all existing documents immediately after adding a validator?**
    - **Answer:** No. Validation is applied during subsequent writes according to the configured validation level.

11. **[Medium | Practical / Code] Write a `$jsonSchema` validator for `skill_students` ensuring `name` (string) and `skills` (array where every element must be a string) are required.**
    - **Answer:**
      ```javascript
      db.createCollection("skill_students", {
          validator: {
              $jsonSchema: {
                  bsonType: "object",
                  required: ["name", "skills"],
                  properties: {
                      name: { bsonType: "string" },
                      skills: {
                          bsonType: "array",
                          items: { bsonType: "string" }
                      }
                  }
              }
          }
      })
      ```

12. **[Medium | Practical / Code] How do you validate fields inside an embedded document using `$jsonSchema`?**
    - **Answer:** Set the parent property's `bsonType` to `"object"` and define nested `required` and `properties` inside it—for example, `address: { bsonType: "object", required: ["city", "pincode"], properties: { city: { bsonType: "string" }, pincode: { bsonType: "string", pattern: "^[0-9]{6}$" } } }`. The inner `required` makes `city` and `pincode` mandatory whenever `address` is present.

13. **[Easy | Practical / Code] How do you inspect the validation rules configured on an existing collection?**
    - **Answer:** Use `db.getCollectionInfos({ name: "employees" })`, which returns collection configuration details including its validator.

14. **[Hard | Scenario / Comparison] How do Pydantic validation and MongoDB `$jsonSchema` validation differ, and why should you consider using both?**
    - **Answer:** Pydantic performs application-level validation on incoming payloads (e.g., FastAPI request schemas) and can run application-specific checks with clear API errors. MongoDB Schema Validation performs database-level validation on inserted and updated documents configured on collections, protecting data from invalid writes coming through other application paths. Using both provides defense at both layers.


---

# Phase 4: Advanced MongoDB (Lessons 27–38 & ACID)

## Lesson 27: MongoDB Indexing
Source: [`27_MongoDB Indexing.md`](./4_Advanced%20MongoDB/27_MongoDB%20Indexing.md)

1. **[Easy | Conceptual] What is indexing in MongoDB?**
   - **Answer:** Indexing is a technique that helps MongoDB retrieve documents efficiently without scanning the entire collection in suitable queries. MongoDB maintains a B-tree-based / B+ tree index structure storing indexed field values and references to the corresponding documents.

2. **[Easy | Conceptual] What happens if we don't create an index?**
   - **Answer:** MongoDB may perform a collection scan (`COLLSCAN`) to examine documents in the collection one by one to find matching documents.

3. **[Easy | Conceptual] What is `IXSCAN`?**
   - **Answer:** It is an execution stage where MongoDB scans an index to locate matching records.

4. **[Easy | Conceptual] What is the default index in MongoDB?**
   - **Answer:** MongoDB automatically creates a unique index on the `_id` field (`_id_`), which cannot be dropped while the collection exists.

5. **[Easy | Conceptual] What is the difference between ascending and descending indexes?**
   - **Answer:** Ascending indexes use `1`, while descending indexes use `-1`. For a single-field index, MongoDB can generally scan the index in either direction; direction becomes especially important for compound indexes and sort patterns.

6. **[Easy | Practical / Code] How do we create an index?**
   - **Answer:** Using `createIndex()`:
     ```javascript
     db.employees.createIndex({ email: 1 })
     ```

7. **[Easy | Practical / Code] How do we check existing indexes?**
   - **Answer:** Using `getIndexes()` (e.g., `db.employees.getIndexes()`).

8. **[Easy | Practical / Code] How do we delete an index?**
   - **Answer:** Using `dropIndex()` (by name like `db.employees.dropIndex("email_1")` or key like `db.employees.dropIndex({ age: 1 })`) or `dropIndexes()` (which drops all indexes except `_id`).

9. **[Medium | Conceptual] What are the disadvantages of indexing?**
   - **Answer:** Indexes consume additional disk storage, add overhead to insert, update, and delete operations, and consume RAM (via WiredTiger cache and OS caching).

10. **[Medium | Practical / Code] How can we check whether MongoDB uses an index?**
    - **Answer:** Using `explain("executionStats")` and checking the winning execution plan (`winningPlan`, `stage` such as `COLLSCAN` vs `IXSCAN`, `totalDocsExamined`, `totalKeysExamined`, and `nReturned`).

11. **[Medium | Conceptual] Does creating an index guarantee MongoDB will always use it for queries on that field?**
    - **Answer:** No. Having an index does not guarantee MongoDB will use it. The query planner chooses a suitable execution plan based on the query and available indexes.

12. **[Medium | Practical / Code] Which fields in `explain("executionStats")` should you inspect together to evaluate index usage, and why?**
    - **Answer:** Inspect `winningPlan`, `stage` (`COLLSCAN` vs `IXSCAN`), `indexName`, `totalDocsExamined`, `totalKeysExamined`, and `nReturned`. Because exact explain output can vary by MongoDB version and query plan, check the winning plan and execution statistics together rather than relying on one field alone.

13. **[Medium | Scenario / Comparison] Why might creating an individual index on a boolean field be unhelpful?**
    - **Answer:** A boolean field only has two possible values (low selectivity). If most queries match a large portion of the collection, an individual index on it may not benefit performance much compared to the write and storage overhead.

14. **[Hard | Scenario / Comparison] What factors should you evaluate before deciding which fields to index in an application?**
    - **Answer:** Consider query frequency, number of matching documents, selectivity of the field, sorting requirements (including compound sort patterns), insert and update frequency, and existing indexes—plus whether range queries (`$gt`, `$lt`, `$gte`, `$lte`) or sorting need to avoid in-memory sorts.

---

## Lesson 28: Unique Index
Source: [`28_Unique Index.md`](./4_Advanced%20MongoDB/28_Unique%20Index.md)

1. **[Easy | Conceptual] What is a unique index in MongoDB?**
   - **Answer:** An index that prevents duplicate values in the indexed field or combination of fields.

2. **[Easy | Conceptual] What happens when we insert a duplicate value?**
   - **Answer:** MongoDB rejects the operation with an `E11000 duplicate key error`.

3. **[Easy | Scenario / Comparison] What is the difference between a normal index and a unique index?**
   - **Answer:** A normal index (created without `unique: true`) improves query performance and allows duplicate values, whereas a unique index (created with `{ unique: true }`) improves query performance and prevents duplicate indexed values.

4. **[Medium | Conceptual] What is a compound unique index?**
   - **Answer:** It enforces uniqueness on the combination of multiple indexed fields (e.g., `{ studentId: 1, courseId: 1 }` with `{ unique: true }`). Individual fields do not have to be unique on their own; only their combination must be unique.

5. **[Medium | Conceptual] Can a unique index contain multiple documents with a missing field?**
   - **Answer:** Not with a regular, non-sparse single-field unique index. Missing fields are indexed as null entries, so only one document can have a missing field and only one can have an explicit `null` value. A `sparse: true` or suitable `partialFilterExpression` unique index can exclude missing fields.

6. **[Medium | Conceptual] What is a sparse unique index?**
   - **Answer:** A unique index (`{ unique: true, sparse: true }`) that skips documents where the indexed field is missing (though an explicit `null` value is still indexed).

7. **[Medium | Conceptual] What is a partial unique index?**
   - **Answer:** An index using `partialFilterExpression` (e.g., `{ unique: true, partialFilterExpression: { email: { $type: "string" } } }`) that enforces uniqueness only for documents matching the specified filter, excluding documents missing the field or having `null`.

8. **[Medium | Conceptual] Can we create a unique index when duplicate values already exist?**
   - **Answer:** No. Existing duplicate data must be identified (e.g., via `$group` and `$match`) and resolved first before creating the unique index.

9. **[Medium | Practical / Code] How can we create a case-insensitive unique index?**
   - **Answer:** Use a unique index with an appropriate collation, such as `strength: 2`:
     ```javascript
     db.users.createIndex(
         { email: 1 },
         { unique: true, collation: { locale: "en", strength: 2 } }
     )
     ```
     Queries that need to use this collation must specify the matching `.collation({ locale: "en", strength: 2 })`. Collation does not automatically remove spaces or normalize email addresses.

10. **[Medium | Scenario / Comparison] Why is a unique index better than checking duplicates in application code?**
    - **Answer:** An application-level check can suffer from race conditions when multiple concurrent requests arrive simultaneously. A unique index enforces the constraint atomically inside MongoDB.

11. **[Medium | Practical / Code] How can you find existing duplicate `email` values in a `users` collection before creating a unique index?**
    - **Answer:** Use an aggregation pipeline with `$group` and `$match`:
      ```javascript
      db.users.aggregate([
          { $group: { _id: "$email", count: { $sum: 1 }, users: { $push: "$name" } } },
          { $match: { count: { $gt: 1 } } }
      ])
      ```

12. **[Medium | Scenario / Comparison] Compare a sparse unique index vs. a partial unique index (`email: { $type: "string" }`) when documents may have `email: null` or a missing `email` field.**
    - **Answer:** A sparse unique index skips documents missing the `email` field, but an explicit `email: null` value is still indexed (allowing at most one `null`). A partial unique index with `partialFilterExpression: { email: { $type: "string" } }` excludes both documents missing `email` and documents with `email: null`.

13. **[Easy | Conceptual] Does creating a unique index on a field make that field mandatory in documents?**
    - **Answer:** No. A unique index does not make a field mandatory. Use schema validation with `required` when a field must always be present.

---

## Lesson 29: Text Index
Source: [`29_Text Index.md`](./4_Advanced%20MongoDB/29_Text%20Index.md)

1. **[Easy | Conceptual] What is a text index in MongoDB?**
   - **Answer:** A text index allows MongoDB to search for words and phrases inside indexed string fields.

2. **[Easy | Practical / Code] How do you create a text index?**
   - **Answer:**
     ```javascript
     db.products.createIndex({ name: "text" })
     ```

3. **[Easy | Conceptual] What is `$text`?**
   - **Answer:** It is a MongoDB query operator used to perform text searches on indexed fields (and requires a text index on the collection).

4. **[Easy | Conceptual] What is `$search`?**
   - **Answer:** It specifies the words or phrases to search for inside `$text`.

5. **[Medium | Conceptual] Can MongoDB create multiple text indexes on one collection?**
   - **Answer:** No. MongoDB allows only one text index per collection, though that single text index can include multiple string fields.

6. **[Medium | Practical / Code] How do you search for an exact phrase?**
   - **Answer:** Use escaped double quotes inside the `$search` string:
     ```javascript
     { $text: { $search: "\"gaming laptop\"" } }
     ```

7. **[Medium | Practical / Code] How do you exclude a word from text search?**
   - **Answer:** Use the minus (`-`) operator:
     ```javascript
     { $text: { $search: "wireless -speaker" } }
     ```

8. **[Medium | Conceptual] What is `textScore`?**
   - **Answer:** Accessed via `$meta: "textScore"`, it represents the relevance score assigned to matching documents (higher score generally indicates a more relevant match) and can be used in projection and `.sort()`.

9. **[Medium | Conceptual] What is stemming?**
   - **Answer:** Stemming reduces related word forms (e.g., `running`, `runs`, `run`) to a common root or stem during language-specific text processing.

10. **[Easy | Scenario / Comparison] What is the difference between a normal index and a text index?**
    - **Answer:** A normal index uses `1` or `-1`, supports exact-value, range queries, and sorting by indexed values (good for email, age, status). A text index uses `"text"`, supports word-based text searching and text relevance scoring (good for product names and descriptions).

11. **[Medium | Practical / Code] How do you project and sort results by text search relevance in MongoDB?**
    - **Answer:** Project `{ score: { $meta: "textScore" } }` and pass the same metadata expression to `.sort()`:
      ```javascript
      db.products.find(
          { $text: { $search: "gaming laptop" } },
          { name: 1, score: { $meta: "textScore" } }
      ).sort({ score: { $meta: "textScore" } })
      ```

12. **[Medium | Conceptual] How does MongoDB handle case sensitivity, diacritics, and stop words by default during text search, and how can you override case/diacritic behavior?**
    - **Answer:** By default, text search is case-insensitive and diacritic-insensitive, and ignores language-specific common **stop words** (like `the`, `is`, `a`, `an`). You can enforce sensitivity per query with `$caseSensitive: true` and `$diacriticSensitive: true` inside `$text`.

13. **[Hard | Conceptual] What are key query and aggregation restrictions when using `$text`?**
    - **Answer:** `$text` requires a text index; it has restrictions when combined with `$or`, `$not`, and `$nor`; in aggregation pipelines, a `$match` stage containing `$text` must be the first stage; and text search is not the same as substring or regex search (for autocomplete or fuzzy matching, consider MongoDB Atlas Search).

14. **[Medium | Conceptual] How can you specify the text-processing language at the index level vs. the individual document level?**
    - **Answer:** Set `default_language` (e.g., `{ default_language: "english" }`) in `createIndex()` options. For individual documents, MongoDB uses the `language` field by default (or a custom field configured via `language_override`).

---

## Lesson 30: TTL Index
Source: [`30_TTL Index.md`](./4_Advanced%20MongoDB/30_TTL%20Index.md)

1. **[Easy | Conceptual] What is a TTL index in MongoDB?**
   - **Answer:** A TTL (Time To Live) index is a special single-field index that automatically deletes documents after a specified amount of time.

2. **[Easy | Conceptual] What is `expireAfterSeconds`?**
   - **Answer:** It specifies the number of seconds after which a document becomes eligible for deletion relative to its indexed date field.

3. **[Easy | Conceptual] Can we use TTL indexes with string fields?**
   - **Answer:** No. TTL indexes require BSON Date values to compute expiration.

4. **[Medium | Conceptual] What does `expireAfterSeconds: 0` mean?**
   - **Answer:** It means the document becomes eligible for deletion at the exact date and time stored in the indexed field (absolute expiration, useful when different documents have different `expiresAt` times).

5. **[Medium | Conceptual] Is TTL deletion immediate?**
   - **Answer:** No. MongoDB runs a background cleanup process periodically, so expired documents may remain briefly after their expiration time.

6. **[Medium | Conceptual] Can we create a compound TTL index?**
   - **Answer:** No. TTL indexes support only a single indexed field; compound TTL indexes are not supported. (Also, TTL indexes cannot be created on `_id`.)

7. **[Medium | Conceptual] What happens if a document does not contain the indexed date field?**
   - **Answer:** That document is not automatically expired by the TTL index.

8. **[Medium | Practical / Code] Can we modify an existing TTL index?**
   - **Answer:** Yes. Use the `collMod` command without dropping and recreating the index:
     ```javascript
     db.runCommand({
         collMod: "otps",
         index: { keyPattern: { createdAt: 1 }, expireAfterSeconds: 600 }
     })
     ```

9. **[Easy | Conceptual] What are real-world use cases of TTL indexes?**
   - **Answer:** OTP expiration, temporary sessions, password reset tokens, temporary verification links, log retention, and temporary cache records.

10. **[Medium | Scenario / Comparison] Should application code also check expiration?**
    - **Answer:** Yes. Because TTL deletion is asynchronous, expired documents can temporarily still exist in the database. Application logic must validate expiration before accepting an OTP or token.

11. **[Medium | Scenario / Comparison] Compare relative vs. absolute expiration in TTL indexes, with examples of when to use each.**
    - **Answer:** Relative expiration uses a reference date like `createdAt` with `expireAfterSeconds: 300` so all documents expire after a fixed duration (good for OTPs/sessions with fixed validity). Absolute expiration uses an explicit `expiresAt` date field with `expireAfterSeconds: 0` so each document can expire at its own specific timestamp.

12. **[Hard | Conceptual] What happens if the TTL-indexed field in a document contains an array of dates? And what happens to documents when you drop a TTL index?**
    - **Answer:** If a document contains an array of dates, MongoDB uses the earliest date to determine expiration. If you drop a TTL index (`dropIndex()`), MongoDB stops automatically deleting documents using that index, and existing documents are not immediately deleted.

13. **[Easy | Practical / Code] How do you verify whether an index in `getIndexes()` is configured as a TTL index?**
    - **Answer:** Run `db.<collection>.getIndexes()` and check for the `expireAfterSeconds` property on the index metadata object (e.g., `expireAfterSeconds: 300`).

---

## Lesson 31: Aggregation Framework
Source: [`31_Aggregation Framework.md`](./4_Advanced%20MongoDB/31_Aggregation%20Framework.md)

1. **[Easy | Conceptual] What is the Aggregation Framework in MongoDB?**
   - **Answer:** It is a framework used to process documents, perform calculations, group data, filter results, and generate reports directly in MongoDB (instead of fetching all documents into Node.js).

2. **[Easy | Conceptual] What is an aggregation pipeline?**
   - **Answer:** A sequence of stages where each stage receives documents from the previous stage, processes them, and passes the results to the next stage.

3. **[Easy | Conceptual] What is `$match`?**
   - **Answer:** It filters documents based on specified conditions (equivalent to SQL `WHERE`).

4. **[Easy | Conceptual] What is `$group`?**
   - **Answer:** It groups documents based on a specified field or expression (`_id`) and can perform calculations (such as `$sum`).

5. **[Easy | Conceptual] What does `_id: null` mean inside `$group`?**
   - **Answer:** It groups all input documents into one single group (useful for grand totals across all documents).

6. **[Easy | Conceptual] What is `$sum`?**
   - **Answer:** It calculates the sum of numeric values (e.g., `$sum: "$amount"`).

7. **[Easy | Conceptual] Can we use multiple stages in one aggregation pipeline?**
   - **Answer:** Yes. Multiple stages (such as `$match`, `$group`, `$sort`) can be combined in an array passed to `aggregate([])` to perform complex data-processing operations.

8. **[Easy | Scenario / Comparison] What is the difference between `find()` and `aggregate()`?**
   - **Answer:** `find()` retrieves matching documents based on query conditions (supporting filtering, projection, and sorting for normal CRUD queries), while `aggregate()` processes documents through multiple pipeline stages (supporting grouping, calculations, joins, and analytics/reporting).

9. **[Medium | Conceptual] Does aggregation modify the original documents?**
   - **Answer:** Normally, no. Aggregation returns a cursor without modifying the source collection, unless you explicitly use stages such as `$out` or `$merge`.

10. **[Easy | Conceptual] What is the SQL equivalent of MongoDB `$group`?**
    - **Answer:** SQL `GROUP BY`. (Similarly: `$match` -> `WHERE`, `$sum` -> `SUM()`, `$sort` -> `ORDER BY`, `$limit` -> `LIMIT`, `$project` -> `SELECT`.)

11. **[Medium | Practical / Code] Write an aggregation pipeline on `expenses` to filter `status: "completed"`, calculate total expense per `category`, and sort from highest to lowest total.**
    - **Answer:**
      ```javascript
      db.expenses.aggregate([
          { $match: { status: "completed" } },
          { $group: { _id: "$category", totalExpense: { $sum: "$amount" } } },
          { $sort: { totalExpense: -1 } }
      ])
      ```

12. **[Easy | Conceptual] What type of object does `aggregate()` normally return?**
    - **Answer:** `aggregate()` normally returns a cursor that can be iterated.

13. **[Medium | Scenario / Comparison] Why is performing calculations in MongoDB aggregation often better than using `find()` and computing totals in Node.js?**
    - **Answer:** Aggregation performs filtering, grouping, and calculations directly inside MongoDB, avoiding the need to transfer and process all raw documents inside the Node.js application.

---

## Lesson 32: Aggregation Stages
Source: [`32_Aggregation Stages.md`](./4_Advanced%20MongoDB/32_Aggregation%20Stages.md)

1. **[Easy | Conceptual] What is an aggregation stage?**
   - **Answer:** An individual operation in an aggregation pipeline that processes documents (e.g., filtering, selecting fields, sorting, grouping, limiting, skipping, joining).

2. **[Easy | Conceptual] What is the purpose of `$match`?**
   - **Answer:** It filters documents based on specified conditions (similar to SQL `WHERE`).

3. **[Medium | Scenario / Comparison] What is the difference between `$project` and `$addFields`?**
   - **Answer:** `$project` controls which fields appear in the output and can reshape documents (and create calculated fields), whereas `$addFields` adds new fields or overwrites existing fields while retaining all other existing fields. Neither modifies the original collection.

4. **[Medium | Conceptual] What is `$unwind`?**
   - **Answer:** It deconstructs/converts an array field into multiple documents, producing one document for each array element.

5. **[Medium | Conceptual] What is `$lookup`?**
   - **Answer:** It combines/joins documents from another collection based on matching fields (`from`, `localField`, `foreignField`, `as`).

6. **[Easy | Scenario / Comparison] What is the difference between `$skip` and `$limit`?**
   - **Answer:** `$skip` ignores a specified number of documents before passing the rest forward (like SQL `OFFSET`), whereas `$limit` restricts the number of documents passed to the next stage (like SQL `LIMIT`).

7. **[Easy | Conceptual] What does `$count` do?**
   - **Answer:** It counts the number of documents that reach that pipeline stage and outputs a document with the specified count field name.

8. **[Easy | Conceptual] Does `$addFields` modify the original collection?**
   - **Answer:** No. It only modifies documents flowing through the aggregation pipeline (same for `$project` and `$unset`).

9. **[Easy | Conceptual] What is the SQL equivalent of `$lookup`?**
   - **Answer:** It is similar to SQL `LEFT OUTER JOIN` (or `LEFT JOIN`).

10. **[Medium | Scenario / Comparison] Why should `$match` generally be placed early in a pipeline?**
    - **Answer:** It reduces the number of documents processed by subsequent stages, which can improve performance (and allows MongoDB to leverage indexes on frequently filtered fields).

11. **[Medium | Practical / Code] By default, what does `$unwind` do if the array field is missing, `null`, or empty (`[]`), and how do you retain those documents?**
    - **Answer:** By default, `$unwind` does not output documents when the array is missing, `null`, or empty. Retain them using:
      ```javascript
      {
          $unwind: {
              path: "$items",
              preserveNullAndEmptyArrays: true
          }
      }
      ```

12. **[Medium | Practical / Code] What data type does `$lookup` produce in the `as` output field, even if only one document matches? How do you convert it to an individual object?**
    - **Answer:** `$lookup` always returns an array in the `as` field, even when only one document matches. Follow `$lookup` with `$unwind: "$customerDetails"` to convert that array into an individual object.

13. **[Medium | Practical / Code] How do you implement deterministic pagination (`page = 2`, `pageSize = 3`) in an aggregation pipeline?**
    - **Answer:** Sort with a tie-breaker like `_id: 1`, then use `$skip: (page - 1) * pageSize` followed by `$limit: pageSize`:
      ```javascript
      db.expenses.aggregate([
          { $sort: { amount: -1, _id: 1 } },
          { $skip: (page - 1) * pageSize },
          { $limit: pageSize }
      ])
      ```

14. **[Medium | Practical / Code] How can you inspect execution statistics of an aggregation pipeline?**
    - **Answer:** Chain `explain("executionStats")` before `.aggregate([...])`:
      ```javascript
      db.expenses.explain("executionStats").aggregate([{ $match: { status: "completed" } }])
      ```

---

## Lesson 33: Advanced Aggregation Operators
Source: [`33_Advanced Aggregation Operators.md`](./4_Advanced%20MongoDB/33_Advanced%20Aggregation%20Operators.md)

1. **[Easy | Conceptual] What are aggregation operators in MongoDB?**
   - **Answer:** They are expressions used inside aggregation stages to perform calculations, comparisons, string operations, and data transformations.

2. **[Easy | Scenario / Comparison] What is the difference between `$cond` and `$switch`?**
   - **Answer:** `$cond` handles a single `if-then-else` condition, while `$switch` handles multiple conditional `branches` (with a `default`), similar to `if-else if-else` or `switch` statements.

3. **[Easy | Conceptual] What is `$ifNull`?**
   - **Answer:** It returns an alternative fallback value when an expression evaluates to `null` or refers to a missing field.

4. **[Easy | Conceptual] What is `$multiply`?**
   - **Answer:** An arithmetic operator that multiplies numeric values inside aggregation expressions (e.g., `{ $multiply: ["$amount", 0.10] }`).

5. **[Medium | Scenario / Comparison] What is the difference between `$map` and `$filter`?**
   - **Answer:** `$map` transforms every element in an array (using `input`, `as`, `in`) and returns a new array of the same length, whereas `$filter` selects only elements that satisfy a condition (using `input`, `as`, `cond`).

6. **[Easy | Conceptual] What is `$arrayElemAt`?**
   - **Answer:** It returns an array element at a specified zero-based index (e.g., `{ $arrayElemAt: ["$tags", 0] }`).

7. **[Easy | Conceptual] What is `$dateToString`?**
   - **Answer:** It formats a BSON Date value into a string using a specified format (e.g., `{ $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } }`).

8. **[Medium | Conceptual] What is `$convert`?**
   - **Answer:** It converts a value from one data type to another (`input`, `to`) and allows custom handling of conversion errors (`onError`) and null/missing values (`onNull`).

9. **[Easy | Conceptual] What is the purpose of `$type`?**
   - **Answer:** It identifies the BSON data type of a value (and returns `"missing"` for a missing field).

10. **[Easy | Conceptual] Can we combine multiple aggregation operators in one `$project` stage?**
    - **Answer:** Yes. Multiple expressions can be combined together inside `$project` to create calculated fields and transform documents (e.g., combining `$toUpper`, `$multiply`, `$round`, `$switch`, and `$lt`).

11. **[Medium | Conceptual] How does using comparison operators (like `$gt`) inside aggregation expressions differ from using them inside query filters?**
    - **Answer:** Inside aggregation expressions, comparison operators take an array of operands (e.g., `{ $gt: ["$amount", 500] }`) and evaluate to `true` or `false`, unlike query filters where operators like `$gt` are used inside field objects (`{ amount: { $gt: 500 } }`).

12. **[Medium | Practical / Code] How do you reference the loop variable inside `$filter` and `$map`?**
    - **Answer:** Declare the variable name with `as: "score"` and reference it using double dollar signs (`$$score`):
      ```javascript
      { $filter: { input: "$scores", as: "score", cond: { $gte: ["$$score", 60] } } }
      ```

13. **[Medium | Practical / Code] Write a `$group` stage that groups expenses by year and month of `createdAt` and calculates total `amount`.**
    - **Answer:**
      ```javascript
      {
          $group: {
              _id: { year: { $year: "$createdAt" }, month: { $month: "$createdAt" } },
              totalExpense: { $sum: "$amount" }
          }
      }
      ```
      (Note: MongoDB stores BSON Date values as UTC-based timestamps, so specify the appropriate timezone when generating regional reports.)

14. **[Medium | Practical / Code] How can you safely convert a string `amount` to an integer while returning `0` on invalid strings or `null`/missing inputs?**
    - **Answer:**
      ```javascript
      {
          $convert: { input: "$amount", to: "int", onError: 0, onNull: 0 }
      }
      ```

---

## Lesson 34: Advanced Aggregation Pipeline Techniques
Source: [`34_Advanced Aggregation Pipeline Techniques.md`](./4_Advanced%20MongoDB/34_Advanced%20Aggregation%20Pipeline%20Techniques.md)

1. **[Medium | Scenario / Comparison] What is the difference between `$bucket` and `$bucketAuto`?**
   - **Answer:** `$bucket` groups documents into manually defined `boundaries` (fixed business ranges, with inclusive lower boundaries, exclusive upper boundaries, and an optional `default` bucket). `$bucketAuto` automatically calculates boundaries based on the input data given a target `buckets` count, distributing documents with approximately equal counts where possible (useful for exploratory analytics).

2. **[Medium | Conceptual] What is `$facet`, and where would you use it?**
   - **Answer:** `$facet` allows multiple independent aggregation pipelines to process the same input documents in a single aggregation command, returning each pipeline's result as an array in one output document. It is used for dashboard APIs, dashboard statistics, product filtering with category counts, and pagination with total count. (It has memory and output-document size limits and does not automatically make every aggregation faster.)

3. **[Easy | Scenario / Comparison] What is the difference between `$sortByCount` and `$group`?**
   - **Answer:** `$sortByCount: "$category"` is a shorthand stage equivalent to `$group` by `"$category"` with `count: { $sum: 1 }` followed immediately by `$sort: { count: -1 }`. `$group` is general-purpose and supports custom accumulators without automatic sorting.

4. **[Easy | Scenario / Comparison] What is the difference between `$set` and `$addFields`?**
   - **Answer:** In aggregation pipelines, `$set` is an alias of `$addFields`—both have the exact same aggregation-stage functionality (adding new fields or replacing existing fields in pipeline documents without modifying source documents). (Note: Aggregation `$set` differs from the update operator `$set`, which persists changes to stored documents.)

5. **[Medium | Scenario / Comparison] What is the difference between `$replaceRoot` and `$replaceWith`?**
   - **Answer:** Both stages replace the entire current document root with a specified document or embedded object (`$replaceWith` is an alternative syntax to `$replaceRoot: { newRoot: ... }`). For both, the replacement value must resolve to a document; missing, `null`, or non-object values can cause errors.

6. **[Medium | Scenario / Comparison] What is the difference between `$out` and `$merge`?**
   - **Answer:** Both must be the final pipeline stage and write results to a collection without modifying the source collection. `$out` creates the output collection if needed and **replaces the entire contents** of an existing output collection. `$merge` provides finer control over writes (`into`, `on`, `whenMatched`: `replace`/`merge`/`keepExisting`/`fail`, and `whenNotMatched`: `insert`/`discard`/`fail`), allowing existing documents to be updated or preserved.

7. **[Medium | Conceptual] How does `$unionWith` work?**
   - **Answer:** `$unionWith` combines documents from another collection (`coll`, and optionally a `pipeline` run on that collection) with the current aggregation pipeline's documents, similar to SQL `UNION ALL`. It does not automatically remove duplicates or sort combined results.

8. **[Medium | Conceptual] What is `$graphLookup`, and where is it useful?**
   - **Answer:** `$graphLookup` performs recursive searches across documents to follow graph/tree relationships (using `from`, `startWith`, `connectFromField`, `connectToField`, `as`, and optional `depthField`). It is useful for employee reporting hierarchies, category/subcategory trees, and dependency relationships (though recursive searches can be expensive on large hierarchies).

9. **[Easy | Conceptual] Does `$unionWith` automatically remove duplicate documents?**
   - **Answer:** No. Like SQL `UNION ALL`, `$unionWith` does not automatically remove duplicate documents.

10. **[Medium | Conceptual] Why should `$out` be used carefully on an existing collection?**
    - **Answer:** Because `$out` replaces the contents of an existing output collection, which can overwrite important existing data.

11. **[Medium | Practical / Code] In `$bucket`, how are boundary endpoints evaluated when `boundaries: [0, 300, 700, 2000]` is specified?**
    - **Answer:** Lower boundaries are inclusive and upper boundaries are exclusive (e.g., `[0, 300)`, `[300, 700)`, `[700, 2000)`). Values outside `[0, 2000)` go into the `default` bucket (such as `"Other"`).

12. **[Medium | Practical / Code] Write a `$merge` stage that updates matching documents in `expense_category_reports` by `_id` or inserts new ones if not matched.**
    - **Answer:**
      ```javascript
      {
          $merge: {
              into: "expense_category_reports",
              on: "_id",
              whenMatched: "replace",
              whenNotMatched: "insert"
          }
      }
      ```

13. **[Hard | Practical / Code] How would you configure `$graphLookup` on an `employees` collection (`{ _id, name, reportsTo }`) starting from the CEO (`_id: 1`) to retrieve all subordinates and their hierarchy depth?**
    - **Answer:**
      ```javascript
      db.employees.aggregate([
          { $match: { _id: 1 } },
          {
              $graphLookup: {
                  from: "employees",
                  startWith: "$_id",
                  connectFromField: "_id",
                  connectToField: "reportsTo",
                  as: "allSubordinates",
                  depthField: "level"
              }
          }
      ])
      ```

14. **[Easy | Practical / Code] Which stage retrieves a specified number of random documents from the pipeline input?**
    - **Answer:** `$sample`, e.g., `{ $sample: { size: 2 } }`.

---

## ACID Deep Dive: ACID Properties in Database
Source: [`35_ACID.md`](./4_Advanced%20MongoDB/35_ACID.md)

1. **[Easy | Conceptual] What is ACID?**
   - **Answer:** Four properties (**Atomicity, Consistency, Isolation, Durability**) that ensure reliable database transactions even when errors, crashes, or concurrent operations occur.

2. **[Easy | Conceptual] What is Atomicity?**
   - **Answer:** All operations in a transaction succeed or all are rolled back ("All or nothing"; no partially completed transaction).

3. **[Easy | Conceptual] What is Consistency?**
   - **Answer:** Transactions preserve defined database rules and constraints, moving the database from one valid state to another valid state.

4. **[Easy | Conceptual] What is Isolation?**
   - **Answer:** Concurrent transactions are protected from improper interference with each other's intermediate changes.

5. **[Easy | Conceptual] What is Durability?**
   - **Answer:** Once committed, changes survive failures (application/database crashes or server restarts), subject to configured durability guarantees and storage reliability.

6. **[Medium | Conceptual] What is a dirty read?**
   - **Answer:** Reading data written by another transaction that hasn't committed.

7. **[Medium | Conceptual] What is a lost update?**
   - **Answer:** One transaction overwrites another transaction's update (e.g., two concurrent transactions read the same initial balance and each writes back its own update, losing one withdrawal).

8. **[Easy | Conceptual] What is a rollback?**
   - **Answer:** Undoing the changes of an uncommitted transaction (`ROLLBACK`).

9. **[Easy | Conceptual] What is a commit?**
   - **Answer:** Successfully completing a transaction and saving its changes permanently (`COMMIT`).

10. **[Medium | Conceptual] Does "Consistency" mean the database automatically understands every business rule?**
    - **Answer:** No. You must explicitly define rules using database constraints (`NOT NULL`, `UNIQUE`, `PRIMARY KEY`, `FOREIGN KEY`, `CHECK`, schema validation) and application logic.

11. **[Medium | Conceptual] Name three mechanisms databases use to implement Isolation, and list the four common isolation levels.**
    - **Answer:** Mechanisms: **Locks**, **MVCC (Multi-Version Concurrency Control)**, and **transaction isolation levels**. Four levels (weakest to strongest): `Read Uncommitted`, `Read Committed`, `Repeatable Read`, and `Serializable`. (With `Serializable`, conflicting concurrent transactions may be aborted, so the application must be prepared to retry.)

12. **[Medium | Conceptual] What is Write-Ahead Logging (WAL), and which ACID property does it support?**
    - **Answer:** WAL supports **Durability**. It records required changes in a transaction log before data pages need to be written to their final locations, allowing committed changes to be recovered after a crash.

13. **[Medium | Scenario / Comparison] How does ACID apply to single-document operations vs. multi-document transactions in MongoDB?**
    - **Answer:** MongoDB guarantees atomicity for writes to a single document by default. For coordinated changes across multiple documents (such as transferring money between two account documents), MongoDB supports multi-document ACID transactions using sessions—which require a replica set or sharded cluster (not supported on a standalone server).

---

## Lesson 35: MongoDB Transactions
Source: [`35_MongoDB Transactions.md`](./4_Advanced%20MongoDB/35_MongoDB%20Transactions.md)

1. **[Easy | Conceptual] What is a transaction in MongoDB?**
   - **Answer:** A group of database operations executed as one logical unit, ensuring either all operations succeed and commit together or none are committed (all are rolled back).

2. **[Easy | Conceptual] Explain ACID properties in the context of MongoDB transactions.**
   - **Answer:** **Atomicity** (all operations succeed together or all are rolled back), **Consistency** (preserves database rules and constraints), **Isolation** (concurrent transactions do not expose partially committed changes to one another), **Durability** (once committed, changes are persisted according to the transaction's write concern).

3. **[Easy | Conceptual] Why do we need transactions?**
   - **Answer:** When multiple database operations must succeed together (e.g., transferring money between accounts, creating an e-commerce order and reducing stock, reserving a seat and updating availability), transactions prevent partial failures from leaving data inconsistent.

4. **[Medium | Scenario / Comparison] What is the difference between single-document atomicity and multi-document transactions?**
   - **Answer:** Single-document atomicity applies to writes on one document (including nested objects and arrays), is atomic by default, and is simpler and cheaper. Multi-document transactions span multiple documents, require an explicit session/transaction, and incur more overhead.

5. **[Easy | Conceptual] Does MongoDB support transactions on standalone servers?**
   - **Answer:** No. Multi-document transactions require a replica set or sharded cluster. (For local development, you can configure a single-node replica set.)

6. **[Easy | Conceptual] What is a replica set?**
   - **Answer:** A MongoDB deployment topology with replication configured (identified via `replSetName` / `setName` in `db.adminCommand({ hello: 1 })` and initialized with `rs.initiate()`, where a node becomes `PRIMARY`) required to support multi-document transactions.

7. **[Easy | Conceptual] What is a MongoDB session?**
   - **Answer:** Created via `startSession()`, a session manages transaction operations (`startTransaction()`, `commitTransaction()`, `abortTransaction()`, `endSession()`). Every database operation inside the transaction must use the session-associated collection or pass `{ session }`.

8. **[Easy | Scenario / Comparison] What is the difference between `commitTransaction()` and `abortTransaction()`?**
   - **Answer:** `commitTransaction()` saves/commits all changes made in the transaction; `abortTransaction()` rolls back/discards all changes made in the transaction.

9. **[Medium | Practical / Code] What is `withTransaction()` in the Node.js Driver?**
   - **Answer:** `session.withTransaction(async () => { ... })` is a helper on the MongoDB Node.js Driver session that manages the transaction lifecycle: it starts the transaction, executes the callback, commits if successful, aborts if the callback fails, and retries certain transient transaction errors and uncertain commit results.

10. **[Easy | Conceptual] What happens if one operation inside a transaction fails?**
    - **Answer:** The error should trigger `abortTransaction()`, rolling back all changes made in that transaction so none of the operations are committed and data remains unchanged.

11. **[Medium | Conceptual] Why should transactions be kept short?**
    - **Answer:** Transactions introduce performance overhead, long-running transactions increase resource usage, concurrent writes can cause transaction conflicts, and transactions have configurable lifetime limits (typically 60 seconds by default).

12. **[Medium | Scenario / Comparison] When should you avoid using transactions in MongoDB?**
    - **Answer:** Avoid multi-document transactions when an operation can be modeled and completed as a single atomic document update (prefer embedding related data when it can be updated atomically in one document), and remember transactions are not a replacement for good schema design.

13. **[Hard | Scenario / Comparison] Why must you avoid sending emails or charging external payment gateways inside a `session.withTransaction()` callback?**
    - **Answer:** First, MongoDB transactions cannot automatically roll back external payment gateways or external side effects. Second, `withTransaction()` may execute the callback more than once due to automatic retries. External side effects require a separate reliable workflow (such as payment reversals, idempotency, or the saga pattern).

14. **[Medium | Practical / Code] In a bank transfer transaction, why is checking `debitResult.matchedCount !== 1` important even if `updateOne` didn't throw an exception?**
    - **Answer:** If the filter `{ _id: 1, balance: { $gte: 1000 } }` doesn't match (e.g., insufficient balance or missing account), `updateOne` succeeds with `matchedCount: 0` without throwing an error. Checking `matchedCount !== 1` allows your code to throw an error and abort the transaction.

15. **[Medium | Conceptual] What is Write Concern as described in Lesson 35?**
    - **Answer:** Write Concern ensures data is acknowledged by the required number of servers before MongoDB reports a write as successful, helping protect data if the primary server crashes because other servers may already hold a copy.

16. **[Easy | Practical / Code] How can you check in `mongosh` whether your MongoDB instance is a replica set or a standalone server?**
    - **Answer:** Run `db.adminCommand({ hello: 1 })`. If `setName` is present in the response, the server is part of a replica set; if absent, it may be a standalone server.

---

## Lesson 36: MongoDB Replication
Source: [`36_MongoDB Replication.md`](./4_Advanced%20MongoDB/36_MongoDB%20Replication.md)

1. **[Easy | Conceptual] What is MongoDB replication?**
   - **Answer:** Replication is the process of maintaining multiple copies of the same data across different MongoDB servers to improve high availability, fault tolerance, data redundancy, read scalability, and disaster recovery.

2. **[Easy | Conceptual] What is a replica set?**
   - **Answer:** A group of MongoDB servers that maintain the same dataset and coordinate to provide redundancy and availability—typically consisting of one Primary node and one or more Secondary nodes.

3. **[Easy | Scenario / Comparison] What is the difference between Primary and Secondary?**
   - **Answer:** The **Primary** is the main node responsible for accepting writes (and by default serves reads) and records operations in the oplog. **Secondary** nodes replicate changes asynchronously from the Primary's oplog and can serve reads if configured via Read Preference, or participate in elections to become Primary.

4. **[Easy | Conceptual] What is an oplog?**
   - **Answer:** Oplog (Operations Log) is a special capped collection (`local.oplog.rs`) in the `local` database that records operations (`ts`, `op`, `ns`, `o`) used to replicate data between replica set members. Old entries are removed when it reaches its configured size.

5. **[Medium | Conceptual] How does MongoDB replication work internally?**
   - **Answer:** 1) Application writes data to the Primary. 2) Primary records the operation in `local.oplog.rs`. 3) Secondary members fetch new oplog entries. 4) Secondary members apply those operations to their own datasets. 5) Members continue synchronizing ongoing changes asynchronously.

6. **[Medium | Conceptual] What happens when a Primary server goes down?**
   - **Answer:** The remaining eligible voting members participate in an automatic election. A majority of votes is required to elect a new Primary. Writes may temporarily fail during the election. When the old Primary returns, it normally rejoins as a Secondary and catches up.

7. **[Medium | Conceptual] What is an election in MongoDB?**
   - **Answer:** An automatic mechanism where eligible voting replica set members vote to elect a new Primary when the existing Primary becomes unavailable. A majority of votes is required.

8. **[Medium | Conceptual] What is an Arbiter?**
   - **Answer:** A replica set member that participates in elections (contributing a vote to help establish a majority) without storing the replicated dataset. It cannot become Primary and is not a replacement for a data-bearing member (three data-bearing members are generally preferable in production).

9. **[Medium | Conceptual] What is Initial Sync?**
   - **Answer:** The process through which a new Secondary member (or one that fell too far behind the oplog) obtains the existing dataset from another member, copies databases/collections, fetches oplog entries generated during synchronization, and applies operations to catch up.

10. **[Medium | Conceptual] What is replication lag?**
    - **Answer:** The delay between an operation being applied on the Primary and that operation being applied on a Secondary (caused by heavy write traffic, slow network, insufficient CPU/memory, or long-running operations). It can cause **Stale Reads** when reading from a Secondary.

11. **[Medium | Conceptual] What is Read Preference?**
    - **Answer:** Read Preference determines which replica set members MongoDB clients use to read data. Modes are: `primary` (default), `primaryPreferred`, `secondary`, `secondaryPreferred`, and `nearest`.

12. **[Medium | Conceptual] What is Write Concern?**
    - **Answer:** Write Concern controls how much acknowledgement MongoDB requires before considering a write successful (e.g., `w: 1`, `w: "majority"`, `w: 0`, and `j: true` for journal durability acknowledgement).

13. **[Medium | Scenario / Comparison] What is the difference between `w: 1` and `w: "majority"`?**
    - **Answer:** `w: 1` means only the Primary acknowledges the write. `w: "majority"` means MongoDB waits for acknowledgement from a majority of voting members (e.g., 2 members in a 3-voting-member replica set).

14. **[Medium | Conceptual] What are Priority and Votes?**
    - **Answer:** `priority` influences the likelihood that a member is elected Primary (`0` means it cannot become Primary; higher value means stronger preference). `votes` determines whether a member participates in elections (`0` means it does not vote; a voting member normally has `1` vote; max 7 voting members in a replica set).

15. **[Easy | Scenario / Comparison] What is the difference between Replication and Sharding?**
    - **Answer:** **Replication** maintains copies of the same dataset across Primary/Secondary members for availability, redundancy, and fault tolerance. **Sharding** distributes portions of a dataset across multiple shards (with `mongos` routers and config servers) for horizontal scaling of large datasets and workloads. Both are commonly used together in production sharded clusters.

16. **[Easy | Conceptual] Is replication a replacement for database backups?**
    - **Answer:** No. Accidental deletes and unwanted updates also replicate to other members.

17. **[Medium | Practical / Code] Which commands can you run in `mongosh` to inspect replica set status, configuration, Primary status, and replication lag / oplog info?**
    - **Answer:**
      - `rs.status()` (inspect `set`, `members`, `stateStr`, `health`, and `optimeDate` for lag)
      - `rs.conf()` (replica set configuration, priorities, votes)
      - `db.hello()` (check `isWritablePrimary: true`)
      - `rs.printReplicationInfo()` (Primary oplog window) and `rs.printSecondaryReplicationInfo()` (Secondary lag)
      - `use local; db.oplog.rs.find().sort({ $natural: -1 }).limit(5)`

18. **[Medium | Scenario / Comparison] How does a Stale Read happen when using `ReadPreference.SECONDARY`?**
    - **Answer:** Because replication is asynchronous, a Secondary may lag behind the Primary. If a user updates data on the Primary and immediately reads from a Secondary before the oplog entry is applied there, the application can receive old (stale) data.

19. **[Easy | Scenario / Comparison] How do Transactions and Replication solve different problems?**
    - **Answer:** Transactions ensure multiple database operations succeed together (atomicity and consistency across multi-document operations using sessions and commit/abort). Replication maintains copies of data across servers (availability and redundancy using Primary, Secondary, and oplog).

---

## Lesson 37: MongoDB Sharding
Source: [`37_MongoDB Sharding.md`](./4_Advanced%20MongoDB/37_MongoDB%20Sharding.md)

1. **[Easy | Conceptual] What is sharding in MongoDB?**
   - **Answer:** Sharding is a technique used to distribute a large dataset across multiple servers to support horizontal scaling.

2. **[Easy | Conceptual] What is a Shard?**
   - **Answer:** A Shard is an individual server or replica set (in production, generally a Replica Set) that stores a portion of the data in a sharded collection.

3. **[Easy | Conceptual] What is a Shard Key?**
   - **Answer:** A shard key is a field or combination of fields used by MongoDB to distribute documents across Shards.

4. **[Easy | Conceptual] What is `mongos`?**
   - **Answer:** `mongos` is the query router that receives application requests and checks shard-key metadata to route requests to the appropriate Shard(s).

5. **[Easy | Conceptual] What are Config Servers?**
   - **Answer:** Config Servers (configured as a replica set in production) store metadata about the sharded cluster, including shard information, shard-key ranges, and chunk distribution.

6. **[Easy | Conceptual] What are Chunks?**
   - **Answer:** Chunks are logical ranges of shard-key values (not a fixed number of documents) used to organize, balance, and migrate sharded data across Shards.

7. **[Easy | Conceptual] What is the Balancer?**
   - **Answer:** The Balancer is a background process that manages chunk distribution across Shards via chunk migration to maintain a balanced distribution of data.

8. **[Medium | Scenario / Comparison] What is the difference between ranged and hashed sharding?**
   - **Answer:** **Ranged sharding** (`{ customerId: 1 }`) distributes data according to shard-key value ranges—efficient for range queries, but sequential/increasing keys can concentrate writes on one Shard. **Hashed sharding** (`{ customerId: "hashed" }`) distributes data using hash values—distributes sequential values more evenly and reduces write hotspots, but range queries on the original field are less efficient.

9. **[Medium | Conceptual] What is scatter-gather querying?**
   - **Answer:** It occurs when a query lacks sufficient shard-key information (e.g., querying by `city` when `customerId` is the shard key), forcing `mongos` to send the query to multiple/all Shards and combine the results, which increases network work and latency.

10. **[Easy | Scenario / Comparison] Can we use replication and sharding together?**
    - **Answer:** Yes. Replication provides availability and fault tolerance (each Shard and Config Server is generally a Replica Set), while sharding provides horizontal scalability.

11. **[Easy | Conceptual] Can we shard a standalone MongoDB server?**
    - **Answer:** No. Sharding requires a properly configured sharded cluster (Config Server replica set, multiple Shards, and `mongos` router).

12. **[Medium | Conceptual] What happens if we choose a poor shard key?**
    - **Answer:** A poor shard key (such as low-cardinality `status`) can cause uneven data distribution, write hotspots on a single shard, and inefficient queries. Changing a shard key later can require a resharding operation.

13. **[Medium | Conceptual] What four factors should you consider when selecting a good Shard Key?**
    - **Answer:** 1) **Cardinality** (enough distinct values), 2) **Distribution** (even spread across Shards), 3) **Query Patterns** (commonly used in queries for targeted routing), and 4) **Write Distribution** (avoid concentrating all writes on one Shard).

14. **[Medium | Practical / Code] What are the shell steps to shard `ecommerce.customers` using ranged sharding on `customerId` (after connecting to `mongos`)?**
    - **Answer:**
      ```javascript
      use ecommerce
      sh.enableSharding("ecommerce")
      db.customers.createIndex({ customerId: 1 })
      sh.shardCollection("ecommerce.customers", { customerId: 1 })
      ```
      Use `sh.status()` or `db.adminCommand({ listShards: 1 })` to inspect cluster status.

15. **[Medium | Conceptual] What are Zones in MongoDB Sharding, and what is an important caveat about them?**
    - **Answer:** Zones associate specific shard-key ranges with selected Shards (and the Balancer respects zone boundaries), useful for geographic or operational placement (e.g., India/US/Europe customers). Caveat: a zone does not automatically guarantee legal data residency or compliance.

16. **[Hard | Conceptual] What restriction generally applies to unique indexes on sharded collections?**
    - **Answer:** In general, a unique index on a sharded collection must include the shard key as a prefix, subject to MongoDB's specific rules and version.

---

## Lesson 38: MongoDB Performance Optimization
Source: [`38_MongoDB Performance Optimization.md`](./4_Advanced%20MongoDB/38_MongoDB%20Performance%20Optimization.md)

1. **[Easy | Conceptual] What is MongoDB performance optimization?**
   - **Answer:** Improving how efficiently MongoDB handles database operations—reducing query execution time, unnecessary document scanning, and CPU/memory usage while improving read/write performance and concurrency.

2. **[Easy | Scenario / Comparison] What is the difference between `COLLSCAN` and `IXSCAN`?**
   - **Answer:** `COLLSCAN` (Collection Scan) scans collection documents without requiring an index (slow for large collections, though potentially efficient when returning a large percentage of a collection). `IXSCAN` (Index Scan) scans index entries to locate matching documents (requires a suitable index and is often faster for selective queries).

3. **[Medium | Practical / Code] What is `explain("executionStats")`?**
   - **Answer:** A method chained to a query (`db.customers.find(...).explain("executionStats")`) that shows how MongoDB executes the query, including `winningPlan`, `stage`, `totalDocsExamined`, `totalKeysExamined`, `nReturned`, and `executionTimeMillis`.

4. **[Medium | Conceptual] What is the purpose of `totalDocsExamined`?**
   - **Answer:** It reports the number of documents MongoDB examined to execute the query (helping compare against `nReturned` and `totalKeysExamined`—for example, examining 1,000,000 docs to return 1 vs. 1 doc with an index).

5. **[Easy | Conceptual] Why should we avoid creating too many indexes?**
   - **Answer:** Every index consumes disk space and memory, and adds overhead to insert, update, and delete operations. Indexes should be created based on actual application query patterns.

6. **[Medium | Conceptual] What is a compound index?**
   - **Answer:** An index containing multiple fields (e.g., `{ customerId: 1, status: 1 }`). Field order matters: `{ customerId: 1, status: 1 }` can support queries on `customerId` alone or `customerId` + `status`, but generally cannot efficiently support a query using only `status`.

7. **[Easy | Conceptual] Why is projection useful?**
   - **Answer:** Projection retrieves only the required fields (e.g., `{ name: 1, email: 1, _id: 0 }`), reducing data transferred, network usage, and response size. (Projection does not replace authorization or access control.)

8. **[Medium | Practical / Code] What is cursor-based pagination?**
   - **Answer:** Range-based/cursor-based pagination retrieves the next page using an indexed boundary value from the previous page (e.g., `db.products.find({ _id: { $gt: lastId } }).sort({ _id: 1 }).limit(10)`), avoiding the performance problem of large `skip()` values where MongoDB must scan and discard many earlier results.

9. **[Medium | Conceptual] How do you optimize aggregation pipelines?**
   - **Answer:** 1) Place `$match` early to reduce documents passed to later stages; 2) Create indexes for filtered fields; 3) Avoid unnecessary `$lookup` stages and index the foreign collection's joined field; 4) Avoid unnecessary `$unwind` on large arrays.

10. **[Medium | Conceptual] Why should we avoid unbounded arrays?**
    - **Answer:** Unbounded arrays keep growing without a practical limit, causing larger document reads/writes, increased memory usage, and risk hitting MongoDB's **16 MiB** maximum BSON document size limit. Instead, store growing child records (like notifications) in a separate collection with an index (e.g., `{ userId: 1, createdAt: -1 }`).

11. **[Easy | Conceptual] What is connection pooling?**
    - **Answer:** Maintaining reusable database connections (configured via `maxPoolSize`, `minPoolSize`, `maxConnecting`, `waitQueueTimeoutMS` on a reused `MongoClient`) instead of creating a new connection/client for every API request.

12. **[Medium | Scenario / Comparison] What is the difference between read concern and write concern?**
    - **Answer:** **Read Concern** (e.g., `readConcern("majority")`) controls consistency and isolation guarantees for data returned by read operations. **Write Concern** (e.g., `writeConcern: { w: "majority" }`) controls the acknowledgement level required before a write operation is reported successful. Higher guarantees can add latency.

13. **[Medium | Conceptual] How can Redis improve MongoDB performance?**
    - **Answer:** Using a **Cache-Aside** pattern, Redis temporarily stores frequently accessed data with an expiry time. If data exists in Redis (cache hit), Node.js returns it without hitting MongoDB; only on a cache miss does it query MongoDB and populate Redis—reducing repeated queries, response time, and DB workload. (Cache expiry and invalidation must be managed when original data changes.)

14. **[Medium | Practical / Code] How do you identify slow queries?**
    - **Answer:** Use MongoDB's slow query profiler (`db.setProfilingLevel(1, { slowms: 100 })` and inspect `db.system.profile.find().sort({ ts: -1 }).limit(10)`, disabling with `db.setProfilingLevel(0)` when done—noting profiling adds overhead and can record sensitive query details), plus monitoring tools like `db.currentOp()`, `db.serverStatus()`, `db.stats()`, `db.<coll>.stats()`, and `explain("executionStats")`.

15. **[Medium | Conceptual] When should we consider sharding?**
    - **Answer:** Only when needed to distribute large datasets and workloads across servers—after first identifying the actual performance bottleneck, because well-designed queries, suitable indexes, efficient pagination, connection pooling, and caching can solve many performance problems without sharding.

16. **[Medium | Practical / Code] Why does `db.products.find({}).skip(500000).limit(10)` perform poorly, and how would you rewrite it using `_id`-based cursor pagination?**
    - **Answer:** With large `skip()`, MongoDB may need to scan and discard 500,000 earlier results. Rewrite using the last seen `_id`:
      ```javascript
      db.products.find({
          _id: { $gt: ObjectId("674abc123456789012345678") }
      }).sort({ _id: 1 }).limit(10);
      ```

17. **[Easy | Practical / Code] In a Node.js `MongoClient`, what do `maxPoolSize`, `minPoolSize`, `maxConnecting`, and `waitQueueTimeoutMS` control?**
    - **Answer:** `maxPoolSize`: max connections in the pool; `minPoolSize`: min connections to maintain; `maxConnecting`: max connections being established concurrently; `waitQueueTimeoutMS`: max time an operation waits for a connection.

18. **[Medium | Scenario / Comparison] Is `IXSCAN` always faster than `COLLSCAN`?**
    - **Answer:** No. `IXSCAN` is not automatically faster for every query; a `COLLSCAN` can be more efficient when a query returns a large percentage of the collection.


---

# Phase 5: MongoDB with Node.js & Mongoose (Lessons 39–49)

## Lesson 39: MongoDB Node.js Driver
Source: [`39_MongoDB Node.js Driver.md`](./5_MongoDB%20with%20Node.js/39_MongoDB%20Node.js%20Driver.md)

1. **[Easy | Conceptual] What is the MongoDB Node.js Driver?**
   - **Answer:** It is the official library (`mongodb`) that allows Node.js applications to communicate directly with MongoDB to connect, create databases/collections, perform CRUD operations, execute aggregation pipelines, manage transactions, and create indexes.

2. **[Easy | Scenario / Comparison] What is the difference between MongoDB Driver and Mongoose?**
   - **Answer:** The MongoDB Native Driver is the official library providing direct database operations, more control, flexible document handling, and application-level validation managed by the developer. Mongoose is an ODM library built on top of the MongoDB Driver that provides schemas, models, additional structure, and built-in schema validation.

3. **[Easy | Conceptual] What is `MongoClient`?**
   - **Answer:** `MongoClient` (`new MongoClient(uri)`) represents the connection manager for MongoDB. It manages connections (and connection pooling) and provides access to databases (`client.db("...")`).

4. **[Easy | Practical / Code] What is the purpose of `client.connect()`?**
   - **Answer:** It establishes the connection from the Node.js application to the MongoDB server.

5. **[Easy | Scenario / Comparison] What is the difference between `find()` and `findOne()`?**
   - **Answer:** `find()` queries multiple documents and returns a cursor (requiring `.toArray()` to collect results into a JavaScript array), whereas `findOne()` returns a single matching document directly.

6. **[Medium | Conceptual] Why does `find()` return a cursor?**
   - **Answer:** In the MongoDB Driver, `find()` returns a cursor representing the query results rather than loading all results into an array immediately; `.toArray()` is called to collect the cursor results into a JavaScript array.

7. **[Easy | Practical / Code] What is the purpose of `toArray()`?**
   - **Answer:** `toArray()` collects the cursor results returned by `find()` into a JavaScript array.

8. **[Medium | Conceptual] What is connection pooling?**
   - **Answer:** Connection pooling maintains reusable database connections so multiple operations and requests can share available connections efficiently instead of creating a new connection for every request.

9. **[Medium | Scenario / Comparison] Why should we reuse `MongoClient`?**
   - **Answer:** Creating and closing a new `MongoClient` for every API request creates unnecessary overhead (e.g., when 1,000 users access an app). Reusing a single `MongoClient` reuses its connection pool efficiently.

10. **[Easy | Scenario / Comparison] What is the difference between `insertOne()` and `insertMany()`?**
    - **Answer:** `insertOne()` inserts a single document (returning `acknowledged` and `insertedId`), whereas `insertMany()` inserts an array of multiple documents (returning `insertedIds`).

11. **[Medium | Practical / Code] How do you update a document using the MongoDB Driver?**
    - **Answer:** Call `collection.updateOne(filter, update)` (e.g., `{ name: "Arun" }, { $set: { salary: 50000 } }`) or `updateMany()` (e.g., using `$inc`). Both return `matchedCount`, `modifiedCount`, `upsertedCount`, and `upsertedId`.

12. **[Medium | Practical / Code] How do you convert a string ID into an `ObjectId`?**
    - **Answer:** Import `{ ObjectId }` from `"mongodb"`, validate the string with `ObjectId.isValid(req.params.id)`, and convert it with `new ObjectId(req.params.id)`.

13. **[Hard | Practical / Code] Does Lesson 39 cover Driver-level transactions or defer them?**
    - **Answer:** Lesson 39 notes in Section 1 that the driver can manage transactions, while full session-based transaction code is covered in Lesson 35 (`session.withTransaction`) and Lesson 49 (Mongoose transactions).

14. **[Medium | Practical / Code] How do you handle MongoDB connection failures?**
    - **Answer:** Wrap `await client.connect()` in `try...catch` to log errors, exit startup failures (`process.exit(1)`), and handle `SIGINT`/`SIGTERM` shutdown signals to call `await client.close()`.

15. **[Medium | Practical / Code] How do you project specific fields and exclude `_id` using `find()` in the MongoDB Native Driver?**
    - **Answer:** Pass a `projection` object in the options argument:
      ```javascript
      await employees.find({}, { projection: { name: 1, department: 1, _id: 0 } }).toArray();
      ```

16. **[Easy | Scenario / Comparison] How do MongoDB Node.js Driver objects and methods map to PostgreSQL (`pg`)?**
    - **Answer:** `MongoClient` <-> `Pool`/client connection management; Collection methods <-> `pool.query()`; Database <-> Database; Collection <-> Table; Document <-> Row; Field <-> Column; `insertOne()` <-> `INSERT INTO`; `find()` <-> `SELECT`; `updateOne()` <-> `UPDATE`; `deleteOne()` <-> `DELETE`.

17. **[Medium | Practical / Code] What validation should you perform before calling `new ObjectId(req.params.id)` in an Express route?**
    - **Answer:** Check `if (!ObjectId.isValid(req.params.id))` and return HTTP `400` (`{ message: "Invalid employee ID" }`) before instantiating `new ObjectId(...)`.

18. **[Easy | Conceptual] What result fields are returned by `updateOne()`/`updateMany()` and `deleteOne()`/`deleteMany()`?**
    - **Answer:** Update methods return `matchedCount`, `modifiedCount`, `upsertedCount`, and `upsertedId`. Delete methods return `deletedCount`.

---

## Lesson 40: Mongoose Introduction
Source: [`40_Mongoose Introduction.md`](./5_MongoDB%20with%20Node.js/40_Mongoose%20Introduction.md)

1. **[Easy | Conceptual] What is Mongoose?**
   - **Answer:** Mongoose is an ODM (Object Data Modeling) library for MongoDB and Node.js that provides a structured way to interact with MongoDB using JavaScript objects (connections, schemas, models, validation, CRUD, relationships, middleware/hooks).

2. **[Easy | Conceptual] What is ODM?**
   - **Answer:** ODM stands for **Object Data Modeling**.

3. **[Easy | Scenario / Comparison] What is the difference between Mongoose and the MongoDB Native Driver?**
   - **Answer:** The native driver communicates directly with MongoDB without a Mongoose-style schema/model layer, offers more direct control over collections/documents, and requires validation to be implemented separately or via MongoDB validation. Mongoose uses the driver internally and adds schemas, models, built-in validation, and structured model-based operations.

4. **[Easy | Conceptual] Does Mongoose replace MongoDB?**
   - **Answer:** No. MongoDB remains the database; Mongoose is a library that helps Node.js applications interact with it.

5. **[Easy | Conceptual] Does Mongoose use the MongoDB Driver internally?**
   - **Answer:** Yes. Mongoose internally uses the MongoDB Node.js Driver to communicate with MongoDB.

6. **[Easy | Conceptual] What is a Mongoose Schema?**
   - **Answer:** A Schema defines the document structure and validation rules (data types, required fields, etc.).

7. **[Easy | Conceptual] What is a Mongoose Model?**
   - **Answer:** A Model (created via `mongoose.model("Employee", employeeSchema)`) provides methods to interact with a MongoDB collection.

8. **[Easy | Conceptual] What is a Mongoose Document?**
   - **Answer:** A Document is an individual record created using a model (e.g., `new Employee({ ... })`).

9. **[Easy | Practical / Code] What is the purpose of `mongoose.connect()`?**
   - **Answer:** It connects Mongoose to MongoDB via a URI (e.g., `"mongodb://localhost:27017/company"`) and manages the underlying MongoDB connection pool.

10. **[Medium | Practical / Code] How do you check the MongoDB connection status in Mongoose?**
    - **Answer:** Read `mongoose.connection.readyState` (`0` = Disconnected, `1` = Connected, `2` = Connecting, `3` = Disconnecting) and attach event listeners via `mongoose.connection.on("connected" | "disconnected" | "error", ...)`.

11. **[Easy | Conceptual] What happens internally when you create `new Employee(...)` and call `await employee.save()`?**
    - **Answer:** 1) Connect to MongoDB, 2) Create an Employee document, 3) Validate it against the schema, 4) Save it into MongoDB, 5) Return the saved document.

12. **[Medium | Scenario / Comparison] How do Mongoose concepts map to PostgreSQL with Sequelize?**
    - **Answer:** Sequelize <-> Mongoose; Model <-> Model; Data types & model definition <-> Schema; Instance <-> Document; Table <-> Collection; Row <-> Document; Associations <-> References and population; Hooks <-> Middleware.

13. **[Easy | Practical / Code] What are the four parts of the connection URL `mongodb://localhost:27017/company`?**
    - **Answer:** `mongodb://` (connection protocol), `localhost` (database server address), `27017` (default MongoDB port), `company` (database name).

14. **[Medium | Scenario / Comparison] Why is Mongoose helpful when receiving unvalidated frontend JSON like `{ age: "twenty-five", email: "invalid-email" }`?**
    - **Answer:** Without application-level or database-level validation, the native driver can store inconsistent structures and types. Mongoose validates documents against schema rules (type, required, defaults, custom validation) before saving.

---

## Lesson 41: Mongoose Schema
Source: [`41_Mongoose Schema.md`](./5_MongoDB%20with%20Node.js/41_Mongoose%20Schema.md)

1. **[Easy | Conceptual] What is a Mongoose Schema?**
   - **Answer:** A Mongoose Schema defines the structure, data types, default values, and validation rules for documents in a MongoDB collection.

2. **[Easy | Conceptual] Why do we need schemas in Mongoose?**
   - **Answer:** To prevent inconsistent document structures and data types by providing schema definition, data type validation, required field validation, default values, custom validation, and model-based operations.

3. **[Easy | Conceptual] What are the different schema data types?**
   - **Answer:** `String`, `Number`, `Boolean`, `Date`, `ObjectId` (`mongoose.Schema.Types.ObjectId`), `Array` (e.g., `[String]`), `Mixed` (`mongoose.Schema.Types.Mixed`), and `Buffer`.

4. **[Easy | Scenario / Comparison] What is the difference between `required` and `default`?**
   - **Answer:** `required` makes a field mandatory during validation; `default` provides a fallback value when the field is not supplied.

5. **[Easy | Conceptual] What is the purpose of `enum`?**
   - **Answer:** `enum` restricts a field to a predefined list of allowed values (e.g., `["IT", "HR", "Finance", "Sales"]`), failing validation for any other value.

6. **[Easy | Scenario / Comparison] What is the difference between `min` and `minlength`?**
   - **Answer:** `min` (and `max`) validates numeric bounds; `minlength` (and `maxlength`) validates string length.

7. **[Easy | Practical / Code] What is the purpose of `trim` and `lowercase`?**
   - **Answer:** `trim: true` removes leading and trailing whitespace from a string; `lowercase: true` converts the string to lowercase.

8. **[Medium | Scenario / Comparison] What is the difference between `unique` and `required`?**
   - **Answer:** `required: true` is a Mongoose validator ensuring a value is present. `unique: true` creates a MongoDB unique index to prevent duplicate values across documents; `unique: true` does not replace `required: true`.

9. **[Medium | Conceptual] Is `unique` a Mongoose validator?**
   - **Answer:** No. `unique: true` instructs Mongoose to create a MongoDB unique index; duplicate key errors must be handled separately.

10. **[Easy | Practical / Code] What are Mongoose timestamps?**
    - **Answer:** Passing `{ timestamps: true }` as a schema option automatically manages `createdAt` and `updatedAt` fields on documents.

11. **[Medium | Conceptual] What is type casting?**
    - **Answer:** Mongoose's automatic attempt to convert input values into the schema's declared data type (e.g., `"25"` converted into the number `25`).

12. **[Medium | Scenario / Comparison] What is the difference between type casting and validation?**
    - **Answer:** Type casting converts values into expected types (producing `CastError` if conversion fails, e.g., `"twenty-five"` for `Number`). Validation checks whether values satisfy schema rules like `min` and `max` (producing `ValidationError` on failure).

13. **[Easy | Practical / Code] How do you define nested objects in a schema?**
    - **Answer:** Nest an object definition inside the schema:
      ```javascript
      address: { city: String, state: String, country: String }
      ```

14. **[Easy | Practical / Code] How do you define arrays of objects?**
    - **Answer:** Wrap the sub-object schema inside array brackets:
      ```javascript
      projects: [{ name: String, technology: String, duration: Number }]
      ```

15. **[Medium | Conceptual] What is the `__v` field?**
    - **Answer:** `__v` is the default version key added by Mongoose for document versioning and concurrency control. It can be disabled with `{ versionKey: false }`.

16. **[Hard | Scenario / Comparison] What is the difference between Mongoose validation and MongoDB schema validation?**
    - **Answer:** Mongoose schemas only enforce rules for writes made through Mongoose in the application—not direct writes via Compass, `mongosh`, or other apps. MongoDB collection-level schema validation enforces rules across the entire database.

17. **[Medium | Conceptual] What does `immutable: true` do, and what is its limitation?**
    - **Answer:** It prevents a field (such as `employeeCode`) from being changed through normal Mongoose operations after creation, though it is an application-level rule rather than a security boundary against direct database writes.

18. **[Easy | Practical / Code] How do you override the MongoDB collection name at the schema level?**
    - **Answer:** Pass `{ collection: "employees" }` in the schema options object (second argument to `new mongoose.Schema(...)`).

19. **[Medium | Scenario / Comparison] How does Mongoose Schema validation compare to Pydantic?**
    - **Answer:** Mongoose defines rules in a `Schema` (`required`, `min`/`max`, `enum`, `match`, type casting) to validate Mongoose document operations; Pydantic defines rules in a `BaseModel` (`Field(ge=..., le=...)`, Python `Enum`/`Literal`, pattern validation) to validate Python input/output data.

20. **[Hard | Practical / Code] What testing caveats should you watch for with Mongoose unique indexes and update validation?**
    - **Answer:** Update operations do not run update validators by default (`{ runValidators: true }` is needed), and unique index creation can be asynchronous (ensure the index exists before testing duplicate values, and resolve existing duplicates before creating a unique index).

---

## Lesson 42: Mongoose Models
Source: [`42_Mongoose Models.md`](./5_MongoDB%20with%20Node.js/42_Mongoose%20Models.md)

1. **[Easy | Conceptual] What is a Mongoose Model?**
   - **Answer:** A Mongoose Model is a JavaScript class created from a Schema. It provides methods to perform database operations.

2. **[Easy | Scenario / Comparison] What is the difference between Schema and Model?**
   - **Answer:** Schema defines the structure and validation rules. Model provides methods to interact with the MongoDB collection.

3. **[Easy | Conceptual] What is a Document in Mongoose?**
   - **Answer:** A document represents an individual record in a MongoDB collection.

4. **[Easy | Scenario / Comparison] What is the difference between `create()` and `save()`?**
   - **Answer:** `create()` creates and saves a document in one step (called on the Model). `save()` is called on an existing document instance (allowing modification before saving).

5. **[Medium | Conceptual] What does `find()` return?**
   - **Answer:** It returns a Mongoose Query object, not an array immediately. After execution (`await` or `.exec()`), it gives an array of matching documents.

6. **[Medium | Scenario / Comparison] What is the difference between `findByIdAndUpdate()` and `updateOne()`?**
   - **Answer:** `updateOne()` returns update-result information. `findByIdAndUpdate()` can return the updated document when configured with `new: true`.

7. **[Easy | Conceptual] How does Mongoose determine collection names?**
   - **Answer:** It generally converts the model name into a lowercase plural collection name (e.g., `Employee` -> `employees`, `Category` -> `categories`). A custom collection name can also be passed explicitly as the third argument to `mongoose.model()`.

8. **[Medium | Practical / Code] What is the purpose of `runValidators`?**
   - **Answer:** It enables schema validation for supported update operations, since update validators are not enabled by default.

9. **[Easy | Scenario / Comparison] What is the difference between Model methods and Document methods in Mongoose?**
   - **Answer:** Model methods (e.g., `Employee.find()`, `Employee.create()`, `Employee.updateMany()`, `Employee.countDocuments()`) are called on the Model class for collection-level operations. Document methods (e.g., `employee.save()`, `employee.validate()`, `employee.toObject()`, `employee.toJSON()`, `employee.deleteOne()`) are called on an individual document instance.

10. **[Medium | Practical / Code] How would you query the top 5 `"IT"` employees by highest salary using Query chaining?**
    - **Answer:**
      ```javascript
      const employees = await Employee.find({ department: "IT" })
          .sort({ salary: -1 })
          .limit(5)
          .exec();
      ```

11. **[Easy | Practical / Code] How do you specify a custom collection name when compiling a model?**
    - **Answer:** Pass the collection name as the third argument:
      ```javascript
      const Employee = mongoose.model("Employee", employeeSchema, "company_employees");
      ```

12. **[Easy | Scenario / Comparison] How does Mongoose compare with Sequelize?**
    - **Answer:** Mongoose is an ODM for MongoDB using Schemas and Models, storing BSON documents and supporting embedded documents. Sequelize is an ORM for relational databases using Models and associations, storing relational rows across tables and relationships.

---

## Lesson 43: Mongoose CRUD Operations
Source: [`43_Mongoose CRUD Operations.md`](./5_MongoDB%20with%20Node.js/43_Mongoose%20CRUD%20Operations.md)

1. **[Easy | Conceptual] What are CRUD operations in Mongoose?**
   - **Answer:** The four basic database operations: Create (`create()`), Read (`find()`, `findById()`), Update (`findByIdAndUpdate()`), and Delete (`findByIdAndDelete()`).

2. **[Easy | Scenario / Comparison] What is the difference between `find()` and `findOne()`?**
   - **Answer:** `find()` returns all matching documents as an array, while `findOne()` returns the first matching document or `null`.

3. **[Easy | Scenario / Comparison] What is the difference between `findById()` and `findOne()`?**
   - **Answer:** `findById()` finds a document by `_id`, whereas `findOne()` finds the first document matching any provided filter (e.g., `{ email: req.params.email }`).

4. **[Medium | Practical / Code] What does `findByIdAndUpdate()` return?**
   - **Answer:** With `{ new: true }`, it returns the updated document (unlike `updateOne()`, which only returns update-result information).

5. **[Medium | Practical / Code] Why do we use `runValidators: true`?**
   - **Answer:** To ensure applicable schema validators run during update operations such as `findByIdAndUpdate()`.

6. **[Easy | Scenario / Comparison] What is the difference between PUT and PATCH?**
   - **Answer:** `PUT` is intended for full resource replacement where the client sends the complete resource representation; `PATCH` is intended for partial updates where the client sends only the fields to change.

7. **[Medium | Practical / Code] How do you implement pagination in MongoDB?**
   - **Answer:** Use `.skip((page - 1) * limit).limit(limit)` (`skip = (page - 1) * limit`). Note that for large datasets, cursor-based pagination is often more efficient than large `skip` values.

8. **[Easy | Practical / Code] How do you filter documents using Mongoose?**
   - **Answer:** Pass a filter object to `find()`, such as `Employee.find({ department: "IT" })` or range filters like `Employee.find({ salary: { $gte: 30000, $lte: 70000 } })`.

9. **[Medium | Practical / Code] How do you handle duplicate key errors?**
   - **Answer:** Detect MongoDB duplicate key errors by checking error code `11000` and returning an HTTP `409` Conflict status.

10. **[Medium | Scenario / Comparison] What is the difference between `deleteOne()` and `findByIdAndDelete()`?**
    - **Answer:** `deleteOne()` deletes the first matching document for a filter and returns delete-result information. `findByIdAndDelete()` deletes a document by `_id` and returns the deleted document or `null` if none matched.

11. **[Medium | Scenario / Comparison] Why must `router.get("/email/:email", ...)` be placed before `router.get("/:id", ...)` in Express?**
    - **Answer:** Placing `/email/:email` before `/:id` prevents Express from matching `"email"` routes against `/:id` and treating the parameter as an ID.

12. **[Easy | Conceptual] What HTTP status codes are used for common CRUD API error scenarios?**
    - **Answer:** Validation error -> `400`; Invalid ObjectId -> `400`; Document not found -> `404`; Duplicate key (`11000`) -> `409`; Database failure -> `500`.

13. **[Easy | Practical / Code] How do you sort results in ascending vs. descending order in Mongoose?**
    - **Answer:** Chain `.sort({ salary: 1 })` for ascending order or `.sort({ salary: -1 })` for descending order.

14. **[Easy | Practical / Code] How do you handle a missing document after `findById()` in a REST controller?**
    - **Answer:** Check `if (!employee) { return res.status(404).json({ message: "Employee not found" }); }`.

---

## Lesson 44: Mongoose Validation
Source: [`44_Mongoose Validation.md`](./5_MongoDB%20with%20Node.js/44_Mongoose%20Validation.md)

1. **[Easy | Conceptual] What is Mongoose validation?**
   - **Answer:** It checks whether document data satisfies the validation rules defined in a Mongoose Schema before saving or updating a document.

2. **[Easy | Scenario / Comparison] What is the difference between `required` and `enum`?**
   - **Answer:** `required` ensures that a field has a value. `enum` restricts the field to predefined values.

3. **[Easy | Scenario / Comparison] What is the difference between `min` and `minlength`?**
   - **Answer:** `min` validates numeric values. `minlength` validates string length.

4. **[Medium | Practical / Code] How do you implement custom validation?**
   - **Answer:** Using the `validate` property with a custom `validator` function that returns `true` or `false` (along with a `message`).

5. **[Medium | Conceptual] What is asynchronous validation?**
   - **Answer:** Validation that performs asynchronous work, such as checking whether a value already exists in the database.

6. **[Medium | Practical / Code] Why do we use `runValidators`?**
   - **Answer:** It enables schema validators for supported update operations (`findByIdAndUpdate()`, `updateOne()`, `updateMany()`), which are disabled by default.

7. **[Medium | Scenario / Comparison] What is the difference between `validate()` and `validateSync()`?**
   - **Answer:** `validate()` is asynchronous, returns a Promise, and supports async validators. `validateSync()` is synchronous, returns a validation error or `undefined`, and does not execute async validators.

8. **[Medium | Conceptual] Is `unique` a validator in Mongoose?**
   - **Answer:** No. It is an index declaration that creates a MongoDB unique index.

9. **[Hard | Scenario / Comparison] Does Mongoose validation protect writes from MongoDB Compass?**
   - **Answer:** No. Mongoose validation applies to writes performed through Mongoose. Use MongoDB collection-level validation for database-level protection.

10. **[Easy | Conceptual] What happens when validation fails?**
    - **Answer:** Mongoose throws a `ValidationError`, and the document is not saved.

11. **[Hard | Scenario / Comparison] Why cannot an async custom validator guarantee field uniqueness by itself, and what should be used instead?**
    - **Answer:** Two concurrent requests can check the database simultaneously, both see no existing document, and both pass validation. A MongoDB unique index (`schema.index({ employeeCode: 1 }, { unique: true })`) protects against concurrent duplicate inserts.

12. **[Medium | Practical / Code] Why should you avoid arrow functions for custom validators that need document context?**
    - **Answer:** Arrow functions do not have their own `this` binding; use a normal `function(value)` when you need access to the document via `this`.

13. **[Medium | Practical / Code] How can you iterate over and extract individual field error messages from a `ValidationError`?**
    - **Answer:** Check `error.name === "ValidationError"` and iterate `for (const field in error.errors)` accessing `error.errors[field].message`.

14. **[Medium | Conceptual] How does validation behavior differ between `save()`/`create()` and update methods even with `runValidators: true`?**
    - **Answer:** `document.save()` and `Model.create()` run validation by default across the document. Update methods (`findByIdAndUpdate()`, `updateOne()`, `updateMany()`) disable validation by default, and when enabled with `runValidators: true` they generally validate only the updated paths and differ from full document validation.

---

## Lesson 45: Mongoose Middleware / Hooks
Source: [`45_Mongoose Middleware or Hooks.md`](./5_MongoDB%20with%20Node.js/45_Mongoose%20Middleware%20or%20Hooks.md)

1. **[Easy | Conceptual] What is Mongoose Middleware?**
   - **Answer:** Mongoose middleware (also called Mongoose Hooks) is a function that executes automatically before or after a specific Mongoose operation.

2. **[Easy | Scenario / Comparison] What is the difference between `pre` and `post` middleware?**
   - **Answer:** `pre()` executes before an operation, while `post()` executes after the operation.

3. **[Easy | Conceptual] What are the types of Mongoose middleware?**
   - **Answer:** Document middleware, query middleware, model middleware, and aggregate middleware.

4. **[Easy | Conceptual] What is pre-save middleware?**
   - **Answer:** `pre("save")` executes before a document is saved to MongoDB.

5. **[Medium | Practical / Code] How can you hash a password automatically?**
   - **Answer:** Use `pre("save")` middleware with a password hashing library such as Argon2 (`argon2.hash(this.password)`), guarding with `if (!this.isModified("password")) return;`.

6. **[Easy | Conceptual] What is query middleware?**
   - **Answer:** Middleware that executes before or after query operations such as `find()`, `findOne()`, `findOneAndUpdate()`, `findOneAndDelete()`, `updateOne()`, `updateMany()`, `deleteOne()`, and `deleteMany()`.

7. **[Medium | Conceptual] What does `this` refer to in document middleware?**
   - **Answer:** It refers to the current Mongoose document.

8. **[Medium | Conceptual] What does `this` refer to in query middleware?**
   - **Answer:** It refers to the current Mongoose Query object (allowing calls like `this.where(...)`, `this.getFilter()`, `this.getUpdate()`).

9. **[Medium | Scenario / Comparison] Does `findByIdAndUpdate()` trigger pre-save middleware?**
   - **Answer:** No. It triggers the appropriate find-and-update query middleware, not document save middleware.

10. **[Medium | Practical / Code] Why should middleware be registered before `mongoose.model()`?**
    - **Answer:** Middleware should be registered before model compilation so the compiled model includes the hooks.

11. **[Medium | Scenario / Comparison] Does `insertMany()` trigger save middleware?**
    - **Answer:** No. It has its own model middleware hooks (`pre("insertMany")`, `post("insertMany")`) and does not run normal save middleware for each document.

12. **[Medium | Conceptual] What is aggregate middleware?**
    - **Answer:** Middleware (`pre("aggregate")`, `post("aggregate")`) that runs before or after aggregation operations and can inspect or modify the aggregation pipeline via `this.pipeline()` (e.g., `this.pipeline().unshift({ $match: { isActive: true } })`).

13. **[Medium | Conceptual] What is the complete middleware and validation execution order when saving a document?**
    - **Answer:** 1) `pre("validate")`, 2) Document validation, 3) `post("validate")`, 4) `pre("save")`, 5) MongoDB save operation, 6) `post("save")`.

14. **[Hard | Practical / Code] Why is `if (!this.isModified("password")) return;` essential in a `pre("save")` password-hashing hook?**
    - **Answer:** Without this check, updating another field (like `name`) and saving the document would re-hash the already-hashed password.

15. **[Medium | Practical / Code] How does Mongoose post error-handling middleware work, and what is its key limitation?**
    - **Answer:** Registered with `(error, doc, next)` (e.g., handling `error.code === 11000`), it can transform or forward errors via `next(...)`, but it cannot make a failed database operation successful.

16. **[Easy | Scenario / Comparison] How does Express middleware differ from Mongoose middleware?**
    - **Answer:** Express middleware works at the HTTP request/response level using `req`, `res`, and `next` (for auth, logging, CORS); Mongoose middleware works at the database operation level using document, query, or aggregation context (for hashing, query modification, and database hooks).

---

## Lesson 46: Mongoose Population
Source: [`46_Mongoose Population.md`](./5_MongoDB%20with%20Node.js/46_Mongoose%20Population.md)

1. **[Easy | Conceptual] What is Mongoose `populate()`?**
   - **Answer:** It is a Mongoose feature that replaces referenced document IDs (`ObjectId`s) with the actual documents from another collection.

2. **[Easy | Conceptual] Why do we use `populate()`?**
   - **Answer:** To retrieve related information without manually querying and combining each collection in application code.

3. **[Easy | Conceptual] What is the purpose of `ref`?**
   - **Answer:** It identifies the Mongoose model associated with a referenced `ObjectId` (and must match the registered model name).

4. **[Medium | Scenario / Comparison] What is the difference between `populate()` and `$lookup`?**
   - **Answer:** `populate()` is a Mongoose feature that retrieves referenced documents using additional database queries. `$lookup` is a MongoDB aggregation stage that combines collection data within an aggregation pipeline.

5. **[Easy | Practical / Code] How do you populate multiple references?**
   - **Answer:** Chain `.populate("user").populate("product")` or pass an array `.populate([{ path: "user", select: "name email" }, { path: "product", select: "name price" }])`.

6. **[Medium | Conceptual] What is nested population?**
   - **Answer:** Populating a referenced document that itself contains another reference, e.g., `.populate({ path: "orders", populate: { path: "product" } })`.

7. **[Hard | Conceptual] What is virtual populate?**
   - **Answer:** It retrieves related documents without storing an array of their `ObjectId`s in the parent document (defined via `schema.virtual("orders", { ref, localField, foreignField })`).

8. **[Medium | Scenario / Comparison] What happens if a referenced document does not exist?**
   - **Answer:** A single populated reference generally becomes `null` (and an array of populated references generally omits missing documents).

9. **[Easy | Practical / Code] Can we select specific fields while populating?**
   - **Answer:** Yes. Use the `select` option (e.g., `.populate("user", "name email")` to include or `.populate("user", "-email")` to exclude).

10. **[Medium | Scenario / Comparison] Does `populate()` work like a SQL JOIN internally?**
    - **Answer:** They have similar purposes, but they work differently. Mongoose generally uses additional database queries, whereas SQL JOIN is executed by the relational database engine.

11. **[Hard | Scenario / Comparison] When using `.populate({ path: "user", match: { name: "Arun" } })`, what happens to parent `Order` documents whose user does not match?**
    - **Answer:** The original orders are still returned, with `user: null` for non-matching users (`match` does not filter the parent orders). To filter orders based on user fields, use MongoDB aggregation with `$lookup` and `$match`.

12. **[Medium | Scenario / Comparison] Why should large applications avoid storing an array of child ObjectIds on a parent document, and what are the alternatives?**
    - **Answer:** An ever-growing array of IDs (e.g., `orders` on `User`) can become unbounded. Alternatives are storing `user` on each order and querying `Order.find({ user: userId })`, or using virtual populate.

13. **[Medium | Practical / Code] Which two schema options enable virtual populate fields to appear when converting documents to JSON or plain objects?**
    - **Answer:** `{ toJSON: { virtuals: true }, toObject: { virtuals: true } }`.

14. **[Medium | Practical / Code] What performance practices should be followed when using `populate()` in production?**
    - **Answer:** Select only required fields (avoiding sensitive fields like password hashes), avoid unnecessary deep population, paginate results (`.skip()`, `.limit()`), and index reference fields (`orderSchema.index({ user: 1 })`).

---

## Lesson 47: Mongoose Query Building
Source: [`47_Mongoose Query Building.md`](./5_MongoDB%20with%20Node.js/47_Mongoose%20Query%20Building.md)

1. **[Easy | Conceptual] What is Mongoose Query Building?**
   - **Answer:** Creating flexible MongoDB queries step by step using Mongoose methods and conditions to filter, combine conditions, select fields, sort, paginate, and search dynamically.

2. **[Medium | Scenario / Comparison] What is the difference between `await query` and `query.exec()`?**
   - **Answer:** Both execute the Query object and return matching documents. Mongoose queries are thenables (not normal `Promise` instances), so `await query` executes them directly, while `.exec()` explicitly executes the query (`await query.exec()`).

3. **[Easy | Conceptual] Does `find()` immediately execute the database query?**
   - **Answer:** No. `Employee.find(...)` returns a Mongoose Query object; the database query has not necessarily executed yet until executed via `await` or `.exec()`.

4. **[Easy | Practical / Code] What is the purpose of `.select()`?**
   - **Answer:** Projection—selecting only required fields (e.g., `.select("name email salary")`) or excluding fields (e.g., `.select("-password")`, `.select("name email -_id")`).

5. **[Easy | Scenario / Comparison] What is the difference between `.sort()` and `.limit()`?**
   - **Answer:** `.sort()` orders documents ascending (`1`) or descending (`-1`); `.limit()` restricts the maximum number of documents returned.

6. **[Medium | Conceptual] Why can large `skip()` values affect performance?**
   - **Answer:** Because MongoDB has to scan past all the skipped records. For large datasets, consider cursor-based or range-based pagination using an indexed field such as `_id`.

7. **[Medium | Scenario / Comparison] What is the difference between a Mongoose document and a lean object?**
   - **Answer:** A normal query returns full Mongoose Documents (supporting `.save()`, document methods, change tracking, virtuals/getters) with higher overhead. A `.lean()` query returns plain JavaScript objects (POJOs) without `.save()` or change tracking, reducing processing overhead for read-heavy APIs.

8. **[Medium | Scenario / Comparison] What is `countDocuments()` in Mongoose query building (and how does it relate to `estimatedDocumentCount()`)?**
   - **Answer:** `countDocuments()` counts documents matching a filter (equivalent to SQL `COUNT(*)`). Note: Lesson 47 specifically documents `countDocuments()` in its query helper list and leaves `estimatedDocumentCount()` as a review prompt.

9. **[Medium | Practical / Code] How do you build dynamic filters using Express query parameters?**
   - **Answer:** Start with `const filter = {}`, inspect allowed `req.query` fields one by one, validate and convert types (e.g., `Number(req.query.minSalary)` checked with `Number.isFinite()`, `req.query.isActive` checked against `["true", "false"]`), assign operators like `$gte`, and pass `filter` to `Employee.find(filter)`.

10. **[Hard | Scenario / Comparison] Why should we avoid passing `req.query` directly into `find()`?**
    - **Answer:** Untrusted `req.query` can allow arbitrary fields or MongoDB operators to be injected. Always build filters using an allowlist of permitted fields, validate values, convert types, control allowed operators, and escape user-provided regex input.

11. **[Easy | Practical / Code] What is the purpose of `.distinct()`?**
    - **Answer:** Returns an array of unique values for a field (e.g., `await Employee.distinct("department")`).

12. **[Medium | Practical / Code] What does `.exists()` return?**
    - **Answer:** Returns a minimal object containing `_id` if a matching document exists, or `null` if none exists—it does **not** return a Boolean.

13. **[Hard | Conceptual] What is cursor-based pagination?**
    - **Answer:** Retrieving pages using an indexed field boundary such as `_id` rather than large `.skip()` offsets, recommended for large datasets.

14. **[Medium | Conceptual] Why is `.lean()` useful for read-heavy APIs?**
    - **Answer:** It avoids constructing full Mongoose Document instances with change tracking and document methods, returning plain JavaScript objects with lower processing overhead when you only need to read and return data.

15. **[Medium | Practical / Code] What happens if you execute the same Mongoose Query object twice?**
    - **Answer:** A Mongoose query should generally be executed only once; re-executing it can produce a `"Query was already executed"` error.

16. **[Medium | Conceptual] What rules apply to `.select()` field mixing, and what caveat applies to `$ne` and `$nin`?**
    - **Answer:** In `.select()`, `_id` is included by default and inclusion/exclusion cannot normally be mixed except for `_id` (e.g., `"name email -_id"`). Separately, `$ne` and `$nin` can also match documents where the queried field is missing.

17. **[Medium | Practical / Code] How can you prevent inconsistent pagination ordering when sort values tie?**
    - **Answer:** Include a unique tie-breaker field such as `_id` in `.sort()` (e.g., `.sort({ _id: 1 })` or multi-field sorting).

18. **[Easy | Practical / Code] How do `.where()`, `.equals()`, and comparison builder methods compare to filter objects?**
    - **Answer:** Query builder methods (`.where("department").equals("IT").where("salary").gte(50000).where("age").lte(35)`, plus `.gt()`, `.lt()`, `.in()`, `.regex()`) are fluent alternatives to filter objects.

---

## Lesson 48: Mongoose Error Handling
Source: [`48_Mongoose Error Handling.md`](./5_MongoDB%20with%20Node.js/48_Mongoose%20Error%20Handling.md)

1. **[Easy | Conceptual] What is Mongoose error handling?**
   - **Answer:** Identifying, catching, and responding to errors occurring during database connections, validation, duplicate key insertion, invalid ObjectId conversion, finding/updating documents, and network communication.

2. **[Medium | Scenario / Comparison] What is the difference between `ValidationError` and `CastError`?**
   - **Answer:** `ValidationError` occurs when document data fails schema validation rules (e.g., `required`, `min`). `CastError` occurs when Mongoose cannot convert a supplied value into the expected schema type (e.g., `"invalid-id"` to `ObjectId`).

3. **[Easy | Conceptual] What is MongoDB error code `11000`?**
   - **Answer:** The duplicate key error code returned by MongoDB when inserting or updating a duplicate value on a unique index.

4. **[Easy | Practical / Code] How do you handle duplicate key errors?**
   - **Answer:** Check `if (error.code === 11000)` and return HTTP `409` Conflict with a clear message (e.g., `"Email already exists"`).

5. **[Easy | Conceptual] What is centralized error handling in Express?**
   - **Answer:** Handling application errors in a single shared Express error-handling middleware rather than repeating error formatting in every controller.

6. **[Easy | Practical / Code] What are the four parameters of Express error middleware?**
   - **Answer:** `(err, req, res, next)`.

7. **[Easy | Practical / Code] What is the purpose of `next(error)`?**
   - **Answer:** It forwards an error from a route or controller to the centralized Express error-handling middleware.

8. **[Medium | Conceptual] What is a custom error class?**
   - **Answer:** A class extending `Error` (e.g., `AppError` storing `statusCode`, `status`, `isOperational`, and `Error.captureStackTrace`) to represent application-specific errors with proper HTTP status codes.

9. **[Medium | Scenario / Comparison] How does Express 4 handle rejected async route promises compared with Express 5?**
   - **Answer:** Express 4 does not automatically forward rejected promises from async route handlers to error middleware (requiring `try...catch` with `next(error)` or an `asyncHandler` wrapper). Express 5 automatically forwards rejected async route promises to error middleware.

10. **[Easy | Practical / Code] How do you handle invalid ObjectIds?**
    - **Answer:** Validate ObjectIds before querying where appropriate and handle `CastError` (`err.name === "CastError"`) by returning HTTP `400` (`"Invalid ID format"`).

11. **[Medium | Practical / Code] How do you handle MongoDB connection failures?**
    - **Answer:** Catch connection failures in `connectDB()`, log the error and call `process.exit(1)`, start `app.listen()` only after `connectDB()` succeeds, and configure production monitoring and recovery.

12. **[Medium | Scenario / Comparison] What is the difference between operational and unexpected errors?**
    - **Answer:** Operational errors (`err.isOperational === true`, such as `"Employee not found"` `404`) are expected application-level failures whose message can be returned safely; unexpected technical errors return HTTP `500` `"Internal server error"` without exposing internal details.

13. **[Easy | Conceptual] Why should we avoid exposing stack traces to API clients?**
    - **Answer:** Exposing raw database error messages, stack traces, or connection strings leaks internal system details and produces unclear responses for users.

14. **[Medium | Conceptual] What is the purpose of `unhandledRejection`?**
    - **Answer:** A Node.js process-level event (`process.on("unhandledRejection", ...)`) serving as a last-resort safety net to log unhandled promise rejections and exit (`process.exit(1)`), not a substitute for request-level error handling.

15. **[Medium | Practical / Code] How do you implement graceful shutdown in Node.js?**
    - **Answer:** Handle termination signals, stop accepting new requests by closing the HTTP server, and close the Mongoose database connection before exiting.

16. **[Easy | Practical / Code] In what order must routes, the 404 unknown-route handler, and `errorHandler` be registered in Express?**
    - **Answer:** Register application routes first, then the unknown-route 404 middleware (`next(new AppError(...))`), and finally `app.use(errorHandler)` last so forwarded errors reach it.

17. **[Easy | Scenario / Comparison] What is the difference between `MongoServerError` and `MongoNetworkError`?**
    - **Answer:** `MongoServerError` represents errors returned by the MongoDB server (command, permission, or database operation errors). `MongoNetworkError` occurs on network or connectivity failures reaching MongoDB (unavailable server, interrupted connection, Atlas network access, or DNS/configuration issues).

18. **[Medium | Practical / Code] How is an `asyncHandler` wrapper implemented for Express 4 routes?**
    - **Answer:**
      ```javascript
      const asyncHandler = (fn) => {
        return (req, res, next) => {
          Promise.resolve(fn(req, res, next)).catch(next);
        };
      };
      ```

19. **[Medium | Conceptual] What should happen after an `uncaughtException` event in Node.js?**
    - **Answer:** Log the error and terminate (`process.exit(1)`), allowing the process manager to restart the application cleanly.

---

## Lesson 49: Transactions with Mongoose
Source: [`49_Transactions with Mongoose.md`](./5_MongoDB%20with%20Node.js/49_Transactions%20with%20Mongoose.md)

1. **[Easy | Conceptual] What is a MongoDB transaction?**
   - **Answer:** A group of database operations treated as one logical unit where either all operations succeed or all operations are rolled back.

2. **[Easy | Conceptual] What are ACID properties?**
   - **Answer:** **Atomicity** (all operations succeed or none do), **Consistency** (data remains valid), **Isolation** (concurrent transactions are handled safely), and **Durability** (committed changes are persisted).

3. **[Easy | Conceptual] Why do we need transactions?**
   - **Answer:** MongoDB provides atomic writes at the single-document level, so transactions are needed when a single business operation modifies multiple documents or collections (e.g., bank transfers, e-commerce orders + inventory + payment) and must commit or roll back together.

4. **[Easy | Conceptual] What is a MongoDB session?**
   - **Answer:** A logical connection context created by `mongoose.startSession()` used to group database operations belonging to a transaction.

5. **[Medium | Conceptual] Why do MongoDB transactions require a replica set?**
   - **Answer:** MongoDB multi-document transactions require a replica set or sharded cluster and do not work on a standalone MongoDB server (checked via `rs.status()` or `db.hello()` showing a `setName` like `rs0`).

6. **[Easy | Scenario / Comparison] What is the difference between `commitTransaction()` and `abortTransaction()`?**
   - **Answer:** `commitTransaction()` saves all transaction changes, while `abortTransaction()` rolls back all transaction changes.

7. **[Medium | Conceptual] What is `session.withTransaction()`?**
   - **Answer:** An API that wraps transaction execution—automatically starting the transaction, committing when the callback succeeds, aborting when the callback throws, and handling certain retryable transient transaction errors.

8. **[Easy | Conceptual] What happens if one operation fails inside a transaction?**
   - **Answer:** An error is thrown and `abortTransaction()` (manually or via `withTransaction()`) rolls back all prior operations in the transaction, preventing partial updates.

9. **[Medium | Practical / Code] Why must we pass `{ session }` to every operation?**
   - **Answer:** Passing `{ session }` associates the database operation with the active transaction; if omitted, that operation runs outside the transaction.

10. **[Hard | Conceptual] What is snapshot isolation?**
    - **Answer:** Operations inside a MongoDB transaction read from a consistent snapshot of data, subject to MongoDB's transaction and concurrency rules.

11. **[Hard | Conceptual] What is a write conflict?**
    - **Answer:** A conflict caused by concurrent updates during transactions.

12. **[Medium | Practical / Code] Can we use `Promise.all()` inside one transaction?**
    - **Answer:** No. Parallel operations such as `Promise.all()` must not be run inside one transaction session.

13. **[Medium | Conceptual] Why should transactions be kept short?**
    - **Answer:** Transactions add performance overhead, long-running transactions increase resource usage and conflict risk, and MongoDB's default transaction lifetime is generally 60 seconds (subject to server configuration).

14. **[Hard | Scenario / Comparison] Can a MongoDB transaction roll back a payment gateway operation?**
    - **Answer:** No. MongoDB transactions cannot roll back external payments or external side effects; real payment gateways require separate workflows, idempotency, and reconciliation.

15. **[Medium | Scenario / Comparison] What is the difference between MongoDB and PostgreSQL transactions?**
    - **Answer:** MongoDB uses `startSession()`, `startTransaction()`, `commitTransaction()`, `abortTransaction()`, `{ session }`, and `withTransaction()`; PostgreSQL uses a transaction connection/context, `BEGIN`, `COMMIT`, `ROLLBACK`, the same transaction connection, and application library callback patterns. Both support ACID transactions with different APIs and data models.

16. **[Hard | Practical / Code] Why should you check `matchedCount !== 1` (and include preconditions like `balance: { $gte: 1000 }` in the query filter) inside a transaction?**
    - **Answer:** An `updateOne()` matching zero documents does not throw an error automatically—it returns `matchedCount: 0`. Including preconditions in the filter protects atomically against overdraft/overselling, and throwing when `matchedCount !== 1` triggers transaction abort and rollback.

17. **[Hard | Practical / Code] How is `Model.create()` called with `{ session }` in Mongoose transactions?**
    - **Answer:** Pass the document inside an array so the options object is the second argument:
      ```javascript
      const [order] = await Order.create([{ user: userId, product: productId, quantity, totalAmount, status: "confirmed" }], { session });
      ```

18. **[Medium | Scenario / Comparison] Why must external side effects (like sending emails or charging a payment provider) be kept outside a `session.withTransaction()` callback?**
    - **Answer:** Because `withTransaction()` may execute the callback more than once due to automatic retries on transient transaction errors.

19. **[Medium | Practical / Code] How do you configure write concern on `session.withTransaction()`, and what does `w: "majority"` do?**
    - **Answer:** Pass `{ writeConcern: { w: "majority" } }` as the second argument to `session.withTransaction(...)`; `w: "majority"` requests write acknowledgment from a majority of voting replica set members.


---

# Phase 6: Production MongoDB Concepts (Lessons 50–58)

## Lesson 50: MongoDB Authentication
Source: [`50_MongoDB Authentication.md`](./6_Production%20MongoDB%20Concepts/50_MongoDB%20Authentication.md)

1. **[Easy | Conceptual] What is MongoDB Authentication?**
   - **Answer:** MongoDB Authentication verifies the identity of a user or application before allowing database access.

2. **[Easy | Conceptual] What is the difference between authentication and authorization?**
   - **Answer:** Authentication verifies who you are (checks credentials), while authorization determines what operations you are allowed to perform (checks roles and permissions).

3. **[Medium | Conceptual] What is `SCRAM-SHA-256`?**
   - **Answer:** It is a challenge-response authentication mechanism that allows MongoDB users to authenticate using passwords without sending the actual password directly over the network.

4. **[Easy | Scenario / Comparison] Why should we not use the `root` account in Node.js?**
   - **Answer:** The `root` account has broad administrative privileges. If application credentials are compromised, an attacker could gain extensive database access.

5. **[Easy | Conceptual] What is the Principle of Least Privilege?**
   - **Answer:** It means granting users only the permissions they need to perform their responsibilities.

6. **[Medium | Conceptual] What is a MongoDB keyfile?**
   - **Answer:** A keyfile is used for internal authentication between members of a MongoDB replica set or sharded cluster.

7. **[Easy | Conceptual] What does the `readWrite` role do?**
   - **Answer:** It allows a user to read and modify data in the database for which the role is granted.

8. **[Medium | Conceptual] What is `authSource`?**
   - **Answer:** `authSource` specifies the database where MongoDB should authenticate the user. It may be different from the database containing the application data.

9. **[Easy | Conceptual] Can a MongoDB user access every database?**
   - **Answer:** Not automatically. The user can access resources according to the roles and privileges assigned to that user.

10. **[Easy | Practical / Code] How do you verify an authenticated MongoDB user?**
    - **Answer:**
      ```javascript
      db.runCommand({ connectionStatus: 1 });
      ```

11. **[Hard | Practical / Code] How do you enable authentication and internal replica set authentication in `mongod.cfg` on Windows, and generate/secure the keyfile?**
    - **Answer:** In `mongod.cfg` (typically `C:\Program Files\MongoDB\Server\<version>\bin\mongod.cfg`), preserve existing settings and add:
      ```yaml
      replication:
        replSetName: rs0

      security:
        authorization: enabled
        keyFile: C:\Program Files\MongoDB\Server\<version>\data\mongodb-keyfile
      ```
      Generate the keyfile in PowerShell as Administrator:
      ```powershell
      openssl rand -base64 756 |
      Set-Content -NoNewline -Encoding ascii "C:\Program Files\MongoDB\Server\<version>\data\mongodb-keyfile"
      ```
      Find the MongoDB service account (`Get-CimInstance Win32_Service -Filter "Name='MongoDB'" | Select-Object Name, StartName`), restrict the keyfile ACL so only that service account can read it, then run `Restart-Service MongoDB`.

12. **[Medium | Conceptual] What is the localhost exception in MongoDB, and when is it used?**
    - **Answer:** When connecting locally using `mongosh` and no users or roles exist yet, the localhost exception allows the first administrator user (e.g., `admin` with the `root` role in the `admin` database) to be created.

13. **[Medium | Practical / Code] How do you create a least-privilege application user and verify that unauthorized administrative actions are rejected?**
    - **Answer:** Switch to the application database (`use company`) and create the user:
      ```javascript
      db.createUser({
          user: "company_app",
          pwd: passwordPrompt(),
          roles: [{ role: "readWrite", db: "company" }]
      });
      ```
      Connect as that user (`mongosh "mongodb://localhost:27017/company" --username company_app --authenticationDatabase company`). Operations like `db.auth_test.insertOne(...)` and `db.auth_test.find()` succeed, while switching to `admin` (`use admin`) and attempting `db.createUser(...)` with `root` fails with `MongoServerError[Unauthorized]`.

14. **[Medium | Scenario / Comparison] Which authentication mechanisms does MongoDB support, and what security practices apply when connecting from Node.js/Mongoose?**
    - **Answer:** MongoDB supports `SCRAM-SHA-256` (common for local development), `SCRAM-SHA-1`, `X.509` (certificate-based), `LDAP`, `Kerberos` (enterprise), and `OIDC`. From Node.js/Mongoose, never hardcode passwords or use `root`; store `MONGO_URI` in environment variables or a secrets manager, never commit `.env` to Git, use TLS in production, rotate credentials when necessary, and URL-encode special characters in passwords placed inside a MongoDB URI.

---

## Lesson 51: MongoDB Authorization
Source: [`51_MongoDB Authorization.md`](./6_Production%20MongoDB%20Concepts/51_MongoDB%20Authorization.md)

1. **[Easy | Conceptual] What is MongoDB Authorization?**
   - **Answer:** It controls what an authenticated user can do using roles and privileges (on databases, collections, and other MongoDB resources).

2. **[Easy | Conceptual] What is the difference between a role and a privilege?**
   - **Answer:** A privilege defines a permitted action (such as `find`, `insert`, `update`, `remove`, `createCollection`, `dropCollection`) on a resource. A role groups privileges together.

3. **[Easy | Conceptual] What is RBAC?**
   - **Answer:** RBAC stands for Role-Based Access Control. Permissions are assigned to roles, and roles are assigned to users.

4. **[Easy | Scenario / Comparison] What is the difference between `read` and `readWrite`?**
   - **Answer:** `read` allows reading data. `readWrite` allows reading and modifying data.

5. **[Easy | Conceptual] What is a custom role?**
   - **Answer:** A custom role is created by an administrator (using `db.createRole()`) to provide specific permissions according to application requirements.

6. **[Easy | Practical / Code] How do you assign a role to an existing user?**
   - **Answer:** Use `db.grantRolesToUser()`.

7. **[Easy | Practical / Code] How do you remove a role from a user?**
   - **Answer:** Use `db.revokeRolesFromUser()`.

8. **[Easy | Conceptual] Can MongoDB users have multiple roles?**
   - **Answer:** Yes. A user can have multiple roles. Their effective permissions include the privileges granted by those roles.

9. **[Medium | Conceptual] Why should we use custom roles?**
   - **Answer:** They provide fine-grained permissions and help follow the Principle of Least Privilege.

10. **[Medium | Conceptual] Does MongoDB provide authorization by default?**
    - **Answer:** MongoDB authorization must be enabled through server configuration. Without it, MongoDB's user-role authorization checks are not enforced.

11. **[Medium | Practical / Code] How do you create a custom role that allows reading, inserting, and updating documents in `company.employees` while blocking deletions and access to other collections?**
    - **Answer:** Connect as admin, switch to `company`, and run:
      ```javascript
      db.createRole({
          role: "employeeManager",
          privileges: [
              {
                  resource: { db: "company", collection: "employees" },
                  actions: ["find", "insert", "update"]
              }
          ],
          roles: []
      });
      ```
      Because `remove` is omitted and `roles` is empty, users assigned `employeeManager` cannot delete employee documents or access other collections.

12. **[Medium | Conceptual] How does role inheritance work in MongoDB, and how do you inherit a built-in role into a custom role?**
    - **Answer:** MongoDB roles can inherit privileges from other roles via the `roles` array in `db.createRole()`:
      ```javascript
      db.createRole({
          role: "employeeReader",
          privileges: [],
          roles: [{ role: "read", db: "company" }]
      });
      ```
      Here `employeeReader` inherits all permissions of `read` on `company`. Users can also hold multiple roles across databases (e.g., `read` on `company` and `readWrite` on `analytics`).

13. **[Easy | Practical / Code] Which commands help administrators inspect existing users, roles, and privileges?**
    - **Answer:** `db.getUsers()`, `db.getUser("report_user")`, `db.getRoles({ showPrivileges: true })`, and `db.getRole("employeeManager", { showPrivileges: true })`.

14. **[Medium | Scenario / Comparison] How should authorization be designed in a microservices e-commerce architecture, and what steps does MongoDB follow to authorize an operation?**
    - **Answer:** Avoid sharing one powerful account across services. Assign per-service least-privilege accounts: Order service (`readWrite` on orders db), Reporting service (`read` on orders db), Inventory service (custom role with inventory permissions), and DBA (administrative role). Internally, MongoDB: (1) accepts connection, (2) verifies credentials, (3) checks assigned roles, (4) checks if the requested operation is permitted, and (5) executes the operation or returns `MongoServerError[Unauthorized]`.

---

## Lesson 52: MongoDB Security
Source: [`52_MongoDB Security.md`](./6_Production%20MongoDB%20Concepts/52_MongoDB%20Security.md)

1. **[Easy | Conceptual] What is MongoDB Security?**
   - **Answer:** MongoDB Security is a set of mechanisms used to protect database access, network communication, stored data, and user activities.

2. **[Easy | Conceptual] What is TLS?**
   - **Answer:** TLS (Transport Layer Security) encrypts network communication between clients and MongoDB servers, protecting data during transmission.

3. **[Easy | Conceptual] What is Encryption at Rest?**
   - **Answer:** It protects stored database files by encrypting data on disk.

4. **[Easy | Scenario / Comparison] What is the difference between TLS and Encryption at Rest?**
   - **Answer:** TLS protects data in transit (using certificates), while encryption at rest protects data stored on disk (using encryption keys).

5. **[Medium | Conceptual] What is Field-Level Encryption?**
   - **Answer:** It encrypts selected sensitive document fields rather than relying only on storage-level encryption.

6. **[Medium | Conceptual] What is CSFLE?**
   - **Answer:** Client-Side Field Level Encryption allows the application to encrypt selected fields before sending data to MongoDB (and decrypt them when authorized; keys are protected separately, usually via a KMS).

7. **[Medium | Practical / Code] How can you prevent MongoDB injection?**
   - **Answer:** Validate inputs, allowlist query fields, avoid accepting arbitrary query operators, and construct database filters safely.

8. **[Easy | Conceptual] Why should we restrict `bindIp`?**
   - **Answer:** It controls which network interfaces MongoDB listens on and reduces unnecessary network exposure.

9. **[Easy | Conceptual] Why is firewall configuration important?**
   - **Answer:** It restricts database connectivity to approved systems (e.g., allowing TCP port `27017` only from an approved backend server's private IP) and blocks unwanted network access.

10. **[Easy | Conceptual] Why should database backups be encrypted?**
    - **Answer:** Backups may contain sensitive production data. Encryption helps protect them from unauthorized access even if the live server is secure.

11. **[Medium | Conceptual] What is MongoDB auditing?**
    - **Answer:** Auditing records security-relevant database activities (authentication attempts, user creation/deletion, role/permission changes, admin operations) that can help investigate security events and compliance requirements.

12. **[Medium | Scenario / Comparison] How do you secure MongoDB in production?**
    - **Answer:** Enable authentication and authorization, use least-privilege roles, restrict network access (`bindIp` and firewalls), configure TLS, protect stored data and backups, securely manage credentials, and monitor database activities.

13. **[Medium | Scenario / Comparison] What is the difference between a replica set keyfile and a TLS certificate, and what are the four MongoDB TLS modes?**
    - **Answer:** A keyfile authenticates replica set members to each other, whereas TLS encrypts network communication and verifies server identity using certificates (`certificateKeyFile` and `CAFile`). The four TLS modes are: `disabled`, `allowTLS`, `preferTLS`, and `requireTLS` (generally preferred in production).

14. **[Hard | Practical / Code] Show an unsafe Express route vulnerable to MongoDB injection and rewrite it using safe query construction.**
    - **Answer:**
      *Unsafe:*
      ```javascript
      app.get("/users", async (req, res) => {
          const users = await User.find(req.query);
          res.json(users);
      });
      ```
      *Safer approach (allowlist fields, validate types, alongside schema validators like Zod/Joi/Pydantic, ObjectId validation, and least-privilege DB accounts):*
      ```javascript
      app.get("/users", async (req, res) => {
          const filter = {};
          if (typeof req.query.name === "string") {
              filter.name = req.query.name;
          }
          if (typeof req.query.department === "string") {
              filter.department = req.query.department;
          }
          const users = await User.find(filter);
          res.json(users);
      });
      ```

15. **[Hard | Conceptual] What options exist for Encryption at Rest and Field-Level Encryption in MongoDB, and how are keys protected for CSFLE?**
    - **Answer:** Encryption at Rest can be achieved via OS/cloud disk encryption (AWS EBS encryption, Azure Disk Encryption, Linux LUKS, Windows BitLocker) for Community deployments, or native storage encryption in MongoDB Enterprise and MongoDB Atlas. For specific sensitive fields (e.g., `salary`, `phone`), MongoDB supports Client-Side Field Level Encryption (CSFLE) and Queryable Encryption, where encryption keys must be protected separately, usually using a Key Management Service (KMS).

16. **[Medium | Scenario / Comparison] What best practices govern credential management, monitoring commands, and backup security?**
    - **Answer:** Never hardcode passwords in code or shell history; use `.env` (excluded in `.gitignore`) or secrets managers (AWS Secrets Manager, Azure Key Vault, HashiCorp Vault), rotate credentials periodically, avoid logging connection strings, and use separate credentials per app. Monitor activity using `db.currentOp()`, `db.serverStatus()`, `db.runCommand({ connectionStatus: 1 })`, and centralized logs. For backups, encrypt them, restrict access, store separately from production, enforce retention policies, protect encryption keys, and test restoration regularly.

---

## Lesson 53: MongoDB Connection Pooling
Source: [`53_MongoDB Connection Pooling.md`](./6_Production%20MongoDB%20Concepts/53_MongoDB%20Connection%20Pooling.md)

1. **[Easy | Conceptual] What is MongoDB Connection Pooling?**
   - **Answer:** Connection pooling is a technique that maintains reusable database connections to reduce connection setup overhead and manage concurrent database operations efficiently.

2. **[Easy | Conceptual] Why do we need connection pooling?**
   - **Answer:** It reduces repeated connection creation, controls database connections, and helps applications handle concurrent requests efficiently.

3. **[Easy | Conceptual] What is `maxPoolSize`?**
   - **Answer:** It defines the maximum number of connections maintained in a connection pool for a server.

4. **[Easy | Conceptual] What is `minPoolSize`?**
   - **Answer:** It specifies the minimum number of connections the driver attempts to maintain in the pool.

5. **[Medium | Conceptual] What is `waitQueueTimeoutMS`?**
   - **Answer:** It specifies how long an operation waits to obtain a connection from the pool before timing out.

6. **[Easy | Conceptual] Does Mongoose support connection pooling?**
   - **Answer:** Yes. Mongoose uses the MongoDB Node.js Driver internally, which provides connection pooling.

7. **[Easy | Scenario / Comparison] Should we create a MongoDB connection for every API request?**
   - **Answer:** No. Establish the database connection during application startup and reuse it throughout the application's lifetime.

8. **[Medium | Conceptual] What happens when all connections are busy?**
   - **Answer:** New operations wait in the connection checkout queue for an available connection. If `waitQueueTimeoutMS` is exceeded, the operation fails with a connection checkout timeout error.

9. **[Medium | Scenario / Comparison] Does increasing `maxPoolSize` always improve performance?**
   - **Answer:** No. Too many connections can consume resources and overload MongoDB. Pool size should be selected based on application workload and load testing.

10. **[Easy | Practical / Code] How do you monitor MongoDB connections?**
    - **Answer:** Use `db.serverStatus().connections`. It provides `current`, `available`, and `totalCreated` connection counts.

11. **[Medium | Scenario / Comparison] What happens when we deploy multiple Node.js instances?**
    - **Answer:** Each `MongoClient` (per application process) maintains its own connection pools for servers in its MongoDB topology. Therefore, the total potential connection count increases with the number of application instances.

12. **[Easy | Scenario / Comparison] What is the difference between a connection pool and a single database connection?**
    - **Answer:** A single connection provides one communication channel, while a connection pool manages multiple reusable connections for concurrent operations.

13. **[Medium | Conceptual] Explain the purpose of `maxConnecting` and `maxIdleTimeMS` alongside `maxPoolSize`, `minPoolSize`, and `waitQueueTimeoutMS`.**
    - **Answer:** `maxPoolSize`: max connections in a pool per server; `minPoolSize`: min connections maintained when possible; `maxConnecting`: max connections being established concurrently; `waitQueueTimeoutMS`: max checkout wait before failing; `maxIdleTimeMS`: max time an unused connection remains idle before closing.

14. **[Medium | Practical / Code] How do you configure connection pooling in Mongoose, and which Mongoose and native driver events help monitor connections and pool usage?**
    - **Answer:** Pass options directly to `mongoose.connect(process.env.MONGO_URI, { maxPoolSize: 50, minPoolSize: 5, maxConnecting: 5, waitQueueTimeoutMS: 5000, maxIdleTimeMS: 60000 })`. Mongoose emits `connected`, `disconnected`, and `error` events on `mongoose.connection`. The native Node.js driver also emits pool events: `connectionPoolCreated`, `connectionCreated`, `connectionCheckedOut`, `connectionCheckedIn`, `connectionCheckOutFailed`, `connectionPoolCleared`, and `connectionPoolClosed`.

15. **[Hard | Scenario / Comparison] If 3 Node.js backend instances are deployed with `maxPoolSize: 50`, how many pooled connections can hit a MongoDB server, and what factors determine the right pool size?**
    - **Answer:** Because each process runs its own `MongoClient` and `maxPoolSize` is generally per server pool, up to `3 x 50 = 150` pooled connections can reach a given MongoDB server (not counting monitoring connections). Consider API traffic (concurrent DB operations), query duration, number of backend instances, MongoDB capacity/topology server count, and workload type (read-heavy vs write-heavy). Start with a moderate pool size, load-test, and monitor checkout waits and DB utilization.

16. **[Easy | Conceptual] Does connection pooling make individual slow queries faster? Why or why not?**
    - **Answer:** No. Connection pooling does not make every query faster; instead, it reduces connection-creation/management overhead and helps manage concurrent database access efficiently.

---

## Lesson 54: MongoDB Backup and Restore
Source: [`54_MongoDB Backup and Restore.md`](./6_Production%20MongoDB%20Concepts/54_MongoDB%20Backup%20and%20Restore.md)

1. **[Easy | Conceptual] What is MongoDB backup?**
   - **Answer:** A backup is a separate copy of database data that can be used to recover information after accidental deletion, corruption, or system failure.

2. **[Easy | Conceptual] What is `mongodump`?**
   - **Answer:** `mongodump` is a MongoDB Database Tools utility used to export database data into BSON backup files (logical backup).

3. **[Easy | Conceptual] What is `mongorestore`?**
   - **Answer:** `mongorestore` restores MongoDB data from backups created using `mongodump` by reading BSON files and inserting documents into MongoDB.

4. **[Easy | Scenario / Comparison] What is the difference between `mongodump` and `mongorestore`?**
   - **Answer:** `mongodump` creates a backup, whereas `mongorestore` restores data from that backup.

5. **[Easy | Practical / Code] How do you back up a specific database?**
   - **Answer:**
     ```powershell
     mongodump --db company --out "C:\MongoDBBackups"
     ```
     (With authentication enabled, include `--username admin --authenticationDatabase admin` and host/port flags.)

6. **[Easy | Practical / Code] How do you restore a database?**
   - **Answer:**
     ```powershell
     mongorestore "C:\MongoDBBackups\company"
     ```

7. **[Medium | Conceptual] What is the purpose of `--drop`?**
   - **Answer:** It drops each target collection before restoring it from the backup.

8. **[Easy | Conceptual] What is the purpose of `--gzip`?**
   - **Answer:** It enables compression during backup or restoration to reduce storage requirements.

9. **[Medium | Scenario / Comparison] What is the difference between backup and replication?**
   - **Answer:** Backup provides a separate recoverable copy of data (which can restore an earlier state after accidental deletion), whereas replication maintains copies across replica set members for high availability and failover (and replicates deletions to secondaries). Therefore, replication is not a replacement for backup.

10. **[Easy | Conceptual] What is RPO?**
    - **Answer:** Recovery Point Objective defines the maximum acceptable amount of data loss measured in time (e.g., 1 hour).

11. **[Easy | Conceptual] What is RTO?**
    - **Answer:** Recovery Time Objective defines the maximum acceptable time required to restore a service after failure (e.g., 2 hours).

12. **[Easy | Conceptual] Why should we test database restoration?**
    - **Answer:** A successful backup does not guarantee a successful restore. Testing confirms that the backup is usable and the recovery process works.

13. **[Medium | Practical / Code] How do you back up a single collection, back up an entire MongoDB instance, or create and restore a compressed single-file archive?**
    - **Answer:**
      - *Single collection:* add `--db company --collection employees`.
      - *Full instance:* omit `--db` (requires user privileges to read all databases/collections).
      - *Compressed archive backup:*
        ```powershell
        mongodump --host localhost --port 27017 --db company --archive="C:\MongoDBBackups\company.gz" --gzip --username admin --authenticationDatabase admin
        ```
      - *Restore compressed archive:*
        ```powershell
        mongorestore --host localhost --port 27017 --archive="C:\MongoDBBackups\company.gz" --gzip --username admin --authenticationDatabase admin
        ```

14. **[Hard | Practical / Code] How can you restore a backup into a separate database name without overwriting the original database?**
    - **Answer:** Use `--nsFrom` and `--nsTo` to rename namespaces during restore:
      ```powershell
      mongorestore --host localhost --port 27017 --username admin --authenticationDatabase admin --nsFrom="company.*" --nsTo="company_restore.*" "C:\MongoDBBackups"
      ```

15. **[Hard | Conceptual] How do `--oplog` and `--oplogReplay` work in a replica set backup, and what are their key limitations?**
    - **Answer:** `mongodump --oplog` captures oplog entries written during the dump so the backup represents a consistent point in time while writes happen; `mongorestore --oplogReplay` replays those entries on restore. Limitations: `--oplog` is intended for a full replica set dump, must not be combined with `--db` or `--collection`, requires the dump to contain the oplog data, and is not a replacement for a tested production backup strategy.

16. **[Medium | Scenario / Comparison] What happens during `mongorestore` if documents with the same `_id` already exist, and what important caveat applies to `--drop`?**
    - **Answer:** Without `--drop`, `mongorestore` inserts documents into existing collections, and existing documents with the same `_id` can cause duplicate-key errors. Using `--drop` drops each target collection before restoring it, though it does not automatically remove collections not present in the backup. Because `--drop` deletes existing collection data, always verify the target database and test restoration in a separate database first.

---

## Lesson 55: MongoDB Atlas
Source: [`55_MongoDB Atlas.md`](./6_Production%20MongoDB%20Concepts/55_MongoDB%20Atlas.md)

1. **[Easy | Conceptual] What is MongoDB Atlas?**
   - **Answer:** MongoDB Atlas is a fully managed cloud database service that allows developers to create, deploy, manage, and scale MongoDB databases without managing all the underlying database infrastructure.

2. **[Easy | Scenario / Comparison] What is the difference between MongoDB and MongoDB Atlas?**
   - **Answer:** MongoDB is the database technology. MongoDB Atlas is a managed cloud service for deploying and operating MongoDB databases.

3. **[Easy | Practical / Code] How do you connect a Node.js application to Atlas?**
   - **Answer:** Create an Atlas deployment, configure network access, create a database user, obtain the connection string (`Connect -> Drivers -> Node.js`), and connect using the MongoDB Driver or Mongoose (storing `MONGO_URI` in `.env` / secrets manager).

4. **[Easy | Conceptual] What is a cluster in Atlas?**
   - **Answer:** A cluster is a managed MongoDB deployment that provides database infrastructure for storing and processing application data.

5. **[Medium | Scenario / Comparison] What is the difference between an Atlas user and a database user?**
   - **Answer:** An Atlas user logs in to the Atlas dashboard to manage cloud/Atlas resources, while a database user authenticates to MongoDB (used by backend applications) and reads/writes database data based on assigned roles.

6. **[Easy | Conceptual] What is Network Access in Atlas?**
   - **Answer:** It controls which IP addresses or network sources (e.g., current IP, backend server's public outbound IP, or trusted private network) are allowed to connect to an Atlas deployment.

7. **[Easy | Scenario / Comparison] Why should we avoid `0.0.0.0/0` in production?**
   - **Answer:** It allows connection attempts from any IPv4 address, increasing exposure to unauthorized connection attempts even though authentication is still required.

8. **[Easy | Conceptual] What is the purpose of the Atlas connection string?**
   - **Answer:** It contains the information required by an application to locate and authenticate with the MongoDB deployment.

9. **[Easy | Conceptual] Does Mongoose support MongoDB Atlas?**
   - **Answer:** Yes. Mongoose supports Atlas using the MongoDB connection string. Existing schemas and CRUD operations can generally be reused.

10. **[Medium | Conceptual] How does Atlas help with backups?**
    - **Answer:** It provides managed backup options, including automated backups, scheduled snapshots, retention policies, and point-in-time recovery on eligible configurations/tiers.

11. **[Easy | Conceptual] How do you monitor MongoDB Atlas?**
    - **Answer:** Use the Atlas monitoring dashboard to inspect connections, operations, CPU, memory, network, storage, and query performance.

12. **[Easy | Conceptual] Can MongoDB Atlas scale?**
    - **Answer:** Yes. It supports vertical scaling and horizontal scaling through sharding, depending on the deployment configuration.

13. **[Medium | Conceptual] Is MongoDB Atlas responsible for application-level security?**
    - **Answer:** No. Atlas provides database security features, but developers must still implement application authentication, authorization, input validation, and secure credential handling (and never expose DB credentials in frontend code).

14. **[Medium | Practical / Code] Break down the components of an Atlas connection string (`mongodb+srv://company_app:<password>@learningcluster.xxxxx.mongodb.net/company?retryWrites=true&w=majority`) and explain special-character handling.**
    - **Answer:** `mongodb+srv://`: DNS SRV discovery; `company_app`: DB username; `<password>`: DB password (special characters like `@`, `#`, `/`, `:` must be URL-encoded); `learningcluster...`: cluster hostname; `/company`: target database; `retryWrites=true`: retryable writes; `w=majority`: acknowledgement from a majority of replica set voting members.

15. **[Medium | Scenario / Comparison] Compare Vertical Scaling and Horizontal Scaling in MongoDB Atlas, and distinguish replication from sharding.**
    - **Answer:** Vertical scaling increases the resources (CPU, memory, storage capacity) of an existing cluster tier. Horizontal scaling distributes workloads and data across multiple shards using MongoDB sharding. Replication improves availability, whereas sharding distributes data across shards.

16. **[Medium | Practical / Code] How do you troubleshoot common MongoDB Atlas connection errors (`IP not allowed`, `Authentication failed`, `Server selection timeout`, `TLS error`)?**
    - **Answer:**
      - `IP not allowed`: Check **Network Access** IP access list.
      - `Authentication failed` / `Authentication mechanism error`: Check **Database Access** username, password, URL-encoding of special characters, and user config.
      - `Server selection timeout` / `Connection refused`: Verify cluster status, connection string, DNS, and network connectivity.
      - `TLS error`: Verify Node.js driver version is supported and check TLS connectivity.

17. **[Easy | Conceptual] What are the hierarchical components of Atlas architecture, and what security features does Atlas offer?**
    - **Answer:** Hierarchy: Organization -> Project -> Cluster -> Database -> Collection, alongside Database Users and Network Access. Security features: Database Authentication, Database Authorization, Network Access List, TLS (in transit), Encryption at Rest, Private Endpoints, and Auditing (on eligible configurations).

---

## Lesson 56: MongoDB Monitoring
Source: [`56_MongoDB Monitoring.md`](./6_Production%20MongoDB%20Concepts/56_MongoDB%20Monitoring.md)

1. **[Easy | Conceptual] What is MongoDB Monitoring?**
   - **Answer:** MongoDB monitoring is the process of continuously tracking database health, performance, connections, operations, storage, and resource utilization.

2. **[Easy | Conceptual] What is `serverStatus()`?**
   - **Answer:** It is a MongoDB command (`db.serverStatus()`) that provides server-level statistics such as connections, operations, memory, network, storage engine, and replication information.

3. **[Easy | Practical / Code] How do you check active database connections?**
   - **Answer:** `db.serverStatus().connections` (returns `current`, `available`, and `totalCreated`).

4. **[Easy | Practical / Code] How do you monitor currently running operations?**
   - **Answer:** `db.currentOp()` (e.g., `db.currentOp({ active: true, secs_running: { $gt: 5 } })` for operations running over 5 seconds).

5. **[Easy | Conceptual] What is MongoDB Profiler?**
   - **Answer:** The MongoDB Profiler records database operations (into `system.profile`) according to the configured profiling level to help investigate slow queries and database activity.

6. **[Easy | Conceptual] What are the three profiling levels?**
   - **Answer:** `0` (Profiling disabled), `1` (Records slow operations based on `slowms`), and `2` (Records all operations).

7. **[Medium | Practical / Code] How do you identify slow queries?**
   - **Answer:** Use `explain("executionStats")` to inspect `winningPlan`, `stage`, `totalDocsExamined`, `totalKeysExamined`, `nReturned`, and `executionTimeMillis` (along with the Database Profiler).

8. **[Easy | Scenario / Comparison] What is the difference between `COLLSCAN` and `IXSCAN`?**
   - **Answer:** `COLLSCAN` scans documents in a collection, whereas `IXSCAN` scans an index to find matching records.

9. **[Medium | Conceptual] What is replication lag?**
   - **Answer:** Replication lag is the delay between when an operation is applied on the primary and when it is applied on a secondary.

10. **[Medium | Practical / Code] How do you monitor index usage?**
    - **Answer:** Use the `$indexStats` aggregation stage (`db.employees.aggregate([{ $indexStats: {} }])`) to inspect index access statistics.

11. **[Easy | Conceptual] How do you monitor MongoDB Atlas?**
    - **Answer:** Use the Atlas monitoring dashboard (Metrics/Monitoring section) to inspect CPU, memory, connections, operations, storage/disk, network, query insights/performance, and replication health/lag.

12. **[Easy | Scenario / Comparison] What is the difference between monitoring and alerting?**
    - **Answer:** Monitoring observes database metrics and health. Alerting notifies administrators when configured conditions or thresholds (e.g., CPU > 80% for a defined period, low disk, high lag) are reached.

13. **[Easy | Conceptual] Why is database monitoring important in production?**
    - **Answer:** It helps detect performance bottlenecks, connection problems, slow queries, storage issues, and availability problems before they cause major application failures.

14. **[Medium | Conceptual] What does `db.serverStatus().opcounters` track, and what caveat applies to those numbers?**
    - **Answer:** `opcounters` tracks `insert`, `query`, `update`, `delete`, `getmore`, and `command`. Importantly, these are cumulative counters since the server started, not instantaneous requests per second.

15. **[Medium | Practical / Code] Show the commands to enable slow-query profiling (>100ms), query the latest 10 recorded events, disable profiling, and explain why Level 2 is risky in production.**
    - **Answer:**
      ```javascript
      db.setProfilingLevel(1, { slowms: 100 })
      db.system.profile.find().sort({ ts: -1 }).limit(10)
      db.setProfilingLevel(0)
      ```
      Profiling creates performance overhead and consumes storage; Level 2 records every operation and should not be enabled casually in production.

16. **[Hard | Scenario / Comparison] What caveats must you keep in mind when interpreting `explain("executionStats")` and `$indexStats`?**
    - **Answer:** With `explain("executionStats")`, creating an index does not guarantee every query will use it, and `executionTimeMillis` is a diagnostic measurement rather than a guaranteed measure of normal application latency. With `$indexStats`, do not immediately delete an index just because its usage count is low—consider the monitoring period, workload patterns, and whether it supports occasional critical queries.

17. **[Medium | Practical / Code] How do you check replication lag, primary oplog window, database/collection storage stats, and Windows MongoDB logs?**
    - **Answer:**
      - *Replication:* `rs.status()`, `rs.printSecondaryReplicationInfo()`, and `rs.printReplicationInfo()`. Lag matters because secondary reads may return stale data, failover/recovery can be affected, and a secondary falling too far behind may require initial synchronization.
      - *Storage stats:* `db.stats()` and `db.<collection>.stats()`.
      - *Windows logs:* Configured via `systemLog.path` in `mongod.cfg`; inspect in PowerShell with `Get-Content "C:\Path\To\mongod.log" -Tail 50` or `-Wait`.

---

## Lesson 57: MongoDB Change Streams
Source: [`57_MongoDB Change Streams.md`](./6_Production%20MongoDB%20Concepts/57_MongoDB%20Change%20Streams.md)

1. **[Easy | Conceptual] What are MongoDB Change Streams?**
   - **Answer:** Change Streams allow applications to listen to real-time database changes such as `insert`, `update`, `replace`, and `delete` operations without repeatedly polling the database.

2. **[Easy | Conceptual] Why do we use Change Streams?**
   - **Answer:** To build event-driven applications, real-time notifications, database synchronization between services, and background worker processing without repeatedly polling the database.

3. **[Easy | Conceptual] What is the requirement for Change Streams?**
   - **Answer:** MongoDB must run as a replica set or sharded cluster. A standalone MongoDB server does not support Change Streams.

4. **[Medium | Conceptual] What is the oplog?**
   - **Answer:** The oplog (Operation Log) is a special capped collection used by MongoDB replica sets to record data-changing operations for replication. Change Streams use this information to generate change events.

5. **[Medium | Conceptual] What is a Resume Token?**
   - **Answer:** A Resume Token (the `_id` field of each change event) uniquely identifies a change event and allows an application to resume watching from a previously processed position, provided the required oplog history is available.

6. **[Hard | Scenario / Comparison] What is the difference between `resumeAfter` and `startAfter`?**
   - **Answer:** `resumeAfter` resumes after a previously processed event. `startAfter` can also resume after certain invalidation events where `resumeAfter` cannot be used (alongside `startAtOperationTime` for starting at a specified logical operation time).

7. **[Easy | Practical / Code] How do you listen only to insert events?**
   - **Answer:** Use `$match` in the Change Stream aggregation pipeline:
     ```javascript
     db.orders.watch([{ $match: { operationType: "insert" } }])
     ```

8. **[Medium | Conceptual] What is `fullDocument: "updateLookup"`?**
   - **Answer:** It requests the current version of the updated document for update events (since by default an update event provides `updateDescription` with `updatedFields` and `removedFields` rather than the complete document).

9. **[Medium | Scenario / Comparison] What happens if the application crashes while listening?**
   - **Answer:** The application can save the last processed resume token (e.g., in a checkpoint collection) and use it (`resumeAfter`) to resume after restarting, provided the required oplog history remains available.

10. **[Easy | Scenario / Comparison] Can Change Streams replace polling?**
    - **Answer:** For applications requiring database change notifications, Change Streams can replace repeated polling queries (reducing load and enabling near-real-time notifications). However, polling may still be suitable for scheduled checks or other use cases.

11. **[Easy | Scenario / Comparison] Give a real-world example of Change Streams.**
    - **Answer:** In an e-commerce project, monitoring the `orders` collection so that when a new order is inserted, the application receives an event and triggers order confirmation or background processing (other examples: inventory stock monitoring, real-time analytics, messaging, microservices sync).

12. **[Medium | Conceptual] What are the limitations of Change Streams?**
    - **Answer:** They require a replica set or sharded cluster, depend on available oplog history for resuming, consume database/application resources for long-running streams, and require proper error/reconnection handling, duplicate-event protection (idempotency), async event-ordering awareness, appropriate permissions, and consideration of event/lookup sizes.

13. **[Medium | Conceptual] What are the key fields of a Change Stream event document, what `operationType` values exist, and what caveat applies to `fullDocument: "updateLookup"`?**
    - **Answer:** Key fields: `_id` (resume token), `operationType`, `clusterTime`, `wallTime`, `ns` (`db` and `coll`), `documentKey`, `fullDocument`, and `updateDescription` (`updatedFields`, `removedFields`). Operation types: `insert`, `update`, `replace`, `delete`, `drop`, `rename`, `invalidate`. Caveat: `updateLookup` retrieves the document's current version at lookup time, so it is not guaranteed to represent the exact state at the original update moment if another update occurred in between.

14. **[Medium | Practical / Code] Compare the three scopes of `watch()` and show how to open, listen to, and gracefully close a Change Stream in Node.js.**
    - **Answer:** `db.collection.watch()` watches one collection; `db.watch()` watches a database; `db.getMongo().watch()` watches an entire deployment.
      ```javascript
      const changeStream = employees.watch();
      changeStream.on("change", (event) => { /* handle event */ });
      changeStream.on("error", (error) => { console.error("Change stream error:", error); });
      ```
      On shutdown (`SIGINT`), close the stream and client: `await changeStream.close(); await client.close();`.

15. **[Hard | Scenario / Comparison] How should resume tokens be persisted in production to prevent skipped or duplicate event processing?**
    - **Answer:** Process an event successfully before saving its resume token (`event._id`). Save the business result and the checkpoint atomically when both reside in the same database; otherwise a crash can cause skipped or repeated events. Design Change Stream handlers to be idempotent, and do not assume independent async handlers finish in arrival order.

16. **[Easy | Practical / Code] Why is polling problematic compared to Change Streams, and how do you filter for both `insert` and `update` events?**
    - **Answer:** Polling sends repeated database queries, adds unnecessary DB load, may delay change detection, and needs extra app logic. Filter for `insert` and `update`:
      ```javascript
      db.orders.watch([{ $match: { operationType: { $in: ["insert", "update"] } } }])
      ```

---

## Lesson 58: MongoDB Production Best Practices
Source: [`58_MongoDB Production Best Practices.md`](./6_Production%20MongoDB%20Concepts/58_MongoDB%20Production%20Best%20Practices.md)

1. **[Easy | Conceptual] What are MongoDB production best practices?**
   - **Answer:** Guidelines across four major areas—Schema Design, Indexing, Security, and Performance Optimization—plus Monitoring and Maintenance, to keep MongoDB applications secure, fast, reliable, scalable, and maintainable.

2. **[Medium | Scenario / Comparison] When should you use embedding versus referencing?**
   - **Answer:** Use **embedding** when related data is usually accessed together, child data is small, the relationship is one-to-one or one-to-few, and embedded data does not grow without limits (enabling fewer queries and atomic single-document updates). Use **referencing** when related data can grow significantly, is shared across multiple documents, needs independent updates, or embedding would create overly large documents.

3. **[Medium | Conceptual] Why should we avoid unbounded arrays?**
   - **Answer:** An array that grows without limit causes document size to keep increasing toward MongoDB's 16 MB maximum document size and makes reading and updating documents expensive. Instead, store child records (e.g., orders) in a separate collection and reference the parent (`customerId`).

4. **[Easy | Conceptual] What is schema validation?**
   - **Answer:** MongoDB JSON Schema validation (`$jsonSchema` validator) enforces document structures at the collection level—ensuring required fields are present, preventing invalid data types, and enforcing basic data rules (such as `minimum`).

5. **[Medium | Conceptual] Why should we avoid creating too many indexes?**
   - **Answer:** While indexes speed up reads, they require additional storage, slow down `insert` operations, slow down updates and deletes when indexed fields change, and require maintenance. Indexes should be created based on actual query patterns.

6. **[Easy | Conceptual] What is a compound index?**
   - **Answer:** An index containing multiple fields (e.g., `{ department: 1, status: 1 }`). Field order matters and should match actual query patterns.

7. **[Medium | Practical / Code] How do you identify a slow query?**
   - **Answer:** Use `.explain("executionStats")` to check `executionTimeMillis`, `totalDocsExamined`, `totalKeysExamined`, `nReturned`, index usage, whether sorting requires an in-memory operation, and whether unnecessary data is returned (also use `db.currentOp()` and `db.getProfilingStatus()`).

8. **[Easy | Scenario / Comparison] What is the difference between `COLLSCAN` and `IXSCAN`?**
   - **Answer:** `COLLSCAN` scans documents in a collection, whereas `IXSCAN` scans an index to locate matching documents. A `COLLSCAN` is not automatically bad—it can be reasonable for small collections or queries needing most documents.

9. **[Easy | Conceptual] What is the principle of least privilege?**
   - **Answer:** Giving users only the permissions they need (e.g., `readWrite` on a specific app DB, `read` for reporting, admin permissions for DBAs), and avoiding giving every application user the `root` role.

10. **[Easy | Conceptual] Why should we enable TLS?**
    - **Answer:** TLS encrypts communication between the application and MongoDB; without encryption, data transmitted over an insecure network may be exposed.

11. **[Easy | Conceptual] Why is connection pooling important?**
    - **Answer:** Connection pooling reuses existing database connections instead of creating a new `MongoClient`/connection per API request, reducing connection creation overhead, improving resource utilization, and helping handle concurrent requests.

12. **[Medium | Scenario / Comparison] What is the difference between offset pagination and range-based pagination?**
    - **Answer:** Offset pagination uses `.sort({ _id: 1 }).skip(N).limit(10)`. For very large datasets, range-based pagination avoids large `.skip()` values by filtering relative to the previous page's last document ID (e.g., `find({ _id: { $gt: lastSeenId } }).sort({ _id: 1 }).limit(10)`).

13. **[Medium | Conceptual] How do you plan MongoDB backups?**
    - **Answer:** Include automated backups, appropriate backup frequency, separately protected backup copies, point-in-time recovery where required, and regular restore testing (since a backup is useful only if you can successfully restore it).

14. **[Medium | Practical / Code] How do you monitor MongoDB in production?**
    - **Answer:** Continuously track connections, query performance, CPU, memory, disk, replication lag, indexes, and errors using commands like `db.serverStatus()`, `db.currentOp()`, `db.getProfilingStatus()`, and `rs.status()`, alongside tools like MongoDB Atlas Monitoring, Prometheus, Grafana, Datadog, and AWS CloudWatch.

15. **[Medium | Scenario / Comparison] How would you improve the performance of a MongoDB application?**
    - **Answer:** Create indexes on frequently queried fields, analyze slow queries with `explain("executionStats")`, use projections to return only needed fields, paginate results (using range-based pagination for very large datasets), use `bulkWrite` for batch writes, reuse connections via connection pooling (`maxPoolSize`), and design schemas appropriately (embedding/referencing, avoiding unbounded arrays, proper data types).

16. **[Hard | Scenario / Comparison] How do you make MongoDB production-ready?**
    - **Answer:** Focus on schema design, indexing, security, and performance optimization. Design schemas based on access patterns (embedding vs referencing), avoid unbounded arrays, and use schema validation. Index frequently queried fields, analyze slow queries with `explain("executionStats")`, and avoid unnecessary indexes. Enable authentication, follow least privilege, configure TLS, restrict network access, and protect credentials. Optimize performance with projections, pagination, bulk operations, and connection pooling. Finally, monitor metrics, configure backups, and regularly test recovery procedures.

17. **[Medium | Practical / Code] Write a MongoDB command to create an `employees` collection with `$jsonSchema` validation requiring `name` (string), `email` (string), and `age` (integer >= 18).**
    - **Answer:**
      ```javascript
      db.createCollection("employees", {
        validator: {
          $jsonSchema: {
            bsonType: "object",
            required: ["name", "email", "age"],
            properties: {
              name: { bsonType: "string" },
              email: { bsonType: "string" },
              age: { bsonType: "int", minimum: 18 }
            }
          }
        }
      });
      ```

18. **[Easy | Practical / Code] How do projections and `bulkWrite` optimize MongoDB reads and writes in production?**
    - **Answer:** Projections (`db.employees.find({ department: "IT" }, { name: 1, email: 1 })`) return only required fields, reducing data transfer, response payload size, and application memory usage. `bulkWrite` sends multiple write operations together, reducing communication overhead and improving batch write efficiency.

19. **[Medium | Practical / Code] Write a range-based pagination query using `lastSeenId` and explain why it is recommended for very large datasets.**
    - **Answer:**
      ```javascript
      db.employees.find({ _id: { $gt: lastSeenId } })
        .sort({ _id: 1 })
        .limit(10);
      ```
      It avoids loading thousands of documents at once and avoids large `.skip()` values on very large datasets.

20. **[Easy | Conceptual] Why should you avoid storing numbers, booleans, dates, and currency as strings in MongoDB documents?**
    - **Answer:** Choosing proper data types (such as numbers for `age`, booleans for `isActive`, `new Date()` for `createdAt`, and `Decimal128("50000.50")` for `salary`) improves validation, sorting, filtering, and calculations compared to storing values as strings.
