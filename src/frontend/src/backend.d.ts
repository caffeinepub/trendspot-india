import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Product {
    id: bigint;
    name: string;
    description: string;
    sizes: Array<string>;
    category: Category;
    price: bigint;
}
export enum Category {
    Dresses = "Dresses",
    Bottoms = "Bottoms",
    Tops = "Tops",
    Outerwear = "Outerwear"
}
export interface backendInterface {
    getAllProducts(): Promise<Array<Product>>;
    getProductById(id: bigint): Promise<Product>;
    getProductsByCategory(category: Category): Promise<Array<Product>>;
}
