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