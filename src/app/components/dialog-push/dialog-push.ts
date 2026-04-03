import {Component, Inject, LOCALE_ID} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialog, MatDialogModule} from '@angular/material/dialog';
import {FormsModule} from '@angular/forms';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {MatFormFieldModule} from '@angular/material/form-field';
import {CommonModule, DatePipe, formatDate} from '@angular/common';
import {MatNativeDateModule} from '@angular/material/core';
import {MatInputModule} from '@angular/material/input';
import {CustomersService} from '../../services/customers.service';
import {Push} from '../../models/models';


@Component({
  standalone: true,
  selector: 'app-dialog-push',
  imports: [MatDialogModule, CommonModule, FormsModule, MatDatepickerModule, MatNativeDateModule, MatFormFieldModule, MatInputModule],
  templateUrl: './dialog-push.html',
  styleUrl: './dialog-push.scss',
  providers: [
    MatDatepickerModule,
    MatNativeDateModule,
    DatePipe
  ]
})
export class DialogPush {
  public messageText: string = '';
  public showDatepicker: boolean = false;
  public now: boolean = true;
  public selectedDate: Date | null = null;
  public minDate = new Date();
  public isShowText: boolean = false;

  constructor(private dialog: MatDialog,
              @Inject(MAT_DIALOG_DATA) public data: number[],
              private customersService: CustomersService,
              private datePipe: DatePipe,
              @Inject(LOCALE_ID) private locale: string) {
  }

  closeDialog() {
    this.dialog.closeAll();
  }

  onSelectChange(event: Event): void {
    const selectElement = event.target as HTMLSelectElement;
    this.showDatepicker = selectElement.value === 'showDatepicker';
    this.now = selectElement.value === 'now';
  }

  formatDateForRequest(date: Date | null) {
    const dateTransform = this.datePipe.transform(date, 'dd.MM.yyyy');
    if (dateTransform) {
      const [day, month, year] = dateTransform.split('.').map(Number);
      const date = new Date(year, month - 1, day, 0, 0, 0, 0);
      return formatDate(date, 'yyyy-MM-dd\'T\'HH:mm:ss.SSS\'Z\'', this.locale);
    } else {
      return null;
    }
  }

  onInput() {
    this.isShowText = this.messageText.trim() === '';
  }

  sendPush() {
    if (this.messageText.length == 0) {
      this.isShowText = true;
      return;
    } else {
      const message: Push = {
        user_id: this.data.join(', '),
        date_start: this.now ? null : this.formatDateForRequest(this.selectedDate),
        push_message: this.messageText
      }

      this.customersService.sendPush(message).subscribe({
        next: value => this.closeDialog(),
        error: err => console.log(err)
      })
    }
  }

}
