import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CityStore } from '../../data-access/city.store';
import {
  FakeHttpService,
  randomCity,
} from '../../data-access/fake-http.service';
import { CardComponent } from '../../ui/card/card.component';

@Component({
  selector: 'app-city-card',
  template: `
    <app-card
      [list]="cities()"
      customClass="bg-light-green"
      (addClicked)="handleAdd()"
      (deleteClicked)="handleDelete($event)"
      [itemTemplate]="cityListItemTemplate">
      <img src="assets/img/city.png" width="200" height="200" />
    </app-card>

    <ng-template #cityListItemTemplate let-city>
      <div>{{ city.name }}</div>
      <div>
        <em>{{ city.country }}</em>
      </div>
    </ng-template>
  `,
  imports: [CardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CityCardComponent {
  private readonly cityStore = inject(CityStore);
  private readonly http = inject(FakeHttpService);
  protected cities = this.cityStore.allCities;

  ngOnInit() {
    this.http.fetchCities$.subscribe((s) => this.cityStore.addAll(s));
  }

  handleAdd() {
    this.cityStore.addOne(randomCity());
  }

  handleDelete(id: number) {
    this.cityStore.deleteOne(id);
  }
}
