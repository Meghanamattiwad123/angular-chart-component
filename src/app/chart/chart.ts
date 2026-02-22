import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-chart',
  imports: [CommonModule],
  templateUrl: './chart.html',
  styleUrl: './chart.scss',
})
export class ChartComponent {
  @Input() chartOptions: any;

  /* ================= PIE ================= */

  getPieGradient(): string {
    if (!this.chartOptions?.series?.length) return '';

    const total = this.chartOptions.series.reduce(
      (sum: number, s: any) => sum + s.value,
      0
    );

    let current = 0;

    const parts = this.chartOptions.series.map((s: any) => {
      const start = (current / total) * 360;
      current += s.value;
      const end = (current / total) * 360;
      return `${s.color || '#1976d2'} ${start}deg ${end}deg`;
    });

    return `conic-gradient(${parts.join(',')})`;
  }

  /* ================= LINE ================= */

  getXPosition(index: number): number {
    if (!this.chartOptions?.series?.length) return 0;
    const max = this.chartOptions.series.length - 1;
    if (max === 0) return 50;
    return (index / max) * 100;
  }

  getYPosition(value: number): number {
    return 100 - value;
  }

  get linePoints(): string {
    if (!this.chartOptions?.series?.length) return '';

    const max = this.chartOptions.series.length - 1;

    return this.chartOptions.series
      .map((item: any, index: number) => {
        const x = max === 0 ? 50 : (index / max) * 100;
        const y = 100 - item.value;
        return `${x},${y}`;
      })
      .join(' ');
  }
}
