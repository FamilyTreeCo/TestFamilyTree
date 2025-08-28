import React from "react";

export default function BranchHome({ branch }) {
  return (
    <div className="rounded-3xl p-6 bg-white border border-fern">
      <h3 className="text-lg font-semibold text-pine mb-2">Welcome to {branch.name}</h3>
      <p className="text-sm text-evergreen">
        This is your branch’s home page. From here, you can explore posts, share photos, and plan
        events on the calendar.
      </p>
      <div className="mt-4 text-sm text-bark">
        <ul className="list-disc pl-5">
          <li>View and create posts in the <b>Posts</b> tab</li>
          <li>Upload and browse pictures in the <b>Photos</b> tab</li>
          <li>See upcoming events in the <b>Calendar</b> tab</li>
        </ul>
      </div>
    </div>
  );
}
