// src/components/AttendeeNavbar.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../utils/logout";

export default function AttendeeNavbar() {
  const navigate = useNavigate();

  return (
    <header className="bg-base-200 shadow-md">
      <div className="w-full max-w-full flex justify-between items-center py-4 px-4 md:px-6">
        {/* Left: Brand */}
        <div className="text-lg font-bold">
          EventSphere - Attendee
        </div>

        {/* Center: Links */}
        <nav className="flex gap-6">
          <Link
            to="/attendee/events"
            className="text-base font-medium hover:text-primary transition-colors"
          >
            Events
          </Link>
          <Link
            to="/attendee/exhibitors"
            className="text-base font-medium hover:text-primary transition-colors"
          >
            Exhibitors
          </Link>
          <Link
            to="/attendee/schedule"
            className="text-base font-medium hover:text-primary transition-colors"
          >
            Schedule
          </Link>
          <Link
            to="/attendee/feedback"
            className="text-base font-medium hover:text-primary transition-colors"
          >
            Feedback
          </Link>
        </nav>

        {/* Right: Dropdown menu */}
        <div className="dropdown dropdown-end">
          <label tabIndex={0} className="btn btn-ghost btn-circle">
            {/* Three-dot icon */}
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
              <button onClick={() => navigate("/attendee/profile")}>
                Profile
              </button>
            </li>
            <li>
              <button onClick={logout}>Logout</button>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}