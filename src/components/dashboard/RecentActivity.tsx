import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

const activities = [
  { id: 1, title: "New user registered", time: "2 minutes ago" },
  { id: 2, title: "Monthly report generated", time: "1 hour ago" },
  { id: 3, title: "Server backup completed", time: "3 hours ago" },
  { id: 4, title: "2FA enabled on Admin", time: "Yesterday" },
];

export function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm font-medium text-muted-foreground">
          Recent Activity
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        {activities.map((a) => (
          <div key={a.id} className="flex flex-col border-b pb-3 last:border-none">
            <span className="font-medium">{a.title}</span>
            <span className="text-xs text-muted-foreground">{a.time}</span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
