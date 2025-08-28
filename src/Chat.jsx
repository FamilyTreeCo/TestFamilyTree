import React, { useState } from "react";
import { Btn } from "./SharedUI";

export default function Chat({ branch }) {
  const [messages, setMessages] = useState([{id:1, from:"Alex", text:"Welcome to our branch!"}]);
  const [text, setText] = useState("");

  const send = (e)=>{
    e.preventDefault();
    if(!text.trim()) return;
    setMessages([...messages, {id:crypto.randomUUID(), from:"You", text}]);
    setText("");
  };

  return (
    <div className="rounded-3xl p-4 flex flex-col h-full bg-white border border-fern">
      <div className="font-semibold mb-2 text-pine">Branch Chat</div>
      <div className="flex-1 overflow-auto space-y-2">
        {messages.map(m => (
          <div key={m.id} className={`max-w-[80%] p-3 rounded-2xl ${m.from==='You'?'self-end bg-fern text-black':'bg-gray-100 text-pine'}`}>
            <div className="text-xs opacity-70">{m.from}</div>
            <div>{m.text}</div>
          </div>
        ))}
      </div>
      <form onSubmit={send} className="mt-3 flex gap-2">
        <input value={text} onChange={(e)=>setText(e.target.value)} placeholder={`Message ${branch.name}`} className="flex-1 p-3 rounded-xl border"/>
        <Btn type="submit">Send</Btn>
      </form>
    </div>
  );
}
