import { Injectable } from "@angular/core";

/**
 * Немає перевірки на доступ сториджа
 */
@Injectable({ providedIn: "root" })
export class LocalStorageService {

  getItem<T = unknown>(key: string): T | null {
    let data = localStorage.getItem(key);

    if (!data || data === 'null') {
      return null;
    }

    try {
      return JSON.parse(data) as T;
    } catch (error) {
      console.error(`Failed to parse key "${key}:"`, error);
      return null;
    }
  }

  setItem<T = any>(key: string, value: T): boolean {
    if (value === undefined) {
      value = (null as T);
    } else {
      value = (JSON.stringify(value) as T);
    }

    try {
      localStorage.setItem(key, (value as string));
    } catch (error) {
      console.error(`Failed to set key "${key}:"`, error);

      return false;
    }

    return true;
  }

  removeItem(key: string): void {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error(`Failed to remove key "${key}:"`, error);
    }
  }
}
