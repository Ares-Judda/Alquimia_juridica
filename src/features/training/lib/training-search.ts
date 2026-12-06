import { trainingFormats, type TrainingEvent, type TrainingStatus } from "@/content/training";
import { matchesSearch, searchTerms } from "@/lib/search/normalize";

export type TrainingFilter = "all" | TrainingStatus;

export function filterTrainingEvents(events: readonly TrainingEvent[], query: string, filter: TrainingFilter): readonly TrainingEvent[] {
  const terms = searchTerms(query);
  return events.filter((event) => (filter === "all" || event.status === filter) &&
    matchesSearch(terms, [event.title, event.description, trainingFormats[event.format], ...event.topics]));
}
