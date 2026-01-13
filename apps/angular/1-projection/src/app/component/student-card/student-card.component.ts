import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit,
} from '@angular/core';
import {
  FakeHttpService,
  randStudent,
} from '../../data-access/fake-http.service';
import { StudentStore } from '../../data-access/student.store';
import { CardComponent } from '../../ui/card/card.component';

@Component({
  selector: 'app-student-card',
  template: `
    <app-card
      [list]="students()"
      (addClicked)="handleAdd()"
      (deleteClicked)="handleDelete($event)"
      [itemTemplate]="studentListItemTemplate"
      customClass="bg-light-green">
      <img src="assets/img/student.webp" width="200" height="200" />
    </app-card>

    <ng-template #studentListItemTemplate let-student>
      {{ student.firstName }}
    </ng-template>
  `,
  styles: [
    `
      ::ng-deep .bg-light-green {
        background-color: rgba(0, 250, 0, 0.1);
      }
    `,
  ],
  imports: [CardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudentCardComponent implements OnInit {
  private http = inject(FakeHttpService);
  private store = inject(StudentStore);

  students = this.store.students;

  ngOnInit(): void {
    this.http.fetchStudents$.subscribe((s) => this.store.addAll(s));
  }

  protected handleAdd() {
    this.store.addOne(randStudent());
  }

  protected handleDelete(id: number) {
    this.store.deleteOne(id);
  }
}
