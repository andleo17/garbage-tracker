import type { LoDashStatic } from "lodash";
import type ziggy from "ziggy-js";
import type { Axios } from "axios";

declare global {
  var route: typeof ziggy;
  var axios: Axios;
}
