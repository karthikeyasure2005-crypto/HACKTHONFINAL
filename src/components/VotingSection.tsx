import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle2 } from "lucide-react";

const VotingSection = () => {
  const { toast } = useToast();
  const [selectedCandidate, setSelectedCandidate] = useState("");
  const [hasVoted, setHasVoted] = useState(false);

  const candidates = [
    { id: "1", name: "Sarah Johnson", party: "Democratic Reform Party", image: "SJ" },
    { id: "2", name: "Michael Chen", party: "Progressive Alliance", image: "MC" },
    { id: "3", name: "Emily Rodriguez", party: "Citizens United Movement", image: "ER" },
    { id: "4", name: "James Anderson", party: "Future Forward Coalition", image: "JA" }
  ];

  const handleVote = () => {
    if (!selectedCandidate) {
      toast({
        title: "No candidate selected",
        description: "Please select a candidate before voting.",
        variant: "destructive"
      });
      return;
    }

    const candidate = candidates.find(c => c.id === selectedCandidate);
    setHasVoted(true);
    
    toast({
      title: "Vote submitted successfully!",
      description: `Your vote for ${candidate?.name} has been recorded securely.`,
    });
  };

  if (hasVoted) {
    return (
      <Card className="shadow-elevated">
        <CardContent className="pt-12 pb-12 text-center">
          <CheckCircle2 className="h-16 w-16 text-accent mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-2">Thank you for voting!</h3>
          <p className="text-muted-foreground">Your vote has been securely recorded and counted.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-elevated">
      <CardHeader>
        <CardTitle>Cast Your Vote</CardTitle>
        <CardDescription>Select your preferred candidate for the upcoming election</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <RadioGroup value={selectedCandidate} onValueChange={setSelectedCandidate}>
          {candidates.map((candidate) => (
            <div key={candidate.id} className="flex items-center space-x-4 p-4 rounded-lg border border-border hover:bg-secondary/50 transition-colors">
              <RadioGroupItem value={candidate.id} id={candidate.id} />
              <Label htmlFor={candidate.id} className="flex items-center gap-4 cursor-pointer flex-1">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold">
                  {candidate.image}
                </div>
                <div>
                  <div className="font-semibold">{candidate.name}</div>
                  <div className="text-sm text-muted-foreground">{candidate.party}</div>
                </div>
              </Label>
            </div>
          ))}
        </RadioGroup>
        <Button onClick={handleVote} className="w-full bg-gradient-to-r from-primary to-primary/90" size="lg">
          Submit Vote
        </Button>
      </CardContent>
    </Card>
  );
};

export default VotingSection;
