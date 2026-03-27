// src/components/OrganizerNavbar.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { logout } from "../utils/logout";

export default function OrganizerNavbar() {
  const navigate = useNavigate();

  return (
    <header className="bg-base-200 shadow-md">
      <div className="w-full max-w-full flex justify-between items-center py-4 px-4 md:px-6">
        {/* Left: Brand */}
        <div className="text-lg font-bold">
          EventSphere - Organizer
        </div>

        {/* Right: Links & Dropdowns */}
        <div className="flex items-center gap-4">
          <button
            className="btn btn-ghost"
            onClick={() => navigate("/organizer")}
          >
            Dashboard
          </button>

          {/* Expo Management Dropdown */}
          <div className="dropdown dropdown-hover">
            <label tabIndex={0} className="btn btn-ghost">
              Expo Management
            </label>
            <ul
              tabIndex={0}
              className="dropdown-content menu p-2 shadow bg-base-100 rounded-box w-40"
            >
              <li>
                <button onClick={() => navigate("/organizer/expos")}>
                  Expos
                </button>
              </li>
              <li>
                <button onClick={() => navigate("/organizer/booths")}>
                  Booths
                </button>
              </li>
            </ul>
          </div>

          {/* Other links */}
          <button
            className="btn btn-ghost"
            onClick={() => navigate("/organizer/exhibitors")}
          >
            Exhibitor Management
          </button>
          <button
            className="btn btn-ghost"
            onClick={() => navigate("/organizer/schedule")}
          >
            Schedule Management
          </button>
          <button
            className="btn btn-ghost"
            onClick={() => navigate("/organizer/analytics")}
          >
            Analytics & Reporting
          </button>

          {/* Three-dot profile/logout menu */}
          <div className="dropdown dropdown-end">
            <label tabIndex={0} className="btn btn-ghost btn-circle">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 6v.01M12 12v.01M12 18v.01"
                />
              </svg>
            </label>
            <ul
              tabIndex={0}
              className="dropdown-content menu p-2 shadow bg-base-100 rounded-box w-40"
            >
              <li>
                <button onClick={() => navigate("/organizer/profile")}>
                  Profile
                </button>
              </li>
              <li>
                <button onClick={logout}>Logout</button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
}