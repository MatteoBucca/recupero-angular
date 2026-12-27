import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MateriaCard } from './materia-card';

describe('MateriaCard', () => {
  let component: MateriaCard;
  let fixture: ComponentFixture<MateriaCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MateriaCard],
    }).compileComponents();

    fixture = TestBed.createComponent(MateriaCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
