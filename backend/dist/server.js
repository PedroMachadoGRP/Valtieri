"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = require("./app");
const env_1 = require("./lib/env");
(0, app_1.createApp)().listen(env_1.env.PORT, () => {
    console.log(`API listening on port ${env_1.env.PORT}`);
});
