import { Pipe, PipeTransform } from "@angular/core";

import { EDurationMin } from "@core/domain/entities/travel-plans.type";


@Pipe({ name: "durationLabel", standalone: true })
export class DurationLabelPipe implements PipeTransform {
  private readonly mapDuration = new Map<number, { short: string; long: string }>([
    [EDurationMin.Min30,  { short: '30 min', long: '30 minutes' }],
    [EDurationMin.Hour1,  { short: '1 h', long: '1 hour' }],
    [EDurationMin.Hour2,  { short: '2 h', long: '2 hours' }],
    [EDurationMin.FullDay,{ short: '1 d', long: 'Full day' }],
  ]);

  transform(value: number | null | undefined, style: 'short' | 'long' = 'short'): string {
    if (!value || Number.isNaN(+value)) {
      return '';
    }

    const preset = this.mapDuration.get(+value);

    if (preset && Reflect.has(preset, style)) {
      return Reflect.get(preset, style);
    }

    // Можна було універсально зробити
    return '';
  }
}
