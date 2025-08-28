import React, { useState, useRef } from "react";
import { Btn } from "./SharedUI";

export default function Photos() {
  const [photos, setPhotos] = useState([]);
  const inputRef = useRef(null);
  const dropRef = useRef(null);

  const handleFiles = (files) => {
    const newPhotos = Array.from(files).map((file) => ({
      id: crypto.randomUUID(),
      url: URL.createObjectURL(file),
      name: file.name,
    }));
    setPhotos((prev) => [...prev, ...newPhotos]);
  };

  const onBrowse = (e) => {
    handleFiles(e.target.files);
  };

  const onDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dropRef.current.classList.remove("border-pine");
    handleFiles(e.dataTransfer.files);
  };

  const onDragOver = (e) => {
    e.preventDefault();
    dropRef.current.classList.add("border-pine");
  };

  const onDragLeave = () => {
    dropRef.current.classList.remove("border-pine");
  };

  return (
    <div className="rounded-3xl p-4 bg-white border border-fern flex flex-col h-full">
      <div className="flex justify-between items-center mb-3">
        <div className="text-sm font-semibold text-pine">Photos</div>
        <Btn variant="solid" onClick={() => inputRef.current.click()}>Upload</Btn>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={onBrowse}
        />
      </div>

      {/* Drag & Drop Zone */}
      <div
        ref={dropRef}
        className="flex-1 border-2 border-dashed border-fern/50 rounded-xl flex items-center justify-center text-sm text-evergreen cursor-pointer"
        onDrop={onDrop}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
      >
        Drag & drop photos here or use Upload
      </div>

      {/* Photo Grid */}
      {photos.length > 0 && (
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-2 overflow-y-auto max-h-64">
          {photos.map((p) => (
            <div key={p.id} className="relative">
              <img src={p.url} alt={p.name} className="w-full h-32 object-cover rounded-xl" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
