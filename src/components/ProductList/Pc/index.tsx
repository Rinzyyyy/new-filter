import type { ProductItemType } from "../../../hooks/useGetProducts";

type ProductListPcProps = {
  products: ProductItemType[];
};

const ProductListPc = ({ products }: ProductListPcProps) => {
  return (
    <table className="w-full hidden sm:flex flex-col m-auto border-2 rounded-2xl overflow-hidden">
      <thead>
        <tr className=" m-auto grid grid-cols-4 text-center bg-gray-700">
          <th className="border-r p-5">商品名稱</th>
          <th className="border-r p-5">類別</th>
          <th className="border-r p-5">價格</th>
          <th className="p-5">庫存</th>
        </tr>
      </thead>
      <tbody>
        {products.map((product) => (
          <tr
            key={`product-${product.name}-pc`}
            className="m-auto border-t grid grid-cols-4 text-center"
          >
            <td className="border-r p-3">{product.name}</td>
            <td className="border-r p-3">{product.category}</td>
            <td className="border-r p-3">{product.price}</td>
            <td className="p-3">{product.inStock ? "有" : "無"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ProductListPc;
