"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_routes_1 = require("./auth.routes");
const router = (0, express_1.Router)();
router.use('/auth', auth_routes_1.authRoutes);
exports.default = router;
