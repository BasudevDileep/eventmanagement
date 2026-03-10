import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, map, of } from 'rxjs';
import { Event } from '../models/event.model';

@Injectable({
  providedIn: 'root'
})
export class EventService {
  private eventsUrl = 'assets/events.json';

  constructor(private http: HttpClient) { }

  getEvents(): Observable<Event[]> {
    return this.http.get<Event[]>(this.eventsUrl).pipe(
      map(events => events.map(event => ({
        ...event,
        date: new Date(event.date)
      }))),
      catchError(() => of([]))
    );
  }

  getEventById(id: number): Observable<Event | undefined> {
    return this.getEvents().pipe(
      map(events => events.find(e => e.id === id))
    );
  }

  getCategories(): Observable<string[]> {
    return this.getEvents().pipe(
      map(events => Array.from(new Set(events.map(e => e.category))))
    );
  }
}
