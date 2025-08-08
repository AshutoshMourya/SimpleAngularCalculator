import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));


  
export class AppComponent {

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