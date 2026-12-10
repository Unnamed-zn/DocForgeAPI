import type { DataSourceOptions } from "typeorm";
import { configDotenv } from "dotenv"
import path from "path";
configDotenv();

const dirname = import.meta.dirname

export const databaseConfig: DataSourceOptions = {
    type: "mysql",
    host: process.env.DB_HOST,
    port: Number.parseInt(process.env.DB_PORT),
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
    entities: [
        path.join(dirname, "../models/**/*{.ts,.js}")
    ],
    migrations: [
        path.join(dirname, "../migrations/**/*{.ts,.js}")
    ],
    extra: { allowPublicKeyRetrieval: true }
}