export interface Product {
    id: string;
    name: string;
    slug: string;
    image: string;
    stock: number;
    price: string;
    status: boolean;
    category: {
        id: number;
        name: string;
        slug: string;
    };
    createdAt: Date;
    updatedAt: Date;
}
