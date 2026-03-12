/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
(() => {
var exports = {};
exports.id = "app/api/patients/route";
exports.ids = ["app/api/patients/route"];
exports.modules = {

/***/ "next/dist/compiled/next-server/app-page.runtime.dev.js":
/*!*************************************************************************!*\
  !*** external "next/dist/compiled/next-server/app-page.runtime.dev.js" ***!
  \*************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/compiled/next-server/app-page.runtime.dev.js");

/***/ }),

/***/ "next/dist/compiled/next-server/app-route.runtime.dev.js":
/*!**************************************************************************!*\
  !*** external "next/dist/compiled/next-server/app-route.runtime.dev.js" ***!
  \**************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/compiled/next-server/app-route.runtime.dev.js");

/***/ }),

/***/ "../app-render/after-task-async-storage.external":
/*!***********************************************************************************!*\
  !*** external "next/dist/server/app-render/after-task-async-storage.external.js" ***!
  \***********************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/server/app-render/after-task-async-storage.external.js");

/***/ }),

/***/ "../app-render/work-async-storage.external":
/*!*****************************************************************************!*\
  !*** external "next/dist/server/app-render/work-async-storage.external.js" ***!
  \*****************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/server/app-render/work-async-storage.external.js");

/***/ }),

/***/ "./work-unit-async-storage.external":
/*!**********************************************************************************!*\
  !*** external "next/dist/server/app-render/work-unit-async-storage.external.js" ***!
  \**********************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/server/app-render/work-unit-async-storage.external.js");

/***/ }),

/***/ "fs":
/*!*********************!*\
  !*** external "fs" ***!
  \*********************/
/***/ ((module) => {

"use strict";
module.exports = require("fs");

/***/ }),

/***/ "path":
/*!***********************!*\
  !*** external "path" ***!
  \***********************/
/***/ ((module) => {

"use strict";
module.exports = require("path");

/***/ }),

/***/ "(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader/index.js?name=app%2Fapi%2Fpatients%2Froute&page=%2Fapi%2Fpatients%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fpatients%2Froute.ts&appDir=C%3A%5CUsers%5CHp%5CDesktop%5CMock-sample%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=C%3A%5CUsers%5CHp%5CDesktop%5CMock-sample&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!":
/*!********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/next/dist/build/webpack/loaders/next-app-loader/index.js?name=app%2Fapi%2Fpatients%2Froute&page=%2Fapi%2Fpatients%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fpatients%2Froute.ts&appDir=C%3A%5CUsers%5CHp%5CDesktop%5CMock-sample%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=C%3A%5CUsers%5CHp%5CDesktop%5CMock-sample&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D! ***!
  \********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   patchFetch: () => (/* binding */ patchFetch),\n/* harmony export */   routeModule: () => (/* binding */ routeModule),\n/* harmony export */   serverHooks: () => (/* binding */ serverHooks),\n/* harmony export */   workAsyncStorage: () => (/* binding */ workAsyncStorage),\n/* harmony export */   workUnitAsyncStorage: () => (/* binding */ workUnitAsyncStorage)\n/* harmony export */ });\n/* harmony import */ var next_dist_server_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next/dist/server/route-modules/app-route/module.compiled */ \"(rsc)/./node_modules/next/dist/server/route-modules/app-route/module.compiled.js\");\n/* harmony import */ var next_dist_server_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var next_dist_server_route_kind__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! next/dist/server/route-kind */ \"(rsc)/./node_modules/next/dist/server/route-kind.js\");\n/* harmony import */ var next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! next/dist/server/lib/patch-fetch */ \"(rsc)/./node_modules/next/dist/server/lib/patch-fetch.js\");\n/* harmony import */ var next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var C_Users_Hp_Desktop_Mock_sample_app_api_patients_route_ts__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./app/api/patients/route.ts */ \"(rsc)/./app/api/patients/route.ts\");\n\n\n\n\n// We inject the nextConfigOutput here so that we can use them in the route\n// module.\nconst nextConfigOutput = \"\"\nconst routeModule = new next_dist_server_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__.AppRouteRouteModule({\n    definition: {\n        kind: next_dist_server_route_kind__WEBPACK_IMPORTED_MODULE_1__.RouteKind.APP_ROUTE,\n        page: \"/api/patients/route\",\n        pathname: \"/api/patients\",\n        filename: \"route\",\n        bundlePath: \"app/api/patients/route\"\n    },\n    resolvedPagePath: \"C:\\\\Users\\\\Hp\\\\Desktop\\\\Mock-sample\\\\app\\\\api\\\\patients\\\\route.ts\",\n    nextConfigOutput,\n    userland: C_Users_Hp_Desktop_Mock_sample_app_api_patients_route_ts__WEBPACK_IMPORTED_MODULE_3__\n});\n// Pull out the exports that we need to expose from the module. This should\n// be eliminated when we've moved the other routes to the new format. These\n// are used to hook into the route.\nconst { workAsyncStorage, workUnitAsyncStorage, serverHooks } = routeModule;\nfunction patchFetch() {\n    return (0,next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__.patchFetch)({\n        workAsyncStorage,\n        workUnitAsyncStorage\n    });\n}\n\n\n//# sourceMappingURL=app-route.js.map//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9ub2RlX21vZHVsZXMvbmV4dC9kaXN0L2J1aWxkL3dlYnBhY2svbG9hZGVycy9uZXh0LWFwcC1sb2FkZXIvaW5kZXguanM/bmFtZT1hcHAlMkZhcGklMkZwYXRpZW50cyUyRnJvdXRlJnBhZ2U9JTJGYXBpJTJGcGF0aWVudHMlMkZyb3V0ZSZhcHBQYXRocz0mcGFnZVBhdGg9cHJpdmF0ZS1uZXh0LWFwcC1kaXIlMkZhcGklMkZwYXRpZW50cyUyRnJvdXRlLnRzJmFwcERpcj1DJTNBJTVDVXNlcnMlNUNIcCU1Q0Rlc2t0b3AlNUNNb2NrLXNhbXBsZSU1Q2FwcCZwYWdlRXh0ZW5zaW9ucz10c3gmcGFnZUV4dGVuc2lvbnM9dHMmcGFnZUV4dGVuc2lvbnM9anN4JnBhZ2VFeHRlbnNpb25zPWpzJnJvb3REaXI9QyUzQSU1Q1VzZXJzJTVDSHAlNUNEZXNrdG9wJTVDTW9jay1zYW1wbGUmaXNEZXY9dHJ1ZSZ0c2NvbmZpZ1BhdGg9dHNjb25maWcuanNvbiZiYXNlUGF0aD0mYXNzZXRQcmVmaXg9Jm5leHRDb25maWdPdXRwdXQ9JnByZWZlcnJlZFJlZ2lvbj0mbWlkZGxld2FyZUNvbmZpZz1lMzAlM0QhIiwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7O0FBQStGO0FBQ3ZDO0FBQ3FCO0FBQ2lCO0FBQzlGO0FBQ0E7QUFDQTtBQUNBLHdCQUF3Qix5R0FBbUI7QUFDM0M7QUFDQSxjQUFjLGtFQUFTO0FBQ3ZCO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsS0FBSztBQUNMO0FBQ0E7QUFDQSxZQUFZO0FBQ1osQ0FBQztBQUNEO0FBQ0E7QUFDQTtBQUNBLFFBQVEsc0RBQXNEO0FBQzlEO0FBQ0EsV0FBVyw0RUFBVztBQUN0QjtBQUNBO0FBQ0EsS0FBSztBQUNMO0FBQzBGOztBQUUxRiIsInNvdXJjZXMiOlsiIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IEFwcFJvdXRlUm91dGVNb2R1bGUgfSBmcm9tIFwibmV4dC9kaXN0L3NlcnZlci9yb3V0ZS1tb2R1bGVzL2FwcC1yb3V0ZS9tb2R1bGUuY29tcGlsZWRcIjtcbmltcG9ydCB7IFJvdXRlS2luZCB9IGZyb20gXCJuZXh0L2Rpc3Qvc2VydmVyL3JvdXRlLWtpbmRcIjtcbmltcG9ydCB7IHBhdGNoRmV0Y2ggYXMgX3BhdGNoRmV0Y2ggfSBmcm9tIFwibmV4dC9kaXN0L3NlcnZlci9saWIvcGF0Y2gtZmV0Y2hcIjtcbmltcG9ydCAqIGFzIHVzZXJsYW5kIGZyb20gXCJDOlxcXFxVc2Vyc1xcXFxIcFxcXFxEZXNrdG9wXFxcXE1vY2stc2FtcGxlXFxcXGFwcFxcXFxhcGlcXFxccGF0aWVudHNcXFxccm91dGUudHNcIjtcbi8vIFdlIGluamVjdCB0aGUgbmV4dENvbmZpZ091dHB1dCBoZXJlIHNvIHRoYXQgd2UgY2FuIHVzZSB0aGVtIGluIHRoZSByb3V0ZVxuLy8gbW9kdWxlLlxuY29uc3QgbmV4dENvbmZpZ091dHB1dCA9IFwiXCJcbmNvbnN0IHJvdXRlTW9kdWxlID0gbmV3IEFwcFJvdXRlUm91dGVNb2R1bGUoe1xuICAgIGRlZmluaXRpb246IHtcbiAgICAgICAga2luZDogUm91dGVLaW5kLkFQUF9ST1VURSxcbiAgICAgICAgcGFnZTogXCIvYXBpL3BhdGllbnRzL3JvdXRlXCIsXG4gICAgICAgIHBhdGhuYW1lOiBcIi9hcGkvcGF0aWVudHNcIixcbiAgICAgICAgZmlsZW5hbWU6IFwicm91dGVcIixcbiAgICAgICAgYnVuZGxlUGF0aDogXCJhcHAvYXBpL3BhdGllbnRzL3JvdXRlXCJcbiAgICB9LFxuICAgIHJlc29sdmVkUGFnZVBhdGg6IFwiQzpcXFxcVXNlcnNcXFxcSHBcXFxcRGVza3RvcFxcXFxNb2NrLXNhbXBsZVxcXFxhcHBcXFxcYXBpXFxcXHBhdGllbnRzXFxcXHJvdXRlLnRzXCIsXG4gICAgbmV4dENvbmZpZ091dHB1dCxcbiAgICB1c2VybGFuZFxufSk7XG4vLyBQdWxsIG91dCB0aGUgZXhwb3J0cyB0aGF0IHdlIG5lZWQgdG8gZXhwb3NlIGZyb20gdGhlIG1vZHVsZS4gVGhpcyBzaG91bGRcbi8vIGJlIGVsaW1pbmF0ZWQgd2hlbiB3ZSd2ZSBtb3ZlZCB0aGUgb3RoZXIgcm91dGVzIHRvIHRoZSBuZXcgZm9ybWF0LiBUaGVzZVxuLy8gYXJlIHVzZWQgdG8gaG9vayBpbnRvIHRoZSByb3V0ZS5cbmNvbnN0IHsgd29ya0FzeW5jU3RvcmFnZSwgd29ya1VuaXRBc3luY1N0b3JhZ2UsIHNlcnZlckhvb2tzIH0gPSByb3V0ZU1vZHVsZTtcbmZ1bmN0aW9uIHBhdGNoRmV0Y2goKSB7XG4gICAgcmV0dXJuIF9wYXRjaEZldGNoKHtcbiAgICAgICAgd29ya0FzeW5jU3RvcmFnZSxcbiAgICAgICAgd29ya1VuaXRBc3luY1N0b3JhZ2VcbiAgICB9KTtcbn1cbmV4cG9ydCB7IHJvdXRlTW9kdWxlLCB3b3JrQXN5bmNTdG9yYWdlLCB3b3JrVW5pdEFzeW5jU3RvcmFnZSwgc2VydmVySG9va3MsIHBhdGNoRmV0Y2gsICB9O1xuXG4vLyMgc291cmNlTWFwcGluZ1VSTD1hcHAtcm91dGUuanMubWFwIl0sIm5hbWVzIjpbXSwiaWdub3JlTGlzdCI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader/index.js?name=app%2Fapi%2Fpatients%2Froute&page=%2Fapi%2Fpatients%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fpatients%2Froute.ts&appDir=C%3A%5CUsers%5CHp%5CDesktop%5CMock-sample%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=C%3A%5CUsers%5CHp%5CDesktop%5CMock-sample&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!\n");

/***/ }),

/***/ "(rsc)/./node_modules/next/dist/build/webpack/loaders/next-flight-client-entry-loader.js?server=true!":
/*!******************************************************************************************************!*\
  !*** ./node_modules/next/dist/build/webpack/loaders/next-flight-client-entry-loader.js?server=true! ***!
  \******************************************************************************************************/
/***/ (() => {



/***/ }),

/***/ "(ssr)/./node_modules/next/dist/build/webpack/loaders/next-flight-client-entry-loader.js?server=true!":
/*!******************************************************************************************************!*\
  !*** ./node_modules/next/dist/build/webpack/loaders/next-flight-client-entry-loader.js?server=true! ***!
  \******************************************************************************************************/
/***/ (() => {



/***/ }),

/***/ "(rsc)/./app/api/patients/route.ts":
/*!***********************************!*\
  !*** ./app/api/patients/route.ts ***!
  \***********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   GET: () => (/* binding */ GET)\n/* harmony export */ });\n/* harmony import */ var next_server__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next/server */ \"(rsc)/./node_modules/next/dist/api/server.js\");\n/* harmony import */ var fs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! fs */ \"fs\");\n/* harmony import */ var fs__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(fs__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var path__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! path */ \"path\");\n/* harmony import */ var path__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(path__WEBPACK_IMPORTED_MODULE_2__);\n\n\n\nlet cachedData = null;\nfunction getData() {\n    if (cachedData) return cachedData;\n    const filePath = (0,path__WEBPACK_IMPORTED_MODULE_2__.join)(process.cwd(), \"data\", \"MOCK_DATA.json\");\n    const raw = (0,fs__WEBPACK_IMPORTED_MODULE_1__.readFileSync)(filePath, \"utf-8\");\n    cachedData = JSON.parse(raw);\n    return cachedData;\n}\nasync function GET(request) {\n    try {\n        const { searchParams } = new URL(request.url);\n        const page = parseInt(searchParams.get(\"page\") || \"1\");\n        const limit = parseInt(searchParams.get(\"limit\") || \"10\");\n        const search = searchParams.get(\"search\") || \"\";\n        const medicalIssue = searchParams.get(\"medicalIssue\") || \"\";\n        const ageRange = searchParams.get(\"ageRange\") || \"\";\n        const sortField = searchParams.get(\"sortField\") || \"patient_id\";\n        const sortOrder = searchParams.get(\"sortOrder\") || \"asc\";\n        let patients = getData();\n        if (search.trim()) {\n            const q = search.toLowerCase();\n            patients = patients.filter((p)=>p.patient_name.toLowerCase().includes(q) || p.medical_issue.toLowerCase().includes(q) || p.contact[0]?.email?.toLowerCase().includes(q) || p.contact[0]?.address?.toLowerCase().includes(q));\n        }\n        if (medicalIssue) {\n            patients = patients.filter((p)=>p.medical_issue.toLowerCase() === medicalIssue.toLowerCase());\n        }\n        if (ageRange) {\n            const ranges = {\n                \"0-18\": [\n                    0,\n                    18\n                ],\n                \"19-35\": [\n                    19,\n                    35\n                ],\n                \"36-60\": [\n                    36,\n                    60\n                ],\n                \"61-80\": [\n                    61,\n                    80\n                ],\n                \"81+\": [\n                    81,\n                    200\n                ]\n            };\n            const range = ranges[ageRange];\n            if (range) {\n                patients = patients.filter((p)=>p.age >= range[0] && p.age <= range[1]);\n            }\n        }\n        patients = [\n            ...patients\n        ].sort((a, b)=>{\n            let valA = \"\";\n            let valB = \"\";\n            if (sortField === \"patient_name\") {\n                valA = a.patient_name.toLowerCase();\n                valB = b.patient_name.toLowerCase();\n            } else if (sortField === \"age\") {\n                valA = a.age;\n                valB = b.age;\n            } else if (sortField === \"medical_issue\") {\n                valA = a.medical_issue.toLowerCase();\n                valB = b.medical_issue.toLowerCase();\n            } else {\n                valA = a.patient_id;\n                valB = b.patient_id;\n            }\n            if (valA < valB) return sortOrder === \"asc\" ? -1 : 1;\n            if (valA > valB) return sortOrder === \"asc\" ? 1 : -1;\n            return 0;\n        });\n        const total = patients.length;\n        const totalPages = Math.ceil(total / limit);\n        const offset = (page - 1) * limit;\n        const paginated = patients.slice(offset, offset + limit);\n        return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json({\n            data: paginated,\n            total,\n            page,\n            limit,\n            totalPages\n        });\n    } catch (error) {\n        console.error(\"API Error:\", error);\n        return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json({\n            error: \"Failed to fetch patients\"\n        }, {\n            status: 500\n        });\n    }\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9hcHAvYXBpL3BhdGllbnRzL3JvdXRlLnRzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7OztBQUF3RDtBQUN0QjtBQUNOO0FBRTVCLElBQUlHLGFBQStCO0FBRW5DLFNBQVNDO0lBQ1AsSUFBSUQsWUFBWSxPQUFPQTtJQUN2QixNQUFNRSxXQUFXSCwwQ0FBSUEsQ0FBQ0ksUUFBUUMsR0FBRyxJQUFJLFFBQVE7SUFDN0MsTUFBTUMsTUFBTVAsZ0RBQVlBLENBQUNJLFVBQVU7SUFDbkNGLGFBQWFNLEtBQUtDLEtBQUssQ0FBQ0Y7SUFDeEIsT0FBT0w7QUFDVDtBQUVPLGVBQWVRLElBQUlDLE9BQW9CO0lBQzVDLElBQUk7UUFDRixNQUFNLEVBQUVDLFlBQVksRUFBRSxHQUFHLElBQUlDLElBQUlGLFFBQVFHLEdBQUc7UUFFNUMsTUFBTUMsT0FBT0MsU0FBU0osYUFBYUssR0FBRyxDQUFDLFdBQVc7UUFDbEQsTUFBTUMsUUFBUUYsU0FBU0osYUFBYUssR0FBRyxDQUFDLFlBQVk7UUFDcEQsTUFBTUUsU0FBU1AsYUFBYUssR0FBRyxDQUFDLGFBQWE7UUFDN0MsTUFBTUcsZUFBZVIsYUFBYUssR0FBRyxDQUFDLG1CQUFtQjtRQUN6RCxNQUFNSSxXQUFXVCxhQUFhSyxHQUFHLENBQUMsZUFBZTtRQUNqRCxNQUFNSyxZQUFZVixhQUFhSyxHQUFHLENBQUMsZ0JBQWdCO1FBQ25ELE1BQU1NLFlBQVlYLGFBQWFLLEdBQUcsQ0FBQyxnQkFBZ0I7UUFFbkQsSUFBSU8sV0FBV3JCO1FBQ2YsSUFBSWdCLE9BQU9NLElBQUksSUFBSTtZQUNqQixNQUFNQyxJQUFJUCxPQUFPUSxXQUFXO1lBQzVCSCxXQUFXQSxTQUFTSSxNQUFNLENBQ3hCLENBQUNDLElBQ0NBLEVBQUVDLFlBQVksQ0FBQ0gsV0FBVyxHQUFHSSxRQUFRLENBQUNMLE1BQ3RDRyxFQUFFRyxhQUFhLENBQUNMLFdBQVcsR0FBR0ksUUFBUSxDQUFDTCxNQUN2Q0csRUFBRUksT0FBTyxDQUFDLEVBQUUsRUFBRUMsT0FBT1AsY0FBY0ksU0FBU0wsTUFDNUNHLEVBQUVJLE9BQU8sQ0FBQyxFQUFFLEVBQUVFLFNBQVNSLGNBQWNJLFNBQVNMO1FBRXBEO1FBQ0EsSUFBSU4sY0FBYztZQUNoQkksV0FBV0EsU0FBU0ksTUFBTSxDQUN4QixDQUFDQyxJQUFNQSxFQUFFRyxhQUFhLENBQUNMLFdBQVcsT0FBT1AsYUFBYU8sV0FBVztRQUVyRTtRQUNBLElBQUlOLFVBQVU7WUFDWixNQUFNZSxTQUEyQztnQkFDL0MsUUFBUTtvQkFBQztvQkFBRztpQkFBRztnQkFDZixTQUFTO29CQUFDO29CQUFJO2lCQUFHO2dCQUNqQixTQUFTO29CQUFDO29CQUFJO2lCQUFHO2dCQUNqQixTQUFTO29CQUFDO29CQUFJO2lCQUFHO2dCQUNqQixPQUFPO29CQUFDO29CQUFJO2lCQUFJO1lBQ2xCO1lBQ0EsTUFBTUMsUUFBUUQsTUFBTSxDQUFDZixTQUFTO1lBQzlCLElBQUlnQixPQUFPO2dCQUNUYixXQUFXQSxTQUFTSSxNQUFNLENBQUMsQ0FBQ0MsSUFBTUEsRUFBRVMsR0FBRyxJQUFJRCxLQUFLLENBQUMsRUFBRSxJQUFJUixFQUFFUyxHQUFHLElBQUlELEtBQUssQ0FBQyxFQUFFO1lBQzFFO1FBQ0Y7UUFDQWIsV0FBVztlQUFJQTtTQUFTLENBQUNlLElBQUksQ0FBQyxDQUFDQyxHQUFHQztZQUNoQyxJQUFJQyxPQUF3QjtZQUM1QixJQUFJQyxPQUF3QjtZQUU1QixJQUFJckIsY0FBYyxnQkFBZ0I7Z0JBQ2hDb0IsT0FBT0YsRUFBRVYsWUFBWSxDQUFDSCxXQUFXO2dCQUNqQ2dCLE9BQU9GLEVBQUVYLFlBQVksQ0FBQ0gsV0FBVztZQUNuQyxPQUFPLElBQUlMLGNBQWMsT0FBTztnQkFDOUJvQixPQUFPRixFQUFFRixHQUFHO2dCQUNaSyxPQUFPRixFQUFFSCxHQUFHO1lBQ2QsT0FBTyxJQUFJaEIsY0FBYyxpQkFBaUI7Z0JBQ3hDb0IsT0FBT0YsRUFBRVIsYUFBYSxDQUFDTCxXQUFXO2dCQUNsQ2dCLE9BQU9GLEVBQUVULGFBQWEsQ0FBQ0wsV0FBVztZQUNwQyxPQUFPO2dCQUNMZSxPQUFPRixFQUFFSSxVQUFVO2dCQUNuQkQsT0FBT0YsRUFBRUcsVUFBVTtZQUNyQjtZQUVBLElBQUlGLE9BQU9DLE1BQU0sT0FBT3BCLGNBQWMsUUFBUSxDQUFDLElBQUk7WUFDbkQsSUFBSW1CLE9BQU9DLE1BQU0sT0FBT3BCLGNBQWMsUUFBUSxJQUFJLENBQUM7WUFDbkQsT0FBTztRQUNUO1FBQ0EsTUFBTXNCLFFBQVFyQixTQUFTc0IsTUFBTTtRQUM3QixNQUFNQyxhQUFhQyxLQUFLQyxJQUFJLENBQUNKLFFBQVEzQjtRQUNyQyxNQUFNZ0MsU0FBUyxDQUFDbkMsT0FBTyxLQUFLRztRQUM1QixNQUFNaUMsWUFBWTNCLFNBQVM0QixLQUFLLENBQUNGLFFBQVFBLFNBQVNoQztRQUVsRCxPQUFPbkIscURBQVlBLENBQUNzRCxJQUFJLENBQUM7WUFDdkJDLE1BQU1IO1lBQ05OO1lBQ0E5QjtZQUNBRztZQUNBNkI7UUFDRjtJQUNGLEVBQUUsT0FBT1EsT0FBTztRQUNkQyxRQUFRRCxLQUFLLENBQUMsY0FBY0E7UUFDNUIsT0FBT3hELHFEQUFZQSxDQUFDc0QsSUFBSSxDQUN0QjtZQUFFRSxPQUFPO1FBQTJCLEdBQ3BDO1lBQUVFLFFBQVE7UUFBSTtJQUVsQjtBQUNGIiwic291cmNlcyI6WyJDOlxcVXNlcnNcXEhwXFxEZXNrdG9wXFxNb2NrLXNhbXBsZVxcYXBwXFxhcGlcXHBhdGllbnRzXFxyb3V0ZS50cyJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBOZXh0UmVxdWVzdCwgTmV4dFJlc3BvbnNlIH0gZnJvbSBcIm5leHQvc2VydmVyXCI7XG5pbXBvcnQgeyByZWFkRmlsZVN5bmMgfSBmcm9tIFwiZnNcIjtcbmltcG9ydCB7IGpvaW4gfSBmcm9tIFwicGF0aFwiO1xuaW1wb3J0IHsgUGF0aWVudCB9IGZyb20gXCJAL3R5cGVzXCI7XG5sZXQgY2FjaGVkRGF0YTogUGF0aWVudFtdIHwgbnVsbCA9IG51bGw7XG5cbmZ1bmN0aW9uIGdldERhdGEoKTogUGF0aWVudFtdIHtcbiAgaWYgKGNhY2hlZERhdGEpIHJldHVybiBjYWNoZWREYXRhO1xuICBjb25zdCBmaWxlUGF0aCA9IGpvaW4ocHJvY2Vzcy5jd2QoKSwgXCJkYXRhXCIsIFwiTU9DS19EQVRBLmpzb25cIik7XG4gIGNvbnN0IHJhdyA9IHJlYWRGaWxlU3luYyhmaWxlUGF0aCwgXCJ1dGYtOFwiKTtcbiAgY2FjaGVkRGF0YSA9IEpTT04ucGFyc2UocmF3KSBhcyBQYXRpZW50W107XG4gIHJldHVybiBjYWNoZWREYXRhO1xufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gR0VUKHJlcXVlc3Q6IE5leHRSZXF1ZXN0KSB7XG4gIHRyeSB7XG4gICAgY29uc3QgeyBzZWFyY2hQYXJhbXMgfSA9IG5ldyBVUkwocmVxdWVzdC51cmwpO1xuXG4gICAgY29uc3QgcGFnZSA9IHBhcnNlSW50KHNlYXJjaFBhcmFtcy5nZXQoXCJwYWdlXCIpIHx8IFwiMVwiKTtcbiAgICBjb25zdCBsaW1pdCA9IHBhcnNlSW50KHNlYXJjaFBhcmFtcy5nZXQoXCJsaW1pdFwiKSB8fCBcIjEwXCIpO1xuICAgIGNvbnN0IHNlYXJjaCA9IHNlYXJjaFBhcmFtcy5nZXQoXCJzZWFyY2hcIikgfHwgXCJcIjtcbiAgICBjb25zdCBtZWRpY2FsSXNzdWUgPSBzZWFyY2hQYXJhbXMuZ2V0KFwibWVkaWNhbElzc3VlXCIpIHx8IFwiXCI7XG4gICAgY29uc3QgYWdlUmFuZ2UgPSBzZWFyY2hQYXJhbXMuZ2V0KFwiYWdlUmFuZ2VcIikgfHwgXCJcIjtcbiAgICBjb25zdCBzb3J0RmllbGQgPSBzZWFyY2hQYXJhbXMuZ2V0KFwic29ydEZpZWxkXCIpIHx8IFwicGF0aWVudF9pZFwiO1xuICAgIGNvbnN0IHNvcnRPcmRlciA9IHNlYXJjaFBhcmFtcy5nZXQoXCJzb3J0T3JkZXJcIikgfHwgXCJhc2NcIjtcblxuICAgIGxldCBwYXRpZW50cyA9IGdldERhdGEoKTtcbiAgICBpZiAoc2VhcmNoLnRyaW0oKSkge1xuICAgICAgY29uc3QgcSA9IHNlYXJjaC50b0xvd2VyQ2FzZSgpO1xuICAgICAgcGF0aWVudHMgPSBwYXRpZW50cy5maWx0ZXIoXG4gICAgICAgIChwKSA9PlxuICAgICAgICAgIHAucGF0aWVudF9uYW1lLnRvTG93ZXJDYXNlKCkuaW5jbHVkZXMocSkgfHxcbiAgICAgICAgICBwLm1lZGljYWxfaXNzdWUudG9Mb3dlckNhc2UoKS5pbmNsdWRlcyhxKSB8fFxuICAgICAgICAgIHAuY29udGFjdFswXT8uZW1haWw/LnRvTG93ZXJDYXNlKCkuaW5jbHVkZXMocSkgfHxcbiAgICAgICAgICBwLmNvbnRhY3RbMF0/LmFkZHJlc3M/LnRvTG93ZXJDYXNlKCkuaW5jbHVkZXMocSlcbiAgICAgICk7XG4gICAgfVxuICAgIGlmIChtZWRpY2FsSXNzdWUpIHtcbiAgICAgIHBhdGllbnRzID0gcGF0aWVudHMuZmlsdGVyKFxuICAgICAgICAocCkgPT4gcC5tZWRpY2FsX2lzc3VlLnRvTG93ZXJDYXNlKCkgPT09IG1lZGljYWxJc3N1ZS50b0xvd2VyQ2FzZSgpXG4gICAgICApO1xuICAgIH1cbiAgICBpZiAoYWdlUmFuZ2UpIHtcbiAgICAgIGNvbnN0IHJhbmdlczogUmVjb3JkPHN0cmluZywgW251bWJlciwgbnVtYmVyXT4gPSB7XG4gICAgICAgIFwiMC0xOFwiOiBbMCwgMThdLFxuICAgICAgICBcIjE5LTM1XCI6IFsxOSwgMzVdLFxuICAgICAgICBcIjM2LTYwXCI6IFszNiwgNjBdLFxuICAgICAgICBcIjYxLTgwXCI6IFs2MSwgODBdLFxuICAgICAgICBcIjgxK1wiOiBbODEsIDIwMF0sXG4gICAgICB9O1xuICAgICAgY29uc3QgcmFuZ2UgPSByYW5nZXNbYWdlUmFuZ2VdO1xuICAgICAgaWYgKHJhbmdlKSB7XG4gICAgICAgIHBhdGllbnRzID0gcGF0aWVudHMuZmlsdGVyKChwKSA9PiBwLmFnZSA+PSByYW5nZVswXSAmJiBwLmFnZSA8PSByYW5nZVsxXSk7XG4gICAgICB9XG4gICAgfVxuICAgIHBhdGllbnRzID0gWy4uLnBhdGllbnRzXS5zb3J0KChhLCBiKSA9PiB7XG4gICAgICBsZXQgdmFsQTogc3RyaW5nIHwgbnVtYmVyID0gXCJcIjtcbiAgICAgIGxldCB2YWxCOiBzdHJpbmcgfCBudW1iZXIgPSBcIlwiO1xuXG4gICAgICBpZiAoc29ydEZpZWxkID09PSBcInBhdGllbnRfbmFtZVwiKSB7XG4gICAgICAgIHZhbEEgPSBhLnBhdGllbnRfbmFtZS50b0xvd2VyQ2FzZSgpO1xuICAgICAgICB2YWxCID0gYi5wYXRpZW50X25hbWUudG9Mb3dlckNhc2UoKTtcbiAgICAgIH0gZWxzZSBpZiAoc29ydEZpZWxkID09PSBcImFnZVwiKSB7XG4gICAgICAgIHZhbEEgPSBhLmFnZTtcbiAgICAgICAgdmFsQiA9IGIuYWdlO1xuICAgICAgfSBlbHNlIGlmIChzb3J0RmllbGQgPT09IFwibWVkaWNhbF9pc3N1ZVwiKSB7XG4gICAgICAgIHZhbEEgPSBhLm1lZGljYWxfaXNzdWUudG9Mb3dlckNhc2UoKTtcbiAgICAgICAgdmFsQiA9IGIubWVkaWNhbF9pc3N1ZS50b0xvd2VyQ2FzZSgpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdmFsQSA9IGEucGF0aWVudF9pZDtcbiAgICAgICAgdmFsQiA9IGIucGF0aWVudF9pZDtcbiAgICAgIH1cblxuICAgICAgaWYgKHZhbEEgPCB2YWxCKSByZXR1cm4gc29ydE9yZGVyID09PSBcImFzY1wiID8gLTEgOiAxO1xuICAgICAgaWYgKHZhbEEgPiB2YWxCKSByZXR1cm4gc29ydE9yZGVyID09PSBcImFzY1wiID8gMSA6IC0xO1xuICAgICAgcmV0dXJuIDA7XG4gICAgfSk7XG4gICAgY29uc3QgdG90YWwgPSBwYXRpZW50cy5sZW5ndGg7XG4gICAgY29uc3QgdG90YWxQYWdlcyA9IE1hdGguY2VpbCh0b3RhbCAvIGxpbWl0KTtcbiAgICBjb25zdCBvZmZzZXQgPSAocGFnZSAtIDEpICogbGltaXQ7XG4gICAgY29uc3QgcGFnaW5hdGVkID0gcGF0aWVudHMuc2xpY2Uob2Zmc2V0LCBvZmZzZXQgKyBsaW1pdCk7XG5cbiAgICByZXR1cm4gTmV4dFJlc3BvbnNlLmpzb24oe1xuICAgICAgZGF0YTogcGFnaW5hdGVkLFxuICAgICAgdG90YWwsXG4gICAgICBwYWdlLFxuICAgICAgbGltaXQsXG4gICAgICB0b3RhbFBhZ2VzLFxuICAgIH0pO1xuICB9IGNhdGNoIChlcnJvcikge1xuICAgIGNvbnNvbGUuZXJyb3IoXCJBUEkgRXJyb3I6XCIsIGVycm9yKTtcbiAgICByZXR1cm4gTmV4dFJlc3BvbnNlLmpzb24oXG4gICAgICB7IGVycm9yOiBcIkZhaWxlZCB0byBmZXRjaCBwYXRpZW50c1wiIH0sXG4gICAgICB7IHN0YXR1czogNTAwIH1cbiAgICApO1xuICB9XG59XG4iXSwibmFtZXMiOlsiTmV4dFJlc3BvbnNlIiwicmVhZEZpbGVTeW5jIiwiam9pbiIsImNhY2hlZERhdGEiLCJnZXREYXRhIiwiZmlsZVBhdGgiLCJwcm9jZXNzIiwiY3dkIiwicmF3IiwiSlNPTiIsInBhcnNlIiwiR0VUIiwicmVxdWVzdCIsInNlYXJjaFBhcmFtcyIsIlVSTCIsInVybCIsInBhZ2UiLCJwYXJzZUludCIsImdldCIsImxpbWl0Iiwic2VhcmNoIiwibWVkaWNhbElzc3VlIiwiYWdlUmFuZ2UiLCJzb3J0RmllbGQiLCJzb3J0T3JkZXIiLCJwYXRpZW50cyIsInRyaW0iLCJxIiwidG9Mb3dlckNhc2UiLCJmaWx0ZXIiLCJwIiwicGF0aWVudF9uYW1lIiwiaW5jbHVkZXMiLCJtZWRpY2FsX2lzc3VlIiwiY29udGFjdCIsImVtYWlsIiwiYWRkcmVzcyIsInJhbmdlcyIsInJhbmdlIiwiYWdlIiwic29ydCIsImEiLCJiIiwidmFsQSIsInZhbEIiLCJwYXRpZW50X2lkIiwidG90YWwiLCJsZW5ndGgiLCJ0b3RhbFBhZ2VzIiwiTWF0aCIsImNlaWwiLCJvZmZzZXQiLCJwYWdpbmF0ZWQiLCJzbGljZSIsImpzb24iLCJkYXRhIiwiZXJyb3IiLCJjb25zb2xlIiwic3RhdHVzIl0sImlnbm9yZUxpc3QiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///(rsc)/./app/api/patients/route.ts\n");

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../../../webpack-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = __webpack_require__.X(0, ["vendor-chunks/next"], () => (__webpack_exec__("(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader/index.js?name=app%2Fapi%2Fpatients%2Froute&page=%2Fapi%2Fpatients%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fpatients%2Froute.ts&appDir=C%3A%5CUsers%5CHp%5CDesktop%5CMock-sample%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=C%3A%5CUsers%5CHp%5CDesktop%5CMock-sample&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!")));
module.exports = __webpack_exports__;

})();