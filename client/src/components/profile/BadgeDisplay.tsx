import React from "react";
import { 
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import type { Badge } from "@shared/schema";
import { formatDistanceToNow } from "date-fns";
import { ptBR } from "date-fns/locale";

interface BadgeDisplayProps {
  badge: Badge;
  size?: "sm" | "md" | "lg";
}

export function BadgeDisplay({ badge, size = "md" }: BadgeDisplayProps) {
  // Define o tamanho baseado na prop
  const sizeClasses = {
    sm: "w-10 h-10",
    md: "w-16 h-16",
    lg: "w-24 h-24"
  };
  
  // Formata a data de conquista, se existir
  const formattedDate = badge.dateEarned 
    ? formatDistanceToNow(new Date(badge.dateEarned), { 
        addSuffix: true, 
        locale: ptBR 
      })
    : "";

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <div className="flex flex-col items-center">
            <div className={`${sizeClasses[size]} rounded-full bg-muted flex items-center justify-center overflow-hidden mb-1`}>
              {badge.iconPath ? (
                <img 
                  src={badge.iconPath} 
                  alt={badge.name} 
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="text-2xl font-bold text-center">
                  {badge.name.substring(0, 2)}
                </div>
              )}
            </div>
            {size !== "sm" && (
              <span className="text-xs text-center font-medium truncate max-w-full">
                {badge.name}
              </span>
            )}
          </div>
        </TooltipTrigger>
        <TooltipContent side="bottom">
          <div className="max-w-xs">
            <h4 className="font-bold">{badge.name}</h4>
            <p className="text-sm text-muted-foreground">{badge.description}</p>
            {badge.dateEarned && (
              <p className="text-xs mt-1 text-muted-foreground">
                Conquistado {formattedDate}
              </p>
            )}
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}