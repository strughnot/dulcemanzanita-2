"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = require("@nestjs/config");
exports.default = (0, config_1.registerAs)('app', () => ({
    port: parseInt(process.env.PORT, 10) || 3000,
    nodeEnv: process.env.NODE_ENV || 'development',
    frontendUrl: process.env.FRONTEND_URL || 'http://localhost:5173',
    whatsapp: {
        phoneNumber: process.env.WHATSAPP_PHONE_NUMBER || '5491112345678',
        apiUrl: process.env.WHATSAPP_API_URL || '',
        apiToken: process.env.WHATSAPP_API_TOKEN || '',
    },
}));
//# sourceMappingURL=app.config.js.map