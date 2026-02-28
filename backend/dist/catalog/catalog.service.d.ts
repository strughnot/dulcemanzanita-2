import { FullCatalog } from './catalog.data';
export declare class CatalogService {
    getSizes(): import("./catalog.data").CatalogSize[];
    getFlavors(): import("./catalog.data").CatalogFlavor[];
    getFrostings(): import("./catalog.data").CatalogFrosting[];
    getToppings(): import("./catalog.data").CatalogTopping[];
    getMessages(): import("./catalog.data").CatalogMessage[];
    getFullCatalog(): FullCatalog;
}
