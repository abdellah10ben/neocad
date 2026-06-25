"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TeamBusiness = void 0;
const team_repository_1 = require("./team.repository");
class TeamBusiness {
    teamRepo = new team_repository_1.TeamRepository();
    constructor() { }
    /**
     * logic for adding a new team
     *
     * @param data
     * @returns new created team
     */
    async addNewTeam(data) {
        const newTeam = this.teamRepo.createOne(data);
        await newTeam?.save();
        return newTeam;
    }
    /**
     * logic for getting all teams
     *
     * @returns all teams
     */
    async getAllTeams() {
        const teams = await this.teamRepo.readAll()?.lean().exec();
        return teams;
    }
    /**
     * logic for getting one team data
     *
     * @param id
     * @returns team data
     */
    async getOneTeamData(id) {
        const team = await this.teamRepo.readById(id)?.exec();
        return team;
    }
    /**
     * logic for updating a team data
     *
     * @param id
     * @param data
     * @returns updated team
     */
    async updateTeamData(id, data) {
        const team = await this.teamRepo.readById(id)?.exec();
        if (team) {
            Object.assign(team, data);
            const updatedTeam = await team.save();
            return updatedTeam;
        }
    }
}
exports.TeamBusiness = TeamBusiness;
