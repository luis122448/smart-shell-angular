import { MyDate } from '@billing-utils/date';
import {Injectable, signal} from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { DAOBasicDocumentGeneric, DAOPrintDocumentGeneric, DAOSearchDocumentGeneric, DocumentInvoice, SearchDocumentGeneric, SearchFilterDocumentGeneric } from '@billing-models/document-invoice.model';
import { DocumentDetail } from '@billing-models/document-detail.model';
import { DocumentHeader } from '@billing-models/document-header.model';
import { ApiResponseObject } from '@billing-models/api-reponse.model';

@Injectable({
  providedIn: 'root'
})
export class DocumentInvoiceReceiptService {

  API_URL = environment.API_URL
  PATH_BILLING = environment.PATH_BILLING

  isStatusInvoiceReceipt = signal<'search' | 'register'>('search');
  isStatusInvoiceReceiptRegister = signal<boolean>(false);
  isStatusInvoiceReceiptRegisterDetail = signal<boolean>(false);
  isStatusInvoiceReceiptModify = signal<boolean>(false);
  isStatusInvoiceReceiptSave = signal<boolean>(false);

  setStatusInvoiceReceipt(data: 'search' | 'register') {
    this.isStatusInvoiceReceipt.set(data);
  }

  setStatusInvoiceReceiptRegister(data: boolean) {
    this.isStatusInvoiceReceiptRegister.set(data);
  }

  setStatusInvoiceReceiptRegisterDetail(data: boolean) {
    this.isStatusInvoiceReceiptRegisterDetail.set(data);
  }

  setStatusInvoiceReceiptModify(data: boolean) {
    this.isStatusInvoiceReceiptModify.set(data);
  }

  setStatusInvoiceReceiptSave(data: boolean) {
    this.isStatusInvoiceReceiptSave.set(data);
  }

  constructor(
    private httpClient: HttpClient
  ) { }

  getPageDocument(filter :SearchFilterDocumentGeneric, pageSize: number, pageIndex: number){
    let params = new HttpParams()
    params = params.set('typcomdoc',filter.typcomdoc)
    // Backend expects dd/MM/yyyy (form controls hold yyyy-MM-dd)
    params = params.set('startat',MyDate.isoToApiDate(filter.startat))
    params = params.set('finalat',MyDate.isoToApiDate(filter.finalat))
    params = params.set('sitcomdoc',filter.sitcomdoc)
    params = params.set('reacomdoc',filter.reacomdoc)
    params = params.set('codbranch',filter.codbranch ? filter.codbranch : '-1')
    params = params.set('codplaiss',filter.codplaiss ? filter.codplaiss : '-1')
    params = params.set('serie',filter.serie ? filter.serie : '-1')
    params = params.set('codcur',filter.codcur ? filter.codcur : '-1')
    params = params.set('codsel',filter.codsel ? filter.codsel : '-1')
    params = params.set('typpaycon',filter.typpaycon ? filter.typpaycon : '-1')
    params = params.set('codbuspar',filter.codbuspar ? filter.codbuspar : '-1')
    // Spring Pageable query parameters
    params = params.set('size',pageSize)
    params = params.set('page',pageIndex)
    return this.httpClient.get<DAOSearchDocumentGeneric>(`${this.API_URL}${this.PATH_BILLING}/document/invoice/search-page`, {params})
  }

  getPrintDocument(numint: number){
    let params = new HttpParams()
    params = params.set('numint',numint)
    return this.httpClient.get<DAOPrintDocumentGeneric>(`${this.API_URL}${this.PATH_BILLING}/document/invoice/print`, {params})
  }

  getByNumint(numint:number){
    let params = new HttpParams()
    params = params.set('numint',numint)
    return this.httpClient.get<ApiResponseObject<DocumentInvoice>>(`${this.API_URL}${this.PATH_BILLING}/document/invoice/by-numint`, {params})
  }

  postRegisterDocument(header: DocumentHeader, details: DocumentDetail[]){
    const invoiceRegister = {
      header: header,
      details: details
    }
    return this.httpClient.post<DAOBasicDocumentGeneric>(`${this.API_URL}${this.PATH_BILLING}/document/invoice/register`, invoiceRegister)
  }

  putModifyDocument(header: DocumentHeader, details: DocumentDetail[]){
    const invoiceRegister = {
      header: header,
      details: details
    }
    return this.httpClient.put<DAOBasicDocumentGeneric>(`${this.API_URL}${this.PATH_BILLING}/document/invoice/modify`, invoiceRegister)
  }

  putApprovedDocument(numint: number){
    let params = new HttpParams()
    params = params.set('numint',numint)
    return this.httpClient.put<DAOBasicDocumentGeneric>(`${this.API_URL}${this.PATH_BILLING}/document/invoice/approved`, null, {params})
  }

  putInAccountDocument(numint: number){
    let params = new HttpParams()
    params = params.set('numint',numint)
    return this.httpClient.put<DAOBasicDocumentGeneric>(`${this.API_URL}${this.PATH_BILLING}/document/invoice/on-account`, null, {params})
  }

  putCancelDocument(numint: number, commen: string){
    let params = new HttpParams()
    params = params.set('numint',numint)
    params = params.set('commen',commen)
    return this.httpClient.put<DAOBasicDocumentGeneric>(`${this.API_URL}${this.PATH_BILLING}/document/invoice/cancel`, null, {params})
  }

  putDeleteDocument(numint: number, commen: string){
    let params = new HttpParams()
    params = params.set('numint',numint)
    params = params.set('commen',commen)
    return this.httpClient.put<DAOBasicDocumentGeneric>(`${this.API_URL}${this.PATH_BILLING}/document/invoice/delete`, null, {params})
  }

}
