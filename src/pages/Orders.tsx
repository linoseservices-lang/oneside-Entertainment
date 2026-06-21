import React from "react";
import { PageSkeletonTemplate } from "../components/PageSkeletonTemplate";

export default function OrdersPage() {
  return (
    <PageSkeletonTemplate
      pageName="Orders & Commerce"
      territory="ORDER TERRITORY"
      requiredRole="staff"
      constitutionalDependency="VOLUME 6 // ORDERS & COMMERCE CONSTITUTION"
      futureDataDependency="orders, order_items, transition_order_state_rpc, update_inventory_on_order_rpc"
      description="The primary engine of CARSS. Manages active orders, fast transactional checkout pipelines, and matches items back to actual table context."
    />
  );
}
