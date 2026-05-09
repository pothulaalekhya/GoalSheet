import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Comment {
  id: number;
  author: string;
  content: string;
  timestamp: string;
}

export interface GoalCard {
  id: number;
  title: string;
  author: string;
  description: string;
  timestamp: string;
}

export interface Ticket {
  id: string;
  title: string;
  type: string;
  status: string;
  assignee: string;
  priority: string;
  updated: string;
  details: string[];
}

export interface DbData {
  ticket: Ticket;
  comments: Comment[];
  goals: GoalCard[];
}

@Injectable({
  providedIn: 'root',
})
export class DataService {
  private apiUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  getTicket(): Observable<Ticket> {
    return this.http.get<Ticket>(`${this.apiUrl}/ticket`);
  }

  getComments(): Observable<Comment[]> {
    return this.http.get<Comment[]>(`${this.apiUrl}/comments`);
  }

  addComment(comment: Comment): Observable<Comment> {
    return this.http.post<Comment>(`${this.apiUrl}/comments`, comment);
  }

  updateComment(comment: Comment): Observable<Comment> {
    return this.http.put<Comment>(`${this.apiUrl}/comments/${comment.id}`, comment);
  }

  deleteComment(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/comments/${id}`);
  }

  getGoals(): Observable<GoalCard[]> {
    return this.http.get<GoalCard[]>(`${this.apiUrl}/goals`);
  }

  addGoal(goal: GoalCard): Observable<GoalCard> {
    return this.http.post<GoalCard>(`${this.apiUrl}/goals`, goal);
  }

  updateGoal(goal: GoalCard): Observable<GoalCard> {
    return this.http.put<GoalCard>(`${this.apiUrl}/goals/${goal.id}`, goal);
  }

  deleteGoal(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/goals/${id}`);
  }
}