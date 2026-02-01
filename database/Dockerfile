FROM postgres:16

ENV POSTGRES_DB=mydb
ENV POSTGRES_USER=myuser
ENV POSTGRES_PASSWORD=mypassword

COPY init /docker-entrypoint-initdb.d/

EXPOSE 5432
