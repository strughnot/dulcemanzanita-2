import { CatalogService } from './catalog.service';
export declare class CatalogController {
    private readonly catalogService;
    constructor(catalogService: CatalogService);
    getFullCatalog(): import("./catalog.data").FullCatalog;
    getSizes(): import("./catalog.data").CatalogSize[];
    getFlavors(): import("./catalog.data").CatalogFlavor[];
    getFrostings(): import("./catalog.data").CatalogFrosting[];
    getToppings(): import("./catalog.data").CatalogTopping[];
    getMessages(): import("./catalog.data").CatalogMessage[];
}
