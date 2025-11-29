import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Trophy } from "lucide-react";

const ResultsSection = () => {
  const candidates = [
    { name: "Sarah Johnson", party: "Democratic Reform Party", votes: 342, percentage: 31.2 },
    { name: "Michael Chen", party: "Progressive Alliance", votes: 298, percentage: 27.2 },
    { name: "Emily Rodriguez", party: "Citizens United Movement", votes: 276, percentage: 25.2 },
    { name: "James Anderson", party: "Future Forward Coalition", votes: 179, percentage: 16.4 }
  ];

  const totalVotes = candidates.reduce((sum, c) => sum + c.votes, 0);
  const winner = candidates[0];

  return (
    <div className="space-y-6">
      <Card className="shadow-elevated border-accent/20">
        <CardContent className="pt-8">
          <div className="text-center mb-6">
            <Trophy className="h-16 w-16 text-accent mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">Election Winner</h3>
            <div className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              {winner.name}
            </div>
            <p className="text-muted-foreground mt-2">{winner.party}</p>
            <Badge className="mt-3" variant="secondary">
              {winner.votes.toLocaleString()} votes ({winner.percentage}%)
            </Badge>
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-elevated">
        <CardHeader>
          <CardTitle>Final Results</CardTitle>
          <CardDescription>
            Total votes cast: {totalVotes.toLocaleString()}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {candidates.map((candidate, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-sm">
                      {index + 1}
                    </div>
                    <div>
                      <div className="font-semibold">{candidate.name}</div>
                      <div className="text-sm text-muted-foreground">{candidate.party}</div>
                    </div>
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
    </div>
  );
};

export default ResultsSection;
