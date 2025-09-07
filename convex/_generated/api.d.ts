/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";
import type * as index from "../index.js";
import type * as mutations_savePageData from "../mutations/savePageData.js";
import type * as pageData from "../pageData.js";
import type * as pageDataQueries from "../pageDataQueries.js";
import type * as queries_pageDataQueries from "../queries/pageDataQueries.js";
import type * as savePageData from "../savePageData.js";

/**
 * A utility for referencing Convex functions in your app's API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
declare const fullApi: ApiFromModules<{
  index: typeof index;
  "mutations/savePageData": typeof mutations_savePageData;
  pageData: typeof pageData;
  pageDataQueries: typeof pageDataQueries;
  "queries/pageDataQueries": typeof queries_pageDataQueries;
  savePageData: typeof savePageData;
}>;
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;
