import { TCity, TPlace, TravelPlans } from "@core/domain/entities/travel-plans.type";

export abstract class TravelPlansRepository {
  abstract getAllPlans(): TravelPlans;
  abstract setAllPlans(plans: TravelPlans): TravelPlans;

  abstract insertUpdateCity(city: TCity): TravelPlans;
  abstract removeCity(cityId: number): TravelPlans;

  abstract addPlace(cityId: number, place: TPlace): TravelPlans;
  abstract removePlace(cityId: number, placeId: number): void;
}
