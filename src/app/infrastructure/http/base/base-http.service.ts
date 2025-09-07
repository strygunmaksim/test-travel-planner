import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";

export abstract class BaseHttpService {

  protected constructor(
    protected baseUrl: string,
    protected http: HttpClient
  ) {}

  protected get<T>(method: string, params?: Record<string, unknown>): Observable<T> {
    return this.http.get<T>(`${this.baseUrl}/${method}`, { params: this.getParams(params) });
  }

  private getParams(parameters?: Record<string, unknown>): HttpParams {
    let params = new HttpParams();

    if (parameters) {
      for (const [key, value] of Object.entries(parameters)) {

        if (Array.isArray(value)) {
          value.forEach(item => {
            params = params.append(key, String(item));
          });

        } else if (value !== null && value !== undefined) {
          params = params.set(key, String(value));
        }
      }
    }

    return params;
  }
}
