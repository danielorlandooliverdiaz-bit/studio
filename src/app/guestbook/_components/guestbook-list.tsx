
"use client";

import type { GuestbookEntry } from "@/lib/definitions";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDistanceToNow } from "date-fns";

interface GuestbookListProps {
    entries: GuestbookEntry[];
    loading: boolean;
}

function GuestbookListSkeleton() {
    return (
        <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
                <Card key={i}>
                    <CardContent className="p-4">
                        <div className="flex items-start gap-4">
                            <Skeleton className="h-10 w-10 rounded-full" />
                            <div className="flex-1 space-y-2">
                                <Skeleton className="h-4 w-1/4" />
                                <Skeleton className="h-8 w-3/4" />
                            </div>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    )
}

export function GuestbookList({ entries, loading }: GuestbookListProps) {

    if (loading) {
        return <GuestbookListSkeleton />;
    }

    return (
        <div>
            <h2 className="font-headline text-2xl mb-4 text-center">Recent Entries</h2>
            <div className="space-y-4">
                {entries.length === 0 ? (
                    <p className="text-center text-muted-foreground">No entries yet. Be the first to sign!</p>
                ) : (
                    entries.map((entry) => (
                        <Card key={entry.id} className="bg-background/50">
                            <CardContent className="p-4">
                               <div className="flex items-start gap-4">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 border border-primary/20 text-primary font-bold text-lg">
                                        {entry.name.charAt(0).toUpperCase()}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-baseline">
                                            <p className="font-bold text-primary text-glow">{entry.name}</p>
                                            <p className="text-xs text-muted-foreground">
                                                {formatDistanceToNow(new Date(entry.createdAt), { addSuffix: true })}
                                            </p>
                                        </div>
                                        <p className="mt-1 text-foreground/90">{entry.message}</p>
                                    </div>
                               </div>
                            </CardContent>
                        </Card>
                    ))
                )}
            </div>
        </div>
    );
}
