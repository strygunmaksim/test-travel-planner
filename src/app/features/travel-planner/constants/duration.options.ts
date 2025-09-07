import { EDurationMin } from "@core/domain/entities/travel-plans.type";

import { TSelection } from "@shared/types/selection.type";

export const DURATION_SELECTION: TSelection<EDurationMin>[] = [
  { id: EDurationMin.Min30, name: '30 Minutes' },
  { id: EDurationMin.Hour1, name: '1 Hours'  },
  { id: EDurationMin.Hour2, name: '2 Hours'  },
  { id: EDurationMin.FullDay, name: 'Full Day' },
];
