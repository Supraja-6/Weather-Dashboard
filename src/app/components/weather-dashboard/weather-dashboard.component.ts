import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WeatherService } from '../../services/weather.service';
import { CurrentWeatherComponent } from '../current-weather/current-weather.component';
import { HourlyForecastComponent } from '../hourly-forecast/hourly-forecast.component';
import { DailyForecastComponent } from '../daily-forecast/daily-forecast.component';

@Component({
  selector: 'app-weather-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    CurrentWeatherComponent,
    HourlyForecastComponent,
    DailyForecastComponent
  ],
  templateUrl: './weather-dashboard.component.html',
  styleUrls: ['./weather-dashboard.component.scss']
})
export class WeatherDashboardComponent {

  country: string = 'IN';
  city: string = 'Bengaluru';

  weatherData: any;
  loading = false;
  errorMessage = '';
  recentCities: string[] = [];

  constructor(private weatherService: WeatherService) {}

  getWeather() {
    this.loading = true;
    this.errorMessage = '';

    this.weatherService.getWeatherByCity(this.city, this.country)
      .subscribe({
        next: (data) => {
          this.weatherData = data;
          this.loading = false;
          this.addToRecentCities(this.city);
        },
        error: () => {
          this.errorMessage = 'City not found';
          this.loading = false;
        }
      });
  }

  addToRecentCities(city: string) {
    if (!this.recentCities.includes(city)) {
      this.recentCities.push(city);
    }
  }

  selectRecentCity(city: string) {
    this.city = city;
    this.getWeather();
  }

  clearHistory() {
    this.recentCities = [];
  }
}