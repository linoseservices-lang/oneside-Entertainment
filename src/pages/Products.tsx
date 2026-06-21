import React from "react";
import { PageSkeletonTemplate } from "../components/PageSkeletonTemplate";

export default function ProductsPage() {
  return (
    <PageSkeletonTemplate
      pageName="Products Catalog"
      territory="INVENTORY TERRITORY"
      requiredRole="staff"
      constitutionalDependency="VOLUME 7 // INVENTORY & SUPPLY CHAIN CONSTITUTION"
      futureDataDependency="products, global_items, unified_product_catalog"
      description="Manages sellable products, mapping global stock categories down to custom branch menu offerings seamlessly."
    />
  );
}
