"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ListUsersUseCase = void 0;
class ListUsersUseCase {
    constructor(userRepo) {
        this.userRepo = userRepo;
    }
    async execute() {
        return this.userRepo.findAll();
    }
}
exports.ListUsersUseCase = ListUsersUseCase;
//# sourceMappingURL=list-users.usecase.js.map