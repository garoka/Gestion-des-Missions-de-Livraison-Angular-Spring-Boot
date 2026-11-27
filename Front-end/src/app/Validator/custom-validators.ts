// validators/custom-validators.ts
import { AbstractControl, ValidationErrors, ValidatorFn, AsyncValidatorFn } from '@angular/forms';
import { Observable, map, catchError, of } from 'rxjs';

// Validateur : lettres uniquement (accents inclus, espaces et tirets autorisés pour noms composés)
export function lettersOnlyValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) return null;
    const valid = /^[a-zA-ZÀ-ÿ\s-]+$/.test(control.value);
    return valid ? null : { lettersOnly: true };
  };
}

// Validateur : exactement N chiffres
export function exactDigitsValidator(length: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) return null;
    const valid = new RegExp(`^\\d{${length}}$`).test(control.value);
    return valid ? null : { exactDigits: { requiredLength: length } };
  };
}

// Validateur asynchrone : CIN déjà utilisé par un autre chauffeur
export function cinUniqueValidator(
  checkCinFn: (cin: string) => Observable<boolean>,
  currentId?: number
): AsyncValidatorFn {
  return (control: AbstractControl): Observable<ValidationErrors | null> => {
    if (!control.value) return of(null);

    return checkCinFn(control.value).pipe(
      map((exists: boolean) => (exists ? { cinTaken: true } : null)),
      catchError(() => of(null))
    );
  };
}