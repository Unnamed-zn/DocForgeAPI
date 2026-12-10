import "reflect-metadata";
import { databaseConfig } from "../config/databaseConfig.ts";
import { DataSource } from "typeorm";


class Database {
    private dataSource: DataSource;

    constructor() {
        this.dataSource = new DataSource(databaseConfig);
    }

    async init() {
        if (!this.dataSource.isInitialized) {
            await this.dataSource.initialize();
            console.log("Banco conectado.")
        }

        return this.dataSource;
    }

    async runMigrations() {
        if (!this.dataSource.isInitialized) {
            await this.init();
        }

        await this.dataSource.runMigrations();

        console.log("Migrations executadas.");
    }

    getDataSource() {
        return this.dataSource;
    }
}

export default new Database();