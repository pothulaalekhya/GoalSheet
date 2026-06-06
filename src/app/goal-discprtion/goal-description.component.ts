import { Component, Inject, OnInit } from '@angular/core';
import { DataService, GoalCard, Comment, Ticket } from '../data.service';

@Component({
  selector: 'app-goal-description',
  templateUrl: './goal-description.component.html',
  styleUrls: ['./goal-description.component.scss'],
})
export class GoalDescriptionComponent implements OnInit {
  loggedInUser = 'Sugumar Rajaraman';
  ticket: Ticket | null = null;

  description = '';

  savedGoals: GoalCard[] = [];
  editingGoalId: number | null = null;
  openGoalDropdownId: number | null = null;

  get isDescriptionEditable(): boolean {
    const today = new Date();
    const dayOfMonth = today.getDate();
    return dayOfMonth >= 1 && dayOfMonth <= 5;
  }

  comments: Comment[] = [];

  newComment = '';
  editingCommentId: number | null = null;
  editCommentText = '';
  openDropdownId: number | null = null;

  constructor(@Inject(DataService) private dataService: DataService) {}

  ngOnInit(): void {
    this.loadData();
  }

  private loadData(): void {
    this.dataService.getTicket().subscribe((ticket) => {
      this.ticket = ticket;
    });

    const employeeCode = localStorage.getItem('employeeCode');
    if (employeeCode) {
      this.dataService.getComments(employeeCode).subscribe((comments) => {
        this.comments = comments;
      });
    }

    this.dataService.getGoals().subscribe((goals) => {
      this.savedGoals = goals;
    });
  }

  toggleDropdown(commentId: number): void {
    this.openDropdownId = this.openDropdownId === commentId ? null : commentId;
  }

  closeDropdown(): void {
    this.openDropdownId = null;
  }

  toggleGoalDropdown(goalId: number): void {
    this.openGoalDropdownId =
      this.openGoalDropdownId === goalId ? null : goalId;
  }

  closeGoalDropdown(): void {
    this.openGoalDropdownId = null;
  }

  saveDescription(): void {
    if (!this.description.trim()) {
      return;
    }

    const newGoal: GoalCard = {
      id: Date.now(),
      title: 'Goal',
      author: this.loggedInUser,
      description: this.description.trim(),
      timestamp: new Date().toISOString(),
    };
    this.dataService.addGoal(newGoal).subscribe((savedGoal) => {
      this.savedGoals.push(savedGoal);
    });
    this.description = '';
    this.closeGoalDropdown();
  }

  editSavedGoal(goal: GoalCard): void {
    if (!this.isDescriptionEditable) {
      return;
    }
    this.editingGoalId = goal.id;
    this.description = goal.description;
    this.closeGoalDropdown();
  }

  saveGoalEdit(): void {
    if (!this.isDescriptionEditable || !this.description.trim()) {
      return;
    }
    const goal = this.savedGoals.find((g) => g.id === this.editingGoalId);
    if (!goal) {
      return;
    }
    goal.description = this.description.trim();
    goal.timestamp = new Date().toISOString();
    this.dataService.updateGoal(goal).subscribe(() => {
      this.editingGoalId = null;
      this.description = '';
    });
  }

  cancelGoalEdit(): void {
    this.editingGoalId = null;
    this.description = '';
  }

  deleteSavedGoal(goal: GoalCard): void {
    if (!this.isDescriptionEditable) {
      return;
    }
    this.dataService.deleteGoal(goal.id).subscribe(() => {
      const index = this.savedGoals.indexOf(goal);
      if (index > -1) {
        this.savedGoals.splice(index, 1);
      }
    });
    this.closeGoalDropdown();
  }

  addComment(): void {
    if (this.newComment.trim()) {
      const employeeCode = localStorage.getItem('employeeCode');
      if (!employeeCode) return;
      const comment: Comment = {
        id: Date.now(),
        author: this.loggedInUser,
        content: this.newComment.trim(),
        timestamp: new Date().toISOString(),
      };
      this.dataService
        .addComment(employeeCode, comment)
        .subscribe((savedComment) => {
          this.comments.push(savedComment);
        });
      this.newComment = '';
    }
  }

  startEdit(comment: Comment): void {
    this.editingCommentId = comment.id;
    this.editCommentText = comment.content;
    this.closeDropdown();
  }

  saveEdit(): void {
    if (this.editingCommentId !== null && this.editCommentText.trim()) {
      const employeeCode = localStorage.getItem('employeeCode');
      if (!employeeCode) return;
      const comment = this.comments.find((c) => c.id === this.editingCommentId);
      if (comment) {
        comment.content = this.editCommentText.trim();
        comment.timestamp = new Date().toISOString();
        this.dataService.updateComment(employeeCode, comment).subscribe(() => {
          this.cancelEdit();
        });
      }
    }
  }

  cancelEdit(): void {
    this.editingCommentId = null;
    this.editCommentText = '';
    this.closeDropdown();
  }

  deleteComment(comment: Comment): void {
    const employeeCode = localStorage.getItem('employeeCode');
    if (!employeeCode) return;

    this.dataService.deleteComment(comment.id, employeeCode).subscribe(() => {
      const index = this.comments.indexOf(comment);
      if (index > -1) {
        this.comments.splice(index, 1);
      }
    });
    this.closeDropdown();
  }
}
