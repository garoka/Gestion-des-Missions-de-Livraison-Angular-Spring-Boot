import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';

@Injectable()
export class HttpInterceptorService implements HttpInterceptor {

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const token = localStorage.getItem('access_token');

    const isPublicEndpoint = req.url.includes('/api/user/login') || req.url.includes('/api/user/add');

    const authReq = (token && !isPublicEndpoint)
      ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
      : req;

    console.log('🌐 Requête HTTP:', req.method, req.url, token && !isPublicEndpoint ? '(avec Keycloak token)' : '(sans token)');

    return next.handle(authReq).pipe(
      tap(event => {
        // ✅ Vérifier les réponses réussies
        if (event instanceof HttpResponse) {
          console.log('✅ Succès:', req.method, req.url, event.status);
          console.log('📦 Réponse:', event.body);
        }
      }),
      // ✅ Gérer les VRAIS erreurs HTTP
      catchError((error: HttpErrorResponse) => {
        console.error('❌ Erreur HTTP:', req.url, error.status, error.message);
        console.error('Détails:', error.error);
        return throwError(() => error);
      })
    );
  }
}