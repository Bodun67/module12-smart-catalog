export type ProductCategory = "Ноутбуки" | "Смартфони" | "Планшети" | "Аудіо" | "Аксесуари";

export interface Product {
  id: number;
  name: string;
  category: ProductCategory;
  price: number;
  previousPrice?: number;
  description: string;
  inStock: boolean;
  symbol: string;
}
