import { Component, OnInit } from '@angular/core';
import { WidgetsService } from '../../services/widgets.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

// Material imports
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatGridListModule } from '@angular/material/grid-list';

@Component({
  selector: 'app-widgets',
  standalone: true,
  imports: [
    FormsModule, 
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
    MatIconModule,
    MatToolbarModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,
    MatGridListModule
  ],
  templateUrl: './widgets.component.html',
  styleUrl: './widgets.component.css'
})
export class WidgetsComponent implements OnInit {

  widgets: any[] = [];
  location: string = '';
  errorMessage: string = '';

  constructor(private widgetsService: WidgetsService) {}

  ngOnInit() {
    this.loadWidgets();
  }

  loadWidgets() {
    this.widgetsService.getWidgets().subscribe(data => {
      this.widgets = data;
    });
  }

  createWidget() {
    if (this.location.trim() === '') {
      this.errorMessage = 'Please enter a city name';
      this.clearErrorMessage();
      return;
    }
    this.widgetsService.createWidget(this.location).subscribe({
      next: () => {
        this.loadWidgets();
        this.location = '';
        this.errorMessage = '';
      },
      error: (err) => {
        this.errorMessage = `City "${this.location}" not found. Please check the spelling and try again.`;
        this.clearErrorMessage();
      }
    });
  }

  private clearErrorMessage() {
    setTimeout(() => {
      this.errorMessage = '';
    }, 4000);
  }
  deleteWidget(widgetId: string) {
    this.widgetsService.deleteWidget(widgetId).subscribe({
      next: () => {
        this.loadWidgets();
      },
      error: (err) => {
        this.errorMessage = 'Error deleting widget: ' + err.message;
      }
    });
  } 

}
