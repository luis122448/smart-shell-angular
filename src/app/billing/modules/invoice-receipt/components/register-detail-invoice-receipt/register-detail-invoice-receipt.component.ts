import { ChangeDetectorRef, Component, Input, OnInit, SimpleChanges } from '@angular/core';
import { DocumentDetail } from '@billing-models/document-detail.model';
import { Dialog, DialogRef } from '@angular/cdk/dialog';
import { DialogGetArticleComponent } from '@billing-module-inventory-article/pages/dialog-get-article/dialog-get-article.component';
import {
  FormBuilder,
  Validators,
  FormGroup,
  FormArray,
  FormControl,
} from '@angular/forms';
import {
  faMagnifyingGlass,
  faXmark,
  faPenToSquare,
} from '@fortawesome/free-solid-svg-icons';
import { Article } from '@billing-models/article.model';
import {
  DataSourceDocumentDetail,
  DataSourceDocumentHeader,
} from '../../../../data/datasource-facbol.service';
import { BehaviorSubject, Observable, catchError, map, of, tap } from 'rxjs';
import { ListPriceService } from '@billing-services/list-price.service';
import { convertPriceToDocumentCurrency } from '@billing-utils/function';
import { DialogErrorAlertComponent } from '@shared/components/dialog-error-alert/dialog-error-alert.component';
import { DocumentInvoice } from '@billing-models/document-invoice.model';
import { DocumentInvoiceReceiptService } from "@billing-services/document-invoice-receipt.service";


@Component({
  selector: 'app-register-detail-invoice-receipt',
  templateUrl: './register-detail-invoice-receipt.component.html',
  styleUrls: ['./register-detail-invoice-receipt.component.scss'],
})
export class RegisterDetailInvoiceReceiptComponent {
  @Input() isNewDocument = false;
  @Input() isEditDocumentValue : DocumentInvoice | undefined = undefined
  @Input() isCalculateDocument = false;
  formDetailDocument!: FormGroup;
  dataHeaderSource = DataSourceDocumentHeader.getInstance();
  dataDetailSource = DataSourceDocumentDetail.getInstance();
  dataDetail = new BehaviorSubject<FormGroup[]>([]);

  displayedColumns: string[] = ['numite', 'typinv','codart','desart','quantity','price','subtotal','operac'];
  faMagnifyingGlass = faMagnifyingGlass;
  faPenToSquare = faPenToSquare;
  faXmark = faXmark;

  // Var
  codlistprice: number = 0;
  private listPriceCurrency = new Map<number, string>();
  private inPreCalculate = false;

  private buildForm() {
    // Clear Form
    this.dataDetail = new BehaviorSubject<FormGroup[]>([]);
    this.dataDetailSource.delReset();
    // Init Form
    this.formDetailDocument = this.formBuilder.group({
      detailDocument: this.formBuilder.array([]),
    });
    const detailForm : FormGroup = this.formBuilder.group({
      numite: [{ value: 0, disabled: false }, [Validators.required]],
      typinv: [{ value: '', disabled: false }, [Validators.required]],
      codart: [{ value: '', disabled: false }, [Validators.required]],
      desart: [{ value: '', disabled: false }, [Validators.required]],
      etiqueta: [{ value: '', disabled: true }, []],
      quantity: [{ value: 0, disabled: true }, [Validators.required]],
      price: [{ value: 0.00.toFixed(2), disabled: true }, [Validators.required]],
    });
    this.detailDocument.push(detailForm);
    this.dataDetail.next([detailForm]);
  }

  constructor(
    private dialog: Dialog,
    private formBuilder: FormBuilder,
    private changeDetectorRef: ChangeDetectorRef,
    private documentInvoiceReceiptService: DocumentInvoiceReceiptService,
    private listPriceService: ListPriceService,
  ) {
    this.buildForm();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['isNewDocument'] && changes['isNewDocument'].currentValue === true) {
      this.buildForm();
    }
    if (changes['isEditDocumentValue'] && changes['isEditDocumentValue'].currentValue !== undefined) {
      this.buildForm();
      const dataDetailDocument = changes['isEditDocumentValue'].currentValue.details;
      for (let i = 0; i < dataDetailDocument.length; i++) {
        this.addItem(dataDetailDocument[i]);
      }
    }
    if(changes['isCalculateDocument'] && changes['isCalculateDocument'].currentValue === true){
      if(this.detailDocument.controls.length <= 1){
        this.dialog.open(DialogErrorAlertComponent, {
          width: '400px',
          data: {
            status: -1,
            message : `Add at least one article to the document before saving.` }
        });
        this.documentInvoiceReceiptService.setStatusInvoiceReceiptRegisterDetail(false);
        return;
      }
      // (a `return` inside forEach does not stop the validation, use find instead)
      // getRawValue(): a disabled price control is skipped by Angular validation, so
      // check the values that will actually be saved (quantity > 0 and price > 0)
      const invalidRow = this.detailDocument.controls.find((row) => {
        const raw = (row as FormGroup).getRawValue();
        return (
          raw.numite > 0 &&
          (row.invalid || !(Number(raw.quantity) > 0) || !(Number(raw.price) > 0))
        );
      });
      const invalidItem = this.dataDetailSource
        .get()
        .find(
          (item) =>
            item.numite > 0 &&
            (!(Number(item.quantity) > 0) || !(Number(item.price) > 0))
        );
      if (invalidRow || invalidItem) {
        const codart = invalidRow
          ? (invalidRow as FormGroup).getRawValue().codart
          : invalidItem?.codart;
        this.dialog.open(DialogErrorAlertComponent, {
          width: '400px',
          data: {
            status: -1,
            message : `Article ${codart}: enter a quantity and a price greater than 0.` }
        });
        this.documentInvoiceReceiptService.setStatusInvoiceReceiptRegisterDetail(false);
        return;
      }
      this.documentInvoiceReceiptService.setStatusInvoiceReceiptRegisterDetail(true);
    }
  }

  isInputInvalid(fieldName: string): boolean {
    const field = this.detailDocument.get(fieldName);
    return field ? field.invalid && field.touched : true;
  }

  addItem(row: DocumentDetail) {
    const detailForm = this.formBuilder.group({
      numite: [{ value: row.numite, disabled: false }, [Validators.required]],
      typinv: [{ value: row.typinv, disabled: false }, [Validators.required]],
      codart: [{ value: row.codart, disabled: false }, [Validators.required]],
      desart: [{ value: row.desart, disabled: false }, [Validators.required]],
      etiqueta: [
        { value: row.etiqueta, disabled: false },
        [Validators.required],
      ],
      quantity: [
        { value: row.quantity, disabled: false },
        [Validators.required, Validators.min(1)],
      ],
      price: [{ value: row.price.toFixed(2), disabled: ( row.modprice === 'Y' ? false : true ) }, [Validators.required, Validators.min(0.01)]]
    });
    this.detailDocument.push(detailForm);
    this.dataDetail.next(this.detailDocument.controls as FormGroup[]);
    this.dataDetailSource.getPush({
      numite: row.numite,
      typinv: row.typinv,
      desinv: row.desinv,
      codart: row.codart,
      desart: row.desart,
      etiqueta: row.etiqueta,
      quantity: row.quantity,
      stock: row.stock,
      price: row.price
    });
    this.preCalculate(row, row.price, false);
    this.changeDetectorRef.detectChanges();
  }

  deleteItem(row: DocumentDetail) {
    this.detailDocument.removeAt(row.numite);
    this.dataDetail.next(this.detailDocument.controls as FormGroup[]);
    this.dataDetailSource.getDelete(row.numite);
  }

  // Opening a dialog moves the focus into it (autofocus / mainTable.focus()) while Angular
  // is checking the view; the blur would then mark the input as touched *after* it was
  // checked (NG0100 on 'ng-untouched'). Blur it first, inside the event handler.
  private releaseFocus() {
    const active = document.activeElement as HTMLElement | null;
    if (active && typeof active.blur === 'function') {
      active.blur();
    }
  }

  openDialogGetArticleByCodart(item: DocumentDetail) {
    this.releaseFocus();
    if (item.codart.length < 3) {
      this.dialog.open(DialogErrorAlertComponent, {
        width: '400px',
        data: { minimum_length:3 }
      })
      return;
    }
    const dataHeader = this.dataHeaderSource.get();
    this.codlistprice = dataHeader.codlistprice ?? 1;
    const dialogRefArticle = this.dialog.open<Article>(
      DialogGetArticleComponent,
      {
        data: {
          codart: this.detailDocument.value[0]?.codart ?? '%',
          codlistprice: this.codlistprice,
        },
      }
    );
    item.codart = '';
    dialogRefArticle.closed.subscribe((data) => {
      if (data) {
        this.addArticle(data);
      }
    });
  }

  openDialogGetArticleByDesart(item: DocumentDetail) {
    this.releaseFocus();
    if (item.desart && item.desart.length < 3) {
      this.dialog.open(DialogErrorAlertComponent, {
        width: '400px',
        data: { minimum_length:3 }
      })
      return;
    }
    const dataHeader = this.dataHeaderSource.get();
    this.codlistprice = dataHeader.codlistprice ?? 1;
    const dialogRefArticle = this.dialog.open<Article>(
      DialogGetArticleComponent,
      {
        data: {
          desart: this.detailDocument.value[0]?.desart ?? '%',
          codlistprice: this.codlistprice,
        },
      }
    );
    item.codart = '';
    dialogRefArticle.closed.subscribe((data) => {
      if (data) {
        this.addArticle(data);
      }
    });
  }

  // Adds the selected article converting its price-list price into the document currency
  addArticle(data: Article) {
    const header = this.dataHeaderSource.get();
    const listPrice = Number(data.price ?? 0);
    const codlistprice = this.codlistprice || 1;
    this.getListPriceCurrency(codlistprice).subscribe((listCurrency) => {
      const price = convertPriceToDocumentCurrency(
        listPrice,
        listCurrency,
        header.codcur,
        header.exchangerate
      );
      if (price === null) {
        this.dialog.open(DialogErrorAlertComponent, {
          width: '400px',
          data: {
            status: -3,
            message: `There is no exchange rate to convert the price list (${listCurrency}) to ${header.codcur}. Register it in Exchange Rate and try again.`,
          },
        });
        return;
      }
      const nextNumite: number = this.dataDetailSource.getLastNumite() + 1;
      this.addItem({
        numite: nextNumite,
        typinv: data.typinv,
        desinv: data.desinv,
        codart: data.codart,
        desart: data.descri,
        etiqueta: 0,
        quantity: 1,
        stock: data.stock ?? 0,
        price: parseFloat(price.toFixed(2)),
        moddesc: data.moddesc ?? 'N',
        // Without a price in the list the user must type it
        modprice: price > 0 ? data.modprice ?? 'N' : 'Y',
      });
    });
  }

  private getListPriceCurrency(codlistprice: number): Observable<string | null> {
    if (this.listPriceCurrency.has(codlistprice)) {
      return of(this.listPriceCurrency.get(codlistprice) ?? null);
    }
    return this.listPriceService.getById(codlistprice).pipe(
      map((data) => data?.object?.codcur ?? null),
      tap((codcur) => {
        if (codcur) {
          this.listPriceCurrency.set(codlistprice, codcur);
        }
      }),
      catchError(() => of(null))
    );
  }

  openDialogGetEtiqueta() {}

  preCalculate(row: DocumentDetail, price: number, fromUserInput: boolean = true) {
    // blur() below can fire a native (change) event that re-enters this method
    if (this.inPreCalculate) {
      return;
    }
    this.inPreCalculate = true;
    try {
      if (fromUserInput) {
        this.releaseFocus();
      }
      this.doPreCalculate(row, price, fromUserInput);
    } finally {
      this.inPreCalculate = false;
    }
  }

  private doPreCalculate(row: DocumentDetail, price: number, fromUserInput: boolean) {
    // Quantity and price must be positive: reject the input instead of showing negative totals
    const current = this.dataDetailSource.getNumite(row.numite);
    const group = this.detailDocument.controls.find(
      (control) => control.value.numite === row.numite
    ) as FormGroup | undefined;
    if (fromUserInput && row.quantity !== undefined && !(Number(row.quantity) > 0)) {
      group?.get('quantity')?.setValue(current.quantity > 0 ? current.quantity : 1);
      this.dialog.open(DialogErrorAlertComponent, {
        width: '400px',
        data: { status: -1, message: `Article ${current.codart}: the quantity must be greater than 0.` },
      });
      return;
    }
    if (fromUserInput && price !== undefined && price !== null && String(price) !== '' && !(Number(price) > 0)) {
      group?.get('price')?.setValue(Number(current.price ?? 0).toFixed(2));
      this.dialog.open(DialogErrorAlertComponent, {
        width: '400px',
        data: { status: -1, message: `Article ${current.codart}: the price must be greater than 0.` },
      });
      return;
    }
    const updateRow: DocumentDetail = {
      numite: row.numite,
      typinv: row.typinv,
      codart: row.codart,
      etiqueta: row.etiqueta,
      quantity: row.quantity,
      price: row.price || price,
    };
    this.dataDetailSource.putPreCalculate(updateRow.numite, updateRow);
    this.dataDetailSource.getCalculateImport(updateRow.numite);
  }

  get detailDocument(): FormArray {
    return this.formDetailDocument.controls['detailDocument'] as FormArray;
  }

}
