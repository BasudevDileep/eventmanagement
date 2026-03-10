import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Booking } from '../models/event.model';

@Injectable({
  providedIn: 'root'
})
export class BookingService {
  private bookings: Booking[] = [];
  private bookingsSubject = new BehaviorSubject<Booking[]>([]);

  constructor() {
    this.loadBookings();
  }

  private loadBookings() {
    try {
      const storedBookings = localStorage.getItem('bookings');
      if (storedBookings) {
        this.bookings = JSON.parse(storedBookings).map((b: any) => ({
          ...b,
          bookingDate: new Date(b.bookingDate)
        }));
        this.bookingsSubject.next(this.bookings);
      }
    } catch {
      this.bookings = [];
      this.bookingsSubject.next([]);
    }
  }

  private saveBookings() {
    try {
      localStorage.setItem('bookings', JSON.stringify(this.bookings));
    } catch {
      // Ignore storage failures; in-memory state still updates.
    }
    this.bookingsSubject.next([...this.bookings]);
  }

  getBookings(): Observable<Booking[]> {
    return this.bookingsSubject.asObservable();
  }

  addBooking(booking: Omit<Booking, 'id' | 'bookingDate'>): void {
    const newBooking: Booking = {
      ...booking,
      id: Date.now(),
      bookingDate: new Date()
    };
    this.bookings.push(newBooking);
    this.saveBookings();
  }

  cancelBooking(id: number): void {
    this.bookings = this.bookings.filter(b => b.id !== id);
    this.saveBookings();
  }
}
