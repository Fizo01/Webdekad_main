import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { badges } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Flame } from "lucide-react";

export default function ProgressPage() {
  const earnedBadges = badges.filter(b => b.earned).length;

  return (
    <div className="h-full flex flex-col p-4 md:p-6 space-y-6">
      <header>
        <h1 className="text-2xl font-bold">Your Progress</h1>
        <p className="text-muted-foreground">Track your networking achievements.</p>
      </header>

      <Card className="bg-gradient-to-br from-primary to-blue-400 text-primary-foreground">
        <CardContent className="p-6 flex items-center justify-between">
          <div>
            <p className="text-lg">Networking Streak</p>
            <p className="text-3xl font-bold">5 Days</p>
          </div>
          <Flame className="h-12 w-12 text-amber-300" />
        </CardContent>
      </Card>
      
      <div className="flex-1">
        <h2 className="text-xl font-semibold mb-4">Badges ({earnedBadges}/{badges.length})</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {badges.map(badge => {
            const Icon = badge.icon;
            return (
              <Card 
                key={badge.id}
                className={cn(
                  "flex flex-col items-center justify-center p-4 text-center transition-all",
                  badge.earned ? "border-accent shadow-md" : "bg-secondary opacity-60"
                )}
              >
                <div className={cn("rounded-full p-3 mb-2", badge.earned ? "bg-accent/20" : "bg-muted-foreground/20")}>
                   <Icon className={cn("h-8 w-8", badge.earned ? "text-accent-foreground" : "text-muted-foreground")} />
                </div>
                <p className="font-semibold text-sm">{badge.name}</p>
                <p className="text-xs text-muted-foreground mt-1">{badge.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
