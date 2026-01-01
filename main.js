/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./node_modules/css-loader/dist/cjs.js!./src/style.css"
/*!*************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js!./src/style.css ***!
  \*************************************************************/
(module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/noSourceMaps.js */ \"./node_modules/css-loader/dist/runtime/noSourceMaps.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/api.js */ \"./node_modules/css-loader/dist/runtime/api.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);\n// Imports\n\n\nvar ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));\n___CSS_LOADER_EXPORT___.push([module.id, \"@import url(https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100..900;1,100..900&display=swap);\"]);\n___CSS_LOADER_EXPORT___.push([module.id, \"@import url(https://fonts.googleapis.com/css2?family=BBH+Bartle&family=Roboto:ital,wght@0,100..900;1,100..900&display=swap);\"]);\n// Module\n___CSS_LOADER_EXPORT___.push([module.id, `:root {\n  --background-color: #feeac9;\n  --primary-color: #ffcdc9;\n  --alt-color: #fdacac;\n  --logo-color: #fd7979;\n}\n\n* {\n  padding: 0;\n  margin: 0;\n  font-family: Roboto;\n}\n\nbody {\n  background-color: var(--background-color);\n  height: 100vh;\n  width: 100vw;\n  display: grid;\n  grid-template-columns: 0.5fr 1fr 1fr;\n  grid-template-rows: 0.3fr 1fr 1fr 1fr;\n  grid-template-areas:\n    \"header header header\"\n    \"sidebar viewport viewport\"\n    \"sidebar viewport viewport\"\n    \"sidebar viewport viewport\";\n}\n\n.logo {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  background-color: var(--logo-color);\n  border-radius: 10px;\n  padding: 1rem;\n  box-shadow: 0 0 5px;\n  font-family: \"BBH Bartle\";\n}\n\n.date {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  background-color: var(--logo-color);\n  border-radius: 10px;\n  padding: 1rem;\n  box-shadow: 0 0 5px;\n}\n\n.header {\n  grid-area: header;\n  display: flex;\n  justify-content: space-between;\n  padding: 2rem;\n  border-bottom: 2px black solid;\n}\n.sidebar {\n  display: flex;\n  flex-direction: column;\n  grid-area: sidebar;\n  background-color: var(--primary-color);\n  padding: 2rem;\n  gap: 2rem;\n  border-right: 2px black solid;\n}\n.projectslist {\n  padding-top: 1rem;\n  padding-right: 1rem;\n  overflow-y: auto;\n  overflow-x: hidden;\n  scrollbar-width: thin;\n  scrollbar-gutter: 1rem;\n  scrollbar-color: var(--primary-color) var(--alt-color);\n}\n.upcoming {\n  border-bottom: black 2px solid;\n  padding-bottom: 1rem;\n}\n.projects {\n  border-bottom: black 2px dashed;\n  padding-bottom: 1rem;\n}\nul {\n  display: grid;\n  gap: 1rem;\n  grid-auto-rows: minmax(32px, 1fr);\n}\nul > div {\n  display: grid;\n  grid-auto-flow: column;\n  border-bottom: black 2px solid;\n  padding-bottom: 1rem;\n  margin-bottom: 8px;\n  justify-content: start;\n  grid-template-columns: 0.25fr 4fr 0.5fr;\n  border-radius: 5px;\n}\nul > div > svg:last-child {\n  justify-self: end;\n}\nul > div > svg:last-child:hover {\n  cursor: pointer;\n}\nul > div > input {\n  background-color: var(--primary-color);\n  border: none;\n  font-size: 1rem;\n  outline: none;\n  transition: all ease 50ms;\n  margin-left: 0.5rem;\n  margin-right: 0.5rem;\n  padding-left: 0.5rem;\n  padding-right: 0.5rem;\n  margin-top: 3px;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}\nul > div > input:focus {\n  outline: var(--alt-color) solid 2px;\n}\n\n.viewport {\n  grid-area: viewport;\n  overflow-y: scroll;\n  overflow-x: hidden;\n  scrollbar-width: thin;\n  scrollbar-gutter: 1rem;\n  scrollbar-color: var(--primary-color) var(--alt-color);\n}\nbutton {\n  background-color: var(--logo-color);\n  border: none;\n  padding: 1rem;\n  border-radius: 10px;\n  box-shadow: 0 0 2px;\n  transition: ease 10ms all;\n}\nbutton:hover {\n  background-color: #db7272;\n  cursor: pointer;\n}\n.viewport {\n  background-color: var(--alt-color);\n  display: grid;\n  grid-auto-columns: min-content;\n  grid-template-columns: 1fr 1fr 1fr 1fr 1fr;\n  grid-auto-rows: min-content;\n  gap: 1rem;\n  padding: 2rem;\n}\n.addtodo {\n  font-size: 250%;\n  font-weight: bold;\n}\n.prioslect {\n  display: flex;\n  gap: 1rem;\n  align-items: center;\n  justify-content: center;\n}\n\n.project {\n  border-radius: 10px;\n  display: grid;\n  background-color: var(--logo-color);\n  grid-template-columns: 1fr;\n  grid-template-rows: 1fr 1fr 2fr 1fr 1fr;\n  padding: 0.5rem;\n}\n.project > div:last-child {\n  display: flex;\n  align-items: center;\n  justify-content: space-around;\n}\n.project > div:last-child > *:hover {\n  transition: all ease 50ms;\n  cursor: pointer;\n  fill: var(--primary-color);\n}\n.title,\n.due,\n.des {\n  background-color: var(--logo-color);\n  border: none;\n  outline: none;\n  transition: all ease 50ms;\n}\n\n.title {\n  font-weight: bold;\n  font-size: 1.5rem;\n  color: black;\n  margin-bottom: 2px;\n}\n\n.due {\n  font-size: 1rem;\n  color: black;\n}\n\n.des {\n  resize: none;\n}\n\n.title:focus,\n.due:focus,\n.des:focus {\n  outline: #feeac9 solid 2px;\n}\n`, \"\"]);\n// Exports\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);\n\n\n//# sourceURL=webpack://todo-list/./src/style.css?./node_modules/css-loader/dist/cjs.js\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/api.js"
/*!*****************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/api.js ***!
  \*****************************************************/
(module) {

eval("{\n\n/*\n  MIT License http://www.opensource.org/licenses/mit-license.php\n  Author Tobias Koppers @sokra\n*/\nmodule.exports = function (cssWithMappingToString) {\n  var list = [];\n\n  // return the list of modules as css string\n  list.toString = function toString() {\n    return this.map(function (item) {\n      var content = \"\";\n      var needLayer = typeof item[5] !== \"undefined\";\n      if (item[4]) {\n        content += \"@supports (\".concat(item[4], \") {\");\n      }\n      if (item[2]) {\n        content += \"@media \".concat(item[2], \" {\");\n      }\n      if (needLayer) {\n        content += \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\");\n      }\n      content += cssWithMappingToString(item);\n      if (needLayer) {\n        content += \"}\";\n      }\n      if (item[2]) {\n        content += \"}\";\n      }\n      if (item[4]) {\n        content += \"}\";\n      }\n      return content;\n    }).join(\"\");\n  };\n\n  // import a list of modules into the list\n  list.i = function i(modules, media, dedupe, supports, layer) {\n    if (typeof modules === \"string\") {\n      modules = [[null, modules, undefined]];\n    }\n    var alreadyImportedModules = {};\n    if (dedupe) {\n      for (var k = 0; k < this.length; k++) {\n        var id = this[k][0];\n        if (id != null) {\n          alreadyImportedModules[id] = true;\n        }\n      }\n    }\n    for (var _k = 0; _k < modules.length; _k++) {\n      var item = [].concat(modules[_k]);\n      if (dedupe && alreadyImportedModules[item[0]]) {\n        continue;\n      }\n      if (typeof layer !== \"undefined\") {\n        if (typeof item[5] === \"undefined\") {\n          item[5] = layer;\n        } else {\n          item[1] = \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\").concat(item[1], \"}\");\n          item[5] = layer;\n        }\n      }\n      if (media) {\n        if (!item[2]) {\n          item[2] = media;\n        } else {\n          item[1] = \"@media \".concat(item[2], \" {\").concat(item[1], \"}\");\n          item[2] = media;\n        }\n      }\n      if (supports) {\n        if (!item[4]) {\n          item[4] = \"\".concat(supports);\n        } else {\n          item[1] = \"@supports (\".concat(item[4], \") {\").concat(item[1], \"}\");\n          item[4] = supports;\n        }\n      }\n      list.push(item);\n    }\n  };\n  return list;\n};\n\n//# sourceURL=webpack://todo-list/./node_modules/css-loader/dist/runtime/api.js?\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/noSourceMaps.js"
/*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/noSourceMaps.js ***!
  \**************************************************************/
(module) {

eval("{\n\nmodule.exports = function (i) {\n  return i[1];\n};\n\n//# sourceURL=webpack://todo-list/./node_modules/css-loader/dist/runtime/noSourceMaps.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js"
/*!****************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js ***!
  \****************************************************************************/
(module) {

eval("{\n\nvar stylesInDOM = [];\nfunction getIndexByIdentifier(identifier) {\n  var result = -1;\n  for (var i = 0; i < stylesInDOM.length; i++) {\n    if (stylesInDOM[i].identifier === identifier) {\n      result = i;\n      break;\n    }\n  }\n  return result;\n}\nfunction modulesToDom(list, options) {\n  var idCountMap = {};\n  var identifiers = [];\n  for (var i = 0; i < list.length; i++) {\n    var item = list[i];\n    var id = options.base ? item[0] + options.base : item[0];\n    var count = idCountMap[id] || 0;\n    var identifier = \"\".concat(id, \" \").concat(count);\n    idCountMap[id] = count + 1;\n    var indexByIdentifier = getIndexByIdentifier(identifier);\n    var obj = {\n      css: item[1],\n      media: item[2],\n      sourceMap: item[3],\n      supports: item[4],\n      layer: item[5]\n    };\n    if (indexByIdentifier !== -1) {\n      stylesInDOM[indexByIdentifier].references++;\n      stylesInDOM[indexByIdentifier].updater(obj);\n    } else {\n      var updater = addElementStyle(obj, options);\n      options.byIndex = i;\n      stylesInDOM.splice(i, 0, {\n        identifier: identifier,\n        updater: updater,\n        references: 1\n      });\n    }\n    identifiers.push(identifier);\n  }\n  return identifiers;\n}\nfunction addElementStyle(obj, options) {\n  var api = options.domAPI(options);\n  api.update(obj);\n  var updater = function updater(newObj) {\n    if (newObj) {\n      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap && newObj.supports === obj.supports && newObj.layer === obj.layer) {\n        return;\n      }\n      api.update(obj = newObj);\n    } else {\n      api.remove();\n    }\n  };\n  return updater;\n}\nmodule.exports = function (list, options) {\n  options = options || {};\n  list = list || [];\n  var lastIdentifiers = modulesToDom(list, options);\n  return function update(newList) {\n    newList = newList || [];\n    for (var i = 0; i < lastIdentifiers.length; i++) {\n      var identifier = lastIdentifiers[i];\n      var index = getIndexByIdentifier(identifier);\n      stylesInDOM[index].references--;\n    }\n    var newLastIdentifiers = modulesToDom(newList, options);\n    for (var _i = 0; _i < lastIdentifiers.length; _i++) {\n      var _identifier = lastIdentifiers[_i];\n      var _index = getIndexByIdentifier(_identifier);\n      if (stylesInDOM[_index].references === 0) {\n        stylesInDOM[_index].updater();\n        stylesInDOM.splice(_index, 1);\n      }\n    }\n    lastIdentifiers = newLastIdentifiers;\n  };\n};\n\n//# sourceURL=webpack://todo-list/./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertBySelector.js"
/*!********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertBySelector.js ***!
  \********************************************************************/
(module) {

eval("{\n\nvar memo = {};\n\n/* istanbul ignore next  */\nfunction getTarget(target) {\n  if (typeof memo[target] === \"undefined\") {\n    var styleTarget = document.querySelector(target);\n\n    // Special case to return head of iframe instead of iframe itself\n    if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {\n      try {\n        // This will throw an exception if access to iframe is blocked\n        // due to cross-origin restrictions\n        styleTarget = styleTarget.contentDocument.head;\n      } catch (e) {\n        // istanbul ignore next\n        styleTarget = null;\n      }\n    }\n    memo[target] = styleTarget;\n  }\n  return memo[target];\n}\n\n/* istanbul ignore next  */\nfunction insertBySelector(insert, style) {\n  var target = getTarget(insert);\n  if (!target) {\n    throw new Error(\"Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.\");\n  }\n  target.appendChild(style);\n}\nmodule.exports = insertBySelector;\n\n//# sourceURL=webpack://todo-list/./node_modules/style-loader/dist/runtime/insertBySelector.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertStyleElement.js"
/*!**********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertStyleElement.js ***!
  \**********************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction insertStyleElement(options) {\n  var element = document.createElement(\"style\");\n  options.setAttributes(element, options.attributes);\n  options.insert(element, options.options);\n  return element;\n}\nmodule.exports = insertStyleElement;\n\n//# sourceURL=webpack://todo-list/./node_modules/style-loader/dist/runtime/insertStyleElement.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js"
/*!**********************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js ***!
  \**********************************************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{\n\n/* istanbul ignore next  */\nfunction setAttributesWithoutAttributes(styleElement) {\n  var nonce =  true ? __webpack_require__.nc : 0;\n  if (nonce) {\n    styleElement.setAttribute(\"nonce\", nonce);\n  }\n}\nmodule.exports = setAttributesWithoutAttributes;\n\n//# sourceURL=webpack://todo-list/./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleDomAPI.js"
/*!***************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleDomAPI.js ***!
  \***************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction apply(styleElement, options, obj) {\n  var css = \"\";\n  if (obj.supports) {\n    css += \"@supports (\".concat(obj.supports, \") {\");\n  }\n  if (obj.media) {\n    css += \"@media \".concat(obj.media, \" {\");\n  }\n  var needLayer = typeof obj.layer !== \"undefined\";\n  if (needLayer) {\n    css += \"@layer\".concat(obj.layer.length > 0 ? \" \".concat(obj.layer) : \"\", \" {\");\n  }\n  css += obj.css;\n  if (needLayer) {\n    css += \"}\";\n  }\n  if (obj.media) {\n    css += \"}\";\n  }\n  if (obj.supports) {\n    css += \"}\";\n  }\n  var sourceMap = obj.sourceMap;\n  if (sourceMap && typeof btoa !== \"undefined\") {\n    css += \"\\n/*# sourceMappingURL=data:application/json;base64,\".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), \" */\");\n  }\n\n  // For old IE\n  /* istanbul ignore if  */\n  options.styleTagTransform(css, styleElement, options.options);\n}\nfunction removeStyleElement(styleElement) {\n  // istanbul ignore if\n  if (styleElement.parentNode === null) {\n    return false;\n  }\n  styleElement.parentNode.removeChild(styleElement);\n}\n\n/* istanbul ignore next  */\nfunction domAPI(options) {\n  if (typeof document === \"undefined\") {\n    return {\n      update: function update() {},\n      remove: function remove() {}\n    };\n  }\n  var styleElement = options.insertStyleElement(options);\n  return {\n    update: function update(obj) {\n      apply(styleElement, options, obj);\n    },\n    remove: function remove() {\n      removeStyleElement(styleElement);\n    }\n  };\n}\nmodule.exports = domAPI;\n\n//# sourceURL=webpack://todo-list/./node_modules/style-loader/dist/runtime/styleDomAPI.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleTagTransform.js"
/*!*********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleTagTransform.js ***!
  \*********************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction styleTagTransform(css, styleElement) {\n  if (styleElement.styleSheet) {\n    styleElement.styleSheet.cssText = css;\n  } else {\n    while (styleElement.firstChild) {\n      styleElement.removeChild(styleElement.firstChild);\n    }\n    styleElement.appendChild(document.createTextNode(css));\n  }\n}\nmodule.exports = styleTagTransform;\n\n//# sourceURL=webpack://todo-list/./node_modules/style-loader/dist/runtime/styleTagTransform.js?\n}");

/***/ },

/***/ "./node_modules/uuid/dist/native.js"
/*!******************************************!*\
  !*** ./node_modules/uuid/dist/native.js ***!
  \******************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nconst randomUUID = typeof crypto !== 'undefined' && crypto.randomUUID && crypto.randomUUID.bind(crypto);\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({ randomUUID });\n\n\n//# sourceURL=webpack://todo-list/./node_modules/uuid/dist/native.js?\n}");

/***/ },

/***/ "./node_modules/uuid/dist/regex.js"
/*!*****************************************!*\
  !*** ./node_modules/uuid/dist/regex.js ***!
  \*****************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (/^(?:[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/i);\n\n\n//# sourceURL=webpack://todo-list/./node_modules/uuid/dist/regex.js?\n}");

/***/ },

/***/ "./node_modules/uuid/dist/rng.js"
/*!***************************************!*\
  !*** ./node_modules/uuid/dist/rng.js ***!
  \***************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ rng)\n/* harmony export */ });\nlet getRandomValues;\nconst rnds8 = new Uint8Array(16);\nfunction rng() {\n    if (!getRandomValues) {\n        if (typeof crypto === 'undefined' || !crypto.getRandomValues) {\n            throw new Error('crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported');\n        }\n        getRandomValues = crypto.getRandomValues.bind(crypto);\n    }\n    return getRandomValues(rnds8);\n}\n\n\n//# sourceURL=webpack://todo-list/./node_modules/uuid/dist/rng.js?\n}");

/***/ },

/***/ "./node_modules/uuid/dist/stringify.js"
/*!*********************************************!*\
  !*** ./node_modules/uuid/dist/stringify.js ***!
  \*********************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__),\n/* harmony export */   unsafeStringify: () => (/* binding */ unsafeStringify)\n/* harmony export */ });\n/* harmony import */ var _validate_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./validate.js */ \"./node_modules/uuid/dist/validate.js\");\n\nconst byteToHex = [];\nfor (let i = 0; i < 256; ++i) {\n    byteToHex.push((i + 0x100).toString(16).slice(1));\n}\nfunction unsafeStringify(arr, offset = 0) {\n    return (byteToHex[arr[offset + 0]] +\n        byteToHex[arr[offset + 1]] +\n        byteToHex[arr[offset + 2]] +\n        byteToHex[arr[offset + 3]] +\n        '-' +\n        byteToHex[arr[offset + 4]] +\n        byteToHex[arr[offset + 5]] +\n        '-' +\n        byteToHex[arr[offset + 6]] +\n        byteToHex[arr[offset + 7]] +\n        '-' +\n        byteToHex[arr[offset + 8]] +\n        byteToHex[arr[offset + 9]] +\n        '-' +\n        byteToHex[arr[offset + 10]] +\n        byteToHex[arr[offset + 11]] +\n        byteToHex[arr[offset + 12]] +\n        byteToHex[arr[offset + 13]] +\n        byteToHex[arr[offset + 14]] +\n        byteToHex[arr[offset + 15]]).toLowerCase();\n}\nfunction stringify(arr, offset = 0) {\n    const uuid = unsafeStringify(arr, offset);\n    if (!(0,_validate_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"])(uuid)) {\n        throw TypeError('Stringified UUID is invalid');\n    }\n    return uuid;\n}\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (stringify);\n\n\n//# sourceURL=webpack://todo-list/./node_modules/uuid/dist/stringify.js?\n}");

/***/ },

/***/ "./node_modules/uuid/dist/v4.js"
/*!**************************************!*\
  !*** ./node_modules/uuid/dist/v4.js ***!
  \**************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _native_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./native.js */ \"./node_modules/uuid/dist/native.js\");\n/* harmony import */ var _rng_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./rng.js */ \"./node_modules/uuid/dist/rng.js\");\n/* harmony import */ var _stringify_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./stringify.js */ \"./node_modules/uuid/dist/stringify.js\");\n\n\n\nfunction _v4(options, buf, offset) {\n    options = options || {};\n    const rnds = options.random ?? options.rng?.() ?? (0,_rng_js__WEBPACK_IMPORTED_MODULE_1__[\"default\"])();\n    if (rnds.length < 16) {\n        throw new Error('Random bytes length must be >= 16');\n    }\n    rnds[6] = (rnds[6] & 0x0f) | 0x40;\n    rnds[8] = (rnds[8] & 0x3f) | 0x80;\n    if (buf) {\n        offset = offset || 0;\n        if (offset < 0 || offset + 16 > buf.length) {\n            throw new RangeError(`UUID byte range ${offset}:${offset + 15} is out of buffer bounds`);\n        }\n        for (let i = 0; i < 16; ++i) {\n            buf[offset + i] = rnds[i];\n        }\n        return buf;\n    }\n    return (0,_stringify_js__WEBPACK_IMPORTED_MODULE_2__.unsafeStringify)(rnds);\n}\nfunction v4(options, buf, offset) {\n    if (_native_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"].randomUUID && !buf && !options) {\n        return _native_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"].randomUUID();\n    }\n    return _v4(options, buf, offset);\n}\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (v4);\n\n\n//# sourceURL=webpack://todo-list/./node_modules/uuid/dist/v4.js?\n}");

/***/ },

/***/ "./node_modules/uuid/dist/validate.js"
/*!********************************************!*\
  !*** ./node_modules/uuid/dist/validate.js ***!
  \********************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _regex_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./regex.js */ \"./node_modules/uuid/dist/regex.js\");\n\nfunction validate(uuid) {\n    return typeof uuid === 'string' && _regex_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"].test(uuid);\n}\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (validate);\n\n\n//# sourceURL=webpack://todo-list/./node_modules/uuid/dist/validate.js?\n}");

/***/ },

/***/ "./src/scripts/arrayManager.js"
/*!*************************************!*\
  !*** ./src/scripts/arrayManager.js ***!
  \*************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   manageArray: () => (/* binding */ manageArray)\n/* harmony export */ });\nclass manageArray {\n  static findByID(array, id) {\n    let i = 0,\n      searchID = undefined;\n    while (id != searchID && i <= array.length) {\n      searchID = array[i].id;\n      i++;\n    }\n    if (searchID != undefined) return i - 1;\n    else return false;\n  }\n  static delByIndex(array, ind) {\n    array.splice(ind, 1);\n  }\n  static getAllTODOS(array) {\n    let todos = [];\n    for (let i = 0; i < array.length; i++) {\n      for (let j = 0; j < array[i].length; j++) todos.push(array[i][j]);\n    }\n  }\n}\n\n\n\n\n//# sourceURL=webpack://todo-list/./src/scripts/arrayManager.js?\n}");

/***/ },

/***/ "./src/scripts/domSwithcer.js"
/*!************************************!*\
  !*** ./src/scripts/domSwithcer.js ***!
  \************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   switchManager: () => (/* binding */ switchManager)\n/* harmony export */ });\n/* harmony import */ var _arrayManager__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./arrayManager */ \"./src/scripts/arrayManager.js\");\n/* harmony import */ var _mangeViewport__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./mangeViewport */ \"./src/scripts/mangeViewport.js\");\n/* harmony import */ var _sidebarProjects__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./sidebarProjects */ \"./src/scripts/sidebarProjects.js\");\n\n\n\nclass switchManager {\n  static #active = undefined;\n  static switchProjects(target) {\n    const isActive = this.#checkActive();\n    if (target.tagName == \"DIV\") {\n      target.style.backgroundColor = \"#fd7979\";\n      target.children[1].style.backgroundColor = \"#fd7979\";\n      if (isActive && target.id != this.#active)\n        this.#switchActive(this.#active);\n      this.#active = target.id;\n      _mangeViewport__WEBPACK_IMPORTED_MODULE_1__.viewportManager.panelSelector(target.id);\n    } else if (target.classList.contains(\"del\")) {\n      //pass\n    } else {\n      target.parentElement.style.backgroundColor = \"#fd7979\";\n      target.parentElement.children[1].style.backgroundColor = \"#fd7979\";\n      if (isActive && target.parentElement.id != this.#active)\n        this.#switchActive(this.#active);\n      this.#active = target.parentElement.id;\n      _mangeViewport__WEBPACK_IMPORTED_MODULE_1__.viewportManager.panelSelector(target.parentElement.id);\n    }\n  }\n  static getActiveID() {\n    return this.#active;\n  }\n  static #checkActive() {\n    if (this.#active != undefined) return true;\n    else return false;\n  }\n  static #switchActive(id) {\n    const target = document.getElementById(`${id}`);\n    target.style.backgroundColor = \"\";\n    target.children[1].style.backgroundColor = \"\";\n  }\n\n  static setActiveNull(id) {\n    if (this.#active == `${id}`) this.#active = undefined;\n  }\n  static removeAddButton(id) {\n    if (this.#active == `${id}`) _mangeViewport__WEBPACK_IMPORTED_MODULE_1__.viewportManager.clearViewport();\n  }\n}\n\n\n\n//# sourceURL=webpack://todo-list/./src/scripts/domSwithcer.js?\n}");

/***/ },

/***/ "./src/scripts/index.js"
/*!******************************!*\
  !*** ./src/scripts/index.js ***!
  \******************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _style_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../style.css */ \"./src/style.css\");\n/* harmony import */ var _sidebarProjects__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./sidebarProjects */ \"./src/scripts/sidebarProjects.js\");\n\n\n(function () {\n  const DATE = new Date();\n  const today = DATE.toLocaleDateString();\n  const date = document.querySelector(\".date\");\n  date.innerHTML = today;\n})();\n_sidebarProjects__WEBPACK_IMPORTED_MODULE_1__.sidebarProject.getProjects();\n_sidebarProjects__WEBPACK_IMPORTED_MODULE_1__.sidebarProject.showProjects();\n_sidebarProjects__WEBPACK_IMPORTED_MODULE_1__.sidebarProject.createProject();\n\n\n//# sourceURL=webpack://todo-list/./src/scripts/index.js?\n}");

/***/ },

/***/ "./src/scripts/managelocalstorage.js"
/*!*******************************************!*\
  !*** ./src/scripts/managelocalstorage.js ***!
  \*******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   storageManager: () => (/* binding */ storageManager)\n/* harmony export */ });\nclass storageManager {\n  static storageAvailable(type) {\n    let storage;\n    try {\n      storage = window[type];\n      const x = \"__storage_test__\";\n      storage.setItem(x, x);\n      storage.removeItem(x);\n      return true;\n    } catch (e) {\n      return (\n        e instanceof DOMException &&\n        e.name === \"QuotaExceededError\" &&\n        // acknowledge QuotaExceededError only if there's something already stored\n        storage &&\n        storage.length !== 0\n      );\n    }\n  }\n  static saveProjectstoStorage(projects) {\n    localStorage.setItem(\"projects\", JSON.stringify(projects));\n  }\n  static getProjectsfromStorage() {\n    return JSON.parse(localStorage.getItem(\"projects\"));\n  }\n}\n\n\n\n//# sourceURL=webpack://todo-list/./src/scripts/managelocalstorage.js?\n}");

/***/ },

/***/ "./src/scripts/mangeViewport.js"
/*!**************************************!*\
  !*** ./src/scripts/mangeViewport.js ***!
  \**************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   viewportManager: () => (/* binding */ viewportManager)\n/* harmony export */ });\n/* harmony import */ var _sidebarProjects__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./sidebarProjects */ \"./src/scripts/sidebarProjects.js\");\n/* harmony import */ var _arrayManager__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./arrayManager */ \"./src/scripts/arrayManager.js\");\n/* harmony import */ var _viewportTodos__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./viewportTodos */ \"./src/scripts/viewportTodos.js\");\n\n\n\nclass viewportManager {\n  static #viewport = document.querySelector(\".viewport\");\n  static panelSelector(id) {\n    this.clearViewport();\n    if (id == undefined) this.#showUpcoming();\n    else {\n      this.#createMakeTODOButton(id);\n      this.#showTODOS(id);\n    }\n  }\n  static #showUpcoming() {}\n  static #showTODOS(id) {\n    const array = _sidebarProjects__WEBPACK_IMPORTED_MODULE_0__.sidebarProject.getProjectsArray();\n    const ind = _arrayManager__WEBPACK_IMPORTED_MODULE_1__.manageArray.findByID(array, id);\n    for (let i = 0; i < array[ind].todos.length; i++) {\n      const [todo, _] = _viewportTodos__WEBPACK_IMPORTED_MODULE_2__.TODO.makeTODO(\n        array[ind].todos[i].title,\n        array[ind].todos[i].dueDate,\n        array[ind].todos[i].des,\n        array[ind].todos[i].priority,\n        array[ind].todos[i].done,\n        array[ind].todos[i].id\n      );\n      this.#viewport.appendChild(todo);\n    }\n  }\n  static #createMakeTODOButton(id) {\n    const button = document.createElement(\"button\");\n    button.className = \"addtodo\";\n    button.textContent = \"ADD TODO\";\n    button.style.minWidth = \"283px\";\n    button.style.minHeight = \"202px\";\n    button.id = id;\n    button.addEventListener(\"click\", (e) => {\n      const [todo, todoObj] = _viewportTodos__WEBPACK_IMPORTED_MODULE_2__.TODO.makeTODO();\n      this.#viewport.appendChild(todo);\n      _sidebarProjects__WEBPACK_IMPORTED_MODULE_0__.sidebarProject.addTODOToProject(id, todoObj);\n    });\n    this.#viewport.appendChild(button);\n  }\n  static clearViewport() {\n    this.#viewport.innerHTML = \"\";\n  }\n}\n\n\n\n\n//# sourceURL=webpack://todo-list/./src/scripts/mangeViewport.js?\n}");

/***/ },

/***/ "./src/scripts/sidebarProjects.js"
/*!****************************************!*\
  !*** ./src/scripts/sidebarProjects.js ***!
  \****************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   sidebarProject: () => (/* binding */ sidebarProject)\n/* harmony export */ });\n/* harmony import */ var _domSwithcer__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./domSwithcer */ \"./src/scripts/domSwithcer.js\");\n/* harmony import */ var uuid__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! uuid */ \"./node_modules/uuid/dist/v4.js\");\n/* harmony import */ var _arrayManager__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./arrayManager */ \"./src/scripts/arrayManager.js\");\n/* harmony import */ var _managelocalstorage__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./managelocalstorage */ \"./src/scripts/managelocalstorage.js\");\n\n\n\n\nclass sidebarProject {\n  static #makeProjectButton = document.querySelector(\".sidebar > button\");\n  static #projectList = document.querySelector(\".projectslist > ul\");\n  static #projects = [];\n\n  static getProjects() {\n    const projects = _managelocalstorage__WEBPACK_IMPORTED_MODULE_3__.storageManager.getProjectsfromStorage();\n    if (projects != null) this.#projects = projects;\n    else this.#projects = [];\n  }\n  static getProjectsArray() {\n    return this.#projects;\n  }\n  static updateProjectPriority(ind, todoid, value) {\n    this.#projects[ind].todos[todoid].priority = value;\n    _managelocalstorage__WEBPACK_IMPORTED_MODULE_3__.storageManager.saveProjectstoStorage(this.#projects);\n  }\n  static updateTitle(ind, todoid, value) {\n    this.#projects[ind].todos[todoid].title = value;\n    _managelocalstorage__WEBPACK_IMPORTED_MODULE_3__.storageManager.saveProjectstoStorage(this.#projects);\n  }\n  static updateDue(ind, todoid, value) {\n    this.#projects[ind].todos[todoid].dueDate = value;\n    _managelocalstorage__WEBPACK_IMPORTED_MODULE_3__.storageManager.saveProjectstoStorage(this.#projects);\n  }\n  static updateDes(ind, todoid, value) {\n    this.#projects[ind].todos[todoid].des = value;\n    _managelocalstorage__WEBPACK_IMPORTED_MODULE_3__.storageManager.saveProjectstoStorage(this.#projects);\n  }\n  static updateDone(ind, todoid) {\n    let value = this.#projects[ind].todos[todoid].done;\n    this.#projects[ind].todos[todoid].done = !value;\n    _managelocalstorage__WEBPACK_IMPORTED_MODULE_3__.storageManager.saveProjectstoStorage(this.#projects);\n    return !value;\n  }\n  static delTodo(ind, todoid) {\n    _arrayManager__WEBPACK_IMPORTED_MODULE_2__.manageArray.delByIndex(this.#projects[ind].todos, todoid);\n    _managelocalstorage__WEBPACK_IMPORTED_MODULE_3__.storageManager.saveProjectstoStorage(this.#projects);\n  }\n  static createProject() {\n    this.#makeProjectButton.addEventListener(\"click\", (e) => {\n      const project = this.#makeProject();\n      this.#projectList.appendChild(project);\n    });\n  }\n  static showProjects() {\n    for (let i = 0; i < this.#projects.length; i++) {\n      const project = this.#makeProjectsFromObj(this.#projects[i]);\n      this.#projectList.appendChild(project);\n    }\n  }\n  static #makeProjectsFromObj(item) {\n    const project = document.createElement(\"div\");\n    const slider = this.#makeSliderSVG();\n    const name = this.#createProjectName(item.name);\n    const del = this.#createDeleteSVG();\n    project.appendChild(slider);\n    project.appendChild(name);\n    project.appendChild(del);\n    project.addEventListener(\"click\", (e) =>\n      _domSwithcer__WEBPACK_IMPORTED_MODULE_0__.switchManager.switchProjects(e.target)\n    );\n    const id = item.id;\n    project.id = id;\n    return project;\n  }\n  static #makeProject() {\n    const project = document.createElement(\"div\");\n    const slider = this.#makeSliderSVG();\n    const name = this.#createProjectName();\n    const del = this.#createDeleteSVG();\n    project.appendChild(slider);\n    project.appendChild(name);\n    project.appendChild(del);\n    project.addEventListener(\"click\", (e) =>\n      _domSwithcer__WEBPACK_IMPORTED_MODULE_0__.switchManager.switchProjects(e.target)\n    );\n    const id = this.#addtoProjectArray();\n    project.id = id;\n    return project;\n  }\n  static #addtoProjectArray() {\n    const uuid = (0,uuid__WEBPACK_IMPORTED_MODULE_1__[\"default\"])();\n    const obj = { id: uuid, name: \"Title\", todos: [] };\n    this.#projects.push(obj);\n    _managelocalstorage__WEBPACK_IMPORTED_MODULE_3__.storageManager.saveProjectstoStorage(this.#projects);\n    return uuid;\n  }\n  static #makeSliderSVG() {\n    const slider = document.createElementNS(\n      \"http://www.w3.org/2000/svg\",\n      \"svg\"\n    );\n    const sliderPath = document.createElementNS(\n      \"http://www.w3.org/2000/svg\",\n      \"path\"\n    );\n    sliderPath.setAttribute(\n      \"d\",\n      \"M120-120v-80h720v80H120Zm0-320v-80h720v80H120Zm0-320v-80h720v80H120Z\"\n    );\n    slider.setAttribute(\"height\", \"24px\");\n    slider.setAttribute(\"viewBox\", \"0 -960 960 960\");\n    slider.setAttribute(\"width\", \"24px\");\n    slider.setAttribute(\"fill\", \"#000000\");\n    slider.appendChild(sliderPath);\n    return slider;\n  }\n  static #createProjectName(Name = \"Title\") {\n    const name = document.createElement(\"input\");\n    name.type = \"text\";\n    name.name = Name;\n    name.setAttribute(\"value\", Name);\n    name.textContent = Name;\n    name.addEventListener(\"blur\", (e) => {\n      const value = e.target.value;\n      this.#updateName(e.target.parentElement.id, value);\n    });\n    return name;\n  }\n  static #updateName(projectID, value) {\n    const projects = sidebarProject.getProjectsArray();\n    const projectind = _arrayManager__WEBPACK_IMPORTED_MODULE_2__.manageArray.findByID(projects, projectID);\n    this.#projects[projectind].name = value;\n    _managelocalstorage__WEBPACK_IMPORTED_MODULE_3__.storageManager.saveProjectstoStorage(this.#projects);\n  }\n  static #createDeleteSVG() {\n    const del = document.createElementNS(\"http://www.w3.org/2000/svg\", \"svg\");\n    const delPath = document.createElementNS(\n      \"http://www.w3.org/2000/svg\",\n      \"path\"\n    );\n    delPath.setAttribute(\n      \"d\",\n      \"M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z\"\n    );\n    del.setAttribute(\"height\", \"24px\");\n    del.setAttribute(\"viewBox\", \"0 -960 960 960\");\n    del.setAttribute(\"width\", \"24px\");\n    del.setAttribute(\"fill\", \"#000000\");\n    del.classList.add(\"del\");\n    delPath.classList.add(\"del\");\n    del.appendChild(delPath);\n    del.addEventListener(\"click\", (e) =>\n      this.#delProject(e.target.parentElement)\n    );\n    return del;\n  }\n  static #delProject(targetParent) {\n    if (targetParent.parentElement.tagName == \"UL\") {\n      targetParent.remove();\n      //delete from array\n      _arrayManager__WEBPACK_IMPORTED_MODULE_2__.manageArray.delByIndex(\n        this.#projects,\n        _arrayManager__WEBPACK_IMPORTED_MODULE_2__.manageArray.findByID(this.#projects, targetParent.id)\n      );\n      _domSwithcer__WEBPACK_IMPORTED_MODULE_0__.switchManager.removeAddButton(targetParent.id);\n      _domSwithcer__WEBPACK_IMPORTED_MODULE_0__.switchManager.setActiveNull(targetParent.id);\n    } else {\n      targetParent.parentElement.remove();\n      //delete from array\n      _arrayManager__WEBPACK_IMPORTED_MODULE_2__.manageArray.delByIndex(\n        this.#projects,\n        _arrayManager__WEBPACK_IMPORTED_MODULE_2__.manageArray.findByID(this.#projects, targetParent.parentElement.id)\n      );\n      _domSwithcer__WEBPACK_IMPORTED_MODULE_0__.switchManager.removeAddButton(targetParent.parentElement.id);\n      _domSwithcer__WEBPACK_IMPORTED_MODULE_0__.switchManager.setActiveNull(targetParent.parentElement.id);\n    }\n    _managelocalstorage__WEBPACK_IMPORTED_MODULE_3__.storageManager.saveProjectstoStorage(this.#projects);\n  }\n  static addTODOToProject(id, todoObj) {\n    this.#projects[_arrayManager__WEBPACK_IMPORTED_MODULE_2__.manageArray.findByID(this.#projects, id)].todos.push(\n      todoObj\n    );\n    _managelocalstorage__WEBPACK_IMPORTED_MODULE_3__.storageManager.saveProjectstoStorage(this.#projects);\n  }\n}\n\n\n\n\n//# sourceURL=webpack://todo-list/./src/scripts/sidebarProjects.js?\n}");

/***/ },

/***/ "./src/scripts/todoManager.js"
/*!************************************!*\
  !*** ./src/scripts/todoManager.js ***!
  \************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   TODOManager: () => (/* binding */ TODOManager)\n/* harmony export */ });\nclass TODOManager {\n  static getPriority(todoid) {\n    const todos = document.getElementsByName(todoid);\n    {\n      for (let j = 0; j <= 2; j++) {\n        if (todos[j].checked) {\n          return todos[j].previousElementSibling.textContent;\n        }\n      }\n    }\n  }\n  static getTitle(todoid) {\n    const title = document.getElementById(todoid).firstChild;\n    {\n      return title.value;\n    }\n  }\n  static getDue(todoid) {\n    const due = document.getElementById(todoid).children[1].lastChild;\n    {\n      return due.value;\n    }\n  }\n  static getDes(todoid) {\n    const due = document.getElementById(todoid).children[2];\n    {\n      return due.value;\n    }\n  }\n}\n\n\n\n//# sourceURL=webpack://todo-list/./src/scripts/todoManager.js?\n}");

/***/ },

/***/ "./src/scripts/viewportTodos.js"
/*!**************************************!*\
  !*** ./src/scripts/viewportTodos.js ***!
  \**************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   TODO: () => (/* binding */ TODO)\n/* harmony export */ });\n/* harmony import */ var uuid__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! uuid */ \"./node_modules/uuid/dist/v4.js\");\n/* harmony import */ var _todoManager__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./todoManager */ \"./src/scripts/todoManager.js\");\n/* harmony import */ var _domSwithcer__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./domSwithcer */ \"./src/scripts/domSwithcer.js\");\n/* harmony import */ var _arrayManager__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./arrayManager */ \"./src/scripts/arrayManager.js\");\n/* harmony import */ var _sidebarProjects__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./sidebarProjects */ \"./src/scripts/sidebarProjects.js\");\nconst date = new Date();\nconst day = date.getDate();\nconst month = date.getMonth() + 1;\nconst year = date.getFullYear();\n\n\n\n\n\n\nclass TODO {\n  static makeTODO(\n    Title = \"Title\",\n    date = `${year}-${month}-${day + 1}`,\n    des = \"Task Description\",\n    prio = undefined,\n    done = false,\n    id = (0,uuid__WEBPACK_IMPORTED_MODULE_0__[\"default\"])()\n  ) {\n    const project = document.createElement(\"div\");\n    project.className = \"project\";\n\n    // Title input\n    const title = this.#makeTitle(Title);\n    // Due date\n    const [dueSpan, dueInput] = this.#makeDue(date);\n    // Description\n    const textarea = this.#makeTextarea(des);\n    // Priority section\n    // Icons container\n    const iconsDiv = this.#makeIcons(done);\n    // ID\n    project.id = id;\n\n    ////////////////////////\n    title.addEventListener(\"blur\", (e) => {\n      const titleValue = _todoManager__WEBPACK_IMPORTED_MODULE_1__.TODOManager.getTitle(id);\n      const [projectind, todoid] = this.#getProjectIndandTodoID(e);\n      _sidebarProjects__WEBPACK_IMPORTED_MODULE_4__.sidebarProject.updateTitle(projectind, todoid, titleValue);\n    });\n    /////////////////////////\n    dueInput.addEventListener(\"blur\", (e) => {\n      const dueValue = _todoManager__WEBPACK_IMPORTED_MODULE_1__.TODOManager.getDue(id);\n      const [projectind, todoid] = this.#getProjectIndandTodoID(e);\n      _sidebarProjects__WEBPACK_IMPORTED_MODULE_4__.sidebarProject.updateDue(projectind, todoid, dueValue);\n    });\n    /////////////////////////\n    textarea.addEventListener(\"blur\", (e) => {\n      const desValue = _todoManager__WEBPACK_IMPORTED_MODULE_1__.TODOManager.getDes(id);\n      const [projectind, todoid] = this.#getProjectIndandTodoID(e);\n      _sidebarProjects__WEBPACK_IMPORTED_MODULE_4__.sidebarProject.updateDes(projectind, todoid, desValue);\n    });\n    /////////////////////////\n    const prioSelect = this.#makePriority(id, prio);\n    prioSelect.addEventListener(\"click\", (e) => {\n      const prioValue = _todoManager__WEBPACK_IMPORTED_MODULE_1__.TODOManager.getPriority(id);\n      const [projectind, todoid] = this.#getProjectIndandTodoID(e);\n      _sidebarProjects__WEBPACK_IMPORTED_MODULE_4__.sidebarProject.updateProjectPriority(projectind, todoid, prioValue);\n    });\n    ////////////////////\n\n    project.append(title, dueSpan, textarea, prioSelect, iconsDiv);\n\n    return [\n      project,\n      {\n        title: Title,\n        dueDate: date,\n        des: des,\n        priority: prio,\n        done: done,\n        id: id,\n      },\n    ];\n  }\n\n  static #getProjectIndandTodoID(e) {\n    const projects = _sidebarProjects__WEBPACK_IMPORTED_MODULE_4__.sidebarProject.getProjectsArray();\n    const projectind = _arrayManager__WEBPACK_IMPORTED_MODULE_3__.manageArray.findByID(\n      projects,\n      _domSwithcer__WEBPACK_IMPORTED_MODULE_2__.switchManager.getActiveID()\n    );\n    const todoid = _arrayManager__WEBPACK_IMPORTED_MODULE_3__.manageArray.findByID(\n      projects[projectind].todos,\n      this.#findIDFromClick(e.target)\n    );\n\n    return [projectind, todoid];\n  }\n  static #findIDFromClick(event) {\n    if (event.parentElement.className == \"project\")\n      return event.parentElement.id;\n    else return event.parentElement.parentElement.id;\n  }\n  static #makeTitle(Title) {\n    const title = document.createElement(\"input\");\n    title.type = \"text\";\n    title.name = \"title\";\n    title.className = \"title\";\n    title.setAttribute(\"value\", Title);\n    return title;\n  }\n  static #makeDue(date) {\n    const dueSpan = document.createElement(\"span\");\n    dueSpan.textContent = \"Due to : \";\n\n    const dueInput = document.createElement(\"input\");\n    dueInput.type = \"date\";\n    dueInput.name = \"due\";\n    dueInput.className = \"due\";\n    dueInput.setAttribute(\"value\", date);\n\n    dueSpan.appendChild(dueInput);\n    return [dueSpan, dueInput];\n  }\n  static #makeTextarea(Description) {\n    const textarea = document.createElement(\"textarea\");\n    textarea.name = \"des\";\n    textarea.className = \"des\";\n    textarea.textContent = Description;\n    return textarea;\n  }\n  static #makePriority(prioid, prio) {\n    const prioSelect = document.createElement(\"div\");\n    prioSelect.className = \"prioslect\";\n\n    function createRadio(labelText, className) {\n      const label = document.createElement(\"label\");\n      label.textContent = labelText;\n\n      const input = document.createElement(\"input\");\n      input.type = \"radio\";\n      input.name = prioid;\n      input.className = className;\n      if (labelText == prio) input.checked = true;\n      prioSelect.append(label, input);\n    }\n\n    createRadio(\"Low\", \"low\");\n    createRadio(\"Medium\", \"med\");\n    createRadio(\"High\", \"high\");\n\n    return prioSelect;\n  }\n  static #makeIcons(done) {\n    const iconsDiv = document.createElement(\"div\");\n\n    const checkSVG = document.createElementNS(\n      \"http://www.w3.org/2000/svg\",\n      \"svg\"\n    );\n    checkSVG.setAttribute(\"xmlns\", \"http://www.w3.org/2000/svg\");\n    checkSVG.setAttribute(\"height\", \"24px\");\n    checkSVG.setAttribute(\"viewBox\", \"0 -960 960 960\");\n    checkSVG.setAttribute(\"width\", \"24px\");\n    checkSVG.setAttribute(\"fill\", \"#000000\");\n\n    const checkPath = document.createElementNS(\n      \"http://www.w3.org/2000/svg\",\n      \"path\"\n    );\n    if (done) {\n      checkPath.setAttribute(\n        \"d\",\n        \"M873-88 609-352 495-238 269-464l56-58 170 170 56-56-414-414 56-58 736 736-56 56ZM269-238 43-464l56-56 170 170 56 56-56 56Zm452-226-56-56 196-196 58 54-198 198ZM607-578l-56-56 86-86 56 56-86 86Z\"\n      );\n    } else {\n      checkPath.setAttribute(\n        \"d\",\n        \"M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z\"\n      );\n    }\n    checkSVG.appendChild(checkPath);\n\n    checkSVG.addEventListener(\"click\", (e) => this.#switchDone(e));\n\n    const deleteSVG = document.createElementNS(\n      \"http://www.w3.org/2000/svg\",\n      \"svg\"\n    );\n    deleteSVG.setAttribute(\"xmlns\", \"http://www.w3.org/2000/svg\");\n    deleteSVG.setAttribute(\"height\", \"24px\");\n    deleteSVG.setAttribute(\"viewBox\", \"0 -960 960 960\");\n    deleteSVG.setAttribute(\"width\", \"24px\");\n    deleteSVG.setAttribute(\"fill\", \"#000000\");\n\n    const deletePath = document.createElementNS(\n      \"http://www.w3.org/2000/svg\",\n      \"path\"\n    );\n    deletePath.setAttribute(\n      \"d\",\n      \"M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z\"\n    );\n    deleteSVG.appendChild(deletePath);\n    deleteSVG.addEventListener(\"click\", (e) => this.#delTODO(e));\n    iconsDiv.append(checkSVG, deleteSVG);\n    return iconsDiv;\n  }\n  static #switchDone(e) {\n    const projects = _sidebarProjects__WEBPACK_IMPORTED_MODULE_4__.sidebarProject.getProjectsArray();\n    const projectind = _arrayManager__WEBPACK_IMPORTED_MODULE_3__.manageArray.findByID(\n      projects,\n      _domSwithcer__WEBPACK_IMPORTED_MODULE_2__.switchManager.getActiveID()\n    );\n    let todoid;\n    if (e.target.tagName == \"svg\") {\n      todoid = e.target.parentElement.parentElement.id;\n      e = e.target;\n    } else {\n      todoid = e.target.parentElement.parentElement.parentElement.id;\n      e = e.target.parentElement;\n    }\n\n    todoid = _arrayManager__WEBPACK_IMPORTED_MODULE_3__.manageArray.findByID(projects[projectind].todos, todoid);\n    const state = _sidebarProjects__WEBPACK_IMPORTED_MODULE_4__.sidebarProject.updateDone(projectind, todoid);\n    if (state) {\n      this.#marksasDoneIcon(e);\n    } else {\n      this.#markasUndoneIcon(e);\n    }\n  }\n  static #marksasDoneIcon(e) {\n    e.firstChild.setAttribute(\n      \"d\",\n      \"M873-88 609-352 495-238 269-464l56-58 170 170 56-56-414-414 56-58 736 736-56 56ZM269-238 43-464l56-56 170 170 56 56-56 56Zm452-226-56-56 196-196 58 54-198 198ZM607-578l-56-56 86-86 56 56-86 86Z\"\n    );\n  }\n  static #markasUndoneIcon(e) {\n    e.firstChild.setAttribute(\n      \"d\",\n      \"M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z\"\n    );\n  }\n  static #delTODO(e) {\n    const projects = _sidebarProjects__WEBPACK_IMPORTED_MODULE_4__.sidebarProject.getProjectsArray();\n    const projectind = _arrayManager__WEBPACK_IMPORTED_MODULE_3__.manageArray.findByID(\n      projects,\n      _domSwithcer__WEBPACK_IMPORTED_MODULE_2__.switchManager.getActiveID()\n    );\n    let todoid;\n    if (e.target.tagName == \"svg\") {\n      todoid = e.target.parentElement.parentElement.id;\n    } else {\n      todoid = e.target.parentElement.parentElement.parentElement.id;\n    }\n    const todo = document.getElementById(`${todoid}`);\n    todo.remove();\n    todoid = _arrayManager__WEBPACK_IMPORTED_MODULE_3__.manageArray.findByID(projects[projectind].todos, todoid);\n    _sidebarProjects__WEBPACK_IMPORTED_MODULE_4__.sidebarProject.delTodo(projectind, todoid);\n  }\n}\n\n\n\n//# sourceURL=webpack://todo-list/./src/scripts/viewportTodos.js?\n}");

/***/ },

/***/ "./src/style.css"
/*!***********************!*\
  !*** ./src/style.css ***!
  \***********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ \"./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleDomAPI.js */ \"./node_modules/style-loader/dist/runtime/styleDomAPI.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertBySelector.js */ \"./node_modules/style-loader/dist/runtime/insertBySelector.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ \"./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertStyleElement.js */ \"./node_modules/style-loader/dist/runtime/insertStyleElement.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleTagTransform.js */ \"./node_modules/style-loader/dist/runtime/styleTagTransform.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);\n/* harmony import */ var _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../node_modules/css-loader/dist/cjs.js!./style.css */ \"./node_modules/css-loader/dist/cjs.js!./src/style.css\");\n\n      \n      \n      \n      \n      \n      \n      \n      \n      \n\nvar options = {};\n\noptions.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());\noptions.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());\noptions.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, \"head\");\noptions.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());\noptions.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());\n\nvar update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"], options);\n\n\n\n\n       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"] && _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals ? _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals : undefined);\n\n\n//# sourceURL=webpack://todo-list/./src/style.css?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Check if module exists (development only)
/******/ 		if (__webpack_modules__[moduleId] === undefined) {
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/nonce */
/******/ 	(() => {
/******/ 		__webpack_require__.nc = undefined;
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./src/scripts/index.js");
/******/ 	
/******/ })()
;