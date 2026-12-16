"use client";

import { memo } from "react";
import Link from "next/link";
import "./UpcomingLitters.css";

function UpcomingLitters() {
  return (
    <div className="upcoming--litters--overall--container">
      <div className="upcoming--litters--background">
        <div className="upcoming--litters--poster--container">
          <img
            className="upcoming--litters--poster"
            src="/images/upcomingLitters/poster-new-litter.jpg"
            alt="Upcoming Litter Poster"
          />
        </div>
        <p className="upcoming--litters--note">
          Litter is reserved. We are expecting a new litter in the Spring.
        </p>
        <div>
          <Link href="/contact" className="upcoming--litters--contact">
            Contact us to reserve your puppy now!
          </Link>
        </div>
      </div>
    </div>
  );
}

export default memo(UpcomingLitters);
