"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CatalogService = void 0;
const common_1 = require("@nestjs/common");
const catalog_data_1 = require("./catalog.data");
let CatalogService = class CatalogService {
    getSizes() { return catalog_data_1.CATALOG_SIZES; }
    getFlavors() { return catalog_data_1.CATALOG_FLAVORS.filter((f) => f.available); }
    getFrostings() { return catalog_data_1.CATALOG_FROSTINGS.filter((f) => f.available); }
    getToppings() { return catalog_data_1.CATALOG_TOPPINGS.filter((t) => t.available); }
    getMessages() { return catalog_data_1.CATALOG_MESSAGES; }
    getFullCatalog() {
        return {
            sizes: this.getSizes(),
            flavors: this.getFlavors(),
            frostings: this.getFrostings(),
            toppings: this.getToppings(),
            messages: this.getMessages(),
        };
    }
};
exports.CatalogService = CatalogService;
exports.CatalogService = CatalogService = __decorate([
    (0, common_1.Injectable)()
], CatalogService);
//# sourceMappingURL=catalog.service.js.map