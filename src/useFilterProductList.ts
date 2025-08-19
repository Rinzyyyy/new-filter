import { useState } from "react";
import useGetProducts, { type FilterInfo } from "./hooks/useGetProducts";

export default function useFilterProductList() {
  const [page, setPage] = useState(1);
  const [filterData, setFilterData] = useState<FilterInfo>();
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const { data: products, count } = useGetProducts({
    page,
    sortOrder,
    filterData,
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const keyword = formData.get("keyword") as string;
    const categories = formData.getAll("categories") as unknown as string[];
    const isInStock = formData.has("isInStock");
    const priceMin = Number(formData.get("priceMin"));
    const priceMax = Number(formData.get("priceMax"));
    const price =
      priceMin && priceMax ? { min: priceMin, max: priceMax } : undefined;
    const sortOrder = formData.get("sortOrder") as "asc" | "desc";

    setSortOrder(sortOrder);

    setFilterData({
      keyword,
      categories,
      isInStock,
      price
    });
  };

  return { handleSubmit, products, page, setPage, count };
}
