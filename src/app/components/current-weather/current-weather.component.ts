import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-current-weather',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './current-weather.component.html',
  styleUrls: ['./current-weather.component.scss']
})
export class CurrentWeatherComponent {

  @Input() weather: any;
  @Input() location: any;

  getWeatherIconUrl(icon: string) {
  return "https://openweathermap.org/img/wn/" + icon + "@2x.png";
}
}