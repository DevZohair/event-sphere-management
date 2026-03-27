import React from "react";
import AttendeeNavbar from "../../components/AttendeeNavbar";

function Attendee() {
  return (
    <div>
      <AttendeeNavbar />

      <main className="p-4">
        <h2 className="text-2xl font-semibold">Attendee Dashboard</h2>
        <p className="mt-2">Manage your dashboard from here.</p>
      </main>
    </div>
  );
}

export default Attendee;