import items from "./items.json";

export const categories = Array.from(new Set(items.map((item) => item.category)));
