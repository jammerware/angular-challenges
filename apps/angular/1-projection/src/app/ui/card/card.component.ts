import { NgTemplateOutlet } from '@angular/common';
import { Component, input, output, TemplateRef } from '@angular/core';
import { CardType } from '../../model/card.model';
import { ListItemComponent } from '../list-item/list-item.component';

@Component({
  selector: 'app-card',
  template: `
    <div
      class="flex w-fit flex-col gap-3 rounded-md border-2 border-black p-4"
      [class]="customClass()">
      <ng-content></ng-content>

      <section>
        @for (item of list(); track item) {
          <app-list-item
            [name]="item.firstName"
            [id]="item.id"
            (deleteClicked)="handleDeleteClicked($event)">
            @if (itemTemplate()) {
              <ng-container
                *ngTemplateOutlet="
                  itemTemplate();
                  context: { $implicit: item }
                "></ng-container>
            }
          </app-list-item>
        }
      </section>

      <button
        class="rounded-sm border border-blue-500 bg-blue-300 p-2"
        (click)="addClicked.emit()">
        Add
      </button>
    </div>
  `,
  imports: [NgTemplateOutlet, ListItemComponent],
})
export class CardComponent {
  itemTemplate = input<TemplateRef<any>>();
  addClicked = output<void>();
  deleteClicked = output<number>();

  readonly list = input<any[] | null>(null);
  readonly customClass = input('');

  CardType = CardType;

  handleDeleteClicked(id: number) {
    this.deleteClicked.emit(id);
  }
}
