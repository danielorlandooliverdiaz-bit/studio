
"use client";

import React, { useEffect, useState, useCallback } from "react";
import type { GuestbookEntry as GuestbookEntryType } from "@/lib/definitions";
import { GuestbookForm } from "./_components/guestbook-form";
import { GuestbookList } from "./_components/guestbook-list";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { firestore } from "@/firebase/client-config";

export default function GuestbookPage() {
  const [entries, setEntries] = useState<GuestbookEntryType[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchEntries = useCallback(() => {
    setLoading(true);
    const guestbookCollection = collection(firestore, 'guestbook');
    const q = query(guestbookCollection, orderBy("createdAt", "desc"));
    
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const data: GuestbookEntryType[] = [];
      querySnapshot.forEach((doc) => {
        const entry = doc.data();
        data.push({
          id: doc.id,
          name: entry.name,
          message: entry.message,
          // Convert Firestore Timestamp to ISO string if needed
          createdAt: entry.createdAt?.toDate ? entry.createdAt.toDate().toISOString() : new Date().toISOString(),
        });
      });
      setEntries(data);
      setLoading(false);
    }, (error) => {
      console.error("Error fetching guestbook entries:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const unsubscribe = fetchEntries();
    return () => unsubscribe();
  }, [fetchEntries]);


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
        <GuestbookForm onEntryAdded={() => {}} />
        <GuestbookList entries={entries} loading={loading} />
      </div>
    </div>
  );
}
