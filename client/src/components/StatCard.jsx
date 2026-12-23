import {
    Card,
    CardHeader,
    CardTitle,
    CardContent
} from "@/components/ui/card";

export default function StatCard({title,value, icon: Icon}) {
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>{title}</CardTitle>
                {Icon && <Icon className="h-5 w-5 text-muted-foreground"/>}
            </CardHeader>
            <CardContent>
                <p className="text-2xl font-bold">{value}</p>
            </CardContent>
        </Card>
    );
}