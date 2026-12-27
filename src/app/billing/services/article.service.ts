import { skipErrorDialog, toApiError } from '@billing-utils/http-error';
import { Injectable } from '@angular/core';
import { HttpClient, HttpContext, HttpParams } from '@angular/common/http';
import { SKIP_ERROR_DIALOG } from 'src/app/interceptors/error.interceptor';
import { Article, DAOArticle, DTOArticle, PAGEArticle } from '../models/article.model';
import { environment } from 'src/environments/environment';
import { ApiResponseByte, ApiResponsePage } from "@billing-models/api-reponse.model";

@Injectable({
  providedIn: 'root'
})
export class ArticleService {

  API_URL = environment.API_URL
  PATH_BILLING = environment.PATH_BILLING

  constructor(
    private httpCLient: HttpClient
  ) { }

  isAvailable(codart: string){
    let params = new HttpParams();
    params = params.set('codart',codart);
    // The backend answers 400 when the code already exists; the caller (async validator) handles it
    const context = new HttpContext().set(SKIP_ERROR_DIALOG, true);
    return this.httpCLient.get<DTOArticle>(`${this.API_URL}${this.PATH_BILLING}/article/is-available`,{ params, context })
  }

  getByExport(typinv: number){
    let params = new HttpParams()
    params = params.set('typinv',typinv.toString())
    return this.httpCLient.get<ApiResponseByte>(`${this.API_URL}${this.PATH_BILLING}/article/by-export`, { params })
  }

  getArticleCodart(codart : string){
    let params = new HttpParams();
    params = params.set('name',codart);
    return this.httpCLient.get<DAOArticle>(`${this.API_URL}${this.PATH_BILLING}/article/by-name`,{ params });
  }

  getArticleDescri(descri: string){
    let params = new HttpParams();
    params = params.set('name',descri);
    return this.httpCLient.get<DAOArticle>(`${this.API_URL}${this.PATH_BILLING}/article/by-name`,{ params });
  }

  getByName(name: string){
    let params = new HttpParams();
    params = params.set('name',name);
    return this.httpCLient.get<DAOArticle>(`${this.API_URL}${this.PATH_BILLING}/article/by-name`,{ params });
  }

  getByPage(typinv:number, codart: string, descri: string, status: boolean, pageSize: number = 25, pageIndex: number = 0){
    let params = new HttpParams()
    params = params.set('typinv',typinv.toString())
    params = params.set('codart',codart)
    params = params.set('descri',descri)
    if (!status) {
      params = params.set('status','Y')
    }
    params = params.set('size',pageSize.toString())
    params = params.set('page',pageIndex.toString())
    return this.httpCLient.get<ApiResponsePage<Article>>(`${this.API_URL}${this.PATH_BILLING}/article/by-page`,{ params })
  }

  getById(codart: string){
    let params = new HttpParams().set('codart', codart);
    return this.httpCLient.get<DTOArticle>(`${this.API_URL}${this.PATH_BILLING}/article/by-id`, { params, context: skipErrorDialog() })
    .pipe(toApiError({ object: null }))
  }

  postSave(data: Article){
    return this.httpCLient.post<DTOArticle>(`${this.API_URL}${this.PATH_BILLING}/article`, data, { context: skipErrorDialog() })
    .pipe(toApiError({ object: null }))
  }

  postByImport(typinv: number, file: File) {
    const formData = new FormData();
    formData.append('typinv', typinv.toString());
    formData.append('archive', file, file.name);

    return this.httpCLient.post<ApiResponseByte>(`${this.API_URL}${this.PATH_BILLING}/article/by-import`,formData);
  }

  putUpdate(codart: string,data: Article){
    // Backend: PUT /article with the full DTO (codart travels in the body)
    return this.httpCLient.put<DTOArticle>(`${this.API_URL}${this.PATH_BILLING}/article`, { ...data, codart }, { context: skipErrorDialog() })
    .pipe(toApiError({ object: null }))
  }

  delDelete(codart: string){
    let params = new HttpParams().set('codart', codart);
    return this.httpCLient.delete<DTOArticle>(`${this.API_URL}${this.PATH_BILLING}/article`, { params, context: skipErrorDialog() })
    .pipe(toApiError({ object: null }))
  }

  putUndelete(codart: string){
    // No dedicated endpoint: the backend update copies only non-null properties,
    // so a partial PUT /article re-activates the article.
    return this.httpCLient.put<DTOArticle>(`${this.API_URL}${this.PATH_BILLING}/article`, { codart, status: 'Y' }, { context: skipErrorDialog() })
    .pipe(toApiError({ object: null }))
  }

}
