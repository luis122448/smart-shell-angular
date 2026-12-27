import { DIALOG_DATA, Dialog, DialogRef } from '@angular/cdk/dialog';
import { Component, Inject } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { faFileInvoice } from '@fortawesome/free-solid-svg-icons';
import { Seller } from '@billing-models/vendedor.mode';
import { SellerService } from '@billing-services/vendedor.service';
import { MatSnackBarSuccessConfig } from '@billing-utils/constants';
import { MyDate } from '@billing-utils/date';
import { DialogErrorAlertComponent } from '@shared/components/dialog-error-alert/dialog-error-alert.component';
import { MatsnackbarSuccessComponent } from '@shared/components/matsnackbar-success/matsnackbar-success.component';

interface DialogData {
  seller: Seller | null;
  isNewSeller: boolean;
}

@Component({
  selector: 'app-dialog-crud-seller',
  templateUrl: './dialog-crud-seller.component.html',
  styleUrls: ['./dialog-crud-seller.component.scss'],
})
export class DialogCrudSellerComponent {
  faFileInvoice = faFileInvoice;
  selectedTab = new FormControl();
  formCrudSeller!: FormGroup;
  isNewSeller = true;

  private buildForm() {
    this.formCrudSeller = this.formBuilder.group({
      codsel: ['', [Validators.required, Validators.pattern(/^\S*$/)]],
      abrevi: ['', [Validators.required]],
      descri: ['', [Validators.required]],
      apepat: ['', []],
      apemat: ['', []],
      nombre: ['', []],
      addres: ['', []],
      telefo: ['', []],
      email: ['', [Validators.email]],
      observ: ['', []],
      commen: ['', []],
      status: ['Y', []],
      createby: [{ value: '', disabled: true }, []],
      updateby: [{ value: '', disabled: true }, []],
      createat: [{ value: '', disabled: true }, []],
      updateat: [{ value: '', disabled: true }, []],
    });
  }

  constructor(
    private sellerService: SellerService,
    private formBuilder: FormBuilder,
    private dialog: Dialog,
    private dialogRef: DialogRef,
    private matSnackBar: MatSnackBar,
    @Inject(DIALOG_DATA) data: DialogData
  ) {
    this.buildForm();
    this.isNewSeller = data?.isNewSeller ?? true;
    if (!this.isNewSeller && data?.seller) {
      this.formCrudSeller.patchValue({ ...data.seller });
      this.codsel?.disable();
    }
  }

  isInputInvalid(fieldName: string): boolean {
    const field = this.formCrudSeller.get(fieldName);
    return field ? field.invalid && field.touched : true;
  }

  formatDate(date: number[] | Date | null): String {
    return MyDate.convertToCustomStringLong(date);
  }

  saveSeller() {
    if (this.formCrudSeller.invalid) {
      this.formCrudSeller.markAllAsTouched();
      this.dialog.open(DialogErrorAlertComponent, {
        width: '400px',
        data: { no_required_fields: 'S' },
      });
      return;
    }
    // getRawValue(): codsel is disabled when editing; audit fields are read-only
    const { createby, updateby, createat, updateat, ...raw } =
      this.formCrudSeller.getRawValue();
    const seller = raw as Seller;
    const request$ = this.isNewSeller
      ? this.sellerService.postSave({
          ...seller,
          registdate: MyDate.toLocalISODate(),
        })
      : this.sellerService.putUpdate(seller);
    request$.subscribe({
      next: (data) => {
        if (data.status <= 0) {
          this.dialog.open(DialogErrorAlertComponent, {
            width: '400px',
            data: data,
          });
        } else {
          this.matSnackBar.openFromComponent(
            MatsnackbarSuccessComponent,
            MatSnackBarSuccessConfig
          );
          this.dialogRef.close(data);
        }
      },
    });
  }

  closeDialog() {
    this.dialogRef.close();
  }

  get codsel() {
    return this.formCrudSeller.get('codsel');
  }
  get createby() {
    return this.formCrudSeller.get('createby');
  }
  get updateby() {
    return this.formCrudSeller.get('updateby');
  }
  get createat() {
    return this.formCrudSeller.get('createat');
  }
  get updateat() {
    return this.formCrudSeller.get('updateat');
  }
}
