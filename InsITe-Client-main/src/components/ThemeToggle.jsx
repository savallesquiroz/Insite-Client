import React, { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";

const ThemeToggle = ({ onThemeChange }) => {
  const { user, applyTheme } = useAuth();
  const [theme, setTheme] = useState(user?.theme || "system");

  useEffect(() => {
    if (user?.theme) setTheme(user.theme);
  }, [user]);

  const handleChange = (e) => {
    const selectedTheme = e.target.value;
    setTheme(selectedTheme);
    applyTheme(selectedTheme); // Preview change immediately
    onThemeChange(selectedTheme); // Send change back up for saving
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-foreground">Color Theme</label>
      <select
        value={theme}
        onChange={handleChange}
        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 bg-white text-sm"
      >
        <option value="system">System Default</option>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>
    </div>
  );
};

export default ThemeToggle;