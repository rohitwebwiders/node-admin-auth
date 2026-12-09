const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const AdminRepository = require('../repositories/AdminRepository');
const PasswordResetRepository = require('../repositories/PasswordResetRepository');
const crypto = require('crypto');
const MailService = require('../services/MailService');

class AuthService {

    async login(email, password) {

        const admin = await AdminRepository.findByEmail(email);

        if (!admin) {
            throw new Error('Invalid credentials');
        }

        const isPasswordValid = await bcrypt.compare(
            password,
            admin.password
        );
        console.log('Request Password:', password);
        console.log('DB Hash:', admin.password);
        console.log('Password Match:', isPasswordValid);


        if (!isPasswordValid) {
            throw new Error('Invalid credentials');
        }

        const token = jwt.sign(
            {
                id: admin.id,
                email: admin.email,
                name: admin.name
            },
            process.env.JWT_SECRET,
            {
                expiresIn: '1d'
            }
        );

        return {
            token,
            admin: {
                id: admin.id,
                name: admin.name,
                email: admin.email
            }
        };
    }
    async updateProfile(adminId, name, email, currentPassword, newPassword) {
        const admin = await AdminRepository.findById(adminId);
        if (!admin) {
            throw new Error('Invalid credentials');
        }
        if (!bcrypt.compare(currentPassword, admin.password)) {
            throw new Error('Invalid password');
        }
        const isPasswordValid = await bcrypt.compare(
            currentPassword,
            admin.password
        );
        if (!isPasswordValid) {
            throw new Error('Invalid password');
        }
        const encryptedPassword = await bcrypt.hash(newPassword, 10);
        await AdminRepository.updateProfile(admin.id, name, email, encryptedPassword);
    }

    async forgotPassword(email) {
        const admin = await AdminRepository.findByEmail(email);
        if (!admin) {
            throw new Error('No account found with this email');
        } else {
            const token = crypto.randomBytes(256).toString('hex');
            const expiresAt = new Date(
                Date.now() + 60 * 60 * 1000 // 1 hour
            );

            await PasswordResetRepository.create({
                token: token,
                expires_at: expiresAt,
                admin_id: admin.id,
                created_at: new Date(),
                updated_at: new Date()
            });
            const resetLink = `${process.env.FRONTEND_URL}/reset-password/${token}`;
            console.log(`Reset Link:  ${resetLink} `);
            await MailService.sendPasswordResetEmail(email, admin.name, resetLink);
        }
    }

    async resetPassword(token, password) {
        if (!token || !password) {
            throw new Error('Token and new password are required');
        }
        console.log(`token ${token}`);
        const tokenExist = await PasswordResetRepository.findByWhere({ token });
        if (!tokenExist) {
            throw new Error('Token does not exist or expired. Please send forget again');
        }
        if (tokenExist.used_at != null) {
            throw new Error('Token is already used');
        }
        const encryptedPassword = await bcrypt.hash(password, 10);
        console.log(`encrypted password ${encryptedPassword}`);
        console.log(`admin id: ${tokenExist}`);
        const updateAdminPassword = await AdminRepository.updateAdminByWhere({ id: tokenExist.admin_id }, { password: encryptedPassword });
        console.log(`updated password ${updateAdminPassword}`);
        return await PasswordResetRepository.updateUsedAt(tokenExist.id);
    }

}

module.exports = new AuthService();