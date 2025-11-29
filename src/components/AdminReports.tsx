import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { AlertCircle, CheckCircle2, Clock } from "lucide-react";

const AdminReports = () => {
  const reports = [
    { id: 1, type: "Voting Irregularity", location: "North District Station 42", status: "pending", priority: "high", time: "2 hours ago" },
    { id: 2, type: "Technical Issue", location: "South District Station 15", status: "resolved", priority: "medium", time: "4 hours ago" },
    { id: 3, type: "Security Concern", location: "East District Station 8", status: "investigating", priority: "high", time: "1 hour ago" },
    { id: 4, type: "Suspected Fraud", location: "West District Station 23", status: "pending", priority: "critical", time: "30 minutes ago" },
    { id: 5, type: "Technical Issue", location: "Central District Station 5", status: "resolved", priority: "low", time: "5 hours ago" },
    { id: 6, type: "Other", location: "North District Station 18", status: "investigating", priority: "medium", time: "3 hours ago" }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "resolved":
        return <CheckCircle2 className="h-4 w-4 text-accent" />;
      case "investigating":
        return <Clock className="h-4 w-4 text-warning" />;
      default:
        return <AlertCircle className="h-4 w-4 text-destructive" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "resolved":
        return "default";
      case "investigating":
        return "secondary";
      default:
        return "destructive";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical":
        return "destructive";
      case "high":
        return "destructive";
      case "medium":
        return "secondary";
      default:
        return "outline";
    }
  };

  return (
    <Card className="shadow-elevated">
      <CardHeader>
        <CardTitle>Report Management</CardTitle>
        <CardDescription>Review and manage citizen reports and election observations</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Type</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Time</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {reports.map((report) => (
              <TableRow key={report.id}>
                <TableCell className="font-medium">{report.type}</TableCell>
                <TableCell>{report.location}</TableCell>
                <TableCell>
                  <Badge variant={getPriorityColor(report.priority) as any}>
                    {report.priority}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    {getStatusIcon(report.status)}
                    <Badge variant={getStatusColor(report.status) as any}>
                      {report.status}
                    </Badge>
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground">{report.time}</TableCell>
                <TableCell>
                  <Button variant="ghost" size="sm">View</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};

export default AdminReports;
