import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tip } from "@/lib/tips-data";
import { CheckCircle, XCircle } from "lucide-react";

interface TipCardProps {
  tip: Tip;
}

export function TipCard({ tip }: TipCardProps) {
  const isTip = tip.type === "tip";
  const Icon = isTip ? CheckCircle : XCircle;

  return (
    <Card className="h-full transition-all duration-200 hover:shadow-md dark:shadow-lg dark:shadow-black/20">
      <CardHeader className="pb-3">
        <div className="flex items-start gap-3">
          <Icon
            className={`mt-1 h-5 w-5 flex-shrink-0 ${
              isTip ? "text-green-500" : "text-red-500"
            }`}
          />
          <div className="flex-1">
            <CardTitle className="text-lg leading-tight">{tip.title}</CardTitle>
            <div className="mt-2 flex flex-wrap gap-1">
              <Badge variant={isTip ? "default" : "destructive"}>
                {isTip ? "Tip" : "Avoid"}
              </Badge>
              <Badge variant="outline">{tip.category}</Badge>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <p className="text-muted-foreground leading-relaxed">{tip.content}</p>
        {tip.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1">
            {tip.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
