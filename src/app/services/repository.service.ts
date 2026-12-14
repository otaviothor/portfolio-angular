import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IRepository } from '../interfaces/repository.interface';

@Injectable({
  providedIn: 'root',
})
export class RepositoryService {
  private readonly githubUrl = 'https://api.github.com/users/otaviothor/repos';

  constructor(private http: HttpClient) {}

  getRepositories(): Observable<IRepository[]> {
    return this.http.get<IRepository[]>(`${this.githubUrl}?per_page=100&sort=created`);
  }
}
