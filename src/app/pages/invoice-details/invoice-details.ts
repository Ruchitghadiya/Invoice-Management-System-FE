// Angular
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTableModule } from '@angular/material/table';

// Services
import { InvoiceService } from '../../services/invoice.service';

// Models
import { Invoice } from '../../models/invoice.model';

@Component({
  selector: 'app-invoice-details',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatDividerModule,
    MatProgressSpinnerModule,
    MatTableModule
  ],
  templateUrl: 'invoice-details.html',
  styleUrl: 'invoice-details.scss'
})
export class InvoiceDetailsComponent implements OnInit {
  invoice: Invoice | null = null;
  loading = false;
  displayedColumns: string[] = ['itemName', 'quantity', 'rate', 'total'];

  constructor(
    private invoiceService: InvoiceService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      const id = +params['id'];
      if (id) {
        this.loadInvoice(id);
      }
    });
  }

  loadInvoice(id: number) {
    this.loading = true;
    this.invoiceService.getInvoice(id).subscribe({
      next: (invoice: Invoice) => {
        this.invoice = invoice;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading invoice:', error);
        this.loading = false;
      }
    });
  }

  deleteInvoice() {
    if (this.invoice && confirm('Are you sure you want to delete this invoice?')) {
      this.invoiceService.deleteInvoice(this.invoice.id!).subscribe({
        next: () => {
          this.router.navigate(['/invoices']);
        },
        error: (error) => {
          console.error('Error deleting invoice:', error);
          alert('Error deleting invoice');
        }
      });
    }
  }
}

