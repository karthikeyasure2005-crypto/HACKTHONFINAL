import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from "recharts";

const AnalyticsSection = () => {
  const votingData = [
    { name: "Sarah Johnson", votes: 342 },
    { name: "Michael Chen", votes: 298 },
    { name: "Emily Rodriguez", votes: 276 },
    { name: "James Anderson", votes: 231 }
  ];

  const turnoutData = [
    { hour: "8AM", voters: 45 },
    { hour: "10AM", voters: 123 },
    { hour: "12PM", voters: 198 },
    { hour: "2PM", voters: 245 },
    { hour: "4PM", voters: 312 },
    { hour: "6PM", voters: 278 }
  ];

  const demographicData = [
    { name: "18-25", value: 234 },
    { name: "26-40", value: 445 },
    { name: "41-60", value: 389 },
    { name: "60+", value: 179 }
  ];

  const COLORS = ['hsl(217, 91%, 35%)', 'hsl(158, 64%, 52%)', 'hsl(43, 96%, 56%)', 'hsl(0, 84%, 60%)'];

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Candidate Votes</CardTitle>
            <CardDescription>Current vote distribution by candidate</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={votingData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="votes" fill="hsl(217, 91%, 35%)" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Voter Demographics</CardTitle>
            <CardDescription>Participation by age group</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={demographicData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {demographicData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Voter Turnout Timeline</CardTitle>
          <CardDescription>Hourly voter participation throughout the day</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={turnoutData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="hour" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="voters" stroke="hsl(158, 64%, 52%)" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
};

export default AnalyticsSection;
