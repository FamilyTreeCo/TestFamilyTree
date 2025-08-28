import React, { useState } from "react";
import { Btn, Field } from "./SharedUI";


export default function BranchSetup({ onCreate }) {
  const [name, setName] = useState("");


  const handleSubmit = (e) => {
    e.preventDefault();
    onCreate({ id: Date.now(), name, plan: "Free" });
    setName("");
  };


  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-fern dark:border-fern/40 p-4">
      <Field label="Branch Name">
        <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full p-2 rounded border"
        required
        />
      </Field>
      <Btn type="submit" className="mt-2">Create Branch</Btn>
    </form>
  );
}