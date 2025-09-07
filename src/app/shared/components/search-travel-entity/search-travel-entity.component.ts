import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  forwardRef,
  Input,
  OnDestroy,
  OnInit,
  Output
} from '@angular/core';
import { ControlValueAccessor, FormControl, NG_VALUE_ACCESSOR, ReactiveFormsModule } from "@angular/forms";
import {
  BehaviorSubject,
  catchError,
  debounceTime,
  distinctUntilChanged,
  filter,
  iif,
  map,
  Observable,
  of,
  startWith,
  Subject,
  switchMap,
  takeUntil,
  tap
} from "rxjs";
import { AsyncPipe } from "@angular/common";
import { AutoComplete, AutoCompleteSelectEvent } from "primeng/autocomplete";
import { ProgressSpinner } from "primeng/progressspinner";

import { OpenStreetMapService } from "@infrastructure/http/thirdparty/open-street-map/open-street-map.service";
import { TNominatimCategory, TNominatimEntity } from "@infrastructure/http/thirdparty/open-street-map/open-street-map.type";

@Component({
  selector: 'app-search-travel-entity',
  templateUrl: './search-travel-entity.component.html',
  styleUrl: './search-travel-entity.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [
    AsyncPipe,
    AutoComplete,
    ProgressSpinner,
    ReactiveFormsModule
  ],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SearchTravelEntityComponent),
      multi: true
    }
  ]
})
export class SearchTravelEntityComponent<T = string> implements OnInit, OnDestroy, ControlValueAccessor {
  @Input() placeholder = 'Search';
  @Input() clearAfterSelected = false;
  @Input() category: TNominatimCategory = 'boundary';
  @Input() maxCountForSearch = 2;
  @Input() additionalSearch: string | number = '';

  cityList$!: Observable<TNominatimEntity[]>;
  searchControl = new FormControl<T | null>(null);
  loading$ = new BehaviorSubject<boolean>(false);

  onTouched!: () => void;
  onChange!: (value: T | null) => void;

  private unsubscribe$ = new Subject<void>();

  @Output() onSelectedCity = new EventEmitter<TNominatimEntity>();

  constructor(
    private readonly openStreetMapService: OpenStreetMapService
  ) {}

  ngOnInit(): void {
    this.cityList$ = this.searchControl.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      filter((value) => typeof value === "string" && value.length >= this.maxCountForSearch),
      tap(() => this.loading$.next(true)),
      map((search) =>
        this.category === 'leisure' && this.additionalSearch ? `${search}+${this.additionalSearch}`: search
      ),
      switchMap((search) =>
        iif(() => Boolean(search),
          this.openStreetMapService.getEntities(search as string).pipe(
            map((response) =>
              response.filter((item) => item.category === this.category)
            ),
            catchError(() => of([]))
          ),
          of([] as TNominatimEntity[]),
        )
      ),
      tap(() => this.loading$.next(false)),
      startWith([] as TNominatimEntity[]),
    );

    this.searchControl.valueChanges.pipe(
      filter(() => !this.clearAfterSelected),
      takeUntil(this.unsubscribe$)
    ).subscribe((value) => {
      this.onChange(value);
      this.onTouched();
    });
  }

  ngOnDestroy(): void {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }

  writeValue(value: T): void {
    this.searchControl.setValue(value, { emitEvent: false });
  }

  registerOnChange(fn: (value: T | null) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  /**
   * Не очевидно, у випадку якщо потрібне значення можна змінити цю функцію
   * @param $event
   */
  onSelectedElement($event: AutoCompleteSelectEvent): void {
    this.onSelectedCity.next($event.value);

    if (this.clearAfterSelected) {
      this.searchControl.setValue(null, { emitEvent: false });
    }
  }
}
