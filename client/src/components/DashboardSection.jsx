import { Card, CardTitle, CardHeader, CardContent } from "@/components/ui/card";

export default function DashboardSection({
  title,
  message,
  icon: Icon,
  children,
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>

      <CardContent>
        {children ? (
          children
        ) : (
          <div className="flex flex-col items-center justify-center gap-2 py-6 text-muted-foreground">
            {Icon && <Icon className="h-8 w-8" />}
            <p>{message}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
