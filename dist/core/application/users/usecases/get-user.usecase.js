"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetUserUseCase = void 0;
class GetUserUseCase {
    constructor(userRepo) {
        this.userRepo = userRepo;
    }
    async execute(id) {
        return this.userRepo.findById(id);
    }
}
exports.GetUserUseCase = GetUserUseCase;
//# sourceMappingURL=get-user.usecase.js.map