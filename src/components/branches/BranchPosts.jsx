import React, { useState } from "react";
import { Btn, Field } from "../../SharedUI";

export default function BranchPosts() {
  const [posts, setPosts] = useState([]);
  const [content, setContent] = useState("");
  const [files, setFiles] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!content && files.length === 0) return;
    setPosts((prev) => [
      { id: Date.now(), text: content, files, date: new Date() },
      ...prev,
    ]);
    setContent("");
    setFiles([]);
  };

  return (
    <div>
      <h2 className="text-lg font-semibold text-pine dark:text-beige mb-4">
        Posts
      </h2>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-fern dark:border-fern/40 bg-white dark:bg-gray-700 p-4 mb-6"
      >
        <Field label="Share something with your family">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows="3"
            className="w-full p-2 rounded border"
          />
        </Field>
        <input
          type="file"
          multiple
          onChange={(e) => setFiles(Array.from(e.target.files))}
          className="mt-2 cursor-pointer"
        />
        <Btn type="submit" className="mt-3">
          Post
        </Btn>
      </form>

      <div className="space-y-4">
        {posts.map((p) => (
          <div
            key={p.id}
            className="rounded-2xl p-4 border border-fern dark:border-fern/40 bg-white dark:bg-gray-700"
          >
            <div className="text-sm text-evergreen dark:text-gray-400 mb-2">
              {p.date.toLocaleString()}
            </div>
            <div className="text-pine dark:text-beige mb-2">{p.text}</div>
            {p.files && p.files.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {p.files.map((f, i) => (
                  <div
                    key={i}
                    className="text-xs px-2 py-1 rounded bg-fern/10 dark:bg-gray-600 text-pine dark:text-beige"
                  >
                    {f.name}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
