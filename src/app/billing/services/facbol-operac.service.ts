import { skipErrorDialog, toApiError } from '@billing-utils/http-error';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { DocumentHeader, DTODocumentHeader } from '../models/document-header.model';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class FacbolOperacService {

  API_URL = environment.API_URL
  PATH_BILLING = environment.PATH_BILLING
  constructor(
    private httpClient: HttpClient
  ) { }

  postSaveCab(data: DocumentHeader){
    return this.httpClient.post<DTODocumentHeader>(`${this.API_URL}${this.PATH_BILLING}/doccab`, data, { context: skipErrorDialog() })
    .pipe(toApiError({ object: null }))
  }
}
