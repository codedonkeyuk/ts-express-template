# ts-express-template

This a simple express template for future use. It has typescript, express, Swagger and ZOD preconfigured.

## Commands

| code                   | description                                                                |
| ---------------------- | -------------------------------------------------------------------------- |
| `npm install`          | install dependencies                                                       |
| `nvm use`              | use node version specified in projects .nvmrc file. (NVM needs installing) |
| `npm run test`         | run node:test library                                                      |
| `npm run coverage`     | runs node test coverage report                                             |
| `npm run clean`        | clean project using prettier                                               |
| `npm run validate`     | validate code using typescript compiler. Does not generate files           |
| `npm run serve`        | Runs the express service                                                   |
| `docker compose up -d` | Runs the express service within a docker compose image, in detached mode.  |

## Run express service

When you run `npm run serve` it runs the express service in watch mode.

- You can call ping method directly [http://localhost:3000/api/ping](http://localhost:3000/api/ping).

- You can call it through swagger via [http://localhost:3000/docs](http://localhost:3000/docs)

## Deploy it

This service is not designed to be deployed into either docker or npm. Instead its designed to be run by a CI server. I personally use a gitea worker for that.
