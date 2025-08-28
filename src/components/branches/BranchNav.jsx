import React, { useState } from "react";
import BranchHome from "./BranchHome";
import BranchPosts from "./BranchPosts";
import BranchPhotos from "./BranchPhotos";
import BranchCalendar from "./BranchCalendar";

export default function BranchNav({ branch, onBack }) {
  const [tab, setTab] = useState("home");

  return (
    <div className="rounded-3xl p-6 bg-white dark:bg-gray-800 border border-fern dark:border-fern/40">
      {/* Top navigation inside branch */}
      <div className="flex items-center justify-between border-b border-fern/40 dark:border-gray-700 pb-2 mb-4">
        <div className="flex gap-4">
          {["home", "posts", "photos", "calendar"].map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`capitalize cursor-pointer ${
                tab === t ? "underline text-fern" : "text-pine dark:text-beige"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <button
          onClick={onBack}
          className="text-sm text-evergreen dark:text-gray-400 cursor-pointer"
        >
          ← Back to Branches
        </button>
      </div>

      {tab === "home" && <BranchHome branch={branch} />}
      {tab === "posts" && <BranchPosts />}
      {tab === "photos" && <BranchPhotos />}
      {tab === "calendar" && <BranchCalendar />}
    </div>
  );
}
