import React, { useContext } from "react";
import { AuthContext } from "../auth.context";
import "./profile.scss";

const Profile = () => {
  const { user } = useContext(AuthContext);

  return (
    <main className="profile-page">
      <section className="profile-container">
        <div className="profile-heading">
          <p className="profile-eyebrow">ACCOUNT SETTINGS</p>

          <h1>My Profile</h1>

          <p>View your account information.</p>
        </div>

        <div className="profile-card">
          <div className="profile-avatar">
            {user?.username?.charAt(0)?.toUpperCase() || "U"}
          </div>

          <div className="profile-details">
            <div className="profile-field">
              <span>Full Name</span>
              <h3>{user?.username || "Not available"}</h3>
            </div>

            <div className="profile-field">
              <span>Email Address</span>
              <h3>{user?.email || "Not available"}</h3>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Profile;
