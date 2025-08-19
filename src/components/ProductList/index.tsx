import useDetectMediaDevice from "../../hooks/useDetectMedia";
import ProductListPc from "./Pc";
import ProductListMobile from "./Mobile";
import type { ProductItemType } from "../../hooks/useGetProducts";

type ProductListProps = {
  data: ProductItemType[];
};

const ProductList = ({ data }: ProductListProps) => {
  const { isMobile } = useDetectMediaDevice();

  return (
    <section className="w-full mt-5 min-h-[60vh]">
      {isMobile ? (
        <ProductListMobile products={data} />
      ) : (
        <ProductListPc products={data} />
      )}
    </section>
  );
};

export default ProductList;
