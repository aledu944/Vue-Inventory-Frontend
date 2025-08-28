import type { PaginationMeta } from "@/interfaces/pagination-meta.interface";
import type { Category } from "./category.interface";
import type { PaginationLinks } from "@/interfaces/pagination-links.interface";

export interface GetCategoriesResponse {
    categories: Category[];
    links:      PaginationLinks;
    meta:       PaginationMeta;
}


