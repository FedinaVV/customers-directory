import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {AuthService} from './auth.service';
import {Push} from '../models/models';

@Injectable({
  providedIn: 'root',
})
export class CustomersService {
  private apiUrl = 'https://api.teyca.ru/v1';

  constructor(private http: HttpClient, private authService: AuthService) {}

  getCustomers(limit: string, offset: string) {
    return this.http.get<any>(`${this.apiUrl}/${this.authService.tokenSubject.value}/passes?limit=${limit}&offset=${offset}`);
  }

  getCustomerById(id: string) {
    return this.http.get<any>(`${this.apiUrl}/${this.authService.tokenSubject.value}/passes/userid/${id}`);
  }

  sendPush(message: Push) {
    return this.http.post<any>(`${this.apiUrl}/${this.authService.tokenSubject.value}/message/push`, {
      user_id: message.user_id,
      date_start: message.date_start,
      push_message: message.push_message
    });
  }
}
