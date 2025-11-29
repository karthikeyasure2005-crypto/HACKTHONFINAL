import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

interface Report {
  id: string;
  type: string;
  location: string;
  description: string;
  status: string;
  date: string;
  submittedBy: string;
}

const AnalystReports = () => {
  const { toast } = useToast();
  const [reports, setReports] = useState<Report[]>([
    {
      id: "1",
      type: "Technical Issue",
      location: "District 5 Polling Station",
      description: "Voting machine malfunction at booth 3",
      status: "Under Review",
      date: new Date().toLocaleDateString(),
      submittedBy: "John Doe"
    },
    {
      id: "2",
      type: "Voting Irregularity",
      location: "North District Center",
      description: "Long queues causing delays",
      status: "Submitted",
      date: new Date().toLocaleDateString(),
      submittedBy: "Jane Smith"
    },
    {
      id: "3",
      type: "Security Concern",
      location: "East Polling Station",
      description: "Insufficient security personnel",
      status: "Resolved",
      date: new Date(Date.now() - 86400000).toLocaleDateString(),
      submittedBy: "Mike Johnson"
    }
  ]);

  const handleStatusChange = (reportId: string, newStatus: string) => {
    setReports(reports.map(report => 
      report.id === reportId ? { ...report, status: newStatus } : report
    ));
    
    toast({
      title: "Report status updated",
      description: `Report has been marked as ${newStatus}`,
    });
  };

  const getStatusVariant = (status: string): "default" | "secondary" | "destructive" => {
    switch (status) {
      case "Resolved":
        return "default";
      case "Under Review":
        return "secondary";
      default:
        return "secondary";
    }
  };

  return (
    <Card className="shadow-elevated">
      <CardHeader>
        <CardTitle>Citizen Reports Management</CardTitle>
        <CardDescription>Review and update status of reports submitted by citizens</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Type</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Submitted By</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {reports.map((report) => (
              <TableRow key={report.id}>
                <TableCell className="font-medium">{report.type}</TableCell>
                <TableCell>{report.location}</TableCell>
                <TableCell className="max-w-xs truncate">{report.description}</TableCell>
                <TableCell>{report.submittedBy}</TableCell>
                <TableCell>{report.date}</TableCell>
                <TableCell>
                  <Badge variant={getStatusVariant(report.status)}>
                    {report.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Select 
                    value={report.status}
                    onValueChange={(value) => handleStatusChange(report.id, value)}
                  >
                    <SelectTrigger className="w-[140px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Submitted">Submitted</SelectItem>
                      <SelectItem value="Under Review">Under Review</SelectItem>
                      <SelectItem value="Resolved">Resolved</SelectItem>
                    </SelectContent>
                  </Select>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};

export default AnalystReports;
