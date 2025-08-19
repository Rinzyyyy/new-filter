import { useMemo } from "react";
import items from "../data/items.json";

export type ProductItemType = {
  name: string;
  category: string;
  price: number;
  inStock: boolean;
};

export type FilterInfo = {
  keyword?: string;
  categories?: string[];
  isInStock?: boolean;
  price?: {
    min: number;
    max: number;
  };
};

type UseGetProductsProps = {
  page?: number;
  limit?: number;
  sortBy?: "price";
  sortOrder?: "asc" | "desc";
  filterData?: FilterInfo;
};

export default function useGetProducts({
  page = 1,
  limit = 50,
  sortBy = "price",
  sortOrder,
  filterData,
}: UseGetProductsProps): { data: ProductItemType[]; count: number } {
  const start = (page - 1) * limit;
  const end = start + limit;

  const { categories, price, keyword, isInStock } = filterData || {};

  const filteredProducts = useMemo(() => {
    if (!isInStock && !categories?.length && !price && !keyword) return items;
    return items.filter((item) => {
      if (isInStock && !item.inStock) return false;
      if (categories?.length && !categories.includes(item.category))
        return false;
      if (price && (item.price < price.min || item.price > price.max))
        return false;
      if (keyword && !item.name.includes(keyword)) return false;

      return true;
    });
  }, [isInStock, categories, price, keyword]);

  const sortedProducts = useMemo(() => {
    if (!sortBy || !sortOrder) return filteredProducts;

    return filteredProducts.sort((a, b) => {
      if (sortBy === "price") {
        return sortOrder === "asc" ? a.price - b.price : b.price - a.price;
      }
      return 0;
    });
  }, [filteredProducts, sortBy, sortOrder]);

  return {
    data: sortedProducts.slice(start, end),
    count: sortedProducts.length,
  };
}
