import {Component, OnInit, ViewChild} from '@angular/core';
import {CustomersService} from '../../services/customers.service';
import {MatTableModule} from '@angular/material/table';
import {CommonModule} from '@angular/common';
import {ReactiveFormsModule, FormControl, FormsModule} from '@angular/forms';
import {debounceTime, distinctUntilChanged} from 'rxjs';
import {MatPaginator, MatPaginatorIntl, PageEvent} from '@angular/material/paginator';
import {CustomPaginatorService} from '../../services/custom-paginator.service';
import {MatDialog, MatDialogModule} from '@angular/material/dialog';
import {DialogPush} from '../dialog-push/dialog-push';
import {MatCheckboxModule} from '@angular/material/checkbox';
import {Customer} from '../../models/models';

@Component({
  standalone: true,
  selector: 'app-customers-list',
  imports: [CommonModule, MatTableModule, ReactiveFormsModule, MatPaginator, MatDialogModule, MatCheckboxModule, FormsModule],
  templateUrl: './customers-list.html',
  styleUrl: './customers-list.scss',
  providers: [{provide: MatPaginatorIntl, useClass: CustomPaginatorService}]
})
export class CustomersList implements OnInit{
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  public name: string = 'Имя';
  public role: string = 'Администратор';
  public customerList: Customer[] = [];
  public filteredCustomerList: Customer[] = [];
  public displayedColumns: string[] = [
    'id',
    'device',
    'template',
    'barcode',
    'first_name',
    'last_name',
    'phone',
    'discount',
    'bonus',
    'summ',
    'summ_all',
    'link',
    'created_at'
  ];

  public searchControl = new FormControl('');
  public loading: boolean = true;

  public length: number = 1000;
  public pageSize: number = 11;
  public pageIndex: number = 0;

  public activeTab: string = 'tab2';
  public selectedCustomerIdList: number[] = [];
  public selectAllChecked: boolean = false;

  constructor(private customersService: CustomersService, private dialog: MatDialog) {
  }

  ngOnInit() {
    this.getCustomers();
    this.searchControl.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged()
    ).subscribe((id) => {
      if (id) {
        this.customersService.getCustomerById(id).subscribe(resp => {
          this.filteredCustomerList = resp ? [resp] : [];
          this.loading = false;
        })
      } else {
        this.filteredCustomerList = this.customerList;
        this.loading = false;
        return;
      }
    })
  }

  getCustomers() {
    const offset = this.pageIndex * this.pageSize;
    const limit = this.pageSize;

    this.customersService.getCustomers(limit.toString(), offset.toString()).subscribe({
      next: (resp) => {
        this.customerList = resp.passes;
        this.length = resp.meta.size;
        this.filteredCustomerList = this.customerList;
        this.loading = false;
      },
      error: (error) => {
        console.log(error);
        this.loading = false;
      }
    })
  }

  selectTab(tab: string) {
    this.activeTab = tab;
  }

  isActive(tab: string): boolean {
    return this.activeTab === tab;
  }

  onPageChange(event: PageEvent) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.getCustomers();
  }

  openDialogPush() {
    if (this.selectedCustomerIdList.length > 0) {
      this.dialog.open(DialogPush, {
        width: '655px',
        height: '800px',
        panelClass: 'dialog-push',
        autoFocus: false,
        data: this.selectedCustomerIdList
      });
    } else {
      alert("Выберите хоть одного клиента!")
    }

  }

  get isIndeterminate(): boolean {
    return this.selectedCustomerIdList.length > 0 && this.selectedCustomerIdList.length < this.customerList.length;
  }

  toggleSelection(id: number): void {
    const idx = this.selectedCustomerIdList.indexOf(id);
    if (idx === -1) {
      this.selectedCustomerIdList.push(id);
    } else {
      this.selectedCustomerIdList.splice(idx, 1);
    }
    this.updateSelectAllState();
  }

  toggleAll(): void {
    if (this.selectAllChecked) {
      this.selectedCustomerIdList = this.customerList.map(item => item.user_id);
    } else {
      this.selectedCustomerIdList = [];
    }
  }

  private updateSelectAllState(): void {
    this.selectAllChecked = this.selectedCustomerIdList.length === this.customerList.length;

    if (this.selectedCustomerIdList.length > 0 && this.selectedCustomerIdList.length < this.customerList.length) {
      this.selectAllChecked = false;
    }
  }


}
