export enum EDurationMin {
  Min30 = 30,
  Hour1 = 60,
  Hour2 = Hour1 << 1,
  FullDay = 60 * 24
}

export type TPlace = {
  id: number;
  name: string;
  date: Date;
  durationMinutes: EDurationMin;
}

export type TCity = {
  id: number;
  name: string;
  places: TPlace[]
};

export type TravelPlans = TCity[];
