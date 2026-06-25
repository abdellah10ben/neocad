import mongoose from "mongoose";
import {env} from "../config/global";

mongoose.set("strictQuery", false);

import { LevelRepository } from "../api/components/level/level.repository";
import { ZoneRepository } from "../api/components/zone/zone.repository";
import {ILevel} from "../api/components/level/level.model";

mongoose
    .connect(env.MONGO_URI!)
    .then(() => console.log("Database Connected!"))
    .catch((err: any) => console.error(err));

function createLevels() {
    let res = []
    for (let i=0; i<11; i++) {
        res.push({
            name: `${i}`
        })
    }
    return res
}
const LEVELS = createLevels()

function createZones(levels: ILevel[]) {
    let res = []
    for (let j=0; j<levels.length; j++) {
        for (let i=0; i<11; i++) {
            res.push({
                name: `${i}`,
                level: levels[j]._id
            })
        }
    }
    return res
}

const seedDB = async () => {
    // levels
    await new LevelRepository().repo.deleteMany({});
    const levels = await new LevelRepository().repo.insertMany(LEVELS);

    // zones
    await new ZoneRepository().repo.deleteMany({});
    await new ZoneRepository().repo.insertMany(createZones(levels));
}

// run the seed function
seedDB()
    .then(() => {
        console.log("Seed done!");

        mongoose.connection.close();
    })
    .catch((err) => {
        console.error("Something went wrong during seed: ", err);
        process.exit(1);
    });