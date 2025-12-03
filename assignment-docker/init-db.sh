#!/bin/bash
set -e

psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname "postgres" <<-EOSQL
  CREATE DATABASE usersdb;
  CREATE DATABASE bookingsdb;
  CREATE DATABASE moviesdb;
  CREATE DATABASE notificationsdb;
  CREATE DATABASE paymentsdb;
EOSQL