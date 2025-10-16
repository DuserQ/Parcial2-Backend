"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const create_user_usecase_1 = require("../../../core/application/users/usecases/create-user.usecase");
const get_user_usecase_1 = require("../../../core/application/users/usecases/get-user.usecase");
const list_users_usecase_1 = require("../../../core/application/users/usecases/list-users.usecase");
const user_mapper_1 = require("../../../core/application/users/mappers/user.mapper");
class CreateUserRequest {
}
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], CreateUserRequest.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], CreateUserRequest.prototype, "email", void 0);
let UsersController = class UsersController {
    constructor(createUser, getUser, listUsers) {
        this.createUser = createUser;
        this.getUser = getUser;
        this.listUsers = listUsers;
    }
    async create(body) {
        if (!(body === null || body === void 0 ? void 0 : body.name) || !(body === null || body === void 0 ? void 0 : body.email)) {
            throw new Error('name and email are required');
        }
        const user = await this.createUser.execute({ name: body.name, email: body.email });
        return (0, user_mapper_1.toUserDto)(user);
    }
    async get(id) {
        const user = await this.getUser.execute(id);
        if (!user)
            return { message: 'Not found' };
        return (0, user_mapper_1.toUserDto)(user);
    }
    async list() {
        const users = await this.listUsers.execute();
        return users.map(user_mapper_1.toUserDto);
    }
};
exports.UsersController = UsersController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateUserRequest]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "get", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "list", null);
exports.UsersController = UsersController = __decorate([
    (0, swagger_1.ApiTags)('users'),
    (0, common_1.Controller)('users'),
    __metadata("design:paramtypes", [create_user_usecase_1.CreateUserUseCase,
        get_user_usecase_1.GetUserUseCase,
        list_users_usecase_1.ListUsersUseCase])
], UsersController);
//# sourceMappingURL=users.controller.js.map