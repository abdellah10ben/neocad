"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CurrentUser = void 0;
class CurrentUser {
    static instance;
    user;
    ability;
    constructor() { }
    static getInstance() {
        if (!CurrentUser.instance) {
            CurrentUser.instance = new CurrentUser();
        }
        return CurrentUser.instance;
    }
    setUser(user) {
        this.user = user;
    }
    getUser() {
        return this.user;
    }
    setAbility(ability) {
        this.ability = ability;
    }
    getAbility() {
        return this.ability;
    }
}
exports.CurrentUser = CurrentUser;
