import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area } from "recharts";

const AdminAnalytics = () => {
  const systemData = [
    { time: "00:00", users: 234, votes: 156, reports: 3 },
    { time: "04:00", users: 189, votes: 134, reports: 1 },
    { time: "08:00", users: 456, votes: 389, reports: 7 },
    { time: "12:00", users: 892, votes: 756, reports: 12 },
    { time: "16:00", users: 734, votes: 634, reports: 8 },
    { time: "20:00", users: 567, votes: 498, reports: 5 }
  ];

  const regionData = [
    { region: "North District", votes: 342, turnout: 78 },
    { region: "South District", votes: 298, turnout: 72 },
    { region: "East District", votes: 276, turnout: 68 },
    { region: "West District", votes: 231, turnout: 65 },
    { region: "Central District", votes: 389, turnout: 82 }
  ];

  return (
    <div className="space-y-6">
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>System Activity Overview</CardTitle>
          <CardDescription>Real-time monitoring of users, votes, and reports</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <AreaChart data={systemData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="users" stackId="1" stroke="hsl(217, 91%, 35%)" fill="hsl(217, 91%, 35%)" fillOpacity={0.6} />
              <Area type="monotone" dataKey="votes" stackId="1" stroke="hsl(158, 64%, 52%)" fill="hsl(158, 64%, 52%)" fillOpacity={0.6} />
              <Area type="monotone" dataKey="reports" stackId="1" stroke="hsl(43, 96%, 56%)" fill="hsl(43, 96%, 56%)" fillOpacity={0.6} />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Regional Vote Distribution</CardTitle>
            <CardDescription>Total votes by district</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={regionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="region" angle={-45} textAnchor="end" height={100} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="votes" fill="hsl(217, 91%, 35%)" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Turnout by Region</CardTitle>
            <CardDescription>Voter participation percentage</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={regionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="region" angle={-45} textAnchor="end" height={100} />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="turnout" stroke="hsl(158, 64%, 52%)" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminAnalytics;
