# Lesson 50: MongoDB Authentication

## 1. What is MongoDB Authentication?

MongoDB Authentication verifies the identity of a user or application before allowing it to connect to the MongoDB server.

It checks whether the connecting user has valid credentials.

**Example:** A Node.js application connects to MongoDB using a username and password.

### Why is Authentication Required?

- Prevent unauthorized database access.
- Protect confidential information.
- Control who can connect to MongoDB.
- Separate administrator and application accounts.
- Improve database security.

---

## 2. Authentication vs Authorization

These are two different security concepts.

| Authentication | Authorization |
|---|---|
| Verifies who you are | Checks what you can do |
| Checks credentials | Checks roles and permissions |
| Example: Username and password | Example: Read and write permissions |

**Example:**

A user successfully logs in to MongoDB. This is authentication.

The user can read and insert documents but cannot create database users. This is authorization.

---

## 3. MongoDB Authentication Mechanisms

MongoDB supports different authentication mechanisms.

| Mechanism | Purpose |
|---|---|
| SCRAM-SHA-256 | Username and password authentication |
| SCRAM-SHA-1 | Older password authentication mechanism |
| X.509 | Certificate-based authentication |
| LDAP | Authentication through an LDAP server |
| Kerberos | Enterprise authentication |
| OIDC | OpenID Connect-based authentication |

For local development, SCRAM-SHA-256 is a common choice.

---

## 4. Enable MongoDB Authentication

MongoDB authentication can be enabled through the MongoDB configuration file.

On Windows, the configuration file is generally located at:

```text
C:\Program Files\MongoDB\Server\<version>\bin\mongod.cfg
```

Add the following configuration while preserving your existing settings:

```yaml
replication:
  replSetName: rs0

security:
  authorization: enabled
  keyFile: C:\Program Files\MongoDB\Server\<version>\data\mongodb-keyfile
```

**Important:** Because this environment uses a replica set, internal member authentication is also required. The keyfile allows replica set members to authenticate with each other.

### Generate a Keyfile

Run PowerShell as Administrator:

```powershell
openssl rand -base64 756 |
Set-Content -NoNewline -Encoding ascii "C:\Program Files\MongoDB\Server\<version>\data\mongodb-keyfile"
```

Replace `<version>` with your installed MongoDB version.

Restrict the keyfile permissions so only the MongoDB service account can read it.

Find the service account:

```powershell
Get-CimInstance Win32_Service -Filter "Name='MongoDB'" |
Select-Object Name, StartName
```

Configure the file ACL for the account shown by that command.

Restart MongoDB:

```powershell
Restart-Service MongoDB
```

---

## 5. Create an Administrator User

Connect locally using `mongosh`.

The localhost exception allows the first user to be created when no users or roles exist.

Switch to the admin database:

```javascript
use admin
```

Create the administrator:

```javascript
db.createUser({
    user: "admin",
    pwd: passwordPrompt(),
    roles: [
        {
            role: "root",
            db: "admin"
        }
    ]
});
```

### Understanding the root Role

The `root` role provides broad administrative privileges.

It should be reserved for database administrators and should not be used by normal application connections.

---

## 6. Authenticate as Administrator

Connect using:

```powershell
mongosh -u admin --authenticationDatabase admin
```

Enter the password when prompted.

Verify the authenticated user:

```javascript
db.runCommand({ connectionStatus: 1 })
```

Expected result includes:

```javascript
authInfo: {
    authenticatedUsers: [
        { user: "admin", db: "admin" }
    ]
}
```

Check replica set health:

```javascript
rs.status().ok
```

Expected result:

```javascript
1
```

---

## 7. Create an Application User

A real application should use a separate database user rather than the administrator account.

Switch to the application database:

```javascript
use company
```

Create the application user:

```javascript
db.createUser({
    user: "company_app",
    pwd: passwordPrompt(),
    roles: [
        {
            role: "readWrite",
            db: "company"
        }
    ]
});
```

### Explanation

- `company_app`: Application database username.
- `readWrite`: Allows reading and writing documents.
- `company`: Database where the permissions apply.

This follows the **Principle of Least Privilege**: grant only the permissions required.

---

## 8. Test Application User Authentication

Exit the administrator session:

```javascript
exit
```

Connect using the application user:

```powershell
mongosh "mongodb://localhost:27017/company" --username company_app --authenticationDatabase company
```

Enter the application user's password.

Verify authentication:

```javascript
db.runCommand({ connectionStatus: 1 })
```

Expected authenticated user:

```javascript
{
    user: "company_app",
    db: "company"
}
```

---

## 9. Test Application User Permissions

Insert a document:

```javascript
db.auth_test.insertOne({
    message: "Application user authentication successful"
});
```

Read the document:

```javascript
db.auth_test.find();
```

Both operations should succeed.

### Test Unauthorized Access

Switch to the admin database:

```javascript
use admin
```

Attempt to create an administrative user:

```javascript
db.createUser({
    user: "test_admin",
    pwd: passwordPrompt(),
    roles: [
        {
            role: "root",
            db: "admin"
        }
    ]
});
```

Expected result:

```text
MongoServerError[Unauthorized]
```

This is expected because `company_app` has no permission to create users in the admin database.

**Conclusion:** MongoDB authentication and authorization are working correctly.

---

## 10. MongoDB Built-in Roles

| Role | Permission |
|---|---|
| `read` | Read database data |
| `readWrite` | Read and write database data |
| `dbAdmin` | Perform database administration tasks |
| `userAdmin` | Manage users and roles |
| `dbOwner` | Database ownership privileges |
| `root` | Broad administrative privileges |

Always choose the minimum required role.

---

## 11. MongoDB Connection from Node.js

Store the MongoDB connection string in an environment variable:

```env
MONGO_URI=mongodb://company_app:YOUR_PASSWORD@localhost:27017/company?authSource=company
```

Connect using Mongoose:

```javascript
const mongoose = require("mongoose");

async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected successfully");
    } catch (error) {
        console.error("MongoDB connection failed:", error);
        process.exit(1);
    }
}

module.exports = connectDB;
```

### Important Security Practices

- Never use the root account in application code.
- Never hardcode database passwords.
- Keep credentials in environment variables or a secrets manager.
- Never commit `.env` files to Git.
- Use TLS for database connections in production.
- Grant only the required database permissions.
- Rotate credentials when necessary.

If a password contains special characters, encode them correctly when placing the password inside a MongoDB URI.

---

## 12. Important Commands

| Command | Purpose |
|---|---|
| `use admin` | Switch to admin database |
| `db.createUser()` | Create a database user |
| `db.getUsers()` | List users in current database |
| `db.getUser("company_app")` | Retrieve a user definition |
| `db.runCommand({connectionStatus: 1})` | Check authenticated users and roles |
| `db.grantRolesToUser()` | Grant additional roles |
| `db.revokeRolesFromUser()` | Revoke roles |
| `db.dropUser()` | Remove a database user |
| `rs.status()` | Check replica set status |

---

## 13. Important Interview Questions

**1. What is MongoDB Authentication?**

MongoDB Authentication verifies the identity of a user or application before allowing database access.

**2. What is the difference between authentication and authorization?**

Authentication verifies who you are, while authorization determines what operations you are allowed to perform.

**3. What is SCRAM-SHA-256?**

It is a challenge-response authentication mechanism that allows MongoDB users to authenticate using passwords without sending the actual password directly over the network.

**4. Why should we not use the root account in Node.js?**

The root account has broad administrative privileges. If application credentials are compromised, an attacker could gain extensive database access.

**5. What is the Principle of Least Privilege?**

It means granting users only the permissions they need to perform their responsibilities.

**6. What is a MongoDB keyfile?**

A keyfile is used for internal authentication between members of a MongoDB replica set or sharded cluster.

**7. What does the readWrite role do?**

It allows a user to read and modify data in the database for which the role is granted.

**8. What is authSource?**

`authSource` specifies the database where MongoDB should authenticate the user. It may be different from the database containing the application data.

**9. Can a MongoDB user access every database?**

Not automatically. The user can access resources according to the roles and privileges assigned to that user.

**10. How do you verify an authenticated MongoDB user?**

Use:

```javascript
db.runCommand({ connectionStatus: 1 });
```

---

## 14. Lesson 50 Summary

In this lesson, we learned:

- MongoDB Authentication and Authorization.
- SCRAM-SHA-256 and other authentication mechanisms.
- Enabling authorization in `mongod.cfg`.
- Configuring keyfile authentication for a replica set.
- Creating an administrator user.
- Creating a separate application database user.
- Connecting with username and password.
- Testing readWrite permissions.
- Testing unauthorized administrative operations.
- Connecting MongoDB with Node.js and Mongoose.
- Database security best practices.

**Practical Achievement:** Successfully enabled MongoDB authentication, created an administrator and application user, verified application read/write access, and confirmed that unauthorized administrative operations are rejected.

**Next Lesson: Lesson 51 – MongoDB Authorization**