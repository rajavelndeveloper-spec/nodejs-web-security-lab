# Lesson 5 – MongoDB Installation and Environment Setup

## 1. MongoDB Components

Before installation, understand the three main MongoDB tools.

### 1. MongoDB Community Server

The actual database server.

Responsibilities:
- Stores documents.
- Processes queries.
- Manages databases and collections.
- Handles database operations.

### 2. MongoDB Shell (mongosh)

A command-line interface used to interact with MongoDB using JavaScript-like commands.

### 3. MongoDB Compass

A graphical interface for managing MongoDB databases.

Features:
- View databases.
- Create collections.
- Insert documents.
- Edit and delete documents.
- Execute queries.
- Explore indexes.
- View aggregation pipelines.

### PostgreSQL vs MongoDB Tools

| MongoDB | PostgreSQL Equivalent |
|---|---|
| MongoDB Server | PostgreSQL Server |
| mongosh | psql |
| MongoDB Compass | pgAdmin / DBeaver |

## 2. Download MongoDB Community Server

Official download:

https://www.mongodb.com/try/download/community

Select:

- Version: Latest stable release.
- Platform: Windows.
- Package: MSI.

### Installation Steps

1. Accept the license agreement.
2. Select Complete installation.
3. Select Install MongoD as a Service.
4. Keep the default service settings.
5. Choose the installation location.
6. Complete the installation.

**Important:** MongoDB Server runs as a Windows service and can start automatically when Windows starts.

## 3. Install MongoDB Shell (mongosh)

Official download:

https://www.mongodb.com/try/download/shell

Select:

- Platform: Windows.
- Package: MSI.

Install mongosh and ensure its executable directory is available through the system PATH.

### Verify Installation

Open PowerShell:

```powershell
mongosh --version
```

If successful, the installed version will be displayed.

**Note:** MongoDB Shell is a separate installation from MongoDB Community Server in the current Windows installation workflow.

## 4. Verify MongoDB Server

Check MongoDB Windows service:

```powershell
Get-Service MongoDB
```

Start MongoDB:

```powershell
Start-Service MongoDB
```

Stop MongoDB:

```powershell
Stop-Service MongoDB
```

Restart MongoDB:

```powershell
Restart-Service MongoDB
```

## 5. Connect Using mongosh

Once MongoDB is running, execute:

```powershell
mongosh
```

Or specify the connection URL:

```powershell
mongosh "mongodb://localhost:27017"
```

Expected shell prompt:

```text
test>
```

This indicates that mongosh is connected to the local MongoDB server.

## 6. Understanding MongoDB Connection URL

Example:

```text
mongodb://localhost:27017
```

| Part | Meaning |
|---|---|
| mongodb:// | MongoDB connection protocol |
| localhost | Local machine |
| 27017 | Default MongoDB port |

### Important Commands

Check whether MongoDB is listening:

```powershell
netstat -ano | findstr :27017
```

Default ports:

| Database | Default Port |
|---|---|
| MongoDB | 27017 |
| PostgreSQL | 5432 |
| Redis | 6379 |
| MySQL | 3306 |

## 7. Install MongoDB Compass

Official download:

https://www.mongodb.com/try/download/compass

Install and open MongoDB Compass.

### Connect to Local MongoDB

Use this connection string:

```text
mongodb://localhost:27017
```

Click Connect.

You can now explore MongoDB databases and collections.

### MongoDB Compass Features

- View databases.
- Create databases.
- Create collections.
- Insert documents.
- Edit documents.
- Delete documents.
- Execute queries.
- Explore indexes.
- View aggregation pipelines.

## 8. MongoDB Data Directory and Configuration

MongoDB stores database files in a configured directory.

For a typical Windows MSI installation, the default data directory is:

```text
C:\Program Files\MongoDB\Server\<version>\data\
```

The configuration file is commonly located at:

```text
C:\Program Files\MongoDB\Server\<version>\bin\mongod.cfg
```

### Example Configuration

```yaml
storage:
  dbPath: C:\Program Files\MongoDB\Server\<version>\data

systemLog:
  destination: file
  path: C:\Program Files\MongoDB\Server\<version>\log\mongod.log
  logAppend: true

net:
  port: 27017
  bindIp: 127.0.0.1
```

### Configuration Explanation

| Setting | Purpose |
|---|---|
| dbPath | Database storage location |
| systemLog.path | Log file location |
| port | MongoDB listening port |
| bindIp | Network interfaces MongoDB listens on |

**Note:** Actual paths may differ depending on installation configuration.

## 9. Common Installation Errors

### Error 1: mongosh is not recognized

Reason:
- MongoDB Shell is not installed.
- mongosh executable directory is missing from PATH.

Solution:
- Verify mongosh installation.
- Add the directory containing mongosh.exe to Windows PATH.
- Open a new terminal.

### Error 2: MongoDB Service Is Not Running

Check:

```powershell
Get-Service MongoDB
```

Start:

```powershell
Start-Service MongoDB
```

### Error 3: Connection Refused

Possible reasons:
- MongoDB service is stopped.
- Incorrect port.
- MongoDB server failed to start.
- Incorrect bind address.

Check MongoDB service status and logs.

### Error 4: Port 27017 Is Already in Use

Check:

```powershell
netstat -ano | findstr :27017
```

Identify the process using the port before changing MongoDB configuration.

## 10. Practical Exercise – Environment Setup

Complete the following tasks:

- [ ] Install MongoDB Community Server.
- [ ] Install MongoDB Shell (mongosh).
- [ ] Install MongoDB Compass.
- [ ] Verify MongoDB Windows service is running.
- [ ] Check mongosh version.
- [ ] Connect using mongosh.
- [ ] Connect using MongoDB Compass.
- [ ] Verify connection using localhost:27017.

## 11. Important Interview Questions

**Q1. What is MongoDB Community Server?**

It is the database server that stores and manages MongoDB documents.

**Q2. What is mongosh?**

It is the MongoDB command-line shell used to interact with MongoDB.

**Q3. What is MongoDB Compass?**

It is a graphical user interface for managing and exploring MongoDB databases.

**Q4. What is the default MongoDB port?**

27017.

**Q5. What is the MongoDB connection string for a local database?**

`mongodb://localhost:27017`

**Q6. What is the difference between mongod and mongosh?**

- `mongod` is the MongoDB database server process.
- `mongosh` is the command-line client used to interact with the server.

**Q7. Where does MongoDB store its data?**

MongoDB stores database files in the directory configured by `storage.dbPath`.

## 12. Key Takeaways

- MongoDB Community Server is the actual database server.
- `mongod` runs the database service.
- `mongosh` is the command-line interface.
- MongoDB Compass provides a graphical interface.
- Default MongoDB port is 27017.
- Local connection URL is `mongodb://localhost:27017`.
- MongoDB stores data in its configured `dbPath`.
- MongoDB can run as a Windows service.

---

## Lesson 5 – Completion Checklist

- [x] MongoDB Community Server Installation
- [x] MongoDB Shell Installation
- [x] MongoDB Compass Installation
- [x] MongoDB Windows Service
- [x] MongoDB Connection String
- [x] Understanding mongod and mongosh
- [x] MongoDB Configuration File
- [x] Practical Connection Testing
- [x] Common Installation Errors
- [x] Interview Questions
