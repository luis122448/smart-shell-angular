import { skipErrorDialog, toApiError } from '@billing-utils/http-error';
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { BusinessPartner, DAOBusinessPartner, DTOBusinessPartner, PAGEBusinessPartner, DTOIntcomCondicionPago, IntcomCondicionPago, DAOIntcomCondicionPagoView } from '../models/business-partner.model';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class BusinessPartnerService {

  API_URL = environment.API_URL
  PATH_BILLING = environment.PATH_BILLING
  PATH_BUSINESS_PARTNER = environment.PATH_BUSINESS_PARTNER

  constructor(
    private httpCLient: HttpClient
  ) { }

  getByLike(codbuspar : string, busnam: string, status : string = 'Y'){
    // Backend has no /by-like; /by-page is the search endpoint
    let params = new HttpParams();
    params = params.set('codbuspar',codbuspar)
    params = params.set('busnam',busnam)
    params = params.set('status',status)
    return this.httpCLient.get<PAGEBusinessPartner>(`${this.API_URL}${this.PATH_BILLING}${this.PATH_BUSINESS_PARTNER}/by-page`,{ params })
  }

  getByPage(typbuspar:number, codbuspar: string, busnam: string, status: boolean, pageSize: number = 25,pageIndex: number = 0){
    let params = new HttpParams()
    params = params.set('typbuspar',typbuspar.toString())
    params = params.set('codbuspar',codbuspar)
    params = params.set('busnam',busnam)
    if (!status) {
      params = params.set('status','Y')
    }
    params = params.set('size',pageSize.toString())
    params = params.set('page',pageIndex.toString())
    return this.httpCLient.get<PAGEBusinessPartner>(`${this.API_URL}${this.PATH_BILLING}${this.PATH_BUSINESS_PARTNER}/by-page`,{ params })
  }

  getById(codbuspar: string): Observable<DTOBusinessPartner>{
    return this.httpCLient.get<DTOBusinessPartner>(`${this.API_URL}${this.PATH_BILLING}${this.PATH_BUSINESS_PARTNER}/${codbuspar}`, { context: skipErrorDialog() })
    .pipe(toApiError({ object: null }))
  }

  postSave(data: BusinessPartner): Observable<DTOBusinessPartner>{
    return this.httpCLient.post<DTOBusinessPartner>(`${this.API_URL}${this.PATH_BILLING}${this.PATH_BUSINESS_PARTNER}`,data, { context: skipErrorDialog() })
    .pipe(toApiError({ object: null }))
  }

  putUpdate(codbuspar: string, data: BusinessPartner): Observable<DTOBusinessPartner>{
    return this.httpCLient.put<DTOBusinessPartner>(`${this.API_URL}${this.PATH_BILLING}${this.PATH_BUSINESS_PARTNER}`,{ ...data, codbuspar }, { context: skipErrorDialog() })
    .pipe(toApiError({ object: null }))
  }

  delDelete(codbuspar: string): Observable<DTOBusinessPartner>{
    let params = new HttpParams().set('codbuspar', codbuspar)
    return this.httpCLient.delete<DTOBusinessPartner>(`${this.API_URL}${this.PATH_BILLING}${this.PATH_BUSINESS_PARTNER}`, { params, context: skipErrorDialog() })
    .pipe(toApiError({ object: null }))
  }

  putUndelete(codbuspar: string): Observable<DTOBusinessPartner>{
    // No dedicated endpoint: backend update copies only non-null properties
    return this.httpCLient.put<DTOBusinessPartner>(`${this.API_URL}${this.PATH_BILLING}${this.PATH_BUSINESS_PARTNER}`,{ codbuspar, status: 'Y' }, { context: skipErrorDialog() })
    .pipe(toApiError({ object: null }))
  }

  // Relacionado con la Condicion de Pago
  getByCodintcomCondicionPago(codbuspar: string){
    let params = new HttpParams().set('codbuspar',codbuspar)
    return this.httpCLient.get<DAOIntcomCondicionPagoView>(`${this.API_URL}${this.PATH_BILLING}${this.PATH_BUSINESS_PARTNER}/typpaycon`,{ params, context: skipErrorDialog() })
    .pipe(toApiError({ list: [] }))
  }

  postSaveCondicionPago(data: IntcomCondicionPago): Observable<DTOIntcomCondicionPago>{
    return this.httpCLient.post<DTOIntcomCondicionPago>(`${this.API_URL}${this.PATH_BILLING}${this.PATH_BUSINESS_PARTNER}/typpaycon`,data, { context: skipErrorDialog() })
    .pipe(toApiError({ object: null }))
  }

  delDeleteCondicionPago(codbuspar: string,typpaycon: number): Observable<DTOIntcomCondicionPago>{
    let params = new HttpParams()
    params = params.set('codbuspar',codbuspar)
    params = params.set('typpaycon',typpaycon)
    return this.httpCLient.delete<DTOIntcomCondicionPago>(`${this.API_URL}${this.PATH_BILLING}${this.PATH_BUSINESS_PARTNER}/typpaycon`,{ params, context: skipErrorDialog() })
    .pipe(toApiError({ object: null }))
  }

}
