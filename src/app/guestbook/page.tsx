
"use client";

import React, { useEffect, useState } from "react";
import { getGuestbookEntries } from "@/lib/data";
import type { GuestbookEntry } from "@/lib/definitions";
import { GuestbookForm } from "./_components/guestbook-form";
import { GuestbookList } from "./_components/guestbook-list";

export default function GuestbookPage() {
  const [entries, setEntries] = useState<GuestbookEntry[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchEntries = async () => {
    setLoading(true);
    const data = await getGuestbookEntries();
    setEntries(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchEntries();
  }, []);

  const handleEntryAdded = () => {
    // Refetch entries to show the new one
    fetchEntries();
  };

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tighter">
          Guestbook
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Leave a message, share a thought, or just say hello.
        </p>
      </div>

      <div className="max-w-2xl mx-auto grid grid-cols-1 gap-12">
        <GuestbookForm onEntryAdded={handleEntryAdded} />
        <GuestbookList entries={entries} loading={loading} />
      </div>
    </div>
  );
}
