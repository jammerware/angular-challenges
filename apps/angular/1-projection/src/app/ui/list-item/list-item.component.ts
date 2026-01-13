import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
} from '@angular/core';

@Component({
  selector: 'app-list-item',
  template: `
    <div class="border-grey-300 flex justify-between border px-2 py-1">
      <div>
        <ng-content></ng-content>
      </div>
      <button (click)="delete(id())">
        <img class="h-5" src="assets/svg/trash.svg" />
      </button>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ListItemComponent {
  deleteClicked = output<number>();

  readonly id = input.required<number>();
  readonly name = input.required<string>();

  delete(id: number) {
    this.deleteClicked.emit(id);
  }
}
