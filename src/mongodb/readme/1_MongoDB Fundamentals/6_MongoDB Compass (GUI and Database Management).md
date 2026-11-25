# Lesson 6 – MongoDB Compass (GUI and Database Management)

## 1. What is MongoDB Compass?

MongoDB Compass is an official GUI (Graphical User Interface) application for MongoDB.

Instead of executing every database operation through the terminal, we can perform operations visually.

### Features

- Create databases.
- Create collections.
- Insert documents.
- Update documents.
- Delete documents.
- Search documents.
- Create indexes.
- Build aggregation pipelines.
- Configure document validation.

## 2. Connect MongoDB Compass to MongoDB Server

First, make sure MongoDB Windows service is running.

Open MongoDB Compass and enter the connection string:

```text
mongodb://localhost:27017
```

Click Connect.

### Connection String Explanation

| Part | Meaning |
|---|---|
| mongodb:// | MongoDB protocol |
| localhost | Local computer |
| 27017 | MongoDB default port |

Once connected, Compass displays the databases available on the server.

## 3. Explore Default System Databases

You may initially see these databases:

| Database | Purpose |
|---|---|
| admin | Administrative operations and authentication-related data |
| config | Metadata used by MongoDB, particularly in sharded clusters |
| local | Instance-specific data, including replication-related data |

These are system databases.

**Important:** Don't modify these system databases during initial practice.

## 4. Create a Database and Collection

Let's create an Employee Management System database.

### Database Name

`company`

### Collection Name

`employees`

Steps:

1. Click Create Database.
2. Enter database name: `company`.
3. Enter collection name: `employees`.
4. Click Create Database.

Expected structure:

```text
company
   |
   └── employees
```

**Important:** MongoDB creates a database when it is first populated with data. Creating its first collection makes it visible.

## 5. Insert Your First Document

Open the `employees` collection.

Click Add Data → Insert Document.

Insert the following document:

```json
{
  "name": "Raj",
  "age": 24,
  "designation": "Frontend Developer",
  "department": "IT",
  "skills": ["Angular", "Node.js", "MongoDB"],
  "isActive": true
}
```

Click Insert.

MongoDB automatically generates an `_id` if you don't provide one.

## 6. Explore the Documents Tab

After inserting a document, you can view it inside the collection.

Fields include:

- `_id`
- `name`
- `age`
- `designation`
- `department`
- `skills`
- `isActive`

Compass provides a visual representation of documents.

Depending on the Compass version, you can switch between document and JSON views.

## 7. Insert Multiple Documents

Add two more employees.

### Employee 2

```json
{
  "name": "Arun",
  "age": 25,
  "designation": "Backend Developer",
  "department": "IT",
  "skills": ["Python", "FastAPI"],
  "isActive": true
}
```

### Employee 3

```json
{
  "name": "Kumar",
  "age": 27,
  "designation": "Database Administrator",
  "department": "Operations",
  "skills": ["PostgreSQL", "MongoDB"],
  "isActive": false
}
```

Now the employees collection contains three documents.

## 8. Query Documents Using Compass

The Filter option allows us to search documents without writing a complete application.

### Find Employees by Age

```javascript
{ age: 25 }
```

### Find Employees in IT Department

```javascript
{ department: "IT" }
```

### Find Employees Older Than 24

```javascript
{ age: { $gt: 24 } }
```

### Find Active Employees

```javascript
{ isActive: true }
```

### Find Employees Who Know MongoDB

```javascript
{ skills: "MongoDB" }
```

Click Find to execute the filter.

Query operators will be covered in detail during the CRUD lessons.

## 9. Update Documents Using Compass

Suppose we want to change Raj's designation.

Find Raj's document and click the edit icon.

Change the designation to:

```json
{
  "designation": "Senior Frontend Developer"
}
```

Save the changes.

### Equivalent mongosh Command

```javascript
db.employees.updateOne(
  { name: "Raj" },
  {
    $set: {
      designation: "Senior Frontend Developer"
    }
  }
)
```

Explanation:

- `updateOne()` updates one matching document.
- `$set` changes the specified field.
- `{ name: "Raj" }` identifies the document.

## 10. Delete Documents Using Compass

Suppose we want to delete Kumar's document.

Steps:

1. Find Kumar's document.
2. Click the delete icon.
3. Confirm deletion.

### Equivalent mongosh Command

```javascript
db.employees.deleteOne({
  name: "Kumar"
})
```

**Warning:** Always verify your filter before confirming a deletion.

## 11. Important MongoDB Compass Tabs

| Tab | Purpose |
|---|---|
| Documents | View, insert, update, delete and filter documents |
| Aggregations | Build aggregation pipelines |
| Indexes | View and create indexes |
| Validation | Configure document validation rules |

These features will be covered in their respective lessons.

## 12. MongoDB Compass vs mongosh

| Feature | Compass | mongosh |
|---|---|---|
| Interface | GUI | CLI |
| Create database | Visual | Commands |
| Insert documents | Visual editor | JavaScript-like commands |
| Query documents | Filter interface | Query commands |
| Update documents | Visual editor | Update commands |
| Delete documents | Visual interface | Delete commands |
| Automation | Limited | Scriptable |

**Key Takeaway:**

- Compass is useful for visually exploring and managing data.
- mongosh is useful for learning and executing MongoDB commands.
- Both tools interact with the same MongoDB server.

## 13. Practical Exercise – Employee Management System

### Step 1: Create Database

`company`

### Step 2: Create Collection

`employees`

### Step 3: Insert Three Documents

#### Employee 1

```json
{
  "name": "Raj",
  "age": 24,
  "department": "IT",
  "salary": 45000,
  "isActive": true
}
```

#### Employee 2

```json
{
  "name": "Arun",
  "age": 26,
  "department": "HR",
  "salary": 50000,
  "isActive": true
}
```

#### Employee 3

```json
{
  "name": "Kumar",
  "age": 29,
  "department": "IT",
  "salary": 65000,
  "isActive": false
}
```

### Step 4: Perform Operations

- Find employees belonging to IT.
- Find employees older than 25.
- Find active employees.
- Change Raj's salary to 55000.
- Change Arun's department to Finance.
- Delete Kumar's document.

### Step 5: Verify Results

Verify that the final collection contains the expected documents.

## 14. Important Interview Questions

**Q1. What is MongoDB Compass?**

MongoDB Compass is an official graphical interface used to explore and manage MongoDB databases.

**Q2. Can we perform CRUD operations using Compass?**

Yes. We can insert, find, update and delete documents.

**Q3. What is the difference between Compass and mongosh?**

Compass provides a graphical interface, whereas mongosh provides a command-line interface.

**Q4. What is the Filter option in Compass?**

It allows us to search for documents using MongoDB query expressions.

**Q5. Can we create indexes using Compass?**

Yes. We can view and create indexes using the Indexes tab.

**Q6. Does Compass store data separately from MongoDB Server?**

No. Compass is a client application. It sends operations to MongoDB Server, where the actual data is stored.

## 15. Key Takeaways

- MongoDB Compass is an official GUI application.
- We can connect using `mongodb://localhost:27017`.
- We can create databases and collections.
- We can insert, update and delete documents.
- We can filter documents using query expressions.
- Compass provides Aggregations, Indexes and Validation tabs.
- Compass and mongosh interact with the same MongoDB server.

---

## Lesson 6 – Completion Checklist

- [x] MongoDB Compass Introduction
- [x] Connect to MongoDB Server
- [x] Explore System Databases
- [x] Create Database and Collection
- [x] Insert Documents
- [x] View Documents
- [x] Filter Documents
- [x] Update Documents
- [x] Delete Documents
- [x] Explore Compass Tabs
- [x] Practical Exercise
- [x] Interview Questions
