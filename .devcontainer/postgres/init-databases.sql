-- Keycloak database
CREATE DATABASE keycloak;
CREATE USER keycloak WITH ENCRYPTED PASSWORD 'keycloak_dev';
GRANT ALL PRIVILEGES ON DATABASE keycloak TO keycloak;
ALTER DATABASE keycloak OWNER TO keycloak;

-- Conductor database
CREATE DATABASE conductor;
CREATE USER conductor WITH ENCRYPTED PASSWORD 'conductor_dev' REPLICATION;
GRANT ALL PRIVILEGES ON DATABASE conductor TO conductor;
ALTER DATABASE conductor OWNER TO conductor;

-- CDC database
CREATE DATABASE conductor_cdc;
GRANT ALL PRIVILEGES ON DATABASE conductor_cdc TO demo1;
ALTER USER conductor WITH REPLICATION;

-- iam service
CREATE USER iam_svc WITH ENCRYPTED PASSWORD 'iam_dev';
GRANT ALL PRIVILEGES ON DATABASE demo1 TO iam_svc;
