import type { ProjectStory } from "../story";
import { supplementStoreStory } from "./supplement-store";

/**
 * Wpisy w stylu bloga, osobno od projects.ts: projects.ts trafia też do kodu klienta,
 * a teksty i fragmenty kodu są potrzebne tylko na podstronie projektu (komponent serwerowy).
 */
const stories: Record<string, ProjectStory> = {
  "supplement-store": supplementStoreStory,
};

export function storyFor(projectId: string): ProjectStory | undefined {
  return stories[projectId];
}
