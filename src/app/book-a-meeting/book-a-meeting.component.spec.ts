import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookAMeetingComponent } from './book-a-meeting.component';

describe('BookAMeetingComponent', () => {
  let component: BookAMeetingComponent;
  let fixture: ComponentFixture<BookAMeetingComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BookAMeetingComponent]
    });
    fixture = TestBed.createComponent(BookAMeetingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
