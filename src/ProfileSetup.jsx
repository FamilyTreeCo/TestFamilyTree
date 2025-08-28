import React, { useState } from "react";
import { useAuth } from "./AuthContext";
import { Btn, Field } from "./SharedUI";

export default function ProfileSetup({ onComplete }) {
  const { user, updateProfile, logout } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [avatar, setAvatar] = useState(user?.avatar || null);

  const handleSubmit = (e) => {
    e.preventDefault();
    updateProfile({ name, avatar });
    onComplete();
  };

  const handleAvatar = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAvatar(URL.createObjectURL(file));
    }
  };

  return (
    <div className="rounded-3xl p-6 bg-white dark:bg-gray-800 border border-fern dark:border-fern/40 max-w-lg mx-auto">
      <h2 className="text-lg font-semibold text-pine dark:text-beige mb-4">
        Profile Setup
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Field label="Name">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full p-2 rounded border"
          />
        </Field>
        <Field label="Avatar">
          <input
            type="file"
            accept="image/*"
            onChange={handleAvatar}
            className="cursor-pointer"
          />
          {avatar && (
            <img
              src={avatar}
              alt="avatar preview"
              className="w-16 h-16 rounded-full mt-2 object-cover"
            />
          )}
        </Field>
        <div className="flex gap-3">
          <Btn type="submit">Save</Btn>
          <Btn
            variant="secondary"
            type="button"
            onClick={logout}
            className="cursor-pointer"
          >
            Cancel / Logout
          </Btn>
        </div>
      </form>
    </div>
  );
}
