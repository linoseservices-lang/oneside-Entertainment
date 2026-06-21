import React from "react";
import { PageSkeletonTemplate } from "../components/PageSkeletonTemplate";

export default function CustomersPage() {
  return (
    <PageSkeletonTemplate
      pageName="Customer Registry"
      territory="HOSPITALITY TERRITORY"
      requiredRole="staff"
      constitutionalDependency="VOLUME 11 // CARSS ANALYTICS & DECISION INTELLIGENCE"
      futureDataDependency="customers, loyalty_accounts, loyalty_events"
      description="Manages guest relationship tracking, digital loyalty point conversions, and historical visit frequencies."
    />
  );
}
