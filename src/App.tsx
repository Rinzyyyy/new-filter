import FilterBar from "./components/FilterBar.tsx";
import Pagination from "./components/Pagination.tsx";
import ProductList from "./components/ProductList/index.tsx";
import useFilterProductList from "./useFilterProductList.ts";

function App() {
  const { handleSubmit, products, page, setPage, count } = useFilterProductList();

  return (
    <main className="p-4 w-full max-w-7xl min-h-screen mx-auto ">
      <FilterBar onSubmit={handleSubmit} />
      <ProductList data={products} />
      <Pagination page={page} setPage={setPage} count={count} />
    </main>
  );
}

export default App;
