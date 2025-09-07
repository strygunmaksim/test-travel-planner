import { ChangeDetectionStrategy, Component, OnInit, signal } from '@angular/core';
import { Card } from "primeng/card";
import { MessageService } from "primeng/api";

import { TCity, TPlace, TravelPlans } from "@core/domain/entities/travel-plans.type";

import { TravelPlansComponent } from "@features/travel-planner/components/travel-plans/travel-plans.component";
import { SearchTravelEntityComponent } from "@shared/components/search-travel-entity/search-travel-entity.component";
import { LocalTravelPlansRepository } from "@infrastructure/repositories/local-storage/local-travel-plans.repository";
import { TNominatimEntity } from "@infrastructure/http/thirdparty/open-street-map/open-street-map.type";
import { Toast } from "primeng/toast";

const MESSAGE_INFO_EXIST = (city: string) => `${city} already exists`;

@Component({
  selector: 'app-travel-planner',
  templateUrl: './travel-planner.component.html',
  styleUrl: './travel-planner.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [
    Card,
    TravelPlansComponent,
    SearchTravelEntityComponent,
    Toast
  ],
  providers: [MessageService]
})
export class TravelPlannerComponent implements OnInit {
  travelPlans = signal<TravelPlans>([]);

  constructor(
    private readonly messageService: MessageService,
    private readonly travelPlansRepository: LocalTravelPlansRepository,
  ) {
  }

  ngOnInit(): void {
    this.travelPlans.set(this.travelPlansRepository.getAllPlans());
  }

  onSelectedElement({ place_id, name }: TNominatimEntity): void {
    if (this.travelPlansRepository.hasCityById(place_id)) {
      this.messageService.add(
        { severity: 'info', summary: MESSAGE_INFO_EXIST(name), key: 'br', life: 3000 }
      );

      return;
    }

    const city: TCity = { name, id: place_id, places: [] };

    this.travelPlansRepository.insertUpdateCity(city) && this.travelPlans.update(
      (data) => [...data, city]
    );
  }

  onRemoveCity(id: number): void {
    this.travelPlans.set(this.travelPlansRepository.removeCity(id));
  }

  onRemovePlace($event: { cityId: number; placeId: number }): void {
    this.travelPlans.set(
      this.travelPlansRepository.removePlace($event.cityId, $event.placeId)
    );
  }

  onAddPlace($event: { cityId: number; place: TPlace }): void {
    this.travelPlans.set(
      this.travelPlansRepository.addPlace($event.cityId, $event.place)
    );
  }
}
