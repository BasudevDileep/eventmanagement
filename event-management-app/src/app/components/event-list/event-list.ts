import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatChipsModule } from '@angular/material/chips';
import { EventService } from '../../services/event';
import { Event } from '../../models/event.model';
import { Observable, combineLatest, map, startWith } from 'rxjs';
import { EventFilterPipe } from '../../pipes/event-filter.pipe';
import { HighlightEventDirective } from '../../directives/highlight-event.directive';

@Component({
  selector: 'app-event-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatInputModule,
    MatSelectModule,
    MatFormFieldModule,
    MatChipsModule,
    EventFilterPipe,
    HighlightEventDirective
  ],
  templateUrl: './event-list.html',
  styleUrls: ['./event-list.css']
})
export class EventListComponent implements OnInit {
  events$: Observable<Event[]>;
  categories$: Observable<string[]>;
  
  searchTerm: string = '';
  selectedCategory: string = 'All';

  constructor(private eventService: EventService) {
    this.events$ = this.eventService.getEvents();
    this.categories$ = this.eventService.getCategories().pipe(
      map(cats => ['All', ...cats])
    );
  }

  ngOnInit(): void {}
}
