import React, { useRef, useState } from "react";

export default function useFilter() {
  const formRef = useRef<HTMLFormElement>(null);
  const [isShowAllItems, setIsShowAllItems] = useState(true);
  const [priceRange, setPriceRange] = useState<{
    min: number | string;
    max: number | string;
  }>({
    min: "",
    max: "",
  });

  function handleFormChange() {
    if (formRef.current) {
      const formData = new FormData(formRef.current);
      const data = Object.fromEntries(formData);
      const isInStock = data.isInStock === "on";
      const isEmpty = Object.values(data).every((value) => value === "");
      setIsShowAllItems(isEmpty && !isInStock);
    }
  }

  function handlePriceRangeOnFocus(e: React.FocusEvent<HTMLInputElement>) {
    const { name } = e.target;
    if (name === "priceMin") {
      setPriceRange((prev) => {
        return { max: prev.max, min: "" };
      });
    }
    if (name === "priceMax") {
      setPriceRange((prev) => {
        return { min: prev.min, max: "" };
      });
    }
  }

  function handlePriceRangeBlur(e: React.FocusEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setPriceRange((prev) => {
      const { min, max } = prev;
      const priceValue = Number(value);

      if (value === "") {
        return { min: "", max: "" };
      }

      if (name === "priceMin") {
        return {
          max: priceValue <= Number(max) ? max : priceValue,
          min: priceValue,
        };
      }
      if (name === "priceMax") {
        return {
          max: priceValue,
          min: priceValue >= Number(min) ? min : 0,
        };
      }

      return prev;
    });
  }

  function handlePriceRangeChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    const numericValue = Number(value);
    const inputValue = value === "" || isNaN(numericValue) ? "" : numericValue;

    if (name === "priceMin") {
      setPriceRange((prev) => {
        return { ...prev, min: inputValue };
      });
    }
    if (name === "priceMax") {
      setPriceRange((prev) => {
        return { ...prev, max: inputValue };
      });
    }
  }

  function handlePriceKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    // Allow special keys
    const allowedKeys = [
      'Backspace', 'Delete', 'Tab', 'Escape', 'Enter',
      'Home', 'End', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'
    ];
    
    // Allow Ctrl/Cmd combinations
    if (e.ctrlKey || e.metaKey) {
      return;
    }
    
    // Allow special keys
    if (allowedKeys.includes(e.key)) {
      return;
    }
    
    // Only allow digits
    if (!/^\d$/.test(e.key)) {
      e.preventDefault();
    }
  }

  return {
    priceRange,
    handlePriceRangeOnFocus,
    handlePriceRangeBlur,
    handlePriceRangeChange,
    handleFormChange,
    formRef,
    isShowAllItems,
    handlePriceKeyDown,
  };
}
