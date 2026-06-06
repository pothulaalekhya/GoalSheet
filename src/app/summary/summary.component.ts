import { Component, OnInit } from '@angular/core';
import { SummaryResponse } from './summary.model';
import { DataService, ReviewCommentPayload } from '../data.service';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-summary',
  templateUrl: './summary.component.html',
  styleUrls: ['./summary.component.scss'],
})
export class SummaryComponent implements OnInit {
  summaryData: any;
  parentGoal: any;

  showReviewPopup = false;
  selectedGoal: any = null;
  reviewComment = '';

  constructor(
    private dataService: DataService,
    private http: HttpClient,
    private authService: AuthService,
  ) {}

  ngOnInit(): void {
    const employeeCode = localStorage.getItem('employeeCode') || 'EMP001';

    this.dataService.getEmployeeGoals(employeeCode).subscribe({
      next: (response: any) => {
        console.log(response);

        this.summaryData = response;

        if (response.parentGoals?.length > 0) {
          this.parentGoal = response.parentGoals[0];
        }
      },
      error: (error: any) => {
        console.error(error);
      },
    });
  }

  get totalChildGoals(): number {
    return this.parentGoal?.childGoals?.length || 0;
  }

  get totalComments(): number {
    return (
      this.parentGoal?.childGoals?.reduce(
        (count: number, goal: any) => count + (goal.comments?.length || 0),
        0,
      ) || 0
    );
  }

  openReviewPopup(goal: any): void {
    this.selectedGoal = goal;
    this.reviewComment = '';
    this.showReviewPopup = true;
  }

  closeReviewPopup(): void {
    this.showReviewPopup = false;
    this.selectedGoal = null;
    this.reviewComment = '';
  }

  submitReviewComment(): void {
    if (!this.reviewComment.trim() || !this.selectedGoal) {
      alert('Please enter a comment');
      return;
    }

    const employeeCode = localStorage.getItem('employeeCode') || 'EMP001';
    const currentUser = this.authService.getUser();

    const payload: ReviewCommentPayload = {
      childGoalId: Number(
        this.selectedGoal.childGoalId || this.selectedGoal.id,
      ),
      employeeCode: employeeCode,
      commentedBy: currentUser?.employeeId || 'Unknown',
      comment: this.reviewComment,
      commentType: 'REVIEW_COMMENT',
    };

    this.dataService.addReviewComment(employeeCode, payload).subscribe({
      next: (response: any) => {
        console.log('Comment Saved', response);

        alert('Review Comment Added Successfully');

        this.closeReviewPopup();

        // Reload latest data
        this.ngOnInit();
      },
      error: (error: any) => {
        console.error(error);
        alert('Failed to save comment');
      },
    });
  }
}
