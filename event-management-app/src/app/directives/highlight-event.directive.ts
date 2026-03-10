import { Directive, ElementRef, Input, OnInit, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appHighlightEvent]',
  standalone: true
})
export class HighlightEventDirective implements OnInit {
  @Input() appHighlightEvent: 'featured' | 'sold-out' | undefined;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnInit(): void {
    if (this.appHighlightEvent === 'featured') {
      this.renderer.setStyle(this.el.nativeElement, 'border-left', '8px solid #ffd700');
      this.renderer.setStyle(this.el.nativeElement, 'background-color', 'rgba(255, 215, 0, 0.05)');
    } else if (this.appHighlightEvent === 'sold-out') {
      this.renderer.setStyle(this.el.nativeElement, 'opacity', '0.7');
      this.renderer.setStyle(this.el.nativeElement, 'filter', 'grayscale(0.5)');
    }
  }
}
