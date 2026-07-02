import { Component } from '@angular/core';
import { Carousel } from '../../ui/carousel/carousel';
import { Accordion } from '../../ui/accordion/accordion';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [Carousel, Accordion],
  templateUrl: './home.html',
})
export class Home {}