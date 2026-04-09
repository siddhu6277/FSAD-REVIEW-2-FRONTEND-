import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './UserProfile.css';

function UserProfile({ user, onUpdate }) {
  const [profile, setProfile] = useState(user);
  const [isEditing, setIsEditing] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    try {
      await axios.put(`http://localhost:3001/api/profile/${user.id}`, profile);
      onUpdate(profile);
      setIsEditing(false);
    } catch (err) {
      alert('Error updating profile');
    }
  };

  return (
    <div className="profile-page">
      <div className="profile-header">
        <div className="profile-avatar">
          {profile.name.charAt(0).toUpperCase()}
        </div>
        <div className="profile-info">
          <h2>{profile.name}</h2>
          <p className="profile-email">{profile.email}</p>
          <p className="profile-role">{profile.role === 'admin' ? '👤 Administrator' : '👨‍🎓 Student'}</p>
        </div>
      </div>

      <div className="profile-form">
        <div className="form-group">
          <label>Full Name</label>
          <input
            type="text"
            name="name"
            value={profile.name}
            onChange={handleChange}
            disabled={!isEditing}
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={profile.email}
            onChange={handleChange}
            disabled={!isEditing}
          />
        </div>

        <div className="form-group">
          <label>Username</label>
          <input
            type="text"
            name="username"
            value={profile.username}
            disabled
          />
        </div>

        {isEditing && (
          <div className="form-actions">
            <button onClick={handleSave} className="save-btn">Save Changes</button>
            <button onClick={() => setIsEditing(false)} className="cancel-btn">Cancel</button>
          </div>
        )}

        {!isEditing && (
          <button onClick={() => setIsEditing(true)} className="edit-btn">Edit Profile</button>
        )}
      </div>
    </div>
  );
}

export default UserProfile;
