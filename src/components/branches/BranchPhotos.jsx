import React, { useState } from "react";
import { Btn } from "../../SharedUI";

export default function BranchPhotos() {
  const [photos, setPhotos] = useState([]);

  const handleUpload = (e) => {
    const files = Array.from(e.target.files);
    const newPhotos = files.map((f) => ({
      id: Date.now() + f.name,
      url: URL.createObjectURL(f),
    }));
    setPhotos((prev) => [...newPhotos, ...prev]);
  };

  const handleDelete = (id) => {
    setPhotos((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div>
      <h2 className="text-lg font-semibold text-pine dark:text-beige mb-4">
        Photo Gallery
      </h2>

      <div className="mb-4">
        <input
          type="file"
          multiple
          accept="image/*"
          onChange={handleUpload}
          className="cursor-pointer"
        />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {photos.map((p) => (
          <div key={p.id} className="relative">
            <img
              src={p.url}
              alt=""
              className="rounded-2xl w-full h-32 object-cover"
            />
            <button
              onClick={() => handleDelete(p.id)}
              className="absolute top-2 right-2 bg-red-600 text-white text-xs px-2 py-1 rounded cursor-pointer"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
