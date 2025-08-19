import type { ProductItemType } from "../../../hooks/useGetProducts";

type ProductListMobileProps = {
  products: ProductItemType[];
};

const ProductListMobile = ({ products }: ProductListMobileProps) => {
  return (
    <div className="grid grid-cols-1 gap-4 xs:grid-cols-2">
      {products.map((product) => (
        <div
          key={`product-${product.name}-mobile`}
          className="border-2 rounded-2xl p-4 flex flex-col gap-2 "
        >
          <div className="grid grid-cols-2 gap-2">
            <h2 className="text-lg font-bold">商品名稱</h2>
            <p >{product.name}</p>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <h2 className="text-lg font-bold">類別</h2>
            <p >{product.category}</p>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <h2 className="text-lg font-bold">價格</h2>
            <p >{product.price}</p>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <h2 className="text-lg font-bold">庫存</h2>
            <p>{product.inStock ? "有庫存" : "無庫存"}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductListMobile;
