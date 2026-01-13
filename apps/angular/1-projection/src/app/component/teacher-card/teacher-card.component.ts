import { Component, inject, OnInit } from '@angular/core';
import {
  FakeHttpService,
  randTeacher,
} from '../../data-access/fake-http.service';
import { TeacherStore } from '../../data-access/teacher.store';
import { CardComponent } from '../../ui/card/card.component';

@Component({
  selector: 'app-teacher-card',
  template: `
    <app-card
      [list]="teachers()"
      (addClicked)="handleAdd()"
      (deleteClicked)="handleDelete($event)"
      [itemTemplate]="teacherListItemTemplate"
      customClass="bg-light-red">
      <img src="assets/img/teacher.png" width="200" height="200" />
    </app-card>

    <ng-template #teacherListItemTemplate let-teacher>
      {{ teacher.firstName }}
      ({{ teacher.subject }})
    </ng-template>
  `,
  styles: [
    `
      ::ng-deep .bg-light-red {
        background-color: rgba(250, 0, 0, 0.1);
      }
    `,
  ],
  imports: [CardComponent],
})
export class TeacherCardComponent implements OnInit {
  private http = inject(FakeHttpService);
  private store = inject(TeacherStore);

  teachers = this.store.teachers;

  ngOnInit(): void {
    this.http.fetchTeachers$.subscribe((t) => this.store.addAll(t));
  }

  protected handleAdd() {
    this.store.addOne(randTeacher());
  }

  protected handleDelete(id: number) {
    this.store.deleteOne(id);
  }
}
