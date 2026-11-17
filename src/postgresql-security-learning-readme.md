# PostgreSQL Security Learning Notes

A beginner-friendly record of the PostgreSQL security concepts studied
and the practical work completed on a Windows computer using PostgreSQL
17 and DBeaver.

> **Learning style:** Simple explanations, practical commands, and
> step-by-step examples.
>
> **Environment used:** Windows, PostgreSQL 17, DBeaver, and OpenSSL
> 4.1.0.
>
> **Important:** This README records the work discussed and performed
> during the lessons. Items marked *pending* still need to be tested.

------------------------------------------------------------------------

## Table of contents

1.  [Roles and permissions](#1-roles-and-permissions)
2.  [Views and Row-Level Security](#2-views-and-row-level-security)
3.  [SQL injection prevention](#3-sql-injection-prevention)
4.  [PostgreSQL authentication](#4-postgresql-authentication)
5.  [`pg_hba.conf` and client access](#5-pg_hbaconf-and-client-access)
6.  [Network access and Windows
    Firewall](#6-network-access-and-windows-firewall)
7.  [SSL/TLS encryption](#7-ssltls-encryption)
8.  [Useful verification queries](#8-useful-verification-queries)
9.  [Current setup and progress](#9-current-setup-and-progress)
10. [Next topics](#10-next-topics)

------------------------------------------------------------------------

## 1. Roles and permissions

PostgreSQL uses **roles** to manage who can connect and what they can
do.

A role can: - Log in to PostgreSQL. - Own databases, schemas, tables, or
other objects. - Receive permissions from other roles. - Be used as a
group to manage permissions.

### LOGIN and NOLOGIN

-   `LOGIN`: the role can connect to PostgreSQL.
-   `NOLOGIN`: the role cannot connect directly. It is commonly used for
    owner or group roles.

Example:

``` sql
CREATE ROLE company_app LOGIN PASSWORD 'replace-with-a-strong-password';
CREATE ROLE company_owner NOLOGIN;
```

Do not use example passwords in a real application. Use a strong secret
and store it safely.

### Important role attributes

  -----------------------------------------------------------------------
  Attribute                           Meaning
  ----------------------------------- -----------------------------------
  `SUPERUSER`                         Bypasses normal database permission
                                      checks. Use only for
                                      administration.

  `CREATEDB`                          Can create databases.

  `CREATEROLE`                        Can create, alter, and drop roles,
                                      subject to PostgreSQL rules.

  `BYPASSRLS`                         Bypasses Row-Level Security
                                      policies.

  `LOGIN`                             Can log in.

  `REPLICATION`                       Can initiate replication
                                      connections.
  -----------------------------------------------------------------------

A normal application role should not be a superuser. Give it only the
permissions it needs.

### GRANT and REVOKE

-   `GRANT` gives a permission.
-   `REVOKE` removes a permission.

Examples:

``` sql
GRANT CONNECT ON DATABASE companydb TO company_app;

GRANT USAGE ON SCHEMA public TO company_app;

GRANT SELECT, INSERT, UPDATE
ON TABLE public.projects
TO company_app;

REVOKE DELETE
ON TABLE public.projects
FROM company_app;
```

The application role may now read, insert, and update rows in
`projects`, but it does not have the `DELETE` permission from this
grant.

### Database, schema, table, and column permissions

These are different permission levels:

-   **Database:** permission to connect to a database.
-   **Schema:** permission to access objects in a schema.
-   **Table:** permission to select, insert, update, or delete rows.
-   **Column:** permission to access or update selected columns.

Example of column-level access:

``` sql
GRANT SELECT (id, name, email)
ON TABLE public.employees
TO company_app;
```

This allows the role to select only the listed columns through that
grant.

### Role inheritance and group roles

A group role can hold permissions. Login roles can be members of that
group, making permission management easier.

Example:

``` sql
CREATE ROLE app_readonly NOLOGIN;

GRANT SELECT ON ALL TABLES IN SCHEMA public TO app_readonly;

GRANT app_readonly TO company_app;
```

Role membership and inheritance settings affect how the granted
permissions are used. Review membership carefully when troubleshooting
access.

### Default privileges

Default privileges control permissions on objects that will be created
in the future by a particular role.

Example:

``` sql
ALTER DEFAULT PRIVILEGES
FOR ROLE company_owner
IN SCHEMA public
GRANT SELECT ON TABLES TO company_app;
```

This does not automatically change permissions on tables that already
exist. It applies to future objects created by the specified owner role.

### Least privilege

The **least privilege principle** means giving each role only the access
required for its job.

For example: - An application role may need `SELECT`, `INSERT`, and
`UPDATE`. - It may not need `DELETE`. - It should not need `SUPERUSER`
or `CREATEDB`.

------------------------------------------------------------------------

## 2. Views and Row-Level Security

### Views for protecting sensitive columns

A view can expose only selected columns from a table.

For example, an employee table may contain salary information. An
application that does not need salary details can be given access to a
view that excludes the salary column.

``` sql
CREATE VIEW public.employee_public AS
SELECT id, name, email
FROM public.employees;

GRANT SELECT ON public.employee_public TO company_app;
```

A view is useful for presenting a limited set of data. Make sure the
view's ownership and security behavior are appropriate for your
PostgreSQL version and use case.

### What is Row-Level Security (RLS)?

Normal table permissions usually control which operations a role can
perform on a table. RLS adds rules that control **which rows** the role
can see or change.

Example: each employee should see only their own record.

Enable RLS:

``` sql
ALTER TABLE public.employees ENABLE ROW LEVEL SECURITY;
```

Create a policy:

``` sql
CREATE POLICY employee_own_rows
ON public.employees
USING (username = CURRENT_USER);
```

`CURRENT_USER` returns the database role currently executing the query.

### USING and WITH CHECK

-   `USING` controls which existing rows can be seen or targeted by an
    operation.
-   `WITH CHECK` controls which new or changed row values are allowed.

Example:

``` sql
CREATE POLICY employee_own_rows
ON public.employees
USING (username = CURRENT_USER)
WITH CHECK (username = CURRENT_USER);
```

This policy checks both access to existing rows and the values of rows
being inserted or updated.

### Important RLS behavior

-   RLS must be enabled on a table before its policies apply.
-   Table owners normally bypass RLS unless `FORCE ROW LEVEL SECURITY`
    is enabled.
-   Superusers and roles with `BYPASSRLS` bypass RLS.
-   `FORCE ROW LEVEL SECURITY` makes the table owner subject to RLS in
    ordinary cases, but it does not remove the special bypass behavior
    of superusers or `BYPASSRLS` roles.

Example:

``` sql
ALTER TABLE public.employees FORCE ROW LEVEL SECURITY;
```

RLS is not a replacement for normal `GRANT` permissions. A role
generally needs the relevant table privilege as well as a policy that
permits the row operation.

------------------------------------------------------------------------

## 3. SQL injection prevention

### What is SQL injection?

SQL injection happens when untrusted user input is joined into an SQL
command as text. An attacker may change the meaning of the query.

Unsafe pattern:

``` javascript
// Do not build SQL this way with user input.
const sql = `SELECT * FROM users WHERE email = '${email}'`;
```

### Use parameterized queries

Parameterized queries keep SQL instructions separate from user-supplied
values.

Example using a PostgreSQL client:

``` javascript
const result = await pool.query(
  "SELECT * FROM users WHERE email = $1",
  [email]
);
```

Here, `$1` is a parameter placeholder. The email is passed as a value
rather than being inserted into the SQL command text.

Also: - Validate input according to the application's requirements. -
Use database roles with limited permissions. - Do not rely on input
validation alone to prevent SQL injection. - Use parameters for values.
For dynamic table or column names, use a safe allowlist because SQL
parameters do not represent identifiers.

------------------------------------------------------------------------

## 4. PostgreSQL authentication

### Authentication vs. authorization

-   **Authentication:** checks who is connecting.
-   **Authorization:** checks what the connected role is allowed to do.

A successful login does not automatically give permission to read or
modify every table.

### Password authentication and SCRAM-SHA-256

SCRAM-SHA-256 is PostgreSQL's modern password-based authentication
method.

PostgreSQL stores a password verifier rather than storing the original
password in plain text. During authentication, the client and server use
a challenge-response process to prove knowledge of the password.

Check the configured method for new passwords:

``` sql
SHOW password_encryption;
```

The setting commonly used in this setup was:

``` text
scram-sha-256
```

Important distinction: - `password_encryption` controls how PostgreSQL
stores passwords when they are set. - It does not automatically convert
existing password verifiers. - Changing a role's password creates a new
verifier using the current setting.

### `peer` authentication

`peer` authentication checks the operating-system user identity for
supported local socket connections, optionally using a user map.

It is commonly used on Unix-like systems. The Windows DBeaver connection
in this learning setup used TCP/IP, so the `host` rules in `pg_hba.conf`
applied instead.

### Other authentication methods discussed

  -----------------------------------------------------------------------
  Method                              Simple explanation
  ----------------------------------- -----------------------------------
  `scram-sha-256`                     Password-based challenge-response
                                      authentication; preferred over
                                      legacy MD5.

  `md5`                               Older password authentication
                                      method.

  `trust`                             Does not require a password for a
                                      matching connection; risky if the
                                      client is not fully trusted.

  `reject`                            Rejects a matching connection.

  `peer`                              Checks the operating-system
                                      identity for supported local socket
                                      connections.
  -----------------------------------------------------------------------

An `md5` rule can negotiate SCRAM when the role has a SCRAM verifier,
but new configurations should use `scram-sha-256`.

### Common authentication errors

  -----------------------------------------------------------------------
  Error or situation                  What to check
  ----------------------------------- -----------------------------------
  Password authentication failed      Username, current password, and
                                      stored password verifier.

  No `pg_hba.conf` entry              Connection type, database, role,
                                      client IP, and rule order.

  Role is not permitted to log in     Whether the role has `LOGIN`.

  Permission denied for table         Table/schema privileges and RLS
                                      policies.

  Connection refused                  Server status, listening address,
                                      port, firewall, and network.
  -----------------------------------------------------------------------

Do not solve an authentication or permission error by granting
`SUPERUSER` or unrelated privileges.

------------------------------------------------------------------------

## 5. `pg_hba.conf` and client access

`pg_hba.conf` is PostgreSQL's host-based authentication configuration
file. It controls which clients may connect, to which databases and as
which roles, and which authentication method is used.

The Windows PostgreSQL 17 file used in this learning setup was:

``` text
C:\Program Files\PostgreSQL\17\data\pg_hba.conf
```

### Rule structure

A simplified rule looks like this:

``` conf
# TYPE  DATABASE  USER         ADDRESS          METHOD
host    all       all          127.0.0.1/32     scram-sha-256
```

Meaning: - `host`: TCP/IP connection. - `all`: any database. - `all`:
any database role. - `127.0.0.1/32`: only the IPv4 loopback address. -
`scram-sha-256`: use SCRAM password authentication.

### Local and host rules

-   `local` applies to Unix-domain socket connections on systems that
    support them.
-   `host` applies to TCP/IP connections, including IPv4 and IPv6.

The Windows DBeaver connection used TCP/IP.

### IPv4 and IPv6 loopback examples

``` conf
host    all    all    127.0.0.1/32    scram-sha-256
host    all    all    ::1/128         scram-sha-256
```

-   `127.0.0.1` is the IPv4 loopback address.
-   `::1` is the IPv6 loopback address.

### CIDR notation

CIDR describes which IP addresses a rule matches.

  -----------------------------------------------------------------------
  CIDR                                Meaning
  ----------------------------------- -----------------------------------
  `192.168.1.25/32`                   One exact IPv4 address.

  `192.168.1.0/24`                    Addresses in that `/24` network,
                                      commonly `192.168.1.1` through
                                      `192.168.1.254` for usable host
                                      addresses.

  `192.168.0.0/16`                    A larger network range.

  `10.0.0.0/8`                        A much larger private IPv4 range.
  -----------------------------------------------------------------------

Use the narrowest client range that meets the requirement.

### Rule order

PostgreSQL checks `pg_hba.conf` rules from top to bottom. The first
matching rule is used. If authentication using that rule fails,
PostgreSQL does not continue to a later matching rule.

Therefore, rule order matters.

### Example: allow one client

Suppose: - Database server IP: `192.168.1.164` - Client IP:
`192.168.1.25` - Database: `companydb` - Role: `company_app`

A narrowly scoped rule could be:

``` conf
host    companydb    company_app    192.168.1.25/32    scram-sha-256
```

This is an example only. Use the actual server and client addresses in
your own network. A matching `pg_hba.conf` rule does not grant table
permissions.

------------------------------------------------------------------------

## 6. Network access and Windows Firewall

### `listen_addresses`

This setting controls which network interfaces PostgreSQL listens on.

The value used in the learning setup was:

``` conf
listen_addresses = '*'
```

`*` means PostgreSQL listens on all available network interfaces.

For a server that should accept connections only from the same computer,
`localhost` is a more restrictive choice.

### PostgreSQL port

The port used in this setup was:

``` conf
port = 5433
```

PostgreSQL's common default port is `5432`, but this installation uses
`5433`.

Examples:

``` text
Local connection:  localhost:5433
Remote connection: <server-LAN-IP>:5433
```

### Local vs. remote connections

-   **Local:** application and database are on the same computer.
-   **Remote:** application connects to a database running on another
    computer over a network.

For remote access to work: 1. PostgreSQL must listen on the required
network interface. 2. The Windows Firewall must allow the required
traffic. 3. `pg_hba.conf` must match the client, database, and role. 4.
Authentication must succeed. 5. Database and object permissions must
allow the requested operation.

### Windows Firewall

A firewall controls network traffic entering or leaving a computer.

For remote PostgreSQL access, use a narrowly scoped inbound TCP rule for
port `5433`, restricted to the trusted client IP and the appropriate
network profile.

Do not expose PostgreSQL directly to every public IP address. For remote
administration, a VPN or another secure private network is generally
preferable.

------------------------------------------------------------------------

## 7. SSL/TLS encryption

### What is SSL/TLS?

TLS encrypts communication between the application and PostgreSQL while
data travels across the network.

It helps provide: - **Confidentiality:** outsiders cannot easily read
intercepted traffic. - **Integrity:** changes to data in transit can be
detected. - **Server identity:** certificate verification can help
confirm that the client reached the intended server.

SSL is the older name commonly used in PostgreSQL settings and tools.
Modern secure connections use TLS.

### SCRAM and TLS are different

-   SCRAM-SHA-256 authenticates the database user.
-   TLS encrypts the network connection and can verify the server's
    identity.

They work together. TLS does not replace database permissions, RLS, or
secure authentication.

### Certificate and private key

Two files were generated for the local PostgreSQL server:

  -----------------------------------------------------------------------
  File                                Purpose
  ----------------------------------- -----------------------------------
  `server.crt`                        Server certificate. Contains the
                                      server's public key and identity
                                      information.

  `server.key`                        Private key. Must be kept secret
                                      and protected with strict file
                                      permissions.
  -----------------------------------------------------------------------

The certificate generated for local learning was self-signed. This means
it was signed by itself rather than by a public Certificate Authority.

A self-signed certificate can be useful for local testing. A production
deployment should use an appropriate certificate and a trusted
certificate-verification setup.

### OpenSSL installation

OpenSSL was installed on Windows and verified with:

``` powershell
openssl version
```

The version reported in this environment was:

``` text
OpenSSL 4.1.0 23 Oct 2026
```

If Windows cannot find `openssl`, its `bin` directory may need to be
added to the Windows `Path` environment variable.

### Generate the private key

The following command created a 2048-bit RSA private key:

``` powershell
openssl genrsa -out server.key 2048
```

### Generate a self-signed certificate

The final certificate-generation command was:

``` powershell
openssl req -new -x509 -days 365 -key server.key -out server.crt -subj "/CN=localhost" -addext "subjectAltName=DNS:localhost,IP:127.0.0.1"
```

This created a certificate with: - Common Name: `localhost` - Subject
Alternative Names: `DNS:localhost` and `IP:127.0.0.1` - RSA public key
size: 2048 bits - Validity: 365 days

Verify the certificate:

``` powershell
openssl x509 -in server.crt -noout -text
```

Look for the Subject Alternative Name section.

### Protect the private key on Windows

The PostgreSQL Windows service was configured to run as:

``` text
NT AUTHORITY\NETWORK SERVICE
```

The private key needs to be readable by that service account. It should
not be readable by ordinary users unnecessarily.

Commands used during the setup included:

``` cmd
icacls server.key /inheritance:r
icacls server.key /grant:r "*S-1-5-32-544:F"
icacls server.key /grant "NT AUTHORITY\NETWORK SERVICE:R"
icacls server.key
```

The verified private-key permissions included:

``` text
BUILTIN\Administrators:(F)
NT AUTHORITY\NETWORK SERVICE:(R)
```

`F` means Full control and `R` means Read.

The certificate file is public information, but the private key is
secret. Never share the contents of `server.key`.

### Enable SSL in PostgreSQL

The active configuration file was:

``` text
C:\Program Files\PostgreSQL\17\data\postgresql.conf
```

The SSL settings were changed to:

``` conf
ssl = on
ssl_cert_file = 'server.crt'
ssl_key_file = 'server.key'
```

The CA and certificate revocation settings were left commented because
they were not required for this initial local test:

``` conf
#ssl_ca_file = ''
#ssl_crl_file = ''
#ssl_crl_dir = ''
```

After changing PostgreSQL configuration, the PostgreSQL Windows service
was restarted.

Verify server-side SSL support:

``` sql
SHOW ssl;
```

The result was:

``` text
on
```

This confirms that the PostgreSQL server has SSL support enabled. It
does **not** prove that a particular client connection is encrypted.

### Check whether the current connection uses TLS

Use:

``` sql
SELECT
    a.usename,
    a.client_addr,
    s.ssl,
    s.version,
    s.cipher
FROM pg_stat_activity AS a
JOIN pg_stat_ssl AS s
    ON a.pid = s.pid
WHERE a.pid = pg_backend_pid();
```

Interpretation:

-   `ssl = true`: this connection is encrypted.
-   `ssl = false`: this connection is not using TLS.
-   `version`: negotiated TLS version.
-   `cipher`: negotiated encryption cipher.

The earlier check before SSL was enabled showed `ssl = false`.

### Configure SSL in DBeaver

In DBeaver: 1. Edit the PostgreSQL connection. 2. Open the **SSL** tab.
3. Check **Use SSL**. 4. Choose the required SSL mode. 5. Test the
connection.

The current learning configuration has **Use SSL** checked and SSL mode
set to `require`.

Important: `require` forces encryption, but it does not provide the same
server-identity verification as `verify-ca` or `verify-full`.

For a stronger setup, configure a trusted CA certificate and use
`verify-full` with a hostname that matches the certificate. The current
self-signed certificate needs to be trusted by the client for that
verification to succeed.

------------------------------------------------------------------------

## 8. Useful verification queries

These are useful commands from the lessons.

### Find the connected role and client/server IP

``` sql
SELECT
    current_user,
    inet_client_addr() AS client_ip,
    inet_server_addr() AS server_ip;
```

### Check PostgreSQL port and listening addresses

``` sql
SHOW listen_addresses;
SHOW port;
```

### Check SSL support

``` sql
SHOW ssl;
```

### Check certificate and key configuration

``` sql
SHOW ssl_cert_file;
SHOW ssl_key_file;
```

### Check password storage method for newly set passwords

``` sql
SHOW password_encryption;
```

### Check whether the current connection uses TLS

``` sql
SELECT
    ssl,
    version,
    cipher
FROM pg_stat_ssl
WHERE pid = pg_backend_pid();
```

### Check table permissions

``` sql
SELECT
    has_table_privilege(
        'company_app',
        'public.projects',
        'SELECT'
    ) AS can_select,
    has_table_privilege(
        'company_app',
        'public.projects',
        'INSERT'
    ) AS can_insert,
    has_table_privilege(
        'company_app',
        'public.projects',
        'UPDATE'
    ) AS can_update,
    has_table_privilege(
        'company_app',
        'public.projects',
        'DELETE'
    ) AS can_delete;
```

------------------------------------------------------------------------

## 9. Current setup and progress

### Environment

  -------------------------------------------------------------------------------------------
  Item                                Value
  ----------------------------------- -------------------------------------------------------
  Operating system                    Windows

  PostgreSQL version                  17

  Client tool                         DBeaver

  PostgreSQL port                     `5433`

  Data directory                      `C:/Program Files/PostgreSQL/17/data`

  Configuration file                  `C:/Program Files/PostgreSQL/17/data/postgresql.conf`

  PostgreSQL service account          `NT AUTHORITY\NETWORK SERVICE`

  OpenSSL version                     `4.1.0`
  -------------------------------------------------------------------------------------------

### Current SSL configuration

``` conf
listen_addresses = '*'
port = 5433

ssl = on
ssl_cert_file = 'server.crt'
ssl_key_file = 'server.key'
```

### Progress checklist

-   [x] Learned PostgreSQL roles and role attributes.
-   [x] Practised `GRANT` and `REVOKE`.
-   [x] Learned database, schema, table, and column permissions.
-   [x] Learned role inheritance and default privileges.
-   [x] Practised views for limiting exposed columns.
-   [x] Learned and practised Row-Level Security.
-   [x] Learned SQL injection prevention with parameterized queries.
-   [x] Learned PostgreSQL authentication methods.
-   [x] Learned SCRAM-SHA-256 password verifiers.
-   [x] Learned `peer`, `trust`, `reject`, and `md5` authentication
    concepts.
-   [x] Inspected and practised `pg_hba.conf` matching.
-   [x] Learned IPv4, IPv6, CIDR, and rule order.
-   [x] Learned local and remote PostgreSQL connections.
-   [x] Checked `listen_addresses` and port configuration.
-   [x] Learned Windows Firewall and client IP allowlisting concepts.
-   [x] Installed OpenSSL.
-   [x] Generated `server.key` and `server.crt`.
-   [x] Added localhost DNS and IP SAN values to the certificate.
-   [x] Configured private-key permissions for the PostgreSQL service
    account.
-   [x] Enabled SSL in PostgreSQL.
-   [ ] Complete the DBeaver SSL connection test.
-   [ ] Confirm `ssl = true` for the current DBeaver session using
    `pg_stat_ssl`.
-   [ ] Learn and test certificate verification with `verify-ca` and
    `verify-full`.
-   [ ] Learn `hostssl` rules and how to enforce TLS for selected
    connections.

------------------------------------------------------------------------

## 10. Next topics

After finishing the current DBeaver SSL test, continue in this order:

1.  **SSL modes:** `disable`, `allow`, `prefer`, `require`, `verify-ca`,
    and `verify-full`.
2.  **Certificate Authority (CA):** how trusted certificates work.
3.  **`hostssl` in `pg_hba.conf`:** how to require TLS for matching TCP
    connections.
4.  **Client certificate authentication (mTLS):** how both client and
    server can authenticate using certificates.
5.  **PostgreSQL auditing:** connection logs, failed logins, and
    database activity.
6.  **Backup security:** protecting database backups and sensitive data.
7.  **Production security checklist:** applying the concepts to a real
    application.

------------------------------------------------------------------------

## Final note

The main goal of this learning is not just to memorize PostgreSQL
commands. It is to understand how to protect a database in a real
application.

Remember these differences:

-   **Authentication:** Who are you?
-   **Authorization:** What are you allowed to do?
-   **RLS:** Which rows are you allowed to access?
-   **`pg_hba.conf`:** Which clients can attempt to connect, and how
    must they authenticate?
-   **Firewall:** Which network traffic is allowed?
-   **TLS:** Is the communication encrypted and is the server identity
    verified?

Keep this README updated as you complete each practical lesson.
