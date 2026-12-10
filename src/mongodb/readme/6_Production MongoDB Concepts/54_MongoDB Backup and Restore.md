# Lesson 54 – MongoDB Backup and Restore

## 1. What is Database Backup?

A database backup is a copy of database data saved separately so that it can be restored when needed.

For example, if someone accidentally deletes all employee records, a previous backup can help recover the deleted data.

### Why do we need backups?

- Accidental deletion or updates.
- Hardware failure.
- Database corruption.
- Application bugs.
- Cyberattacks or ransomware.
- Migration to another server.
- Disaster recovery.

## 2. MongoDB Backup Methods

MongoDB provides different backup approaches.

| Method | Purpose |
|---|---|
| `mongodump` | Creates a logical backup of MongoDB data |
| `mongorestore` | Restores a backup created by `mongodump` |
| Filesystem snapshot | Captures database files at the storage level |
| Cloud backup | Uses managed backup features, such as MongoDB Atlas backups |

For learning and logical backups, we focused on `mongodump` and `mongorestore`.

## 3. What is `mongodump`?

`mongodump` is a MongoDB Database Tools command used to export database data into BSON files.

Difference between MongoDB tools:

- `mongosh` – Interact with MongoDB.
- `mongodump` – Create database backups.
- `mongorestore` – Restore database backups.

## 4. Check MongoDB Database Tools Installation

`mongodump` and `mongorestore` are part of MongoDB Database Tools. They may need to be installed separately from MongoDB Server.

Check installation using PowerShell:

```powershell
mongodump --version
mongorestore --version
```

If commands are not recognized, install MongoDB Database Tools:

https://www.mongodb.com/try/download/database-tools

Add the tools' `bin` directory to Windows PATH if required.

## 5. Back Up a Specific Database

Example: Back up the `company` database.

Create a backup directory:

```powershell
New-Item -ItemType Directory -Path "C:\MongoDBBackups" -Force
```

Run:

```powershell
mongodump --host localhost --port 27017 --db company --out "C:\MongoDBBackups"
```

Because authentication is enabled, use:

```powershell
mongodump --host localhost --port 27017 --db company --out "C:\MongoDBBackups" --username admin --authenticationDatabase admin
```

The tool prompts for the password if `--password` is omitted.

### Expected Backup Structure

```text
C:\MongoDBBackups
    |
    └── company
          |
          ├── employees.bson
          ├── users.bson
          ├── auth_test.bson
          └── employees.metadata.json
```

Actual files depend on the collections in the database.

**Security note:** Backups contain sensitive data. Protect backup files using suitable file permissions and encryption. Never commit them to Git.

## 6. Back Up the Entire MongoDB Instance

To back up all databases accessible to the backup user, omit `--db`:

```powershell
mongodump --host localhost --port 27017 --out "C:\MongoDBBackups\full-backup" --username admin --authenticationDatabase admin
```

The backup user must have the required privileges to read the databases and collections.

## 7. Back Up a Specific Collection

Example: Back up only the `employees` collection.

```powershell
mongodump --host localhost --port 27017 --db company --collection employees --out "C:\MongoDBBackups\employees-backup" --username admin --authenticationDatabase admin
```

Use cases:

- Migrating one collection.
- Creating a copy before a risky update.
- Restoring a specific collection.

## 8. What is `mongorestore`?

`mongorestore` is a MongoDB Database Tools command used to restore data from a `mongodump` backup.

It reads BSON backup files and inserts the documents into MongoDB.

## 9. Restore a Database

Suppose the backup is available at:

```text
C:\MongoDBBackups\company
```

Restore it:

```powershell
mongorestore --host localhost --port 27017 --username admin --authenticationDatabase admin "C:\MongoDBBackups\company"
```

The restored database will be named `company`, based on the backup folder structure.

Verify using `mongosh`:

```javascript
use company

show collections

db.employees.find()
```

If collections already exist, restoration normally inserts documents into them. Existing documents with the same `_id` can cause duplicate-key errors.

## 10. Restore Using `--drop`

To replace existing collection data with the backup:

```powershell
mongorestore --host localhost --port 27017 --username admin --authenticationDatabase admin --drop "C:\MongoDBBackups\company"
```

### What does `--drop` do?

- Drops each target collection before restoring it.
- Restores the collection from the backup.
- Does not automatically remove collections that are not present in the backup.

**Important:** `--drop` can delete existing collection data. Verify the target database and backup before executing it. Test restoration in a separate database first.

## 11. Backup and Restore Using Archive Format

Instead of creating separate BSON files in a directory, MongoDB supports a single archive file.

### Create Archive Backup

```powershell
mongodump --host localhost --port 27017 --db company --archive="C:\MongoDBBackups\company.archive" --username admin --authenticationDatabase admin
```

### Restore Archive

```powershell
mongorestore --host localhost --port 27017 --archive="C:\MongoDBBackups\company.archive" --username admin --authenticationDatabase admin
```

### Create Compressed Archive

```powershell
mongodump --host localhost --port 27017 --db company --archive="C:\MongoDBBackups\company.gz" --gzip --username admin --authenticationDatabase admin
```

### Restore Compressed Archive

```powershell
mongorestore --host localhost --port 27017 --archive="C:\MongoDBBackups\company.gz" --gzip --username admin --authenticationDatabase admin
```

Archive format is useful when storing or transferring a database backup as one file.

## 12. Backup with Compression

MongoDB Database Tools support gzip compression.

For a directory backup:

```powershell
mongodump --host localhost --port 27017 --db company --gzip --out "C:\MongoDBBackups\company-compressed" --username admin --authenticationDatabase admin
```

Restore:

```powershell
mongorestore --host localhost --port 27017 --gzip "C:\MongoDBBackups\company-compressed" --username admin --authenticationDatabase admin
```

Compression reduces backup storage requirements depending on the data.

## 13. Backup in a Replica Set Environment

MongoDB supports backup operations in replica set environments.

One important option is `--oplog`.

```powershell
mongodump --host localhost --port 27017 --oplog --out "C:\MongoDBBackups\replica-backup" --username admin --authenticationDatabase admin
```

### What is `--oplog`?

It captures oplog entries during the dump so the backup can represent a consistent point in time while writes are happening.

Restore using:

```powershell
mongorestore --host localhost --port 27017 --oplogReplay "C:\MongoDBBackups\replica-backup" --username admin --authenticationDatabase admin
```

Important limitations:

- `--oplog` is intended for a full replica set dump.
- Do not combine it with `--db` or `--collection`.
- The dump must contain the required oplog data.
- It is not a replacement for a tested production backup strategy.

## 14. Backup vs Replication

These concepts are different.

| Backup | Replication |
|---|---|
| Creates a separate copy of data | Maintains copies across replica set members |
| Used for recovery from data loss | Used for high availability and failover |
| Can restore an earlier backup | Normally replicates current changes |
| Can protect against accidental deletion if an earlier backup exists | Accidental deletions are also replicated |

### Example

Suppose someone accidentally deletes all employee documents.

- Replication copies that deletion to secondary members.
- A previous backup may allow recovery of the deleted documents.

Therefore, replication is not a replacement for backup.

## 15. Production Backup Best Practices

In production applications:

1. Schedule automated backups.
2. Store backups separately from the database server.
3. Encrypt backup files and protect access.
4. Define backup retention policies.
5. Monitor backup job success and failure.
6. Test restoration regularly.
7. Keep multiple backup copies in different locations.
8. Protect backup credentials.
9. Document the recovery procedure.
10. Define recovery objectives.

## 16. RPO and RTO

### RPO – Recovery Point Objective

RPO defines the maximum acceptable amount of data loss measured in time.

Example:

An RPO of 1 hour means the organization aims to recover data with no more than approximately one hour of data loss.

### RTO – Recovery Time Objective

RTO defines the maximum acceptable time required to restore a service after a failure.

Example:

An RTO of 2 hours means the service should be restored within two hours.

| Term | Meaning | Example |
|---|---|---|
| RPO | Maximum acceptable data loss window | 1 hour |
| RTO | Maximum acceptable recovery time | 2 hours |

## 17. Practical Exercise – Backup and Restore

Perform a complete backup and restore test using the existing `company` database.

### Task 1 – Check Existing Data

In `mongosh`:

```javascript
use company

show collections

db.employees.countDocuments()
db.auth_test.find()
```

### Task 2 – Create a Backup

In PowerShell:

```powershell
mongodump --host localhost --port 27017 --db company --out "C:\MongoDBBackups" --username admin --authenticationDatabase admin
```

Enter your admin password when prompted.

### Task 3 – Verify the Backup

```powershell
Get-ChildItem "C:\MongoDBBackups\company"
```

Check that BSON files are present.

### Task 4 – Restore into a Separate Database

Instead of replacing the original `company` database, restore it as `company_restore`.

```powershell
mongorestore --host localhost --port 27017 --username admin --authenticationDatabase admin --nsFrom="company.*" --nsTo="company_restore.*" "C:\MongoDBBackups"
```

This renames the restored namespaces to the new database.

### Task 5 – Verify Restored Data

In `mongosh`:

```javascript
use company_restore

show collections

db.employees.find()
db.auth_test.find()
```

Compare the restored data with the original `company` database.

**Exercise Goal:** Successfully create a backup and restore it into a different database without modifying the original database.

## 18. Important Interview Questions

**1. What is MongoDB backup?**

A backup is a separate copy of database data that can be used to recover information after accidental deletion, corruption, or system failure.

**2. What is `mongodump`?**

`mongodump` is a MongoDB Database Tools utility used to export database data into BSON backup files.

**3. What is `mongorestore`?**

`mongorestore` restores MongoDB data from backups created using `mongodump`.

**4. What is the difference between `mongodump` and `mongorestore`?**

`mongodump` creates a backup, whereas `mongorestore` restores data from that backup.

**5. How do you back up a specific database?**

```powershell
mongodump --db company --out "C:\MongoDBBackups"
```

**6. How do you restore a database?**

```powershell
mongorestore "C:\MongoDBBackups\company"
```

**7. What is the purpose of `--drop`?**

It drops each target collection before restoring it from the backup.

**8. What is the purpose of `--gzip`?**

It enables compression during backup or restoration to reduce storage requirements.

**9. What is the difference between backup and replication?**

Backup provides a separate recoverable copy of data, whereas replication maintains copies across replica set members for availability and failover.

**10. What is RPO?**

Recovery Point Objective defines the maximum acceptable amount of data loss measured in time.

**11. What is RTO?**

Recovery Time Objective defines the maximum acceptable time to restore a service after failure.

**12. Why should we test database restoration?**

A successful backup does not guarantee a successful restore. Testing confirms that the backup is usable and the recovery process works.

## 19. Lesson Summary

Topics covered:

1. Database backup and why it is required.
2. MongoDB backup methods.
3. `mongodump` and its usage.
4. Backing up databases and individual collections.
5. `mongorestore` and its usage.
6. Restoring with `--drop`.
7. Archive and gzip backup formats.
8. Backup in replica set environments using `--oplog`.
9. Backup vs replication.
10. Production backup best practices.
11. RPO and RTO.
12. Practical backup and restore exercise.

### Key Interview Takeaway

"In MongoDB, I use `mongodump` to create logical backups and `mongorestore` to recover the data. In production, I follow scheduled backups, secure backup storage, retention policies, and regular restore testing. I also define RPO and RTO to meet disaster recovery requirements."

---

**Next Lesson: Lesson 55 – MongoDB Atlas**