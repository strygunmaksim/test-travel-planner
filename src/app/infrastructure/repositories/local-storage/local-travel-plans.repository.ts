import { Injectable } from "@angular/core";

import { TravelPlansRepository } from "@core/domain/repositories/travel-plans.repository";
import { TCity, TPlace, TravelPlans } from "@core/domain/entities/travel-plans.type";

import { LocalStorageService } from "@infrastructure/storage/local-storage.service";
import { STORAGE_KEYS } from "@infrastructure/storage/storage.keys";

const Err = {
  NotFoundCity: "Not Found City",
}

@Injectable({providedIn: 'root'})
export class LocalTravelPlansRepository extends TravelPlansRepository {

  constructor(private readonly localStorage: LocalStorageService) {
    super();
  }

  getAllPlans(): TravelPlans {
    try {
      const items = this.localStorage.getItem<TravelPlans>(STORAGE_KEYS.travelPlans);

      return items ?? [];
    } catch {
      return [];
    }
  }

  /**
   * тут зімітуємо типу 201, шось такого
   * @param plans
   */
  setAllPlans(plans: TravelPlans): TravelPlans {
    this.localStorage.setItem(STORAGE_KEYS.travelPlans, plans);

    return this.getAllPlans();
  }

  /**
   * можливо тут мейк сенс зберегти, щоб не робити постійно вичесленя + мутация у сіх викликах
   * @param city
   */
  insertUpdateCity(city: TCity): TravelPlans {
    const plans = this.getAllPlans();
    const index = plans.findIndex((element) => element.id === city.id);

    if (index >= 0) {
      plans[index] = city;
    } else {
      plans.push(city);
    }

    return this.setAllPlans(plans);
  }

  removeCity(cityId: number): TravelPlans {
    const plans = this.getAllPlans();

    return this.setAllPlans(
      plans.filter((element) => element.id !== cityId)
    );
  }

  /**
   * Якщо б бек, мейк сенс верати просто TPlace
   * @param cityId
   * @param place
   */
  addPlace(cityId: number, place: TPlace): TravelPlans {
    const plans = this.getAllPlans();
    const city = plans.find((element) => element.id === cityId);

    if (!city) {
      throw new Error(Err.NotFoundCity);
    }

    city.places.push(place);

    return this.setAllPlans(plans);
  }

  updatePlace(cityId: number, placeId: number, placeUpdate: TPlace): void {
    const plans = this.getAllPlans();
    const city = plans.find((element) => element.id === cityId);

    if (city) {
      const place = city.places.find((element) => element.id === placeId);

      if (place) {
        Object.assign(place, placeUpdate);

        this.setAllPlans(plans);
      }
    }
  }

  removePlace(cityId: number, placeId: number): TravelPlans {
    const plans = this.getAllPlans();
    const city = plans.find((element) => element.id === cityId);

    if (city) {
      city.places = city.places.filter(
        (element) => element.id !== placeId
      );

      return this.setAllPlans(plans);
    }

    return this.getAllPlans();
  }

  hasCityById(cityId: number): boolean {
    return Boolean(this.getAllPlans().find((element) => element.id === cityId));
  }
}
