import { Inject, Injectable } from '@angular/core';
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";

import { BaseHttpService } from "@infrastructure/http/base/base-http.service";
import { NOMINATIM } from "@infrastructure/http/base/url-tokens";
import { TNominatimEntity } from "@infrastructure/http/thirdparty/open-street-map/open-street-map.type";

@Injectable({ providedIn: 'root' })
export class OpenStreetMapService extends BaseHttpService {

 constructor(
   protected readonly httpClient: HttpClient,
   @Inject(NOMINATIM) baseUrl: string,
 ) {
   super(baseUrl, httpClient);
 }

  getEntities(q: string, limit = 5): Observable<TNominatimEntity[]> {
    return this.get(`search`, { q, limit, format: 'jsonv2' });
  }
}
