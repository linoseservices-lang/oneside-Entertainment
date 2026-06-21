import React from "react";
import { PageSkeletonTemplate } from "../components/PageSkeletonTemplate";

export default function NotificationsPage() {
  return (
    <PageSkeletonTemplate
      pageName="Dispatch Feed"
      territory="EVENT & AUDIT TERRITORY"
      requiredRole="staff"
      constitutionalDependency="VOLUME 10 // EVENT, AUDIT & BUSINESS TRUTH CONSTITUTION"
      futureDataDependency="carss_events, carss_event_ledger, system_events_shadow"
      description="The chronological event spine of CARSS. Displays high priority alerts, active delivery flags, and system log audits."
    />
  );
}
