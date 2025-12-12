import {Component, inject} from '@angular/core';
import {TestStore} from "./test.store";

// If you uncomment the following line, it will work.
//import {TypeB} from "testlibA";

@Component({
  selector: 'lib-test',
  imports: [],
  template: '<p>test works!</p>'
})
export class TestComponent {
  readonly testStore = inject(TestStore)

}
