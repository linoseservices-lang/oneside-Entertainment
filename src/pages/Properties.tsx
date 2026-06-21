import React from "react";
import { PageSkeletonTemplate } from "../components/PageSkeletonTemplate";

export default function PropertiesPage() {
  return (
    <PageSkeletonTemplate
      pageName="Properties Ledger"
      territory="HOTEL & PROPERTY TERRITORY"
      requiredRole="manager"
      constitutionalDependency="VOLUME 14 // HOTEL, PROPERTY & RESOURCE MANAGEMENT CONSTITUTION"
      futureDataDependency="properties, check_in_reservation, resource_live_status, occupancy_percent"
      description="The hospitality asset registry. Tracks check-in status grids, housekeeping requests, nightly rates, and capacity parameters."
    />
  );
}
