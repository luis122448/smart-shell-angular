import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpErrorResponse,
  HttpContextToken,
  HttpResponse
} from '@angular/common/http';
import { Observable, catchError, of } from 'rxjs';
import { Dialog } from '@angular/cdk/dialog';
import { DialogErrorAlertComponent } from '@shared/components/dialog-error-alert/dialog-error-alert.component';

// Requests that handle their own errors (e.g. async form validators, services that map
// errors into a {status <= 0} response shown by the component) opt out of the global error dialog
export const SKIP_ERROR_DIALOG = new HttpContextToken<boolean>(() => false);

// The backend answers HTTP 404 {status:-2, message:'No records match your search.'} when a search is empty.
export function isNoRecordsFound(request: HttpRequest<unknown>, err: HttpErrorResponse): boolean {
  return (
    request.method === 'GET' &&
    err.status === 404 &&
    !!err.error &&
    typeof err.error === 'object' &&
    err.error.status === -2
  );
}

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {

  constructor(
    private dialog: Dialog
  ) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    return next.handle(request).pipe(
      catchError((err: HttpErrorResponse) => {
        if (isNoRecordsFound(request, err)) {
          const body = err.error;
          // Empty list / page: answer as an empty, successful result so the
          // caller simply shows an empty table (no error dialog)
          if ('list' in body || 'page' in body) {
            const emptyBody: any = { ...body, status: 1 };
            if ('list' in body) {
              emptyBody.list = [];
            }
            if ('page' in body) {
              emptyBody.page = {
                content: [],
                totalElements: 0,
                totalPages: 0,
                number: 0,
                size: 0,
                numberOfElements: 0,
                first: true,
                last: true,
                empty: true,
              };
            }
            return of(new HttpResponse({ status: 200, body: emptyBody, url: err.url ?? undefined }));
          }
          // Single object not found: no global dialog, the caller decides
          throw err;
        }
        if (request.context.get(SKIP_ERROR_DIALOG)) {
          throw err;
        }
        this.dialog.open(DialogErrorAlertComponent, {
          width: '400px',
          data: err.error && typeof err.error === 'object' ? err.error : { status: -3, message: err.message },
        });
        throw err;
      }
    ));
  }
}
