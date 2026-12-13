import { AuthenticationService } from '../services/authentication.service';
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Trip } from '../models/trip';
import { TripDataService } from '../services/trip-data.service';

@Component({
  selector: 'app-trip-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './trip-card.component.html',
  styleUrl: './trip-card.component.css'
})
export class TripCardComponent {
  @Input() trip!: Trip;
  @Output() tripDeleted = new EventEmitter<string>();

  public isLoggedIn(): boolean {
    return this.authenticationService.isLoggedIn();
  }

  constructor(
    private authenticationService: AuthenticationService,
    private router: Router,
    private tripDataService: TripDataService
  ) {}

  public editTrip(trip: Trip): void {
    localStorage.setItem('tripCode', trip.code);
    this.router.navigate(['edit-trip']);
  }

  public deleteTrip(trip: Trip): void {
    if (confirm('Delete ' + trip.name + '?')) {
      this.tripDataService.deleteTrip(trip.code).subscribe({
        next: () => {
          this.tripDeleted.emit(trip.code);
        },
        error: (error) => {
          console.error(error);
          alert('Unable to delete trip.');
        }
      });
    }
  }
}
