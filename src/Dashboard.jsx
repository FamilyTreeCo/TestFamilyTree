import React, { useState } from "react";
import { LogoMark, BrandWord, Btn } from "./components/SharedUI";
import { useAuth } from "./AuthContext";
import BranchSetup from "./components/BranchSetup";
import Settings from "./components/Settings";
import BranchNav from "./components/branches/BranchNav";
import BranchHome from "./components/branches/BranchHome";
import ProfileSetup from "./components/ProfileSetup";

export default function Dashboard({ toggleDarkMode, darkMode }) {
  const { user, logout } = useAuth();
  const [view, setView] = useState(user?.newUser ? "profile" : "branches");
  const [branches, setBranches] = useState([]);
  const [active, setActive] = useState(null);
  const [profileMenu, setProfileMenu] = useState(false);

  const createBranch = (b) => {
    setBranches((prev) => [...prev, b]);
    setActive(b);
    setView("branch");
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="px-4 bg-pine dark:bg-gray-800 relative">
        <div className="max-w-6xl mx-auto py-3 flex items-center justify-between text-white">
          {/* Logo links back to branches */}
          <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => {
              setView("branches");
              setActive(null);
            }}
          >
            <img
              src={
                darkMode
                  ? "/assets/FamilyTreeLogoHorizontalWhite.png"
                  : "/assets/FamilyTreeHorizontalLogoDraft.png"
              }
              alt="Family Tree"
              className="hidden sm:block h-8"
              onError={(e) =>
                (e.currentTarget.style.filter = "invert(1) brightness(200%)")
              }
            />
            <div className="sm:hidden flex items-center gap-2">
              <LogoMark className="w-8 h-8 text-white dark:text-fern" />
              <BrandWord className="text-xl text-white dark:text-pine" />
            </div>
          </div>

          {/* Nav */}
          {!active && (
            <nav className="hidden sm:flex gap-4 text-sm">
              <button
                className={`cursor-pointer ${
                  view === "branches" && "underline"
                }`}
                onClick={() => setView("branches")}
              >
                Branches
              </button>
              <button
                className={`cursor-pointer ${
                  view === "settings" && "underline"
                }`}
                onClick={() => setView("settings")}
              >
                Settings
              </button>
              <button
                className={`cursor-pointer ${
                  view === "billing" && "underline"
                }`}
                onClick={() => setView("billing")}
              >
                Billing
              </button>
            </nav>
          )}

          {/* User profile dropdown */}
          <div className="relative">
            <div
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => setProfileMenu(!profileMenu)}
            >
              {user?.avatar ? (
                <img
                  src={user.avatar}
                  alt="avatar"
                  className="w-8 h-8 rounded-full object-cover border border-white/50"
                />
              ) : (
                <div className="w-8 h-8 flex items-center justify-center rounded-full bg-white/20">
                  {user?.name?.[0]?.toUpperCase() || "U"}
                </div>
              )}
              <span className="hidden sm:block text-sm">{user?.name}</span>
            </div>

            {profileMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 text-pine dark:text-beige rounded-lg shadow-lg text-sm overflow-hidden z-50">
                <button
                  className="block w-full text-left px-4 py-2 hover:bg-beige dark:hover:bg-gray-700 cursor-pointer"
                  onClick={() => setView("profile")}
                >
                  Profile & Preferences
                </button>
                <button
                  className="block w-full text-left px-4 py-2 hover:bg-beige dark:hover:bg-gray-700 cursor-pointer"
                  onClick={toggleDarkMode}
                >
                  {darkMode ? "Light Mode" : "Dark Mode"}
                </button>
                <button
                  className="block w-full text-left px-4 py-2 hover:bg-beige dark:hover:bg-gray-700 cursor-pointer"
                  onClick={logout}
                >
                  Log out
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 px-4 py-6 max-w-6xl mx-auto">
        {view === "branches" && !active && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <div className="font-semibold text-pine dark:text-beige text-lg">
                Your Branches
              </div>
              <Btn onClick={() => setView("create")}>New Branch</Btn>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {branches.length === 0 && (
                <div className="text-sm text-evergreen dark:text-gray-400">
                  No branches yet. Create one!
                </div>
              )}
              {branches.map((b) => (
                <div
                  key={b.id}
                  className="p-4 rounded-2xl border border-fern dark:border-fern/40 bg-white dark:bg-gray-800 cursor-pointer hover:shadow-md"
                  onClick={() => {
                    setActive(b);
                    setView("branch");
                  }}
                >
                  <div className="font-medium text-pine dark:text-beige">
                    {b.name}
                  </div>
                  <div className="text-xs text-evergreen dark:text-gray-400">
                    {b.plan}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {view === "create" && <BranchSetup onCreated={createBranch} />}

        {view === "branch" && active && (
          <BranchNav
            branch={active}
            onBack={() => {
              setActive(null);
              setView("branches");
            }}
          >
            <BranchHome branch={active} />
          </BranchNav>
        )}

        {view === "settings" && (
          <div className="rounded-3xl p-6 bg-white dark:bg-gray-800 border border-fern dark:border-fern/40">
            <Settings />
          </div>
        )}

        {view === "billing" && (
          <div className="rounded-3xl p-6 bg-white dark:bg-gray-800 border border-fern dark:border-fern/40">
            <div className="text-lg font-serif text-pine dark:text-beige mb-3">
              Billing (Demo)
            </div>
            <p className="text-evergreen dark:text-gray-400 text-sm">
              This would integrate with Stripe or another provider.
            </p>
          </div>
        )}

        {view === "profile" && (
          <ProfileSetup onComplete={() => setView("branches")} />
        )}
      </main>
    </div>
  );
}
