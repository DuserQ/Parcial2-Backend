"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InMemoryUserRepository = void 0;
class InMemoryUserRepository {
    constructor() {
        this.store = new Map();
    }
    async save(user) {
        this.store.set(user.id, user);
        return user;
    }
    async findById(id) {
        var _a;
        return (_a = this.store.get(id)) !== null && _a !== void 0 ? _a : null;
    }
    async findAll() {
        return Array.from(this.store.values());
    }
    async existsByEmail(email) {
        return Array.from(this.store.values()).some(u => u.email === email);
    }
}
exports.InMemoryUserRepository = InMemoryUserRepository;
//# sourceMappingURL=in-memory-user.repository.js.map