import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KulturaComponent } from './kultura.component';

describe('KulturaComponent', () => {
  let component: KulturaComponent;
  let fixture: ComponentFixture<KulturaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KulturaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(KulturaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
