"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersHttpModule = void 0;
const common_1 = require("@nestjs/common");
const users_controller_1 = require("./users.controller");
const tokens_1 = require("../../../core/application/users/tokens");
const in_memory_user_repository_1 = require("../../../infrastructure/users/in-memory/in-memory-user.repository");
const create_user_usecase_1 = require("../../../core/application/users/usecases/create-user.usecase");
const get_user_usecase_1 = require("../../../core/application/users/usecases/get-user.usecase");
const list_users_usecase_1 = require("../../../core/application/users/usecases/list-users.usecase");
const prisma_service_1 = require("../../../infrastructure/users/prisma/prisma.service");
const prisma_user_repository_1 = require("../../../infrastructure/users/prisma/prisma-user.repository");
const usePrisma = !!process.env.DATABASE_URL;
let UsersHttpModule = class UsersHttpModule {
};
exports.UsersHttpModule = UsersHttpModule;
exports.UsersHttpModule = UsersHttpModule = __decorate([
    (0, common_1.Module)({
        controllers: [users_controller_1.UsersController],
        providers: [
            ...(usePrisma ? [prisma_service_1.PrismaService] : []),
            {
                provide: tokens_1.USER_REPOSITORY,
                useFactory: (prisma) => {
                    return usePrisma ? new prisma_user_repository_1.PrismaUserRepository(prisma) : new in_memory_user_repository_1.InMemoryUserRepository();
                },
                inject: usePrisma ? [prisma_service_1.PrismaService] : [],
            },
            {
                provide: create_user_usecase_1.CreateUserUseCase,
                useFactory: (repo) => new create_user_usecase_1.CreateUserUseCase(repo),
                inject: [tokens_1.USER_REPOSITORY],
            },
            {
                provide: get_user_usecase_1.GetUserUseCase,
                useFactory: (repo) => new get_user_usecase_1.GetUserUseCase(repo),
                inject: [tokens_1.USER_REPOSITORY],
            },
            {
                provide: list_users_usecase_1.ListUsersUseCase,
                useFactory: (repo) => new list_users_usecase_1.ListUsersUseCase(repo),
                inject: [tokens_1.USER_REPOSITORY],
            },
        ],
    })
], UsersHttpModule);
//# sourceMappingURL=users.module.js.map