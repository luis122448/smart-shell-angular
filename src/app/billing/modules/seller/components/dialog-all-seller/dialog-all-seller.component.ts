import { DataSource } from '@angular/cdk/collections';
import { Dialog, DialogRef } from '@angular/cdk/dialog';
import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Seller } from '@billing-models/vendedor.mode';
import { SellerService } from '@billing-services/vendedor.service';
import { MatSnackBarSuccessConfig } from '@billing-utils/constants';
import { DialogDeleteQuestionComponent } from '@shared/components/dialog-delete-question/dialog-delete-question.component';
import { DialogErrorAlertComponent } from '@shared/components/dialog-error-alert/dialog-error-alert.component';
import { MatsnackbarSuccessComponent } from '@shared/components/matsnackbar-success/matsnackbar-success.component';
import { BehaviorSubject, Observable } from 'rxjs';
import { DefaultValuesService } from 'src/app/auth/services/default-values.service';
import { DialogCrudSellerComponent } from '../dialog-crud-seller/dialog-crud-seller.component';

@Component({
  selector: 'app-dialog-all-seller',
  templateUrl: './dialog-all-seller.component.html',
  styleUrls: ['./dialog-all-seller.component.scss'],
})
export class DialogAllSellerComponent implements OnInit {
  dataSourceSeller = new DataSourceSeller();
  displayedColumns: string[] = ['codsel', 'descri', 'abrevi', 'operac'];
  totalElements = 0;
  pageSize = 25;

  constructor(
    private sellerService: SellerService,
    private defaultValuesService: DefaultValuesService,
    private dialog: Dialog,
    private dialogRef: DialogRef,
    private matSnackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.searchSeller();
  }

  searchSeller() {
    this.sellerService.getAll().subscribe({
      next: (data) => {
        this.dataSourceSeller.getInit(data.list ?? []);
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
          // Keep the cached seller list (used by the document registration screens) in sync
          this.defaultValuesService.setLocalStorageValue(
            'sellers',
            (data.list ?? [])
              .filter((item) => item.status === 'Y')
              .map((item) => ({
                codsel: item.codsel,
                abrevi: item.abrevi,
                descri: item.descri,
              }))
          );
        }
        this.totalElements = this.dataSourceSeller.getCount();
      },
    });
  }

  crudSeller(row: Seller | null) {
    this.dialog
      .open(DialogCrudSellerComponent, {
        data: {
          seller: row,
          isNewSeller: row ? false : true,
        },
      })
      .closed.subscribe(() => this.searchSeller());
  }

  deleteSeller(row: Seller) {
    const dialogRef = this.dialog.open<boolean>(DialogDeleteQuestionComponent, {
      width: '400px',
      data: {
        status: 0,
        message: `Are you sure to delete seller ${row.codsel} - ${row.descri} ? This action is not reversible`,
      },
    });
    dialogRef.closed.subscribe({
      next: (data) => {
        if (data) {
          this.sellerService.delDelete(row.codsel).subscribe({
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
                this.searchSeller();
              }
            },
          });
        }
      },
    });
  }

  closeDialog(row: Seller | null) {
    this.dialogRef.close();
  }
}

export class DataSourceSeller extends DataSource<Seller> {
  data = new BehaviorSubject<Seller[]>([]);

  connect(): Observable<Seller[]> {
    return this.data;
  }

  disconnect() {}

  getInit(data: Seller[]) {
    this.data.next(data);
  }

  getCount() {
    return this.data.getValue().length;
  }
}
