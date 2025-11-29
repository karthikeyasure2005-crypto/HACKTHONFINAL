import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const AdminResults = () => {
  const candidates = [
    { name: "Sarah Johnson", party: "Democratic Reform Party", votes: 342, percentage: 27.4 },
    { name: "Michael Chen", party: "Progressive Alliance", votes: 298, percentage: 23.9 },
    { name: "Emily Rodriguez", party: "Citizens United Movement", votes: 276, percentage: 22.1 },
    { name: "James Anderson", party: "Future Forward Coalition", votes: 231, percentage: 18.5 },
    { name: "Others", party: "Various", votes: 100, percentage: 8.1 }
  ];

  const totalVotes = candidates.reduce((sum, c) => sum + c.votes, 0);

  return (
    <div className="space-y-6">
      <Card className="shadow-elevated">
        <CardHeader>
          <CardTitle>Election Results Overview</CardTitle>
          <CardDescription>Real-time vote counting and distribution</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-6 p-4 rounded-lg bg-secondary/30">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium">Total Votes Cast</span>
              <span className="text-2xl font-bold">{totalVotes.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center text-sm text-muted-foreground">
              <span>Voter Turnout</span>
              <span className="text-accent font-semibold">73.2% of registered voters</span>
            </div>
          </div>

          <div className="space-y-6">
            {candidates.map((candidate, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="font-semibold">{candidate.name}</div>
                    <div className="text-sm text-muted-foreground">{candidate.party}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold">{candidate.votes.toLocaleString()}</div>
                    <div className="text-sm text-muted-foreground">{candidate.percentage}%</div>
                  </div>
                </div>
                <Progress value={candidate.percentage} className="h-3" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Regional Breakdown</CardTitle>
          <CardDescription>Leading candidates by district</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>District</TableHead>
                <TableHead>Leading Candidate</TableHead>
                <TableHead>Votes</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-medium">North District</TableCell>
                <TableCell>Sarah Johnson</TableCell>
                <TableCell>342</TableCell>
                <TableCell><Badge>Counting Complete</Badge></TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">South District</TableCell>
                <TableCell>Michael Chen</TableCell>
                <TableCell>298</TableCell>
                <TableCell><Badge>Counting Complete</Badge></TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">East District</TableCell>
                <TableCell>Emily Rodriguez</TableCell>
                <TableCell>276</TableCell>
                <TableCell><Badge variant="secondary">In Progress</Badge></TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">West District</TableCell>
                <TableCell>Sarah Johnson</TableCell>
                <TableCell>231</TableCell>
                <TableCell><Badge>Counting Complete</Badge></TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Central District</TableCell>
                <TableCell>Michael Chen</TableCell>
                <TableCell>389</TableCell>
                <TableCell><Badge variant="secondary">In Progress</Badge></TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminResults;
