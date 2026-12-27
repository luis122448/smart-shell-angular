import { HttpContext, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, of } from 'rxjs';
import { SKIP_ERROR_DIALOG } from 'src/app/interceptors/error.interceptor';

// For services whose callers already show an error dialog when status <= 0:
// skip the global dialog so one error opens exactly one dialog.
export function skipErrorDialog(): HttpContext {
  return new HttpContext().set(SKIP_ERROR_DIALOG, true);
}

// Maps an HTTP error into the usual {status <= 0, message} response, keeping the
// backend message (instead of the generic "Http failure response ...").
export function toApiError<T>(extra: Record<string, any> = { object: null }) {
  return catchError<T, Observable<T>>((error: HttpErrorResponse) => {
    const body = error?.error && typeof error.error === 'object' ? error.error : null;
    const status = body && typeof body.status === 'number' && body.status <= 0 ? body.status : -3;
    return of({
      ...extra,
      status,
      message: body?.message || error?.message || 'AN UNKNOWN ERROR HAS OCCURRED',
      logMessage: body?.logMessage || error?.message,
    } as unknown as T);
  });
}
