import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface BlogPost {
    id: bigint;
    title: string;
    content: string;
    coverImage?: ExternalBlob;
}
export type ProductId = number;
export interface CartItem {
    productId: ProductId;
    quantity: bigint;
}
export interface Product {
    id: ProductId;
    name: string;
    description: string;
    featuredSection?: string;
    category: string;
    price: bigint;
    images: Array<ExternalBlob>;
}
export interface CheckoutInfo {
    hints: string;
}
export interface backendInterface {
    addToCart(productId: ProductId, quantity: bigint): Promise<void>;
    getBlogPost(postId: bigint): Promise<BlogPost>;
    getBlogPosts(): Promise<Array<BlogPost>>;
    getBrowsingRecommendations(_productId: ProductId): Promise<Array<Product>>;
    getCart(): Promise<Array<CartItem>>;
    getCheckoutInfo(): Promise<CheckoutInfo>;
    getFeaturedProducts(section: string): Promise<Array<Product>>;
    getPersonalizedRecommendations(_userId: bigint): Promise<Array<Product>>;
    getProduct(productId: ProductId): Promise<Product>;
    getProductsByCategory(category: string): Promise<Array<Product>>;
    initializeStableProductData(): Promise<void>;
}
