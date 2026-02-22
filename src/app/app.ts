import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ChartComponent } from './chart/chart';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ChartComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class AppComponent {
  protected readonly title = signal('chart-project');

  chartOptions = {
    type: 'pie', // 🔁 change to 'pie' or 'column' to test
    title: 'Sales Report',
    series: [
      { name: 'Jan', value: 20, color: '#1976d2' },
      { name: 'Feb', value: 40, color: '#ef5350' },
      { name: 'Mar', value: 35, color: '#ffb300' },
      { name: 'Apr', value: 60, color: '#66bb6a' },
      { name: 'May', value: 80, color: '#ab47bc' }
    ]
  };
}
