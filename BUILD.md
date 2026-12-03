# Virtual Projector

## Requirements
Node 22+ (see `.nvmrc`) and npm.

Create your project environment file and fillout the required variables listed in the file
```console
cp env.template .env
```

**Note:** The `env.template` references Microsoft OAuth variables but they are unused, you can leave them blank.

## Build with NPM

### Preparing the Database
This project connects to a `mariaDB` database, before running the npm commands listed below
make sure you have created an empty database in mariaDB.

If you do not wish to install mariadb on your local system you can use docker to create a
new mariaDB container the project can connect to and interact with 
```console
docker run -d \
  --name mariadb \
  -e MARIADB_ROOT_PASSWORD=rootpassword \
  -e MARIADB_DATABASE=app \
  -e MARIADB_USER=appuser \
  -e MARIADB_PASSWORD=apppassword \
  -p 3306:3306 \
  -v mariadb_data:/var/lib/mysql \
  --restart unless-stopped \
  mariadb:11
```

The following env variables must be defined before running npm
```
# must match local database information
DB_USER=
DB_PASSWORD=
DB_ROOT_PASSWORD=
DB_DATABASE=
DB_HOST=

# can be anything desired
ADMIN_USER=
ADMIN_EMAIL=
ADMIN_PASSWORD=
```

NPM build commands
```console
npm ci && npm run db:init && npm run build
nodejs server/dist/index.js
```

### Build with Docker
To build the project via docker compose
```console
docker compose up --build -d
```

To bring down the compose and delete associated volumes
```
docker compose down -v
```