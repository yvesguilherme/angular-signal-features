import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddClientAddress } from './add-client-address';

describe('AddClientAddress', () => {
  let component: AddClientAddress;
  let fixture: ComponentFixture<AddClientAddress>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddClientAddress]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddClientAddress);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
