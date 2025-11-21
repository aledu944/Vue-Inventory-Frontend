import type { PaginationLinks } from "@/interfaces/pagination-links.interface";
import type { PaginationMeta } from "@/interfaces/pagination-meta.interface";
import type { Product } from "./product.interface";

export interface GetProductsResponse {
    products: Product[];
    links:    PaginationLinks;
    meta:     PaginationMeta;
}

