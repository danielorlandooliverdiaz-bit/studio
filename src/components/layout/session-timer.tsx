"use client";

import { useState, useEffect } from "react";
import { useApp } from "./app-gate";
import { Button } from "../ui/button";
import { Timer, PlusCircle } from "lucide-react";

export function SessionTimer() {
    const { sessionEndTime, extendSession } = useApp();
    const [timeLeft, setTimeLeft] = useState(0);

    useEffect(() => {
        if (sessionEndTime === 0) {
            setTimeLeft(0);
            return;
        }

        const updateTimer = () => {
            const remaining = Math.max(0, sessionEndTime - Date.now());
            setTimeLeft(remaining);
        };

        updateTimer();
        const intervalId = setInterval(updateTimer, 1000);

        return () => clearInterval(intervalId);
    }, [sessionEndTime]);

    const formatTime = (ms: number) => {
        const totalSeconds = Math.floor(ms / 1000);
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    };

    return (
        <div className="flex items-center gap-2 font-mono text-sm text-muted-foreground">
            <Timer className="h-4 w-4" />
            <span>{formatTime(timeLeft)}</span>
            <Button variant="ghost" size="icon" className="h-7 w-7" onClick={extendSession}>
                <PlusCircle className="h-4 w-4" />
                <span className="sr-only">Extend Session</span>
            </Button>
        </div>
    );
}
