const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const PasswordReset = sequelize.define(
    'PasswordReset',
    {
        id: {
            type: DataTypes.BIGINT,
            primaryKey: true,
            autoIncrement: true
        },

        admin_id: {
            type: DataTypes.BIGINT,
            allowNull: false
        },

        token: {
            type: DataTypes.STRING(255),
            allowNull: false,
            unique: true
        },

        expires_at: {
            type: DataTypes.DATE,
            allowNull: false
        },

        used_at: {
            type: DataTypes.DATE,
            allowNull: true
        }
    },
    {
        tableName: 'password_resets',
        timestamps: true,
        createdAt: 'created_at',
        updatedAt: 'updated_at'
    }
);

module.exports = PasswordReset;