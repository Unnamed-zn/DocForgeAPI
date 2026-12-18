import projectMemberController from "./controllers/projectMemberController.ts";
import database from "./database/database.ts";
import routes from "./routes/routes.ts";
import express from "express";

await database.init();
await database.runMigrations();

const app = express();

app.use(express.json());
app.use(routes);



app.listen(3001, () => console.log("API Online"));