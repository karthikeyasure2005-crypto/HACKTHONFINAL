import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

interface Report {
  id: string;
  type: string;
  location: string;
  description: string;
  status: string;
  date: string;
}

const ReportSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    type: "",
    location: "",
    description: ""
  });
  const [reports, setReports] = useState<Report[]>([
    {
      id: "1",
      type: "Technical Issue",
      location: "District 5 Polling Station",
      description: "Voting machine malfunction",
      status: "Under Review",
      date: new Date().toLocaleDateString()
    }
  ]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newReport: Report = {
      id: Date.now().toString(),
      type: formData.type,
      location: formData.location,
      description: formData.description,
      status: "Submitted",
      date: new Date().toLocaleDateString()
    };

    setReports([newReport, ...reports]);

    toast({
      title: "Report submitted",
      description: "Your report has been forwarded to election authorities.",
    });

    setFormData({ type: "", location: "", description: "" });
  };

  return (
    <div className="space-y-6">
      <Card className="shadow-elevated">
        <CardHeader>
          <CardTitle>Report an Issue</CardTitle>
          <CardDescription>Help maintain election integrity by reporting anomalies or concerns</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="type">Issue Type</Label>
              <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select issue type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Voting Irregularity">Voting Irregularity</SelectItem>
                  <SelectItem value="Technical Issue">Technical Issue</SelectItem>
                  <SelectItem value="Security Concern">Security Concern</SelectItem>
                  <SelectItem value="Suspected Fraud">Suspected Fraud</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                placeholder="Polling station or area"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Provide detailed information about the issue..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                required
                rows={5}
              />
            </div>
            <Button type="submit" className="w-full bg-gradient-to-r from-primary to-primary/90">
              Submit Report
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Your Submitted Reports</CardTitle>
          <CardDescription>Track the status of your reports</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Type</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reports.map((report) => (
                <TableRow key={report.id}>
                  <TableCell className="font-medium">{report.type}</TableCell>
                  <TableCell>{report.location}</TableCell>
                  <TableCell>{report.date}</TableCell>
                  <TableCell>
                    <Badge variant={report.status === "Submitted" ? "secondary" : "default"}>
                      {report.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default ReportSection;
