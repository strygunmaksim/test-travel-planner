import { provideAnimationsAsync } from "@angular/platform-browser/animations/async";
import { ApplicationConfig, provideZoneChangeDetection } from "@angular/core"
import { provideHttpClient } from "@angular/common/http";
import { providePrimeNG } from "primeng/config";
import { provideRouter } from "@angular/router";

import Lara from "@primeng/themes/aura"

import { routes } from "./app.routes";

export const appConfig: ApplicationConfig = {
  providers: [
    provideAnimationsAsync(),
    provideHttpClient(),
    provideZoneChangeDetection({
      eventCoalescing: true
    }),
    providePrimeNG({
      theme: {
        preset: Lara
      }
    }),
    provideRouter(routes)
  ]
};
