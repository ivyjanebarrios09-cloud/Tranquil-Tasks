"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Sparkles, Plus } from "lucide-react";

type AiSuggestionsProps = {
  isLoading: boolean;
  suggestions: string[];
  onAddTask: (title: string) => void;
};

export function AiSuggestions({
  isLoading,
  suggestions,
  onAddTask,
}: AiSuggestionsProps) {
  return (
    <Card className="bg-background/70">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Sparkles className="h-5 w-5 text-accent" />
          <span>AI Suggestions</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading && (
          <div className="flex items-center justify-center p-4">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="ml-2 text-muted-foreground">Generating ideas...</p>
          </div>
        )}
        {!isLoading && suggestions.length > 0 && (
          <ul className="space-y-2">
            {suggestions.map((suggestion, index) => (
              <li
                key={index}
                className="flex items-center justify-between gap-2"
              >
                <span className="text-sm">{suggestion}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onAddTask(suggestion)}
                >
                  <Plus className="h-4 w-4 mr-1" />
                  Add
                </Button>
              </li>
            ))}
          </ul>
        )}
        {!isLoading && suggestions.length === 0 && (
          <p className="text-sm text-muted-foreground text-center p-4">
            No suggestions available right now.
          </p>
        )}
      </CardContent>
    </Card>
  );
}
