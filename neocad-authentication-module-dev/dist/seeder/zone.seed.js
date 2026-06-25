"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const global_1 = require("../config/global");
mongoose_1.default.set("strictQuery", false);
const level_repository_1 = require("../api/components/level/level.repository");
const zone_repository_1 = require("../api/components/zone/zone.repository");
mongoose_1.default
    .connect(global_1.env.MONGO_URI)
    .then(() => console.log("Database Connected!"))
    .catch((err) => console.error(err));
function createLevels() {
    let res = [];
    for (let i = 0; i < 11; i++) {
        res.push({
            name: `${i}`
        });
    }
    return res;
}
const LEVELS = createLevels();
function createZones(levels) {
    let res = [];
    for (let j = 0; j < levels.length; j++) {
        for (let i = 0; i < 11; i++) {
            res.push({
                name: `${i}`,
                level: levels[j]._id
            });
        }
    }
    return res;
}
const seedDB = async () => {
    // levels
    await new level_repository_1.LevelRepository().repo.deleteMany({});
    const levels = await new level_repository_1.LevelRepository().repo.insertMany(LEVELS);
    // zones
    await new zone_repository_1.ZoneRepository().repo.deleteMany({});
    await new zone_repository_1.ZoneRepository().repo.insertMany(createZones(levels));
};
// run the seed function
seedDB()
    .then(() => {
    console.log("Seed done!");
    mongoose_1.default.connection.close();
})
    .catch((err) => {
    console.error("Something went wrong during seed: ", err);
    process.exit(1);
});
