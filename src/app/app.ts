import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('calculator');

  


  displayValue : string = ''; // Shows input and result
  appendValue(value: string) {
    this.displayValue += value;
  }

  clear() {
    this.displayValue = '';
  }

  deleteLast() {
    this.displayValue = this.displayValue.slice(0, -1);
  }

  calculate() {
    try {
      // Use Function constructor instead of eval for slightly safer evaluation
      this.displayValue = Function(`"use strict"; return (${this.displayValue})`)().toString();
    } catch (e) {
      this.displayValue = 'Error';
    }
  }




}
