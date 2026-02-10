![](https://isgb.otago.ac.nz/info301/Brushware-Project/Brushware-Project/build/main/badge.svg)
## Project structure

```
|-- apps/
|   |-- frontend/
|   |   |-- package.json
|   |   |-- src/**/*.{ts,tsx}
|   |-- backend/
|   |   |-- package.json
|   |   |-- src/**/*.ts
|   |-- lib/
|   |   |-- package.json
|   |   |-- src/**/*.ts
|-- package.json

```

All the code and configurations for the frontend resides in the `apps/frontend` folder

## Dev Guide

To install dependencies for both frontend and backend run:
```
npm install
```

To install dependencies for a specific workspace, i.e., the backend workspace, run:
```
npm install --workspace=<workspace name>
```

Note: `<workspace name>` can be found in the  `name` field in the `package.json` file of the corresponding workspace, e.g. the workspace name for frontend is `@nzbrush/frontend`

To only start the backend in development mode run:
```
npm run dev:backend
```

To only start frontend in development mode run:
```
npm run dev:frontend
```

To start both backend and frontend in development mode run:
```
npm run dev
```

Note: Before starting the backend ensure that you have provided the required configurations in `apps/backend/.env`. An example of the configurations can be found in `apps/backend/example.env`

## MongoDB

You must supply a connection string of a running mongoDB database to the `MONGO_URI` configuration in `app/backend/.env`. 

You can either use a connection string obtained from Mongo Atlas or a locally running MongoDB docker container

## Run MongoDB locally using docker

To run MongoDB locally as a docker container ensure that you have install docker on your machine, and the docker engine is running. If you are using Docker Desktop, make sure the desktop app is open. 

Run the following command to start a mongoDB database
```
docker run --name <container name> -d \
-p 27017:27017 \
-e MONGO_INITDB_ROOT_USERNAME=<user> \
-e MONGO_INITDB_ROOT_PASSWORD=<password> \
mongo
```

Replace `<container name>`, `<user>` and `<password>` with your desire container, user and password, respectively.

The connection string of this MongoDb instance will be `mongodb://<user>:<password>@localhost:27017/nz-brush?authSource=admin`. 

To stop the MongoDB database run:
```
docker stop <container anme>
```

To remove the MongoDB database run:
```
docker rm <container name>
```
Note: The container must be stopped before removed
