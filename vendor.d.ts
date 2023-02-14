import type { LoDashStatic } from "lodash";
import type ziggy from "ziggy-js";
import type { AxiosStatic } from "axios";

declare global {
  var route: typeof ziggy;
  var axios: AxioStatic;
}
