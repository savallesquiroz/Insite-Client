import React, { useState } from "react";
import ThemeToggle from "../components/ThemeToggle";
import { useAuth } from "../contexts/AuthContext";
import { updateUserTheme } from "../utils/api";
import { setUser as storeUser } from "../utils/auth";
import Header from "../components/Header";

const ProfilePage = () => {
  const { user, setUser } = useAuth();
  const [pendingChanges, setPendingChanges] = useState({});
  const [saving, setSaving] = useState(false);

  const handleThemeChange = (theme) => {
    setPendingChanges((prev) => ({ ...prev, theme }));
  };

  const handleSave = async () => {
    try {
      setSaving(true);

      if (pendingChanges.theme && user?._id) {
        const updatedUser = await updateUserTheme(user._id, pendingChanges.theme);
        setUser(updatedUser);
        storeUser(updatedUser);
      }

      setPendingChanges({});
    } catch (err) {
      console.error("Failed to save profile changes:", err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
        <Header />
        <div className="min-h-screen bg-background">
        <div className="max-w-4xl mx-auto px-4 py-8">
            <h1 className="text-2xl text-foreground font-semibold mb-4">Profile Settings</h1>
            <div className="bg-platform p-6 rounded-md shadow space-y-6">
            <div>
                <label className="block text-sm font-medium text-foreground">Email</label>
                <p className="mt-1 text-foreground">{user?.email}</p>
            </div>

            <ThemeToggle onThemeChange={handleThemeChange} />

            {Object.keys(pendingChanges).length > 0 && (
                <button
                onClick={handleSave}
                className="mt-4 bg-button text-button_text px-4 py-2 rounded hover:bg-button_hover transition"
                disabled={saving}
                >
                {saving ? "Saving..." : "Save Changes"}
                </button>
            )}
            </div>
        </div>
        </div>
    </>
  );
};

export default ProfilePage;
