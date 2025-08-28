import React, { useMemo, useState } from "react";
import { Btn, Field } from "./SharedUI";

function useCalendar() {
  const [events, setEvents] = useState([]);
  const add = (e) => setEvents((prev) => [...prev, { id: crypto.randomUUID(), ...e }]);
  const remove = (id) => setEvents((prev) => prev.filter((x) => x.id !== id));
  return { events, add, remove };
}

export default function Calendar() {
  const { events, add, remove } = useCalendar();
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [note, setNote] = useState("");

  const submit = (e)=>{
    e.preventDefault();
    add({ title, date, note });
    setTitle(""); setDate(""); setNote("");
  };

  const grouped = useMemo(()=>{
    const g = {};
    for (const ev of events) {
      g[ev.date] = g[ev.date] || [];
      g[ev.date].push(ev);
    }
    return g;
  }, [events]);

  return (
    <div className="grid md:grid-cols-3 gap-6 items-start">
      <form onSubmit={submit} className="rounded-3xl p-6 bg-white border border-fern">
        <div className="text-sm mb-3 text-pine">Create event</div>
        <Field label="Title"><input required value={title} onChange={(e)=>setTitle(e.target.value)} className="w-full p-3 rounded-xl border"/></Field>
        <Field label="Date"><input type="date" required value={date} onChange={(e)=>setDate(e.target.value)} className="w-full p-3 rounded-xl border"/></Field>
        <Field label="Notes"><textarea value={note} onChange={(e)=>setNote(e.target.value)} className="w-full p-3 rounded-xl border min-h-[80px]"/></Field>
        <Btn type="submit" className="w-full">Add event</Btn>
      </form>

      <div className="md:col-span-2 grid gap-4">
        {Object.keys(grouped).length === 0 && (
          <div className="rounded-3xl p-6 text-sm bg-white border border-fern text-evergreen">
            No events yet — add your first family birthday, reunion, or game night!
          </div>
        )}
        {Object.entries(grouped).map(([d, list])=> (
          <div key={d} className="rounded-3xl p-4 bg-white border border-fern">
            <div className="font-semibold mb-2 text-bark">{new Date(d+"T00:00").toDateString()}</div>
            <ul className="space-y-2">
              {list.map(ev => (
                <li key={ev.id} className="flex items-start justify-between gap-3 p-3 rounded-2xl bg-gray-50">
                  <div>
                    <div className="font-medium text-pine">{ev.title}</div>
                    {ev.note && <div className="text-xs text-evergreen">{ev.note}</div>}
                  </div>
                  <button onClick={()=>remove(ev.id)} className="text-xs underline text-cedar cursor-pointer">Remove</button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
