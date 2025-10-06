import { Component } from '@angular/core';
import { CreateTicketComponent } from './create-ticket/create-ticket.component';

@Component({
  selector: 'app-tickets',
  standalone: true,
  imports: [CreateTicketComponent],
  templateUrl: './tickets.component.html',
  styleUrl: './tickets.component.css',
})
export class TicketsComponent {}
