// Angular
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatSortModule, Sort } from '@angular/material/sort';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

// Services
import { InvoiceService } from '../../services/invoice.service';

// Models
import { Invoice, InvoiceListResponse } from '../../models/invoice.model';

@Component({
  selector: 'app-invoice-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatInputModule,
    MatFormFieldModule,
    MatPaginatorModule,
    MatSortModule,
    MatCardModule,
    MatProgressSpinnerModule
  ],
  templateUrl: 'invoice-list.component.html',
  styleUrl: 'invoice-list.component.scss'
})

export class InvoiceListComponent implements OnInit {
  invoices: Invoice[] = [];
  displayedColumns: string[] = ['invoiceNumber', 'invoiceDate', 'fromName', 'toName', 'totalAmount', 'actions'];
  
  // Pagination
  currentPage = 1;
  pageSize = 10;
  total = 0;
  
  // Sorting
  sortBy = 'invoiceDate';
  sortOrder: 'ASC' | 'DESC' = 'DESC';
  
  // Search
  searchTerm = '';
  searchTimeout: any;
  
  loading = false;

  constructor(private invoiceService: InvoiceService) {}

  ngOnInit() {
    this.loadInvoices();
  }

  loadInvoices() {
    this.loading = true;
    this.invoiceService.getInvoices(
      this.currentPage,
      this.pageSize,
      this.sortBy,
      this.sortOrder,
      this.searchTerm || undefined
    ).subscribe({
      next: (response: InvoiceListResponse) => {
        this.invoices = response.invoices;
        this.total = response.total;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading invoices:', error);
        this.loading = false;
      }
    });
  }

  onPageChange(event: PageEvent) {
    this.currentPage = event.pageIndex + 1;
    this.pageSize = event.pageSize;
    this.loadInvoices();
  }

  onSort(sort: Sort) {
    this.sortBy = sort.active;
    this.sortOrder = sort.direction === 'asc' ? 'ASC' : 'DESC';
    this.loadInvoices();
  }

  onSearch() {
    if (this.searchTimeout) {
      clearTimeout(this.searchTimeout);
    }
    
    this.searchTimeout = setTimeout(() => {
      this.currentPage = 1;
      this.loadInvoices();
    }, 300);
  }

  deleteInvoice(id: number) {
    if (confirm('Are you sure you want to delete this invoice?')) {
      this.invoiceService.deleteInvoice(id).subscribe({
        next: () => {
          this.loadInvoices();
        },
        error: (error) => {
          console.error('Error deleting invoice:', error);
          alert('Error deleting invoice');
        }
      });
    }
  }
}

