import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WidgetsService {

  constructor(private http: HttpClient) { }

   getWidgets(): Observable<any[]> {
      return this.http.get<any[]>('http://localhost:5000/widgets'); 
  }

  createWidget(location: string): Observable<any> {
    return this.http.post<any>('http://localhost:5000/widgets', { location });
  }
  deleteWidget(widgetId: string): Observable<any> {
    return this.http.delete<any>(`http://localhost:5000/widgets/${widgetId}`);
  }
}