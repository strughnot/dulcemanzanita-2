export interface CatalogSize {
    id: string;
    label: string;
    description: string;
    servings: number;
    price: number;
}
export interface CatalogFlavor {
    id: string;
    label: string;
    extraPrice: number;
    colorHex: string;
    available: boolean;
}
export interface CatalogFrosting {
    id: string;
    label: string;
    extraPrice: number;
    available: boolean;
}
export interface CatalogTopping {
    id: string;
    label: string;
    emoji: string;
    extraPrice: number;
    available: boolean;
}
export interface CatalogMessage {
    id: string;
    label: string;
    extraPrice: number;
}
export interface FullCatalog {
    sizes: CatalogSize[];
    flavors: CatalogFlavor[];
    frostings: CatalogFrosting[];
    toppings: CatalogTopping[];
    messages: CatalogMessage[];
}
export declare const CATALOG_SIZES: CatalogSize[];
export declare const CATALOG_FLAVORS: CatalogFlavor[];
export declare const CATALOG_FROSTINGS: CatalogFrosting[];
export declare const CATALOG_TOPPINGS: CatalogTopping[];
export declare const CATALOG_MESSAGES: CatalogMessage[];
