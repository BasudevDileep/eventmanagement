import { Pipe, PipeTransform } from '@angular/core';
import { Event } from '../models/event.model';

@Pipe({
  name: 'eventFilter',
  standalone: true
})
export class EventFilterPipe implements PipeTransform {
  transform(
    events: Event[] | null,
    searchTerm: string = '',
    category: string = 'All',
    maxPrice: number | null = null,
    fromDate: string = ''
  ): Event[] {
    if (!events) return [];
    
    const normalizedMaxPrice = maxPrice ?? Number.POSITIVE_INFINITY;
    const normalizedFromDate = fromDate ? new Date(fromDate) : null;

    return events.filter(event => {
      const matchesSearch = !searchTerm || 
        event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = !category || category === 'All' || event.category === category;
      const matchesPrice = event.price <= normalizedMaxPrice;
      const matchesFromDate = !normalizedFromDate || event.date >= normalizedFromDate;
      
      return matchesSearch && matchesCategory && matchesPrice && matchesFromDate;
    });
  }
}
