import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-contact-us',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatSnackBarModule
  ],
  templateUrl: './contact-us.html',
  styleUrls: ['./contact-us.css']
})
export class ContactUsComponent {
  contactData = {
    name: '',
    email: '',
    message: ''
  };

  constructor(private snackBar: MatSnackBar) {}

  onSubmit(): void {
    console.log('Contact form submitted:', this.contactData);
    this.snackBar.open('Message sent! We will get back to you soon.', 'Close', {
      duration: 3000
    });
    // Reset form
    this.contactData = {
      name: '',
      email: '',
      message: ''
    };
  }
}
