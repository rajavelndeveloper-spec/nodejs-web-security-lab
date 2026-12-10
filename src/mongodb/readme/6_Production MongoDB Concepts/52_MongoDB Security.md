# Lesson 52: MongoDB Security

## 1. What is MongoDB Security?

MongoDB Security refers to the practices and technologies used to protect MongoDB databases, users, connections, and stored data.

It protects sensitive information from unauthorized access, modification, theft, and other security threats.

### Why is MongoDB Security Required?

Consider an e-commerce application containing:

- Customer names and email addresses.
- Password hashes.
- Payment information.
- Order details.
- Product information.

Without proper security, attackers may access or modify sensitive information.

MongoDB security helps protect this data.

---

## 2. Main Areas of MongoDB Security

| Security Area | Purpose |
|---|---|
| Authentication | Verify who is connecting |
| Authorization | Control what users can do |
| Encryption | Protect data during transfer and storage |
| Network Security | Restrict which systems can connect |
| Auditing and Monitoring | Track and investigate database activity |
| Backup Security | Protect database backups |

---

## 3. Network Security – Bind IP Address

MongoDB uses port `27017` by default.

The `bindIp` configuration determines which network interfaces MongoDB listens on.

Example in `mongod.cfg`:

```yaml
net:
  port: 27017
  bindIp: 127.0.0.1
```

This allows connections through the local machine only.

For a production server, you might configure a specific private network address:

```yaml
net:
  port: 27017
  bindIp: 127.0.0.1,10.0.0.10
```

Here, `10.0.0.10` is an example private IP address. Replace it with the actual server address.

**Important:** Avoid exposing MongoDB publicly using `0.0.0.0` without a carefully designed network security setup, firewall restrictions, and authentication.

### Why is bindIp Important?

It restricts which network interfaces can accept MongoDB connections and reduces unnecessary network exposure.

---

## 4. Firewall Security

A firewall controls which network connections are allowed to reach a server.

Example:

- MongoDB server: `10.0.0.10`
- Backend server: `10.0.0.20`
- MongoDB port: `27017`

The firewall should allow the backend server to connect to MongoDB while blocking unnecessary external access.

### Common Firewall Tools

- Windows Defender Firewall.
- Linux UFW.
- AWS Security Groups.
- Network ACLs.

### Example Security Rule

Allow TCP port `27017` only from the approved backend server's private IP address.

This prevents unauthorized network sources from directly connecting to MongoDB.

---

## 5. TLS/SSL – Encrypt Network Communication

TLS stands for Transport Layer Security.

It encrypts communication between your Node.js application and MongoDB.

Without TLS, network traffic may be exposed if intercepted.

With TLS, communication is encrypted.

### Why Do We Need TLS?

- Protect database credentials during transmission.
- Prevent attackers from reading intercepted traffic.
- Verify the server's identity using certificates.
- Protect sensitive information exchanged between applications and MongoDB.

### MongoDB TLS Configuration

MongoDB supports TLS connections.

Example server configuration:

```yaml
net:
  port: 27017
  bindIp: 127.0.0.1
  tls:
    mode: requireTLS
    certificateKeyFile: C:\mongodb\certificates\server.pem
    CAFile: C:\mongodb\certificates\ca.pem
```

### Configuration Explanation

| Setting | Purpose |
|---|---|
| `mode: requireTLS` | Requires TLS for client connections |
| `certificateKeyFile` | Server certificate and private key |
| `CAFile` | Certificate authority used to validate certificates |

The certificate paths are examples. Valid certificates must be configured before enabling this on the server.

### MongoDB TLS Modes

| Mode | Meaning |
|---|---|
| `disabled` | TLS is disabled |
| `allowTLS` | Accepts TLS and non-TLS connections |
| `preferTLS` | Prefers TLS but allows non-TLS |
| `requireTLS` | Requires TLS connections |

For production, `requireTLS` is generally preferred.

**Important:** A MongoDB replica set keyfile is not a TLS certificate. A keyfile authenticates replica set members; TLS encrypts network communication.

---

## 6. Encryption at Rest

TLS protects data while it travels across a network.

But what happens if someone gets access to the physical disk containing MongoDB data files?

Encryption at Rest protects stored database files by encrypting the underlying data.

### Examples

- AWS EBS encryption.
- Azure Disk Encryption.
- Linux disk encryption using LUKS.
- Windows BitLocker.

MongoDB Enterprise provides native storage encryption capabilities. MongoDB Atlas also provides encryption-at-rest features.

For MongoDB Community deployments, operating-system or cloud infrastructure disk encryption is a common approach.

### TLS vs Encryption at Rest

| TLS | Encryption at Rest |
|---|---|
| Protects data in transit | Protects stored data |
| Uses certificates | Uses encryption keys |
| Protects network communication | Protects database files on disk |

---

## 7. Field-Level Encryption

Sometimes encrypting the entire database storage is not enough.

You may want to protect only specific sensitive fields.

Example document:

```javascript
{
    name: "Arun",
    email: "arun@example.com",
    phone: "9876543210",
    salary: 75000
}
```

Suppose salary and phone numbers are sensitive.

Field-level encryption protects selected fields.

MongoDB supports:

- Client-Side Field Level Encryption (CSFLE).
- Queryable Encryption.

### Client-Side Field Level Encryption

The application encrypts selected fields before sending the document to MongoDB.

MongoDB stores encrypted values.

The application decrypts them when authorized.

### Real-world Use Cases

- Personal identification numbers.
- Sensitive customer information.
- Financial information.
- Confidential employee information.

Encryption keys must be protected separately, usually using a Key Management Service (KMS).

---

## 8. Prevent MongoDB Injection Attacks

MongoDB injection happens when untrusted input is used to construct database queries unsafely.

### Unsafe Example

```javascript
app.get("/users", async (req, res) => {
    const users = await User.find(req.query);
    res.json(users);
});
```

This is dangerous because clients may supply unexpected query operators through request parameters.

### Safer Approach

Build the query using validated, explicitly allowed fields.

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

### Additional Security Practices

- Validate request data using Zod, Joi, or Pydantic.
- Never accept arbitrary MongoDB operators from clients.
- Allowlist filterable fields.
- Validate ObjectIds.
- Avoid unsafe dynamic query construction.
- Use least-privilege database accounts.

---

## 9. Database Auditing and Monitoring

Security does not stop after configuring authentication.

You should also know who accessed the database and what operations occurred.

### Auditing

Auditing records security-relevant database activities.

Examples:

- User authentication attempts.
- User creation and deletion.
- Role and permission changes.
- Database administration operations.

MongoDB Enterprise provides database auditing capabilities. Availability and configuration depend on the MongoDB edition and deployment.

### Monitoring Commands

Check current operations:

```javascript
db.currentOp()
```

Check database server status:

```javascript
db.serverStatus()
```

Check connection information:

```javascript
db.runCommand({
    connectionStatus: 1
})
```

For production deployments, centralize logs and monitor failed authentication attempts, unusual access patterns, and database availability.

---

## 10. Protect Database Credentials

Never store database passwords directly in source code.

### Avoid This Approach

```javascript
mongoose.connect(
    "mongodb://admin:MyPassword123@localhost:27017/company"
);
```

### Use Environment Variables

```env
MONGO_URI=mongodb://company_app:YOUR_PASSWORD@localhost:27017/company?authSource=company
```

Node.js:

```javascript
await mongoose.connect(process.env.MONGO_URI);
```

### Production Secrets Managers

- AWS Secrets Manager.
- Azure Key Vault.
- HashiCorp Vault.

### Security Best Practices

- Add `.env` to `.gitignore`.
- Rotate credentials periodically.
- Avoid logging connection strings.
- Restrict access to secrets.
- Use separate credentials for different applications.

---

## 11. Backup and Restore Security

Backups also contain sensitive database information.

If an attacker obtains an unprotected backup, they may access your data even if the live MongoDB server is secure.

### Backup Security Practices

1. Encrypt database backups.
2. Restrict backup access.
3. Store backups separately from production.
4. Use appropriate retention policies.
5. Test restoration regularly.
6. Protect backup encryption keys.

### Example: Create a Backup

```powershell
mongodump --uri="mongodb://company_app:PASSWORD@localhost:27017/company?authSource=company" --out="C:\mongodb-backups"
```

Use a suitable backup account with the required privileges.

Avoid putting real passwords directly into shell history or scripts.

---

## 12. MongoDB Production Security Checklist

Before deploying MongoDB into production, verify:

- [ ] Enable authentication and authorization.
- [ ] Use separate database users for applications.
- [ ] Assign minimum required roles.
- [ ] Restrict bindIp and network access.
- [ ] Configure firewall or cloud security groups.
- [ ] Enable TLS for network communication.
- [ ] Use encryption at rest where required.
- [ ] Protect sensitive fields with field-level encryption when appropriate.
- [ ] Store credentials in a secrets manager.
- [ ] Protect and encrypt database backups.
- [ ] Monitor database access and security events.
- [ ] Regularly review users, roles, and permissions.

---

## 13. Practical Exercise

For this lesson, perform these safe checks using your local MongoDB setup.

### Task 1 – Check Authentication

```javascript
db.runCommand({
    connectionStatus: 1
})
```

### Task 2 – Check Server Network Configuration

In PowerShell:

```powershell
Get-NetTCPConnection -LocalPort 27017 -State Listen
```

### Task 3 – Check MongoDB Configuration

Open your existing `mongod.cfg` and inspect:

```yaml
net:
  port: 27017
  bindIp: 127.0.0.1

security:
  authorization: enabled
```

Your configuration may also contain replica set and keyfile settings from Lesson 50. Preserve them.

### Task 4 – Review Application Credentials

Verify that:

- `.env` is not committed to Git.
- Node.js uses `company_app`, not `admin`.
- The connection URI uses the correct `authSource`.
- The application database user has only the required roles.

---

## 14. Important Interview Questions

### 1. What is MongoDB Security?

MongoDB Security is a set of mechanisms used to protect database access, network communication, stored data, and user activities.

### 2. What is TLS?

TLS encrypts network communication between clients and MongoDB servers, protecting data during transmission.

### 3. What is Encryption at Rest?

It protects stored database files by encrypting data on disk.

### 4. What is the difference between TLS and Encryption at Rest?

TLS protects data in transit, while encryption at rest protects data stored on disk.

### 5. What is Field-Level Encryption?

It encrypts selected sensitive document fields rather than relying only on storage-level encryption.

### 6. What is CSFLE?

Client-Side Field Level Encryption allows the application to encrypt selected fields before sending data to MongoDB.

### 7. How can you prevent MongoDB injection?

Validate inputs, allowlist query fields, avoid accepting arbitrary query operators, and construct database filters safely.

### 8. Why should we restrict bindIp?

It controls which network interfaces MongoDB listens on and reduces unnecessary network exposure.

### 9. Why is firewall configuration important?

It restricts database connectivity to approved systems and blocks unwanted network access.

### 10. Why should database backups be encrypted?

Backups may contain sensitive production data. Encryption helps protect them from unauthorized access.

### 11. What is MongoDB auditing?

Auditing records database activities that can help investigate security events and compliance requirements.

### 12. How do you secure MongoDB in production?

Enable authentication, use least-privilege roles, restrict network access, configure TLS, protect stored data and backups, securely manage credentials, and monitor database activities.

---

## 15. Lesson 52 Summary

In this lesson, we learned:

1. MongoDB security fundamentals.
2. Network security and `bindIp`.
3. Firewall configuration.
4. TLS/SSL encryption.
5. Encryption at rest.
6. Client-Side Field Level Encryption.
7. MongoDB injection prevention.
8. Database auditing and monitoring.
9. Credential management.
10. Backup security.
11. Production security checklist.

### Key Interview Takeaway

"To secure MongoDB in production, I enable authentication and authorization, follow least-privilege access, restrict network connectivity, configure TLS, protect stored data and backups, securely manage credentials, and monitor database activity."

**Next Lesson: Lesson 53 – MongoDB Connection Pooling**