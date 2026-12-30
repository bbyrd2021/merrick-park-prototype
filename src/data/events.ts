export interface ChurchEvent {
  title: string;
  startsAt: string;
  description?: string;
}

// No upcoming dates have been confirmed. Keep the approved empty state.
export const events: ChurchEvent[] = [];
