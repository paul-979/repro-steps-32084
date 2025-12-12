import {signalStore, withState} from "@ngrx/signals";
import {TypeA} from "testlibA";

export const TestStore = signalStore(
  {providedIn: 'root'},
  withState({aValue: TypeA})
);
