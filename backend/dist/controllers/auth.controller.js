"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.register = register;
const auth_service_1 = require("@/services/auth.service");
async function register(req, res) {
    try {
        const { name, email, password } = req.body;
        const user = await (0, auth_service_1.createUser)(name, email, password);
        return res.status(201).json({ user });
    }
    catch (err) {
        if (err.message === 'EMAIL_IN_USE') {
            return res.status(409).json({ message: 'Não foi possivel criar uma conta' });
        }
        throw err;
    }
}
