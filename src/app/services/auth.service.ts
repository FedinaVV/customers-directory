import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {BehaviorSubject} from 'rxjs';
import {Router} from '@angular/router';


@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrlToken = 'https://api.teyca.ru/test-auth-only';
  tokenSubject = new BehaviorSubject<string | null>(localStorage.getItem('authToken') || null);

  constructor(private http: HttpClient, private router: Router) {
  }

  login(login: string, password: string) {
    return this.http.post<{ auth_token: string }>(this.apiUrlToken, {
      login: login,
      password: password
    }).subscribe(resp => {
      const tokenExpiration = new Date().getTime() + 2 * 3600 * 1000;
      localStorage.setItem('authToken', resp.auth_token);
      localStorage.setItem('tokenExpiration', tokenExpiration.toString());
      this.tokenSubject.next(resp.auth_token);
      this.router.navigate(['/customers']);
    });
  }

  logout(): void {
    localStorage.removeItem('authToken');
    localStorage.removeItem('tokenExpiration');
  }

  isAuthenticated(): boolean {
    const token = localStorage.getItem('authToken');
    const expiration = localStorage.getItem('tokenExpiration');
    if (!token || !expiration) return false;
    return new Date().getTime() < parseInt(expiration, 10);
  }

}
