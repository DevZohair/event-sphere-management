import React from "react";
import OrganizerNavbar from "../../components/OrganizerNavbar";

function Organizer() {
  return (
    <div>
      <OrganizerNavbar />

      <main className="p-4">
        <h2 className="text-2xl font-semibold">Organizer Portal</h2>
        <p className="mt-2">Manage your events and attendees from here.</p>
      </main>
    </div>
  );
}

export default Organizer;