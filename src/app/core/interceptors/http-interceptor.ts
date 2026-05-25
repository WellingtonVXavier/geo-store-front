import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';

export const httpInterceptor: HttpInterceptorFn = (req, next) => {

  const token = localStorage.getItem('token');

  const clonedRequest = req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`
    }
  });

  return next(clonedRequest).pipe(
    catchError((error: HttpErrorResponse) => {

      console.error('Erro na requisição', error);

      if (error.status === 401) {
        console.error('Usuário não autorizado');
      }

      if (error.status === 500) {
        console.error('Erro interno servidor');
      }

      return throwError(() => error);
    })
  );
};