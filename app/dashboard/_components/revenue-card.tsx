
"use client";

import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardAction,
    CardContent,
    CardFooter,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

import { Button } from "@/components/ui/button";
import { DollarSign, RefreshCw } from "lucide-react";
import { useEffect, useState } from "react";


export function RevenueCard() {

    const [revenue, setRevenue] = useState<number>(0);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
    async function fetchRevenue() {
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
            if (error instanceof Error) {
                setError(error.message);
            }
            else {
                setError("An unknown error occurred");
            }
        } finally {
            setIsLoading(false);
        }
    }

    fetchRevenue();
}, []);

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
        <p className="text-2xl font-bold text-red-500">
            {error}
        </p>
    ) : (
        <p className="text-2xl font-bold">
            ${revenue.toLocaleString()}
        </p>
    )}
</CardContent>

            <CardFooter>
                <Button variant="outline" size="sm">
                    <RefreshCw />
                    Refresh
                </Button>
            </CardFooter>
        </Card>
    );
}