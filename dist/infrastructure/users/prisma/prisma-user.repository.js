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
Object.defineProperty(exports, "__esModule", { value: true });
exports.PrismaUserRepository = void 0;
const common_1 = require("@nestjs/common");
const user_entity_1 = require("../../../core/domain/users/user.entity");
const prisma_service_1 = require("./prisma.service");
let PrismaUserRepository = class PrismaUserRepository {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async save(user) {
        const saved = await this.prisma.user.upsert({
            where: { id: user.id },
            update: { name: user.name, email: user.email },
            create: { id: user.id, name: user.name, email: user.email },
        });
        return new user_entity_1.User(saved.id, saved.name, saved.email);
    }
    async findById(id) {
        const found = await this.prisma.user.findUnique({ where: { id } });
        return found ? new user_entity_1.User(found.id, found.name, found.email) : null;
    }
    async findAll() {
        const rows = await this.prisma.user.findMany();
        return rows.map(r => new user_entity_1.User(r.id, r.name, r.email));
    }
    async existsByEmail(email) {
        const count = await this.prisma.user.count({ where: { email } });
        return count > 0;
    }
};
exports.PrismaUserRepository = PrismaUserRepository;
exports.PrismaUserRepository = PrismaUserRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], PrismaUserRepository);
//# sourceMappingURL=prisma-user.repository.js.map