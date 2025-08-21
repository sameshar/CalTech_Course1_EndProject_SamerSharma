import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ClientFormComponent } from './client-form/client-form.component';
import { ClientListComponent } from './client-list/client-list.component';
import { BookAMeetingComponent } from './book-a-meeting/book-a-meeting.component';
import { CalendarViewComponent } from './calendar-view/calendar-view.component';

const routes: Routes = [  
  { path: 'client-form', component: ClientFormComponent },
  { path: 'client-list', component: ClientListComponent },
  { path: 'book-a-meeting', component: BookAMeetingComponent },
  { path: 'calendar-view', component: CalendarViewComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
