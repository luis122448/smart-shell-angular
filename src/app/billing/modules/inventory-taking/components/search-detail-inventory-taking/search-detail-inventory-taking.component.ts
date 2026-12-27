import { closePendingPdfWindow, openPendingPdfWindow, showPdfInWindow } from '@billing-utils/pdf-window';
import { Component, EventEmitter, Output } from "@angular/core";
import { PageEvent } from "@angular/material/paginator";
import { Dialog } from "@angular/cdk/dialog";
import { DatePipe } from "@angular/common";
import { MatSnackBar } from "@angular/material/snack-bar";
import { GlobalStatusService } from "@billing-services/global-status.service";
import { DocumentTransactionService } from "@billing-services/document-transaction.service";
import { Clipboard } from "@angular/cdk/clipboard";
import { DialogErrorAlertComponent } from "@shared/components/dialog-error-alert/dialog-error-alert.component";
import { MatsnackbarSuccessComponent } from "@shared/components/matsnackbar-success/matsnackbar-success.component";
import { MatSnackBarSuccessConfig } from "@billing-utils/constants";
import {
  DialogAllDocumentTransactionComponent
} from "@billing-components/dialog-all-document-transaction/dialog-all-document-transaction.component";
import { SearchDocumentGeneric } from "@billing-models/document-invoice.model";
import {
  DialogQuestionCommentComponent
} from "@shared/components/dialog-question-comment/dialog-question-comment.component";
import { MyDate } from "@billing-utils/date";
import {
  DialogQuestionComment
} from "@billing-module-invoice-receipt/components/search-detail-invoice-receipt/search-detail-invoice-receipt.component";
import { faBan, faBuildingColumns, faEnvelope, faPrint, faRectangleList, faFilePen, faList, faXmark } from "@fortawesome/free-solid-svg-icons";
import {
  DataSourceSearchDocumentInventoryTaking
} from "@billing-module-inventory-taking/components/search-inventory-taking/search-inventory-taking.component";
import { DocumentInventoryTakingService } from "@billing-services/document-inventory-taking.service";

@Component({
  selector: 'app-search-detail-inventory-taking',
  templateUrl: './search-detail-inventory-taking.component.html',
  styleUrls: ['./search-detail-inventory-taking.component.scss']
})
export class SearchDetailInventoryTakingComponent {
  @Output() pageEvent = new EventEmitter<PageEvent>();
  @Output() modifyDocument = new EventEmitter<number>();
  faRectangleList = faRectangleList;
  faPrint = faPrint;
  faXmark = faXmark;
  faEnvelope = faEnvelope;
  faBuildingColumns = faBuildingColumns;
  faBan = faBan;
  faFilePen = faFilePen;
  faList = faList;
  get totalElements() {
    return this.dataSourceSearchDocument.totalElements;
  }
  get pageSize() {
    return this.dataSourceSearchDocument.pageSize;
  }
  get pageIndex() {
    return this.dataSourceSearchDocument.pageIndex;
  }
  displayedColumns = [
    'action',
    'numint',
    'document',
    'destypcomdoc',
    'dessitcomdoc',
    'registdate',
    'desreacomdoc',
    'codbuspar',
    'busnam',
    'desplaiss',
    'codcur',
    'dessel',
    'destyppaycon',
    'impsaleprice',
    'imptotal',
  ];
  dataSourceSearchDocument = DataSourceSearchDocumentInventoryTaking.getInstance();

  constructor(
    private dialog: Dialog,
    private datePipe: DatePipe,
    private matSnackBar: MatSnackBar,
    private documentInventoryTakingService: DocumentInventoryTakingService,
    private globalStatusService: GlobalStatusService,
    private documentTransactionService: DocumentTransactionService,
    private clipboard: Clipboard
  ) {}

  byPageEvent(e: PageEvent) {
    this.pageEvent.emit(e);
    // Ask the search form to load the requested page with the last filter
    this.dataSourceSearchDocument.requestPage(e.pageIndex);
  }

  onOpenOverlay(numint: number) {
    this.dataSourceSearchDocument.onChangeOpen(numint,true);
  }

  onPrint(numint: number) {
    // Open the tab now (still inside the click) so the browser does not block it as a popup
    const pdfWindow = openPendingPdfWindow();
    this.documentInventoryTakingService.getPrintDocument(numint).subscribe({
      next: (data) => {
        if (data.status <= 0) {
          closePendingPdfWindow(pdfWindow);
          this.dialog.open(DialogErrorAlertComponent, {
            width: '400px',
            data: data,
          });
        } else {
          this.matSnackBar.openFromComponent(
            MatsnackbarSuccessComponent,
            MatSnackBarSuccessConfig
          );
          this.openArchive(data.bytes, data.format, pdfWindow); // PDF ( BASE64 )
          this.dataSourceSearchDocument.onChangeOpen(numint,false);
        }
      },
      error: () => closePendingPdfWindow(pdfWindow),
    });
  }

  onEdit(numint: number) {
    this.dataSourceSearchDocument.onChangeOpen(numint,false);
    this.modifyDocument.emit(numint);
  }

  openArchive(base64Data: string, format: string, pdfWindow: Window | null = null): void {
    showPdfInWindow(pdfWindow, base64Data);
  }

  onViewTransactions(numint: number) {
    this.documentTransactionService.getByNumint(numint).subscribe({
      next: (data) => {
        if (data.status <= 0) {
          this.dialog.open(DialogErrorAlertComponent, {
            width: '400px',
            data: data,
          });
        } else {
          this.dialog.open(DialogAllDocumentTransactionComponent, {
            data: {
              listDocumentTransaction: data.list,
            },
          });
        }
      },
      complete: () => {
        this.dataSourceSearchDocument.onChangeOpen(numint,false);
      },
    });
  }

  onSentKardex(numint: number) {
    this.documentInventoryTakingService.putSentKardexDocument(numint).subscribe({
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
          this.dataSourceSearchDocument.onChangeSituacion(numint, 2,'In Kardex');
        }
      },
      complete: () => {
        this.dataSourceSearchDocument.onChangeOpen(numint,false);
      },
    });
  }

  onCancel(numint: number, row: SearchDocumentGeneric) {
    const dialogRef = this.dialog.open<DialogQuestionComment>(
      DialogQuestionCommentComponent,
      {
        width: '400px',
        data: {
          status: 1,
          message: `Are you sure to cancel the document ${row.serie} - ${row.numdoc}?`,
        },
      }
    );
    dialogRef.closed.subscribe((data) => {
      if (data && data.status) {
        this.documentInventoryTakingService
          .putCancelDocument(numint, data.commen)
          .subscribe({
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
                this.dataSourceSearchDocument.onChangeSituacion(numint, 4,'Canceled');
                this.dataSourceSearchDocument.onChangeOpen(numint,false);
              }
            }
          });
      }
    });
  }

  onClose(numint: number) {
    this.dataSourceSearchDocument.onChangeOpen(numint,false);
  }

  copyToClipboard(value: string){
    this.clipboard.copy(value);
  }

  formatDate(date: number[]): String {
    const aux: Date = MyDate.convertToCustomDateShort(date);
    // Si la registdate recibida es Valida ... ( Asincronismo )
    if (aux instanceof Date && !isNaN(aux.getTime())) {
      return this.datePipe.transform(aux, 'dd/MM/yy') || '';
    }
    return '';
  }
}
