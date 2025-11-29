import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Users, CheckCircle, XCircle } from "lucide-react";

interface Participant {
  id: string;
  name: string;
  email: string;
  voterId: string;
  district: string;
  hasVoted: boolean;
  registrationDate: string;
}

const AdminParticipants = () => {
  const participants: Participant[] = [
    { id: '1', name: 'John Doe', email: 'john.doe@example.com', voterId: 'VOT001', district: 'North District', hasVoted: true, registrationDate: '2024-11-01' },
    { id: '2', name: 'Jane Smith', email: 'jane.smith@example.com', voterId: 'VOT002', district: 'South District', hasVoted: false, registrationDate: '2024-11-02' },
    { id: '3', name: 'Bob Johnson', email: 'bob.johnson@example.com', voterId: 'VOT003', district: 'East District', hasVoted: true, registrationDate: '2024-11-03' },
    { id: '4', name: 'Alice Brown', email: 'alice.brown@example.com', voterId: 'VOT004', district: 'West District', hasVoted: false, registrationDate: '2024-11-04' },
    { id: '5', name: 'Charlie Wilson', email: 'charlie.wilson@example.com', voterId: 'VOT005', district: 'Central District', hasVoted: true, registrationDate: '2024-11-05' },
    { id: '6', name: 'Diana Davis', email: 'diana.davis@example.com', voterId: 'VOT006', district: 'North District', hasVoted: false, registrationDate: '2024-11-06' },
    { id: '7', name: 'Edward Miller', email: 'edward.miller@example.com', voterId: 'VOT007', district: 'South District', hasVoted: true, registrationDate: '2024-11-07' },
    { id: '8', name: 'Fiona Garcia', email: 'fiona.garcia@example.com', voterId: 'VOT008', district: 'East District', hasVoted: false, registrationDate: '2024-11-08' },
    { id: '9', name: 'George Martinez', email: 'george.martinez@example.com', voterId: 'VOT009', district: 'West District', hasVoted: true, registrationDate: '2024-11-09' },
    { id: '10', name: 'Helen Rodriguez', email: 'helen.rodriguez@example.com', voterId: 'VOT010', district: 'Central District', hasVoted: false, registrationDate: '2024-11-10' },
    { id: '11', name: 'Ian Thompson', email: 'ian.thompson@example.com', voterId: 'VOT011', district: 'North District', hasVoted: true, registrationDate: '2024-11-11' },
    { id: '12', name: 'Julia Anderson', email: 'julia.anderson@example.com', voterId: 'VOT012', district: 'South District', hasVoted: false, registrationDate: '2024-11-12' },
    { id: '13', name: 'Kevin Lee', email: 'kevin.lee@example.com', voterId: 'VOT013', district: 'East District', hasVoted: true, registrationDate: '2024-11-13' },
    { id: '14', name: 'Laura White', email: 'laura.white@example.com', voterId: 'VOT014', district: 'West District', hasVoted: false, registrationDate: '2024-11-14' },
    { id: '15', name: 'Michael Harris', email: 'michael.harris@example.com', voterId: 'VOT015', district: 'Central District', hasVoted: true, registrationDate: '2024-11-15' }
  ];

  const stats = {
    total: participants.length,
    voted: participants.filter(p => p.hasVoted).length,
    notVoted: participants.filter(p => !p.hasVoted).length
  };

  return (
    <div className="space-y-6">
      <Card className="shadow-elevated">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Participant Overview
          </CardTitle>
          <CardDescription>Registered voters and their voting status</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div className="p-4 rounded-lg bg-secondary/30">
              <div className="flex items-center gap-2 mb-2">
                <Users className="h-4 w-4 text-blue-500" />
                <span className="text-sm font-medium">Total Participants</span>
              </div>
              <div className="text-2xl font-bold">{stats.total}</div>
            </div>
            <div className="p-4 rounded-lg bg-green-50 dark:bg-green-900/20">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span className="text-sm font-medium">Have Voted</span>
              </div>
              <div className="text-2xl font-bold text-green-600">{stats.voted}</div>
            </div>
            <div className="p-4 rounded-lg bg-orange-50 dark:bg-orange-900/20">
              <div className="flex items-center gap-2 mb-2">
                <XCircle className="h-4 w-4 text-orange-500" />
                <span className="text-sm font-medium">Not Voted Yet</span>
              </div>
              <div className="text-2xl font-bold text-orange-600">{stats.notVoted}</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Registered Participants</CardTitle>
          <CardDescription>Complete list of all registered voters</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Voter ID</TableHead>
                <TableHead>District</TableHead>
                <TableHead>Voting Status</TableHead>
                <TableHead>Registration Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {participants.map((participant) => (
                <TableRow key={participant.id}>
                  <TableCell className="font-medium">{participant.name}</TableCell>
                  <TableCell>{participant.email}</TableCell>
                  <TableCell className="font-mono">{participant.voterId}</TableCell>
                  <TableCell>{participant.district}</TableCell>
                  <TableCell>
                    <Badge variant={participant.hasVoted ? "default" : "secondary"}>
                      {participant.hasVoted ? "Voted" : "Not Voted"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {new Date(participant.registrationDate).toLocaleDateString()}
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

export default AdminParticipants;