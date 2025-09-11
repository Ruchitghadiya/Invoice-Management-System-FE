// Angular
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, FormArray, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDividerModule } from '@angular/material/divider';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

// Services
import { InvoiceService } from '../../services/invoice.service';

// Models
import { Invoice, CreateInvoiceRequest } from '../../models/invoice.model';

@Component({
  selector: 'app-invoice-form',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatDividerModule,
    MatProgressSpinnerModule
  ],
  templateUrl: 'invoice-form.component.html',
  styleUrl: 'invoice-form.component.scss'
})


export class InvoiceFormComponent implements OnInit {
  invoiceForm: FormGroup;
  isEditMode = false;
  invoiceId: number | null = null;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private invoiceService: InvoiceService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.invoiceForm = this.createForm();
  }

  ngOnInit() {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.invoiceId = +params['id'];
        this.loadInvoice();
      }
    });
  }

  createForm(): FormGroup {
    return this.fb.group({
      fromName: ['', Validators.required],
      fromAddress: ['', Validators.required],
      toName: ['', Validators.required],
      toAddress: ['', Validators.required],
      invoiceDate: ['', Validators.required],
      items: this.fb.array([
        this.createItemFormGroup()
      ])
    });
  }

  createItemFormGroup(): FormGroup {
    return this.fb.group({
      itemName: ['', Validators.required],
      quantity: [1, [Validators.required, Validators.min(1)]],
      rate: [0, [Validators.required, Validators.min(0.01)]]
    });
  }

  get itemsArray(): FormArray {
    return this.invoiceForm.get('items') as FormArray;
  }

  addItem() {
    this.itemsArray.push(this.createItemFormGroup());
  }

  removeItem(index: number) {
    if (this.itemsArray.length > 1) {
      this.itemsArray.removeAt(index);
    }
  }

  calculateItemTotal(index: number) {
    const item = this.itemsArray.at(index);
    const quantity = item.get('quantity')?.value || 0;
    const rate = item.get('rate')?.value || 0;
    return quantity * rate;
  }

  getItemTotal(index: number): number {
    return this.calculateItemTotal(index);
  }

  getTotalAmount(): number {
    let total = 0;
    for (let i = 0; i < this.itemsArray.length; i++) {
      total += this.getItemTotal(i);
    }
    return total;
  }

  loadInvoice() {
    if (this.invoiceId) {
      this.loading = true;
      this.invoiceService.getInvoice(this.invoiceId).subscribe({
        next: (invoice: Invoice) => {
          this.populateForm(invoice);
          this.loading = false;
        },
        error: (error) => {
          console.error('Error loading invoice:', error);
          this.loading = false;
        }
      });
    }
  }

  populateForm(invoice: Invoice) {
    this.invoiceForm.patchValue({
      fromName: invoice.fromName,
      fromAddress: invoice.fromAddress,
      toName: invoice.toName,
      toAddress: invoice.toAddress,
      invoiceDate: new Date(invoice.invoiceDate)
    });

    // Clear existing items
    while (this.itemsArray.length !== 0) {
      this.itemsArray.removeAt(0);
    }

    // Add invoice items
    invoice.items.forEach(item => {
      this.itemsArray.push(this.fb.group({
        id: item.id,
        itemName: [item.itemName, Validators.required],
        quantity: [item.quantity, [Validators.required, Validators.min(1)]],
        rate: [item.rate, [Validators.required, Validators.min(0.01)]]
      }));
    });
  }

  onSubmit() {
    if (this.invoiceForm.valid) {
      this.loading = true;
      const formValue = this.invoiceForm.value;
      
      const invoiceData: CreateInvoiceRequest = {
        fromName: formValue.fromName,
        fromAddress: formValue.fromAddress,
        toName: formValue.toName,
        toAddress: formValue.toAddress,
        invoiceDate: formValue.invoiceDate.toISOString().split('T')[0],
        items: formValue.items.map((item: any) => ({
          id: item?.id,
          itemName: item.itemName,
          quantity: item.quantity,
          rate: item.rate
        }))
      };

      const operation = this.isEditMode 
        ? this.invoiceService.updateInvoice(this.invoiceId!, invoiceData)
        : this.invoiceService.createInvoice(invoiceData);

      operation.subscribe({
        next: (invoice: Invoice) => {
          this.loading = false;
          this.router.navigate(['/invoices', invoice.id]);
        },
        error: (error) => {
          console.error('Error saving invoice:', error);
          this.loading = false;
          alert('Error saving invoice');
        }
      });
    }
  }
}

