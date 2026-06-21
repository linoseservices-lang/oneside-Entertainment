import React from "react";
import { PageSkeletonTemplate } from "../components/PageSkeletonTemplate";

export default function DashboardPage() {
  return (
    <PageSkeletonTemplate
      pageName="Executive Dashboard"
      territory="ANALYTICS TERRITORY"
      requiredRole="staff"
      constitutionalDependency="VOLUME 11 // CARSS ANALYTICS & DECISION INTELLIGENCE"
      futureDataDependency="resource_dashboard, occupancy_summary, orders, shifts, bookings, payments"
      description="The master executive intelligence layer. Displays dynamic operational capacity, real-time desk/room utilization percentages, hourly Naira totals, and active staff performance scores."
    />
  );
}
