# Lesson 7 – MongoDB Shell (mongosh)

## 1. What is mongosh?

`mongosh` stands for MongoDB Shell.

It is an interactive JavaScript and Node.js REPL environment used to communicate with MongoDB Server.

Using mongosh, we can:

- Connect to MongoDB.
- Create databases.
- Create collections.
- Insert documents.
- Find documents.
- Update documents.
- Delete documents.
- Execute JavaScript expressions.
- Manage database operations.

## 2. Connect to MongoDB Using mongosh

Open PowerShell or Command Prompt.

Run:

```powershell
mongosh
```

Alternatively:

```powershell
mongosh "mongodb://localhost:27017"
```

Expected output:

```text
Current Mongosh Log ID: ...
Connecting to: mongodb://127.0.0.1:27017/
Using MongoDB: ...
Using Mongosh: ...

test>
```

The `test>` prompt means we are currently using the `test` database context.

**Important:** `test` is the default database context when connecting without specifying another database. It does not necessarily mean that the database has already been physically created.

## 3. Basic mongosh Commands

### Check Current Database

```javascript
db
```

Displays the current database context.

### Show All Databases

```javascript
show dbs
```

Displays databases currently available on the server.

### Switch Database

```javascript
use company
```

Switches the current database context to `company`.

The database is generally created when data is first stored in it.

### Show Collections

```javascript
show collections
```

Displays collections in the current database.

### Clear Terminal

```powershell
cls
```

Clears the PowerShell or Command Prompt screen.

**Note:** `cls` is a Windows terminal command, not a MongoDB database command.

## 4. Understanding the `db` Object

In mongosh, `db` is a built-in object that represents the current database.

Example:

```javascript
use company
```

Now:

```javascript
db
```

Returns the current database context.

We can access collections through the `db` object.

```javascript
db.employees
```

This references the `employees` collection in the current database.

### Examples

| Expression | Meaning |
|---|---|
| `db` | Current database |
| `db.employees` | Employees collection |
| `db.departments` | Departments collection |
| `db.orders` | Orders collection |

## 5. Create a Database and Collection

### Step 1: Switch Database

```javascript
use company
```

### Step 2: Create Collection

```javascript
db.createCollection("employees")
```

Expected output:

```javascript
{ ok: 1 }
```

### Step 3: Verify Collection

```javascript
show collections
```

Expected output:

```text
employees
```

### Step 4: Check Databases

```javascript
show dbs
```

Now `company` should appear because we created a collection inside it.

## 6. Insert Documents Using mongosh

### Insert One Document

```javascript
db.employees.insertOne({
  name: "Raj",
  age: 24,
  designation: "Frontend Developer",
  department: "IT",
  salary: 45000,
  isActive: true
})
```

Expected output:

```javascript
{
  acknowledged: true,
  insertedId: ObjectId("...")
}
```

MongoDB automatically generates an `_id` if you don't provide one.

### Insert Multiple Documents

```javascript
db.employees.insertMany([
  {
    name: "Arun",
    age: 26,
    designation: "Backend Developer",
    department: "IT",
    salary: 55000,
    isActive: true
  },
  {
    name: "Kumar",
    age: 29,
    designation: "Database Administrator",
    department: "Operations",
    salary: 65000,
    isActive: false
  }
])
```

This inserts multiple documents in one operation.

## 7. Read Documents Using mongosh

### Find All Documents

```javascript
db.employees.find()
```

Returns all matching documents.

### Find One Document

```javascript
db.employees.findOne()
```

Returns one matching document.

### Find by Condition

```javascript
db.employees.find({
  department: "IT"
})
```

Returns employees belonging to the IT department.

### Pretty Output

```javascript
db.employees.find().pretty()
```

Formats the output for easier reading in mongosh.

## 8. Update Documents Using mongosh

Suppose we want to change Raj's salary.

```javascript
db.employees.updateOne(
  { name: "Raj" },
  {
    $set: {
      salary: 50000
    }
  }
)
```

Explanation:

- `updateOne()` updates one matching document.
- `{ name: "Raj" }` is the filter.
- `$set` changes the specified field.

### Verify the Update

```javascript
db.employees.findOne({
  name: "Raj"
})
```

## 9. Delete Documents Using mongosh

Suppose we want to delete Kumar.

```javascript
db.employees.deleteOne({
  name: "Kumar"
})
```

This deletes one matching document.

Verify:

```javascript
db.employees.find()
```

**Important:** Always verify the filter before running delete operations.

## 10. Other Useful mongosh Commands

| Command | Purpose |
|---|---|
| `show dbs` | Display databases |
| `show collections` | Display collections |
| `db` | Show current database |
| `db.getName()` | Get current database name |
| `db.getCollectionNames()` | Get collection names |
| `db.getCollection("employees")` | Access a collection by name |
| `db.stats()` | Display database statistics |
| `db.employees.countDocuments()` | Count documents |
| `db.employees.drop()` | Delete a collection |
| `db.dropDatabase()` | Delete the current database |
| `exit` | Exit mongosh |

**Warning:** `drop()` and `dropDatabase()` permanently remove the respective collection or database. Use them carefully.

### Difference Between `db.employees` and `db.getCollection()`

Both can access a collection.

```javascript
db.employees.find()
```

Alternatively:

```javascript
db.getCollection("employees").find()
```

The second approach is useful when collection names contain special characters or don't work conveniently with dot notation.

## 11. Execute JavaScript Inside mongosh

Since mongosh supports JavaScript, we can declare variables and execute JavaScript expressions.

### Example 1: Variables

```javascript
const employeeName = "Raj";
const employeeAge = 24;

console.log(employeeName);
console.log(employeeAge);
```

### Example 2: JavaScript Functions

```javascript
function greetEmployee(name) {
  return `Welcome ${name}`;
}

greetEmployee("Raj");
```

Output:

```text
Welcome Raj
```

### Example 3: Store a Document in a Variable

```javascript
const employee = {
  name: "Suresh",
  age: 28,
  department: "IT"
};

db.employees.insertOne(employee);
```

**Important:** mongosh supports JavaScript, but it is not exactly the same environment as a regular Node.js application. Application packages are not automatically available inside mongosh.

## 12. mongosh vs MongoDB Node.js Driver

| Feature | mongosh | Node.js Driver |
|---|---|---|
| Purpose | Interactive database management | Database operations inside applications |
| Environment | MongoDB Shell | Node.js |
| Usage | Terminal | Backend code |
| Connection | `mongosh` | `MongoClient` |
| CRUD | Supported | Supported |
| Application integration | Not intended as application runtime | Yes |

### mongosh Example

```javascript
db.employees.find()
```

### Node.js Driver Example

```javascript
const employees = await db
  .collection("employees")
  .find({})
  .toArray();
```

Both communicate with MongoDB, but they serve different purposes.

## 13. Practical Exercise – Complete MongoDB Shell Practice

### Step 1: Create Database

```javascript
use learning_mongodb
```

### Step 2: Create Collection

```javascript
db.createCollection("students")
```

### Step 3: Insert Multiple Students

```javascript
db.students.insertMany([
  {
    name: "Raj",
    age: 24,
    course: "Node.js",
    isActive: true
  },
  {
    name: "Arun",
    age: 25,
    course: "Python",
    isActive: true
  },
  {
    name: "Kumar",
    age: 27,
    course: "MongoDB",
    isActive: false
  }
])
```

### Step 4: Perform the Following Operations

1. Display the current database.
2. Display all databases.
3. Display all collections.
4. Retrieve all students.
5. Retrieve only Raj's document.
6. Retrieve students older than 24.
7. Update Arun's age to 26.
8. Delete Kumar's document.
9. Count the remaining students.
10. Verify the final documents.

### Step 5: Verify Using MongoDB Compass

Open Compass and connect to:

```text
mongodb://localhost:27017
```

Find the `learning_mongodb` database and inspect the `students` collection.

You should see the same data created using mongosh.

This confirms that Compass and mongosh interact with the same MongoDB server.

## 14. Important Interview Questions

**Q1. What is mongosh?**

mongosh is an interactive JavaScript-based shell used to communicate with MongoDB Server.

**Q2. What is the difference between mongod and mongosh?**

- `mongod` runs the MongoDB database server.
- `mongosh` is the client shell used to interact with the server.

**Q3. What does `use company` do?**

It switches the current database context to `company`. The database is generally created when data is first stored.

**Q4. What does the `db` object represent?**

It represents the current database in mongosh.

**Q5. How do you display all databases?**

```javascript
show dbs
```

**Q6. How do you display collections?**

```javascript
show collections
```

**Q7. Can we execute JavaScript inside mongosh?**

Yes. mongosh supports JavaScript expressions, variables, functions and MongoDB operations.

**Q8. What is the difference between mongosh and the MongoDB Node.js Driver?**

mongosh is an interactive command-line tool, while the Node.js Driver is a library used to integrate MongoDB operations into Node.js applications.

**Q9. How do you delete a collection?**

```javascript
db.employees.drop()
```

**Q10. How do you delete the current database?**

```javascript
db.dropDatabase()
```

## 15. Key Takeaways

- mongosh is the MongoDB command-line shell.
- `mongod` is the database server process.
- `db` represents the current database.
- `use` switches the current database.
- `show dbs` displays databases.
- `show collections` displays collections.
- `insertOne()` and `insertMany()` insert documents.
- `find()` and `findOne()` retrieve documents.
- `updateOne()` updates documents.
- `deleteOne()` deletes documents.
- mongosh supports JavaScript variables and functions.
- MongoDB Compass and mongosh interact with the same database server.

---

## Lesson 7 – Completion Checklist

- [x] Introduction to mongosh
- [x] Connect to MongoDB
- [x] Basic Shell Commands
- [x] Understanding the `db` Object
- [x] Database and Collection Creation
- [x] Insert Documents
- [x] Read Documents
- [x] Update Documents
- [x] Delete Documents
- [x] JavaScript Inside mongosh
- [x] mongosh vs Node.js Driver
- [x] Practical Exercise
- [x] Interview Questions

- Completed MongoDB Shell (mongosh) fundamentals, including database navigation, collection operations and basic CRUD commands.
- Practiced creating databases and collections, including capped collections and automatic collection creation.
- Practiced inserting documents using insertOne() and insertMany(), including ordered and unordered inserts, nested documents and arrays.
- Learned document retrieval using find(), findOne(), filters, nested-field queries and array matching.
- Practiced comparison operators, logical operators, document updates and update operators such as $set, $inc, $push, $addToSet, $pull, $unset, $rename and others.