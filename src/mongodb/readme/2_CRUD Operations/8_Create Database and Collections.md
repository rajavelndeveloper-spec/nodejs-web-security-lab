# Lesson 8: Create Database and Collections in MongoDB

## 1. Database and Collection

MongoDB organizes data using the following hierarchy:

- **Database:** Container for collections.
- **Collection:** Container for documents.
- **Document:** Individual record stored in BSON format.

### SQL vs MongoDB

| PostgreSQL | MongoDB |
|---|---|
| Database | Database |
| Table | Collection |
| Row | Document |
| Column | Field |

---

## 2. Creating or Switching Databases

Use the `use` command to switch to a database.

```javascript
use company
```

Verify the current database:

```javascript
db
```

### Important

`use company` does not necessarily create the database physically. MongoDB creates the database when data is inserted or a collection is created.

---

## 3. Verify Databases

List databases:

```javascript
show dbs
```

A database may not appear in `show dbs` until it contains data or a collection.

---

## 4. Explicit Collection Creation

Create a collection manually:

```javascript
db.createCollection("employees")
```

Expected output:

```javascript
{ ok: 1 }
```

List collections:

```javascript
show collections
```

---

## 5. Automatic Collection Creation

MongoDB automatically creates a collection when inserting a document into a collection that doesn't exist.

```javascript
db.departments.insertOne({
    name: "Engineering",
    location: "Chennai"
})
```

MongoDB automatically creates the `departments` collection.

Verify:

```javascript
show collections
```

---

## 6. Creating Multiple Collections

Create an Employee Management database:

```javascript
use employee_management
```

Create collections:

```javascript
db.createCollection("employees")

db.createCollection("departments")

db.createCollection("projects")

db.createCollection("attendance")
```

Verify:

```javascript
show collections
```

---

## 7. Creating Collections with Options

MongoDB supports collection options.

### Capped Collection

```javascript
db.createCollection("logs", {
    capped: true,
    size: 100000,
    max: 1000
})
```

| Option | Description |
|---|---|
| `capped` | Creates a fixed-size collection |
| `size` | Maximum storage size in bytes |
| `max` | Maximum number of documents |

Capped collections automatically remove older documents when the configured limits are reached.

Use cases include limited log storage and event history.

---

## 8. Collection Inspection

### List collections

```javascript
show collections
```

### Get collection statistics

```javascript
db.employees.stats()
```

### Check whether a collection exists

```javascript
db.getCollectionNames().includes("employees")
```

### Access a collection by name

```javascript
db.getCollection("employees")
```

---

## 9. MongoDB Compass

Practiced database and collection creation using MongoDB Compass.

Steps:

1. Connect to `mongodb://localhost:27017`.
2. Click **Create Database**.
3. Enter the database name.
4. Enter the initial collection name.
5. Click **Create Database**.
6. Create additional collections using **Create Collection**.

---

## 10. Explicit vs Automatic Collection Creation

| Explicit Creation | Automatic Creation |
|---|---|
| `db.createCollection()` | `insertOne()` |
| Collection is created manually | Collection is created during insertion |
| Useful when collection options are required | Useful for normal application inserts |

---

## 11. Deleting Collections and Databases

### Delete a collection

```javascript
db.employees.drop()
```

### Delete the current database

```javascript
db.dropDatabase()
```

**Warning:** These commands permanently remove the collection or database.

---

## 12. Practical Exercise: Student Management Database

Database: `student_management`

Collections:

- `students`
- `courses`
- `teachers`
- `enrollments`

### Tasks Completed / Practiced

1. Switched to `student_management`.
2. Explicitly created `students` and `courses`.
3. Created `teachers` automatically using document insertion.
4. Created `enrollments` automatically using document insertion.
5. Verified collections using `show collections`.
6. Verified databases using `show dbs`.
7. Verified database and collections using MongoDB Compass.

---

## 13. Interview Questions

### Q1. How do you create a database in MongoDB?

```javascript
use company
```

MongoDB physically creates the database when data or a collection is created.

### Q2. How do you create a collection?

```javascript
db.createCollection("employees")
```

### Q3. Can MongoDB automatically create collections?

Yes. MongoDB automatically creates a collection when inserting a document into a collection that doesn't exist.

### Q4. What is a capped collection?

A fixed-size collection that automatically removes older documents when its configured storage limit is reached.

### Q5. How do you delete a collection?

```javascript
db.employees.drop()
```

### Q6. How do you delete a database?

```javascript
db.dropDatabase()
```

---

## 14. Key Takeaways

- `use` switches the current database context.
- A database is generally created physically when a collection or data is created.
- `db.createCollection()` explicitly creates collections.
- MongoDB can automatically create collections during document insertion.
- Collections can be created with additional options.
- `show dbs` lists databases containing stored data or collections.
- `show collections` lists collections in the current database.
- MongoDB Compass provides a GUI for database and collection management.
- `drop()` removes a collection.
- `dropDatabase()` removes the current database.

---

## Lesson 8 Completion

**Topics covered:**

- Database creation and switching
- Database existence and visibility
- Explicit collection creation
- Automatic collection creation
- Collection options
- Capped collections
- Collection inspection
- Database and collection deletion
- MongoDB Compass practical usage
