"use client";

import { useState, useEffect, useCallback } from "react";
import { DollarSign, RefreshCw } from "lucide-react";

import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardAction,
    CardContent,
    CardFooter,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export function RevenueCard() {
    const [revenue, setRevenue] = useState<number>(0);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchRevenue = useCallback(async () => {
        setIsLoading(true);
        setError(null);

        try {
            const response = await fetch(
                "https://dummyjson.com/carts?limit=0"
        
            );

            if (!response.ok) {
                throw new Error("Failed to fetch carts");
            }

            const data = await response.json();

            const totalRevenue = data.carts.reduce(
                (sum: number, cart: { total: number }) =>
                    sum + cart.total,
                0
            );

            setRevenue(totalRevenue);
        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "Something went wrong"
            );
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchRevenue();
    }, [fetchRevenue]);

    return (
        <Card>
            <CardHeader>
                <CardTitle>Total Revenue</CardTitle>

                <CardDescription>
                    Sum of cart totals
                </CardDescription>

                <CardAction>
                    <DollarSign className="size-5" />
                </CardAction>
            </CardHeader>

            <CardContent>
                {isLoading ? (
                    <Skeleton className="h-8 w-32" />
                ) : error ? (
                    <p className="text-sm text-destructive">
                        {error}
                    </p>
                ) : (
                    <p className="text-2xl font-bold">
                        ${revenue.toLocaleString()}
                    </p>
                )}
            </CardContent>

            <CardFooter>
                <Button
                    variant="outline"
                    size="sm"
                    onClick={fetchRevenue}
                    disabled={isLoading}
                >
                    <RefreshCw
                        className={isLoading ? "animate-spin" : ""}
                    />

                    {error ? "Try again" : "Refresh"}
                </Button>
            </CardFooter>
        </Card>
    );
}