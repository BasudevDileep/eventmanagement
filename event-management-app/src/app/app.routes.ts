import { Routes } from '@angular/router';
import { EventListComponent } from './components/event-list/event-list';
import { EventDetailComponent } from './components/event-detail/event-detail';
import { EventScheduleComponent } from './components/event-schedule/event-schedule';
import { EventSpeakersComponent } from './components/event-speakers/event-speakers';
import { MyBookingsComponent } from './components/my-bookings/my-bookings';
import { ContactUsComponent } from './components/contact-us/contact-us';
import { LoginComponent } from './components/login/login';
import { authGuard } from './guards/auth';

export const routes: Routes = [
  { path: '', redirectTo: '/events', pathMatch: 'full' },
  { path: 'events', component: EventListComponent },
  { path: 'login', component: LoginComponent },
  { 
    path: 'event/:id', 
    component: EventDetailComponent,
    children: [
      { path: 'schedule', component: EventScheduleComponent },
      { path: 'speakers', component: EventSpeakersComponent }
    ]
  },
  { path: 'bookings', component: MyBookingsComponent, canActivate: [authGuard] },
  { path: 'contact', component: ContactUsComponent },
  { path: '**', redirectTo: '/events' }
];
