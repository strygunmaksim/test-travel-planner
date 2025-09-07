import {
  AbstractControl,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators
} from "@angular/forms";
import { Component, input, output, signal } from '@angular/core';
import { DatePipe, NgClass } from "@angular/common";
import { Button } from "primeng/button";
import { Card } from "primeng/card";
import { DatePicker } from "primeng/datepicker";
import { AutoComplete } from "primeng/autocomplete";
import { Select } from "primeng/select";
import { Message } from "primeng/message";

import { TPlace, TravelPlans } from "@core/domain/entities/travel-plans.type";

import { TNominatimEntity } from "@infrastructure/http/thirdparty/open-street-map/open-street-map.type";

import { SearchTravelEntityComponent } from "@shared/components/search-travel-entity/search-travel-entity.component";

import { DURATION_SELECTION } from "@features/travel-planner/constants/duration.options";
import { DurationLabelPipe } from "@features/travel-planner/pipes/duration-label.pipe";
import { Tooltip } from "primeng/tooltip";

type TForm  = {
  name: FormControl<TNominatimEntity | null>;
  date: FormControl<Date | null>;
  durationMinutes: FormControl<number | null>;
}

/**
 * Дуже простий підхід
 */
export function isObjectValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;

    return !((typeof value === "object") && value !== null) ? { objectExpect: true } : null;
  };
}

@Component({
  selector: 'app-travel-plans',
  templateUrl: './travel-plans.component.html',
  styleUrl: './travel-plans.component.scss',
  imports: [
    Card, Button,
    DatePipe,
    SearchTravelEntityComponent,
    ReactiveFormsModule,
    DatePicker,
    AutoComplete,
    Select,
    Message,
    NgClass,
    DurationLabelPipe,
    Tooltip
  ],
  standalone: true,
})
export class TravelPlansComponent {
  travelPlans = input.required<TravelPlans>();

  addPlaceByIdCity = signal<number | null>(null);

  form: FormGroup<TForm> = new FormGroup<TForm>({
    name: new FormControl(null, [Validators.required, isObjectValidator()]),
    date: new FormControl(new Date(), [Validators.required]),
    durationMinutes: new FormControl(null, [Validators.required]),
  });

  readonly minDate: Date = new Date();
  readonly durationList = DURATION_SELECTION;

  removeCity = output<number>();
  removePlace = output<{ cityId: number, placeId: number }>();
  addPlace = output<{ cityId: number, place: TPlace }>();

  onRemoveCity(id: number): void {
    this.removeCity.emit(id);
  }

  onRemovePlace(cityId: number, placeId: number): void {
    this.removePlace.emit({ cityId, placeId });
  }

  onAddPlace(cityId: number): void {
    this.form.reset();

    this.addPlaceByIdCity.set(cityId);
  }

  onCancel(): void {
    this.addPlaceByIdCity.set(null);
  }

  onPlaceSave(): void {
    this.form.markAllAsTouched();

    if (this.form.valid) {
      const cityId = this.addPlaceByIdCity();

      const { name, date, durationMinutes } = this.form.getRawValue();

      if (name && date && durationMinutes && cityId) {
        this.addPlace.emit({
          place: { name: name.display_name, id: name.place_id, date, durationMinutes }, cityId
        });

        this.addPlaceByIdCity.set(null);
      }
    }
  }
}
