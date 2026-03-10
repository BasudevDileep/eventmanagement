import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { BookingService } from '../../services/booking';
import { Booking } from '../../models/event.model';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-my-bookings',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule
  ],
  templateUrl: './my-bookings.html',
  styleUrls: ['./my-bookings.css']
})
export class MyBookingsComponent implements OnInit {
  bookings$: Observable<Booking[]>;
  displayedColumns: string[] = ['bookingDate', 'eventTitle', 'userName', 'userPhone', 'ticketCount', 'totalPrice', 'actions'];

  constructor(
    private bookingService: BookingService,
    private snackBar: MatSnackBar
  ) {
    this.bookings$ = this.bookingService.getBookings();
  }

  ngOnInit(): void {}

  cancelBooking(id: number): void {
    if (confirm('Are you sure you want to cancel this booking?')) {
      this.bookingService.cancelBooking(id);
      this.snackBar.open('Booking cancelled successfully', 'Close', {
        duration: 3000
      });
    }
  }
}
