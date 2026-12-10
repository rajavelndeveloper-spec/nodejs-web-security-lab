# Lesson 55 – MongoDB Atlas

## 1. What is MongoDB Atlas?

MongoDB Atlas is a fully managed cloud database service provided by MongoDB.

It allows developers to create, manage, monitor, and scale MongoDB databases in the cloud without managing all the underlying database infrastructure.

### Local MongoDB vs MongoDB Atlas

With local MongoDB, you manage:

- MongoDB Server installation.
- Server configuration.
- Database security.
- Backups.
- Monitoring.
- Infrastructure.

With MongoDB Atlas, MongoDB manages much of the database infrastructure.

### Example

Instead of running MongoDB on your Windows machine, you can create a cloud database and connect your Node.js application to it.

Official website:

https://www.mongodb.com/atlas

## 2. Why Do We Need MongoDB Atlas?

Imagine building an e-commerce application using:

- Angular – Frontend.
- Node.js – Backend.
- MongoDB – Database.

You want to deploy this application to AWS.

You have two choices.

### Option 1 – Self-Managed MongoDB

Install MongoDB on an EC2 instance and manage:

- Server configuration.
- Database installation.
- Backups.
- Monitoring.
- Scaling.
- Security updates.

### Option 2 – MongoDB Atlas

Create a MongoDB cluster in Atlas and connect your backend using a connection string.

Atlas manages much of the database infrastructure.

### Benefits

1. Easy cloud database setup.
2. Automated backups, depending on plan and configuration.
3. Monitoring and performance insights.
4. Scaling options.
5. Security configuration.
6. High availability options.
7. Managed database maintenance.

## 3. MongoDB Atlas Architecture

Main components of Atlas:

| Component | Purpose |
|---|---|
| Organization | Top-level grouping for teams and projects |
| Project | Groups related Atlas resources |
| Cluster | Managed MongoDB deployment |
| Database | Stores application data |
| Collection | Stores documents |
| Database User | Credentials used by applications to access MongoDB |
| Network Access | Controls which IP addresses can connect |

### Atlas User vs Database User

These are different.

| Atlas User | Database User |
|---|---|
| Logs in to Atlas dashboard | Connects to MongoDB |
| Manages Atlas resources | Reads and writes database data |
| Used by developers and administrators | Used by backend applications |

## 4. Create a MongoDB Atlas Account

Open:

https://www.mongodb.com/cloud/atlas/register

Steps:

1. Create an account or sign in.
2. Create an organization if prompted.
3. Create a project.
4. Give the project a name, such as `mongodb-learning`.
5. Open the project dashboard.

## 5. Create a MongoDB Cluster

A cluster is a MongoDB deployment that stores application data.

Steps:

1. Open your Atlas project.
2. Select Create or Build a Database.
3. Choose an available deployment option.
4. Select a cloud provider and region.
5. Give the deployment a name, such as `LearningCluster`.
6. Review the pricing and configuration.
7. Create the deployment.

For learning, select a free deployment option if available in your account and region.

**Important:** Free deployment availability, names, and limits can change. Check current pricing before creating anything.

## 6. Configure Network Access

Before connecting your application, Atlas needs to know which IP addresses are allowed to access the cluster.

Open:

**Security → Network Access**

You can add:

- Your current public IP address.
- Your backend server's public outbound IP address.
- A trusted private network configuration where supported.

For learning, use **Add Current IP Address**.

### Security Note

Avoid `0.0.0.0/0` in production because it allows connection attempts from any IPv4 address.

Authentication is still required, but exposing the database to the entire internet increases risk.

## 7. Create a Database User

A database user is required for your Node.js application to authenticate with Atlas.

Go to:

**Security → Database Access**

Steps:

1. Select Add New Database User.
2. Choose password authentication.
3. Create a username, for example `company_app`.
4. Generate a strong password.
5. Assign appropriate database permissions.

For learning, assign `readWrite` on the `company` database.

For production, follow the principle of least privilege.

## 8. Get the MongoDB Connection String

Open your cluster and select **Connect**.

Choose **Drivers** and select:

- Driver: Node.js.
- Version: Appropriate for your installed MongoDB Node.js Driver.

Atlas provides a connection string similar to:

```text
mongodb+srv://company_app:<password>@learningcluster.xxxxx.mongodb.net/?retryWrites=true&w=majority
```

### Connection String Explanation

| Part | Meaning |
|---|---|
| `mongodb+srv://` | Uses DNS SRV records to discover MongoDB servers |
| `company_app` | Database username |
| `<password>` | Database password |
| `learningcluster...` | Atlas cluster hostname |
| `retryWrites=true` | Enables retryable writes where supported |
| `w=majority` | Requests acknowledgement from a majority of replica set voting members |

To connect directly to the `company` database:

```text
mongodb+srv://company_app:<password>@learningcluster.xxxxx.mongodb.net/company?retryWrites=true&w=majority
```

Replace the example hostname and password with your actual Atlas connection details.

**Important:** If the password contains special characters such as `@`, `#`, `/`, or `:`, URL-encode the password before using it in the connection string.

## 9. Connect MongoDB Atlas Using Node.js Native Driver

### Step 1 – Create a Project

```powershell
mkdir mongodb-atlas-practice
cd mongodb-atlas-practice

npm init -y
npm install mongodb dotenv
```

### Step 2 – Create `.env`

```env
MONGO_URI=mongodb+srv://company_app:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/company?retryWrites=true&w=majority
```

Replace the example values with your actual Atlas connection details.

Add `.env` to `.gitignore`:

```gitignore
node_modules/
.env
```

Never commit database credentials to Git.

### Step 3 – Create `database.js`

```javascript
const { MongoClient } = require("mongodb");

const client = new MongoClient(process.env.MONGO_URI, {
    maxPoolSize: 20,
    minPoolSize: 2
});

async function connectDB() {
    await client.connect();

    console.log("Connected to MongoDB Atlas");

    return client.db("company");
}

module.exports = {
    connectDB,
    client
};
```

### Step 4 – Create `server.js`

```javascript
require("dotenv").config();

const express = require("express");
const { connectDB, client } = require("./database");

const app = express();

app.use(express.json());

async function startServer() {
    try {
        const db = await connectDB();

        app.get("/employees", async (req, res) => {
            try {
                const employees = await db
                    .collection("employees")
                    .find({})
                    .toArray();

                res.json(employees);
            } catch (error) {
                res.status(500).json({
                    message: "Failed to fetch employees"
                });
            }
        });

        app.listen(3000, () => {
            console.log("Server running on port 3000");
        });
    } catch (error) {
        console.error("Database connection failed:", error);
        await client.close();
        process.exit(1);
    }
}

startServer();
```

Install Express:

```powershell
npm install express
```

Run:

```powershell
node server.js
```

Test:

```text
http://localhost:3000/employees
```

If the Atlas connection and permissions are correct, the API should return documents from the `employees` collection.

## 10. Connect MongoDB Atlas Using Mongoose

Mongoose can also connect to Atlas using the connection string.

Install:

```powershell
npm install mongoose dotenv
```

Create `.env`:

```env
MONGO_URI=mongodb+srv://company_app:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/company?retryWrites=true&w=majority
```

Create `database.js`:

```javascript
const mongoose = require("mongoose");

async function connectDB() {
    await mongoose.connect(process.env.MONGO_URI, {
        maxPoolSize: 20,
        minPoolSize: 2,
        serverSelectionTimeoutMS: 5000
    });

    console.log("MongoDB Atlas connected");
}

module.exports = connectDB;
```

Create `server.js`:

```javascript
require("dotenv").config();

const express = require("express");
const connectDB = require("./database");

const app = express();

async function startServer() {
    try {
        await connectDB();

        app.listen(3000, () => {
            console.log("Server running on port 3000");
        });
    } catch (error) {
        console.error("Database connection failed:", error);
        process.exit(1);
    }
}

startServer();
```

### Local MongoDB vs Atlas Connection

**Local MongoDB:**

```text
mongodb://localhost:27017/company
```

**MongoDB Atlas:**

```text
mongodb+srv://username:password@cluster.mongodb.net/company
```

Your Mongoose schemas and CRUD operations can generally remain the same.

## 11. MongoDB Atlas Monitoring

Atlas provides monitoring tools to observe database performance.

You can monitor:

| Metric | Purpose |
|---|---|
| Connections | Number of active database connections |
| Operations | Database operations such as reads and writes |
| Network | Incoming and outgoing network traffic |
| CPU usage | Database server CPU consumption |
| Memory | Memory utilization |
| Storage | Database storage usage |
| Query performance | Identify slow or inefficient queries |

If your application becomes slow, inspect database metrics and query performance to identify possible bottlenecks.

## 12. MongoDB Atlas Backup

Atlas provides managed backup options depending on the deployment tier and configuration.

Backup features may include:

- Automated backups.
- Scheduled snapshots.
- Point-in-time recovery on eligible configurations.
- Backup retention policies.
- Restoration into a new or existing deployment.

### Example

Suppose your e-commerce application accidentally deletes customer records.

With an appropriate backup configuration, you can restore data from an earlier backup.

**Important:** Backup availability, retention, and point-in-time recovery depend on the selected Atlas plan and deployment configuration. Always verify backup configuration and test restoration.

## 13. MongoDB Atlas Scaling

Scaling means increasing or adjusting database resources to handle application growth.

### Vertical Scaling

Increase the resources of an existing cluster.

Example:

```text
Smaller Cluster
       |
       v
Larger Cluster
```

This can provide more CPU, memory, and storage capacity depending on the selected tier.

### Horizontal Scaling

Distribute data across multiple shards using MongoDB sharding.

```text
Application
     |
     v
 MongoDB Cluster
   /    |    \
Shard1 Shard2 Shard3
```

### Important Differences

- Vertical scaling increases resources.
- Horizontal scaling distributes workloads and data.
- Replication improves availability.
- Sharding distributes data across shards.

## 14. MongoDB Atlas Security

Atlas provides several security features.

| Security Feature | Purpose |
|---|---|
| Database Authentication | Verifies database users |
| Database Authorization | Controls database permissions |
| Network Access List | Restricts allowed network sources |
| TLS | Encrypts data in transit |
| Encryption at Rest | Protects stored database data |
| Private Endpoints | Provides private connectivity through supported cloud networking |
| Auditing | Tracks database activities on eligible configurations |

### Production Security Checklist

- Create separate database users for different applications.
- Use minimum required database permissions.
- Allow only trusted IP addresses or private network sources.
- Store connection strings in environment variables or a secrets manager.
- Never expose database credentials in frontend Angular code.
- Use TLS.
- Enable and verify backups.
- Monitor suspicious database activity.

## 15. MongoDB Atlas vs Self-Managed MongoDB

| Feature | Self-Managed MongoDB | MongoDB Atlas |
|---|---|---|
| Installation | You install it | Managed deployment |
| Server maintenance | Your responsibility | Much of it managed by Atlas |
| Backups | You configure and manage | Managed options available |
| Monitoring | Configure your own tools | Built-in monitoring |
| Scaling | You manage infrastructure | Managed scaling options |
| Security | You configure it | Managed security features and controls |
| Cost | Infrastructure and operations cost | Depends on deployment and usage |

**Interview Point:** Atlas reduces database infrastructure management, but developers still need to understand database design, query performance, access control, backups, and security.

## 16. MongoDB Atlas Troubleshooting

| Error | Possible Reason | What to Check |
|---|---|---|
| IP not allowed | Your IP is not in the access list | Network Access |
| Authentication failed | Incorrect username or password | Database Access |
| Server selection timeout | Network or cluster connectivity problem | Connection string, DNS, network |
| Authentication mechanism error | Authentication configuration mismatch | Database user configuration |
| Connection refused | Cluster unavailable or incorrect endpoint | Cluster status and URI |
| TLS error | Certificate or TLS configuration issue | Driver version and TLS connectivity |

### Common Troubleshooting Steps

1. Verify the Atlas cluster is active.
2. Check the Network Access list.
3. Verify the database username and password.
4. Check the connection string.
5. URL-encode special characters in the password.
6. Confirm the Node.js driver version is supported.
7. Check network and DNS connectivity.

## 17. Practical Exercise – Create Your First Atlas Database

### Task 1 – Create an Atlas Account

Open:

https://www.mongodb.com/cloud/atlas/register

Create your account.

### Task 2 – Create a Project

Project name:

```text
mongodb-learning
```

### Task 3 – Create a Cluster

Use an available free deployment option if possible. Check pricing before selecting the deployment.

### Task 4 – Configure Network Access

Add your current public IP address.

### Task 5 – Create a Database User

```text
Username: company_app
Role: readWrite on company database
```

Use a strong password.

### Task 6 – Get Your Connection String

Select Connect → Drivers and copy the connection string.

### Task 7 – Connect Using Node.js

Create your `.env` file and use the Mongoose example from this lesson.

### Task 8 – Create an Employee Schema

```javascript
const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    department: {
        type: String
    },
    salary: {
        type: Number
    }
});

module.exports = mongoose.model("Employee", employeeSchema);
```

### Task 9 – Insert an Employee

```javascript
const Employee = require("./models/employee");

const employee = await Employee.create({
    name: "Arun",
    email: "arun@example.com",
    department: "IT",
    salary: 50000
});

console.log(employee);
```

### Task 10 – Verify in Atlas

Open your Atlas deployment and select **Browse Collections**.

Verify that:

- The `company` database exists.
- The `employees` collection exists.
- The inserted employee is visible.

**Exercise Goal:** Connect a Node.js application to MongoDB Atlas, insert an employee, and verify the document in the cloud database.

## 18. Important Interview Questions

**1. What is MongoDB Atlas?**

MongoDB Atlas is a fully managed cloud database service that allows developers to create, deploy, manage, and scale MongoDB databases without managing all the underlying database infrastructure.

**2. What is the difference between MongoDB and MongoDB Atlas?**

MongoDB is the database technology. MongoDB Atlas is a managed cloud service for deploying and operating MongoDB databases.

**3. How do you connect a Node.js application to Atlas?**

Create an Atlas deployment, configure network access, create a database user, obtain the connection string, and connect using the MongoDB Driver or Mongoose.

**4. What is a cluster in Atlas?**

A cluster is a managed MongoDB deployment that provides database infrastructure for storing and processing application data.

**5. What is the difference between an Atlas user and a database user?**

An Atlas user manages cloud resources through the Atlas interface, while a database user authenticates to MongoDB and accesses database data based on assigned roles.

**6. What is Network Access in Atlas?**

It controls which IP addresses or network sources are allowed to connect to an Atlas deployment.

**7. Why should we avoid `0.0.0.0/0` in production?**

It allows connection attempts from any IPv4 address, increasing exposure to unauthorized connection attempts.

**8. What is the purpose of the Atlas connection string?**

It contains the information required by an application to locate and authenticate with the MongoDB deployment.

**9. Does Mongoose support MongoDB Atlas?**

Yes. Mongoose supports Atlas using the MongoDB connection string. Existing schemas and CRUD operations can generally be reused.

**10. How does Atlas help with backups?**

It provides managed backup options, including scheduled snapshots and point-in-time recovery on eligible configurations.

**11. How do you monitor MongoDB Atlas?**

Use the Atlas monitoring dashboard to inspect connections, operations, CPU, memory, network, storage, and query performance.

**12. Can MongoDB Atlas scale?**

Yes. It supports vertical scaling and horizontal scaling through sharding, depending on the deployment configuration.

**13. Is MongoDB Atlas responsible for application-level security?**

No. Atlas provides database security features, but developers must still implement application authentication, authorization, input validation, and secure credential handling.

## 19. Lesson Summary

Topics covered:

1. What is MongoDB Atlas?
2. Why companies use managed cloud databases.
3. Atlas architecture: organizations, projects, clusters, and databases.
4. Creating an Atlas account and project.
5. Creating a MongoDB cluster.
6. Configuring network access.
7. Creating database users.
8. Getting the Atlas connection string.
9. Connecting Node.js using the MongoDB Driver.
10. Connecting Node.js using Mongoose.
11. Atlas monitoring and backups.
12. Vertical and horizontal scaling.
13. Atlas security and troubleshooting.

### Key Interview Takeaway

"MongoDB Atlas is a managed cloud database service. I can create a cluster, configure network access and database users, and connect my Node.js backend using the Atlas connection string. Atlas provides managed capabilities for monitoring, backups, security, and scaling."

---

**Next Lesson: Lesson 56 – MongoDB Monitoring**