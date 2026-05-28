import { useState, useEffect, useRef } from "react";
import { getUserProfile, updateUserProfile } from "../api";
import "./UserProfile.css";

export default function UserProfile({ user, navigate, t, onProfileUpdate }) {
  const [profile, setProfile] = useState(user?.profile || null);
  const [loading, setLoading] = useState(!user?.profile);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [userLocation, setUserLocation] = useState(user?.profile?.user_location || "");
  const [phoneNumber, setPhoneNumber] = useState(user?.profile?.phone_number || "");
  const [profilePicture, setProfilePicture] = useState(null);
  const [previewPic, setPreviewPic] = useState(user?.profile?.profile_picture || null);

  const fileRef = useRef(null);

  // Fetch fresh profile data; silently fall back to user.profile if not found
  useEffect(() => {
    if (!user) return;
    const userId = user.user_id || user._id;
    setLoading(true);
    getUserProfile(userId)
      .then((res) => {
        const p = res.data;
        setProfile(p);
        setUserLocation(p.user_location || "");
        setPhoneNumber(p.phone_number || "");
        setPreviewPic(p.profile_picture || null);
      })
      .catch(() => {
        // Profile not found or server error — use user.profile from login if available
        if (user.profile) {
          setProfile(user.profile);
          setUserLocation(user.profile.user_location || "");
          setPhoneNumber(user.profile.phone_number || "");
          setPreviewPic(user.profile.profile_picture || null);
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const handlePicChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreviewPic(reader.result);
      setProfilePicture(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!profile?.ProfileID) return;
    setSaving(true);
    setError("");
    setSuccess("");
    try {
      const updates = { user_location: userLocation, phone_number: phoneNumber };
      if (profilePicture) updates.profile_picture = profilePicture;

      const res = await updateUserProfile(profile.ProfileID, updates);
      const updated = res.data;
      setProfile(updated);
      setProfilePicture(null);
      setPreviewPic(updated.profile_picture || null);
      setSuccess(t?.profileUpdateSuccess || "Profile updated successfully!");
      if (onProfileUpdate) onProfileUpdate(updated);
    } catch (err) {
      setError(err.message || t?.profileUpdateError || "Failed to save profile.");
    } finally {
      setSaving(false);
    }
  };

  const displayName = profile
    ? `${profile.first_name || ""} ${profile.last_name || ""}`.trim()
    : user?.email?.split("@")[0] || "User";

  if (loading) {
    return (
      <div className="up-container">
        <div className="up-loading">{t?.loadingProfile || "Loading profile…"}</div>
      </div>
    );
  }

  return (
    <div className="up-container">
      <div className="up-card">
        <button className="up-back" onClick={() => navigate("home")}>{t?.back || "← Back"}</button>

        <h2 className="up-title">{t?.myProfile || "My Profile"}</h2>

        {/* Avatar */}
        <div className="up-avatar-wrap">
          <div className="up-avatar" onClick={() => fileRef.current?.click()}>
            {previewPic
              ? <img src={previewPic} alt={displayName} />
              : <div className="up-avatar-initials">{displayName[0]?.toUpperCase() || "?"}</div>
            }
            <div className="up-avatar-overlay"><span>{t?.changePhoto || "Change Photo"}</span></div>
          </div>
          <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={handlePicChange} />
          <div className="up-display-name">{displayName}</div>
        </div>

        <form className="up-form" onSubmit={handleSave}>

          {/* Email — read only */}
          <div className="up-field">
            <label>{t?.emailAddr || "Email"}</label>
            <div className="up-value-row">
              <span className="up-value-text">{user?.email || "—"}</span>
              <span className="up-lock-badge"></span>
            </div>
          </div>

          {/* Nationality — view only */}
          <div className="up-field">
            <label>{t?.nationality || "Nationality"}</label>
            <div className="up-value-row">
              <span className="up-value-text">{profile?.nationality || "—"}</span>
            </div>
          </div>

          {/* Phone — editable */}
          <div className="up-field">
            <label>{t?.phoneNumber || "Phone Number"}</label>
            <input
              type="tel"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder="+20 1xx xxx xxxx"
              className="up-input"
            />
          </div>

          {/* Location — editable */}
          <div className="up-field">
            <label>{t?.location || "Location"}</label>
            <input
              type="text"
              value={userLocation}
              onChange={(e) => setUserLocation(e.target.value)}
              placeholder="City, Country"
              className="up-input"
            />
          </div>

          {error && <div className="up-error">{error}</div>}
          {success && <div className="up-success">{success}</div>}

          <button type="submit" className="up-save-btn" disabled={saving || !profile?.ProfileID}>
            {saving ? (t?.saving || "Saving…") : (t?.saveChanges || "Save Changes")}
          </button>
        </form>
      </div>
    </div>
  );
}
