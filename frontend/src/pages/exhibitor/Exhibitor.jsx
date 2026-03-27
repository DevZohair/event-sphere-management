import React from "react";
import ExhibitorNavbar from "../../components/ExhibitorNavbar";

function Exhibitor() {
  return (
    <div>
      <ExhibitorNavbar />

      <main className="p-4">
        <h2 className="text-2xl font-semibold">Exhibitor Portal</h2>
        <p className="mt-2">Manage your booth from here.</p>
      </main>
    </div>
  );
}

export default Exhibitor;