import type { Repository } from "typeorm";
import database from "../database/database.ts"
import { Pattern } from "../models/Pattern.ts";

class PatternController {
    private Pattern: Repository<Pattern>;

    constructor() {
        this.Pattern = database.getDataSource().getRepository(Pattern);
    }
}

export default new PatternController();