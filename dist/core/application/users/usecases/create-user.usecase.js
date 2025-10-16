"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateUserUseCase = void 0;
const crypto_1 = require("crypto");
const user_entity_1 = require("../../../domain/users/user.entity");
class CreateUserUseCase {
    constructor(userRepo) {
        this.userRepo = userRepo;
    }
    async execute(input) {
        const emailTaken = await this.userRepo.existsByEmail(input.email);
        if (emailTaken) {
            throw new Error('Email already in use');
        }
        const user = new user_entity_1.User((0, crypto_1.randomUUID)(), input.name, input.email);
        return this.userRepo.save(user);
    }
}
exports.CreateUserUseCase = CreateUserUseCase;
//# sourceMappingURL=create-user.usecase.js.map