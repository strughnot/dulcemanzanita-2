"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CATALOG_MESSAGES = exports.CATALOG_TOPPINGS = exports.CATALOG_FROSTINGS = exports.CATALOG_FLAVORS = exports.CATALOG_SIZES = void 0;
exports.CATALOG_SIZES = [
    { id: 'mini', label: 'Mini', description: '4 porciones', servings: 4, price: 1800 },
    { id: 'small', label: 'Pequeño', description: '8 porciones', servings: 8, price: 3200 },
    { id: 'medium', label: 'Mediano', description: '12 porciones', servings: 12, price: 5500 },
    { id: 'large', label: 'Grande', description: '20 porciones', servings: 20, price: 8900 },
];
exports.CATALOG_FLAVORS = [
    { id: 'vanilla', label: 'Vainilla', extraPrice: 0, colorHex: '#f5e6c8', available: true },
    { id: 'chocolate', label: 'Chocolate', extraPrice: 0, colorHex: '#5c3317', available: true },
    { id: 'redvelvet', label: 'Red Velvet', extraPrice: 200, colorHex: '#b22222', available: true },
    { id: 'lemon', label: 'Limón & Frambuesa', extraPrice: 200, colorHex: '#e8f5a3', available: true },
    { id: 'dulceleche', label: 'Dulce de Leche', extraPrice: 150, colorHex: '#d4a84b', available: true },
    { id: 'oreo', label: 'Oreo', extraPrice: 250, colorHex: '#2c2c2c', available: true },
    { id: 'pistachio', label: 'Pistacho', extraPrice: 300, colorHex: '#93c47d', available: true },
    { id: 'matcha', label: 'Matcha', extraPrice: 350, colorHex: '#78a55a', available: true },
];
exports.CATALOG_FROSTINGS = [
    { id: 'whipped', label: 'Crema Batida', extraPrice: 0, available: true },
    { id: 'buttercream', label: 'Buttercream', extraPrice: 150, available: true },
    { id: 'fondant', label: 'Fondant', extraPrice: 300, available: true },
    { id: 'mirror', label: 'Mirror Glaze', extraPrice: 400, available: true },
    { id: 'ganache', label: 'Ganache', extraPrice: 350, available: true },
    { id: 'swiss', label: 'Swiss Meringue', extraPrice: 280, available: true },
];
exports.CATALOG_TOPPINGS = [
    { id: 'fruits', label: 'Frutas Frescas', emoji: '🍓', extraPrice: 350, available: true },
    { id: 'flowers', label: 'Flores Comestibles', emoji: '🌸', extraPrice: 500, available: true },
    { id: 'macarons', label: 'Macarons', emoji: '🫧', extraPrice: 450, available: true },
    { id: 'choco', label: 'Shards de Chocolate', emoji: '🍫', extraPrice: 280, available: true },
    { id: 'sprinkles', label: 'Sprinkles', emoji: '✨', extraPrice: 120, available: true },
    { id: 'gold', label: 'Polvo Dorado', emoji: '⭐', extraPrice: 200, available: true },
    { id: 'meringues', label: 'Merengues', emoji: '☁️', extraPrice: 250, available: true },
    { id: 'caramel', label: 'Hilo de Caramelo', emoji: '🍮', extraPrice: 180, available: true },
];
exports.CATALOG_MESSAGES = [
    { id: 'none', label: 'Sin mensaje', extraPrice: 0 },
    { id: 'bday', label: 'Feliz Cumpleaños', extraPrice: 0 },
    { id: 'wedding', label: 'Feliz Boda', extraPrice: 0 },
    { id: 'love', label: 'Con Amor', extraPrice: 0 },
    { id: 'custom', label: 'Personalizado', extraPrice: 150 },
];
//# sourceMappingURL=catalog.data.js.map