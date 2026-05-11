import { useState } from "react";
import "./Settings.css";

export default function Settings() {
  const [active, setActive] = useState("profile");

  return (
    <div className="settings-page">
      
      <h1>Settings</h1>

      {/* Tabs */}
      <div className="settings-tabs">
        <span
          className={active === "profile" ? "active" : ""}
          onClick={() => setActive("profile")}
        >
          Profile
        </span>

        <span
          className={active === "password" ? "active" : ""}
          onClick={() => setActive("password")}
        >
          Security
        </span>

        <span
          className={active === "notifications" ? "active" : ""}
          onClick={() => setActive("notifications")}
        >
          Notifications
        </span>
      </div>

      {/* Content Card */}
      <div className="settings-card">

        {/* PROFILE */}
        {active === "profile" && (
          <>
            <h2>Profile Settings</h2>

            <div className="form-row">
              <div className="form-group">
                <label>Full Name</label>
                <input placeholder="Enter name" />
              </div>

              <div className="form-group">
                <label>Email</label>
                <input placeholder="Enter email" />
              </div>
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input placeholder="Enter phone number" />
            </div>

            <button className="save-btn">Save Changes</button>
          </>
        )}

        {/* PASSWORD */}
        {active === "password" && (
          <>
            <h2>Change Password</h2>

            <div className="form-group">
              <label>Current Password</label>
              <input type="password" />
            </div>

            <div className="form-group">
              <label>New Password</label>
              <input type="password" />
            </div>

            <div className="form-group">
              <label>Confirm Password</label>
              <input type="password" />
            </div>

            <button className="save-btn">Update Password</button>
          </>
        )}

        {/* NOTIFICATIONS */}
        {active === "notifications" && (
          <>
            <h2>Notification Settings</h2>

            <div className="toggle">
              <span>Email Notifications</span>
              <input type="checkbox" />
            </div>

            <div className="toggle">
              <span>SMS Alerts</span>
              <input type="checkbox" />
            </div>

            <div className="toggle">
              <span>Stock Alerts</span>
              <input type="checkbox" />
            </div>

            <button className="save-btn">Save Preferences</button>
          </>
        )}

      </div>
    </div>
  );
}