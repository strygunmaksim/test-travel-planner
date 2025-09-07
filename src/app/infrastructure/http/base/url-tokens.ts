import { InjectionToken } from "@angular/core";
import { environment } from "@env/environment";

export const NOMINATIM = new InjectionToken<string>('NOMINATIM', {
  providedIn: 'root', factory: () => environment.urlMapAPI
});
