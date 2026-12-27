import { AbstractControl, ValidationErrors, ValidatorFn } from "@angular/forms";
import { ArticleService } from "@billing-services/article.service";
import { catchError, map, switchMap } from 'rxjs/operators';
import { of, timer } from 'rxjs';

export class MyValidators{

  static NotZeroValidator(control: AbstractControl): ValidationErrors | null {
    return control.value === 0 ? { NotZeroValidator: true } : null
  }

  static NotNullValidatorTwo(input1: string, input2: string): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const c_input1 = control.get(input1)?.value
      const c_input2 = control.get(input2)?.value
      return (c_input1 && c_input1.length > 4) || (c_input2 && c_input2.length > 4) ? null : { NotNullValidatorTwo: true }
    }
  }

  static AvailableCodartArticle(service: ArticleService){
    // Attached to the 'codart' control itself, so read control.value (control.get('codart') is null here)
    return (control: AbstractControl) => {
      const codart = control.value
      if (!codart) {
        return of(null)
      }
      return timer(400).pipe(
        switchMap(() => service.isAvailable(codart)),
        // status 1 => code is free. The backend answers HTTP 400 (ID_EXISTS) when the code is taken.
        // Any other failure is not treated as "taken": the save itself rejects duplicates.
        map((): ValidationErrors | null => null),
        catchError((err) => of(err?.status === 400 ? { not_available: true } : null))
      )
    }
  }

}

export const decimalExchangeRate = '^\d*(?:.\d{0,4})?$';
