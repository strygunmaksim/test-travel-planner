import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchTravelEntityComponent } from './search-travel-entity.component';

describe('SearchTravelEntityComponent', () => {
  let component: SearchTravelEntityComponent;
  let fixture: ComponentFixture<SearchTravelEntityComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchTravelEntityComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SearchTravelEntityComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
