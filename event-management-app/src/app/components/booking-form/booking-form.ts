import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { BookingService } from '../../services/booking';
import { Event } from '../../models/event.model';

@Component({
  selector: 'app-booking-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule
  ],
  templateUrl: './booking-form.html',
  styleUrls: ['./booking-form.css']
})
export class BookingFormComponent implements OnInit {
  bookingForm!: FormGroup;
  event: Event;
  private readonly phonePattern = /^[6-9]\d{9}$/;

  constructor(
    private fb: FormBuilder,
    private bookingService: BookingService,
    private dialogRef: MatDialogRef<BookingFormComponent>,
    private snackBar: MatSnackBar,
    @Inject(MAT_DIALOG_DATA) public data: { event: Event }
  ) {
    this.event = data.event;
  }

  ngOnInit(): void {
    this.bookingForm = this.fb.group({
      userName: ['', [Validators.required, Validators.minLength(3)]],
      userEmail: ['', [Validators.required, Validators.email]],
      userPhone: ['', [Validators.required, Validators.pattern(this.phonePattern)]],
      ticketCount: [1, [Validators.required, Validators.min(1), Validators.max(this.event.availableTickets)]]
    });
  }

  get totalPrice(): number {
    const tickets = this.bookingForm.get('ticketCount')?.value || 0;
    return tickets * this.event.price;
  }

  onSubmit(): void {
    if (this.bookingForm.valid) {
      const bookingData = {
        eventId: this.event.id,
        eventTitle: this.event.title,
        ...this.bookingForm.value,
        totalPrice: this.totalPrice
      };
      
      this.bookingService.addBooking(bookingData);
      
      this.snackBar.open('Booking successful!', 'Close', {
        duration: 3000,
        horizontalPosition: 'center',
        verticalPosition: 'top'
      });
      
      this.dialogRef.close(true);
    }
  }

  onCancel(): void {
    this.dialogRef.close(false);
  }
}
