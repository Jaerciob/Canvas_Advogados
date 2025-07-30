import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Badge as BadgeComponent } from "@/components/ui/badge";
import { BadgeDisplay } from "./BadgeDisplay";
import type { User, Badge } from "@shared/schema";

interface UserProfileProps {
  user: User;
  badges: Badge[];
  className?: string;
}

export function UserProfile({ user, badges, className }: UserProfileProps) {
  // Cálculo da porcentagem até o próximo nível
  const currentLevelXP = (user.level - 1) * 100;
  const nextLevelXP = user.level * 100;
  const xpForNextLevel = nextLevelXP - currentLevelXP;
  const currentLevelProgress = user.xp - currentLevelXP;
  const progressPercentage = Math.min(100, (currentLevelProgress / xpForNextLevel) * 100);

  return (
    <Card className={className}>
      <CardHeader className="flex flex-row items-center gap-4 pb-2">
        <Avatar className="h-16 w-16">
          <AvatarImage src="/images/user-avatar.png" alt={user.username} />
          <AvatarFallback>{user.username.substring(0, 2).toUpperCase()}</AvatarFallback>
        </Avatar>
        <div className="flex flex-col">
          <CardTitle>{user.username}</CardTitle>
          <CardDescription>Nível {user.level}</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <div className="mb-4">
          <div className="flex justify-between text-sm mb-1">
            <span>XP: {user.xp}</span>
            <span>Próximo nível: {nextLevelXP}</span>
          </div>
          <Progress value={progressPercentage} className="h-2" />
        </div>
        
        <div className="mb-4">
          <h4 className="text-md font-semibold mb-2">Status</h4>
          <div className="flex flex-wrap gap-2">
            <BadgeComponent variant="outline">Nível {user.level}</BadgeComponent>
            <BadgeComponent variant="outline">{user.xp} XP</BadgeComponent>
            <BadgeComponent variant="outline">{badges.length} Conquistas</BadgeComponent>
          </div>
        </div>
        
        {badges.length > 0 && (
          <div>
            <h4 className="text-md font-semibold mb-2">Conquistas Recentes</h4>
            <div className="grid grid-cols-3 gap-2">
              {badges.slice(0, 6).map((badge) => (
                <BadgeDisplay key={badge.id} badge={badge} />
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}