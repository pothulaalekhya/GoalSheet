import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SummaryResponse } from './summary/summary.model';

export interface Comment {
  id: number;
  author: string;
  content: string;
  timestamp: string;
}

export interface ReviewCommentPayload {
  childGoalId: number;
  employeeCode: string;
  commentedBy: string;
  comment: string;
  commentType: string;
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
  private comment = 'http://localhost:8080/api/goals';
  private goalApi = 'http://localhost:8080/api/v1/goals/submit';

  constructor(private http: HttpClient) {}

  getTicket(): Observable<Ticket> {
    return this.http.get<Ticket>(`${this.apiUrl}/ticket`);
  }

  getComments(employeeCode: string): Observable<Comment[]> {
    return this.http.get<Comment[]>(
      `${this.comment}/comment?employeeCode=${employeeCode}`,
    );
  }

  addComment(employeeCode: string, Comment: Comment): Observable<Comment> {
    return this.http.post<Comment>(
      `${this.comment}/comment?employeeCode=${employeeCode}`,
      Comment,
    );
  }

  updateComment(employeeCode: string, comment: Comment): Observable<Comment> {
    return this.http.put<Comment>(
      `${this.comment}/comment/${comment.id}?employeeCode=${employeeCode}`,
      comment,
    );
  }

  deleteComment(id: number, employeeCode: string): Observable<void> {
    return this.http.delete<void>(
      `${this.comment}/comment/${id}?employeeCode=${employeeCode}`,
    );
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

  getEmployeeGoals(employeeCode: string): Observable<SummaryResponse> {
    return this.http.get<SummaryResponse>(
      `${this.comment}/employee/${employeeCode}`,
    );
  }

  addReviewComment(
    employeeCode: string,
    payload: ReviewCommentPayload,
  ): Observable<any> {
    return this.http.post(
      `${this.comment}/comment?employeeCode=${employeeCode}`,
      payload,
    );
  }
}
