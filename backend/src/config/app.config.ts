import { registerAs } from '@nestjs/config';

export default registerAs('app', () => ({
  port:        parseInt(process.env.PORT, 10) || 3000,
  nodeEnv:     process.env.NODE_ENV || 'development',
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:5173',
  whatsapp: {
    phoneNumber: process.env.WHATSAPP_PHONE_NUMBER || '5491112345678',
    apiUrl:      process.env.WHATSAPP_API_URL  || '',
    apiToken:    process.env.WHATSAPP_API_TOKEN || '',
  },
}));
