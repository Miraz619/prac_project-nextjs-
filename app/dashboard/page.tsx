import { RevenueCard } from "./_components/revenue-card";

export default function DashboardPage() {
    return (
        <div className="p-6">
            <h1 className="mb-6 text-2xl font-bold">
                Dashboard
            </h1>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <RevenueCard />
            </div>
        </div>
    );
}