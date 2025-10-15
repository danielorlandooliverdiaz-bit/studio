
"use client";

import React, { useEffect, useState, useCallback } from "react";
import type { GuestbookEntry as GuestbookEntryType } from "@/lib/definitions";
import { GuestbookForm } from "./_components/guestbook-form";
import { GuestbookList } from "./_components/guestbook-list";
import { collection, onSnapshot, orderBy, query, Timestamp } from "firebase/firestore";
import { useFirestore } from "@/firebase";

export default function GuestbookPage() {
  const [entries, setEntries] = useState<GuestbookEntryType[]>([]);
  const [loading, setLoading] = useState(true);
  const firestore = useFirestore();

  useEffect(() => {
    if (!firestore) return;

    setLoading(true);
    const guestbookCollection = collection(firestore, 'guestbook');
    const q = query(guestbookCollection, orderBy("createdAt", "desc"));
    
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const data: GuestbookEntryType[] = [];
      querySnapshot.forEach((doc) => {
        const entry = doc.data();
        // Firestore Timestamps need to be converted to be serializable
        const createdAt = entry.createdAt instanceof Timestamp 
          ? entry.createdAt.toDate().toISOString() 
          : new Date().toISOString();

        data.push({
          id: doc.id,
          name: entry.name,
          message: entry.message,
          createdAt: createdAt,
        });
      });
      setEntries(data);
      setLoading(false);
    }, (error) => {
      console.error("Error fetching guestbook entries:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [firestore]);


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
        <GuestbookForm />
        <GuestbookList entries={entries} loading={loading} />
      </div>
    </div>
  );
}
