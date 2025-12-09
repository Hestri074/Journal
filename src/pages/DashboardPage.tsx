import { DashboardLayout } from "@/layout/DashboardLayout";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import LineChartRechart from "@/components/charts/LineCharts";
import BarChartRechart from "@/components/charts/BarCharts";
import { RecentActivity } from "@/components/dashboard/RecentActivity";

export default function DashboardPage() {
  return (
    <DashboardLayout>
      {/* Header */}
      <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Overview
          </h1>
          <p className="text-sm text-muted-foreground">
            Welcome back! Here is your dashboard summary.
          </p>
        </div>

        <div className="flex gap-2">
          <Badge variant="outline">This week</Badge>
          <Badge variant="outline">All time</Badge>
        </div>
      </div>

      {/* Summary cards */}
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Users
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">1,284</div>
            <p className="mt-1 text-xs text-muted-foreground">
              +120 new users this week
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Revenue
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">$12,430</div>
            <p className="mt-1 text-xs text-muted-foreground">
              +8.2% compared to last week
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Growth
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">+12%</div>
            <p className="mt-1 text-xs text-muted-foreground">
              Stable growth trend this month
            </p>
          </CardContent>
        </Card>
      </div>

         {/* Chart + Recent activity */}
      <div className="mt-6 grid gap-4 lg:grid-cols-[2fr,1.2fr]">
        {/* Line Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Revenue Trend (Line)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <LineChartRechart />
          </CardContent>
        </Card>

        {/* Kanan: Bar chart + Recent Activity (ditumpuk) */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Monthly Stats (Bar)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <BarChartRechart />
            </CardContent>
          </Card>

          <RecentActivity />
        </div>
      </div>


    </DashboardLayout>
  );
}
