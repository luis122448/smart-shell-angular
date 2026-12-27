import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { DAOSeller, DTOSeller, Seller } from '../models/vendedor.mode';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class SellerService {

  API_URL = environment.API_URL
  PATH_BILLING = environment.PATH_BILLING

  constructor(
    private httpCLient: HttpClient
  ) { }

  getAll(status: string = ''){
    let params = new HttpParams()
    if (status) {
      params = params.set('status', status)
    }
    return this.httpCLient.get<DAOSeller>(`${this.API_URL}${this.PATH_BILLING}/seller/by-all`, { params });
  }

  getById(codsel: string){
    let params = new HttpParams().set('codsel', codsel)
    return this.httpCLient.get<DTOSeller>(`${this.API_URL}${this.PATH_BILLING}/seller/by-id`, { params });
  }

  postSave(data: Seller){
    return this.httpCLient.post<DTOSeller>(`${this.API_URL}${this.PATH_BILLING}/seller`, data);
  }

  putUpdate(data: Seller){
    return this.httpCLient.put<DTOSeller>(`${this.API_URL}${this.PATH_BILLING}/seller`, data);
  }

  delDelete(codsel: string){
    let params = new HttpParams().set('codsel', codsel)
    return this.httpCLient.delete<DTOSeller>(`${this.API_URL}${this.PATH_BILLING}/seller`, { params });
  }

}
