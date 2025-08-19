import React from "react";
import { categories } from "../../data/categories";
import useFilter from "./useFilter";

type FilterBarProps = {
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
};

const FilterBar = ({ onSubmit }: FilterBarProps) => {
  const {
    priceRange,
    handlePriceRangeOnFocus,
    handlePriceRangeBlur,
    handlePriceRangeChange,
    handleFormChange,
    formRef,
    isShowAllItems,
    handlePriceKeyDown,
  } = useFilter();

  return (
    <form
      className="flex flex-col gap-5"
      ref={formRef}
      onSubmit={onSubmit}
      onChange={handleFormChange}
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          e.preventDefault();
        }
      }}
    >
      <div className="flex gap-2 ">
        {/* search name */}
        <input
          name="keyword"
          type="text"
          placeholder="商品名稱關鍵字"
          className=" border px-2 py-1 rounded-md w-full"
        />
      </div>

      {/* category */}
      <div className="flex sm:gap-2 sm:items-center sm:flex-row flex-col">
        <label>類別</label>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <label
              key={category}
              className="flex items-center space-x-2 cursor-pointer p-1 rounded"
            >
              <input
                type="checkbox"
                name="categories"
                value={category}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span>{category}</span>
            </label>
          ))}
        </div>
      </div>

      {/* price range */}
      <div className="flex flex-col gap-2 sm:flex-row sm:gap-4">
        <label className="self-start sm:self-center">價格區間</label>
        <div className="flex gap-2 items-center">
          <input
            name="priceMin"
            type="number"
            min="0"
            step="1"
            placeholder="最低價格"
            className="bg-gray-200 p-1 rounded-md w-1/2 placeholder:text-black text-black"
            value={priceRange.min?.toString().replace(/^0+(?=\d)/, "")}
            onChange={(e) => handlePriceRangeChange(e)}
            onBlur={(e) => handlePriceRangeBlur(e)}
            onFocus={handlePriceRangeOnFocus}
            onKeyDown={handlePriceKeyDown}
          />
          <span>-</span>
          <input
            name="priceMax"
            type="number"
            min="0"
            step="1"
            placeholder="最高價格"
            className="bg-gray-200 p-1 rounded-md w-1/2 placeholder:text-black text-black"
            value={priceRange.max?.toString().replace(/^0+(?=\d)/, "")}
            onChange={(e) => handlePriceRangeChange(e)}
            onBlur={(e) => handlePriceRangeBlur(e)}
            onFocus={handlePriceRangeOnFocus}
            onKeyDown={handlePriceKeyDown}
          />
        </div>
      </div>

      {/* sort order */}
      <div className="flex flex-col sm:flex-row gap-2 sm:items-center">
        <label>排序方式</label>
        <select
          name="sortOrder"
          className="ml-1 p-1 border rounded-md w-1/2 sm:w-1/4"
        >
          <option value="">請選擇</option>
          <option value="asc">價格遞增</option>
          <option value="desc">價格遞減</option>
        </select>
      </div>

      {/* in stock */}
      <div className="flex gap-5 self-end items-end mt-5 sm:mt-2">
        <div className="flex gap-2 items-center">
          <input name="isInStock" type="checkbox" />
          <label>僅顯示有庫存的商品</label>
        </div>

        <button
          type="submit"
          className="bg-slate-500 text-white px-8 py-1 border rounded-md cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isShowAllItems ? "顯示所有商品" : "搜尋"}
        </button>
      </div>
    </form>
  );
};

export default FilterBar;
