import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { DAOArticleSpecification } from '@billing-models/article-specification.model';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ArticleSpecificationService {

  API_URL = environment.API_URL
  PATH_BILLING = environment.PATH_BILLING

  constructor(
    private httpCLient: HttpClient
  ) { }

  getByAll(typinv: number, status: string = 'Y'){
    let params = new HttpParams()
    params = params.set('typinv',typinv.toString())
    params = params.set('status',status)
    return this.httpCLient.get<DAOArticleSpecification>(`${this.API_URL}${this.PATH_BILLING}/article-specification/by-all`, { params })
  }

}

