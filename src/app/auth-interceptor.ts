import {HttpErrorResponse, HttpInterceptorFn, HttpStatusCode} from '@angular/common/http';
import {inject} from '@angular/core';
import {AuthService} from './services/auth.service';
import {catchError, throwError} from 'rxjs';
import {Router} from '@angular/router';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const autnService = inject(AuthService);
  const router = inject(Router);
  const token = autnService.tokenSubject.value;
  const authReq = token ?
    req.clone({
      setHeaders: {
        Authorization: token
      }
    }) : req;

  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.error instanceof ErrorEvent) {
        console.error('Сетевая ошибка:', error.error.message);
        router.navigate(['/errors', 'network']);
      } else {
        console.error(`Ошибка сервера [${error.status}]:`, error.message);

        if (error.status === HttpStatusCode.Unauthorized) {
          autnService.logout();
          router.navigate(['/'], {replaceUrl: true});
          return throwError(() => error);
        }

        switch (error.status) {
          case HttpStatusCode.NotFound:
            router.navigate(['/errors', '404']);
            break;
          case HttpStatusCode.InternalServerError:
            router.navigate(['/errors', '500']);
            break;
          default:
            router.navigate(['/errors', 'generic']);
            break;
        }
      }
      return throwError(() => error);
    })
  )

};
