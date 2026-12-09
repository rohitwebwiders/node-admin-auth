const PasswordReset = require('../models/PasswordReset');

class PasswordResetRepository {

    async create(data) {
        return await PasswordReset.create(data);
    }
    async findByToken(token) {
        return await PasswordReset.findOne({
            where: { token }
        });
    }

    async updateUsedAt(id) {
        return await PasswordReset.update({
            used_at: new Date()
        }, {
            where: { id: id }
        });
    }

    async findByWhere(where = {}) {
        return PasswordReset.findOne({ where });
    }
}

module.exports = new PasswordResetRepository();