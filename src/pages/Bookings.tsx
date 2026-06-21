import React from "react";
import { PageSkeletonTemplate } from "../components/PageSkeletonTemplate";

export default function BookingsPage() {
  return (
    <PageSkeletonTemplate
      pageName="Guest Accommodations Bookings"
      territory="BOOKING TERRITORY"
      requiredRole="staff"
      constitutionalDependency="VOLUME 5 // HOSPITALITY CONSTITUTION & VOLUME 14 // HOTEL, PROPERTY & RESOURCE MANAGEMENT"
      futureDataDependency="bookings, create_reservation, properties"
      description="Manages room stay registries, check-in timelines, checkout summaries, and total Naira reservations value calculations."
    />
  );
}
