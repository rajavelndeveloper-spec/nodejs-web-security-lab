# Lesson 51: MongoDB Authorization

## 1. What is MongoDB Authorization?

MongoDB Authorization determines what operations an authenticated user is allowed to perform.

It controls access to databases, collections, and other MongoDB resources.

**Example:**

An application may have three users:

| User | Required Permission |
|---|---|
| Application user | Read and write |
| Reporting user | Read only |
| Database administrator | Administrative access |

Instead of giving every user full access, MongoDB provides roles and privileges.

### Interview Definition

MongoDB Authorization is a security mechanism that controls what operations an authenticated user can perform on databases and collections using roles and privileges.

---

## 2. Authentication vs Authorization

| Authentication | Authorization |
|---|---|
| Verifies who you are | Checks what you can do |
| Validates credentials | Checks roles and permissions |
| Example: Username and password | Example: Read and write permissions |

**Example:**

- A user successfully logs in to MongoDB: Authentication.
- The user can read and insert documents but cannot create administrative users: Authorization.

---

## 3. How MongoDB Authorization Works

1. User connects to MongoDB.
2. MongoDB verifies the user's credentials.
3. MongoDB checks the user's assigned roles.
4. MongoDB checks whether the requested operation is permitted.
5. If permitted, the operation succeeds. Otherwise, MongoDB returns an authorization error.

---

## 4. What are Roles and Privileges?

MongoDB authorization uses two important concepts.

### Privilege

A privilege defines permission to perform a specific action on a resource.

Common actions:

| Action | Purpose |
|---|---|
| `find` | Read documents |
| `insert` | Insert documents |
| `update` | Update documents |
| `remove` | Delete documents |
| `createCollection` | Create collections |
| `dropCollection` | Drop collections |

### Role

A role is a collection of privileges assigned to a user.

For example, the `readWrite` role contains common read and write privileges.

---

## 5. MongoDB Built-in Roles

MongoDB provides predefined roles.

| Role | Purpose |
|---|---|
| `read` | Read database data |
| `readWrite` | Read and modify database data |
| `dbAdmin` | Perform database administration tasks |
| `userAdmin` | Manage users and roles |
| `dbOwner` | Combines database administration, user management and read/write privileges |
| `clusterMonitor` | Monitor cluster operations |
| `clusterAdmin` | Perform cluster administration |
| `root` | Broad administrative access |

### Example: Read-only user

Create a reporting user:

```javascript
use company

db.createUser({
    user: "report_user",
    pwd: passwordPrompt(),
    roles: [
        {
            role: "read",
            db: "company"
        }
    ]
});
```

The reporting user can read data but cannot insert, update, or delete documents.

---

## 6. Practical: Test Read-only Permissions

Connect as the reporting user:

```powershell
mongosh "mongodb://localhost:27017/company" --username report_user --authenticationDatabase company
```

Enter the password.

### Test Read Operation

```javascript
db.auth_test.find()
```

Expected: Successful result.

### Test Insert Operation

```javascript
db.auth_test.insertOne({
    message: "Testing read-only user"
});
```

Expected:

```text
MongoServerError[Unauthorized]
```

### Test Update Operation

```javascript
db.auth_test.updateOne(
    {},
    { $set: { message: "Updated" } }
);
```

Expected: Authorization error.

**Conclusion:** The reporting user can read data but cannot modify it.

---

## 7. What are Custom Roles?

Custom roles allow administrators to define permissions according to application requirements.

Example requirements:

- Read employee records.
- Insert employee records.
- Update employee records.
- Cannot delete employee records.
- Cannot access other collections.

MongoDB supports custom roles through `db.createRole()`.

### Create a Custom Role

Reconnect using your administrator account:

```powershell
mongosh -u admin --authenticationDatabase admin
```

Create the role:

```javascript
use company

db.createRole({
    role: "employeeManager",
    privileges: [
        {
            resource: {
                db: "company",
                collection: "employees"
            },
            actions: [
                "find",
                "insert",
                "update"
            ]
        }
    ],
    roles: []
});
```

### Explanation

- `role`: Custom role name.
- `resource`: Database and collection where permissions apply.
- `actions`: Allowed operations.
- `roles`: Other roles inherited by this custom role.

An empty `roles` array means no inherited roles.

This custom role does not include the `remove` action, so it cannot delete employee documents.

---

## 8. Assign a Custom Role to a User

Create a user with the custom role:

```javascript
db.createUser({
    user: "employee_manager",
    pwd: passwordPrompt(),
    roles: [
        {
            role: "employeeManager",
            db: "company"
        }
    ]
});
```

The user can perform only the operations granted by the custom role on the `employees` collection.

---

## 9. Grant and Revoke Roles

MongoDB allows administrators to modify a user's permissions without recreating the user.

### Grant a Role

```javascript
db.grantRolesToUser(
    "report_user",
    [
        { role: "readWrite", db: "company" }
    ]
);
```

This adds `readWrite` to the user's existing roles.

The user retains the existing `read` role.

### Revoke a Role

```javascript
db.revokeRolesFromUser(
    "report_user",
    [
        { role: "readWrite", db: "company" }
    ]
);
```

This removes `readWrite` while retaining the other roles.

**Important:** These operations require appropriate user-management privileges.

---

## 10. Inspect Users and Roles

Useful commands:

### List Users

```javascript
db.getUsers()
```

Lists users defined in the current database.

### Get a Particular User

```javascript
db.getUser("report_user")
```

### List Roles

```javascript
db.getRoles({
    showPrivileges: true
})
```

### Get a Specific Role

```javascript
db.getRole("employeeManager", {
    showPrivileges: true
})
```

These commands help administrators inspect assigned roles and privileges.

---

## 11. Role Inheritance

MongoDB roles can inherit privileges from other roles.

A custom role can inherit a built-in role and add additional privileges.

### Example

```javascript
use company

db.createRole({
    role: "employeeReader",
    privileges: [],
    roles: [
        { role: "read", db: "company" }
    ]
});
```

The `employeeReader` role inherits the permissions of the `read` role on the `company` database.

### Multiple Role Inheritance

A user can also have multiple roles:

```javascript
roles: [
    { role: "read", db: "company" },
    { role: "readWrite", db: "analytics" }
]
```

This user can:

- Read from `company`.
- Read and write in `analytics`.

---

## 12. Real-world Node.js Application Example

Consider an e-commerce application.

| Service | Database Permission |
|---|---|
| Order service | `readWrite` on orders database |
| Reporting service | `read` on orders database |
| Database administrator | Administrative role |
| Inventory service | Custom role with inventory permissions |

This approach is useful in microservice architectures because each service receives only the database permissions it requires.

### Security Best Practices

- Avoid sharing one powerful database account across services.
- Do not use the root account in application code.
- Grant only the permissions required.
- Use custom roles for fine-grained access.
- Review user roles periodically.
- Remove unnecessary permissions.

---

## 13. Practical Exercise

Complete the following tasks using your local MongoDB setup.

1. Connect as the admin user.
2. Create `report_user` with the `read` role on `company`.
3. Connect as `report_user`.
4. Verify that `find()` works on `auth_test`.
5. Verify that `insertOne()` is rejected.
6. Reconnect as admin.
7. Create the `employeeManager` custom role.
8. Assign `employeeManager` to a new user.
9. Inspect the custom role using `db.getRole()`.

---

## 14. Important Interview Questions

### 1. What is MongoDB Authorization?

It controls what an authenticated user can do using roles and privileges.

### 2. What is the difference between a role and a privilege?

A privilege defines a permitted action on a resource. A role groups privileges together.

### 3. What is RBAC?

RBAC stands for Role-Based Access Control. Permissions are assigned to roles, and roles are assigned to users.

### 4. What is the difference between `read` and `readWrite`?

`read` allows reading data. `readWrite` allows reading and modifying data.

### 5. What is a custom role?

A custom role is created by an administrator to provide specific permissions according to application requirements.

### 6. How do you assign a role to an existing user?

Use `db.grantRolesToUser()`.

### 7. How do you remove a role from a user?

Use `db.revokeRolesFromUser()`.

### 8. Can MongoDB users have multiple roles?

Yes. A user can have multiple roles. Their effective permissions include the privileges granted by those roles.

### 9. Why should we use custom roles?

They provide fine-grained permissions and help follow the Principle of Least Privilege.

### 10. Does MongoDB provide authorization by default?

MongoDB authorization must be enabled through server configuration. Without it, MongoDB's user-role authorization checks are not enforced.

---

## 15. Lesson 51 Summary

In this lesson, we learned:

- MongoDB Authentication vs Authorization.
- Roles and privileges.
- MongoDB built-in roles.
- Creating read-only users.
- Testing unauthorized operations.
- Creating custom roles using `db.createRole()`.
- Assigning roles to users.
- Granting and revoking permissions.
- Inspecting users and roles.
- Role inheritance.
- Real-world application permissions.

**Key Interview Takeaway:**

MongoDB uses Role-Based Access Control (RBAC) to manage database access. Administrators assign built-in or custom roles to users, and those roles determine which operations users can perform on specific resources.

**Next Lesson: Lesson 52 – MongoDB Security**