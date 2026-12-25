// 由 npm run build 从 TypeScript 生成。

var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name4 in all)
    __defProp(target, name4, { get: all[name4], enumerable: !0 });
};

// <define:__EVENT_SCRIPTS_SKILL__>
var define_EVENT_SCRIPTS_SKILL_default = { name: "event-scripts", description: "用于配置 DSH 事件脚本、管理脚本工作区、编写与调试 TypeScript Hook。", content: `# DSH 事件脚本

每个 Hook 将一个 DSH 事件绑定到一个 TypeScript 入口文件。

## 操作要求

1. 使用 \`list\` 确定目标工作区。用户未指定时，须确认使用已有工作区或新建工作区。
2. 编写前通过 \`sdk\` 查阅类型声明，通过 \`events\` 和 \`describe\` 核对事件。创建入口前须确认 Hook 名称、事件和文件名。
3. 修改前读取最新版本。变更触发时机、统计范围、阈值或数据保存方式须经用户同意。
4. 每个已勾选的入口均须有测试断言。交付前执行 \`verify\` 和 \`status\`，按[验收条件](references/testing/verify.md)核对版本。交付说明须列明验收结果、用例数、断言数、未覆盖的入口和运行状态。

## 权限限制

- 脚本操作仅限用户指定的工作区、公开 SDK 和 \`event_scripts\` 工具。技能文档通过目录中的相对链接读取。
- 禁止探测内部 HTTP 接口、查找凭据、读取插件或宿主实现及其他会话记录、解包应用、修改索引或文件时间、启动、停用或重新安装插件。禁止绕过权限限制。
- SDK 缺少所需功能、权限不足或宿主未就绪时，须说明原因和影响，等待用户决定。删除和修复须由用户确认，工作区由用户开启。

## 文档目录

### 脚本开发

- [脚本工作区](references/scripts/project.md)
- [Hook 绑定](references/scripts/hooks.md)
- [文件读写与版本冲突](references/scripts/files.md)
- [事件类型与返回值](references/scripts/events.md)
- [SDK 与脚本入口](references/scripts/context.md)
- [共享变量与作用域](references/scripts/variables.md)
- [脚本参数与生效范围](references/scripts/config.md)
- [请求用量与缓存命中率](references/scripts/usage.md)
- [命令、消息投递与附件](references/scripts/delivery.md)

### 测试与交付

- [模拟测试用例](references/testing/cases.md)
- [验收条件与运行状态](references/testing/verify.md)
- [故障诊断与修复](references/testing/diagnose.md)

### 用户操作

- [工作台与回收站](references/user/workbench.md)
- [调试日志与执行记录](references/user/debug.md)
- [本地命令行](references/user/cli.md)`, source: "bundled" };

// src/host/skill/policy.ts
import { realpathSync } from "node:fs";
import { extname, isAbsolute, join as join10, relative, sep } from "node:path";

// src/host/platform/records.ts
function record(val) {
  return val && typeof val == "object" && !Array.isArray(val) ? val : {};
}
var str = (v) => typeof v == "string" ? v : "", count = (v) => typeof v == "number" && Number.isSafeInteger(v) && v >= 0 ? v : null;
function textOfRecord(m) {
  return Array.isArray(m.content) ? m.content.map((b) => record(b).type === "text" ? str(record(b).text) : "").join("") : "";
}

// node_modules/zod/v4/classic/external.js
var external_exports = {};
__export(external_exports, {
  $brand: () => $brand,
  $input: () => $input,
  $output: () => $output,
  INVALID: () => INVALID,
  NEVER: () => NEVER,
  TimePrecision: () => TimePrecision,
  ZodAny: () => ZodAny,
  ZodArray: () => ZodArray,
  ZodBase64: () => ZodBase64,
  ZodBase64URL: () => ZodBase64URL,
  ZodBigInt: () => ZodBigInt,
  ZodBigIntFormat: () => ZodBigIntFormat,
  ZodBoolean: () => ZodBoolean,
  ZodCIDRv4: () => ZodCIDRv4,
  ZodCIDRv6: () => ZodCIDRv6,
  ZodCUID: () => ZodCUID,
  ZodCUID2: () => ZodCUID2,
  ZodCatch: () => ZodCatch,
  ZodCodec: () => ZodCodec,
  ZodCompileAsyncError: () => ZodCompileAsyncError,
  ZodCompileUnsupportedError: () => ZodCompileUnsupportedError,
  ZodCreditCard: () => ZodCreditCard,
  ZodCustom: () => ZodCustom,
  ZodCustomStringFormat: () => ZodCustomStringFormat,
  ZodDate: () => ZodDate,
  ZodDefault: () => ZodDefault,
  ZodDiscriminatedUnion: () => ZodDiscriminatedUnion,
  ZodE164: () => ZodE164,
  ZodEmail: () => ZodEmail,
  ZodEmoji: () => ZodEmoji,
  ZodEnum: () => ZodEnum,
  ZodError: () => ZodError,
  ZodExactOptional: () => ZodExactOptional,
  ZodFile: () => ZodFile,
  ZodFirstPartyTypeKind: () => ZodFirstPartyTypeKind,
  ZodFunction: () => ZodFunction,
  ZodGUID: () => ZodGUID,
  ZodIBAN: () => ZodIBAN,
  ZodIPv4: () => ZodIPv4,
  ZodIPv6: () => ZodIPv6,
  ZodISODate: () => ZodISODate,
  ZodISODateTime: () => ZodISODateTime,
  ZodISODuration: () => ZodISODuration,
  ZodISOTime: () => ZodISOTime,
  ZodInstanceOf: () => ZodInstanceOf,
  ZodIntersection: () => ZodIntersection,
  ZodIssueCode: () => ZodIssueCode,
  ZodJWT: () => ZodJWT,
  ZodKSUID: () => ZodKSUID,
  ZodLazy: () => ZodLazy,
  ZodLiteral: () => ZodLiteral,
  ZodMAC: () => ZodMAC,
  ZodMap: () => ZodMap,
  ZodNaN: () => ZodNaN,
  ZodNanoID: () => ZodNanoID,
  ZodNever: () => ZodNever,
  ZodNonOptional: () => ZodNonOptional,
  ZodNull: () => ZodNull,
  ZodNullable: () => ZodNullable,
  ZodNumber: () => ZodNumber,
  ZodNumberFormat: () => ZodNumberFormat,
  ZodObject: () => ZodObject,
  ZodOptional: () => ZodOptional,
  ZodPipe: () => ZodPipe,
  ZodPrefault: () => ZodPrefault,
  ZodPreprocess: () => ZodPreprocess,
  ZodPromise: () => ZodPromise,
  ZodReadonly: () => ZodReadonly,
  ZodRealError: () => ZodRealError,
  ZodRecord: () => ZodRecord,
  ZodSet: () => ZodSet,
  ZodString: () => ZodString,
  ZodStringFormat: () => ZodStringFormat,
  ZodSuccess: () => ZodSuccess,
  ZodSymbol: () => ZodSymbol,
  ZodTemplateLiteral: () => ZodTemplateLiteral,
  ZodTransform: () => ZodTransform,
  ZodTuple: () => ZodTuple,
  ZodType: () => ZodType,
  ZodULID: () => ZodULID,
  ZodURL: () => ZodURL,
  ZodUUID: () => ZodUUID,
  ZodUndefined: () => ZodUndefined,
  ZodUnion: () => ZodUnion,
  ZodUnknown: () => ZodUnknown,
  ZodVoid: () => ZodVoid,
  ZodXID: () => ZodXID,
  ZodXor: () => ZodXor,
  _ZodString: () => _ZodString,
  _default: () => _default2,
  _function: () => _function,
  any: () => any,
  array: () => array,
  base64: () => base642,
  base64url: () => base64url2,
  bigint: () => bigint2,
  boolean: () => boolean2,
  catch: () => _catch2,
  check: () => check,
  cidrv4: () => cidrv42,
  cidrv6: () => cidrv62,
  clone: () => clone,
  codec: () => codec,
  coerce: () => coerce_exports,
  compile: () => compile,
  config: () => config,
  core: () => core_exports2,
  creditCard: () => creditCard2,
  cuid: () => cuid3,
  cuid2: () => cuid22,
  currencyCode: () => currencyCode2,
  custom: () => custom,
  date: () => date2,
  decode: () => decode2,
  decodeAsync: () => decodeAsync2,
  deepPartial: () => deepPartial,
  describe: () => describe2,
  discriminatedUnion: () => discriminatedUnion,
  e164: () => e1642,
  email: () => email2,
  emoji: () => emoji2,
  encode: () => encode2,
  encodeAsync: () => encodeAsync2,
  endsWith: () => _endsWith,
  enum: () => _enum2,
  exactOptional: () => exactOptional,
  file: () => file,
  flattenError: () => flattenError,
  float32: () => float32,
  float64: () => float64,
  formatError: () => formatError,
  fromJSONSchema: () => fromJSONSchema,
  function: () => _function,
  getDiscriminatedOption: () => getDiscriminatedOption,
  getErrorMap: () => getErrorMap,
  globalRegistry: () => globalRegistry,
  gt: () => _gt,
  gte: () => _gte,
  guid: () => guid2,
  hash: () => hash,
  hex: () => hex2,
  hostname: () => hostname2,
  httpUrl: () => httpUrl,
  iban: () => iban2,
  includes: () => _includes,
  input: () => input,
  instanceof: () => _instanceof,
  int: () => int,
  int32: () => int32,
  int64: () => int64,
  intersection: () => intersection,
  invertCodec: () => invertCodec,
  ipv4: () => ipv42,
  ipv6: () => ipv62,
  iso: () => iso_exports,
  json: () => json,
  jwt: () => jwt,
  keyof: () => keyof,
  ksuid: () => ksuid2,
  lazy: () => lazy,
  length: () => _length,
  literal: () => literal,
  locales: () => locales_exports,
  looseObject: () => looseObject,
  looseRecord: () => looseRecord,
  lowercase: () => _lowercase,
  lt: () => _lt,
  lte: () => _lte,
  mac: () => mac2,
  map: () => map,
  maxLength: () => _maxLength,
  maxSize: () => _maxSize,
  memoizer: () => memoizer,
  meta: () => meta2,
  mime: () => _mime,
  minLength: () => _minLength,
  minSize: () => _minSize,
  multipleOf: () => _multipleOf,
  nan: () => nan,
  nanoid: () => nanoid2,
  nativeEnum: () => nativeEnum,
  negative: () => _negative,
  never: () => never,
  nonnegative: () => _nonnegative,
  nonoptional: () => nonoptional,
  nonpositive: () => _nonpositive,
  normalize: () => _normalize,
  null: () => _null3,
  nullable: () => nullable,
  nullish: () => nullish2,
  number: () => number2,
  object: () => object,
  optional: () => optional,
  output: () => output,
  overwrite: () => _overwrite,
  parse: () => parse2,
  parseAsync: () => parseAsync2,
  partialRecord: () => partialRecord,
  pipe: () => pipe,
  positive: () => _positive,
  prefault: () => prefault,
  preprocess: () => preprocess,
  prettifyError: () => prettifyError,
  promise: () => promise,
  properties: () => _properties,
  property: () => _property,
  readonly: () => readonly,
  record: () => record2,
  refine: () => refine,
  regex: () => _regex,
  regexes: () => regexes_exports,
  registry: () => registry,
  safeDecode: () => safeDecode2,
  safeDecodeAsync: () => safeDecodeAsync2,
  safeEncode: () => safeEncode2,
  safeEncodeAsync: () => safeEncodeAsync2,
  safeParse: () => safeParse2,
  safeParseAsync: () => safeParseAsync2,
  set: () => set,
  setErrorMap: () => setErrorMap,
  size: () => _size,
  slugify: () => _slugify,
  startsWith: () => _startsWith,
  strictObject: () => strictObject,
  string: () => string2,
  stringFormat: () => stringFormat,
  stringbool: () => stringbool,
  success: () => success,
  superRefine: () => superRefine,
  symbol: () => symbol,
  templateLiteral: () => templateLiteral,
  toJSONSchema: () => toJSONSchema,
  toLowerCase: () => _toLowerCase,
  toUpperCase: () => _toUpperCase,
  toZod: () => toZod,
  transform: () => transform,
  treeifyError: () => treeifyError,
  trim: () => _trim,
  tuple: () => tuple,
  uint32: () => uint32,
  uint64: () => uint64,
  ulid: () => ulid2,
  undefined: () => _undefined3,
  union: () => union,
  unknown: () => unknown,
  uppercase: () => _uppercase,
  url: () => url,
  util: () => util_exports,
  uuid: () => uuid2,
  uuidv4: () => uuidv4,
  uuidv6: () => uuidv6,
  uuidv7: () => uuidv7,
  validate: () => validate,
  validateAsync: () => validateAsync,
  void: () => _void2,
  withParser: () => withParser,
  xid: () => xid2,
  xor: () => xor
});

// node_modules/zod/v4/core/index.js
var core_exports2 = {};
__export(core_exports2, {
  $ZodAny: () => $ZodAny,
  $ZodArray: () => $ZodArray,
  $ZodAsyncError: () => $ZodAsyncError,
  $ZodBase64: () => $ZodBase64,
  $ZodBase64URL: () => $ZodBase64URL,
  $ZodBigInt: () => $ZodBigInt,
  $ZodBigIntFormat: () => $ZodBigIntFormat,
  $ZodBoolean: () => $ZodBoolean,
  $ZodCIDRv4: () => $ZodCIDRv4,
  $ZodCIDRv6: () => $ZodCIDRv6,
  $ZodCUID: () => $ZodCUID,
  $ZodCUID2: () => $ZodCUID2,
  $ZodCatch: () => $ZodCatch,
  $ZodCheck: () => $ZodCheck,
  $ZodCheckBigIntFormat: () => $ZodCheckBigIntFormat,
  $ZodCheckEndsWith: () => $ZodCheckEndsWith,
  $ZodCheckGreaterThan: () => $ZodCheckGreaterThan,
  $ZodCheckIncludes: () => $ZodCheckIncludes,
  $ZodCheckLengthEquals: () => $ZodCheckLengthEquals,
  $ZodCheckLessThan: () => $ZodCheckLessThan,
  $ZodCheckLowerCase: () => $ZodCheckLowerCase,
  $ZodCheckMaxLength: () => $ZodCheckMaxLength,
  $ZodCheckMaxSize: () => $ZodCheckMaxSize,
  $ZodCheckMimeType: () => $ZodCheckMimeType,
  $ZodCheckMinLength: () => $ZodCheckMinLength,
  $ZodCheckMinSize: () => $ZodCheckMinSize,
  $ZodCheckMultipleOf: () => $ZodCheckMultipleOf,
  $ZodCheckNumberFormat: () => $ZodCheckNumberFormat,
  $ZodCheckOverwrite: () => $ZodCheckOverwrite,
  $ZodCheckProperties: () => $ZodCheckProperties,
  $ZodCheckProperty: () => $ZodCheckProperty,
  $ZodCheckRegex: () => $ZodCheckRegex,
  $ZodCheckSizeEquals: () => $ZodCheckSizeEquals,
  $ZodCheckStartsWith: () => $ZodCheckStartsWith,
  $ZodCheckStringFormat: () => $ZodCheckStringFormat,
  $ZodCheckUpperCase: () => $ZodCheckUpperCase,
  $ZodCodec: () => $ZodCodec,
  $ZodCreditCard: () => $ZodCreditCard,
  $ZodCustom: () => $ZodCustom,
  $ZodCustomStringFormat: () => $ZodCustomStringFormat,
  $ZodCyclicError: () => $ZodCyclicError,
  $ZodDate: () => $ZodDate,
  $ZodDefault: () => $ZodDefault,
  $ZodDiscriminatedUnion: () => $ZodDiscriminatedUnion,
  $ZodE164: () => $ZodE164,
  $ZodEmail: () => $ZodEmail,
  $ZodEmoji: () => $ZodEmoji,
  $ZodEncodeError: () => $ZodEncodeError,
  $ZodEnum: () => $ZodEnum,
  $ZodError: () => $ZodError,
  $ZodExactOptional: () => $ZodExactOptional,
  $ZodFile: () => $ZodFile,
  $ZodFunction: () => $ZodFunction,
  $ZodGUID: () => $ZodGUID,
  $ZodIBAN: () => $ZodIBAN,
  $ZodIPv4: () => $ZodIPv4,
  $ZodIPv6: () => $ZodIPv6,
  $ZodISODate: () => $ZodISODate,
  $ZodISODateTime: () => $ZodISODateTime,
  $ZodISODuration: () => $ZodISODuration,
  $ZodISOTime: () => $ZodISOTime,
  $ZodIntersection: () => $ZodIntersection,
  $ZodJWT: () => $ZodJWT,
  $ZodKSUID: () => $ZodKSUID,
  $ZodLazy: () => $ZodLazy,
  $ZodLiteral: () => $ZodLiteral,
  $ZodMAC: () => $ZodMAC,
  $ZodMap: () => $ZodMap,
  $ZodNaN: () => $ZodNaN,
  $ZodNanoID: () => $ZodNanoID,
  $ZodNever: () => $ZodNever,
  $ZodNonOptional: () => $ZodNonOptional,
  $ZodNull: () => $ZodNull,
  $ZodNullable: () => $ZodNullable,
  $ZodNumber: () => $ZodNumber,
  $ZodNumberFormat: () => $ZodNumberFormat,
  $ZodObject: () => $ZodObject,
  $ZodObjectJIT: () => $ZodObjectJIT,
  $ZodOptional: () => $ZodOptional,
  $ZodPipe: () => $ZodPipe,
  $ZodPrefault: () => $ZodPrefault,
  $ZodPreprocess: () => $ZodPreprocess,
  $ZodPromise: () => $ZodPromise,
  $ZodReadonly: () => $ZodReadonly,
  $ZodRealError: () => $ZodRealError,
  $ZodRecord: () => $ZodRecord,
  $ZodRegistry: () => $ZodRegistry,
  $ZodSet: () => $ZodSet,
  $ZodString: () => $ZodString,
  $ZodStringFormat: () => $ZodStringFormat,
  $ZodSuccess: () => $ZodSuccess,
  $ZodSymbol: () => $ZodSymbol,
  $ZodTemplateLiteral: () => $ZodTemplateLiteral,
  $ZodTransform: () => $ZodTransform,
  $ZodTuple: () => $ZodTuple,
  $ZodType: () => $ZodType,
  $ZodULID: () => $ZodULID,
  $ZodURL: () => $ZodURL,
  $ZodUUID: () => $ZodUUID,
  $ZodUndefined: () => $ZodUndefined,
  $ZodUnion: () => $ZodUnion,
  $ZodUnknown: () => $ZodUnknown,
  $ZodVoid: () => $ZodVoid,
  $ZodXID: () => $ZodXID,
  $ZodXor: () => $ZodXor,
  $brand: () => $brand,
  $constructor: () => $constructor,
  $input: () => $input,
  $output: () => $output,
  Doc: () => Doc,
  INVALID: () => INVALID,
  JSONSchema: () => json_schema_exports,
  JSONSchemaGenerator: () => JSONSchemaGenerator,
  NEVER: () => NEVER,
  TimePrecision: () => TimePrecision,
  URL_BAD_FORMAT: () => URL_BAD_FORMAT,
  URL_UNPARSEABLE: () => URL_UNPARSEABLE,
  ZodCompileAsyncError: () => ZodCompileAsyncError,
  ZodCompileUnsupportedError: () => ZodCompileUnsupportedError,
  _any: () => _any,
  _array: () => _array,
  _base64: () => _base64,
  _base64url: () => _base64url,
  _bigint: () => _bigint,
  _boolean: () => _boolean,
  _catch: () => _catch,
  _check: () => _check,
  _cidrv4: () => _cidrv4,
  _cidrv6: () => _cidrv6,
  _coercedBigint: () => _coercedBigint,
  _coercedBoolean: () => _coercedBoolean,
  _coercedDate: () => _coercedDate,
  _coercedNumber: () => _coercedNumber,
  _coercedString: () => _coercedString,
  _creditCard: () => _creditCard,
  _cuid: () => _cuid,
  _cuid2: () => _cuid2,
  _custom: () => _custom,
  _date: () => _date,
  _decode: () => _decode,
  _decodeAsync: () => _decodeAsync,
  _default: () => _default,
  _discriminatedUnion: () => _discriminatedUnion,
  _e164: () => _e164,
  _email: () => _email,
  _emoji: () => _emoji2,
  _encode: () => _encode,
  _encodeAsync: () => _encodeAsync,
  _endsWith: () => _endsWith,
  _enum: () => _enum,
  _file: () => _file,
  _float32: () => _float32,
  _float64: () => _float64,
  _gt: () => _gt,
  _gte: () => _gte,
  _guid: () => _guid,
  _iban: () => _iban,
  _includes: () => _includes,
  _int: () => _int,
  _int32: () => _int32,
  _int64: () => _int64,
  _intersection: () => _intersection,
  _ipv4: () => _ipv4,
  _ipv6: () => _ipv6,
  _isoDate: () => _isoDate,
  _isoDateTime: () => _isoDateTime,
  _isoDuration: () => _isoDuration,
  _isoTime: () => _isoTime,
  _jwt: () => _jwt,
  _ksuid: () => _ksuid,
  _lazy: () => _lazy,
  _length: () => _length,
  _literal: () => _literal,
  _lowercase: () => _lowercase,
  _lt: () => _lt,
  _lte: () => _lte,
  _mac: () => _mac,
  _map: () => _map,
  _max: () => _lte,
  _maxLength: () => _maxLength,
  _maxSize: () => _maxSize,
  _mime: () => _mime,
  _min: () => _gte,
  _minLength: () => _minLength,
  _minSize: () => _minSize,
  _multipleOf: () => _multipleOf,
  _nan: () => _nan,
  _nanoid: () => _nanoid,
  _nativeEnum: () => _nativeEnum,
  _negative: () => _negative,
  _never: () => _never,
  _nonnegative: () => _nonnegative,
  _nonoptional: () => _nonoptional,
  _nonpositive: () => _nonpositive,
  _normalize: () => _normalize,
  _null: () => _null2,
  _nullable: () => _nullable,
  _number: () => _number,
  _optional: () => _optional,
  _overwrite: () => _overwrite,
  _parse: () => _parse,
  _parseAsync: () => _parseAsync,
  _pipe: () => _pipe,
  _positive: () => _positive,
  _promise: () => _promise,
  _properties: () => _properties,
  _property: () => _property,
  _readonly: () => _readonly,
  _record: () => _record,
  _refine: () => _refine,
  _regex: () => _regex,
  _safeDecode: () => _safeDecode,
  _safeDecodeAsync: () => _safeDecodeAsync,
  _safeEncode: () => _safeEncode,
  _safeEncodeAsync: () => _safeEncodeAsync,
  _safeParse: () => _safeParse,
  _safeParseAsync: () => _safeParseAsync,
  _set: () => _set,
  _size: () => _size,
  _slugify: () => _slugify,
  _startsWith: () => _startsWith,
  _string: () => _string,
  _stringFormat: () => _stringFormat,
  _stringbool: () => _stringbool,
  _success: () => _success,
  _superRefine: () => _superRefine,
  _symbol: () => _symbol,
  _templateLiteral: () => _templateLiteral,
  _toLowerCase: () => _toLowerCase,
  _toUpperCase: () => _toUpperCase,
  _transform: () => _transform,
  _trim: () => _trim,
  _tuple: () => _tuple,
  _uint32: () => _uint32,
  _uint64: () => _uint64,
  _ulid: () => _ulid,
  _undefined: () => _undefined2,
  _union: () => _union,
  _unknown: () => _unknown,
  _uppercase: () => _uppercase,
  _url: () => _url,
  _uuid: () => _uuid,
  _uuidv4: () => _uuidv4,
  _uuidv6: () => _uuidv6,
  _uuidv7: () => _uuidv7,
  _void: () => _void,
  _xid: () => _xid,
  _xor: () => _xor,
  base64Charset: () => base64Charset,
  base64urlCharset: () => base64urlCharset,
  canParseURL: () => canParseURL,
  clone: () => clone,
  compile: () => compile,
  compileFn: () => compileFn,
  config: () => config,
  createStandardJSONSchemaMethod: () => createStandardJSONSchemaMethod,
  createToJSONSchemaMethod: () => createToJSONSchemaMethod,
  decode: () => decode,
  decodeAsync: () => decodeAsync,
  describe: () => describe,
  encode: () => encode,
  encodeAsync: () => encodeAsync,
  extractDefs: () => extractDefs,
  finalize: () => finalize,
  flattenError: () => flattenError,
  formatError: () => formatError,
  getDiscriminatedOption: () => getDiscriminatedOption,
  globalConfig: () => globalConfig,
  globalRegistry: () => globalRegistry,
  handleUnrepresentable: () => handleUnrepresentable,
  initializeContext: () => initializeContext,
  isBackEdge: () => isBackEdge,
  isRecursiveSchema: () => isRecursiveSchema,
  isValidBase64: () => isValidBase64,
  isValidBase64URL: () => isValidBase64URL,
  isValidCIDRv6: () => isValidCIDRv6,
  isValidCreditCard: () => isValidCreditCard,
  isValidIBAN: () => isValidIBAN,
  isValidIPv6: () => isValidIPv6,
  isValidJWT: () => isValidJWT,
  locales: () => locales_exports,
  memoizer: () => memoizer,
  mergeValues: () => mergeValues,
  meta: () => meta,
  parse: () => parse,
  parseAsync: () => parseAsync,
  parseURLObject: () => parseURLObject,
  prettifyError: () => prettifyError,
  process: () => processSchema,
  processSchema: () => processSchema,
  regexes: () => regexes_exports,
  registry: () => registry,
  safeDecode: () => safeDecode,
  safeDecodeAsync: () => safeDecodeAsync,
  safeEncode: () => safeEncode,
  safeEncodeAsync: () => safeEncodeAsync,
  safeParse: () => safeParse,
  safeParseAsync: () => safeParseAsync,
  standardProps: () => standardProps,
  stripTabAndNewline: () => stripTabAndNewline,
  toDotPath: () => toDotPath,
  toJSONSchema: () => toJSONSchema,
  toZod: () => toZod,
  treeifyError: () => treeifyError,
  urlHostnameOk: () => urlHostnameOk,
  urlProtocolOk: () => urlProtocolOk,
  util: () => util_exports,
  validate: () => validate,
  validateAsync: () => validateAsync,
  validateURL: () => validateURL,
  version: () => version,
  withParser: () => withParser
});

// node_modules/zod/v4/core/util.js
var util_exports = {};
__export(util_exports, {
  BIGINT_FORMAT_RANGES: () => BIGINT_FORMAT_RANGES,
  CONSTANT_CATCH: () => CONSTANT_CATCH,
  Class: () => Class,
  NUMBER_FORMAT_RANGES: () => NUMBER_FORMAT_RANGES,
  aborted: () => aborted,
  allowsEval: () => allowsEval,
  assert: () => assert,
  assertEqual: () => assertEqual,
  assertIs: () => assertIs,
  assertNever: () => assertNever,
  assertNotEqual: () => assertNotEqual,
  assignProp: () => assignProp,
  attachSchema: () => attachSchema,
  base64ToUint8Array: () => base64ToUint8Array,
  base64urlToUint8Array: () => base64urlToUint8Array,
  cached: () => cached,
  captureStackTrace: () => captureStackTrace,
  cleanEnum: () => cleanEnum,
  cleanRegex: () => cleanRegex,
  clone: () => clone,
  cloneDef: () => cloneDef,
  codePointLength: () => codePointLength,
  constantCatch: () => constantCatch,
  createTransparentProxy: () => createTransparentProxy,
  defineLazy: () => defineLazy,
  defineLazyInternal: () => defineLazyInternal,
  derived: () => derived,
  esc: () => esc,
  escapeRegex: () => escapeRegex,
  explicitlyAborted: () => explicitlyAborted,
  extend: () => extend,
  finalizeIssue: () => finalizeIssue,
  floatSafeRemainder: () => floatSafeRemainder,
  getElementAtPath: () => getElementAtPath,
  getEnumValues: () => getEnumValues,
  getLengthableOrigin: () => getLengthableOrigin,
  getParsedType: () => getParsedType,
  getSizableOrigin: () => getSizableOrigin,
  hexToUint8Array: () => hexToUint8Array,
  hide: () => hide,
  installLazyProp: () => installLazyProp,
  isObject: () => isObject,
  isPlainObject: () => isPlainObject,
  issue: () => issue,
  joinValues: () => joinValues,
  jsonStringifyReplacer: () => jsonStringifyReplacer,
  members: () => members,
  merge: () => merge,
  mergeDefs: () => mergeDefs,
  normalizeParams: () => normalizeParams,
  nullish: () => nullish,
  numKeys: () => numKeys,
  objectClone: () => objectClone,
  omit: () => omit,
  optionalKeys: () => optionalKeys,
  own: () => own,
  parsedType: () => parsedType,
  partial: () => partial,
  pick: () => pick,
  prefixIssues: () => prefixIssues,
  primitiveTypes: () => primitiveTypes,
  promiseAllObject: () => promiseAllObject,
  propertyKeyTypes: () => propertyKeyTypes,
  randomString: () => randomString,
  rawShape: () => rawShape,
  required: () => required,
  safeExtend: () => safeExtend,
  shallowClone: () => shallowClone,
  sizeCaps: () => sizeCaps,
  slugify: () => slugify,
  stringifyPrimitive: () => stringifyPrimitive,
  toZod: () => toZod,
  uint8ArrayToBase64: () => uint8ArrayToBase64,
  uint8ArrayToBase64url: () => uint8ArrayToBase64url,
  uint8ArrayToHex: () => uint8ArrayToHex,
  unwrapMessage: () => unwrapMessage
});
function assertEqual(val) {
  return val;
}
function assertNotEqual(val) {
  return val;
}
function toZod() {
  return (schema) => schema;
}
function assertIs(_arg) {
}
function assertNever(_x) {
  throw new Error("Unexpected value in exhaustive check");
}
function assert(_) {
}
function getEnumValues(entries) {
  let numericValues = Object.values(entries).filter((v) => typeof v == "number");
  return Object.entries(entries).filter(([k, _]) => numericValues.indexOf(+k) === -1).map(([_, v]) => v);
}
function joinValues(array2, separator = "|") {
  return array2.map((val) => stringifyPrimitive(val)).join(separator);
}
function jsonStringifyReplacer(_, value) {
  return typeof value == "bigint" ? value.toString() : value;
}
var Cached = class {
  constructor(getter) {
    this._getter = getter, this._value = void 0;
  }
  get value() {
    let getter = this._getter;
    return getter !== void 0 && (this._value = getter(), this._getter = void 0), this._value;
  }
};
function cached(getter) {
  return new Cached(getter);
}
function nullish(input3) {
  return input3 == null;
}
function cleanRegex(source) {
  let start = source.startsWith("^") ? 1 : 0, end = source.endsWith("$") ? source.length - 1 : source.length;
  return source.slice(start, end);
}
function floatSafeRemainder(val, step) {
  let ratio2 = val / step, roundedRatio = Math.round(ratio2), tolerance = 4 * Number.EPSILON * Math.max(Math.abs(ratio2), 1);
  return Math.abs(ratio2 - roundedRatio) < tolerance ? 0 : ratio2 - roundedRatio;
}
var EVALUATING = /* @__PURE__ */ Symbol("evaluating");
function defineLazy(object2, key, getter) {
  let value;
  Object.defineProperty(object2, key, {
    get() {
      if (value !== EVALUATING)
        return value === void 0 && (value = EVALUATING, value = getter()), value;
    },
    set(v) {
      Object.defineProperty(object2, key, {
        value: v
        // configurable: true,
      });
    },
    configurable: !0
  });
}
function objectClone(obj) {
  return Object.create(Object.getPrototypeOf(obj), Object.getOwnPropertyDescriptors(obj));
}
function assignProp(target, prop, value) {
  Object.defineProperty(target, prop, {
    value,
    writable: !0,
    enumerable: !0,
    configurable: !0
  });
}
function rawShape(def) {
  let desc = Object.getOwnPropertyDescriptor(def, "shape");
  return desc?.get ? desc.get.raw : desc?.value;
}
function sourceShape(schema) {
  return rawShape(schema._zod.def) ?? schema._zod.def.shape;
}
function deferProp(target, key, getter) {
  Object.defineProperty(target, key, {
    get() {
      let value = getter();
      return assignProp(this, key, value), value;
    },
    enumerable: !0,
    configurable: !0
  });
}
function putProp(target, key, value) {
  key in target ? assignProp(target, key, value) : target[key] = value;
}
function mirrorShape(target, source, keys, wrap) {
  let raw2 = sourceShape(source);
  for (let key of keys) {
    let desc = Object.getOwnPropertyDescriptor(raw2, key);
    desc.enumerable && (desc.get ? deferProp(target, key, () => {
      let value = source._zod.def.shape[key];
      return wrap ? wrap(value, key) : value;
    }) : putProp(target, key, wrap ? wrap(desc.value, key) : desc.value));
  }
}
function mirrorProps(target, source) {
  for (let key of Reflect.ownKeys(source)) {
    let desc = Object.getOwnPropertyDescriptor(source, key);
    desc.enumerable && (desc.get ? deferProp(target, key, () => source[key]) : putProp(target, key, desc.value));
  }
}
function mergeDefs(...defs) {
  let mergedDescriptors = {};
  for (let def of defs) {
    let descriptors = Object.getOwnPropertyDescriptors(def);
    Object.assign(mergedDescriptors, descriptors);
  }
  return Object.defineProperties({}, mergedDescriptors);
}
function cloneDef(schema) {
  return mergeDefs(schema._zod.def);
}
function getElementAtPath(obj, path2) {
  return path2 ? path2.reduce((acc, key) => acc?.[key], obj) : obj;
}
function promiseAllObject(promisesObj) {
  let keys = Object.keys(promisesObj), promises = keys.map((key) => promisesObj[key]);
  return Promise.all(promises).then((results) => {
    let resolvedObj = {};
    for (let i = 0; i < keys.length; i++)
      resolvedObj[keys[i]] = results[i];
    return resolvedObj;
  });
}
function randomString(length = 10) {
  let chars = "abcdefghijklmnopqrstuvwxyz", str2 = "";
  for (let i = 0; i < length; i++)
    str2 += chars[Math.floor(Math.random() * chars.length)];
  return str2;
}
function esc(str2) {
  return JSON.stringify(str2);
}
function slugify(input3) {
  return input3.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
var captureStackTrace = "captureStackTrace" in Error ? Error.captureStackTrace : (..._args) => {
};
function isObject(data) {
  return typeof data == "object" && data !== null && !Array.isArray(data);
}
var allowsEval = /* @__PURE__ */ cached(() => {
  if (globalConfig.jitless || typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare"))
    return !1;
  try {
    let F = Function;
    return new F(""), !0;
  } catch {
    return !1;
  }
});
function isPlainObject(o) {
  if (isObject(o) === !1)
    return !1;
  let ctor = o.constructor;
  if (ctor === void 0 || typeof ctor != "function")
    return !0;
  let prot = ctor.prototype;
  return !(isObject(prot) === !1 || Object.prototype.hasOwnProperty.call(prot, "isPrototypeOf") === !1);
}
function shallowClone(o) {
  return isPlainObject(o) ? { ...o } : Array.isArray(o) ? [...o] : o instanceof Map ? new Map(o) : o instanceof Set ? new Set(o) : o;
}
function numKeys(data) {
  let keyCount = 0;
  for (let key in data)
    Object.prototype.hasOwnProperty.call(data, key) && keyCount++;
  return keyCount;
}
var getParsedType = (data) => {
  let t = typeof data;
  switch (t) {
    case "undefined":
      return "undefined";
    case "string":
      return "string";
    case "number":
      return Number.isNaN(data) ? "nan" : "number";
    case "boolean":
      return "boolean";
    case "function":
      return "function";
    case "bigint":
      return "bigint";
    case "symbol":
      return "symbol";
    case "object":
      return Array.isArray(data) ? "array" : data === null ? "null" : data.then && typeof data.then == "function" && data.catch && typeof data.catch == "function" ? "promise" : typeof Map < "u" && data instanceof Map ? "map" : typeof Set < "u" && data instanceof Set ? "set" : typeof Date < "u" && data instanceof Date ? "date" : typeof File < "u" && data instanceof File ? "file" : "object";
    default:
      throw new Error(`Unknown data type: ${t}`);
  }
}, propertyKeyTypes = /* @__PURE__ */ new Set(["string", "number", "symbol"]), primitiveTypes = /* @__PURE__ */ new Set([
  "string",
  "number",
  "bigint",
  "boolean",
  "symbol",
  "undefined"
]);
function escapeRegex(str2) {
  return str2.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function clone(inst, def, params) {
  let cl = new inst._zod.constr(def ?? inst._zod.def);
  return (!def || params?.parent) && (cl._zod.parent = inst), cl;
}
function normalizeParams(_params) {
  let params = _params;
  if (!params)
    return {};
  if (typeof params == "string")
    return { error: () => params };
  if (params?.message !== void 0) {
    if (params?.error !== void 0)
      throw new Error("Cannot specify both `message` and `error` params");
    params.error = params.message;
  }
  return delete params.message, typeof params.error == "string" ? { ...params, error: () => params.error } : params;
}
function createTransparentProxy(getter) {
  let target;
  return new Proxy({}, {
    get(_, prop, receiver) {
      return target ?? (target = getter()), Reflect.get(target, prop, receiver);
    },
    set(_, prop, value, receiver) {
      return target ?? (target = getter()), Reflect.set(target, prop, value, receiver);
    },
    has(_, prop) {
      return target ?? (target = getter()), Reflect.has(target, prop);
    },
    deleteProperty(_, prop) {
      return target ?? (target = getter()), Reflect.deleteProperty(target, prop);
    },
    ownKeys(_) {
      return target ?? (target = getter()), Reflect.ownKeys(target);
    },
    getOwnPropertyDescriptor(_, prop) {
      return target ?? (target = getter()), Reflect.getOwnPropertyDescriptor(target, prop);
    },
    defineProperty(_, prop, descriptor) {
      return target ?? (target = getter()), Reflect.defineProperty(target, prop, descriptor);
    }
  });
}
function stringifyPrimitive(value) {
  return typeof value == "bigint" ? value.toString() + "n" : typeof value == "string" ? `"${value}"` : `${value}`;
}
function optionalKeys(shape) {
  return Object.keys(shape).filter((k) => shape[k]._zod.optin !== void 0 && shape[k]._zod.optout === "optional");
}
var NUMBER_FORMAT_RANGES = {
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-34028234663852886e22, 34028234663852886e22],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
}, BIGINT_FORMAT_RANGES = {
  int64: [/* @__PURE__ */ BigInt("-9223372036854775808"), /* @__PURE__ */ BigInt("9223372036854775807")],
  uint64: [/* @__PURE__ */ BigInt(0), /* @__PURE__ */ BigInt("18446744073709551615")]
};
function pick(schema, mask) {
  let currDef = schema._zod.def, checks2 = currDef.checks;
  if (checks2 && checks2.length > 0)
    throw new Error(".pick() cannot be used on object schemas containing refinements");
  let newShape = {};
  return mirrorShape(newShape, schema, maskedKeys(schema, mask)), clone(schema, mergeDefs(currDef, { shape: newShape, checks: [] }));
}
function maskedKeys(schema, mask) {
  let raw2 = sourceShape(schema), keys = [];
  for (let key of Reflect.ownKeys(mask)) {
    if (!Object.getOwnPropertyDescriptor(raw2, key)?.enumerable)
      throw new Error(`Unrecognized key: "${String(key)}"`);
    mask[key] && keys.push(key);
  }
  return keys;
}
function omit(schema, mask) {
  let currDef = schema._zod.def, checks2 = currDef.checks;
  if (checks2 && checks2.length > 0)
    throw new Error(".omit() cannot be used on object schemas containing refinements");
  let omitted = new Set(maskedKeys(schema, mask)), newShape = {};
  return mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)).filter((key) => !omitted.has(key))), clone(schema, mergeDefs(currDef, { shape: newShape, checks: [] }));
}
function extend(schema, shape) {
  if (!isPlainObject(shape))
    throw new Error("Invalid input to extend: expected a plain object");
  let checks2 = schema._zod.def.checks;
  if (checks2 && checks2.length > 0) {
    let existingShape = sourceShape(schema);
    for (let key of Reflect.ownKeys(shape))
      if (Object.getOwnPropertyDescriptor(existingShape, key) !== void 0)
        throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
  }
  return clone(schema, mergeDefs(schema._zod.def, { shape: extended(schema, shape) }));
}
function extended(schema, shape) {
  let newShape = {};
  return mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema))), mirrorProps(newShape, shape), newShape;
}
function safeExtend(schema, shape) {
  if (!isPlainObject(shape))
    throw new Error("Invalid input to safeExtend: expected a plain object");
  return clone(schema, mergeDefs(schema._zod.def, { shape: extended(schema, shape) }));
}
function merge(a, b) {
  if (!b?._zod?.def)
    throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
  if (a._zod.def.checks?.length)
    throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
  let newShape = {};
  mirrorShape(newShape, a, Reflect.ownKeys(sourceShape(a))), mirrorShape(newShape, b, Reflect.ownKeys(sourceShape(b)));
  let def = mergeDefs(a._zod.def, {
    shape: newShape,
    get catchall() {
      return b._zod.def.catchall;
    },
    checks: b._zod.def.checks ?? []
  });
  return clone(a, def);
}
function partial(Class2, schema, mask, name4 = "partial") {
  let checks2 = schema._zod.def.checks;
  if (checks2 && checks2.length > 0)
    throw new Error(`.${name4}() cannot be used on object schemas containing refinements`);
  let selected = mask ? new Set(maskedKeys(schema, mask)) : void 0, newShape = {};
  return mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)), Class2 && ((value, key) => selected && !selected.has(key) ? value : new Class2({ type: "optional", innerType: value }))), clone(schema, mergeDefs(schema._zod.def, { shape: newShape, checks: [] }));
}
function required(Class2, schema, mask) {
  let selected = mask ? new Set(maskedKeys(schema, mask)) : void 0, newShape = {};
  return mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)), (value, key) => (
    // overwrite with non-optional
    selected && !selected.has(key) ? value : new Class2({ type: "nonoptional", innerType: value })
  )), clone(schema, mergeDefs(schema._zod.def, { shape: newShape }));
}
function aborted(x, startIndex = 0) {
  if (x.aborted === !0)
    return !0;
  for (let i = startIndex; i < x.issues.length; i++)
    if (x.issues[i]?.continue !== !0)
      return !0;
  return !1;
}
function explicitlyAborted(x, startIndex = 0) {
  if (x.aborted === !0)
    return !0;
  for (let i = startIndex; i < x.issues.length; i++)
    if (x.issues[i]?.continue === !1)
      return !0;
  return !1;
}
function prefixIssues(path2, issues) {
  return issues.map((iss) => {
    var _a3;
    return (_a3 = iss).path ?? (_a3.path = []), iss.path.unshift(path2), iss;
  });
}
function unwrapMessage(message2) {
  return typeof message2 == "string" ? message2 : message2?.message;
}
function sizeCaps(defChecks) {
  let caps = [];
  for (let ch of defChecks ?? []) {
    let d = ch._zod.def;
    if (!/_(length|size)$|_equals$/.test(d.check))
      break;
    let max2 = d.maximum ?? d.length ?? d.size;
    max2 >= 0 && caps.push([max2, ch]);
  }
  return caps;
}
function attachSchema(issues, start, inst) {
  var _a3;
  for (let i = start; i < issues.length; i++)
    (_a3 = issues[i]).schema ?? (_a3.schema = inst);
}
function finalizeIssue(iss, ctx, config2) {
  var _a3;
  let traits = iss.inst?._zod?.traits;
  traits?.has("$ZodType") && (traits.has("$ZodCheck") ? (_a3 = iss).schema ?? (_a3.schema = iss.inst) : iss.schema = iss.inst);
  let schemaError = iss.schema !== iss.inst ? iss.schema?._zod.def?.error : void 0, message2 = iss.message ? iss.message : unwrapMessage(iss.inst?._zod.def?.error?.(iss)) ?? unwrapMessage(schemaError?.(iss)) ?? unwrapMessage(ctx?.error?.(iss)) ?? unwrapMessage(config2.customError?.(iss)) ?? unwrapMessage(config2.localeError?.(iss)) ?? "Invalid input", full = {};
  for (let k of Object.keys(iss))
    k === "inst" || k === "schema" || k === "continue" || k === "input" || k === "__proto__" || (full[k] = iss[k]);
  return full.path ?? (full.path = []), full.message = message2, ctx?.reportInput && (full.input = iss.input), full;
}
function getSizableOrigin(input3) {
  return input3 instanceof Set ? "set" : input3 instanceof Map ? "map" : input3 instanceof File ? "file" : "unknown";
}
var highSurrogate = /[\uD800-\uDBFF]/;
function codePointLength(str2) {
  let units = str2.length;
  if (!highSurrogate.test(str2))
    return units;
  let count2 = units;
  for (let i = 0; i < units - 1; i++)
    (str2.charCodeAt(i) & 64512) === 55296 && (str2.charCodeAt(i + 1) & 64512) === 56320 && (count2--, i++);
  return count2;
}
function getLengthableOrigin(input3) {
  return Array.isArray(input3) ? "array" : typeof input3 == "string" ? "string" : "unknown";
}
function parsedType(data) {
  let t = typeof data;
  switch (t) {
    case "number":
      return Number.isNaN(data) ? "nan" : "number";
    case "object": {
      if (data === null)
        return "null";
      if (Array.isArray(data))
        return "array";
      let obj = data;
      if (obj && Object.getPrototypeOf(obj) !== Object.prototype && "constructor" in obj && obj.constructor)
        return obj.constructor.name;
    }
  }
  return t;
}
function issue(...args) {
  let [iss, input3, inst] = args;
  return typeof iss == "string" ? {
    message: iss,
    code: "custom",
    input: input3,
    inst
  } : { ...iss };
}
function cleanEnum(obj) {
  return Object.entries(obj).filter(([k, _]) => Number.isNaN(Number.parseInt(k, 10))).map((el) => el[1]);
}
function base64ToUint8Array(base643) {
  let binaryString = atob(base643), bytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++)
    bytes[i] = binaryString.charCodeAt(i);
  return bytes;
}
function uint8ArrayToBase64(bytes) {
  let binaryString = "";
  for (let i = 0; i < bytes.length; i++)
    binaryString += String.fromCharCode(bytes[i]);
  return btoa(binaryString);
}
function base64urlToUint8Array(base64url3) {
  let base643 = base64url3.replace(/-/g, "+").replace(/_/g, "/"), padding = "=".repeat((4 - base643.length % 4) % 4);
  return base64ToUint8Array(base643 + padding);
}
function uint8ArrayToBase64url(bytes) {
  return uint8ArrayToBase64(bytes).replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, "");
}
function hexToUint8Array(hex3) {
  let cleanHex = hex3.replace(/^0x/, "");
  if (cleanHex.length % 2 !== 0)
    throw new Error("Invalid hex string length");
  let bytes = new Uint8Array(cleanHex.length / 2);
  for (let i = 0; i < cleanHex.length; i += 2)
    bytes[i / 2] = Number.parseInt(cleanHex.slice(i, i + 2), 16);
  return bytes;
}
function uint8ArrayToHex(bytes) {
  return Array.from(bytes).map((b) => b.toString(16).padStart(2, "0")).join("");
}
var Class = class {
  constructor(..._args) {
  }
};
function members(proto, table) {
  for (let key in table) {
    let desc = Object.getOwnPropertyDescriptor(table, key);
    desc.get ? Object.defineProperty(proto, key, { ...desc, enumerable: !1 }) : defineBound(proto, key, desc.value);
  }
}
function own(inst, key, value, enumerable = !0) {
  return Object.defineProperty(inst, key, { configurable: !0, writable: !0, enumerable, value }), value;
}
function hide(inst, key, value) {
  return own(inst, key, value, !1);
}
// @__NO_SIDE_EFFECTS__
function derived(computes, table) {
  for (let key in computes) {
    let compute = computes[key];
    Object.defineProperty(table, key, {
      configurable: !0,
      enumerable: !0,
      get() {
        return own(this, key, compute(this));
      },
      set(value) {
        own(this, key, value);
      }
    });
  }
  return table;
}
function defineBound(proto, key, fn) {
  Object.defineProperty(proto, key, {
    configurable: !0,
    get() {
      return this == null ? fn : own(this, key, fn.bind(this));
    },
    set(value) {
      own(this, key, value);
    }
  });
}
function claim(inst, sentinel) {
  let proto = Object.getPrototypeOf(inst);
  return sentinel in proto ? void 0 : proto;
}
var installing, broke = !1, breaker = {
  configurable: !0,
  get() {
    broke = !0;
  }
};
function defineLazyInternal(inst, key, compute) {
  let proto = Object.getPrototypeOf(inst._zod);
  if (key in proto && installing !== inst._zod) {
    installing = void 0;
    return;
  }
  installing = inst._zod, Object.defineProperty(proto, key, {
    configurable: !0,
    get() {
      Object.defineProperty(this, key, breaker);
      let outer = broke;
      broke = !1;
      try {
        let value = compute(this);
        return broke ? delete this[key] : Object.defineProperty(this, key, { configurable: !0, writable: !0, value }), broke = broke || outer, value;
      } catch (err) {
        throw delete this[key], broke = broke || outer, err;
      }
    },
    set(value) {
      Object.defineProperty(this, key, { configurable: !0, writable: !0, value });
    }
  });
}
function installLazyProp(inst, key, make, enumerable) {
  let proto = claim(inst, key);
  proto && Object.defineProperty(proto, key, {
    configurable: !0,
    get() {
      let desc = { configurable: !0, writable: !0, enumerable, value: void 0 };
      return Object.defineProperty(this, key, desc), desc.value = make(this), Object.defineProperty(this, key, desc), desc.value;
    },
    set(value) {
      Object.defineProperty(this, key, { configurable: !0, writable: !0, enumerable, value });
    }
  });
}
var CONSTANT_CATCH = "~constantCatch";
function constantCatch(value) {
  let fn = () => value;
  return fn[CONSTANT_CATCH] = !0, fn;
}

// node_modules/zod/v4/core/core.js
var _a, NEVER = /* @__PURE__ */ Object.freeze({
  status: "aborted"
}), _zodDesc = { value: void 0, enumerable: !1 }, _E = "captureStackTrace" in Error ? Error : null;
function newError(Definition) {
  let E = _E;
  if (E) {
    let saved = E.stackTraceLimit;
    if (typeof saved == "number") {
      try {
        E.stackTraceLimit = 0;
      } catch {
        return _E = null, new Definition();
      }
      try {
        return new Definition();
      } finally {
        E.stackTraceLimit = saved;
      }
    }
  }
  return new Definition();
}
// @__NO_SIDE_EFFECTS__
function $constructor(name4, initializer3, proto, params) {
  let zodProto = {};
  function Internals(def) {
    this.def = def, this.constr = _, this.traits = /* @__PURE__ */ new Set();
  }
  Internals.prototype = zodProto;
  let protoMembers = proto, initialized = protoMembers && /* @__PURE__ */ new WeakSet();
  function init(inst, def) {
    if (inst._zod) {
      if (inst._zod.traits.has(name4))
        return;
    } else {
      _zodDesc.value = new Internals(def);
      try {
        Object.defineProperty(inst, "_zod", _zodDesc);
      } finally {
        _zodDesc.value = void 0;
      }
    }
    if (inst._zod.traits.add(name4), initializer3(inst, def), initialized) {
      let own2 = Object.getPrototypeOf(inst), ctorProto = inst._zod.constr.prototype, up = own2;
      for (; up && up !== ctorProto; )
        up = Object.getPrototypeOf(up);
      let target = up ?? own2;
      initialized.has(target) || (initialized.add(target), members(target, protoMembers));
    }
    let proto2 = _.prototype;
    for (let k in proto2)
      Object.prototype.hasOwnProperty.call(proto2, k) && (k in inst || (inst[k] = proto2[k].bind(inst)));
  }
  let Parent = params?.Parent ?? Object;
  class Definition extends Parent {
  }
  Object.defineProperty(Definition, "name", { value: name4 });
  function _(def) {
    let inst = params?.Parent ? newError(Definition) : this;
    init(inst, def);
    let deferred = inst._zod.deferred;
    if (deferred) {
      for (let fn of deferred)
        fn();
      inst._zod.deferred = void 0;
    }
    let pp = globalThis.__zod_globalConfig?.postProcessor;
    return pp && pp(inst), inst;
  }
  return Object.defineProperty(_, "init", { value: init }), Object.defineProperty(_, Symbol.hasInstance, {
    value: (inst) => params?.Parent && inst instanceof params.Parent ? !0 : inst?._zod?.traits?.has(name4)
  }), Object.defineProperty(_, "name", { value: name4 }), _;
}
var $brand = /* @__PURE__ */ Symbol("zod_brand"), $ZodAsyncError = class extends Error {
  constructor() {
    super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
  }
}, $ZodEncodeError = class extends Error {
  constructor(name4) {
    super(`Encountered unidirectional transform during encode: ${name4}`), this.name = "ZodEncodeError";
  }
};
(_a = globalThis).__zod_globalConfig ?? (_a.__zod_globalConfig = {});
var globalConfig = globalThis.__zod_globalConfig;
function config(newConfig) {
  return newConfig && Object.assign(globalConfig, newConfig), globalConfig;
}

// node_modules/zod/v4/core/errors.js
function _getMessage() {
  let internals = this._zod;
  return internals.message ?? (internals.message = JSON.stringify(internals.def, jsonStringifyReplacer, 2)), internals.message;
}
function _setMessage(value) {
  this._zod.message = value;
}
var _messageDesc = {
  get: _getMessage,
  set: _setMessage,
  enumerable: !0,
  configurable: !0
}, _issuesDesc = { value: void 0, enumerable: !1 }, _installedToString = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]), initializer = (inst, def) => {
  inst.name = "$ZodError", _issuesDesc.value = def, Object.defineProperty(inst, "issues", _issuesDesc), _issuesDesc.value = void 0, Object.defineProperty(inst, "message", _messageDesc);
  let proto = Object.getPrototypeOf(inst);
  _installedToString.has(proto) || (_installedToString.add(proto), Object.defineProperty(proto, "toString", {
    configurable: !0,
    enumerable: !1,
    get() {
      let value = () => this.message;
      return Object.defineProperty(this, "toString", { value, configurable: !0, writable: !0 }), value;
    },
    set(value) {
      Object.defineProperty(this, "toString", { value, configurable: !0, writable: !0 });
    }
  }));
}, $ZodError = $constructor("$ZodError", initializer), $ZodRealError = $constructor("$ZodError", initializer, void 0, {
  Parent: Error
});
function node(obj, key, make) {
  return Object.prototype.hasOwnProperty.call(obj, key) || (key === "__proto__" ? Object.defineProperty(obj, key, { value: make(), writable: !0, enumerable: !0, configurable: !0 }) : obj[key] = make()), obj[key];
}
function flattenError(error62, mapper = (issue3) => issue3.message) {
  let fieldErrors = {}, formErrors = [];
  for (let sub of error62.issues)
    sub.path.length > 0 ? node(fieldErrors, sub.path[0], () => []).push(mapper(sub)) : formErrors.push(mapper(sub));
  return { formErrors, fieldErrors };
}
function formatError(error62, mapper = (issue3) => issue3.message) {
  let fieldErrors = { _errors: [] }, processError = (error63, path2 = []) => {
    for (let issue3 of error63.issues)
      if (issue3.code === "invalid_union" && issue3.errors.length)
        issue3.errors.map((issues) => processError({ issues }, [...path2, ...issue3.path]));
      else if (issue3.code === "invalid_key")
        processError({ issues: issue3.issues }, [...path2, ...issue3.path]);
      else if (issue3.code === "invalid_element")
        processError({ issues: issue3.issues }, [...path2, ...issue3.path]);
      else {
        let fullpath = [...path2, ...issue3.path];
        if (fullpath.length === 0)
          fieldErrors._errors.push(mapper(issue3));
        else {
          let curr = fieldErrors, i = 0;
          for (; i < fullpath.length; ) {
            let el = fullpath[i], terminal = i === fullpath.length - 1;
            if (el === "_errors") {
              terminal && curr._errors.push(mapper(issue3)), i++;
              continue;
            }
            Object.prototype.hasOwnProperty.call(curr, el) || Object.defineProperty(curr, el, {
              value: { _errors: [] },
              enumerable: !0,
              writable: !0,
              configurable: !0
            });
            let node2 = curr[el];
            terminal && node2._errors.push(mapper(issue3)), curr = node2, i++;
          }
        }
      }
  };
  return processError(error62), fieldErrors;
}
function treeifyError(error62, mapper = (issue3) => issue3.message) {
  let result = { errors: [] }, processError = (error63, path2 = []) => {
    var _a3;
    for (let issue3 of error63.issues)
      if (issue3.code === "invalid_union" && issue3.errors.length)
        issue3.errors.map((issues) => processError({ issues }, [...path2, ...issue3.path]));
      else if (issue3.code === "invalid_key")
        processError({ issues: issue3.issues }, [...path2, ...issue3.path]);
      else if (issue3.code === "invalid_element")
        processError({ issues: issue3.issues }, [...path2, ...issue3.path]);
      else {
        let fullpath = [...path2, ...issue3.path];
        if (fullpath.length === 0) {
          result.errors.push(mapper(issue3));
          continue;
        }
        let curr = result, i = 0;
        for (; i < fullpath.length; ) {
          let el = fullpath[i], terminal = i === fullpath.length - 1;
          typeof el == "string" ? (curr.properties ?? (curr.properties = {}), Object.prototype.hasOwnProperty.call(curr.properties, el) || Object.defineProperty(curr.properties, el, {
            value: { errors: [] },
            enumerable: !0,
            writable: !0,
            configurable: !0
          }), curr = curr.properties[el]) : (curr.items ?? (curr.items = []), (_a3 = curr.items)[el] ?? (_a3[el] = { errors: [] }), curr = curr.items[el]), terminal && curr.errors.push(mapper(issue3)), i++;
        }
      }
  };
  return processError(error62), result;
}
function toDotPath(_path) {
  let segs = [], path2 = _path.map((seg) => typeof seg == "object" ? seg.key : seg);
  for (let seg of path2)
    typeof seg == "number" ? segs.push(`[${seg}]`) : typeof seg == "symbol" ? segs.push(`[${JSON.stringify(String(seg))}]`) : /[^\w$]/.test(seg) ? segs.push(`[${JSON.stringify(seg)}]`) : (segs.length && segs.push("."), segs.push(seg));
  return segs.join("");
}
function prettifyError(error62) {
  let lines = [], issues = [...error62.issues].sort((a, b) => (a.path ?? []).length - (b.path ?? []).length);
  for (let issue3 of issues)
    lines.push(`✖ ${issue3.message}`), issue3.path?.length && lines.push(`  → at ${toDotPath(issue3.path)}`);
  return lines.join(`
`);
}

// node_modules/zod/v4/core/parse.js
function finalizeParams(callee, params) {
  return { callee: params?.callee ?? callee, Err: params?.Err };
}
var _parse = (_Err) => {
  let fn = (schema, value, _ctx, _params) => {
    let ctx = _ctx ? { ..._ctx, async: !1 } : { async: !1 }, result = schema._zod.run({ value, issues: [] }, ctx);
    if (result instanceof Promise)
      throw new $ZodAsyncError();
    if (result.issues.length) {
      let e = new (_params?.Err ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
      throw captureStackTrace(e, _params?.callee ?? fn), e;
    }
    return result.value;
  };
  return fn;
}, parse = /* @__PURE__ */ _parse($ZodRealError), _parseAsync = (_Err) => {
  let fn = async (schema, value, _ctx, params) => {
    let ctx = _ctx ? { ..._ctx, async: !0 } : { async: !0 }, result = schema._zod.run({ value, issues: [] }, ctx);
    if (result instanceof Promise && (result = await result), result.issues.length) {
      let e = new (params?.Err ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
      throw captureStackTrace(e, params?.callee ?? fn), e;
    }
    return result.value;
  };
  return fn;
}, parseAsync = /* @__PURE__ */ _parseAsync($ZodRealError), _safeParse = (_Err) => (schema, value, _ctx) => {
  let ctx = _ctx ? { ..._ctx, async: !1 } : { async: !1 }, result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise)
    throw new $ZodAsyncError();
  return result.issues.length ? failure(_Err, result.issues, ctx) : { success: !0, data: result.value };
}, safeParse = /* @__PURE__ */ _safeParse($ZodRealError);
function failure(Err, issues, ctx) {
  let error62;
  return {
    success: !1,
    get error() {
      return error62 || (error62 = new Err(issues.map((iss) => finalizeIssue(iss, ctx, config()))), issues = void 0, ctx = void 0), error62;
    },
    set error(e) {
      error62 = e, issues = void 0, ctx = void 0;
    }
  };
}
var _safeParseAsync = (_Err) => async (schema, value, _ctx) => {
  let ctx = _ctx ? { ..._ctx, async: !0 } : { async: !0 }, result = schema._zod.run({ value, issues: [] }, ctx);
  return result instanceof Promise && (result = await result), result.issues.length ? failure(_Err, result.issues, ctx) : { success: !0, data: result.value };
}, safeParseAsync = /* @__PURE__ */ _safeParseAsync($ZodRealError), COMPILE_INVALID = /* @__PURE__ */ Symbol.for("zod.compile.invalid"), COMPILE_FALLBACK = /* @__PURE__ */ Symbol.for("zod.compile.fallback"), validate = ((schema, value, _ctx) => {
  let validator = schema._zod.bag.validator;
  if (validator !== void 0) {
    if (validator(value) !== COMPILE_INVALID)
      return !0;
    if (validator.definite === !0 && _ctx === void 0)
      return !1;
  }
  return validateFallback(schema, value, _ctx);
});
function validateFallback(schema, value, _ctx) {
  let ctx = _ctx ? { ..._ctx, async: !1, abortEarly: !0 } : { async: !1, abortEarly: !0 }, fallbackRun = schema._zod.bag.fallbackRun, result;
  if (fallbackRun ? (ctx[COMPILE_FALLBACK] = !0, result = fallbackRun({ value, issues: [] }, ctx)) : result = schema._zod.run({ value, issues: [] }, ctx), result instanceof Promise)
    throw new $ZodAsyncError();
  return result.issues.length === 0;
}
var validateAsync = async (schema, value, _ctx) => {
  let ctx = _ctx ? { ..._ctx, async: !0, abortEarly: !0 } : { async: !0, abortEarly: !0 }, result = schema._zod.run({ value, issues: [] }, ctx);
  return result instanceof Promise && (result = await result), result.issues.length === 0;
}, _encode = (_Err) => {
  let parse3 = _parse(_Err), fn = (schema, value, _ctx, _params) => {
    let ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
    return parse3(schema, value, ctx, finalizeParams(fn, _params));
  };
  return fn;
}, encode = /* @__PURE__ */ _encode($ZodRealError), _decode = (_Err) => {
  let parse3 = _parse(_Err), fn = (schema, value, _ctx, _params) => parse3(schema, value, _ctx, finalizeParams(fn, _params));
  return fn;
}, decode = /* @__PURE__ */ _decode($ZodRealError), _encodeAsync = (_Err) => {
  let parseAsync3 = _parseAsync(_Err), fn = async (schema, value, _ctx, _params) => {
    let ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
    return await parseAsync3(schema, value, ctx, finalizeParams(fn, _params));
  };
  return fn;
}, encodeAsync = /* @__PURE__ */ _encodeAsync($ZodRealError), _decodeAsync = (_Err) => {
  let parseAsync3 = _parseAsync(_Err), fn = async (schema, value, _ctx, _params) => await parseAsync3(schema, value, _ctx, finalizeParams(fn, _params));
  return fn;
}, decodeAsync = /* @__PURE__ */ _decodeAsync($ZodRealError), _safeEncode = (_Err) => (schema, value, _ctx) => {
  let ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _safeParse(_Err)(schema, value, ctx);
}, safeEncode = /* @__PURE__ */ _safeEncode($ZodRealError), _safeDecode = (_Err) => (schema, value, _ctx) => _safeParse(_Err)(schema, value, _ctx), safeDecode = /* @__PURE__ */ _safeDecode($ZodRealError), _safeEncodeAsync = (_Err) => async (schema, value, _ctx) => {
  let ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _safeParseAsync(_Err)(schema, value, ctx);
}, safeEncodeAsync = /* @__PURE__ */ _safeEncodeAsync($ZodRealError), _safeDecodeAsync = (_Err) => async (schema, value, _ctx) => _safeParseAsync(_Err)(schema, value, _ctx), safeDecodeAsync = /* @__PURE__ */ _safeDecodeAsync($ZodRealError);

// node_modules/zod/v4/core/regexes.js
var regexes_exports = {};
__export(regexes_exports, {
  anyString: () => anyString,
  base64: () => base64,
  base64url: () => base64url,
  bigint: () => bigint,
  boolean: () => boolean,
  browserEmail: () => browserEmail,
  cidrv4: () => cidrv4,
  cidrv6: () => cidrv6,
  creditCard: () => creditCard,
  cuid: () => cuid,
  cuid2: () => cuid2,
  currencyCode: () => currencyCode,
  date: () => date,
  datetime: () => datetime,
  domain: () => domain,
  duration: () => duration,
  e164: () => e164,
  email: () => email,
  emoji: () => emoji,
  extendedDuration: () => extendedDuration,
  guid: () => guid,
  hex: () => hex,
  hostname: () => hostname,
  html5Email: () => html5Email,
  httpProtocol: () => httpProtocol,
  iban: () => iban,
  idnEmail: () => idnEmail,
  integer: () => integer,
  ipv4: () => ipv4,
  ipv6: () => ipv6,
  ksuid: () => ksuid,
  lowercase: () => lowercase,
  mac: () => mac,
  md5_base64: () => md5_base64,
  md5_base64url: () => md5_base64url,
  md5_hex: () => md5_hex,
  nanoid: () => nanoid,
  nanoidOfLength: () => nanoidOfLength,
  null: () => _null,
  number: () => number,
  rfc5322Email: () => rfc5322Email,
  sha1_base64: () => sha1_base64,
  sha1_base64url: () => sha1_base64url,
  sha1_hex: () => sha1_hex,
  sha256_base64: () => sha256_base64,
  sha256_base64url: () => sha256_base64url,
  sha256_hex: () => sha256_hex,
  sha384_base64: () => sha384_base64,
  sha384_base64url: () => sha384_base64url,
  sha384_hex: () => sha384_hex,
  sha512_base64: () => sha512_base64,
  sha512_base64url: () => sha512_base64url,
  sha512_hex: () => sha512_hex,
  string: () => string,
  time: () => time,
  ulid: () => ulid,
  undefined: () => _undefined,
  unicodeEmail: () => unicodeEmail,
  uppercase: () => uppercase,
  uuid: () => uuid,
  uuid4: () => uuid4,
  uuid6: () => uuid6,
  uuid7: () => uuid7,
  xid: () => xid
});
var cuid = /^[cC][0-9a-z]{6,}$/, cuid2 = /^[0-9a-z]+$/, ulid = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/, xid = /^[0-9a-vA-V]{20}$/, ksuid = /^[A-Za-z0-9]{27}$/, nanoid = /^[a-zA-Z0-9_-]{21}$/;
function nanoidOfLength(length) {
  return new RegExp(`^[a-zA-Z0-9_-]{${length}}$`);
}
var duration = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, extendedDuration = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/, guid = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, uuid = (version2) => version2 ? new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${version2}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/, uuid4 = /* @__PURE__ */ uuid(4), uuid6 = /* @__PURE__ */ uuid(6), uuid7 = /* @__PURE__ */ uuid(7), email = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, html5Email = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/, rfc5322Email = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/, unicodeEmail = /^[^\s@"]{1,64}@[^\s@]{1,255}$/u, idnEmail = unicodeEmail, browserEmail = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/, _emoji = "^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";
function emoji() {
  return new RegExp(_emoji, "u");
}
var ipv4 = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, ipv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/, mac = (delimiter) => {
  let escapedDelim = escapeRegex(delimiter ?? ":");
  return new RegExp(`^(?:[0-9A-F]{2}${escapedDelim}){5}[0-9A-F]{2}$|^(?:[0-9a-f]{2}${escapedDelim}){5}[0-9a-f]{2}$`);
}, cidrv4 = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, cidrv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, base64 = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, base64url = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/, hostname = /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/, domain = /^(?=.{1,253}$)([a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,63}$/, httpProtocol = /^https?$/, e164 = /^\+[1-9]\d{6,14}$/, creditCard = /^\d(?:[ -]?\d){11,18}$/, currencyCode = /^(?:AED|AFN|ALL|AMD|AOA|ARS|AUD|AWG|AZN|BAM|BBD|BDT|BHD|BIF|BMD|BND|BOB|BOV|BRL|BSD|BTN|BWP|BYN|BZD|CAD|CDF|CHE|CHF|CHW|CLF|CLP|CNY|COP|COU|CRC|CUP|CVE|CZK|DJF|DKK|DOP|DZD|EGP|ERN|ETB|EUR|FJD|FKP|GBP|GEL|GHS|GIP|GMD|GNF|GTQ|GYD|HKD|HNL|HTG|HUF|IDR|ILS|INR|IQD|IRR|ISK|JMD|JOD|JPY|KES|KGS|KHR|KMF|KPW|KRW|KWD|KYD|KZT|LAK|LBP|LKR|LRD|LSL|LYD|MAD|MDL|MGA|MKD|MMK|MNT|MOP|MRU|MUR|MVR|MWK|MXN|MXV|MYR|MZN|NAD|NGN|NIO|NOK|NPR|NZD|OMR|PAB|PEN|PGK|PHP|PKR|PLN|PYG|QAR|RON|RSD|RUB|RWF|SAR|SBD|SCR|SDG|SEK|SGD|SHP|SLE|SOS|SRD|SSP|STN|SVC|SYP|SZL|THB|TJS|TMT|TND|TOP|TRY|TTD|TWD|TZS|UAH|UGX|USD|USN|UYI|UYU|UYW|UZS|VED|VES|VND|VUV|WST|XAD|XAF|XAG|XAU|XBA|XBB|XBC|XBD|XCD|XCG|XDR|XOF|XPD|XPF|XPT|XSU|XTS|XUA|XXX|YER|ZAR|ZMW|ZWG)$/, iban = /^[A-Z]{2}(?!00|01|99)\d{2}[A-Z0-9]{11,30}$/, dateSource = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";
function anchor(source) {
  return new RegExp(`^${source}$`);
}
var date = /* @__PURE__ */ anchor(dateSource);
function timeSource(args) {
  let hhmm = "(?:[01]\\d|2[0-3]):[0-5]\\d";
  return typeof args.precision == "number" ? args.precision === -1 ? `${hhmm}` : args.precision === 0 ? `${hhmm}:[0-5]\\d` : `${hhmm}:[0-5]\\d\\.\\d{${args.precision}}` : args.seconds ? `${hhmm}:[0-5]\\d(?:\\.\\d+)?` : `${hhmm}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function time(args) {
  return new RegExp(`^${timeSource(args)}$`);
}
function datetime(args) {
  let opts = ["Z"];
  args.offset && opts.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
  let qualified = `${timeSource({ precision: args.precision, seconds: !0 })}(?:${opts.join("|")})`, timeRegex = args.local ? `${qualified}|${timeSource({ precision: args.precision })}` : qualified;
  return new RegExp(`^${dateSource}T(?:${timeRegex})$`);
}
var anyString = /^[\s\S]{0,}$/, string = (params) => {
  let regex = params ? `[\\s\\S]{${params?.minimum ?? 0},${params?.maximum ?? ""}}` : "[\\s\\S]*";
  return new RegExp(`^${regex}$`);
}, bigint = /^-?\d+n?$/, integer = /^-?\d+$/, number = /^-?\d+(?:\.\d+)?$/, boolean = /^(?:true|false)$/i, _null = /^null$/i;
var _undefined = /^undefined$/i;
var lowercase = /^[^A-Z]*$/, uppercase = /^[^a-z]*$/, hex = /^[0-9a-fA-F]*$/;
function fixedBase64(bodyLength, padding) {
  return new RegExp(`^[A-Za-z0-9+/]{${bodyLength}}${padding}$`);
}
function fixedBase64url(length) {
  return new RegExp(`^[A-Za-z0-9_-]{${length}}$`);
}
var md5_hex = /^[0-9a-fA-F]{32}$/, md5_base64 = /* @__PURE__ */ fixedBase64(22, "=="), md5_base64url = /* @__PURE__ */ fixedBase64url(22), sha1_hex = /^[0-9a-fA-F]{40}$/, sha1_base64 = /* @__PURE__ */ fixedBase64(27, "="), sha1_base64url = /* @__PURE__ */ fixedBase64url(27), sha256_hex = /^[0-9a-fA-F]{64}$/, sha256_base64 = /* @__PURE__ */ fixedBase64(43, "="), sha256_base64url = /* @__PURE__ */ fixedBase64url(43), sha384_hex = /^[0-9a-fA-F]{96}$/, sha384_base64 = /* @__PURE__ */ fixedBase64(64, ""), sha384_base64url = /* @__PURE__ */ fixedBase64url(64), sha512_hex = /^[0-9a-fA-F]{128}$/, sha512_base64 = /* @__PURE__ */ fixedBase64(86, "=="), sha512_base64url = /* @__PURE__ */ fixedBase64url(86);

// node_modules/zod/v4/core/checks.js
var $ZodCheck = /* @__PURE__ */ $constructor("$ZodCheck", (inst, def) => {
  var _a3;
  inst._zod ?? (inst._zod = {}), inst._zod.def = def, (_a3 = inst._zod).onattach ?? (_a3.onattach = []);
}), _whenHasSize = (payload) => {
  let val = payload.value;
  return !nullish(val) && val.size !== void 0;
}, _whenHasLength = (payload) => {
  let val = payload.value;
  return !nullish(val) && val.length !== void 0;
}, numericOriginMap = {
  number: "number",
  bigint: "bigint",
  object: "date"
}, $ZodCheckLessThan = /* @__PURE__ */ $constructor("$ZodCheckLessThan", (inst, def) => {
  $ZodCheck.init(inst, def);
  let origin = numericOriginMap[typeof def.value];
  inst._zod.check = (payload) => {
    (def.inclusive ? payload.value <= def.value : payload.value < def.value) || payload.issues.push({
      origin: numericOriginMap[typeof payload.value] ?? origin,
      code: "too_big",
      maximum: typeof def.value == "object" ? def.value.getTime() : def.value,
      input: payload.value,
      inclusive: def.inclusive,
      inst,
      continue: !def.abort
    });
  };
}), $ZodCheckGreaterThan = /* @__PURE__ */ $constructor("$ZodCheckGreaterThan", (inst, def) => {
  $ZodCheck.init(inst, def);
  let origin = numericOriginMap[typeof def.value];
  inst._zod.check = (payload) => {
    (def.inclusive ? payload.value >= def.value : payload.value > def.value) || payload.issues.push({
      origin: numericOriginMap[typeof payload.value] ?? origin,
      code: "too_small",
      minimum: typeof def.value == "object" ? def.value.getTime() : def.value,
      input: payload.value,
      inclusive: def.inclusive,
      inst,
      continue: !def.abort
    });
  };
}), $ZodCheckMultipleOf = /* @__PURE__ */ $constructor("$ZodCheckMultipleOf", (inst, def) => {
  $ZodCheck.init(inst, def), inst._zod.check = (payload) => {
    if (typeof payload.value != typeof def.value)
      throw new Error("Cannot mix number and bigint in multiple_of check.");
    (typeof payload.value == "bigint" ? (
      // `value % 0n` throws, and nothing is a multiple of zero — the number branch already fails this way via NaN
      def.value !== BigInt(0) && payload.value % def.value === BigInt(0)
    ) : floatSafeRemainder(payload.value, def.value) === 0) || payload.issues.push({
      origin: typeof payload.value,
      code: "not_multiple_of",
      divisor: def.value,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
}), $ZodCheckNumberFormat = /* @__PURE__ */ $constructor("$ZodCheckNumberFormat", (inst, def) => {
  $ZodCheck.init(inst, def), def.format = def.format || "float64";
  let isInt = def.format?.includes("int"), origin = isInt ? "int" : "number", [minimum, maximum] = NUMBER_FORMAT_RANGES[def.format];
  inst._zod.check = (payload) => {
    let input3 = payload.value;
    if (isInt) {
      if (!Number.isInteger(input3)) {
        payload.issues.push({
          expected: origin,
          format: def.format,
          code: "invalid_type",
          continue: !1,
          input: input3,
          inst
        });
        return;
      }
      if (!Number.isSafeInteger(input3)) {
        input3 > 0 ? payload.issues.push({
          input: input3,
          code: "too_big",
          maximum: Number.MAX_SAFE_INTEGER,
          note: "Integers must be within the safe integer range.",
          inst,
          origin,
          inclusive: !0,
          continue: !def.abort
        }) : payload.issues.push({
          input: input3,
          code: "too_small",
          minimum: Number.MIN_SAFE_INTEGER,
          note: "Integers must be within the safe integer range.",
          inst,
          origin,
          inclusive: !0,
          continue: !def.abort
        });
        return;
      }
    }
    input3 < minimum && payload.issues.push({
      origin: "number",
      input: input3,
      code: "too_small",
      minimum,
      inclusive: !0,
      inst,
      continue: !def.abort
    }), input3 > maximum && payload.issues.push({
      origin: "number",
      input: input3,
      code: "too_big",
      maximum,
      inclusive: !0,
      inst,
      continue: !def.abort
    });
  };
}), $ZodCheckBigIntFormat = /* @__PURE__ */ $constructor("$ZodCheckBigIntFormat", (inst, def) => {
  $ZodCheck.init(inst, def);
  let [minimum, maximum] = BIGINT_FORMAT_RANGES[def.format];
  inst._zod.check = (payload) => {
    let input3 = payload.value;
    input3 < minimum && payload.issues.push({
      origin: "bigint",
      input: input3,
      code: "too_small",
      minimum,
      inclusive: !0,
      inst,
      continue: !def.abort
    }), input3 > maximum && payload.issues.push({
      origin: "bigint",
      input: input3,
      code: "too_big",
      maximum,
      inclusive: !0,
      inst,
      continue: !def.abort
    });
  };
}), $ZodCheckMaxSize = /* @__PURE__ */ $constructor("$ZodCheckMaxSize", (inst, def) => {
  var _a3;
  $ZodCheck.init(inst, def), (_a3 = inst._zod.def).when ?? (_a3.when = _whenHasSize), inst._zod.check = (payload) => {
    let input3 = payload.value;
    input3.size <= def.maximum || payload.issues.push({
      origin: getSizableOrigin(input3),
      code: "too_big",
      maximum: def.maximum,
      inclusive: !0,
      input: input3,
      inst,
      continue: !def.abort
    });
  };
}), $ZodCheckMinSize = /* @__PURE__ */ $constructor("$ZodCheckMinSize", (inst, def) => {
  var _a3;
  $ZodCheck.init(inst, def), (_a3 = inst._zod.def).when ?? (_a3.when = _whenHasSize), inst._zod.check = (payload) => {
    let input3 = payload.value;
    input3.size >= def.minimum || payload.issues.push({
      origin: getSizableOrigin(input3),
      code: "too_small",
      minimum: def.minimum,
      inclusive: !0,
      input: input3,
      inst,
      continue: !def.abort
    });
  };
}), $ZodCheckSizeEquals = /* @__PURE__ */ $constructor("$ZodCheckSizeEquals", (inst, def) => {
  var _a3;
  $ZodCheck.init(inst, def), (_a3 = inst._zod.def).when ?? (_a3.when = _whenHasSize), inst._zod.check = (payload) => {
    let input3 = payload.value, size = input3.size;
    if (size === def.size)
      return;
    let tooBig = size > def.size;
    payload.issues.push({
      origin: getSizableOrigin(input3),
      ...tooBig ? { code: "too_big", maximum: def.size } : { code: "too_small", minimum: def.size },
      inclusive: !0,
      exact: !0,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
}), $ZodCheckMaxLength = /* @__PURE__ */ $constructor("$ZodCheckMaxLength", (inst, def) => {
  var _a3;
  $ZodCheck.init(inst, def), (_a3 = inst._zod.def).when ?? (_a3.when = _whenHasLength), inst._zod.check = (payload) => {
    let input3 = payload.value, units = input3.length;
    if ((typeof input3 == "string" && units > def.maximum ? codePointLength(input3) : units) <= def.maximum)
      return;
    let origin = getLengthableOrigin(input3);
    payload.issues.push({
      origin,
      code: "too_big",
      maximum: def.maximum,
      inclusive: !0,
      input: input3,
      inst,
      continue: !def.abort
    });
  };
}), $ZodCheckMinLength = /* @__PURE__ */ $constructor("$ZodCheckMinLength", (inst, def) => {
  var _a3;
  $ZodCheck.init(inst, def), (_a3 = inst._zod.def).when ?? (_a3.when = _whenHasLength), inst._zod.check = (payload) => {
    let input3 = payload.value, units = input3.length;
    if ((typeof input3 == "string" && units >= def.minimum && units < def.minimum * 2 ? codePointLength(input3) : units) >= def.minimum)
      return;
    let origin = getLengthableOrigin(input3);
    payload.issues.push({
      origin,
      code: "too_small",
      minimum: def.minimum,
      inclusive: !0,
      input: input3,
      inst,
      continue: !def.abort
    });
  };
}), $ZodCheckLengthEquals = /* @__PURE__ */ $constructor("$ZodCheckLengthEquals", (inst, def) => {
  var _a3;
  $ZodCheck.init(inst, def), (_a3 = inst._zod.def).when ?? (_a3.when = _whenHasLength), inst._zod.check = (payload) => {
    let input3 = payload.value, units = input3.length, length = typeof input3 == "string" && units >= def.length && units <= def.length * 2 ? codePointLength(input3) : units;
    if (length === def.length)
      return;
    let origin = getLengthableOrigin(input3), tooBig = length > def.length;
    payload.issues.push({
      origin,
      ...tooBig ? { code: "too_big", maximum: def.length } : { code: "too_small", minimum: def.length },
      inclusive: !0,
      exact: !0,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
}), $ZodCheckStringFormat = /* @__PURE__ */ $constructor("$ZodCheckStringFormat", (inst, def) => {
  var _a3, _b;
  $ZodCheck.init(inst, def), def.pattern ? (_a3 = inst._zod).check ?? (_a3.check = (payload) => {
    def.pattern.lastIndex = 0, !def.pattern.test(payload.value) && payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: def.format,
      input: payload.value,
      ...def.pattern ? { pattern: def.pattern.toString() } : {},
      inst,
      continue: !def.abort
    });
  }) : (_b = inst._zod).check ?? (_b.check = () => {
  });
}), $ZodCheckRegex = /* @__PURE__ */ $constructor("$ZodCheckRegex", (inst, def) => {
  $ZodCheckStringFormat.init(inst, def), inst._zod.check = (payload) => {
    def.pattern.lastIndex = 0, !def.pattern.test(payload.value) && payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "regex",
      input: payload.value,
      pattern: def.pattern.toString(),
      inst,
      continue: !def.abort
    });
  };
}), $ZodCheckLowerCase = /* @__PURE__ */ $constructor("$ZodCheckLowerCase", (inst, def) => {
  def.pattern ?? (def.pattern = lowercase), $ZodCheckStringFormat.init(inst, def);
}), $ZodCheckUpperCase = /* @__PURE__ */ $constructor("$ZodCheckUpperCase", (inst, def) => {
  def.pattern ?? (def.pattern = uppercase), $ZodCheckStringFormat.init(inst, def);
}), $ZodCheckIncludes = /* @__PURE__ */ $constructor("$ZodCheckIncludes", (inst, def) => {
  $ZodCheck.init(inst, def);
  let escapedRegex = escapeRegex(def.includes), pattern = new RegExp(typeof def.position == "number" ? `^.{${def.position},}${escapedRegex}` : escapedRegex);
  def.pattern = pattern, inst._zod.check = (payload) => {
    payload.value.includes(def.includes, def.position) || payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "includes",
      includes: def.includes,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
}), $ZodCheckStartsWith = /* @__PURE__ */ $constructor("$ZodCheckStartsWith", (inst, def) => {
  $ZodCheck.init(inst, def);
  let pattern = new RegExp(`^${escapeRegex(def.prefix)}.*`);
  def.pattern ?? (def.pattern = pattern), inst._zod.check = (payload) => {
    payload.value.startsWith(def.prefix) || payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "starts_with",
      prefix: def.prefix,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
}), $ZodCheckEndsWith = /* @__PURE__ */ $constructor("$ZodCheckEndsWith", (inst, def) => {
  $ZodCheck.init(inst, def);
  let pattern = new RegExp(`.*${escapeRegex(def.suffix)}$`);
  def.pattern ?? (def.pattern = pattern), inst._zod.check = (payload) => {
    payload.value.endsWith(def.suffix) || payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "ends_with",
      suffix: def.suffix,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
function handleCheckPropertyResult(result, payload, property) {
  result.issues.length && payload.issues.push(...prefixIssues(property, result.issues));
}
var $ZodCheckProperty = /* @__PURE__ */ $constructor("$ZodCheckProperty", (inst, def) => {
  $ZodCheck.init(inst, def), inst._zod.check = (payload) => {
    let result = def.schema._zod.run({
      value: payload.value[def.property],
      issues: []
    }, {});
    if (result instanceof Promise)
      return result.then((result2) => handleCheckPropertyResult(result2, payload, def.property));
    handleCheckPropertyResult(result, payload, def.property);
  };
}), $ZodCheckProperties = /* @__PURE__ */ $constructor("$ZodCheckProperties", (inst, def) => {
  $ZodCheck.init(inst, def), hide(inst, Symbol.iterator, function* () {
    yield inst;
  });
  let entries;
  inst._zod.check = (payload) => {
    if (payload.value == null) {
      payload.issues.push({ expected: "object", code: "invalid_type", input: payload.value, inst });
      return;
    }
    entries ?? (entries = Reflect.ownKeys(def.shape).map((key) => [key, def.shape[key]]));
    let input3 = payload.value, proms;
    for (let [key, schema] of entries) {
      let result = schema._zod.run({ value: input3[key], issues: [] }, {});
      result instanceof Promise ? (proms ?? (proms = []), proms.push(result.then((result2) => handleCheckPropertyResult(result2, payload, key)))) : handleCheckPropertyResult(result, payload, key);
    }
    if (proms)
      return Promise.all(proms).then(() => {
      });
  };
}), $ZodCheckMimeType = /* @__PURE__ */ $constructor("$ZodCheckMimeType", (inst, def) => {
  $ZodCheck.init(inst, def);
  let mimeSet = new Set(def.mime);
  inst._zod.check = (payload) => {
    mimeSet.has(payload.value.type) || payload.issues.push({
      code: "invalid_value",
      values: def.mime,
      input: payload.value.type,
      inst,
      continue: !def.abort
    });
  };
}), $ZodCheckOverwrite = /* @__PURE__ */ $constructor("$ZodCheckOverwrite", (inst, def) => {
  $ZodCheck.init(inst, def), inst._zod.check = (payload) => {
    payload.value = def.tx(payload.value);
  };
});

// node_modules/zod/v4/core/doc.js
var Doc = class {
  constructor(args = [], closed = {}) {
    this.content = [], this.indent = 0, this.args = args, this.closed = closed;
  }
  // the compiler catches a child's throw and keeps writing into this doc, so the indent has to unwind with it
  indented(fn) {
    this.indent += 1;
    try {
      fn(this);
    } finally {
      this.indent -= 1;
    }
  }
  write(arg) {
    if (typeof arg == "function") {
      arg(this, { execution: "sync" }), arg(this, { execution: "async" });
      return;
    }
    let lines = arg.split(`
`).filter((x) => x), minIndent = Math.min(...lines.map((x) => x.length - x.trimStart().length)), dedented = lines.map((x) => x.slice(minIndent)).map((x) => " ".repeat(this.indent * 2) + x);
    for (let line of dedented)
      this.content.push(line);
  }
  compile() {
    let F = Function, content = this?.content ?? [""];
    return new F(...Object.keys(this.closed), `return function (${this.args.join(", ")}) {
${content.join(`
`)}
};`)(...Object.values(this.closed));
  }
};

// node_modules/zod/v4/core/versions.js
var version = {
  major: 4,
  minor: 6,
  patch: 7
};

// node_modules/zod/v4/core/schemas.js
var $ZodType = /* @__PURE__ */ $constructor("$ZodType", (inst, def) => {
  var _a3;
  inst ?? (inst = {}), inst._zod.def = def, inst._zod.bag = inst._zod.bag || {}, inst._zod.version = version;
  let defChecks = inst._zod.def.checks, checks2 = inst._zod.traits.has("$ZodCheck") ? [inst, ...defChecks ?? []] : defChecks?.length ? [...defChecks] : [];
  for (let ch of checks2)
    for (let fn of ch._zod.onattach)
      fn(inst);
  if (checks2.length === 0)
    (_a3 = inst._zod).deferred ?? (_a3.deferred = []), inst._zod.deferred?.push(() => {
      inst._zod.run = inst._zod.parse;
    });
  else {
    let runChecks = (payload, checks3, ctx) => {
      if (payload.memo)
        return payload;
      let isAborted = aborted(payload), asyncResult;
      for (let ch of checks3) {
        if (ch._zod.def.when) {
          if (explicitlyAborted(payload) || !ch._zod.def.when(payload))
            continue;
        } else if (isAborted)
          continue;
        let currLen = payload.issues.length, _ = ch._zod.check(payload);
        if (_ instanceof Promise && ctx?.async === !1)
          throw new $ZodAsyncError();
        if (asyncResult || _ instanceof Promise)
          asyncResult = (asyncResult ?? Promise.resolve()).then(async () => {
            await _, payload.issues.length !== currLen && (attachSchema(payload.issues, currLen, inst), isAborted || (isAborted = aborted(payload, currLen)));
          });
        else {
          if (payload.issues.length === currLen)
            continue;
          attachSchema(payload.issues, currLen, inst), isAborted || (isAborted = aborted(payload, currLen));
        }
      }
      return asyncResult ? asyncResult.then(() => payload) : payload;
    }, handleCanaryResult = (canary, payload, ctx) => {
      if (aborted(canary))
        return canary.aborted = !0, canary;
      let checkResult = runChecks(payload, checks2, ctx);
      if (checkResult instanceof Promise) {
        if (ctx.async === !1)
          throw new $ZodAsyncError();
        return checkResult.then((checkResult2) => inst._zod.parse(checkResult2, ctx));
      }
      return inst._zod.parse(checkResult, ctx);
    };
    inst._zod.run = (payload, ctx) => {
      if (ctx.skipChecks)
        return inst._zod.parse(payload, ctx);
      if (ctx.direction === "backward") {
        let canary = inst._zod.parse({ value: payload.value, issues: [] }, { ...ctx, skipChecks: !0 });
        return canary instanceof Promise ? canary.then((canary2) => handleCanaryResult(canary2, payload, ctx)) : handleCanaryResult(canary, payload, ctx);
      }
      let result = inst._zod.parse(payload, ctx);
      if (result instanceof Promise) {
        if (ctx.async === !1)
          throw new $ZodAsyncError();
        return result.then((result2) => runChecks(result2, checks2, ctx));
      }
      return runChecks(result, checks2, ctx);
    };
  }
}, {
  // Wrappers extend this by installing a richer factory over it; reading it eagerly would defeat the laziness.
  get "~standard"() {
    return hide(this, "~standard", standardProps(this));
  },
  set "~standard"(value) {
    own(this, "~standard", value);
  }
}), toStandardResult = (r, ctx) => r.issues.length ? { issues: r.issues.map((iss) => finalizeIssue(iss, ctx, config())) } : { value: r.value };
async function validateAsync2(inst, value) {
  let ctx = { async: !0 };
  return toStandardResult(await inst._zod.run({ value, issues: [] }, ctx), ctx);
}
function standardProps(inst) {
  return {
    validate: (value) => {
      let ctx = { async: !1 };
      try {
        let r = inst._zod.run({ value, issues: [] }, ctx);
        if (!(r instanceof Promise))
          return toStandardResult(r, ctx);
      } catch {
      }
      return validateAsync2(inst, value);
    },
    vendor: "zod",
    version: 1
  };
}
var $ZodString = /* @__PURE__ */ $constructor("$ZodString", (inst, def) => {
  $ZodType.init(inst, def), inst._zod.pattern = def.pattern ?? anyString, inst._zod.parse = (payload, _) => {
    if (def.coerce)
      try {
        payload.value = String(payload.value);
      } catch {
      }
    return typeof payload.value == "string" || payload.issues.push({
      expected: "string",
      code: "invalid_type",
      input: payload.value,
      inst
    }), payload;
  };
}), $ZodStringFormat = /* @__PURE__ */ $constructor("$ZodStringFormat", (inst, def) => {
  $ZodCheckStringFormat.init(inst, def), $ZodString.init(inst, def);
}), $ZodGUID = /* @__PURE__ */ $constructor("$ZodGUID", (inst, def) => {
  def.pattern ?? (def.pattern = guid), $ZodStringFormat.init(inst, def);
}), $ZodUUID = /* @__PURE__ */ $constructor("$ZodUUID", (inst, def) => {
  if (def.version) {
    let v = {
      v1: 1,
      v2: 2,
      v3: 3,
      v4: 4,
      v5: 5,
      v6: 6,
      v7: 7,
      v8: 8
    }[def.version];
    if (v === void 0)
      throw new Error(`Invalid UUID version: "${def.version}"`);
    def.pattern ?? (def.pattern = uuid(v));
  } else
    def.pattern ?? (def.pattern = uuid());
  $ZodStringFormat.init(inst, def);
}), $ZodEmail = /* @__PURE__ */ $constructor("$ZodEmail", (inst, def) => {
  def.pattern ?? (def.pattern = email), $ZodStringFormat.init(inst, def);
}), URL_BAD_FORMAT = 1, URL_UNPARSEABLE = 2;
function canParseURL(input3) {
  try {
    return typeof URL < "u" && typeof URL.canParse == "function" ? URL.canParse(input3) : (new URL(input3), !0);
  } catch {
    return !1;
  }
}
function validateURL(trimmed, def) {
  return !("normalize" in def) && !("hostname" in def) && !("protocol" in def) ? canParseURL(trimmed) || URL_UNPARSEABLE : parseURLObject(trimmed, def);
}
function parseURLObject(trimmed, def) {
  if (!def.normalize && def.protocol?.source === httpProtocol.source && !/^https?:\/\//i.test(trimmed))
    return URL_BAD_FORMAT;
  try {
    if (typeof URL < "u") {
      let URLStatic = URL;
      if (typeof URLStatic.parse == "function")
        return URLStatic.parse(trimmed) ?? URL_UNPARSEABLE;
    }
    return new URL(trimmed);
  } catch {
    return URL_UNPARSEABLE;
  }
}
var asciiTabOrNewline = /[\t\n\r]/g;
function stripTabAndNewline(value) {
  return value.replace(asciiTabOrNewline, "");
}
function urlHostnameOk(url2, hostname3) {
  return hostname3.lastIndex = 0, hostname3.test(url2.hostname);
}
function urlProtocolOk(url2, protocol) {
  return protocol.lastIndex = 0, protocol.test(url2.protocol.endsWith(":") ? url2.protocol.slice(0, -1) : url2.protocol);
}
var $ZodURL = /* @__PURE__ */ $constructor("$ZodURL", (inst, def) => {
  $ZodStringFormat.init(inst, def), inst._zod.check = (payload) => {
    try {
      let trimmed = payload.value.trim(), url2 = validateURL(trimmed, def);
      if (url2 === URL_BAD_FORMAT) {
        payload.issues.push({
          code: "invalid_format",
          format: "url",
          note: "Invalid URL format",
          input: payload.value,
          inst,
          continue: !def.abort
        });
        return;
      }
      if (url2 === URL_UNPARSEABLE) {
        payload.issues.push({
          code: "invalid_format",
          format: "url",
          input: payload.value,
          inst,
          continue: !def.abort
        });
        return;
      }
      if (url2 === !0) {
        payload.value = stripTabAndNewline(trimmed);
        return;
      }
      def.hostname && !urlHostnameOk(url2, def.hostname) && payload.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid hostname",
        pattern: def.hostname.source,
        input: payload.value,
        inst,
        continue: !def.abort
      }), def.protocol && !urlProtocolOk(url2, def.protocol) && payload.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid protocol",
        pattern: def.protocol.source,
        input: payload.value,
        inst,
        continue: !def.abort
      }), payload.value = def.normalize ? url2.href : stripTabAndNewline(trimmed);
      return;
    } catch {
      payload.issues.push({
        code: "invalid_format",
        format: "url",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
}), $ZodEmoji = /* @__PURE__ */ $constructor("$ZodEmoji", (inst, def) => {
  def.pattern ?? (def.pattern = emoji()), $ZodStringFormat.init(inst, def);
}), $ZodNanoID = /* @__PURE__ */ $constructor("$ZodNanoID", (inst, def) => {
  if (def.length !== void 0 && (!Number.isInteger(def.length) || def.length < 1))
    throw new Error(`Invalid nanoid length: ${def.length}`);
  def.pattern ?? (def.pattern = def.length === void 0 ? nanoid : nanoidOfLength(def.length)), $ZodStringFormat.init(inst, def);
}), $ZodCUID = /* @__PURE__ */ $constructor("$ZodCUID", (inst, def) => {
  def.pattern ?? (def.pattern = cuid), $ZodStringFormat.init(inst, def);
}), $ZodCUID2 = /* @__PURE__ */ $constructor("$ZodCUID2", (inst, def) => {
  def.pattern ?? (def.pattern = cuid2), $ZodStringFormat.init(inst, def);
}), $ZodULID = /* @__PURE__ */ $constructor("$ZodULID", (inst, def) => {
  def.pattern ?? (def.pattern = ulid), $ZodStringFormat.init(inst, def);
}), $ZodXID = /* @__PURE__ */ $constructor("$ZodXID", (inst, def) => {
  def.pattern ?? (def.pattern = xid), $ZodStringFormat.init(inst, def);
}), $ZodKSUID = /* @__PURE__ */ $constructor("$ZodKSUID", (inst, def) => {
  def.pattern ?? (def.pattern = ksuid), $ZodStringFormat.init(inst, def);
}), $ZodISODateTime = /* @__PURE__ */ $constructor("$ZodISODateTime", (inst, def) => {
  def.pattern ?? (def.pattern = datetime(def)), $ZodStringFormat.init(inst, def);
}), $ZodISODate = /* @__PURE__ */ $constructor("$ZodISODate", (inst, def) => {
  def.pattern ?? (def.pattern = date), $ZodStringFormat.init(inst, def);
}), $ZodISOTime = /* @__PURE__ */ $constructor("$ZodISOTime", (inst, def) => {
  def.pattern ?? (def.pattern = time(def)), $ZodStringFormat.init(inst, def);
}), $ZodISODuration = /* @__PURE__ */ $constructor("$ZodISODuration", (inst, def) => {
  def.pattern ?? (def.pattern = duration), $ZodStringFormat.init(inst, def);
}), $ZodIPv4 = /* @__PURE__ */ $constructor("$ZodIPv4", (inst, def) => {
  def.pattern ?? (def.pattern = ipv4), $ZodStringFormat.init(inst, def);
}), ipv6Alphabet = /^[0-9a-fA-F:.]+$/;
function isValidIPv6(value) {
  return ipv6Alphabet.test(value) ? canParseURL(`http://[${value}]`) : !1;
}
var $ZodIPv6 = /* @__PURE__ */ $constructor("$ZodIPv6", (inst, def) => {
  def.pattern ?? (def.pattern = ipv6), $ZodStringFormat.init(inst, def), inst._zod.check = (payload) => {
    isValidIPv6(payload.value) || payload.issues.push({
      code: "invalid_format",
      format: "ipv6",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
}), $ZodMAC = /* @__PURE__ */ $constructor("$ZodMAC", (inst, def) => {
  def.pattern ?? (def.pattern = mac(def.delimiter)), $ZodStringFormat.init(inst, def);
}), $ZodCIDRv4 = /* @__PURE__ */ $constructor("$ZodCIDRv4", (inst, def) => {
  def.pattern ?? (def.pattern = cidrv4), $ZodStringFormat.init(inst, def);
});
function isValidCIDRv6(value) {
  let parts = value.split("/");
  if (parts.length !== 2)
    return !1;
  let [address, prefix] = parts;
  if (!prefix)
    return !1;
  let prefixNum = Number(prefix);
  return `${prefixNum}` !== prefix || prefixNum < 0 || prefixNum > 128 ? !1 : isValidIPv6(address);
}
var $ZodCIDRv6 = /* @__PURE__ */ $constructor("$ZodCIDRv6", (inst, def) => {
  def.pattern ?? (def.pattern = cidrv6), $ZodStringFormat.init(inst, def), inst._zod.check = (payload) => {
    isValidCIDRv6(payload.value) || payload.issues.push({
      code: "invalid_format",
      format: "cidrv6",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
function isValidBase64(data) {
  if (data === "")
    return !0;
  if (/\s/.test(data) || data.length % 4 !== 0)
    return !1;
  try {
    return atob(data), !0;
  } catch {
    return !1;
  }
}
var base64Charset = /^[0-9a-zA-Z+/]*={0,2}$/, $ZodBase64 = /* @__PURE__ */ $constructor("$ZodBase64", (inst, def) => {
  def.pattern ?? (def.pattern = base64Charset), $ZodStringFormat.init(inst, def), inst._zod.check = (payload) => {
    isValidBase64(payload.value) || payload.issues.push({
      code: "invalid_format",
      format: "base64",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
}), base64urlCharset = /^[A-Za-z0-9_-]*$/;
function isValidBase64URL(data) {
  if (!base64urlCharset.test(data))
    return !1;
  let base643 = data.replace(/[-_]/g, (c) => c === "-" ? "+" : "/"), padded = base643.padEnd(Math.ceil(base643.length / 4) * 4, "=");
  return isValidBase64(padded);
}
var $ZodBase64URL = /* @__PURE__ */ $constructor("$ZodBase64URL", (inst, def) => {
  def.pattern ?? (def.pattern = base64urlCharset), $ZodStringFormat.init(inst, def), inst._zod.check = (payload) => {
    isValidBase64URL(payload.value) || payload.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
}), $ZodE164 = /* @__PURE__ */ $constructor("$ZodE164", (inst, def) => {
  def.pattern ?? (def.pattern = e164), $ZodStringFormat.init(inst, def);
}), CC_SANITIZE = /[- ]/g;
function isLuhnAlgo(digits) {
  let length = digits.length, bit = 1, sum = 0;
  for (; length; ) {
    let value = digits.charCodeAt(--length) - 48;
    bit ^= 1, sum += bit ? [0, 2, 4, 6, 8, 1, 3, 5, 7, 9][value] : value;
  }
  return sum % 10 === 0;
}
function isValidCreditCard(input3) {
  return creditCard.test(input3) ? isLuhnAlgo(input3.replace(CC_SANITIZE, "")) : !1;
}
var $ZodCreditCard = /* @__PURE__ */ $constructor("$ZodCreditCard", (inst, def) => {
  def.pattern ?? (def.pattern = creditCard), $ZodStringFormat.init(inst, def), inst._zod.check = (payload) => {
    isValidCreditCard(payload.value) || payload.issues.push({
      code: "invalid_format",
      format: "credit_card",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
function isIso7064Mod97(iban3) {
  let remainder = 0, len = iban3.length;
  for (let i = 4; i < len; i++) {
    let code = iban3.charCodeAt(i);
    remainder = (code >= 65 ? remainder * 100 + (code - 55) : remainder * 10 + (code - 48)) % 97;
  }
  for (let i = 0; i < 4; i++) {
    let code = iban3.charCodeAt(i);
    remainder = (code >= 65 ? remainder * 100 + (code - 55) : remainder * 10 + (code - 48)) % 97;
  }
  return remainder === 1;
}
function isValidIBAN(input3) {
  return iban.test(input3) ? isIso7064Mod97(input3) : !1;
}
var $ZodIBAN = /* @__PURE__ */ $constructor("$ZodIBAN", (inst, def) => {
  def.pattern ?? (def.pattern = iban), $ZodStringFormat.init(inst, def), inst._zod.check = (payload) => {
    isValidIBAN(payload.value) || payload.issues.push({
      code: "invalid_format",
      format: "iban",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
function isValidJWT(token, algorithm = null) {
  try {
    let tokensParts = token.split(".");
    if (tokensParts.length !== 3)
      return !1;
    let [header] = tokensParts;
    if (!header)
      return !1;
    let parsedHeader = JSON.parse(atob(header));
    return !("typ" in parsedHeader && parsedHeader?.typ !== "JWT" || !parsedHeader.alg || algorithm && (!("alg" in parsedHeader) || parsedHeader.alg !== algorithm));
  } catch {
    return !1;
  }
}
var $ZodJWT = /* @__PURE__ */ $constructor("$ZodJWT", (inst, def) => {
  $ZodStringFormat.init(inst, def), inst._zod.check = (payload) => {
    isValidJWT(payload.value, def.alg) || payload.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
}), $ZodCustomStringFormat = /* @__PURE__ */ $constructor("$ZodCustomStringFormat", (inst, def) => {
  $ZodStringFormat.init(inst, def), inst._zod.check = (payload) => {
    def.fn(payload.value) || payload.issues.push({
      code: "invalid_format",
      format: def.format,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
}), $ZodNumber = /* @__PURE__ */ $constructor("$ZodNumber", (inst, def) => {
  $ZodType.init(inst, def), inst._zod.pattern = number, inst._zod.parse = (payload, _ctx) => {
    if (def.coerce)
      try {
        payload.value = Number(payload.value);
      } catch {
      }
    let input3 = payload.value;
    if (typeof input3 == "number" && !Number.isNaN(input3) && Number.isFinite(input3))
      return payload;
    let received = typeof input3 == "number" ? Number.isNaN(input3) ? "NaN" : Number.isFinite(input3) ? void 0 : String(input3) : void 0;
    return payload.issues.push({
      expected: "number",
      code: "invalid_type",
      input: input3,
      inst,
      ...received ? { received } : {}
    }), payload;
  };
}), $ZodNumberFormat = /* @__PURE__ */ $constructor("$ZodNumberFormat", (inst, def) => {
  $ZodCheckNumberFormat.init(inst, def), $ZodNumber.init(inst, def);
}), $ZodBoolean = /* @__PURE__ */ $constructor("$ZodBoolean", (inst, def) => {
  $ZodType.init(inst, def), inst._zod.pattern = boolean, inst._zod.parse = (payload, _ctx) => {
    if (def.coerce)
      try {
        payload.value = !!payload.value;
      } catch {
      }
    let input3 = payload.value;
    return typeof input3 == "boolean" || payload.issues.push({
      expected: "boolean",
      code: "invalid_type",
      input: input3,
      inst
    }), payload;
  };
}), $ZodBigInt = /* @__PURE__ */ $constructor("$ZodBigInt", (inst, def) => {
  $ZodType.init(inst, def), inst._zod.pattern = bigint, inst._zod.parse = (payload, _ctx) => {
    if (def.coerce)
      try {
        payload.value = BigInt(payload.value);
      } catch {
      }
    return typeof payload.value == "bigint" || payload.issues.push({
      expected: "bigint",
      code: "invalid_type",
      input: payload.value,
      inst
    }), payload;
  };
}), $ZodBigIntFormat = /* @__PURE__ */ $constructor("$ZodBigIntFormat", (inst, def) => {
  $ZodCheckBigIntFormat.init(inst, def), $ZodBigInt.init(inst, def);
}), $ZodSymbol = /* @__PURE__ */ $constructor("$ZodSymbol", (inst, def) => {
  $ZodType.init(inst, def), inst._zod.parse = (payload, _ctx) => {
    let input3 = payload.value;
    return typeof input3 == "symbol" || payload.issues.push({
      expected: "symbol",
      code: "invalid_type",
      input: input3,
      inst
    }), payload;
  };
}), $ZodUndefined = /* @__PURE__ */ $constructor("$ZodUndefined", (inst, def) => {
  $ZodType.init(inst, def), inst._zod.pattern = _undefined, inst._zod.values = /* @__PURE__ */ new Set([void 0]), inst._zod.parse = (payload, _ctx) => {
    let input3 = payload.value;
    return typeof input3 > "u" || payload.issues.push({
      expected: "undefined",
      code: "invalid_type",
      input: input3,
      inst
    }), payload;
  };
}), $ZodNull = /* @__PURE__ */ $constructor("$ZodNull", (inst, def) => {
  $ZodType.init(inst, def), inst._zod.pattern = _null, inst._zod.values = /* @__PURE__ */ new Set([null]), inst._zod.parse = (payload, _ctx) => {
    let input3 = payload.value;
    return input3 === null || payload.issues.push({
      expected: "null",
      code: "invalid_type",
      input: input3,
      inst
    }), payload;
  };
}), $ZodAny = /* @__PURE__ */ $constructor("$ZodAny", (inst, def) => {
  $ZodType.init(inst, def), inst._zod.parse = (payload) => payload;
}), $ZodUnknown = /* @__PURE__ */ $constructor("$ZodUnknown", (inst, def) => {
  $ZodType.init(inst, def), inst._zod.parse = (payload) => payload;
}), $ZodNever = /* @__PURE__ */ $constructor("$ZodNever", (inst, def) => {
  $ZodType.init(inst, def), inst._zod.parse = (payload, _ctx) => (payload.issues.push({
    expected: "never",
    code: "invalid_type",
    input: payload.value,
    inst
  }), payload);
}), $ZodVoid = /* @__PURE__ */ $constructor("$ZodVoid", (inst, def) => {
  $ZodType.init(inst, def), inst._zod.parse = (payload, _ctx) => {
    let input3 = payload.value;
    return typeof input3 > "u" || payload.issues.push({
      expected: "void",
      code: "invalid_type",
      input: input3,
      inst
    }), payload;
  };
}), $ZodDate = /* @__PURE__ */ $constructor("$ZodDate", (inst, def) => {
  $ZodType.init(inst, def), inst._zod.parse = (payload, _ctx) => {
    if (def.coerce)
      try {
        payload.value = new Date(payload.value);
      } catch {
      }
    let input3 = payload.value, isDate = input3 instanceof Date;
    return isDate && !Number.isNaN(input3.getTime()) || payload.issues.push({
      expected: "date",
      code: "invalid_type",
      input: input3,
      ...isDate ? { received: "Invalid Date" } : {},
      inst
    }), payload;
  };
});
function capSize(inst, size) {
  let caps = sizeCaps(inst._zod.def.checks);
  if (!caps.length)
    return;
  let cap = Math.min(...caps.map((c) => c[0])), parse3 = inst._zod.parse;
  inst._zod.parse = (payload, ctx) => {
    let n = size(payload.value);
    if (n > cap && !ctx?.skipChecks && ctx?.direction !== "backward") {
      for (let [max2, ch] of sizeCaps(inst._zod.def.checks))
        if (n > max2 && ch._zod.def.when(payload)) {
          let start = payload.issues.length;
          return ch._zod.check(payload), payload.issues[start].continue = !1, attachSchema(payload.issues, start, inst), payload;
        }
    }
    return parse3(payload, ctx);
  };
}
var arraySize = (input3) => Array.isArray(input3) ? input3.length : -1, mapSize = (input3) => input3 instanceof Map ? input3.size : -1, setSize = (input3) => input3 instanceof Set ? input3.size : -1;
function handleArrayResult(result, final, index) {
  result.issues.length && final.issues.push(...prefixIssues(index, result.issues)), final.value[index] = result.value;
}
var $ZodArray = /* @__PURE__ */ $constructor("$ZodArray", (inst, def) => {
  $ZodType.init(inst, def);
  let memo2 = globalConfig.memoizer;
  memo2?.attach(inst), inst._zod.parse = (payload, ctx) => {
    let input3 = payload.value;
    if (!Array.isArray(input3))
      return payload.issues.push({
        expected: "array",
        code: "invalid_type",
        input: input3,
        inst
      }), payload;
    payload.value = memo2 ? memo2.alloc(inst, payload, Array(input3.length), ctx) : Array(input3.length);
    let proms = [], abortEarly = ctx?.abortEarly;
    for (let i = 0; i < input3.length; i++) {
      let item3 = input3[i], result = def.element._zod.run({
        value: item3,
        issues: []
      }, ctx);
      if (result instanceof Promise)
        proms.push(result.then((result2) => handleArrayResult(result2, payload, i)));
      else if (handleArrayResult(result, payload, i), abortEarly && result.issues.length !== 0 && aborted(result))
        break;
    }
    return proms.length ? Promise.all(proms).then(() => payload) : payload;
  }, capSize(inst, arraySize);
});
function handlePropertyResult(result, final, key, input3, optin, optout) {
  let isPresent = key in input3, isOptionalOut = optout === "optional";
  if (!(!isPresent && isOptionalOut && optin === "optional")) {
    if (result.issues.length) {
      if (optin !== void 0 && isOptionalOut && !isPresent)
        return;
      final.issues.push(...prefixIssues(key, result.issues));
    }
    if (!isPresent && optin === void 0) {
      result.issues.length || final.issues.push({
        code: "invalid_type",
        expected: "nonoptional",
        input: void 0,
        path: [key]
      });
      return;
    }
    result.value === void 0 ? (isPresent || optin === "defaulted" && !isOptionalOut) && (final.value[key] = void 0) : final.value[key] = result.value;
  }
}
var NO_SYMBOL_KEYS = [];
function normalizeDef(def) {
  let keys = Object.keys(def.shape), ownSymbols = Object.getOwnPropertySymbols(def.shape), symbolKeys = ownSymbols.length ? ownSymbols : NO_SYMBOL_KEYS, allKeys = symbolKeys.length ? [...keys, ...symbolKeys] : keys;
  for (let k of allKeys)
    if (!def.shape?.[k]?._zod?.traits?.has("$ZodType"))
      throw new Error(`Invalid element at key "${String(k)}": expected a Zod schema`);
  let okeys = optionalKeys(def.shape);
  return {
    ...def,
    allKeys,
    symbolKeys,
    // string-only: handleCatchall matches it against `for...in`, which never yields a symbol
    keySet: new Set(keys),
    numKeys: keys.length,
    optionalKeys: new Set(okeys)
  };
}
function handleCatchall(proms, input3, payload, ctx, def, inst, abortEarly) {
  let unrecognized = [], keySet = def.keySet, _catchall = def.catchall._zod, t = _catchall.def.type, optin = _catchall.optin, optout = _catchall.optout, seen = 0;
  for (let key in input3) {
    if (abortEarly && payload.issues.length !== seen) {
      if (aborted(payload, seen))
        break;
      seen = payload.issues.length;
    }
    if (keySet.has(key))
      continue;
    if (key === "__proto__") {
      t === "never" && unrecognized.push(key);
      continue;
    }
    if (t === "never") {
      unrecognized.push(key);
      continue;
    }
    let r = _catchall.run({ value: input3[key], issues: [] }, ctx);
    r instanceof Promise ? proms.push(r.then((r2) => handlePropertyResult(r2, payload, key, input3, optin, optout))) : handlePropertyResult(r, payload, key, input3, optin, optout);
  }
  return unrecognized.length && payload.issues.push({
    code: "unrecognized_keys",
    keys: unrecognized,
    input: input3,
    inst,
    // Describes the shape of the input, not the validity of the parsed value, so it never aborts. The parse still fails; the schema's own checks just get to run first, and an enclosing intersection can reconcile the key against a sibling operand.
    continue: !0
  }), proms.length ? Promise.all(proms).then(() => payload) : payload;
}
var $ZodObject = /* @__PURE__ */ $constructor("$ZodObject", (inst, def) => {
  $ZodType.init(inst, def);
  let desc = Object.getOwnPropertyDescriptor(def, "shape"), sh = desc?.get ? desc.get.raw : def.shape ?? {};
  if (sh) {
    let get = () => {
      let newSh = { ...sh };
      return Object.defineProperty(def, "shape", { value: newSh }), get.raw = newSh, newSh;
    };
    get.raw = sh, Object.defineProperty(def, "shape", { get });
  }
  let _normalized = cached(() => normalizeDef(def));
  defineLazyInternal(inst, "propValues", (zod) => {
    let shape = zod.def.shape, propValues = {};
    for (let key in shape) {
      let field = shape[key]._zod;
      if (field.values) {
        Object.prototype.hasOwnProperty.call(propValues, key) || assignProp(propValues, key, /* @__PURE__ */ new Set());
        for (let v of field.values)
          propValues[key].add(v);
        field.optin !== void 0 && propValues[key].add(void 0);
      }
    }
    return propValues;
  });
  let isObject2 = isObject, catchall = def.catchall, value, memo2 = globalConfig.memoizer;
  memo2?.attach(inst), inst._zod.parse = (payload, ctx) => {
    value ?? (value = _normalized.value);
    let input3 = payload.value;
    if (!isObject2(input3))
      return payload.issues.push({
        expected: "object",
        code: "invalid_type",
        input: input3,
        inst
      }), payload;
    payload.value = memo2 ? memo2.alloc(inst, payload, {}, ctx) : {};
    let proms = [], shape = value.shape, abortEarly = ctx?.abortEarly, seen = payload.issues.length;
    for (let key of value.allKeys) {
      if (abortEarly && payload.issues.length !== seen) {
        if (aborted(payload, seen))
          break;
        seen = payload.issues.length;
      }
      if (key === "__proto__")
        continue;
      let el = shape[key], optin = el._zod.optin, optout = el._zod.optout, r = el._zod.run({ value: input3[key], issues: [] }, ctx);
      r instanceof Promise ? proms.push(r.then((r2) => handlePropertyResult(r2, payload, key, input3, optin, optout))) : handlePropertyResult(r, payload, key, input3, optin, optout);
    }
    return catchall ? handleCatchall(proms, input3, payload, ctx, _normalized.value, inst, abortEarly === !0) : proms.length ? Promise.all(proms).then(() => payload) : payload;
  };
}), $ZodObjectJIT = /* @__PURE__ */ $constructor("$ZodObjectJIT", (inst, def) => {
  $ZodObject.init(inst, def);
  let superParse = inst._zod.parse, _normalized = cached(() => normalizeDef(def)), memo2 = globalConfig.memoizer, generateFastpass = (shape) => {
    let normalized = _normalized.value, syms = normalized.symbolKeys, doc = new Doc(["payload", "ctx"], { shape, inst, memo: memo2, syms }), parseStr = (k) => `shape[${k}]._zod.run({ value: input[${k}], issues: [] }, ctx)`, prefixStr = (id3, k) => `
          let ${id3}_ab = false;
          for (let i = 0; i < ${id3}.issues.length; i++) {
            const iss = ${id3}.issues[i];
            iss.path = iss.path ? [${k}, ...iss.path] : [${k}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${id3}_ab = true;
          }
          if (${id3}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
    doc.write("const input = payload.value;");
    let ids = /* @__PURE__ */ Object.create(null), counter = 0;
    for (let key of normalized.allKeys)
      ids[key] = `key_${counter++}`;
    doc.write(memo2 ? "const newResult = memo.alloc(inst, payload, {}, ctx);" : "const newResult = {};");
    for (let key of normalized.allKeys) {
      if (key === "__proto__")
        continue;
      let id3 = ids[key], k = typeof key == "symbol" ? `syms[${syms.indexOf(key)}]` : esc(key), isPresent = `${k} in input`, schema = shape[key], optin = schema?._zod?.optin, isOptionalIn = optin !== void 0, isOptionalOut = schema?._zod?.optout === "optional";
      if (doc.write(`const ${id3} = ${parseStr(k)};`), isOptionalIn && isOptionalOut) {
        let assign = optin === "optional" ? `${id3}_present` : `${id3}.value !== undefined || ${id3}_present`;
        doc.write(`
        const ${id3}_present = ${isPresent};
        if (!${id3}.issues.length || ${id3}_present) {
          if (${id3}.issues.length) {${prefixStr(id3, k)}
          }

          if (${assign}) {
            newResult[${k}] = ${id3}.value;
          }
        }

      `);
      } else isOptionalIn ? (doc.write(`
        if (${id3}.issues.length) {${prefixStr(id3, k)}
        }
      `), optin === "defaulted" ? doc.write(`newResult[${k}] = ${id3}.value;`) : doc.write(`
        if (${id3}.value !== undefined || ${isPresent}) {
          newResult[${k}] = ${id3}.value;
        }
      `)) : doc.write(`
        const ${id3}_present = ${isPresent};
        if (${id3}.issues.length) {${prefixStr(id3, k)}
        }
        if (!${id3}_present && !${id3}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${k}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${id3}_present) {
          newResult[${k}] = ${id3}.value;
        }

      `);
    }
    return doc.write("payload.value = newResult;"), doc.write("return payload;"), doc.compile();
  }, fastpass, isObject2 = isObject, jit = !globalConfig.jitless, fastEnabled = jit && allowsEval.value, catchall = def.catchall, value;
  inst._zod.parse = (payload, ctx) => {
    value ?? (value = _normalized.value);
    let input3 = payload.value;
    return isObject2(input3) ? jit && fastEnabled && ctx?.async === !1 && ctx.jitless !== !0 ? (fastpass || (fastpass = generateFastpass(def.shape)), payload = fastpass(payload, ctx), catchall ? handleCatchall([], input3, payload, ctx, value, inst, ctx?.abortEarly === !0) : payload) : superParse(payload, ctx) : (payload.issues.push({
      expected: "object",
      code: "invalid_type",
      input: input3,
      inst
    }), payload);
  };
});
function handleUnionResults(results, final, inst, ctx) {
  for (let result of results)
    if (result.issues.length === 0)
      return final.value = result.value, final;
  let nonaborted = results.filter((r) => !aborted(r));
  return nonaborted.length === 1 ? (final.value = nonaborted[0].value, nonaborted[0]) : (final.issues.push({
    code: "invalid_union",
    input: final.value,
    inst,
    errors: results.map((result) => result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
  }), final);
}
var $ZodUnion = /* @__PURE__ */ $constructor("$ZodUnion", (inst, def) => {
  $ZodType.init(inst, def), defineLazyInternal(inst, "optin", (zod) => zod.def.options.some((o) => o._zod.optin === "defaulted") ? "defaulted" : zod.def.options.some((o) => o._zod.optin !== void 0) ? "optional" : void 0), defineLazyInternal(inst, "optout", (zod) => zod.def.options.some((o) => o._zod.optout === "optional") ? "optional" : void 0), defineLazyInternal(inst, "values", (zod) => {
    if (zod.def.options.every((o) => o._zod.values))
      return new Set(zod.def.options.flatMap((option) => Array.from(option._zod.values)));
  }), defineLazyInternal(inst, "pattern", (zod) => {
    if (zod.def.options.every((o) => o._zod.pattern)) {
      let patterns = zod.def.options.map((o) => o._zod.pattern);
      return new RegExp(`^(${patterns.map((p) => cleanRegex(p.source)).join("|")})$`);
    }
  });
  let first = def.options.length === 1 ? def.options[0]._zod.run : null;
  inst._zod.parse = (payload, ctx) => {
    if (first)
      return first(payload, ctx);
    let async = !1, results = [];
    for (let option of def.options) {
      let result = option._zod.run({
        value: payload.value,
        issues: []
      }, ctx);
      if (result instanceof Promise)
        results.push(result), async = !0;
      else {
        if (result.issues.length === 0)
          return result;
        results.push(result);
      }
    }
    return async ? Promise.all(results).then((results2) => handleUnionResults(results2, payload, inst, ctx)) : handleUnionResults(results, payload, inst, ctx);
  };
});
function handleExclusiveUnionResults(results, final, inst, ctx) {
  let matches2 = [];
  for (let i = 0; i < results.length; i++)
    results[i].issues.length === 0 && matches2.push(i);
  return matches2.length === 1 ? (final.value = results[matches2[0]].value, final) : (matches2.length === 0 ? final.issues.push({
    code: "invalid_union",
    input: final.value,
    inst,
    errors: results.map((result) => result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
  }) : final.issues.push({
    code: "invalid_union",
    input: final.value,
    inst,
    errors: [],
    inclusive: !1,
    matches: matches2
  }), final);
}
var $ZodXor = /* @__PURE__ */ $constructor("$ZodXor", (inst, def) => {
  $ZodUnion.init(inst, def), def.inclusive = !1;
  let first = def.options.length === 1 ? def.options[0]._zod.run : null;
  inst._zod.parse = (payload, ctx) => {
    if (first)
      return first(payload, ctx);
    let async = !1, results = [];
    for (let option of def.options) {
      let result = option._zod.run({
        value: payload.value,
        issues: []
      }, ctx);
      result instanceof Promise ? (results.push(result), async = !0) : results.push(result);
    }
    return async ? Promise.all(results).then((results2) => handleExclusiveUnionResults(results2, payload, inst, ctx)) : handleExclusiveUnionResults(results, payload, inst, ctx);
  };
});
function getDiscriminatedOption(union2, value) {
  let internals = union2._zod, map2 = internals.bag.optionsMap;
  map2 || (map2 = discriminatorMap(internals.def), internals.bag.optionsMap = map2);
  let option = map2.get(value);
  if (option === null)
    throw new Error(`Ambiguous discriminator value "${String(value)}"`);
  return option;
}
function discriminatorMap(def) {
  let map2 = /* @__PURE__ */ new Map();
  for (let option of def.options) {
    let values2 = option._zod.propValues?.[def.discriminator];
    if (!values2 || values2.size === 0)
      throw new Error(`Invalid discriminated union option at index "${def.options.indexOf(option)}"`);
    for (let value of values2)
      if (map2.has(value)) {
        if (value !== void 0)
          throw new Error(`Duplicate discriminator value "${String(value)}"`);
        map2.set(value, null);
      } else
        map2.set(value, option);
  }
  return map2;
}
var $ZodDiscriminatedUnion = /* @__PURE__ */ $constructor("$ZodDiscriminatedUnion", (inst, def) => {
  def.inclusive = !1, $ZodUnion.init(inst, def);
  let _super = inst._zod.parse;
  defineLazyInternal(inst, "propValues", (zod) => {
    let propValues = {}, undefinedCount = 0;
    for (let option of zod.def.options) {
      let pv = option._zod.propValues;
      if (!pv || Object.keys(pv).length === 0)
        throw new Error(`Invalid discriminated union option at index "${zod.def.options.indexOf(option)}"`);
      pv[zod.def.discriminator]?.has(void 0) && undefinedCount++;
      for (let [k, v] of Object.entries(pv)) {
        Object.prototype.hasOwnProperty.call(propValues, k) || assignProp(propValues, k, /* @__PURE__ */ new Set());
        for (let val of v)
          propValues[k].add(val);
      }
    }
    return !zod.def.unionFallback && undefinedCount > 1 && propValues[zod.def.discriminator]?.delete(void 0), propValues;
  }), def.options.forEach((option, i) => {
    let propShape = rawShape(option._zod.def);
    if (propShape && !Object.prototype.hasOwnProperty.call(propShape, def.discriminator))
      throw new Error(`Invalid discriminated union option at index "${i}"`);
  });
  let disc = cached(() => discriminatorMap(def));
  inst._zod.parse = (payload, ctx) => {
    let input3 = payload.value;
    if (!isObject(input3))
      return payload.issues.push({
        code: "invalid_type",
        expected: "object",
        input: input3,
        inst
      }), payload;
    let value = input3?.[def.discriminator], opt = disc.value.get(value);
    return opt && (value !== void 0 || ctx.direction !== "backward") ? opt._zod.run(payload, ctx) : def.unionFallback || ctx.direction === "backward" ? _super(payload, ctx) : (payload.issues.push({
      code: "invalid_union",
      errors: [],
      note: "No matching discriminator",
      discriminator: def.discriminator,
      options: Array.from(disc.value.keys()).filter((value2) => disc.value.get(value2) !== null),
      input: input3,
      path: [def.discriminator],
      inst
    }), payload);
  };
}), $ZodIntersection = /* @__PURE__ */ $constructor("$ZodIntersection", (inst, def) => {
  $ZodType.init(inst, def), inst._zod.parse = (payload, ctx) => {
    let input3 = payload.value, left = def.left._zod.run({ value: input3, issues: [] }, ctx), right = def.right._zod.run({ value: input3, issues: [] }, ctx);
    return left instanceof Promise || right instanceof Promise ? Promise.all([left, right]).then(([left2, right2]) => handleIntersectionResults(payload, left2, right2)) : handleIntersectionResults(payload, left, right);
  };
});
function mergeValues(a, b) {
  if (a === b)
    return { valid: !0, data: a };
  if (a instanceof Date && b instanceof Date && +a == +b)
    return { valid: !0, data: a };
  if (isPlainObject(a) && isPlainObject(b)) {
    let bKeys = Object.keys(b), sharedKeys = Object.keys(a).filter((key) => bKeys.indexOf(key) !== -1), newObj = { ...a, ...b };
    Object.prototype.hasOwnProperty.call(newObj, "__proto__") && delete newObj.__proto__;
    for (let key of sharedKeys) {
      if (key === "__proto__")
        continue;
      let sharedValue = mergeValues(a[key], b[key]);
      if (!sharedValue.valid)
        return {
          valid: !1,
          mergeErrorPath: [key, ...sharedValue.mergeErrorPath]
        };
      newObj[key] = sharedValue.data;
    }
    return { valid: !0, data: newObj };
  }
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length)
      return { valid: !1, mergeErrorPath: [] };
    let newArray = [];
    for (let index = 0; index < a.length; index++) {
      let itemA = a[index], itemB = b[index], sharedValue = mergeValues(itemA, itemB);
      if (!sharedValue.valid)
        return {
          valid: !1,
          mergeErrorPath: [index, ...sharedValue.mergeErrorPath]
        };
      newArray.push(sharedValue.data);
    }
    return { valid: !0, data: newArray };
  }
  return { valid: !1, mergeErrorPath: [] };
}
function handleIntersectionResults(result, left, right) {
  let unrecKeys = /* @__PURE__ */ new Map(), unrecIssue, keyIssues = /* @__PURE__ */ new Map(), collect = (iss, side) => {
    let keys;
    if (iss.code === "unrecognized_keys" && !iss.path?.length)
      unrecIssue ?? (unrecIssue = iss), keys = iss.keys;
    else if (iss.code === "invalid_key" && iss.origin === "record" && iss.path?.length === 1) {
      let k = String(iss.path[0]);
      keyIssues.has(k) || keyIssues.set(k, iss), keys = [k];
    } else
      return !1;
    for (let k of keys)
      unrecKeys.has(k) || unrecKeys.set(k, {}), unrecKeys.get(k)[side] = !0;
    return !0;
  };
  for (let iss of left.issues)
    collect(iss, "l") || result.issues.push(iss);
  for (let iss of right.issues)
    collect(iss, "r") || result.issues.push(iss);
  let bothKeys = [...unrecKeys].filter(([, f]) => f.l && f.r).map(([k]) => k);
  if (bothKeys.length) {
    let aggregated = unrecIssue ? bothKeys.filter((k) => unrecIssue.keys.includes(k)) : [];
    aggregated.length && result.issues.push({ ...unrecIssue, keys: aggregated });
    for (let k of bothKeys)
      !aggregated.includes(k) && keyIssues.has(k) && result.issues.push(keyIssues.get(k));
  }
  let merged = mergeValues(left.value, right.value);
  if (!merged.valid) {
    if (aborted(result))
      return result;
    throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(merged.mergeErrorPath)}`);
  }
  return result.value = merged.data, result;
}
var $ZodTuple = /* @__PURE__ */ $constructor("$ZodTuple", (inst, def) => {
  $ZodType.init(inst, def);
  let items = def.items, memo2 = globalConfig.memoizer;
  memo2?.attach(inst), inst._zod.parse = (payload, ctx) => {
    let input3 = payload.value;
    if (!Array.isArray(input3))
      return payload.issues.push({
        input: input3,
        inst,
        expected: "tuple",
        code: "invalid_type"
      }), payload;
    payload.value = memo2 ? memo2.alloc(inst, payload, [], ctx) : [];
    let proms = [], optinStart = getTupleOptStart(items, "optin"), optoutStart = getTupleOptStart(items, "optout");
    if (!def.rest) {
      if (input3.length < optinStart)
        return payload.issues.push({
          code: "too_small",
          minimum: optinStart,
          inclusive: !0,
          input: input3,
          inst,
          origin: "array"
        }), payload;
      input3.length > items.length && payload.issues.push({
        code: "too_big",
        maximum: items.length,
        inclusive: !0,
        input: input3,
        inst,
        origin: "array"
      });
    }
    let itemResults = new Array(items.length), abortEarly = def.rest ? ctx?.abortEarly : void 0, itemAborted = !1;
    for (let i = 0; i < items.length; i++) {
      let r = items[i]._zod.run({ value: input3[i], issues: [] }, ctx);
      r instanceof Promise ? proms.push(r.then((rr) => {
        itemResults[i] = rr;
      })) : (itemResults[i] = r, abortEarly && !itemAborted && r.issues.length && (itemAborted = aborted(r)));
    }
    if (def.rest && !itemAborted) {
      let i = items.length - 1, rest = input3.slice(items.length), seen = payload.issues.length;
      for (let el of rest) {
        if (abortEarly && payload.issues.length !== seen) {
          if (aborted(payload, seen))
            break;
          seen = payload.issues.length;
        }
        i++;
        let result = def.rest._zod.run({ value: el, issues: [] }, ctx);
        result instanceof Promise ? proms.push(result.then((r) => handleTupleResult(r, payload, i))) : handleTupleResult(result, payload, i);
      }
    }
    return proms.length ? Promise.all(proms).then(() => handleTupleResults(itemResults, payload, items, input3, optoutStart)) : handleTupleResults(itemResults, payload, items, input3, optoutStart);
  };
});
function getTupleOptStart(items, key) {
  for (let i = items.length - 1; i >= 0; i--)
    if (!(key === "optin" ? items[i]._zod.optin !== void 0 : items[i]._zod.optout === "optional"))
      return i + 1;
  return 0;
}
function handleTupleResult(result, final, index) {
  result.issues.length && final.issues.push(...prefixIssues(index, result.issues)), final.value[index] = result.value;
}
function handleTupleResults(itemResults, final, items, input3, optoutStart) {
  for (let i = 0; i < items.length; i++) {
    let r = itemResults[i], isPresent = i < input3.length;
    if (!isPresent && i >= optoutStart && items[i]._zod.optin === "optional") {
      final.value.length = i;
      break;
    }
    if (r.issues.length) {
      if (!isPresent && i >= optoutStart) {
        final.value.length = i;
        break;
      }
      final.issues.push(...prefixIssues(i, r.issues));
    }
    final.value[i] = r.value;
  }
  for (let i = final.value.length - 1; i >= input3.length && (items[i]._zod.optout === "optional" && final.value[i] === void 0); i--)
    final.value.length = i;
  return final;
}
var $ZodRecord = /* @__PURE__ */ $constructor("$ZodRecord", (inst, def) => {
  $ZodType.init(inst, def);
  let memo2 = globalConfig.memoizer;
  memo2?.attach(inst), inst._zod.parse = (payload, ctx) => {
    let input3 = payload.value;
    if (!isPlainObject(input3))
      return payload.issues.push({
        expected: "record",
        code: "invalid_type",
        input: input3,
        inst
      }), payload;
    let proms = [], values2 = def.keyType._zod.values;
    if (values2 && !def.partial) {
      payload.value = memo2 ? memo2.alloc(inst, payload, {}, ctx) : {};
      let recordKeys = /* @__PURE__ */ new Set();
      for (let key of values2)
        if (typeof key == "string" || typeof key == "number" || typeof key == "symbol") {
          if (recordKeys.add(typeof key == "number" ? key.toString() : key), key === "__proto__")
            continue;
          let keyResult = def.keyType._zod.run({ value: key, issues: [] }, ctx);
          if (keyResult instanceof Promise)
            throw new Error("Async schemas not supported in object keys currently");
          if (keyResult.issues.length) {
            payload.issues.push({
              code: "invalid_key",
              origin: "record",
              issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config())),
              input: key,
              path: [key],
              inst
            });
            continue;
          }
          let outKey = keyResult.value;
          if (outKey === "__proto__")
            continue;
          let result = def.valueType._zod.run({ value: input3[key], issues: [] }, ctx);
          result instanceof Promise ? proms.push(result.then((result2) => {
            result2.issues.length && payload.issues.push(...prefixIssues(key, result2.issues)), payload.value[outKey] = result2.value;
          })) : (result.issues.length && payload.issues.push(...prefixIssues(key, result.issues)), payload.value[outKey] = result.value);
        }
      let unrecognized;
      for (let key in input3)
        if (!recordKeys.has(key))
          if (def.mode === "loose") {
            if (key === "__proto__")
              continue;
            payload.value[key] = input3[key];
          } else
            unrecognized = unrecognized ?? [], unrecognized.push(key);
      unrecognized && unrecognized.length > 0 && payload.issues.push({
        code: "unrecognized_keys",
        input: input3,
        inst,
        keys: unrecognized,
        continue: !0
      });
    } else {
      payload.value = memo2 ? memo2.alloc(inst, payload, {}, ctx) : {};
      let unrecognized;
      for (let key of Reflect.ownKeys(input3)) {
        if (key === "__proto__" || !Object.prototype.propertyIsEnumerable.call(input3, key))
          continue;
        let keyResult = def.keyType._zod.run({ value: key, issues: [] }, ctx);
        if (keyResult instanceof Promise)
          throw new Error("Async schemas not supported in object keys currently");
        if (typeof key == "string" && number.test(key) && keyResult.issues.length) {
          let retryResult = def.keyType._zod.run({ value: Number(key), issues: [] }, ctx);
          if (retryResult instanceof Promise)
            throw new Error("Async schemas not supported in object keys currently");
          retryResult.issues.length === 0 && (keyResult = retryResult);
        }
        if (keyResult.issues.length) {
          def.mode === "loose" ? payload.value[key] = input3[key] : values2 ? (unrecognized = unrecognized ?? [], unrecognized.push(key)) : payload.issues.push({
            code: "invalid_key",
            origin: "record",
            issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config())),
            input: key,
            path: [key],
            inst
          });
          continue;
        }
        let outKey = keyResult.value;
        if (outKey === "__proto__")
          continue;
        let result = def.valueType._zod.run({ value: input3[key], issues: [] }, ctx);
        result instanceof Promise ? proms.push(result.then((result2) => {
          result2.issues.length && payload.issues.push(...prefixIssues(key, result2.issues)), payload.value[outKey] = result2.value;
        })) : (result.issues.length && payload.issues.push(...prefixIssues(key, result.issues)), payload.value[outKey] = result.value);
      }
      unrecognized && unrecognized.length > 0 && payload.issues.push({
        code: "unrecognized_keys",
        input: input3,
        inst,
        keys: unrecognized,
        continue: !0
      });
    }
    return proms.length ? Promise.all(proms).then(() => payload) : payload;
  };
}), $ZodMap = /* @__PURE__ */ $constructor("$ZodMap", (inst, def) => {
  $ZodType.init(inst, def);
  let memo2 = globalConfig.memoizer;
  memo2?.attach(inst), inst._zod.parse = (payload, ctx) => {
    let input3 = payload.value;
    if (!(input3 instanceof Map))
      return payload.issues.push({
        expected: "map",
        code: "invalid_type",
        input: input3,
        inst
      }), payload;
    let proms = [];
    payload.value = memo2 ? memo2.alloc(inst, payload, /* @__PURE__ */ new Map(), ctx) : /* @__PURE__ */ new Map();
    let abortEarly = ctx?.abortEarly, seen = payload.issues.length;
    for (let [key, value] of input3) {
      if (abortEarly && payload.issues.length !== seen) {
        if (aborted(payload, seen))
          break;
        seen = payload.issues.length;
      }
      let keyResult = def.keyType._zod.run({ value: key, issues: [] }, ctx), valueResult = def.valueType._zod.run({ value, issues: [] }, ctx);
      keyResult instanceof Promise || valueResult instanceof Promise ? proms.push(Promise.all([keyResult, valueResult]).then(([keyResult2, valueResult2]) => {
        handleMapResult(keyResult2, valueResult2, payload, key, input3, inst, ctx);
      })) : handleMapResult(keyResult, valueResult, payload, key, input3, inst, ctx);
    }
    return proms.length ? Promise.all(proms).then(() => payload) : payload;
  }, capSize(inst, mapSize);
});
function handleMapResult(keyResult, valueResult, final, key, input3, inst, ctx) {
  keyResult.issues.length && (propertyKeyTypes.has(typeof key) ? final.issues.push(...prefixIssues(key, keyResult.issues)) : final.issues.push({
    code: "invalid_key",
    origin: "map",
    input: input3,
    inst,
    issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config()))
  })), valueResult.issues.length && (propertyKeyTypes.has(typeof key) ? final.issues.push(...prefixIssues(key, valueResult.issues)) : final.issues.push({
    origin: "map",
    code: "invalid_element",
    input: input3,
    inst,
    key,
    issues: valueResult.issues.map((iss) => finalizeIssue(iss, ctx, config()))
  })), final.value.set(keyResult.value, valueResult.value);
}
var $ZodSet = /* @__PURE__ */ $constructor("$ZodSet", (inst, def) => {
  $ZodType.init(inst, def);
  let memo2 = globalConfig.memoizer;
  memo2?.attach(inst), inst._zod.parse = (payload, ctx) => {
    let input3 = payload.value;
    if (!(input3 instanceof Set))
      return payload.issues.push({
        input: input3,
        inst,
        expected: "set",
        code: "invalid_type"
      }), payload;
    let proms = [];
    payload.value = memo2 ? memo2.alloc(inst, payload, /* @__PURE__ */ new Set(), ctx) : /* @__PURE__ */ new Set();
    let abortEarly = ctx?.abortEarly, seen = payload.issues.length;
    for (let item3 of input3) {
      if (abortEarly && payload.issues.length !== seen) {
        if (aborted(payload, seen))
          break;
        seen = payload.issues.length;
      }
      let result = def.valueType._zod.run({ value: item3, issues: [] }, ctx);
      result instanceof Promise ? proms.push(result.then((result2) => handleSetResult(result2, payload))) : handleSetResult(result, payload);
    }
    return proms.length ? Promise.all(proms).then(() => payload) : payload;
  }, capSize(inst, setSize);
});
function handleSetResult(result, final) {
  result.issues.length && final.issues.push(...result.issues), final.value.add(result.value);
}
var $ZodEnum = /* @__PURE__ */ $constructor("$ZodEnum", (inst, def) => {
  $ZodType.init(inst, def);
  let values2 = getEnumValues(def.entries), valuesSet = new Set(values2);
  inst._zod.values = valuesSet, defineLazyInternal(inst, "pattern", (zod) => {
    let patternValues = getEnumValues(zod.def.entries).filter((k) => propertyKeyTypes.has(typeof k));
    return new RegExp(patternValues.length ? `^(${patternValues.map((o) => escapeRegex(o.toString())).join("|")})$` : "^[^\\s\\S]$");
  }), inst._zod.parse = (payload, _ctx) => {
    let input3 = payload.value;
    return valuesSet.has(input3) || payload.issues.push({
      code: "invalid_value",
      values: values2,
      input: input3,
      inst
    }), payload;
  };
}), $ZodLiteral = /* @__PURE__ */ $constructor("$ZodLiteral", (inst, def) => {
  $ZodType.init(inst, def);
  let values2 = new Set(def.values);
  inst._zod.values = values2, defineLazyInternal(inst, "pattern", (zod) => {
    let vals = zod.def.values;
    return new RegExp(vals.length ? `^(${vals.map((o) => typeof o == "string" ? escapeRegex(o) : o ? escapeRegex(o.toString()) : String(o)).join("|")})$` : "^[^\\s\\S]$");
  }), inst._zod.parse = (payload, _ctx) => {
    let input3 = payload.value;
    return values2.has(input3) || payload.issues.push({
      code: "invalid_value",
      values: def.values,
      input: input3,
      inst
    }), payload;
  };
}), $ZodFile = /* @__PURE__ */ $constructor("$ZodFile", (inst, def) => {
  $ZodType.init(inst, def), inst._zod.parse = (payload, _ctx) => {
    let input3 = payload.value;
    return input3 instanceof File || payload.issues.push({
      expected: "file",
      code: "invalid_type",
      input: input3,
      inst
    }), payload;
  };
}), $ZodTransform = /* @__PURE__ */ $constructor("$ZodTransform", (inst, def) => {
  $ZodType.init(inst, def), inst._zod.optin = "optional", globalConfig.memoizer?.guard(inst), inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward")
      throw new $ZodEncodeError(inst.constructor.name);
    let _out = def.transform(payload.value, payload);
    if (ctx.async)
      return (_out instanceof Promise ? _out : Promise.resolve(_out)).then((output4) => (payload.value = output4, payload));
    if (_out instanceof Promise)
      throw new $ZodAsyncError();
    return payload.value = _out, payload;
  };
});
function handleOptionalResult(payload, result) {
  return payload.value = result.issues.length ? void 0 : result.value, payload;
}
var $ZodOptional = /* @__PURE__ */ $constructor("$ZodOptional", (inst, def) => {
  $ZodType.init(inst, def), defineLazyInternal(inst, "optin", (zod) => zod.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), inst._zod.optout = "optional", defineLazyInternal(inst, "values", (zod) => {
    let values2 = zod.def.innerType._zod.values;
    return values2 ? /* @__PURE__ */ new Set([...values2, void 0]) : void 0;
  }), defineLazyInternal(inst, "pattern", (zod) => {
    let pattern = zod.def.innerType._zod.pattern;
    return pattern ? new RegExp(`^(${cleanRegex(pattern.source)})?$`) : void 0;
  }), inst._zod.parse = (payload, ctx) => {
    if (payload.value === void 0) {
      if (def.innerType._zod.optin !== "defaulted")
        return payload;
      let result = def.innerType._zod.run({ value: payload.value, issues: [] }, ctx);
      return result instanceof Promise ? result.then((result2) => handleOptionalResult(payload, result2)) : handleOptionalResult(payload, result);
    }
    return def.innerType._zod.run(payload, ctx);
  };
}), $ZodExactOptional = /* @__PURE__ */ $constructor("$ZodExactOptional", (inst, def) => {
  $ZodOptional.init(inst, def), defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values), defineLazyInternal(inst, "pattern", (zod) => zod.def.innerType._zod.pattern), inst._zod.parse = (payload, ctx) => def.innerType._zod.run(payload, ctx);
}), $ZodNullable = /* @__PURE__ */ $constructor("$ZodNullable", (inst, def) => {
  $ZodType.init(inst, def), defineLazyInternal(inst, "optin", (zod) => zod.def.innerType._zod.optin), defineLazyInternal(inst, "optout", (zod) => zod.def.innerType._zod.optout), defineLazyInternal(inst, "pattern", (zod) => {
    let pattern = zod.def.innerType._zod.pattern;
    return pattern ? new RegExp(`^(${cleanRegex(pattern.source)}|null)$`) : void 0;
  }), defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values ? /* @__PURE__ */ new Set([...zod.def.innerType._zod.values, null]) : void 0), inst._zod.parse = (payload, ctx) => payload.value === null ? payload : def.innerType._zod.run(payload, ctx);
}), $ZodDefault = /* @__PURE__ */ $constructor("$ZodDefault", (inst, def) => {
  $ZodType.init(inst, def), inst._zod.optin = "defaulted", defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values), inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward")
      return def.innerType._zod.run(payload, ctx);
    if (payload.value === void 0)
      return payload.value = def.defaultValue, payload;
    let result = def.innerType._zod.run(payload, ctx);
    return result instanceof Promise ? result.then((result2) => handleDefaultResult(result2, def)) : handleDefaultResult(result, def);
  };
});
function handleDefaultResult(payload, def) {
  return payload.value === void 0 && (payload.value = def.defaultValue), payload;
}
var $ZodPrefault = /* @__PURE__ */ $constructor("$ZodPrefault", (inst, def) => {
  $ZodType.init(inst, def), inst._zod.optin = "defaulted", defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values), inst._zod.parse = (payload, ctx) => (ctx.direction === "backward" || payload.value === void 0 && (payload.value = def.defaultValue), def.innerType._zod.run(payload, ctx));
}), $ZodNonOptional = /* @__PURE__ */ $constructor("$ZodNonOptional", (inst, def) => {
  $ZodType.init(inst, def), defineLazyInternal(inst, "values", (zod) => {
    let v = zod.def.innerType._zod.values;
    return v ? new Set([...v].filter((x) => x !== void 0)) : void 0;
  }), inst._zod.parse = (payload, ctx) => {
    let result = def.innerType._zod.run(payload, ctx);
    return result instanceof Promise ? result.then((result2) => handleNonOptionalResult(result2, inst)) : handleNonOptionalResult(result, inst);
  };
});
function handleNonOptionalResult(payload, inst) {
  return !payload.issues.length && payload.value === void 0 && payload.issues.push({
    code: "invalid_type",
    expected: "nonoptional",
    input: payload.value,
    inst
  }), payload;
}
var $ZodSuccess = /* @__PURE__ */ $constructor("$ZodSuccess", (inst, def) => {
  $ZodType.init(inst, def), inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward")
      throw new $ZodEncodeError("ZodSuccess");
    let result = def.innerType._zod.run(payload, ctx);
    return result instanceof Promise ? result.then((result2) => (payload.value = result2.issues.length === 0, payload)) : (payload.value = result.issues.length === 0, payload);
  };
});
function handleCatchResult(payload, result, def, ctx) {
  return result.issues.length ? (payload.value = def.catchValue({
    ...result,
    value: payload.value,
    error: {
      issues: result.issues.map((iss) => finalizeIssue(iss, ctx, config()))
    },
    input: payload.value
  }), payload) : (payload.value = result.value, result.memo && (payload.memo = !0), payload);
}
var $ZodCatch = /* @__PURE__ */ $constructor("$ZodCatch", (inst, def) => {
  $ZodType.init(inst, def), defineLazyInternal(inst, "optin", (zod) => zod.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), defineLazyInternal(inst, "optout", (zod) => zod.def.innerType._zod.optout), defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values), inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward")
      return def.innerType._zod.run(payload, ctx);
    let result = def.innerType._zod.run({ value: payload.value, issues: [] }, ctx);
    return result instanceof Promise ? result.then((result2) => handleCatchResult(payload, result2, def, ctx)) : handleCatchResult(payload, result, def, ctx);
  };
}), $ZodNaN = /* @__PURE__ */ $constructor("$ZodNaN", (inst, def) => {
  $ZodType.init(inst, def), inst._zod.parse = (payload, _ctx) => ((typeof payload.value != "number" || !Number.isNaN(payload.value)) && payload.issues.push({
    input: payload.value,
    inst,
    expected: "nan",
    code: "invalid_type"
  }), payload);
}), $ZodPipe = /* @__PURE__ */ $constructor("$ZodPipe", (inst, def) => {
  $ZodType.init(inst, def), defineLazyInternal(inst, "values", (zod) => zod.def.in._zod.values), defineLazyInternal(inst, "optin", (zod) => zod.def.in._zod.optin), defineLazyInternal(inst, "optout", (zod) => zod.def.out._zod.optout), defineLazyInternal(inst, "propValues", (zod) => zod.def.in._zod.propValues), inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      let right = def.out._zod.run(payload, ctx);
      return right instanceof Promise ? right.then((right2) => handlePipeResult(right2, def.in, ctx)) : handlePipeResult(right, def.in, ctx);
    }
    let left = def.in._zod.run(payload, ctx);
    return left instanceof Promise ? left.then((left2) => handlePipeResult(left2, def.out, ctx)) : handlePipeResult(left, def.out, ctx);
  };
});
function handlePipeResult(left, next, ctx) {
  return left.issues.some((iss) => iss.code !== "unrecognized_keys") ? (left.aborted = !0, left) : next._zod.run({ value: left.value, issues: left.issues }, ctx);
}
var $ZodCodec = /* @__PURE__ */ $constructor("$ZodCodec", (inst, def) => {
  $ZodType.init(inst, def), defineLazyInternal(inst, "values", (zod) => zod.def.in._zod.values), defineLazyInternal(inst, "optin", (zod) => zod.def.in._zod.optin), defineLazyInternal(inst, "optout", (zod) => zod.def.out._zod.optout), defineLazyInternal(inst, "propValues", (zod) => zod.def.in._zod.propValues), inst._zod.parse = (payload, ctx) => {
    if ((ctx.direction || "forward") === "forward") {
      let left = def.in._zod.run(payload, ctx);
      return left instanceof Promise ? left.then((left2) => handleCodecAResult(left2, def, ctx)) : handleCodecAResult(left, def, ctx);
    } else {
      let right = def.out._zod.run(payload, ctx);
      return right instanceof Promise ? right.then((right2) => handleCodecAResult(right2, def, ctx)) : handleCodecAResult(right, def, ctx);
    }
  };
});
function handleCodecAResult(result, def, ctx) {
  if (result.issues.length)
    return result.aborted = !0, result;
  if ((ctx.direction || "forward") === "forward") {
    let transformed = def.transform(result.value, result);
    return transformed instanceof Promise ? transformed.then((value) => handleCodecTxResult(result, value, def.out, ctx)) : handleCodecTxResult(result, transformed, def.out, ctx);
  } else {
    let transformed = def.reverseTransform(result.value, result);
    return transformed instanceof Promise ? transformed.then((value) => handleCodecTxResult(result, value, def.in, ctx)) : handleCodecTxResult(result, transformed, def.in, ctx);
  }
}
function handleCodecTxResult(left, value, nextSchema, ctx) {
  return left.issues.length ? (left.aborted = !0, left) : nextSchema._zod.run({ value, issues: left.issues }, ctx);
}
var $ZodPreprocess = /* @__PURE__ */ $constructor("$ZodPreprocess", (inst, def) => {
  $ZodPipe.init(inst, def);
}), $ZodReadonly = /* @__PURE__ */ $constructor("$ZodReadonly", (inst, def) => {
  $ZodType.init(inst, def), defineLazyInternal(inst, "propValues", (zod) => zod.def.innerType._zod.propValues), defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values), defineLazyInternal(inst, "optin", (zod) => zod.def.innerType?._zod?.optin), defineLazyInternal(inst, "optout", (zod) => zod.def.innerType?._zod?.optout), inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward")
      return def.innerType._zod.run(payload, ctx);
    let result = def.innerType._zod.run(payload, ctx);
    return result instanceof Promise ? result.then(handleReadonlyResult) : handleReadonlyResult(result);
  };
});
function handleReadonlyResult(payload) {
  return payload.memo || (payload.value = Object.freeze(payload.value)), payload;
}
function leafPattern(schema) {
  let def = schema._zod.def, pattern = def.pattern, isInt = !!def.format?.includes("int"), minimum, maximum;
  for (let ch of def.checks ?? []) {
    let d = ch._zod.def;
    d.pattern && (pattern = d.pattern), isInt || (isInt = !!d.format?.includes("int"));
    let lo = d.minimum ?? d.length, hi = d.maximum ?? d.length;
    lo !== void 0 && (minimum === void 0 || lo > minimum) && (minimum = lo), hi !== void 0 && (maximum === void 0 || hi < maximum) && (maximum = hi);
  }
  if (pattern)
    return pattern.source;
  if (minimum !== void 0 && maximum !== void 0 && minimum > maximum)
    return "(?!)";
  if (minimum !== void 0 || maximum !== void 0)
    return string({ minimum, maximum }).source;
  let own2 = schema._zod.pattern;
  return (isInt && own2 === number ? integer : own2)?.source;
}
function partPattern(schema) {
  let def = schema._zod.def, own2 = schema._zod.pattern?.source, inner = def.innerType ?? schema._zod.innerType;
  if (inner) {
    let before = inner._zod.pattern?.source, after = partPattern(inner);
    return own2 && before && after && after !== before ? own2.replace(cleanRegex(before), () => cleanRegex(after)) : own2;
  }
  if (def.options) {
    let sources = def.options.map(partPattern);
    if (sources.every(Boolean))
      return `^(${sources.map((s) => cleanRegex(s)).join("|")})$`;
  }
  return leafPattern(schema);
}
var $ZodTemplateLiteral = /* @__PURE__ */ $constructor("$ZodTemplateLiteral", (inst, def) => {
  $ZodType.init(inst, def);
  let regexParts = [];
  for (let part2 of def.parts)
    if (typeof part2 == "object" && part2 !== null) {
      let source = partPattern(part2);
      if (!source)
        throw new Error(`Invalid template literal part, no pattern found: ${[...part2._zod.traits].shift()}`);
      regexParts.push(cleanRegex(source));
    } else if (part2 === null || primitiveTypes.has(typeof part2))
      regexParts.push(escapeRegex(`${part2}`));
    else
      throw new Error(`Invalid template literal part: ${part2}`);
  inst._zod.pattern = new RegExp(`^${regexParts.join("")}$`), inst._zod.parse = (payload, _ctx) => typeof payload.value != "string" ? (payload.issues.push({
    input: payload.value,
    inst,
    expected: "string",
    code: "invalid_type"
  }), payload) : (inst._zod.pattern.lastIndex = 0, inst._zod.pattern.test(payload.value) || payload.issues.push({
    input: payload.value,
    inst,
    code: "invalid_format",
    format: def.format ?? "template_literal",
    pattern: inst._zod.pattern.source
  }), payload);
}), $ZodFunction = /* @__PURE__ */ $constructor("$ZodFunction", (inst, def) => ($ZodType.init(inst, def), Object.defineProperty(inst, "_def", { value: def }), inst._zod.def = def, inst.implement = (func) => {
  if (typeof func != "function")
    throw new Error("implement() must be called with a function");
  return Object.defineProperty(function(...args) {
    let parsedArgs = inst._def.input ? parse(inst._def.input, args) : args, result = Reflect.apply(func, this, parsedArgs);
    return inst._def.output ? parse(inst._def.output, result) : result;
  }, "_zod", { value: inst._zod, enumerable: !1 });
}, inst.implementAsync = (func) => {
  if (typeof func != "function")
    throw new Error("implementAsync() must be called with a function");
  return Object.defineProperty(async function(...args) {
    let parsedArgs = inst._def.input ? await parseAsync(inst._def.input, args) : args, result = await Reflect.apply(func, this, parsedArgs);
    return inst._def.output ? await parseAsync(inst._def.output, result) : result;
  }, "_zod", { value: inst._zod, enumerable: !1 });
}, inst._zod.parse = (payload, _ctx) => typeof payload.value != "function" ? (payload.issues.push({
  code: "invalid_type",
  expected: "function",
  input: payload.value,
  inst
}), payload) : (inst._def.output && inst._def.output._zod.def.type === "promise" ? payload.value = inst.implementAsync(payload.value) : payload.value = inst.implement(payload.value), payload), inst.input = (...args) => {
  let F = inst.constructor;
  return Array.isArray(args[0]) ? new F({
    type: "function",
    input: new $ZodTuple({
      type: "tuple",
      items: args[0],
      rest: args[1]
    }),
    output: inst._def.output
  }) : new F({
    type: "function",
    input: args[0],
    output: inst._def.output
  });
}, inst.output = (output3) => {
  let F = inst.constructor;
  return new F({
    type: "function",
    input: inst._def.input,
    output: output3
  });
}, inst)), $ZodPromise = /* @__PURE__ */ $constructor("$ZodPromise", (inst, def) => {
  $ZodType.init(inst, def), inst._zod.parse = (payload, ctx) => Promise.resolve(payload.value).then((inner) => def.innerType._zod.run({ value: inner, issues: [] }, ctx));
}), $ZodLazy = /* @__PURE__ */ $constructor("$ZodLazy", (inst, def) => {
  $ZodType.init(inst, def), defineLazy(inst._zod, "innerType", () => {
    let d = def;
    return d._cachedInner || (d._cachedInner = def.getter()), d._cachedInner;
  }), defineLazyInternal(inst, "pattern", (zod) => zod.innerType?._zod?.pattern), defineLazyInternal(inst, "propValues", (zod) => zod.innerType?._zod?.propValues), defineLazyInternal(inst, "optin", (zod) => zod.innerType?._zod?.optin ?? void 0), defineLazyInternal(inst, "optout", (zod) => zod.innerType?._zod?.optout ?? void 0), inst._zod.parse = (payload, ctx) => inst._zod.innerType._zod.run(payload, ctx);
}), $ZodCustom = /* @__PURE__ */ $constructor("$ZodCustom", (inst, def) => {
  $ZodCheck.init(inst, def), $ZodType.init(inst, def), inst._zod.parse = (payload, _) => payload, inst._zod.check = (payload) => {
    let input3 = payload.value, r = def.fn(input3);
    if (r instanceof Promise)
      return r.then((r2) => handleRefineResult(r2, payload, input3, inst));
    handleRefineResult(r, payload, input3, inst);
  };
});
function handleRefineResult(result, payload, input3, inst) {
  if (!result) {
    let _iss = {
      code: "custom",
      input: input3,
      inst,
      // incorporates params.error into issue reporting
      path: [...inst._zod.def.path ?? []],
      // incorporates params.error into issue reporting
      continue: !inst._zod.def.abort
      // params: inst._zod.def.params,
    };
    inst._zod.def.params && (_iss.params = inst._zod.def.params), payload.issues.push(issue(_iss));
  }
}

// node_modules/zod/v4/core/memoizer.js
var $ZodCyclicError = class extends Error {
  constructor() {
    super("Cannot parse a reference cycle that closes through a transform"), this.name = "ZodCyclicError";
  }
}, STATE = "~memo", NO_ISSUES = [];
function isRef(value) {
  return value !== null && typeof value == "object";
}
function cloneIssues(issues) {
  return issues.map((iss) => iss.path ? { ...iss, path: iss.path.slice() } : { ...iss });
}
var recursive = /* @__PURE__ */ new WeakMap(), NONE = 0, ASSUMED = 1, PROVEN = 2;
function isRecursive(inst, stack, resolve2) {
  let cached2 = recursive.get(inst);
  if (cached2 !== void 0)
    return cached2 ? PROVEN : NONE;
  if (stack.has(inst))
    return PROVEN;
  stack.add(inst);
  let result = NONE, check2 = (child) => {
    if (result !== PROVEN && child?._zod) {
      let answer = isRecursive(child, stack, resolve2);
      answer > result && (result = answer);
    }
  }, shape = (sh, spread) => {
    let answer = NONE;
    for (let key of Reflect.ownKeys(sh)) {
      let desc = Object.getOwnPropertyDescriptor(sh, key);
      if (spread && !desc.enumerable)
        continue;
      let child = desc.get ? ASSUMED : desc.value?._zod ? isRecursive(desc.value, stack, resolve2) : NONE;
      child > answer && (answer = child);
    }
    return answer;
  }, merge2 = (answer) => {
    answer > result && (result = answer);
  }, def = inst._zod.def, kind = def.type;
  switch (kind) {
    case "object": {
      let raw2 = rawShape(def);
      merge2(raw2 ? shape(raw2, !0) : ASSUMED), check2(def.catchall);
      break;
    }
    case "array":
      check2(def.element);
      break;
    case "tuple":
      for (let el of def.items)
        check2(el);
      check2(def.rest);
      break;
    case "record":
    case "map":
      check2(def.keyType), check2(def.valueType);
      break;
    case "set":
      check2(def.valueType);
      break;
    case "union":
      for (let el of def.options)
        check2(el);
      break;
    case "intersection":
      check2(def.left), check2(def.right);
      break;
    case "optional":
    case "nullable":
    case "default":
    case "prefault":
    case "catch":
    case "readonly":
    case "nonoptional":
    case "promise":
    case "success":
      check2(def.innerType);
      break;
    case "pipe":
      check2(def.in), check2(def.out);
      break;
    case "function":
      check2(def.input), check2(def.output);
      break;
    // `$ZodLazy` caches its inner on the def, so a resolved edge is followed exactly
    case "lazy": {
      let inner = def._cachedInner ?? (resolve2 ? inst._zod.innerType : void 0);
      merge2(inner ? isRecursive(inner, stack, !1) : ASSUMED);
      break;
    }
    // a leaf by choice: `parts` are regex fragments, not data positions
    case "template_literal":
    // leaves
    case "string":
    case "number":
    case "int":
    case "boolean":
    case "bigint":
    case "symbol":
    case "undefined":
    case "null":
    case "void":
    case "never":
    case "any":
    case "unknown":
    case "date":
    case "nan":
    case "enum":
    case "literal":
    case "file":
    case "transform":
    case "custom":
      break;
    default:
      for (let key in def) {
        let desc = Object.getOwnPropertyDescriptor(def, key);
        if (!desc || desc.get)
          continue;
        let value = desc.value;
        if (!(!value || typeof value != "object")) {
          if (value._zod)
            check2(value);
          else if (Array.isArray(value))
            for (let el of value)
              check2(el);
        }
      }
  }
  return stack.delete(inst), settle(inst, result);
}
function settle(inst, answer) {
  return answer !== ASSUMED && recursive.set(inst, answer === PROVEN), answer;
}
function isRecursiveSchema(inst) {
  return isRecursive(inst, /* @__PURE__ */ new Set(), !0) !== NONE;
}
function bucketFor(state, inst) {
  let bucket = state.buckets.get(inst);
  return bucket || (bucket = /* @__PURE__ */ new WeakMap(), state.buckets.set(inst, bucket)), bucket;
}
var handoff, open = [], memo = {
  alloc(_inst, payload, empty) {
    let bucket = handoff;
    if (!bucket)
      return empty;
    handoff = void 0;
    let entry3 = { value: empty, issues: null };
    return bucket.set(payload.value, entry3), open.push(entry3), empty;
  },
  guard(inst) {
    var _a3;
    (_a3 = inst._zod).deferred ?? (_a3.deferred = []), inst._zod.deferred.push(() => {
      let base = inst._zod.parse, wrapped = (payload, ctx) => {
        if (ctx.direction !== "backward" && isBackEdge(ctx, payload.value))
          throw new $ZodCyclicError();
        return base(payload, ctx);
      };
      inst._zod.parse = wrapped, inst._zod.run === base && (inst._zod.run = wrapped);
    });
  },
  attach(inst) {
    var _a3;
    let isRecursiveInst, rechecked = !1, lastCtx, lastBucket;
    (_a3 = inst._zod).deferred ?? (_a3.deferred = []), inst._zod.deferred.push(() => {
      let base = inst._zod.parse, wrapped = (payload, ctx) => {
        if (isRecursiveInst === void 0) {
          let walked = isRecursive(inst, /* @__PURE__ */ new Set(), !1);
          if (walked === NONE)
            return inst._zod.parse = base, inst._zod.run === wrapped && (inst._zod.run = base), base(payload, ctx);
          walked === PROVEN || rechecked ? isRecursiveInst = !0 : rechecked = !0;
        }
        let input3 = payload.value;
        if (!isRef(input3))
          return base(payload, ctx);
        let state = ctx[STATE];
        state || (state = { buckets: /* @__PURE__ */ new WeakMap(), backEdges: void 0 }, ctx[STATE] = state);
        let bucket;
        lastCtx === ctx ? bucket = lastBucket : (bucket = bucketFor(state, inst), lastCtx = ctx, lastBucket = bucket);
        let hit = bucket.get(input3);
        if (hit)
          return payload.value = hit.value, hit.issues ? hit.issues.length && payload.issues.push(...cloneIssues(hit.issues)) : (payload.memo = !0, state.backEdges ?? (state.backEdges = /* @__PURE__ */ new WeakSet()), state.backEdges.add(hit.value)), payload;
        handoff = bucket;
        let depth = open.length, result = base(payload, ctx);
        handoff = void 0;
        let entry3 = open.length > depth ? open.pop() : void 0;
        return result instanceof Promise ? result.then((r) => (entry3 && (entry3.issues = r.issues.length ? cloneIssues(r.issues) : NO_ISSUES), r)) : (entry3 && (entry3.issues = result.issues.length ? cloneIssues(result.issues) : NO_ISSUES), result);
      };
      inst._zod.parse = wrapped, inst._zod.run === base && (inst._zod.run = wrapped);
    });
  }
};
function memoizer() {
  return memo;
}
function isBackEdge(ctx, value) {
  let backEdges = ctx[STATE]?.backEdges;
  return backEdges !== void 0 && isRef(value) && backEdges.has(value);
}

// node_modules/zod/v4/locales/index.js
var locales_exports = {};
__export(locales_exports, {
  ar: () => ar_default,
  az: () => az_default,
  be: () => be_default,
  bg: () => bg_default,
  bn: () => bn_default,
  ca: () => ca_default,
  ckb: () => ckb_default,
  cs: () => cs_default,
  da: () => da_default,
  de: () => de_default,
  el: () => el_default,
  en: () => en_default,
  eo: () => eo_default,
  es: () => es_default,
  fa: () => fa_default,
  fi: () => fi_default,
  fr: () => fr_default,
  frCA: () => fr_CA_default,
  gu: () => gu_default,
  he: () => he_default,
  hi: () => hi_default,
  hr: () => hr_default,
  hu: () => hu_default,
  hy: () => hy_default,
  id: () => id_default,
  is: () => is_default,
  it: () => it_default,
  ja: () => ja_default,
  ka: () => ka_default,
  kh: () => kh_default,
  km: () => km_default,
  kn: () => kn_default,
  ko: () => ko_default,
  lt: () => lt_default,
  mk: () => mk_default,
  ms: () => ms_default,
  ne: () => ne_default,
  nl: () => nl_default,
  nn: () => nn_default,
  no: () => no_default,
  ota: () => ota_default,
  pl: () => pl_default,
  ps: () => ps_default,
  pt: () => pt_default,
  ptBR: () => pt_BR_default,
  ro: () => ro_default,
  ru: () => ru_default,
  sk: () => sk_default,
  sl: () => sl_default,
  sv: () => sv_default,
  ta: () => ta_default,
  tg: () => tg_default,
  th: () => th_default,
  tk: () => tk_default,
  tr: () => tr_default,
  ua: () => ua_default,
  uk: () => uk_default,
  ur: () => ur_default,
  uz: () => uz_default,
  vi: () => vi_default,
  yo: () => yo_default,
  zhCN: () => zh_CN_default,
  zhTW: () => zh_TW_default
});

// node_modules/zod/v4/locales/ar.js
var error = () => {
  let Sizable = {
    string: { unit: "حرف", verb: "أن يحوي" },
    file: { unit: "بايت", verb: "أن يحوي" },
    array: { unit: "عنصر", verb: "أن يحوي" },
    set: { unit: "عنصر", verb: "أن يحوي" },
    map: { unit: "عنصر", verb: "أن يحوي" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "مدخل",
    email: "بريد إلكتروني",
    url: "رابط",
    emoji: "إيموجي",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "تاريخ ووقت بمعيار ISO",
    date: "تاريخ بمعيار ISO",
    time: "وقت بمعيار ISO",
    duration: "مدة بمعيار ISO",
    ipv4: "عنوان IPv4",
    ipv6: "عنوان IPv6",
    mac: "عنوان MAC",
    cidrv4: "مدى عناوين بصيغة IPv4",
    cidrv6: "مدى عناوين بصيغة IPv6",
    base64: "نَص بترميز base64-encoded",
    base64url: "نَص بترميز base64url-encoded",
    json_string: "نَص على هيئة JSON",
    e164: "رقم هاتف بمعيار E.164",
    credit_card: "رقم بطاقة الائتمان",
    currency_code: "رمز العملة",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "مدخل"
  }, TypeDictionary = {
    nan: "NaN"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return /^[A-Z]/.test(issue3.expected) ? `مدخلات غير مقبولة: يفترض إدخال instanceof ${issue3.expected}، ولكن تم إدخال ${received}` : `مدخلات غير مقبولة: يفترض إدخال ${expected2}، ولكن تم إدخال ${received}`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `مدخلات غير مقبولة: يفترض إدخال ${stringifyPrimitive(issue3.values[0])}` : `اختيار غير مقبول: يتوقع انتقاء أحد هذه الخيارات: ${joinValues(issue3.values, "|")}`;
      case "too_big": {
        let adj = issue3.inclusive ? "<=" : "<", sizing = getSizing(issue3.origin);
        return sizing ? ` أكبر من اللازم: يفترض أن تكون ${issue3.origin ?? "القيمة"} ${adj} ${issue3.maximum.toString()} ${sizing.unit ?? "عنصر"}` : `أكبر من اللازم: يفترض أن تكون ${issue3.origin ?? "القيمة"} ${adj} ${issue3.maximum.toString()}`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? ">=" : ">", sizing = getSizing(issue3.origin);
        return sizing ? `أصغر من اللازم: يفترض لـ ${issue3.origin} أن يكون ${adj} ${issue3.minimum.toString()} ${sizing.unit}` : `أصغر من اللازم: يفترض لـ ${issue3.origin} أن يكون ${adj} ${issue3.minimum.toString()}`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `نَص غير مقبول: يجب أن يبدأ بـ "${issue3.prefix}"` : _issue.format === "ends_with" ? `نَص غير مقبول: يجب أن ينتهي بـ "${_issue.suffix}"` : _issue.format === "includes" ? `نَص غير مقبول: يجب أن يتضمَّن "${_issue.includes}"` : _issue.format === "regex" ? `نَص غير مقبول: يجب أن يطابق النمط ${_issue.pattern}` : `${FormatDictionary[_issue.format] ?? issue3.format} غير مقبول`;
      }
      case "not_multiple_of":
        return `رقم غير مقبول: يجب أن يكون من مضاعفات ${issue3.divisor}`;
      case "unrecognized_keys":
        return `معرف${issue3.keys.length > 1 ? "ات" : ""} غريب${issue3.keys.length > 1 ? "ة" : ""}: ${joinValues(issue3.keys, "، ")}`;
      case "invalid_key":
        return `معرف غير مقبول في ${issue3.origin}`;
      case "invalid_union":
        return "مدخل غير مقبول";
      case "invalid_element":
        return `مدخل غير مقبول في ${issue3.origin}`;
      default:
        return "مدخل غير مقبول";
    }
  };
};
function ar_default() {
  return {
    localeError: error()
  };
}

// node_modules/zod/v4/locales/az.js
var error2 = () => {
  let Sizable = {
    string: { unit: "simvol", verb: "olmalıdır" },
    file: { unit: "bayt", verb: "olmalıdır" },
    array: { unit: "element", verb: "olmalıdır" },
    set: { unit: "element", verb: "olmalıdır" },
    map: { unit: "element", verb: "olmalıdır" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "input",
    email: "email address",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO datetime",
    date: "ISO date",
    time: "ISO time",
    duration: "ISO duration",
    ipv4: "IPv4 address",
    ipv6: "IPv6 address",
    mac: "MAC address",
    cidrv4: "IPv4 range",
    cidrv6: "IPv6 range",
    base64: "base64-encoded string",
    base64url: "base64url-encoded string",
    json_string: "JSON string",
    e164: "E.164 number",
    credit_card: "kredit kartı nömrəsi",
    currency_code: "valyuta kodu",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "input"
  }, TypeDictionary = {
    nan: "NaN"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return /^[A-Z]/.test(issue3.expected) ? `Yanlış dəyər: gözlənilən instanceof ${issue3.expected}, daxil olan ${received}` : `Yanlış dəyər: gözlənilən ${expected2}, daxil olan ${received}`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `Yanlış dəyər: gözlənilən ${stringifyPrimitive(issue3.values[0])}` : `Yanlış seçim: aşağıdakılardan biri olmalıdır: ${joinValues(issue3.values, "|")}`;
      case "too_big": {
        let adj = issue3.inclusive ? "<=" : "<", sizing = getSizing(issue3.origin);
        return sizing ? `Çox böyük: gözlənilən ${issue3.origin ?? "dəyər"} ${adj}${issue3.maximum.toString()} ${sizing.unit ?? "element"}` : `Çox böyük: gözlənilən ${issue3.origin ?? "dəyər"} ${adj}${issue3.maximum.toString()}`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? ">=" : ">", sizing = getSizing(issue3.origin);
        return sizing ? `Çox kiçik: gözlənilən ${issue3.origin} ${adj}${issue3.minimum.toString()} ${sizing.unit}` : `Çox kiçik: gözlənilən ${issue3.origin} ${adj}${issue3.minimum.toString()}`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `Yanlış mətn: "${_issue.prefix}" ilə başlamalıdır` : _issue.format === "ends_with" ? `Yanlış mətn: "${_issue.suffix}" ilə bitməlidir` : _issue.format === "includes" ? `Yanlış mətn: "${_issue.includes}" daxil olmalıdır` : _issue.format === "regex" ? `Yanlış mətn: ${_issue.pattern} şablonuna uyğun olmalıdır` : `Yanlış ${FormatDictionary[_issue.format] ?? issue3.format}`;
      }
      case "not_multiple_of":
        return `Yanlış ədəd: ${issue3.divisor} ilə bölünə bilən olmalıdır`;
      case "unrecognized_keys":
        return `Tanınmayan açar${issue3.keys.length > 1 ? "lar" : ""}: ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return `${issue3.origin} daxilində yanlış açar`;
      case "invalid_union":
        return "Yanlış dəyər";
      case "invalid_element":
        return `${issue3.origin} daxilində yanlış dəyər`;
      default:
        return "Yanlış dəyər";
    }
  };
};
function az_default() {
  return {
    localeError: error2()
  };
}

// node_modules/zod/v4/locales/be.js
function getBelarusianPlural(count2, one, few, many) {
  let absCount = Math.abs(count2), lastDigit = absCount % 10, lastTwoDigits = absCount % 100;
  return lastTwoDigits >= 11 && lastTwoDigits <= 19 ? many : lastDigit === 1 ? one : lastDigit >= 2 && lastDigit <= 4 ? few : many;
}
var error3 = () => {
  let Sizable = {
    string: {
      unit: {
        one: "сімвал",
        few: "сімвалы",
        many: "сімвалаў"
      },
      verb: "мець"
    },
    array: {
      unit: {
        one: "элемент",
        few: "элементы",
        many: "элементаў"
      },
      verb: "мець"
    },
    set: {
      unit: {
        one: "элемент",
        few: "элементы",
        many: "элементаў"
      },
      verb: "мець"
    },
    map: {
      unit: {
        one: "элемент",
        few: "элементы",
        many: "элементаў"
      },
      verb: "мець"
    },
    file: {
      unit: {
        one: "байт",
        few: "байты",
        many: "байтаў"
      },
      verb: "мець"
    }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "увод",
    email: "email адрас",
    url: "URL",
    emoji: "эмодзі",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO дата і час",
    date: "ISO дата",
    time: "ISO час",
    duration: "ISO працягласць",
    ipv4: "IPv4 адрас",
    ipv6: "IPv6 адрас",
    mac: "MAC адрас",
    cidrv4: "IPv4 дыяпазон",
    cidrv6: "IPv6 дыяпазон",
    base64: "радок у фармаце base64",
    base64url: "радок у фармаце base64url",
    json_string: "JSON радок",
    e164: "нумар E.164",
    credit_card: "нумар крэдытнай карты",
    currency_code: "код валюты",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "увод"
  }, TypeDictionary = {
    nan: "NaN",
    number: "лік",
    array: "масіў"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return /^[A-Z]/.test(issue3.expected) ? `Няправільны ўвод: чакаўся instanceof ${issue3.expected}, атрымана ${received}` : `Няправільны ўвод: чакаўся ${expected2}, атрымана ${received}`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `Няправільны ўвод: чакалася ${stringifyPrimitive(issue3.values[0])}` : `Няправільны варыянт: чакаўся адзін з ${joinValues(issue3.values, "|")}`;
      case "too_big": {
        let adj = issue3.inclusive ? "<=" : "<", sizing = getSizing(issue3.origin);
        if (sizing) {
          let maxValue = Number(issue3.maximum), unit = getBelarusianPlural(maxValue, sizing.unit.one, sizing.unit.few, sizing.unit.many);
          return `Занадта вялікі: чакалася, што ${issue3.origin ?? "значэнне"} павінна ${sizing.verb} ${adj}${issue3.maximum.toString()} ${unit}`;
        }
        return `Занадта вялікі: чакалася, што ${issue3.origin ?? "значэнне"} павінна быць ${adj}${issue3.maximum.toString()}`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? ">=" : ">", sizing = getSizing(issue3.origin);
        if (sizing) {
          let minValue = Number(issue3.minimum), unit = getBelarusianPlural(minValue, sizing.unit.one, sizing.unit.few, sizing.unit.many);
          return `Занадта малы: чакалася, што ${issue3.origin} павінна ${sizing.verb} ${adj}${issue3.minimum.toString()} ${unit}`;
        }
        return `Занадта малы: чакалася, што ${issue3.origin} павінна быць ${adj}${issue3.minimum.toString()}`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `Няправільны радок: павінен пачынацца з "${_issue.prefix}"` : _issue.format === "ends_with" ? `Няправільны радок: павінен заканчвацца на "${_issue.suffix}"` : _issue.format === "includes" ? `Няправільны радок: павінен змяшчаць "${_issue.includes}"` : _issue.format === "regex" ? `Няправільны радок: павінен адпавядаць шаблону ${_issue.pattern}` : `Няправільны ${FormatDictionary[_issue.format] ?? issue3.format}`;
      }
      case "not_multiple_of":
        return `Няправільны лік: павінен быць кратным ${issue3.divisor}`;
      case "unrecognized_keys":
        return `Нераспазнаны ${issue3.keys.length > 1 ? "ключы" : "ключ"}: ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return `Няправільны ключ у ${issue3.origin}`;
      case "invalid_union":
        return "Няправільны ўвод";
      case "invalid_element":
        return `Няправільнае значэнне ў ${issue3.origin}`;
      default:
        return "Няправільны ўвод";
    }
  };
};
function be_default() {
  return {
    localeError: error3()
  };
}

// node_modules/zod/v4/locales/bg.js
var error4 = () => {
  let Sizable = {
    string: { unit: "символа", verb: "да съдържа" },
    file: { unit: "байта", verb: "да съдържа" },
    array: { unit: "елемента", verb: "да съдържа" },
    set: { unit: "елемента", verb: "да съдържа" },
    map: { unit: "елемента", verb: "да съдържа" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "вход",
    email: "имейл адрес",
    url: "URL",
    emoji: "емоджи",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO време",
    date: "ISO дата",
    time: "ISO време",
    duration: "ISO продължителност",
    ipv4: "IPv4 адрес",
    ipv6: "IPv6 адрес",
    mac: "MAC адрес",
    cidrv4: "IPv4 диапазон",
    cidrv6: "IPv6 диапазон",
    base64: "base64-кодиран низ",
    base64url: "base64url-кодиран низ",
    json_string: "JSON низ",
    e164: "E.164 номер",
    credit_card: "номер на кредитна карта",
    currency_code: "код на валута",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "вход"
  }, TypeDictionary = {
    nan: "NaN",
    number: "число",
    array: "масив"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return /^[A-Z]/.test(issue3.expected) ? `Невалиден вход: очакван instanceof ${issue3.expected}, получен ${received}` : `Невалиден вход: очакван ${expected2}, получен ${received}`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `Невалиден вход: очакван ${stringifyPrimitive(issue3.values[0])}` : `Невалидна опция: очаквано едно от ${joinValues(issue3.values, "|")}`;
      case "too_big": {
        let adj = issue3.inclusive ? "<=" : "<", sizing = getSizing(issue3.origin);
        return sizing ? `Твърде голямо: очаква се ${issue3.origin ?? "стойност"} да съдържа ${adj}${issue3.maximum.toString()} ${sizing.unit ?? "елемента"}` : `Твърде голямо: очаква се ${issue3.origin ?? "стойност"} да бъде ${adj}${issue3.maximum.toString()}`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? ">=" : ">", sizing = getSizing(issue3.origin);
        return sizing ? `Твърде малко: очаква се ${issue3.origin} да съдържа ${adj}${issue3.minimum.toString()} ${sizing.unit}` : `Твърде малко: очаква се ${issue3.origin} да бъде ${adj}${issue3.minimum.toString()}`;
      }
      case "invalid_format": {
        let _issue = issue3;
        if (_issue.format === "starts_with")
          return `Невалиден низ: трябва да започва с "${_issue.prefix}"`;
        if (_issue.format === "ends_with")
          return `Невалиден низ: трябва да завършва с "${_issue.suffix}"`;
        if (_issue.format === "includes")
          return `Невалиден низ: трябва да включва "${_issue.includes}"`;
        if (_issue.format === "regex")
          return `Невалиден низ: трябва да съвпада с ${_issue.pattern}`;
        let invalid_adj = "Невалиден";
        return _issue.format === "emoji" && (invalid_adj = "Невалидно"), _issue.format === "datetime" && (invalid_adj = "Невалидно"), _issue.format === "date" && (invalid_adj = "Невалидна"), _issue.format === "time" && (invalid_adj = "Невалидно"), _issue.format === "duration" && (invalid_adj = "Невалидна"), `${invalid_adj} ${FormatDictionary[_issue.format] ?? issue3.format}`;
      }
      case "not_multiple_of":
        return `Невалидно число: трябва да бъде кратно на ${issue3.divisor}`;
      case "unrecognized_keys":
        return `Неразпознат${issue3.keys.length > 1 ? "и" : ""} ключ${issue3.keys.length > 1 ? "ове" : ""}: ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return `Невалиден ключ в ${issue3.origin}`;
      case "invalid_union":
        return "Невалиден вход";
      case "invalid_element":
        return `Невалидна стойност в ${issue3.origin}`;
      default:
        return "Невалиден вход";
    }
  };
};
function bg_default() {
  return {
    localeError: error4()
  };
}

// node_modules/zod/v4/locales/bn.js
var error5 = () => {
  let Sizable = {
    string: { unit: "অক্ষর", verb: "থাকতে হবে" },
    file: { unit: "বাইট", verb: "থাকতে হবে" },
    array: { unit: "আইটেম", verb: "থাকতে হবে" },
    set: { unit: "আইটেম", verb: "থাকতে হবে" },
    map: { unit: "এন্ট্রি", verb: "থাকতে হবে" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "ইনপুট",
    email: "ইমেইল ঠিকানা",
    url: "URL",
    emoji: "ইমোজি",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO তারিখ ও সময়",
    date: "ISO তারিখ",
    time: "ISO সময়",
    duration: "ISO সময়কাল",
    ipv4: "IPv4 ঠিকানা",
    ipv6: "IPv6 ঠিকানা",
    mac: "MAC ঠিকানা",
    cidrv4: "IPv4 রেঞ্জ",
    cidrv6: "IPv6 রেঞ্জ",
    base64: "base64-এনকোডেড স্ট্রিং",
    base64url: "base64url-এনকোডেড স্ট্রিং",
    json_string: "JSON স্ট্রিং",
    e164: "E.164 নম্বর",
    credit_card: "ক্রেডিট কার্ড নম্বর",
    currency_code: "মুদ্রা কোড",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "ইনপুট"
  }, TypeDictionary = {
    nan: "NaN"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return `অবৈধ ইনপুট: প্রত্যাশিত ${expected2}, প্রাপ্ত ${received}`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `অবৈধ ইনপুট: প্রত্যাশিত ${stringifyPrimitive(issue3.values[0])}` : `অবৈধ অপশন: ${joinValues(issue3.values, " | ")} এর মধ্যে একটি প্রত্যাশিত`;
      case "too_big": {
        let adj = issue3.inclusive ? "<=" : "<", sizing = getSizing(issue3.origin);
        return sizing ? `অনেক বড়: ${issue3.origin ?? "মান"} ${adj}${issue3.maximum.toString()} ${sizing.unit ?? "এলিমেন্ট"} হতে হবে` : `অনেক বড়: ${issue3.origin ?? "মান"} ${adj}${issue3.maximum.toString()} হতে হবে`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? ">=" : ">", sizing = getSizing(issue3.origin);
        return sizing ? `অনেক ছোট: ${issue3.origin} ${adj}${issue3.minimum.toString()} ${sizing.unit} হতে হবে` : `অনেক ছোট: ${issue3.origin} ${adj}${issue3.minimum.toString()} হতে হবে`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `অবৈধ স্ট্রিং: "${_issue.prefix}" দিয়ে শুরু হতে হবে` : _issue.format === "ends_with" ? `অবৈধ স্ট্রিং: "${_issue.suffix}" দিয়ে শেষ হতে হবে` : _issue.format === "includes" ? `অবৈধ স্ট্রিং: "${_issue.includes}" অন্তর্ভুক্ত থাকতে হবে` : _issue.format === "regex" ? `অবৈধ স্ট্রিং: ${_issue.pattern} প্যাটার্ন মিলতে হবে` : `অবৈধ ${FormatDictionary[_issue.format] ?? issue3.format}`;
      }
      case "not_multiple_of":
        return `অবৈধ নম্বর: ${issue3.divisor} এর গুণিতক হতে হবে`;
      case "unrecognized_keys":
        return `অচেনা কী${issue3.keys.length > 1 ? "গুলো" : ""}: ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return `${issue3.origin} এ অবৈধ কী`;
      case "invalid_union":
        return issue3.options && Array.isArray(issue3.options) && issue3.options.length > 0 ? `অবৈধ ডিসক্রিমিনেটর মান। প্রত্যাশিত ${issue3.options.map((o) => `'${o}'`).join(" | ")}` : "অবৈধ ইনপুট";
      case "invalid_element":
        return `${issue3.origin} এ অবৈধ মান`;
      default:
        return "অবৈধ ইনপুট";
    }
  };
};
function bn_default() {
  return {
    localeError: error5()
  };
}

// node_modules/zod/v4/locales/ca.js
var error6 = () => {
  let Sizable = {
    string: { unit: "caràcters", verb: "contenir" },
    file: { unit: "bytes", verb: "contenir" },
    array: { unit: "elements", verb: "contenir" },
    set: { unit: "elements", verb: "contenir" },
    map: { unit: "elements", verb: "contenir" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "entrada",
    email: "adreça electrònica",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "data i hora ISO",
    date: "data ISO",
    time: "hora ISO",
    duration: "durada ISO",
    ipv4: "adreça IPv4",
    ipv6: "adreça IPv6",
    mac: "adreça MAC",
    cidrv4: "rang IPv4",
    cidrv6: "rang IPv6",
    base64: "cadena codificada en base64",
    base64url: "cadena codificada en base64url",
    json_string: "cadena JSON",
    e164: "número E.164",
    credit_card: "número de targeta de crèdit",
    currency_code: "codi de moneda",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "entrada"
  }, TypeDictionary = {
    nan: "NaN"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return /^[A-Z]/.test(issue3.expected) ? `Tipus invàlid: s'esperava instanceof ${issue3.expected}, s'ha rebut ${received}` : `Tipus invàlid: s'esperava ${expected2}, s'ha rebut ${received}`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `Valor invàlid: s'esperava ${stringifyPrimitive(issue3.values[0])}` : `Opció invàlida: s'esperava una de ${joinValues(issue3.values, " o ")}`;
      case "too_big": {
        let adj = issue3.inclusive ? "com a màxim" : "menys de", sizing = getSizing(issue3.origin);
        return sizing ? `Massa gran: s'esperava que ${issue3.origin ?? "el valor"} contingués ${adj} ${issue3.maximum.toString()} ${sizing.unit ?? "elements"}` : `Massa gran: s'esperava que ${issue3.origin ?? "el valor"} fos ${adj} ${issue3.maximum.toString()}`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? "com a mínim" : "més de", sizing = getSizing(issue3.origin);
        return sizing ? `Massa petit: s'esperava que ${issue3.origin} contingués ${adj} ${issue3.minimum.toString()} ${sizing.unit}` : `Massa petit: s'esperava que ${issue3.origin} fos ${adj} ${issue3.minimum.toString()}`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `Format invàlid: ha de començar amb "${_issue.prefix}"` : _issue.format === "ends_with" ? `Format invàlid: ha d'acabar amb "${_issue.suffix}"` : _issue.format === "includes" ? `Format invàlid: ha d'incloure "${_issue.includes}"` : _issue.format === "regex" ? `Format invàlid: ha de coincidir amb el patró ${_issue.pattern}` : `Format invàlid per a ${FormatDictionary[_issue.format] ?? issue3.format}`;
      }
      case "not_multiple_of":
        return `Número invàlid: ha de ser múltiple de ${issue3.divisor}`;
      case "unrecognized_keys":
        return `Clau${issue3.keys.length > 1 ? "s" : ""} no reconeguda${issue3.keys.length > 1 ? "s" : ""}: ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return `Clau invàlida a ${issue3.origin}`;
      case "invalid_union":
        return "Entrada invàlida";
      // Could also be "Tipus d'unió invàlid" but "Entrada invàlida" is more general
      case "invalid_element":
        return `Element invàlid a ${issue3.origin}`;
      default:
        return "Entrada invàlida";
    }
  };
};
function ca_default() {
  return {
    localeError: error6()
  };
}

// node_modules/zod/v4/locales/ckb.js
var error7 = () => {
  let Sizable = {
    string: { unit: "پیت", verb: "بێت" },
    file: { unit: "بایت", verb: "بێت" },
    array: { unit: "دانە", verb: "بێت" },
    set: { unit: "دانە", verb: "بێت" },
    map: { unit: "دانە", verb: "بێت" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "regex",
    email: "ئیمەیڵ",
    url: "بەستەر (URL)",
    emoji: "ئیمۆجی",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ڕێکەوت و کات",
    date: "ڕێکەوت",
    time: "کات",
    duration: "ماوە",
    ipv4: "ناونیشانی IPv4",
    ipv6: "ناونیشانی IPv6",
    mac: "ناونیشانی MAC",
    cidrv4: "مەودای IPv4",
    cidrv6: "مەودای IPv6",
    base64: "دەقی base64",
    base64url: "دەقی base64url",
    json_string: "دەقی JSON",
    e164: "ژمارەی E.164",
    credit_card: "ژمارەی کارتی کرێدیت",
    currency_code: "کۆدی دراو",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "تێکردە"
  }, TypeDictionary = {
    nan: "NaN",
    string: "نووسین",
    number: "ژمارە",
    boolean: "boolean",
    array: "array",
    object: "object",
    date: "ڕێکەوت",
    integer: "ژمارە",
    float: "ژمارە",
    null: "null",
    undefined: "undefined",
    function: "function",
    symbol: "symbol",
    unknown: "unknown",
    promise: "promise",
    void: "void",
    never: "never",
    map: "map",
    set: "set"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType, postfix = ["ا", "و", "ۆ", "وو", "ە", "ی", "ێ"].some((p) => received.endsWith(p)) ? "یە" : "ە", isEnglish = /^[a-zA-Z]+$/.test(received);
        return receivedType === "null" || receivedType === "undefined" ? "داواکراوە" : `چاوەڕوانکراوە ${expected2} بێت، بەڵام ${received}${isEnglish ? "" : postfix}`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `بەهاکە نادرووستە: چاوەڕوانکراوە ${stringifyPrimitive(issue3.values[0])} بێت` : `هەڵبژاردەی نادروست: چاوەڕوانکراوە یەکێک بێت لە ${joinValues(issue3.values, "|")}`;
      case "too_big": {
        let sizing = getSizing(issue3.origin);
        return sizing ? `پێویستە بە لایەنی زۆرەوە ${issue3.maximum.toString()} ${sizing.unit} ${sizing.verb}` : `پێویستە بە لایەنی زۆرەوە ${issue3.maximum.toString()} بێت`;
      }
      case "too_small": {
        let sizing = getSizing(issue3.origin);
        return sizing ? `پێویستە بە لایەنی کەمەوە ${issue3.minimum.toString()} ${sizing.unit} ${sizing.verb}` : `پێویستە بە لایەنی کەمەوە ${issue3.minimum.toString()} بێت`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `دەقی نادروست: پێویستە دەستپێبکات بە "${_issue.prefix}"` : _issue.format === "ends_with" ? `دەقی نادروست: پێویستە کۆتاییبێت بە "${_issue.suffix}"` : _issue.format === "includes" ? `دەقی نادروست: پێویستە "${_issue.includes}" لەخۆبگرێت` : _issue.format === "regex" ? `دەقی نادروست: پێویستە لەگەڵ پاتێرنی ${_issue.pattern} بگونجێت` : `بەهای ${FormatDictionary[_issue.format] ?? issue3.format} نادروستە`;
      }
      case "not_multiple_of":
        return `ژمارەی نادروست: دەبێت چەند هێندە بێت بۆ ${issue3.divisor}`;
      case "unrecognized_keys":
        return `کلیلی نەناسراو: ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return `کلیلی نادروست لە ${issue3.origin}`;
      case "invalid_union":
        return issue3.options && Array.isArray(issue3.options) && issue3.options.length > 0 ? `بەهای نەناسراو هەیە. بەهای چاوەڕوانکراو: ${issue3.options.map((o) => `'${o}'`).join(" | ")}` : "یەکگرتنی نادروست";
      case "invalid_element":
        return `${issue3.origin} بەهاکە نادروستە`;
      default:
        return "تێکردەی نادروست";
    }
  };
};
function ckb_default() {
  return {
    localeError: error7()
  };
}

// node_modules/zod/v4/locales/cs.js
var error8 = () => {
  let Sizable = {
    string: { unit: "znaků", verb: "mít" },
    file: { unit: "bajtů", verb: "mít" },
    array: { unit: "prvků", verb: "mít" },
    set: { unit: "prvků", verb: "mít" },
    map: { unit: "prvků", verb: "mít" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "regulární výraz",
    email: "e-mailová adresa",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "datum a čas ve formátu ISO",
    date: "datum ve formátu ISO",
    time: "čas ve formátu ISO",
    duration: "doba trvání ISO",
    ipv4: "IPv4 adresa",
    ipv6: "IPv6 adresa",
    mac: "MAC adresa",
    cidrv4: "rozsah IPv4",
    cidrv6: "rozsah IPv6",
    base64: "řetězec zakódovaný ve formátu base64",
    base64url: "řetězec zakódovaný ve formátu base64url",
    json_string: "řetězec ve formátu JSON",
    e164: "číslo E.164",
    credit_card: "číslo kreditní karty",
    currency_code: "kód měny",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "vstup"
  }, TypeDictionary = {
    nan: "NaN",
    number: "číslo",
    string: "řetězec",
    function: "funkce",
    array: "pole"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return /^[A-Z]/.test(issue3.expected) ? `Neplatný vstup: očekáváno instanceof ${issue3.expected}, obdrženo ${received}` : `Neplatný vstup: očekáváno ${expected2}, obdrženo ${received}`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `Neplatný vstup: očekáváno ${stringifyPrimitive(issue3.values[0])}` : `Neplatná možnost: očekávána jedna z hodnot ${joinValues(issue3.values, "|")}`;
      case "too_big": {
        let adj = issue3.inclusive ? "<=" : "<", sizing = getSizing(issue3.origin);
        return sizing ? `Hodnota je příliš velká: ${issue3.origin ?? "hodnota"} musí mít ${adj}${issue3.maximum.toString()} ${sizing.unit ?? "prvků"}` : `Hodnota je příliš velká: ${issue3.origin ?? "hodnota"} musí být ${adj}${issue3.maximum.toString()}`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? ">=" : ">", sizing = getSizing(issue3.origin);
        return sizing ? `Hodnota je příliš malá: ${issue3.origin ?? "hodnota"} musí mít ${adj}${issue3.minimum.toString()} ${sizing.unit ?? "prvků"}` : `Hodnota je příliš malá: ${issue3.origin ?? "hodnota"} musí být ${adj}${issue3.minimum.toString()}`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `Neplatný řetězec: musí začínat na "${_issue.prefix}"` : _issue.format === "ends_with" ? `Neplatný řetězec: musí končit na "${_issue.suffix}"` : _issue.format === "includes" ? `Neplatný řetězec: musí obsahovat "${_issue.includes}"` : _issue.format === "regex" ? `Neplatný řetězec: musí odpovídat vzoru ${_issue.pattern}` : `Neplatný formát ${FormatDictionary[_issue.format] ?? issue3.format}`;
      }
      case "not_multiple_of":
        return `Neplatné číslo: musí být násobkem ${issue3.divisor}`;
      case "unrecognized_keys":
        return `Neznámé klíče: ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return `Neplatný klíč v ${issue3.origin}`;
      case "invalid_union":
        return "Neplatný vstup";
      case "invalid_element":
        return `Neplatná hodnota v ${issue3.origin}`;
      default:
        return "Neplatný vstup";
    }
  };
};
function cs_default() {
  return {
    localeError: error8()
  };
}

// node_modules/zod/v4/locales/da.js
var error9 = () => {
  let Sizable = {
    string: { unit: "tegn", verb: "havde" },
    file: { unit: "bytes", verb: "havde" },
    array: { unit: "elementer", verb: "indeholdt" },
    set: { unit: "elementer", verb: "indeholdt" },
    map: { unit: "elementer", verb: "indeholdt" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "input",
    email: "e-mailadresse",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO dato- og klokkeslæt",
    date: "ISO-dato",
    time: "ISO-klokkeslæt",
    duration: "ISO-varighed",
    ipv4: "IPv4-adresse",
    ipv6: "IPv6-adresse",
    mac: "MAC-adresse",
    cidrv4: "IPv4-spektrum",
    cidrv6: "IPv6-spektrum",
    base64: "base64-kodet streng",
    base64url: "base64url-kodet streng",
    json_string: "JSON-streng",
    e164: "E.164-nummer",
    credit_card: "kreditkortnummer",
    currency_code: "valutakode",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "input"
  }, TypeDictionary = {
    nan: "NaN",
    string: "streng",
    number: "tal",
    boolean: "boolean",
    array: "liste",
    object: "objekt",
    set: "sæt",
    file: "fil"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return /^[A-Z]/.test(issue3.expected) ? `Ugyldigt input: forventede instanceof ${issue3.expected}, fik ${received}` : `Ugyldigt input: forventede ${expected2}, fik ${received}`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `Ugyldig værdi: forventede ${stringifyPrimitive(issue3.values[0])}` : `Ugyldigt valg: forventede en af følgende ${joinValues(issue3.values, "|")}`;
      case "too_big": {
        let adj = issue3.inclusive ? "<=" : "<", sizing = getSizing(issue3.origin), origin = TypeDictionary[issue3.origin] ?? issue3.origin;
        return sizing ? `For stor: forventede ${origin ?? "value"} ${sizing.verb} ${adj} ${issue3.maximum.toString()} ${sizing.unit ?? "elementer"}` : `For stor: forventede ${origin ?? "value"} havde ${adj} ${issue3.maximum.toString()}`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? ">=" : ">", sizing = getSizing(issue3.origin), origin = TypeDictionary[issue3.origin] ?? issue3.origin;
        return sizing ? `For lille: forventede ${origin} ${sizing.verb} ${adj} ${issue3.minimum.toString()} ${sizing.unit}` : `For lille: forventede ${origin} havde ${adj} ${issue3.minimum.toString()}`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `Ugyldig streng: skal starte med "${_issue.prefix}"` : _issue.format === "ends_with" ? `Ugyldig streng: skal ende med "${_issue.suffix}"` : _issue.format === "includes" ? `Ugyldig streng: skal indeholde "${_issue.includes}"` : _issue.format === "regex" ? `Ugyldig streng: skal matche mønsteret ${_issue.pattern}` : `Ugyldig ${FormatDictionary[_issue.format] ?? issue3.format}`;
      }
      case "not_multiple_of":
        return `Ugyldigt tal: skal være deleligt med ${issue3.divisor}`;
      case "unrecognized_keys":
        return `${issue3.keys.length > 1 ? "Ukendte nøgler" : "Ukendt nøgle"}: ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return `Ugyldig nøgle i ${issue3.origin}`;
      case "invalid_union":
        return "Ugyldigt input: matcher ingen af de tilladte typer";
      case "invalid_element":
        return `Ugyldig værdi i ${issue3.origin}`;
      default:
        return "Ugyldigt input";
    }
  };
};
function da_default() {
  return {
    localeError: error9()
  };
}

// node_modules/zod/v4/locales/de.js
var error10 = () => {
  let Sizable = {
    string: { unit: "Zeichen", verb: "zu haben" },
    file: { unit: "Bytes", verb: "zu haben" },
    array: { unit: "Elemente", verb: "zu haben" },
    set: { unit: "Elemente", verb: "zu haben" },
    map: { unit: "Elemente", verb: "zu haben" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "Eingabe",
    email: "E-Mail-Adresse",
    url: "URL",
    emoji: "Emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO-Datum und -Uhrzeit",
    date: "ISO-Datum",
    time: "ISO-Uhrzeit",
    duration: "ISO-Dauer",
    ipv4: "IPv4-Adresse",
    ipv6: "IPv6-Adresse",
    mac: "MAC-Adresse",
    cidrv4: "IPv4-Bereich",
    cidrv6: "IPv6-Bereich",
    base64: "Base64-codierter String",
    base64url: "Base64-URL-codierter String",
    json_string: "JSON-String",
    e164: "E.164-Nummer",
    credit_card: "Kreditkartennummer",
    currency_code: "Währungscode",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "Eingabe"
  }, TypeDictionary = {
    nan: "NaN",
    number: "Zahl",
    array: "Array"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return /^[A-Z]/.test(issue3.expected) ? `Ungültige Eingabe: erwartet instanceof ${issue3.expected}, erhalten ${received}` : `Ungültige Eingabe: erwartet ${expected2}, erhalten ${received}`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `Ungültige Eingabe: erwartet ${stringifyPrimitive(issue3.values[0])}` : `Ungültige Option: erwartet eine von ${joinValues(issue3.values, "|")}`;
      case "too_big": {
        let adj = issue3.inclusive ? "<=" : "<", sizing = getSizing(issue3.origin);
        return sizing ? `Zu groß: erwartet, dass ${issue3.origin ?? "Wert"} ${adj}${issue3.maximum.toString()} ${sizing.unit ?? "Elemente"} hat` : `Zu groß: erwartet, dass ${issue3.origin ?? "Wert"} ${adj}${issue3.maximum.toString()} ist`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? ">=" : ">", sizing = getSizing(issue3.origin);
        return sizing ? `Zu klein: erwartet, dass ${issue3.origin} ${adj}${issue3.minimum.toString()} ${sizing.unit} hat` : `Zu klein: erwartet, dass ${issue3.origin} ${adj}${issue3.minimum.toString()} ist`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `Ungültiger String: muss mit "${_issue.prefix}" beginnen` : _issue.format === "ends_with" ? `Ungültiger String: muss mit "${_issue.suffix}" enden` : _issue.format === "includes" ? `Ungültiger String: muss "${_issue.includes}" enthalten` : _issue.format === "regex" ? `Ungültiger String: muss dem Muster ${_issue.pattern} entsprechen` : `Ungültig: ${FormatDictionary[_issue.format] ?? issue3.format}`;
      }
      case "not_multiple_of":
        return `Ungültige Zahl: muss ein Vielfaches von ${issue3.divisor} sein`;
      case "unrecognized_keys":
        return `${issue3.keys.length > 1 ? "Unbekannte Schlüssel" : "Unbekannter Schlüssel"}: ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return `Ungültiger Schlüssel in ${issue3.origin}`;
      case "invalid_union":
        return "Ungültige Eingabe";
      case "invalid_element":
        return `Ungültiger Wert in ${issue3.origin}`;
      default:
        return "Ungültige Eingabe";
    }
  };
};
function de_default() {
  return {
    localeError: error10()
  };
}

// node_modules/zod/v4/locales/el.js
var error11 = () => {
  let Sizable = {
    string: { unit: "χαρακτήρες", verb: "να έχει" },
    file: { unit: "bytes", verb: "να έχει" },
    array: { unit: "στοιχεία", verb: "να έχει" },
    set: { unit: "στοιχεία", verb: "να έχει" },
    map: { unit: "καταχωρήσεις", verb: "να έχει" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "είσοδος",
    email: "διεύθυνση email",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO ημερομηνία και ώρα",
    date: "ISO ημερομηνία",
    time: "ISO ώρα",
    duration: "ISO διάρκεια",
    ipv4: "διεύθυνση IPv4",
    ipv6: "διεύθυνση IPv6",
    mac: "διεύθυνση MAC",
    cidrv4: "εύρος IPv4",
    cidrv6: "εύρος IPv6",
    base64: "συμβολοσειρά κωδικοποιημένη σε base64",
    base64url: "συμβολοσειρά κωδικοποιημένη σε base64url",
    json_string: "συμβολοσειρά JSON",
    e164: "αριθμός E.164",
    credit_card: "αριθμός πιστωτικής κάρτας",
    currency_code: "κωδικός νομίσματος",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "είσοδος"
  }, TypeDictionary = {
    nan: "NaN"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return typeof issue3.expected == "string" && /^[A-Z]/.test(issue3.expected) ? `Μη έγκυρη είσοδος: αναμενόταν instanceof ${issue3.expected}, λήφθηκε ${received}` : `Μη έγκυρη είσοδος: αναμενόταν ${expected2}, λήφθηκε ${received}`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `Μη έγκυρη είσοδος: αναμενόταν ${stringifyPrimitive(issue3.values[0])}` : `Μη έγκυρη επιλογή: αναμενόταν ένα από ${joinValues(issue3.values, "|")}`;
      case "too_big": {
        let adj = issue3.inclusive ? "<=" : "<", sizing = getSizing(issue3.origin);
        return sizing ? `Πολύ μεγάλο: αναμενόταν ${issue3.origin ?? "τιμή"} να έχει ${adj}${issue3.maximum.toString()} ${sizing.unit ?? "στοιχεία"}` : `Πολύ μεγάλο: αναμενόταν ${issue3.origin ?? "τιμή"} να είναι ${adj}${issue3.maximum.toString()}`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? ">=" : ">", sizing = getSizing(issue3.origin);
        return sizing ? `Πολύ μικρό: αναμενόταν ${issue3.origin} να έχει ${adj}${issue3.minimum.toString()} ${sizing.unit}` : `Πολύ μικρό: αναμενόταν ${issue3.origin} να είναι ${adj}${issue3.minimum.toString()}`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `Μη έγκυρη συμβολοσειρά: πρέπει να ξεκινά με "${_issue.prefix}"` : _issue.format === "ends_with" ? `Μη έγκυρη συμβολοσειρά: πρέπει να τελειώνει με "${_issue.suffix}"` : _issue.format === "includes" ? `Μη έγκυρη συμβολοσειρά: πρέπει να περιέχει "${_issue.includes}"` : _issue.format === "regex" ? `Μη έγκυρη συμβολοσειρά: πρέπει να ταιριάζει με το μοτίβο ${_issue.pattern}` : `Μη έγκυρο: ${FormatDictionary[_issue.format] ?? issue3.format}`;
      }
      case "not_multiple_of":
        return `Μη έγκυρος αριθμός: πρέπει να είναι πολλαπλάσιο του ${issue3.divisor}`;
      case "unrecognized_keys":
        return `Άγνωστ${issue3.keys.length > 1 ? "α" : "ο"} κλειδ${issue3.keys.length > 1 ? "ιά" : "ί"}: ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return `Μη έγκυρο κλειδί στο ${issue3.origin}`;
      case "invalid_union":
        return "Μη έγκυρη είσοδος";
      case "invalid_element":
        return `Μη έγκυρη τιμή στο ${issue3.origin}`;
      default:
        return "Μη έγκυρη είσοδος";
    }
  };
};
function el_default() {
  return {
    localeError: error11()
  };
}

// node_modules/zod/v4/locales/en.js
var error12 = () => {
  let Sizable = {
    string: { unit: "characters", verb: "to have" },
    file: { unit: "bytes", verb: "to have" },
    array: { unit: "items", verb: "to have" },
    set: { unit: "items", verb: "to have" },
    map: { unit: "entries", verb: "to have" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "input",
    email: "email address",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO datetime",
    date: "ISO date",
    time: "ISO time",
    duration: "ISO duration",
    ipv4: "IPv4 address",
    ipv6: "IPv6 address",
    mac: "MAC address",
    cidrv4: "IPv4 range",
    cidrv6: "IPv6 range",
    base64: "base64-encoded string",
    base64url: "base64url-encoded string",
    json_string: "JSON string",
    e164: "E.164 number",
    currency_code: "currency code",
    credit_card: "credit card number",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "input"
  }, TypeDictionary = {
    // Compatibility: "nan" -> "NaN" for display
    nan: "NaN"
    // All other type names omitted - they fall back to raw values via ?? operator
  };
  function getTypeName(type, input3) {
    return type === "number" && typeof input3 == "number" && !Number.isFinite(input3) ? String(input3) : TypeDictionary[type] ?? type;
  }
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = getTypeName(issue3.expected), receivedType = parsedType(issue3.input), received = getTypeName(receivedType, issue3.input);
        return `Invalid input: expected ${expected2}, received ${received}`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `Invalid input: expected ${stringifyPrimitive(issue3.values[0])}` : `Invalid option: expected one of ${joinValues(issue3.values, "|")}`;
      case "too_big": {
        let adj = issue3.exact ? "exactly " : issue3.inclusive ? "<=" : "<", sizing = getSizing(issue3.origin);
        return sizing ? `Too big: expected ${issue3.origin ?? "value"} to have ${adj}${issue3.maximum.toString()} ${sizing.unit ?? "elements"}` : `Too big: expected ${issue3.origin ?? "value"} to be ${adj}${issue3.maximum.toString()}`;
      }
      case "too_small": {
        let adj = issue3.exact ? "exactly " : issue3.inclusive ? ">=" : ">", sizing = getSizing(issue3.origin);
        return sizing ? `Too small: expected ${issue3.origin} to have ${adj}${issue3.minimum.toString()} ${sizing.unit}` : `Too small: expected ${issue3.origin} to be ${adj}${issue3.minimum.toString()}`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `Invalid string: must start with "${_issue.prefix}"` : _issue.format === "ends_with" ? `Invalid string: must end with "${_issue.suffix}"` : _issue.format === "includes" ? `Invalid string: must include "${_issue.includes}"` : _issue.format === "regex" ? `Invalid string: must match pattern ${_issue.pattern}` : `Invalid ${FormatDictionary[_issue.format] ?? issue3.format}`;
      }
      case "not_multiple_of":
        return `Invalid number: must be a multiple of ${issue3.divisor}`;
      case "unrecognized_keys":
        return `Unrecognized key${issue3.keys.length > 1 ? "s" : ""}: ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return `Invalid key in ${issue3.origin}`;
      case "invalid_union":
        return issue3.options && Array.isArray(issue3.options) && issue3.options.length > 0 ? `Invalid discriminator value. Expected ${issue3.options.map((o) => `'${o}'`).join(" | ")}` : issue3.inclusive === !1 ? "Invalid input: more than one option matched" : "Invalid input";
      case "invalid_element":
        return `Invalid value in ${issue3.origin}`;
      default:
        return "Invalid input";
    }
  };
};
function en_default() {
  return {
    localeError: error12()
  };
}

// node_modules/zod/v4/locales/eo.js
var error13 = () => {
  let Sizable = {
    string: { unit: "karaktrojn", verb: "havi" },
    file: { unit: "bajtojn", verb: "havi" },
    array: { unit: "elementojn", verb: "havi" },
    set: { unit: "elementojn", verb: "havi" },
    map: { unit: "elementojn", verb: "havi" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "enigo",
    email: "retadreso",
    url: "URL",
    emoji: "emoĝio",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO-datotempo",
    date: "ISO-dato",
    time: "ISO-tempo",
    duration: "ISO-daŭro",
    ipv4: "IPv4-adreso",
    ipv6: "IPv6-adreso",
    mac: "MAC-adreso",
    cidrv4: "IPv4-rango",
    cidrv6: "IPv6-rango",
    base64: "64-ume kodita karaktraro",
    base64url: "URL-64-ume kodita karaktraro",
    json_string: "JSON-karaktraro",
    e164: "E.164-nombro",
    credit_card: "kreditkarta numero",
    currency_code: "valuta kodo",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "enigo"
  }, TypeDictionary = {
    nan: "NaN",
    number: "nombro",
    array: "tabelo",
    null: "senvalora"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return /^[A-Z]/.test(issue3.expected) ? `Nevalida enigo: atendiĝis instanceof ${issue3.expected}, riceviĝis ${received}` : `Nevalida enigo: atendiĝis ${expected2}, riceviĝis ${received}`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `Nevalida enigo: atendiĝis ${stringifyPrimitive(issue3.values[0])}` : `Nevalida opcio: atendiĝis unu el ${joinValues(issue3.values, "|")}`;
      case "too_big": {
        let adj = issue3.inclusive ? "<=" : "<", sizing = getSizing(issue3.origin);
        return sizing ? `Tro granda: atendiĝis ke ${issue3.origin ?? "valoro"} havu ${adj}${issue3.maximum.toString()} ${sizing.unit ?? "elementojn"}` : `Tro granda: atendiĝis ke ${issue3.origin ?? "valoro"} havu ${adj}${issue3.maximum.toString()}`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? ">=" : ">", sizing = getSizing(issue3.origin);
        return sizing ? `Tro malgranda: atendiĝis ke ${issue3.origin} havu ${adj}${issue3.minimum.toString()} ${sizing.unit}` : `Tro malgranda: atendiĝis ke ${issue3.origin} estu ${adj}${issue3.minimum.toString()}`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `Nevalida karaktraro: devas komenciĝi per "${_issue.prefix}"` : _issue.format === "ends_with" ? `Nevalida karaktraro: devas finiĝi per "${_issue.suffix}"` : _issue.format === "includes" ? `Nevalida karaktraro: devas inkluzivi "${_issue.includes}"` : _issue.format === "regex" ? `Nevalida karaktraro: devas kongrui kun la modelo ${_issue.pattern}` : `Nevalida ${FormatDictionary[_issue.format] ?? issue3.format}`;
      }
      case "not_multiple_of":
        return `Nevalida nombro: devas esti oblo de ${issue3.divisor}`;
      case "unrecognized_keys":
        return `Nekonata${issue3.keys.length > 1 ? "j" : ""} ŝlosilo${issue3.keys.length > 1 ? "j" : ""}: ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return `Nevalida ŝlosilo en ${issue3.origin}`;
      case "invalid_union":
        return "Nevalida enigo";
      case "invalid_element":
        return `Nevalida valoro en ${issue3.origin}`;
      default:
        return "Nevalida enigo";
    }
  };
};
function eo_default() {
  return {
    localeError: error13()
  };
}

// node_modules/zod/v4/locales/es.js
var error14 = () => {
  let Sizable = {
    string: { unit: "caracteres", verb: "tener" },
    file: { unit: "bytes", verb: "tener" },
    array: { unit: "elementos", verb: "tener" },
    set: { unit: "elementos", verb: "tener" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "entrada",
    email: "dirección de correo electrónico",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "fecha y hora ISO",
    date: "fecha ISO",
    time: "hora ISO",
    duration: "duración ISO",
    ipv4: "dirección IPv4",
    ipv6: "dirección IPv6",
    mac: "dirección MAC",
    cidrv4: "rango IPv4",
    cidrv6: "rango IPv6",
    base64: "cadena codificada en base64",
    base64url: "URL codificada en base64",
    json_string: "cadena JSON",
    e164: "número E.164",
    credit_card: "número de tarjeta de crédito",
    currency_code: "código de moneda",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "entrada"
  }, TypeDictionary = {
    nan: "NaN",
    string: "texto",
    number: "número",
    boolean: "booleano",
    array: "arreglo",
    object: "objeto",
    set: "conjunto",
    file: "archivo",
    date: "fecha",
    bigint: "número grande",
    symbol: "símbolo",
    undefined: "indefinido",
    null: "nulo",
    function: "función",
    map: "mapa",
    record: "registro",
    tuple: "tupla",
    enum: "enumeración",
    union: "unión",
    literal: "literal",
    promise: "promesa",
    void: "vacío",
    never: "nunca",
    unknown: "desconocido",
    any: "cualquiera"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return /^[A-Z]/.test(issue3.expected) ? `Entrada inválida: se esperaba instanceof ${issue3.expected}, recibido ${received}` : `Entrada inválida: se esperaba ${expected2}, recibido ${received}`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `Entrada inválida: se esperaba ${stringifyPrimitive(issue3.values[0])}` : `Opción inválida: se esperaba una de ${joinValues(issue3.values, "|")}`;
      case "too_big": {
        let adj = issue3.inclusive ? "<=" : "<", sizing = getSizing(issue3.origin), origin = TypeDictionary[issue3.origin] ?? issue3.origin;
        return sizing ? `Demasiado grande: se esperaba que ${origin ?? "valor"} tuviera ${adj}${issue3.maximum.toString()} ${sizing.unit ?? "elementos"}` : `Demasiado grande: se esperaba que ${origin ?? "valor"} fuera ${adj}${issue3.maximum.toString()}`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? ">=" : ">", sizing = getSizing(issue3.origin), origin = TypeDictionary[issue3.origin] ?? issue3.origin;
        return sizing ? `Demasiado pequeño: se esperaba que ${origin} tuviera ${adj}${issue3.minimum.toString()} ${sizing.unit}` : `Demasiado pequeño: se esperaba que ${origin} fuera ${adj}${issue3.minimum.toString()}`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `Cadena inválida: debe comenzar con "${_issue.prefix}"` : _issue.format === "ends_with" ? `Cadena inválida: debe terminar en "${_issue.suffix}"` : _issue.format === "includes" ? `Cadena inválida: debe incluir "${_issue.includes}"` : _issue.format === "regex" ? `Cadena inválida: debe coincidir con el patrón ${_issue.pattern}` : `Inválido ${FormatDictionary[_issue.format] ?? issue3.format}`;
      }
      case "not_multiple_of":
        return `Número inválido: debe ser múltiplo de ${issue3.divisor}`;
      case "unrecognized_keys":
        return `Llave${issue3.keys.length > 1 ? "s" : ""} desconocida${issue3.keys.length > 1 ? "s" : ""}: ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return `Llave inválida en ${TypeDictionary[issue3.origin] ?? issue3.origin}`;
      case "invalid_union":
        return "Entrada inválida";
      case "invalid_element":
        return `Valor inválido en ${TypeDictionary[issue3.origin] ?? issue3.origin}`;
      default:
        return "Entrada inválida";
    }
  };
};
function es_default() {
  return {
    localeError: error14()
  };
}

// node_modules/zod/v4/locales/fa.js
var error15 = () => {
  let Sizable = {
    string: { unit: "کاراکتر", verb: "داشته باشد" },
    file: { unit: "بایت", verb: "داشته باشد" },
    array: { unit: "آیتم", verb: "داشته باشد" },
    set: { unit: "آیتم", verb: "داشته باشد" },
    map: { unit: "آیتم", verb: "داشته باشد" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "ورودی",
    email: "آدرس ایمیل",
    url: "URL",
    emoji: "ایموجی",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "تاریخ و زمان ایزو",
    date: "تاریخ ایزو",
    time: "زمان ایزو",
    duration: "مدت زمان ایزو",
    ipv4: "IPv4 آدرس",
    ipv6: "IPv6 آدرس",
    mac: "MAC آدرس",
    cidrv4: "IPv4 دامنه",
    cidrv6: "IPv6 دامنه",
    base64: "base64-encoded رشته",
    base64url: "base64url-encoded رشته",
    json_string: "JSON رشته",
    e164: "E.164 عدد",
    credit_card: "شماره کارت اعتباری",
    currency_code: "کد ارز",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "ورودی"
  }, TypeDictionary = {
    nan: "NaN",
    number: "عدد",
    array: "آرایه"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return /^[A-Z]/.test(issue3.expected) ? `ورودی نامعتبر: می‌بایست instanceof ${issue3.expected} می‌بود، ${received} دریافت شد` : `ورودی نامعتبر: می‌بایست ${expected2} می‌بود، ${received} دریافت شد`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `ورودی نامعتبر: می‌بایست ${stringifyPrimitive(issue3.values[0])} می‌بود` : `گزینه نامعتبر: می‌بایست یکی از ${joinValues(issue3.values, "|")} می‌بود`;
      case "too_big": {
        let adj = issue3.inclusive ? "<=" : "<", sizing = getSizing(issue3.origin);
        return sizing ? `خیلی بزرگ: ${issue3.origin ?? "مقدار"} باید ${adj}${issue3.maximum.toString()} ${sizing.unit ?? "عنصر"} باشد` : `خیلی بزرگ: ${issue3.origin ?? "مقدار"} باید ${adj}${issue3.maximum.toString()} باشد`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? ">=" : ">", sizing = getSizing(issue3.origin);
        return sizing ? `خیلی کوچک: ${issue3.origin} باید ${adj}${issue3.minimum.toString()} ${sizing.unit} باشد` : `خیلی کوچک: ${issue3.origin} باید ${adj}${issue3.minimum.toString()} باشد`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `رشته نامعتبر: باید با "${_issue.prefix}" شروع شود` : _issue.format === "ends_with" ? `رشته نامعتبر: باید با "${_issue.suffix}" تمام شود` : _issue.format === "includes" ? `رشته نامعتبر: باید شامل "${_issue.includes}" باشد` : _issue.format === "regex" ? `رشته نامعتبر: باید با الگوی ${_issue.pattern} مطابقت داشته باشد` : `${FormatDictionary[_issue.format] ?? issue3.format} نامعتبر`;
      }
      case "not_multiple_of":
        return `عدد نامعتبر: باید مضرب ${issue3.divisor} باشد`;
      case "unrecognized_keys":
        return `کلید${issue3.keys.length > 1 ? "های" : ""} ناشناس: ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return `کلید ناشناس در ${issue3.origin}`;
      case "invalid_union":
        return "ورودی نامعتبر";
      case "invalid_element":
        return `مقدار نامعتبر در ${issue3.origin}`;
      default:
        return "ورودی نامعتبر";
    }
  };
};
function fa_default() {
  return {
    localeError: error15()
  };
}

// node_modules/zod/v4/locales/fi.js
var error16 = () => {
  let Sizable = {
    string: { unit: "merkkiä", subject: "merkkijonon" },
    file: { unit: "tavua", subject: "tiedoston" },
    array: { unit: "alkiota", subject: "listan" },
    set: { unit: "alkiota", subject: "joukon" },
    map: { unit: "alkiota", subject: "kuvauksen" },
    number: { unit: "", subject: "luvun" },
    bigint: { unit: "", subject: "suuren kokonaisluvun" },
    int: { unit: "", subject: "kokonaisluvun" },
    date: { unit: "", subject: "päivämäärän" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "säännöllinen lauseke",
    email: "sähköpostiosoite",
    url: "URL-osoite",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO-aikaleima",
    date: "ISO-päivämäärä",
    time: "ISO-aika",
    duration: "ISO-kesto",
    ipv4: "IPv4-osoite",
    ipv6: "IPv6-osoite",
    mac: "MAC-osoite",
    cidrv4: "IPv4-alue",
    cidrv6: "IPv6-alue",
    base64: "base64-koodattu merkkijono",
    base64url: "base64url-koodattu merkkijono",
    json_string: "JSON-merkkijono",
    e164: "E.164-luku",
    credit_card: "luottokortin numero",
    currency_code: "valuuttakoodi",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "templaattimerkkijono"
  }, TypeDictionary = {
    nan: "NaN"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return /^[A-Z]/.test(issue3.expected) ? `Virheellinen tyyppi: odotettiin instanceof ${issue3.expected}, oli ${received}` : `Virheellinen tyyppi: odotettiin ${expected2}, oli ${received}`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `Virheellinen syöte: täytyy olla ${stringifyPrimitive(issue3.values[0])}` : `Virheellinen valinta: täytyy olla yksi seuraavista: ${joinValues(issue3.values, "|")}`;
      case "too_big": {
        let adj = issue3.inclusive ? "<=" : "<", sizing = getSizing(issue3.origin);
        return sizing ? `Liian suuri: ${sizing.subject} täytyy olla ${adj}${issue3.maximum.toString()} ${sizing.unit}`.trim() : `Liian suuri: arvon täytyy olla ${adj}${issue3.maximum.toString()}`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? ">=" : ">", sizing = getSizing(issue3.origin);
        return sizing ? `Liian pieni: ${sizing.subject} täytyy olla ${adj}${issue3.minimum.toString()} ${sizing.unit}`.trim() : `Liian pieni: arvon täytyy olla ${adj}${issue3.minimum.toString()}`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `Virheellinen syöte: täytyy alkaa "${_issue.prefix}"` : _issue.format === "ends_with" ? `Virheellinen syöte: täytyy loppua "${_issue.suffix}"` : _issue.format === "includes" ? `Virheellinen syöte: täytyy sisältää "${_issue.includes}"` : _issue.format === "regex" ? `Virheellinen syöte: täytyy vastata säännöllistä lauseketta ${_issue.pattern}` : `Virheellinen ${FormatDictionary[_issue.format] ?? issue3.format}`;
      }
      case "not_multiple_of":
        return `Virheellinen luku: täytyy olla luvun ${issue3.divisor} monikerta`;
      case "unrecognized_keys":
        return `${issue3.keys.length > 1 ? "Tuntemattomat avaimet" : "Tuntematon avain"}: ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return "Virheellinen avain tietueessa";
      case "invalid_union":
        return "Virheellinen unioni";
      case "invalid_element":
        return "Virheellinen arvo joukossa";
      default:
        return "Virheellinen syöte";
    }
  };
};
function fi_default() {
  return {
    localeError: error16()
  };
}

// node_modules/zod/v4/locales/fr.js
var error17 = () => {
  let Sizable = {
    string: { unit: "caractères", verb: "avoir" },
    file: { unit: "octets", verb: "avoir" },
    array: { unit: "éléments", verb: "avoir" },
    set: { unit: "éléments", verb: "avoir" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "expression régulière",
    email: "adresse e-mail",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "date et heure ISO",
    date: "date ISO",
    time: "heure ISO",
    duration: "durée ISO",
    ipv4: "adresse IPv4",
    ipv6: "adresse IPv6",
    mac: "adresse MAC",
    cidrv4: "plage IPv4",
    cidrv6: "plage IPv6",
    base64: "chaîne de caractères encodée en base64",
    base64url: "chaîne de caractères encodée en base64url",
    json_string: "chaîne de caractères JSON",
    e164: "numéro au format E.164",
    credit_card: "numéro de carte de crédit",
    currency_code: "code de devise",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "entrée"
  }, TypeDictionary = {
    string: "chaîne de caractères",
    number: "nombre",
    int: "entier",
    boolean: "booléen",
    bigint: "grand entier",
    symbol: "symbole",
    undefined: "indéfini",
    null: "null",
    never: "jamais",
    void: "vide",
    date: "date",
    array: "tableau",
    object: "objet",
    tuple: "tuple",
    record: "record",
    map: "map",
    set: "ensemble",
    file: "fichier",
    nonoptional: "non optionnel",
    nan: "NaN",
    function: "fonction"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return /^[A-Z]/.test(issue3.expected) ? `Entrée invalide : instance de ${issue3.expected} attendu, ${received} reçu` : `Entrée invalide : ${expected2} attendu, ${received} reçu`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `Entrée invalide : ${stringifyPrimitive(issue3.values[0])} attendu` : `Option invalide : une valeur parmi ${joinValues(issue3.values, "|")} attendue`;
      case "too_big": {
        let adj = issue3.inclusive ? "<=" : "<", sizing = getSizing(issue3.origin);
        return sizing ? `Trop grand : ${TypeDictionary[issue3.origin] ?? "valeur"} doit ${sizing.verb} ${adj}${issue3.maximum.toString()} ${sizing.unit ?? "élément(s)"}` : `Trop grand : ${TypeDictionary[issue3.origin] ?? "valeur"} doit être ${adj}${issue3.maximum.toString()}`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? ">=" : ">", sizing = getSizing(issue3.origin);
        return sizing ? `Trop petit : ${TypeDictionary[issue3.origin] ?? "valeur"} doit ${sizing.verb} ${adj}${issue3.minimum.toString()} ${sizing.unit}` : `Trop petit : ${TypeDictionary[issue3.origin] ?? "valeur"} doit être ${adj}${issue3.minimum.toString()}`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `Chaîne de caractères invalide : doit commencer par "${_issue.prefix}"` : _issue.format === "ends_with" ? `Chaîne de caractères invalide : doit se terminer par "${_issue.suffix}"` : _issue.format === "includes" ? `Chaîne de caractères invalide : doit inclure "${_issue.includes}"` : _issue.format === "regex" ? `Chaîne de caractères invalide : doit correspondre au motif ${_issue.pattern}` : `${FormatDictionary[_issue.format] ?? issue3.format} invalide`;
      }
      case "not_multiple_of":
        return `Nombre invalide : doit être un multiple de ${issue3.divisor}`;
      case "unrecognized_keys":
        return `Clé${issue3.keys.length > 1 ? "s" : ""} non reconnue${issue3.keys.length > 1 ? "s" : ""} : ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return `Clé invalide dans ${issue3.origin}`;
      case "invalid_union":
        return "Entrée invalide";
      case "invalid_element":
        return `Valeur invalide dans ${issue3.origin}`;
      default:
        return "Entrée invalide";
    }
  };
};
function fr_default() {
  return {
    localeError: error17()
  };
}

// node_modules/zod/v4/locales/fr-CA.js
var error18 = () => {
  let Sizable = {
    string: { unit: "caractères", verb: "avoir" },
    file: { unit: "octets", verb: "avoir" },
    array: { unit: "éléments", verb: "avoir" },
    set: { unit: "éléments", verb: "avoir" },
    map: { unit: "éléments", verb: "avoir" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "entrée",
    email: "adresse courriel",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "date-heure ISO",
    date: "date ISO",
    time: "heure ISO",
    duration: "durée ISO",
    ipv4: "adresse IPv4",
    ipv6: "adresse IPv6",
    mac: "adresse MAC",
    cidrv4: "plage IPv4",
    cidrv6: "plage IPv6",
    base64: "chaîne encodée en base64",
    base64url: "chaîne encodée en base64url",
    json_string: "chaîne JSON",
    e164: "numéro E.164",
    credit_card: "numéro de carte de crédit",
    currency_code: "code de devise",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "entrée"
  }, TypeDictionary = {
    nan: "NaN"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return /^[A-Z]/.test(issue3.expected) ? `Entrée invalide : attendu instanceof ${issue3.expected}, reçu ${received}` : `Entrée invalide : attendu ${expected2}, reçu ${received}`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `Entrée invalide : attendu ${stringifyPrimitive(issue3.values[0])}` : `Option invalide : attendu l'une des valeurs suivantes ${joinValues(issue3.values, "|")}`;
      case "too_big": {
        let adj = issue3.inclusive ? "≤" : "<", sizing = getSizing(issue3.origin);
        return sizing ? `Trop grand : attendu que ${issue3.origin ?? "la valeur"} ait ${adj}${issue3.maximum.toString()} ${sizing.unit}` : `Trop grand : attendu que ${issue3.origin ?? "la valeur"} soit ${adj}${issue3.maximum.toString()}`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? "≥" : ">", sizing = getSizing(issue3.origin);
        return sizing ? `Trop petit : attendu que ${issue3.origin} ait ${adj}${issue3.minimum.toString()} ${sizing.unit}` : `Trop petit : attendu que ${issue3.origin} soit ${adj}${issue3.minimum.toString()}`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `Chaîne invalide : doit commencer par "${_issue.prefix}"` : _issue.format === "ends_with" ? `Chaîne invalide : doit se terminer par "${_issue.suffix}"` : _issue.format === "includes" ? `Chaîne invalide : doit inclure "${_issue.includes}"` : _issue.format === "regex" ? `Chaîne invalide : doit correspondre au motif ${_issue.pattern}` : `${FormatDictionary[_issue.format] ?? issue3.format} invalide`;
      }
      case "not_multiple_of":
        return `Nombre invalide : doit être un multiple de ${issue3.divisor}`;
      case "unrecognized_keys":
        return `Clé${issue3.keys.length > 1 ? "s" : ""} non reconnue${issue3.keys.length > 1 ? "s" : ""} : ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return `Clé invalide dans ${issue3.origin}`;
      case "invalid_union":
        return "Entrée invalide";
      case "invalid_element":
        return `Valeur invalide dans ${issue3.origin}`;
      default:
        return "Entrée invalide";
    }
  };
};
function fr_CA_default() {
  return {
    localeError: error18()
  };
}

// node_modules/zod/v4/locales/gu.js
var error19 = () => {
  let Sizable = {
    string: { unit: "અક્ષર", verb: "હોવા જોઈએ" },
    file: { unit: "બાયટ", verb: "હોવા જોઈએ" },
    array: { unit: "આઇટમ", verb: "હોવા જોઈએ" },
    set: { unit: "આઇટમ", verb: "હોવા જોઈએ" },
    map: { unit: "એન્ટ્રી", verb: "હોવા જોઈએ" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "ઇનપુટ",
    email: "ઈમેઇલ એડ્રેસ",
    url: "URL",
    emoji: "ઇમોજી",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO તારીખ અને સમય",
    date: "ISO તારીખ",
    time: "ISO સમય",
    duration: "ISO અવધિ",
    ipv4: "IPv4 એડ્રેસ",
    ipv6: "IPv6 એડ્રેસ",
    mac: "MAC એડ્રેસ",
    cidrv4: "IPv4 શ્રેણી",
    cidrv6: "IPv6 શ્રેણી",
    base64: "base64-એન્કોડેડ સ્ટ્રિંગ",
    base64url: "base64url-એન્કોડેડ સ્ટ્રિંગ",
    json_string: "JSON સ્ટ્રિંગ",
    e164: "E.164 નંબર",
    credit_card: "ક્રેડિટ કાર્ડ નંબર",
    currency_code: "ચલણ કોડ",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "ઇનપુટ"
  }, TypeDictionary = {
    nan: "NaN"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return `અમાન્ય ઇનપુટ: અપેક્ષિત ${expected2}, પ્રાપ્ત ${received}`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `અમાન્ય ઇનપુટ: અપેક્ષિત ${stringifyPrimitive(issue3.values[0])}` : `અમાન્ય વિકલ્પ: ${joinValues(issue3.values, " | ")} માધ્યમથી એક અપેક્ષિત`;
      case "too_big": {
        let adj = issue3.inclusive ? "<=" : "<", sizing = getSizing(issue3.origin);
        return sizing ? `ખૂબ મોટું: ${issue3.origin ?? "મૂલ્ય"} ${adj}${issue3.maximum.toString()} ${sizing.unit ?? "એલિમેન્ટ"} હોવા જોઈએ` : `ખૂબ મોટું: ${issue3.origin ?? "મૂલ્ય"} ${adj}${issue3.maximum.toString()} હોવું જોઈએ`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? ">=" : ">", sizing = getSizing(issue3.origin);
        return sizing ? `ખૂબ નાનું: ${issue3.origin} ${adj}${issue3.minimum.toString()} ${sizing.unit} હોવા જોઈએ` : `ખૂબ નાનું: ${issue3.origin} ${adj}${issue3.minimum.toString()} હોવું જોઈએ`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `અમાન્ય સ્ટ્રિંગ: "${_issue.prefix}" થી શરૂ થવું જોઈએ` : _issue.format === "ends_with" ? `અમાન્ય સ્ટ્રિંગ: "${_issue.suffix}" પર સમાપ્ત થવું જોઈએ` : _issue.format === "includes" ? `અમાન્ય સ્ટ્રિંગ: "${_issue.includes}" શામેલ હોવું જોઈએ` : _issue.format === "regex" ? `અમાન્ય સ્ટ્રિંગ: પેટર્ન ${_issue.pattern} સાથે મેળ ખાવું જોઈએ` : `અમાન્ય ${FormatDictionary[_issue.format] ?? issue3.format}`;
      }
      case "not_multiple_of":
        return `અમાન્ય નંબર: ${issue3.divisor} નો ગુણાંક હોવો જોઈએ`;
      case "unrecognized_keys":
        return `ઓળખી શકાતા નહીં તે કી${issue3.keys.length > 1 ? "ઓ" : ""}: ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return `${issue3.origin} માં અમાન્ય કી`;
      case "invalid_union":
        return issue3.options && Array.isArray(issue3.options) && issue3.options.length > 0 ? `અમાન્ય ડિસ્ક્રિમિનેટર મૂલ્ય. અપેક્ષિત ${issue3.options.map((o) => `'${o}'`).join(" | ")}` : "અમાન્ય ઇનપુટ";
      case "invalid_element":
        return `${issue3.origin} માં અમાન્ય મૂલ્ય`;
      default:
        return "અમાન્ય ઇનપુટ";
    }
  };
};
function gu_default() {
  return {
    localeError: error19()
  };
}

// node_modules/zod/v4/locales/he.js
var error20 = () => {
  let TypeNames = {
    string: { label: "מחרוזת", gender: "f" },
    number: { label: "מספר", gender: "m" },
    boolean: { label: "ערך בוליאני", gender: "m" },
    bigint: { label: "BigInt", gender: "m" },
    date: { label: "תאריך", gender: "m" },
    array: { label: "מערך", gender: "m" },
    object: { label: "אובייקט", gender: "m" },
    null: { label: "ערך ריק (null)", gender: "m" },
    undefined: { label: "ערך לא מוגדר (undefined)", gender: "m" },
    symbol: { label: "סימבול (Symbol)", gender: "m" },
    function: { label: "פונקציה", gender: "f" },
    map: { label: "מפה (Map)", gender: "f" },
    set: { label: "קבוצה (Set)", gender: "f" },
    file: { label: "קובץ", gender: "m" },
    promise: { label: "Promise", gender: "m" },
    NaN: { label: "NaN", gender: "m" },
    unknown: { label: "ערך לא ידוע", gender: "m" },
    value: { label: "ערך", gender: "m" }
  }, Sizable = {
    string: { unit: "תווים", shortLabel: "קצר", longLabel: "ארוך" },
    file: { unit: "בייטים", shortLabel: "קטן", longLabel: "גדול" },
    array: { unit: "פריטים", shortLabel: "קטן", longLabel: "גדול" },
    set: { unit: "פריטים", shortLabel: "קטן", longLabel: "גדול" },
    number: { unit: "", shortLabel: "קטן", longLabel: "גדול" }
    // no unit
  }, typeEntry = (t) => t ? TypeNames[t] : void 0, typeLabel = (t) => {
    let e = typeEntry(t);
    return e ? e.label : t ?? TypeNames.unknown.label;
  }, withDefinite = (t) => `ה${typeLabel(t)}`, verbFor = (t) => (typeEntry(t)?.gender ?? "m") === "f" ? "צריכה להיות" : "צריך להיות", getSizing = (origin) => origin ? Sizable[origin] ?? null : null, FormatDictionary = {
    regex: { label: "קלט", gender: "m" },
    email: { label: "כתובת אימייל", gender: "f" },
    url: { label: "כתובת רשת", gender: "f" },
    emoji: { label: "אימוג'י", gender: "m" },
    uuid: { label: "UUID", gender: "m" },
    uuidv4: { label: "UUIDv4", gender: "m" },
    uuidv6: { label: "UUIDv6", gender: "m" },
    nanoid: { label: "nanoid", gender: "m" },
    guid: { label: "GUID", gender: "m" },
    cuid: { label: "cuid", gender: "m" },
    cuid2: { label: "cuid2", gender: "m" },
    ulid: { label: "ULID", gender: "m" },
    xid: { label: "XID", gender: "m" },
    ksuid: { label: "KSUID", gender: "m" },
    datetime: { label: "תאריך וזמן ISO", gender: "m" },
    date: { label: "תאריך ISO", gender: "m" },
    time: { label: "זמן ISO", gender: "m" },
    duration: { label: "משך זמן ISO", gender: "m" },
    ipv4: { label: "כתובת IPv4", gender: "f" },
    ipv6: { label: "כתובת IPv6", gender: "f" },
    mac: { label: "כתובת MAC", gender: "f" },
    cidrv4: { label: "טווח IPv4", gender: "m" },
    cidrv6: { label: "טווח IPv6", gender: "m" },
    base64: { label: "מחרוזת בבסיס 64", gender: "f" },
    base64url: { label: "מחרוזת בבסיס 64 לכתובות רשת", gender: "f" },
    json_string: { label: "מחרוזת JSON", gender: "f" },
    e164: { label: "מספר E.164", gender: "m" },
    credit_card: { label: "מספר כרטיס אשראי", gender: "m" },
    currency_code: { label: "קוד מטבע", gender: "m" },
    iban: { label: "IBAN", gender: "m" },
    jwt: { label: "JWT", gender: "m" },
    template_literal: { label: "קלט", gender: "m" },
    ends_with: { label: "קלט", gender: "m" },
    includes: { label: "קלט", gender: "m" },
    lowercase: { label: "קלט", gender: "m" },
    starts_with: { label: "קלט", gender: "m" },
    uppercase: { label: "קלט", gender: "m" }
  }, TypeDictionary = {
    nan: "NaN"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expectedKey = issue3.expected, expected2 = TypeDictionary[expectedKey ?? ""] ?? typeLabel(expectedKey), receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? TypeNames[receivedType]?.label ?? receivedType;
        return /^[A-Z]/.test(issue3.expected) ? `קלט לא תקין: צריך להיות instanceof ${issue3.expected}, התקבל ${received}` : `קלט לא תקין: צריך להיות ${expected2}, התקבל ${received}`;
      }
      case "invalid_value": {
        if (issue3.values.length === 1)
          return `ערך לא תקין: הערך חייב להיות ${stringifyPrimitive(issue3.values[0])}`;
        let stringified = issue3.values.map((v) => stringifyPrimitive(v));
        if (issue3.values.length === 2)
          return `ערך לא תקין: האפשרויות המתאימות הן ${stringified[0]} או ${stringified[1]}`;
        let lastValue = stringified[stringified.length - 1];
        return `ערך לא תקין: האפשרויות המתאימות הן ${stringified.slice(0, -1).join(", ")} או ${lastValue}`;
      }
      case "too_big": {
        let sizing = getSizing(issue3.origin), subject = withDefinite(issue3.origin ?? "value");
        if (issue3.origin === "string")
          return `${sizing?.longLabel ?? "ארוך"} מדי: ${subject} צריכה להכיל ${issue3.maximum.toString()} ${sizing?.unit ?? ""} ${issue3.inclusive ? "או פחות" : "לכל היותר"}`.trim();
        if (issue3.origin === "number") {
          let comparison = issue3.inclusive ? `קטן או שווה ל-${issue3.maximum}` : `קטן מ-${issue3.maximum}`;
          return `גדול מדי: ${subject} צריך להיות ${comparison}`;
        }
        if (issue3.origin === "array" || issue3.origin === "set") {
          let verb = issue3.origin === "set" ? "צריכה" : "צריך", comparison = issue3.inclusive ? `${issue3.maximum} ${sizing?.unit ?? ""} או פחות` : `פחות מ-${issue3.maximum} ${sizing?.unit ?? ""}`;
          return `גדול מדי: ${subject} ${verb} להכיל ${comparison}`.trim();
        }
        let adj = issue3.inclusive ? "<=" : "<", be = verbFor(issue3.origin ?? "value");
        return sizing?.unit ? `${sizing.longLabel} מדי: ${subject} ${be} ${adj}${issue3.maximum.toString()} ${sizing.unit}` : `${sizing?.longLabel ?? "גדול"} מדי: ${subject} ${be} ${adj}${issue3.maximum.toString()}`;
      }
      case "too_small": {
        let sizing = getSizing(issue3.origin), subject = withDefinite(issue3.origin ?? "value");
        if (issue3.origin === "string")
          return `${sizing?.shortLabel ?? "קצר"} מדי: ${subject} צריכה להכיל ${issue3.minimum.toString()} ${sizing?.unit ?? ""} ${issue3.inclusive ? "או יותר" : "לפחות"}`.trim();
        if (issue3.origin === "number") {
          let comparison = issue3.inclusive ? `גדול או שווה ל-${issue3.minimum}` : `גדול מ-${issue3.minimum}`;
          return `קטן מדי: ${subject} צריך להיות ${comparison}`;
        }
        if (issue3.origin === "array" || issue3.origin === "set") {
          let verb = issue3.origin === "set" ? "צריכה" : "צריך";
          if (issue3.minimum === 1 && issue3.inclusive) {
            let singularPhrase = (issue3.origin === "set", "לפחות פריט אחד");
            return `קטן מדי: ${subject} ${verb} להכיל ${singularPhrase}`;
          }
          let comparison = issue3.inclusive ? `${issue3.minimum} ${sizing?.unit ?? ""} או יותר` : `יותר מ-${issue3.minimum} ${sizing?.unit ?? ""}`;
          return `קטן מדי: ${subject} ${verb} להכיל ${comparison}`.trim();
        }
        let adj = issue3.inclusive ? ">=" : ">", be = verbFor(issue3.origin ?? "value");
        return sizing?.unit ? `${sizing.shortLabel} מדי: ${subject} ${be} ${adj}${issue3.minimum.toString()} ${sizing.unit}` : `${sizing?.shortLabel ?? "קטן"} מדי: ${subject} ${be} ${adj}${issue3.minimum.toString()}`;
      }
      case "invalid_format": {
        let _issue = issue3;
        if (_issue.format === "starts_with")
          return `המחרוזת חייבת להתחיל ב "${_issue.prefix}"`;
        if (_issue.format === "ends_with")
          return `המחרוזת חייבת להסתיים ב "${_issue.suffix}"`;
        if (_issue.format === "includes")
          return `המחרוזת חייבת לכלול "${_issue.includes}"`;
        if (_issue.format === "regex")
          return `המחרוזת חייבת להתאים לתבנית ${_issue.pattern}`;
        let nounEntry = FormatDictionary[_issue.format], noun = nounEntry?.label ?? _issue.format, adjective = (nounEntry?.gender ?? "m") === "f" ? "תקינה" : "תקין";
        return `${noun} לא ${adjective}`;
      }
      case "not_multiple_of":
        return `מספר לא תקין: חייב להיות מכפלה של ${issue3.divisor}`;
      case "unrecognized_keys":
        return `מפתח${issue3.keys.length > 1 ? "ות" : ""} לא מזוה${issue3.keys.length > 1 ? "ים" : "ה"}: ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return "שדה לא תקין באובייקט";
      case "invalid_union":
        return "קלט לא תקין";
      case "invalid_element":
        return `ערך לא תקין ב${withDefinite(issue3.origin ?? "array")}`;
      default:
        return "קלט לא תקין";
    }
  };
};
function he_default() {
  return {
    localeError: error20()
  };
}

// node_modules/zod/v4/locales/hi.js
var error21 = () => {
  let Sizable = {
    string: { unit: "अक्षर", verb: "रखने के लिए" },
    file: { unit: "बाइट्स", verb: "रखने के लिए" },
    array: { unit: "तत्व", verb: "रखने के लिए" },
    set: { unit: "तत्व", verb: "रखने के लिए" },
    map: { unit: "प्रविष्टियाँ", verb: "रखने के लिए" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "इनपुट",
    email: "ईमेल पता",
    url: "URL",
    emoji: "इमोजी",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO तिथि और समय",
    date: "ISO तिथि",
    time: "ISO समय",
    duration: "ISO अवधि",
    ipv4: "IPv4 पता",
    ipv6: "IPv6 पता",
    mac: "MAC पता",
    cidrv4: "IPv4 श्रेणी",
    cidrv6: "IPv6 श्रेणी",
    base64: "Base64-एन्कोडेड स्ट्रिंग",
    base64url: "Base64URL-एन्कोडेड स्ट्रिंग",
    json_string: "JSON स्ट्रिंग",
    e164: "E.164 संख्या",
    credit_card: "क्रेडिट कार्ड संख्या",
    currency_code: "मुद्रा कोड",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "इनपुट"
  }, TypeDictionary = {
    nan: "NaN"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return `अमान्य इनपुट: अपेक्षित ${expected2}, प्राप्त ${received}`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `अमान्य इनपुट: अपेक्षित ${stringifyPrimitive(issue3.values[0])}` : `अमान्य विकल्प: अपेक्षित मानों में से एक ${joinValues(issue3.values, "|")}`;
      case "too_big": {
        let adj = issue3.inclusive ? "<=" : "<", sizing = getSizing(issue3.origin);
        return sizing ? `बहुत बड़ा: अपेक्षित था कि ${issue3.origin ?? "मान"} में ${adj}${issue3.maximum} ${sizing.unit} हों` : `बहुत बड़ा: अपेक्षित था कि ${issue3.origin ?? "मान"} ${adj}${issue3.maximum} हो`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? ">=" : ">", sizing = getSizing(issue3.origin);
        return sizing ? `बहुत छोटा: अपेक्षित था कि ${issue3.origin} में ${adj}${issue3.minimum} ${sizing.unit} हों` : `बहुत छोटा: अपेक्षित था कि ${issue3.origin} ${adj}${issue3.minimum} हो`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `अमान्य स्ट्रिंग: "${_issue.prefix}" से शुरू होना चाहिए` : _issue.format === "ends_with" ? `अमान्य स्ट्रिंग: "${_issue.suffix}" पर समाप्त होना चाहिए` : _issue.format === "includes" ? `अमान्य स्ट्रिंग: इसमें "${_issue.includes}" शामिल होना चाहिए` : _issue.format === "regex" ? `अमान्य स्ट्रिंग: पैटर्न ${_issue.pattern} से मेल खाना चाहिए` : `अमान्य ${FormatDictionary[_issue.format] ?? issue3.format}`;
      }
      case "not_multiple_of":
        return `अमान्य संख्या: यह ${issue3.divisor} का गुणज होना चाहिए`;
      case "unrecognized_keys":
        return `अपरिचित कुंजी${issue3.keys.length > 1 ? "याँ" : ""}: ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return `अमान्य कुंजी: ${issue3.origin} में`;
      case "invalid_union":
        return issue3.options && Array.isArray(issue3.options) && issue3.options.length > 0 ? `अमान्य डिस्क्रिमिनेटर मान: अपेक्षित ${issue3.options.map((o) => `'${o}'`).join(" | ")}` : "अमान्य इनपुट";
      case "invalid_element":
        return `अमान्य मान: ${issue3.origin} में`;
      default:
        return "अमान्य इनपुट";
    }
  };
};
function hi_default() {
  return {
    localeError: error21()
  };
}

// node_modules/zod/v4/locales/hr.js
var error22 = () => {
  let Sizable = {
    string: { unit: "znakova", verb: "imati" },
    file: { unit: "bajtova", verb: "imati" },
    array: { unit: "stavki", verb: "imati" },
    set: { unit: "stavki", verb: "imati" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "unos",
    email: "email adresa",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO datum i vrijeme",
    date: "ISO datum",
    time: "ISO vrijeme",
    duration: "ISO trajanje",
    ipv4: "IPv4 adresa",
    ipv6: "IPv6 adresa",
    mac: "MAC adresa",
    cidrv4: "IPv4 raspon",
    cidrv6: "IPv6 raspon",
    base64: "base64 kodirani tekst",
    base64url: "base64url kodirani tekst",
    json_string: "JSON tekst",
    e164: "E.164 broj",
    credit_card: "broj kreditne kartice",
    currency_code: "kod valute",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "unos"
  }, TypeDictionary = {
    nan: "NaN",
    string: "tekst",
    number: "broj",
    boolean: "boolean",
    array: "niz",
    object: "objekt",
    set: "skup",
    file: "datoteka",
    date: "datum",
    bigint: "bigint",
    symbol: "simbol",
    undefined: "undefined",
    null: "null",
    function: "funkcija",
    map: "mapa"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return /^[A-Z]/.test(issue3.expected) ? `Neispravan unos: očekuje se instanceof ${issue3.expected}, a primljeno je ${received}` : `Neispravan unos: očekuje se ${expected2}, a primljeno je ${received}`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `Neispravna vrijednost: očekivano ${stringifyPrimitive(issue3.values[0])}` : `Neispravna opcija: očekivano jedno od ${joinValues(issue3.values, "|")}`;
      case "too_big": {
        let adj = issue3.inclusive ? "<=" : "<", sizing = getSizing(issue3.origin), origin = TypeDictionary[issue3.origin] ?? issue3.origin;
        return sizing ? `Preveliko: očekivano da ${origin ?? "vrijednost"} ima ${adj}${issue3.maximum.toString()} ${sizing.unit ?? "elemenata"}` : `Preveliko: očekivano da ${origin ?? "vrijednost"} bude ${adj}${issue3.maximum.toString()}`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? ">=" : ">", sizing = getSizing(issue3.origin), origin = TypeDictionary[issue3.origin] ?? issue3.origin;
        return sizing ? `Premalo: očekivano da ${origin} ima ${adj}${issue3.minimum.toString()} ${sizing.unit}` : `Premalo: očekivano da ${origin} bude ${adj}${issue3.minimum.toString()}`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `Neispravan tekst: mora započinjati s "${_issue.prefix}"` : _issue.format === "ends_with" ? `Neispravan tekst: mora završavati s "${_issue.suffix}"` : _issue.format === "includes" ? `Neispravan tekst: mora sadržavati "${_issue.includes}"` : _issue.format === "regex" ? `Neispravan tekst: mora odgovarati uzorku ${_issue.pattern}` : `Neispravna ${FormatDictionary[_issue.format] ?? issue3.format}`;
      }
      case "not_multiple_of":
        return `Neispravan broj: mora biti višekratnik od ${issue3.divisor}`;
      case "unrecognized_keys":
        return `Neprepoznat${issue3.keys.length > 1 ? "i ključevi" : " ključ"}: ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return `Neispravan ključ u ${TypeDictionary[issue3.origin] ?? issue3.origin}`;
      case "invalid_union":
        return "Neispravan unos";
      case "invalid_element":
        return `Neispravna vrijednost u ${TypeDictionary[issue3.origin] ?? issue3.origin}`;
      default:
        return "Neispravan unos";
    }
  };
};
function hr_default() {
  return {
    localeError: error22()
  };
}

// node_modules/zod/v4/locales/hu.js
var error23 = () => {
  let Sizable = {
    string: { unit: "karakter", verb: "legyen" },
    file: { unit: "byte", verb: "legyen" },
    array: { unit: "elem", verb: "legyen" },
    set: { unit: "elem", verb: "legyen" },
    map: { unit: "elem", verb: "legyen" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "bemenet",
    email: "email cím",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO időbélyeg",
    date: "ISO dátum",
    time: "ISO idő",
    duration: "ISO időintervallum",
    ipv4: "IPv4 cím",
    ipv6: "IPv6 cím",
    mac: "MAC cím",
    cidrv4: "IPv4 tartomány",
    cidrv6: "IPv6 tartomány",
    base64: "base64-kódolt string",
    base64url: "base64url-kódolt string",
    json_string: "JSON string",
    e164: "E.164 szám",
    credit_card: "hitelkártyaszám",
    currency_code: "pénznemkód",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "bemenet"
  }, TypeDictionary = {
    nan: "NaN",
    number: "szám",
    array: "tömb"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return /^[A-Z]/.test(issue3.expected) ? `Érvénytelen bemenet: a várt érték instanceof ${issue3.expected}, a kapott érték ${received}` : `Érvénytelen bemenet: a várt érték ${expected2}, a kapott érték ${received}`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `Érvénytelen bemenet: a várt érték ${stringifyPrimitive(issue3.values[0])}` : `Érvénytelen opció: valamelyik érték várt ${joinValues(issue3.values, "|")}`;
      case "too_big": {
        let adj = issue3.inclusive ? "<=" : "<", sizing = getSizing(issue3.origin);
        return sizing ? `Túl nagy: ${issue3.origin ?? "érték"} mérete túl nagy ${adj}${issue3.maximum.toString()} ${sizing.unit ?? "elem"}` : `Túl nagy: a bemeneti érték ${issue3.origin ?? "érték"} túl nagy: ${adj}${issue3.maximum.toString()}`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? ">=" : ">", sizing = getSizing(issue3.origin);
        return sizing ? `Túl kicsi: a bemeneti érték ${issue3.origin} mérete túl kicsi ${adj}${issue3.minimum.toString()} ${sizing.unit}` : `Túl kicsi: a bemeneti érték ${issue3.origin} túl kicsi ${adj}${issue3.minimum.toString()}`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `Érvénytelen string: "${_issue.prefix}" értékkel kell kezdődnie` : _issue.format === "ends_with" ? `Érvénytelen string: "${_issue.suffix}" értékkel kell végződnie` : _issue.format === "includes" ? `Érvénytelen string: "${_issue.includes}" értéket kell tartalmaznia` : _issue.format === "regex" ? `Érvénytelen string: ${_issue.pattern} mintának kell megfelelnie` : `Érvénytelen ${FormatDictionary[_issue.format] ?? issue3.format}`;
      }
      case "not_multiple_of":
        return `Érvénytelen szám: ${issue3.divisor} többszörösének kell lennie`;
      case "unrecognized_keys":
        return `Ismeretlen kulcs${issue3.keys.length > 1 ? "s" : ""}: ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return `Érvénytelen kulcs ${issue3.origin}`;
      case "invalid_union":
        return "Érvénytelen bemenet";
      case "invalid_element":
        return `Érvénytelen érték: ${issue3.origin}`;
      default:
        return "Érvénytelen bemenet";
    }
  };
};
function hu_default() {
  return {
    localeError: error23()
  };
}

// node_modules/zod/v4/locales/hy.js
function getArmenianPlural(count2, one, many) {
  return Math.abs(count2) === 1 ? one : many;
}
function withDefiniteArticle(word) {
  if (!word)
    return "";
  let vowels = ["ա", "ե", "ը", "ի", "ո", "ու", "օ"], lastChar = word[word.length - 1];
  return word + (vowels.includes(lastChar) ? "ն" : "ը");
}
var error24 = () => {
  let Sizable = {
    string: {
      unit: {
        one: "նշան",
        many: "նշաններ"
      },
      verb: "ունենալ"
    },
    file: {
      unit: {
        one: "բայթ",
        many: "բայթեր"
      },
      verb: "ունենալ"
    },
    array: {
      unit: {
        one: "տարր",
        many: "տարրեր"
      },
      verb: "ունենալ"
    },
    set: {
      unit: {
        one: "տարր",
        many: "տարրեր"
      },
      verb: "ունենալ"
    },
    map: {
      unit: {
        one: "տարր",
        many: "տարրեր"
      },
      verb: "ունենալ"
    }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "մուտք",
    email: "էլ. հասցե",
    url: "URL",
    emoji: "էմոջի",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO ամսաթիվ և ժամ",
    date: "ISO ամսաթիվ",
    time: "ISO ժամ",
    duration: "ISO տևողություն",
    ipv4: "IPv4 հասցե",
    ipv6: "IPv6 հասցե",
    mac: "MAC հասցե",
    cidrv4: "IPv4 միջակայք",
    cidrv6: "IPv6 միջակայք",
    base64: "base64 ձևաչափով տող",
    base64url: "base64url ձևաչափով տող",
    json_string: "JSON տող",
    e164: "E.164 համար",
    credit_card: "կրեդիտ քարտի համար",
    currency_code: "արժույթի կոդ",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "մուտք"
  }, TypeDictionary = {
    nan: "NaN",
    number: "թիվ",
    array: "զանգված"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return /^[A-Z]/.test(issue3.expected) ? `Սխալ մուտքագրում․ սպասվում էր instanceof ${issue3.expected}, ստացվել է ${received}` : `Սխալ մուտքագրում․ սպասվում էր ${expected2}, ստացվել է ${received}`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `Սխալ մուտքագրում․ սպասվում էր ${stringifyPrimitive(issue3.values[1])}` : `Սխալ տարբերակ․ սպասվում էր հետևյալներից մեկը՝ ${joinValues(issue3.values, "|")}`;
      case "too_big": {
        let adj = issue3.inclusive ? "<=" : "<", sizing = getSizing(issue3.origin);
        if (sizing) {
          let maxValue = Number(issue3.maximum), unit = getArmenianPlural(maxValue, sizing.unit.one, sizing.unit.many);
          return `Չափազանց մեծ արժեք․ սպասվում է, որ ${withDefiniteArticle(issue3.origin ?? "արժեք")} կունենա ${adj}${issue3.maximum.toString()} ${unit}`;
        }
        return `Չափազանց մեծ արժեք․ սպասվում է, որ ${withDefiniteArticle(issue3.origin ?? "արժեք")} լինի ${adj}${issue3.maximum.toString()}`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? ">=" : ">", sizing = getSizing(issue3.origin);
        if (sizing) {
          let minValue = Number(issue3.minimum), unit = getArmenianPlural(minValue, sizing.unit.one, sizing.unit.many);
          return `Չափազանց փոքր արժեք․ սպասվում է, որ ${withDefiniteArticle(issue3.origin)} կունենա ${adj}${issue3.minimum.toString()} ${unit}`;
        }
        return `Չափազանց փոքր արժեք․ սպասվում է, որ ${withDefiniteArticle(issue3.origin)} լինի ${adj}${issue3.minimum.toString()}`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `Սխալ տող․ պետք է սկսվի "${_issue.prefix}"-ով` : _issue.format === "ends_with" ? `Սխալ տող․ պետք է ավարտվի "${_issue.suffix}"-ով` : _issue.format === "includes" ? `Սխալ տող․ պետք է պարունակի "${_issue.includes}"` : _issue.format === "regex" ? `Սխալ տող․ պետք է համապատասխանի ${_issue.pattern} ձևաչափին` : `Սխալ ${FormatDictionary[_issue.format] ?? issue3.format}`;
      }
      case "not_multiple_of":
        return `Սխալ թիվ․ պետք է բազմապատիկ լինի ${issue3.divisor}-ի`;
      case "unrecognized_keys":
        return `Չճանաչված բանալի${issue3.keys.length > 1 ? "ներ" : ""}. ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return `Սխալ բանալի ${withDefiniteArticle(issue3.origin)}-ում`;
      case "invalid_union":
        return "Սխալ մուտքագրում";
      case "invalid_element":
        return `Սխալ արժեք ${withDefiniteArticle(issue3.origin)}-ում`;
      default:
        return "Սխալ մուտքագրում";
    }
  };
};
function hy_default() {
  return {
    localeError: error24()
  };
}

// node_modules/zod/v4/locales/id.js
var error25 = () => {
  let Sizable = {
    string: { unit: "karakter", verb: "memiliki" },
    file: { unit: "byte", verb: "memiliki" },
    array: { unit: "item", verb: "memiliki" },
    set: { unit: "item", verb: "memiliki" },
    map: { unit: "item", verb: "memiliki" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "input",
    email: "alamat email",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "tanggal dan waktu format ISO",
    date: "tanggal format ISO",
    time: "jam format ISO",
    duration: "durasi format ISO",
    ipv4: "alamat IPv4",
    ipv6: "alamat IPv6",
    mac: "alamat MAC",
    cidrv4: "rentang alamat IPv4",
    cidrv6: "rentang alamat IPv6",
    base64: "string dengan enkode base64",
    base64url: "string dengan enkode base64url",
    json_string: "string JSON",
    e164: "angka E.164",
    credit_card: "nomor kartu kredit",
    currency_code: "kode mata uang",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "input"
  }, TypeDictionary = {
    nan: "NaN"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return /^[A-Z]/.test(issue3.expected) ? `Input tidak valid: diharapkan instanceof ${issue3.expected}, diterima ${received}` : `Input tidak valid: diharapkan ${expected2}, diterima ${received}`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `Input tidak valid: diharapkan ${stringifyPrimitive(issue3.values[0])}` : `Pilihan tidak valid: diharapkan salah satu dari ${joinValues(issue3.values, "|")}`;
      case "too_big": {
        let adj = issue3.inclusive ? "<=" : "<", sizing = getSizing(issue3.origin);
        return sizing ? `Terlalu besar: diharapkan ${issue3.origin ?? "value"} memiliki ${adj}${issue3.maximum.toString()} ${sizing.unit ?? "elemen"}` : `Terlalu besar: diharapkan ${issue3.origin ?? "value"} menjadi ${adj}${issue3.maximum.toString()}`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? ">=" : ">", sizing = getSizing(issue3.origin);
        return sizing ? `Terlalu kecil: diharapkan ${issue3.origin} memiliki ${adj}${issue3.minimum.toString()} ${sizing.unit}` : `Terlalu kecil: diharapkan ${issue3.origin} menjadi ${adj}${issue3.minimum.toString()}`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `String tidak valid: harus dimulai dengan "${_issue.prefix}"` : _issue.format === "ends_with" ? `String tidak valid: harus berakhir dengan "${_issue.suffix}"` : _issue.format === "includes" ? `String tidak valid: harus menyertakan "${_issue.includes}"` : _issue.format === "regex" ? `String tidak valid: harus sesuai pola ${_issue.pattern}` : `${FormatDictionary[_issue.format] ?? issue3.format} tidak valid`;
      }
      case "not_multiple_of":
        return `Angka tidak valid: harus kelipatan dari ${issue3.divisor}`;
      case "unrecognized_keys":
        return `Kunci tidak dikenali ${issue3.keys.length > 1 ? "s" : ""}: ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return `Kunci tidak valid di ${issue3.origin}`;
      case "invalid_union":
        return "Input tidak valid";
      case "invalid_element":
        return `Nilai tidak valid di ${issue3.origin}`;
      default:
        return "Input tidak valid";
    }
  };
};
function id_default() {
  return {
    localeError: error25()
  };
}

// node_modules/zod/v4/locales/is.js
var error26 = () => {
  let Sizable = {
    string: { unit: "stafi", verb: "að hafa" },
    file: { unit: "bæti", verb: "að hafa" },
    array: { unit: "hluti", verb: "að hafa" },
    set: { unit: "hluti", verb: "að hafa" },
    map: { unit: "hluti", verb: "að hafa" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "gildi",
    email: "netfang",
    url: "vefslóð",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO dagsetning og tími",
    date: "ISO dagsetning",
    time: "ISO tími",
    duration: "ISO tímalengd",
    ipv4: "IPv4 address",
    ipv6: "IPv6 address",
    mac: "MAC address",
    cidrv4: "IPv4 range",
    cidrv6: "IPv6 range",
    base64: "base64-encoded strengur",
    base64url: "base64url-encoded strengur",
    json_string: "JSON strengur",
    e164: "E.164 tölugildi",
    credit_card: "kreditkortanúmer",
    currency_code: "gjaldmiðilskóði",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "gildi"
  }, TypeDictionary = {
    nan: "NaN",
    number: "númer",
    array: "fylki"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return /^[A-Z]/.test(issue3.expected) ? `Rangt gildi: Þú slóst inn ${received} þar sem á að vera instanceof ${issue3.expected}` : `Rangt gildi: Þú slóst inn ${received} þar sem á að vera ${expected2}`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `Rangt gildi: gert ráð fyrir ${stringifyPrimitive(issue3.values[0])}` : `Ógilt val: má vera eitt af eftirfarandi ${joinValues(issue3.values, "|")}`;
      case "too_big": {
        let adj = issue3.inclusive ? "<=" : "<", sizing = getSizing(issue3.origin);
        return sizing ? `Of stórt: gert er ráð fyrir að ${issue3.origin ?? "gildi"} hafi ${adj}${issue3.maximum.toString()} ${sizing.unit ?? "hluti"}` : `Of stórt: gert er ráð fyrir að ${issue3.origin ?? "gildi"} sé ${adj}${issue3.maximum.toString()}`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? ">=" : ">", sizing = getSizing(issue3.origin);
        return sizing ? `Of lítið: gert er ráð fyrir að ${issue3.origin} hafi ${adj}${issue3.minimum.toString()} ${sizing.unit}` : `Of lítið: gert er ráð fyrir að ${issue3.origin} sé ${adj}${issue3.minimum.toString()}`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `Ógildur strengur: verður að byrja á "${_issue.prefix}"` : _issue.format === "ends_with" ? `Ógildur strengur: verður að enda á "${_issue.suffix}"` : _issue.format === "includes" ? `Ógildur strengur: verður að innihalda "${_issue.includes}"` : _issue.format === "regex" ? `Ógildur strengur: verður að fylgja mynstri ${_issue.pattern}` : `Rangt ${FormatDictionary[_issue.format] ?? issue3.format}`;
      }
      case "not_multiple_of":
        return `Röng tala: verður að vera margfeldi af ${issue3.divisor}`;
      case "unrecognized_keys":
        return `Óþekkt ${issue3.keys.length > 1 ? "ir lyklar" : "ur lykill"}: ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return `Rangur lykill í ${issue3.origin}`;
      case "invalid_union":
        return "Rangt gildi";
      case "invalid_element":
        return `Rangt gildi í ${issue3.origin}`;
      default:
        return "Rangt gildi";
    }
  };
};
function is_default() {
  return {
    localeError: error26()
  };
}

// node_modules/zod/v4/locales/it.js
var error27 = () => {
  let Sizable = {
    string: { unit: "caratteri", verb: "avere" },
    file: { unit: "byte", verb: "avere" },
    array: { unit: "elementi", verb: "avere" },
    set: { unit: "elementi", verb: "avere" },
    map: { unit: "elementi", verb: "avere" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "input",
    email: "indirizzo email",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "data e ora ISO",
    date: "data ISO",
    time: "ora ISO",
    duration: "durata ISO",
    ipv4: "indirizzo IPv4",
    ipv6: "indirizzo IPv6",
    mac: "indirizzo MAC",
    cidrv4: "intervallo IPv4",
    cidrv6: "intervallo IPv6",
    base64: "stringa codificata in base64",
    base64url: "URL codificata in base64",
    json_string: "stringa JSON",
    e164: "numero E.164",
    credit_card: "numero di carta di credito",
    currency_code: "codice valuta",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "input"
  }, TypeDictionary = {
    nan: "NaN",
    number: "numero",
    array: "vettore"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return /^[A-Z]/.test(issue3.expected) ? `Input non valido: atteso instanceof ${issue3.expected}, ricevuto ${received}` : `Input non valido: atteso ${expected2}, ricevuto ${received}`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `Input non valido: atteso ${stringifyPrimitive(issue3.values[0])}` : `Opzione non valida: atteso uno tra ${joinValues(issue3.values, "|")}`;
      case "too_big": {
        let adj = issue3.inclusive ? "<=" : "<", sizing = getSizing(issue3.origin);
        return sizing ? `Troppo grande: ${issue3.origin ?? "valore"} deve avere ${adj}${issue3.maximum.toString()} ${sizing.unit ?? "elementi"}` : `Troppo grande: ${issue3.origin ?? "valore"} deve essere ${adj}${issue3.maximum.toString()}`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? ">=" : ">", sizing = getSizing(issue3.origin);
        return sizing ? `Troppo piccolo: ${issue3.origin} deve avere ${adj}${issue3.minimum.toString()} ${sizing.unit}` : `Troppo piccolo: ${issue3.origin} deve essere ${adj}${issue3.minimum.toString()}`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `Stringa non valida: deve iniziare con "${_issue.prefix}"` : _issue.format === "ends_with" ? `Stringa non valida: deve terminare con "${_issue.suffix}"` : _issue.format === "includes" ? `Stringa non valida: deve includere "${_issue.includes}"` : _issue.format === "regex" ? `Stringa non valida: deve corrispondere al pattern ${_issue.pattern}` : `Input non valido: ${FormatDictionary[_issue.format] ?? issue3.format}`;
      }
      case "not_multiple_of":
        return `Numero non valido: deve essere un multiplo di ${issue3.divisor}`;
      case "unrecognized_keys":
        return `Chiav${issue3.keys.length > 1 ? "i" : "e"} non riconosciut${issue3.keys.length > 1 ? "e" : "a"}: ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return `Chiave non valida in ${issue3.origin}`;
      case "invalid_union":
        return "Input non valido";
      case "invalid_element":
        return `Valore non valido in ${issue3.origin}`;
      default:
        return "Input non valido";
    }
  };
};
function it_default() {
  return {
    localeError: error27()
  };
}

// node_modules/zod/v4/locales/ja.js
var error28 = () => {
  let Sizable = {
    string: { unit: "文字", verb: "である" },
    file: { unit: "バイト", verb: "である" },
    array: { unit: "要素", verb: "である" },
    set: { unit: "要素", verb: "である" },
    map: { unit: "要素", verb: "である" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "入力値",
    email: "メールアドレス",
    url: "URL",
    emoji: "絵文字",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO日時",
    date: "ISO日付",
    time: "ISO時刻",
    duration: "ISO期間",
    ipv4: "IPv4アドレス",
    ipv6: "IPv6アドレス",
    mac: "MACアドレス",
    cidrv4: "IPv4範囲",
    cidrv6: "IPv6範囲",
    base64: "base64エンコード文字列",
    base64url: "base64urlエンコード文字列",
    json_string: "JSON文字列",
    e164: "E.164番号",
    credit_card: "クレジットカード番号",
    currency_code: "通貨コード",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "入力値"
  }, TypeDictionary = {
    nan: "NaN",
    number: "数値",
    array: "配列"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return /^[A-Z]/.test(issue3.expected) ? `無効な入力: instanceof ${issue3.expected}が期待されましたが、${received}が入力されました` : `無効な入力: ${expected2}が期待されましたが、${received}が入力されました`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `無効な入力: ${stringifyPrimitive(issue3.values[0])}が期待されました` : `無効な選択: ${joinValues(issue3.values, "、")}のいずれかである必要があります`;
      case "too_big": {
        let adj = issue3.inclusive ? "以下である" : "より小さい", sizing = getSizing(issue3.origin);
        return sizing ? `大きすぎる値: ${issue3.origin ?? "値"}は${issue3.maximum.toString()}${sizing.unit ?? "要素"}${adj}必要があります` : `大きすぎる値: ${issue3.origin ?? "値"}は${issue3.maximum.toString()}${adj}必要があります`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? "以上である" : "より大きい", sizing = getSizing(issue3.origin);
        return sizing ? `小さすぎる値: ${issue3.origin}は${issue3.minimum.toString()}${sizing.unit}${adj}必要があります` : `小さすぎる値: ${issue3.origin}は${issue3.minimum.toString()}${adj}必要があります`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `無効な文字列: "${_issue.prefix}"で始まる必要があります` : _issue.format === "ends_with" ? `無効な文字列: "${_issue.suffix}"で終わる必要があります` : _issue.format === "includes" ? `無効な文字列: "${_issue.includes}"を含む必要があります` : _issue.format === "regex" ? `無効な文字列: パターン${_issue.pattern}に一致する必要があります` : `無効な${FormatDictionary[_issue.format] ?? issue3.format}`;
      }
      case "not_multiple_of":
        return `無効な数値: ${issue3.divisor}の倍数である必要があります`;
      case "unrecognized_keys":
        return `認識されていないキー${issue3.keys.length > 1 ? "群" : ""}: ${joinValues(issue3.keys, "、")}`;
      case "invalid_key":
        return `${issue3.origin}内の無効なキー`;
      case "invalid_union":
        return "無効な入力";
      case "invalid_element":
        return `${issue3.origin}内の無効な値`;
      default:
        return "無効な入力";
    }
  };
};
function ja_default() {
  return {
    localeError: error28()
  };
}

// node_modules/zod/v4/locales/ka.js
var error29 = () => {
  let Sizable = {
    string: { unit: "სიმბოლო", verb: "უნდა შეიცავდეს" },
    file: { unit: "ბაიტი", verb: "უნდა შეიცავდეს" },
    array: { unit: "ელემენტი", verb: "უნდა შეიცავდეს" },
    set: { unit: "ელემენტი", verb: "უნდა შეიცავდეს" },
    map: { unit: "ელემენტი", verb: "უნდა შეიცავდეს" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "შეყვანა",
    email: "ელ-ფოსტის მისამართი",
    url: "URL",
    emoji: "ემოჯი",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "თარიღი-დრო",
    date: "თარიღი",
    time: "დრო",
    duration: "ხანგრძლივობა",
    ipv4: "IPv4 მისამართი",
    ipv6: "IPv6 მისამართი",
    mac: "MAC მისამართი",
    cidrv4: "IPv4 დიაპაზონი",
    cidrv6: "IPv6 დიაპაზონი",
    base64: "base64-კოდირებული ველი",
    base64url: "base64url-კოდირებული ველი",
    json_string: "JSON ველი",
    e164: "E.164 ნომერი",
    credit_card: "საკრედიტო ბარათის ნომერი",
    currency_code: "ვალუტის კოდი",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "შეყვანა"
  }, TypeDictionary = {
    nan: "NaN",
    number: "რიცხვი",
    string: "ველი",
    boolean: "ბულეანი",
    function: "ფუნქცია",
    array: "მასივი"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return /^[A-Z]/.test(issue3.expected) ? `არასწორი შეყვანა: მოსალოდნელი instanceof ${issue3.expected}, მიღებული ${received}` : `არასწორი შეყვანა: მოსალოდნელი ${expected2}, მიღებული ${received}`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `არასწორი შეყვანა: მოსალოდნელი ${stringifyPrimitive(issue3.values[0])}` : `არასწორი ვარიანტი: მოსალოდნელია ერთ-ერთი ${joinValues(issue3.values, "|")}-დან`;
      case "too_big": {
        let adj = issue3.inclusive ? "<=" : "<", sizing = getSizing(issue3.origin);
        return sizing ? `ზედმეტად დიდი: მოსალოდნელი ${issue3.origin ?? "მნიშვნელობა"} ${sizing.verb} ${adj}${issue3.maximum.toString()} ${sizing.unit}` : `ზედმეტად დიდი: მოსალოდნელი ${issue3.origin ?? "მნიშვნელობა"} იყოს ${adj}${issue3.maximum.toString()}`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? ">=" : ">", sizing = getSizing(issue3.origin);
        return sizing ? `ზედმეტად პატარა: მოსალოდნელი ${issue3.origin} ${sizing.verb} ${adj}${issue3.minimum.toString()} ${sizing.unit}` : `ზედმეტად პატარა: მოსალოდნელი ${issue3.origin} იყოს ${adj}${issue3.minimum.toString()}`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `არასწორი ველი: უნდა იწყებოდეს "${_issue.prefix}"-ით` : _issue.format === "ends_with" ? `არასწორი ველი: უნდა მთავრდებოდეს "${_issue.suffix}"-ით` : _issue.format === "includes" ? `არასწორი ველი: უნდა შეიცავდეს "${_issue.includes}"-ს` : _issue.format === "regex" ? `არასწორი ველი: უნდა შეესაბამებოდეს შაბლონს ${_issue.pattern}` : `არასწორი ${FormatDictionary[_issue.format] ?? issue3.format}`;
      }
      case "not_multiple_of":
        return `არასწორი რიცხვი: უნდა იყოს ${issue3.divisor}-ის ჯერადი`;
      case "unrecognized_keys":
        return `უცნობი გასაღებ${issue3.keys.length > 1 ? "ები" : "ი"}: ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return `არასწორი გასაღები ${issue3.origin}-ში`;
      case "invalid_union":
        return "არასწორი შეყვანა";
      case "invalid_element":
        return `არასწორი მნიშვნელობა ${issue3.origin}-ში`;
      default:
        return "არასწორი შეყვანა";
    }
  };
};
function ka_default() {
  return {
    localeError: error29()
  };
}

// node_modules/zod/v4/locales/km.js
var error30 = () => {
  let Sizable = {
    string: { unit: "តួអក្សរ", verb: "គួរមាន" },
    file: { unit: "បៃ", verb: "គួរមាន" },
    array: { unit: "ធាតុ", verb: "គួរមាន" },
    set: { unit: "ធាតុ", verb: "គួរមាន" },
    map: { unit: "ធាតុ", verb: "គួរមាន" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "ទិន្នន័យបញ្ចូល",
    email: "អាសយដ្ឋានអ៊ីមែល",
    url: "URL",
    emoji: "សញ្ញាអារម្មណ៍",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "កាលបរិច្ឆេទ និងម៉ោង ISO",
    date: "កាលបរិច្ឆេទ ISO",
    time: "ម៉ោង ISO",
    duration: "រយៈពេល ISO",
    ipv4: "អាសយដ្ឋាន IPv4",
    ipv6: "អាសយដ្ឋាន IPv6",
    mac: "អាសយដ្ឋាន MAC",
    cidrv4: "ដែនអាសយដ្ឋាន IPv4",
    cidrv6: "ដែនអាសយដ្ឋាន IPv6",
    base64: "ខ្សែអក្សរអ៊ិកូដ base64",
    base64url: "ខ្សែអក្សរអ៊ិកូដ base64url",
    json_string: "ខ្សែអក្សរ JSON",
    e164: "លេខ E.164",
    credit_card: "លេខប័ណ្ណឥណទាន",
    currency_code: "កូដរូបិយប័ណ្ណ",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "ទិន្នន័យបញ្ចូល"
  }, TypeDictionary = {
    nan: "NaN",
    number: "លេខ",
    array: "អារេ (Array)",
    null: "គ្មានតម្លៃ (null)"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return /^[A-Z]/.test(issue3.expected) ? `ទិន្នន័យបញ្ចូលមិនត្រឹមត្រូវ៖ ត្រូវការ instanceof ${issue3.expected} ប៉ុន្តែទទួលបាន ${received}` : `ទិន្នន័យបញ្ចូលមិនត្រឹមត្រូវ៖ ត្រូវការ ${expected2} ប៉ុន្តែទទួលបាន ${received}`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `ទិន្នន័យបញ្ចូលមិនត្រឹមត្រូវ៖ ត្រូវការ ${stringifyPrimitive(issue3.values[0])}` : `ជម្រើសមិនត្រឹមត្រូវ៖ ត្រូវជាមួយក្នុងចំណោម ${joinValues(issue3.values, "|")}`;
      case "too_big": {
        let adj = issue3.inclusive ? "<=" : "<", sizing = getSizing(issue3.origin);
        return sizing ? `ធំពេក៖ ត្រូវការ ${issue3.origin ?? "តម្លៃ"} ${adj} ${issue3.maximum.toString()} ${sizing.unit ?? "ធាតុ"}` : `ធំពេក៖ ត្រូវការ ${issue3.origin ?? "តម្លៃ"} ${adj} ${issue3.maximum.toString()}`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? ">=" : ">", sizing = getSizing(issue3.origin);
        return sizing ? `តូចពេក៖ ត្រូវការ ${issue3.origin} ${adj} ${issue3.minimum.toString()} ${sizing.unit}` : `តូចពេក៖ ត្រូវការ ${issue3.origin} ${adj} ${issue3.minimum.toString()}`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `ខ្សែអក្សរមិនត្រឹមត្រូវ៖ ត្រូវចាប់ផ្តើមដោយ "${_issue.prefix}"` : _issue.format === "ends_with" ? `ខ្សែអក្សរមិនត្រឹមត្រូវ៖ ត្រូវបញ្ចប់ដោយ "${_issue.suffix}"` : _issue.format === "includes" ? `ខ្សែអក្សរមិនត្រឹមត្រូវ៖ ត្រូវមាន "${_issue.includes}"` : _issue.format === "regex" ? `ខ្សែអក្សរមិនត្រឹមត្រូវ៖ ត្រូវតែផ្គូផ្គងនឹងទម្រង់ដែលបានកំណត់ ${_issue.pattern}` : `មិនត្រឹមត្រូវ៖ ${FormatDictionary[_issue.format] ?? issue3.format}`;
      }
      case "not_multiple_of":
        return `លេខមិនត្រឹមត្រូវ៖ ត្រូវតែជាពហុគុណនៃ ${issue3.divisor}`;
      case "unrecognized_keys":
        return `រកឃើញសោមិនស្គាល់៖ ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return `សោមិនត្រឹមត្រូវនៅក្នុង ${issue3.origin}`;
      case "invalid_union":
        return "ទិន្នន័យមិនត្រឹមត្រូវ";
      case "invalid_element":
        return `ទិន្នន័យមិនត្រឹមត្រូវនៅក្នុង ${issue3.origin}`;
      default:
        return "ទិន្នន័យមិនត្រឹមត្រូវ";
    }
  };
};
function km_default() {
  return {
    localeError: error30()
  };
}

// node_modules/zod/v4/locales/kh.js
function kh_default() {
  return km_default();
}

// node_modules/zod/v4/locales/kn.js
var error31 = () => {
  let Sizable = {
    string: { unit: "ಅಕ್ಷರಗಳು", verb: "ಹೊಂದಲು" },
    file: { unit: "ಬೈಟ್‌ಗಳು", verb: "ಹೊಂದಲು" },
    array: { unit: "ವಸ್ತುಗಳು", verb: "ಹೊಂದಲು" },
    set: { unit: "ವಸ್ತುಗಳು", verb: "ಹೊಂದಲು" },
    map: { unit: "entries", verb: "ಹೊಂದಲು" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "ಇನ್ಪುಟ್",
    email: "email ವಿಳಾಸ",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO ದಿನಾಂಕದ ಸಮಯ",
    date: "ISO ದಿನಾಂಕ",
    time: "ISO ಸಮಯ",
    duration: "ISO ಅವಧಿ",
    ipv4: "IPv4 ವಿಳಾಸ",
    ipv6: "IPv6 ವಿಳಾಸ",
    mac: "MAC ವಿಳಾಸ",
    cidrv4: "IPv4 ವ್ಯಾಪ್ತಿಯ",
    cidrv6: "IPv6 ವ್ಯಾಪ್ತಿಯ",
    base64: "base64-encodedಸ್ಟ್ರಿಂಗ್",
    base64url: "base64url-encodedಸ್ಟ್ರಿಂಗ್",
    json_string: "JSONಸ್ಟ್ರಿಂಗ್",
    e164: "E.164 ಸಂಖ್ಯೆ",
    credit_card: "ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್ ಸಂಖ್ಯೆ",
    currency_code: "ಕರೆನ್ಸಿ ಕೋಡ್",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "ಇನ್ಪುಟ್"
  }, TypeDictionary = {
    // Compatibility: "nan" -> "NaN" for display
    nan: "NaN"
    // All other type names omitted - they fall back to raw values via ?? operator
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return `ಅಮಾನ್ಯ ಇನ್‌ಪುಟ್: ನಿರೀಕ್ಷಿಸಲಾಗಿದೆ ${expected2}, ಸ್ವೀಕರಿಸಿದನು ${received}`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `ಅಮಾನ್ಯ ಇನ್‌ಪುಟ್: ನಿರೀಕ್ಷಿಸಲಾಗಿದೆ ${stringifyPrimitive(issue3.values[0])}` : `ಅಮಾನ್ಯ ಆಯ್ಕೆ: ಇವುಗಳಲ್ಲಿ ಒಂದನ್ನು ನಿರೀಕ್ಷಿಸಲಾಗಿದೆ ${joinValues(issue3.values, "|")}`;
      case "too_big": {
        let adj = issue3.inclusive ? "<=" : "<", sizing = getSizing(issue3.origin);
        return sizing ? `ತುಂಬಾ ದೊಡ್ಡದು: ನಿರೀಕ್ಷಿಸಲಾಗಿದೆ ${issue3.origin ?? "value"} ಹೊಂದಲು ${adj}${issue3.maximum.toString()} ${sizing.unit ?? "ಅಂಶಗಳು"}` : `ತುಂಬಾ ದೊಡ್ಡದು: ನಿರೀಕ್ಷಿಸಲಾಗಿದೆ ${issue3.origin ?? "value"} ಎಂದು ${adj}${issue3.maximum.toString()}`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? ">=" : ">", sizing = getSizing(issue3.origin);
        return sizing ? `ತುಂಬಾ ಚಿಕ್ಕದು: ನಿರೀಕ್ಷಿಸಲಾಗಿದೆ ${issue3.origin} ಹೊಂದಲು ${adj}${issue3.minimum.toString()} ${sizing.unit}` : `ತುಂಬಾ ಚಿಕ್ಕದು: ನಿರೀಕ್ಷಿಸಲಾಗಿದೆ ${issue3.origin} ಎಂದು ${adj}${issue3.minimum.toString()}`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `ಅಮಾನ್ಯವಾದ ಸ್ಟ್ರಿಂಗ್: ಇದರೊಂದಿಗೆ ಪ್ರಾರಂಭಿಸಬೇಕು "${_issue.prefix}"` : _issue.format === "ends_with" ? `ಅಮಾನ್ಯವಾದ ಸ್ಟ್ರಿಂಗ್: ಇದರೊಂದಿಗೆ ಕೊನೆಗೊಳ್ಳಬೇಕು "${_issue.suffix}"` : _issue.format === "includes" ? `ಅಮಾನ್ಯ ಸ್ಟ್ರಿಂಗ್: ಒಳಗೊಂಡಿರಬೇಕು "${_issue.includes}"` : _issue.format === "regex" ? `ಅಮಾನ್ಯವಾದ ಸ್ಟ್ರಿಂಗ್: ಮಾದರಿಗೆ ಹೊಂದಿಕೆಯಾಗಬೇಕು ${_issue.pattern}` : `ಅಮಾನ್ಯ ${FormatDictionary[_issue.format] ?? issue3.format}`;
      }
      case "not_multiple_of":
        return `ಅಮಾನ್ಯ ಸಂಖ್ಯೆ: ಬಹುಸಂಖ್ಯೆಯಾಗಿರಬೇಕು ${issue3.divisor}`;
      case "unrecognized_keys":
        return `ಗುರುತಿಸಲಾಗದ ಕೀ ${issue3.keys.length > 1 ? "s" : ""}: ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return `ಅಮಾನ್ಯವಾದ ಕೀ ಇನ್ ${issue3.origin}`;
      case "invalid_union":
        return issue3.options && Array.isArray(issue3.options) && issue3.options.length > 0 ? `ಅಮಾನ್ಯ ತಾರತಮ್ಯ ಮೌಲ್ಯ. ನಿರೀಕ್ಷಿಸಲಾಗಿದೆ ${issue3.options.map((o) => `'${o}'`).join(" | ")}` : "ಅಮಾನ್ಯ ಇನ್‌ಪುಟ್";
      case "invalid_element":
        return `ರಲ್ಲಿ ಅಮಾನ್ಯ ಮೌಲ್ಯ ${issue3.origin}`;
      default:
        return "ಅಮಾನ್ಯ ಇನ್‌ಪುಟ್";
    }
  };
};
function kn_default() {
  return {
    localeError: error31()
  };
}

// node_modules/zod/v4/locales/ko.js
var error32 = () => {
  let Sizable = {
    string: { unit: "문자", verb: "to have" },
    file: { unit: "바이트", verb: "to have" },
    array: { unit: "개", verb: "to have" },
    set: { unit: "개", verb: "to have" },
    map: { unit: "개", verb: "to have" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "입력",
    email: "이메일 주소",
    url: "URL",
    emoji: "이모지",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO 날짜시간",
    date: "ISO 날짜",
    time: "ISO 시간",
    duration: "ISO 기간",
    ipv4: "IPv4 주소",
    ipv6: "IPv6 주소",
    mac: "MAC 주소",
    cidrv4: "IPv4 범위",
    cidrv6: "IPv6 범위",
    base64: "base64 인코딩 문자열",
    base64url: "base64url 인코딩 문자열",
    json_string: "JSON 문자열",
    e164: "E.164 번호",
    credit_card: "신용카드 번호",
    currency_code: "통화 코드",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "입력"
  }, TypeDictionary = {
    nan: "NaN"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return /^[A-Z]/.test(issue3.expected) ? `잘못된 입력: 예상 타입은 instanceof ${issue3.expected}, 받은 타입은 ${received}입니다` : `잘못된 입력: 예상 타입은 ${expected2}, 받은 타입은 ${received}입니다`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `잘못된 입력: 값은 ${stringifyPrimitive(issue3.values[0])} 이어야 합니다` : `잘못된 옵션: ${joinValues(issue3.values, "또는 ")} 중 하나여야 합니다`;
      case "too_big": {
        let adj = issue3.inclusive ? "이하" : "미만", suffix = adj === "미만" ? "이어야 합니다" : "여야 합니다", sizing = getSizing(issue3.origin), unit = sizing?.unit ?? "요소";
        return sizing ? `${issue3.origin ?? "값"}이 너무 큽니다: ${issue3.maximum.toString()}${unit} ${adj}${suffix}` : `${issue3.origin ?? "값"}이 너무 큽니다: ${issue3.maximum.toString()} ${adj}${suffix}`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? "이상" : "초과", suffix = adj === "이상" ? "이어야 합니다" : "여야 합니다", sizing = getSizing(issue3.origin), unit = sizing?.unit ?? "요소";
        return sizing ? `${issue3.origin ?? "값"}이 너무 작습니다: ${issue3.minimum.toString()}${unit} ${adj}${suffix}` : `${issue3.origin ?? "값"}이 너무 작습니다: ${issue3.minimum.toString()} ${adj}${suffix}`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `잘못된 문자열: "${_issue.prefix}"(으)로 시작해야 합니다` : _issue.format === "ends_with" ? `잘못된 문자열: "${_issue.suffix}"(으)로 끝나야 합니다` : _issue.format === "includes" ? `잘못된 문자열: "${_issue.includes}"을(를) 포함해야 합니다` : _issue.format === "regex" ? `잘못된 문자열: 정규식 ${_issue.pattern} 패턴과 일치해야 합니다` : `잘못된 ${FormatDictionary[_issue.format] ?? issue3.format}`;
      }
      case "not_multiple_of":
        return `잘못된 숫자: ${issue3.divisor}의 배수여야 합니다`;
      case "unrecognized_keys":
        return `인식할 수 없는 키: ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return `잘못된 키: ${issue3.origin}`;
      case "invalid_union":
        return "잘못된 입력";
      case "invalid_element":
        return `잘못된 값: ${issue3.origin}`;
      default:
        return "잘못된 입력";
    }
  };
};
function ko_default() {
  return {
    localeError: error32()
  };
}

// node_modules/zod/v4/locales/lt.js
var capitalizeFirstCharacter = (text3) => text3.charAt(0).toUpperCase() + text3.slice(1);
function getUnitTypeFromNumber(number4) {
  let abs = Math.abs(number4), last = abs % 10, last2 = abs % 100;
  return last2 >= 11 && last2 <= 19 || last === 0 ? "many" : last === 1 ? "one" : "few";
}
var error33 = () => {
  let Sizable = {
    string: {
      unit: {
        one: "simbolis",
        few: "simboliai",
        many: "simbolių"
      },
      verb: {
        smaller: {
          inclusive: "turi būti ne ilgesnė kaip",
          notInclusive: "turi būti trumpesnė kaip"
        },
        bigger: {
          inclusive: "turi būti ne trumpesnė kaip",
          notInclusive: "turi būti ilgesnė kaip"
        }
      }
    },
    file: {
      unit: {
        one: "baitas",
        few: "baitai",
        many: "baitų"
      },
      verb: {
        smaller: {
          inclusive: "turi būti ne didesnis kaip",
          notInclusive: "turi būti mažesnis kaip"
        },
        bigger: {
          inclusive: "turi būti ne mažesnis kaip",
          notInclusive: "turi būti didesnis kaip"
        }
      }
    },
    array: {
      unit: {
        one: "elementą",
        few: "elementus",
        many: "elementų"
      },
      verb: {
        smaller: {
          inclusive: "turi turėti ne daugiau kaip",
          notInclusive: "turi turėti mažiau kaip"
        },
        bigger: {
          inclusive: "turi turėti ne mažiau kaip",
          notInclusive: "turi turėti daugiau kaip"
        }
      }
    },
    set: {
      unit: {
        one: "elementą",
        few: "elementus",
        many: "elementų"
      },
      verb: {
        smaller: {
          inclusive: "turi turėti ne daugiau kaip",
          notInclusive: "turi turėti mažiau kaip"
        },
        bigger: {
          inclusive: "turi turėti ne mažiau kaip",
          notInclusive: "turi turėti daugiau kaip"
        }
      }
    }
  };
  function getSizing(origin, unitType, inclusive, targetShouldBe) {
    let result = Sizable[origin] ?? null;
    return result === null ? result : {
      unit: result.unit[unitType],
      verb: result.verb[targetShouldBe][inclusive ? "inclusive" : "notInclusive"]
    };
  }
  let FormatDictionary = {
    regex: "įvestis",
    email: "el. pašto adresas",
    url: "URL",
    emoji: "jaustukas",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO data ir laikas",
    date: "ISO data",
    time: "ISO laikas",
    duration: "ISO trukmė",
    ipv4: "IPv4 adresas",
    ipv6: "IPv6 adresas",
    mac: "MAC adresas",
    cidrv4: "IPv4 tinklo prefiksas (CIDR)",
    cidrv6: "IPv6 tinklo prefiksas (CIDR)",
    base64: "base64 užkoduota eilutė",
    base64url: "base64url užkoduota eilutė",
    json_string: "JSON eilutė",
    e164: "E.164 numeris",
    credit_card: "kredito kortelės numeris",
    currency_code: "valiutos kodas",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "įvestis"
  }, TypeDictionary = {
    nan: "NaN",
    number: "skaičius",
    bigint: "sveikasis skaičius",
    string: "eilutė",
    boolean: "loginė reikšmė",
    undefined: "neapibrėžta reikšmė",
    function: "funkcija",
    symbol: "simbolis",
    array: "masyvas",
    object: "objektas",
    null: "nulinė reikšmė"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return /^[A-Z]/.test(issue3.expected) ? `Gautas tipas ${received}, o tikėtasi - instanceof ${issue3.expected}` : `Gautas tipas ${received}, o tikėtasi - ${expected2}`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `Privalo būti ${stringifyPrimitive(issue3.values[0])}` : `Privalo būti vienas iš ${joinValues(issue3.values, "|")} pasirinkimų`;
      case "too_big": {
        let origin = TypeDictionary[issue3.origin] ?? issue3.origin, sizing = getSizing(issue3.origin, getUnitTypeFromNumber(Number(issue3.maximum)), issue3.inclusive ?? !1, "smaller");
        if (sizing?.verb)
          return `${capitalizeFirstCharacter(origin ?? issue3.origin ?? "reikšmė")} ${sizing.verb} ${issue3.maximum.toString()} ${sizing.unit ?? "elementų"}`;
        let adj = issue3.inclusive ? "ne didesnis kaip" : "mažesnis kaip";
        return `${capitalizeFirstCharacter(origin ?? issue3.origin ?? "reikšmė")} turi būti ${adj} ${issue3.maximum.toString()} ${sizing?.unit}`;
      }
      case "too_small": {
        let origin = TypeDictionary[issue3.origin] ?? issue3.origin, sizing = getSizing(issue3.origin, getUnitTypeFromNumber(Number(issue3.minimum)), issue3.inclusive ?? !1, "bigger");
        if (sizing?.verb)
          return `${capitalizeFirstCharacter(origin ?? issue3.origin ?? "reikšmė")} ${sizing.verb} ${issue3.minimum.toString()} ${sizing.unit ?? "elementų"}`;
        let adj = issue3.inclusive ? "ne mažesnis kaip" : "didesnis kaip";
        return `${capitalizeFirstCharacter(origin ?? issue3.origin ?? "reikšmė")} turi būti ${adj} ${issue3.minimum.toString()} ${sizing?.unit}`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `Eilutė privalo prasidėti "${_issue.prefix}"` : _issue.format === "ends_with" ? `Eilutė privalo pasibaigti "${_issue.suffix}"` : _issue.format === "includes" ? `Eilutė privalo įtraukti "${_issue.includes}"` : _issue.format === "regex" ? `Eilutė privalo atitikti ${_issue.pattern}` : `Neteisingas ${FormatDictionary[_issue.format] ?? issue3.format}`;
      }
      case "not_multiple_of":
        return `Skaičius privalo būti ${issue3.divisor} kartotinis.`;
      case "unrecognized_keys":
        return `Neatpažint${issue3.keys.length > 1 ? "i" : "as"} rakt${issue3.keys.length > 1 ? "ai" : "as"}: ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return "Rastas klaidingas raktas";
      case "invalid_union":
        return "Klaidinga įvestis";
      case "invalid_element": {
        let origin = TypeDictionary[issue3.origin] ?? issue3.origin;
        return `${capitalizeFirstCharacter(origin ?? issue3.origin ?? "reikšmė")} turi klaidingą įvestį`;
      }
      default:
        return "Klaidinga įvestis";
    }
  };
};
function lt_default() {
  return {
    localeError: error33()
  };
}

// node_modules/zod/v4/locales/mk.js
var error34 = () => {
  let Sizable = {
    string: { unit: "знаци", verb: "да имаат" },
    file: { unit: "бајти", verb: "да имаат" },
    array: { unit: "ставки", verb: "да имаат" },
    set: { unit: "ставки", verb: "да имаат" },
    map: { unit: "ставки", verb: "да имаат" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "внес",
    email: "адреса на е-пошта",
    url: "URL",
    emoji: "емоџи",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO датум и време",
    date: "ISO датум",
    time: "ISO време",
    duration: "ISO времетраење",
    ipv4: "IPv4 адреса",
    ipv6: "IPv6 адреса",
    mac: "MAC адреса",
    cidrv4: "IPv4 опсег",
    cidrv6: "IPv6 опсег",
    base64: "base64-енкодирана низа",
    base64url: "base64url-енкодирана низа",
    json_string: "JSON низа",
    e164: "E.164 број",
    credit_card: "број на кредитна картичка",
    currency_code: "код на валута",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "внес"
  }, TypeDictionary = {
    nan: "NaN",
    number: "број",
    array: "низа"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return /^[A-Z]/.test(issue3.expected) ? `Грешен внес: се очекува instanceof ${issue3.expected}, примено ${received}` : `Грешен внес: се очекува ${expected2}, примено ${received}`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `Invalid input: expected ${stringifyPrimitive(issue3.values[0])}` : `Грешана опција: се очекува една ${joinValues(issue3.values, "|")}`;
      case "too_big": {
        let adj = issue3.inclusive ? "<=" : "<", sizing = getSizing(issue3.origin);
        return sizing ? `Премногу голем: се очекува ${issue3.origin ?? "вредноста"} да има ${adj}${issue3.maximum.toString()} ${sizing.unit ?? "елементи"}` : `Премногу голем: се очекува ${issue3.origin ?? "вредноста"} да биде ${adj}${issue3.maximum.toString()}`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? ">=" : ">", sizing = getSizing(issue3.origin);
        return sizing ? `Премногу мал: се очекува ${issue3.origin} да има ${adj}${issue3.minimum.toString()} ${sizing.unit}` : `Премногу мал: се очекува ${issue3.origin} да биде ${adj}${issue3.minimum.toString()}`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `Неважечка низа: мора да започнува со "${_issue.prefix}"` : _issue.format === "ends_with" ? `Неважечка низа: мора да завршува со "${_issue.suffix}"` : _issue.format === "includes" ? `Неважечка низа: мора да вклучува "${_issue.includes}"` : _issue.format === "regex" ? `Неважечка низа: мора да одгоара на патернот ${_issue.pattern}` : `Invalid ${FormatDictionary[_issue.format] ?? issue3.format}`;
      }
      case "not_multiple_of":
        return `Грешен број: мора да биде делив со ${issue3.divisor}`;
      case "unrecognized_keys":
        return `${issue3.keys.length > 1 ? "Непрепознаени клучеви" : "Непрепознаен клуч"}: ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return `Грешен клуч во ${issue3.origin}`;
      case "invalid_union":
        return "Грешен внес";
      case "invalid_element":
        return `Грешна вредност во ${issue3.origin}`;
      default:
        return "Грешен внес";
    }
  };
};
function mk_default() {
  return {
    localeError: error34()
  };
}

// node_modules/zod/v4/locales/ms.js
var error35 = () => {
  let Sizable = {
    string: { unit: "aksara", verb: "mempunyai" },
    file: { unit: "bait", verb: "mempunyai" },
    array: { unit: "elemen", verb: "mempunyai" },
    set: { unit: "elemen", verb: "mempunyai" },
    map: { unit: "elemen", verb: "mempunyai" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "input",
    email: "alamat e-mel",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "tarikh masa ISO",
    date: "tarikh ISO",
    time: "masa ISO",
    duration: "tempoh ISO",
    ipv4: "alamat IPv4",
    ipv6: "alamat IPv6",
    mac: "alamat MAC",
    cidrv4: "julat IPv4",
    cidrv6: "julat IPv6",
    base64: "string dikodkan base64",
    base64url: "string dikodkan base64url",
    json_string: "string JSON",
    e164: "nombor E.164",
    credit_card: "nombor kad kredit",
    currency_code: "kod mata wang",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "input"
  }, TypeDictionary = {
    nan: "NaN",
    number: "nombor"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return /^[A-Z]/.test(issue3.expected) ? `Input tidak sah: dijangka instanceof ${issue3.expected}, diterima ${received}` : `Input tidak sah: dijangka ${expected2}, diterima ${received}`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `Input tidak sah: dijangka ${stringifyPrimitive(issue3.values[0])}` : `Pilihan tidak sah: dijangka salah satu daripada ${joinValues(issue3.values, "|")}`;
      case "too_big": {
        let adj = issue3.inclusive ? "<=" : "<", sizing = getSizing(issue3.origin);
        return sizing ? `Terlalu besar: dijangka ${issue3.origin ?? "nilai"} ${sizing.verb} ${adj}${issue3.maximum.toString()} ${sizing.unit ?? "elemen"}` : `Terlalu besar: dijangka ${issue3.origin ?? "nilai"} adalah ${adj}${issue3.maximum.toString()}`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? ">=" : ">", sizing = getSizing(issue3.origin);
        return sizing ? `Terlalu kecil: dijangka ${issue3.origin} ${sizing.verb} ${adj}${issue3.minimum.toString()} ${sizing.unit}` : `Terlalu kecil: dijangka ${issue3.origin} adalah ${adj}${issue3.minimum.toString()}`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `String tidak sah: mesti bermula dengan "${_issue.prefix}"` : _issue.format === "ends_with" ? `String tidak sah: mesti berakhir dengan "${_issue.suffix}"` : _issue.format === "includes" ? `String tidak sah: mesti mengandungi "${_issue.includes}"` : _issue.format === "regex" ? `String tidak sah: mesti sepadan dengan corak ${_issue.pattern}` : `${FormatDictionary[_issue.format] ?? issue3.format} tidak sah`;
      }
      case "not_multiple_of":
        return `Nombor tidak sah: perlu gandaan ${issue3.divisor}`;
      case "unrecognized_keys":
        return `Kunci tidak dikenali: ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return `Kunci tidak sah dalam ${issue3.origin}`;
      case "invalid_union":
        return "Input tidak sah";
      case "invalid_element":
        return `Nilai tidak sah dalam ${issue3.origin}`;
      default:
        return "Input tidak sah";
    }
  };
};
function ms_default() {
  return {
    localeError: error35()
  };
}

// node_modules/zod/v4/locales/ne.js
var error36 = () => {
  let Sizable = {
    string: { unit: "अक्षर", verb: "हुनुपर्छ" },
    file: { unit: "बाइट", verb: "हुनुपर्छ" },
    array: { unit: "तत्व", verb: "हुनुपर्छ" },
    set: { unit: "तत्व", verb: "हुनुपर्छ" },
    map: { unit: "प्रविष्टि", verb: "हुनुपर्छ" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "इनपुट",
    email: "इमेल ठेगाना",
    url: "URL",
    emoji: "इमोजी",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO मिति र समय",
    date: "ISO मिति",
    time: "ISO समय",
    duration: "ISO अवधि",
    ipv4: "IPv4 ठेगाना",
    ipv6: "IPv6 ठेगाना",
    mac: "MAC ठेगाना",
    cidrv4: "IPv4 दायरा",
    cidrv6: "IPv6 दायरा",
    base64: "base64-इन्कोड गरिएको स्ट्रिङ",
    base64url: "base64url-इन्कोड गरिएको स्ट्रिङ",
    json_string: "JSON स्ट्रिङ",
    e164: "E.164 नम्बर",
    credit_card: "क्रेडिट कार्ड नम्बर",
    currency_code: "मुद्रा कोड",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "इनपुट"
  }, TypeDictionary = {
    nan: "NaN"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return `अमान्य इनपुट: अपेक्षित ${expected2}, प्राप्त ${received}`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `अमान्य इनपुट: अपेक्षित ${stringifyPrimitive(issue3.values[0])}` : `अमान्य विकल्प: अपेक्षित मानहरू मध्ये एक ${joinValues(issue3.values, "|")}`;
      case "too_big": {
        let adj = issue3.inclusive ? "<=" : "<", sizing = getSizing(issue3.origin);
        return sizing ? `धेरै ठूलो: ${issue3.origin ?? "मान"} मा ${adj}${issue3.maximum.toString()} ${sizing.unit} ${sizing.verb}` : `धेरै ठूलो: ${issue3.origin ?? "मान"} ${adj}${issue3.maximum.toString()} हुनुपर्छ`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? ">=" : ">", sizing = getSizing(issue3.origin);
        return sizing ? `धेरै सानो: ${issue3.origin} मा ${adj}${issue3.minimum.toString()} ${sizing.unit} ${sizing.verb}` : `धेरै सानो: ${issue3.origin} ${adj}${issue3.minimum.toString()} हुनुपर्छ`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `अमान्य स्ट्रिङ: "${_issue.prefix}" बाट सुरु हुनुपर्छ` : _issue.format === "ends_with" ? `अमान्य स्ट्रिङ: "${_issue.suffix}" मा समाप्त हुनुपर्छ` : _issue.format === "includes" ? `अमान्य स्ट्रिङ: "${_issue.includes}" समावेश हुनुपर्छ` : _issue.format === "regex" ? `अमान्य स्ट्रिङ: ढाँचा ${_issue.pattern} सँग मेल खानुपर्छ` : `अमान्य ${FormatDictionary[_issue.format] ?? issue3.format}`;
      }
      case "not_multiple_of":
        return `अमान्य संख्या: ${issue3.divisor} को गुणज हुनुपर्छ`;
      case "unrecognized_keys":
        return `अपरिचित कुञ्जी${issue3.keys.length > 1 ? "हरू" : ""}: ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return `अमान्य कुञ्जी: ${issue3.origin} मा`;
      case "invalid_union":
        return issue3.options && Array.isArray(issue3.options) && issue3.options.length > 0 ? `अमान्य डिस्क्रिमिनेटर मान: अपेक्षित ${issue3.options.map((o) => `'${o}'`).join(" | ")}` : "अमान्य इनपुट";
      case "invalid_element":
        return `अमान्य मान: ${issue3.origin} मा`;
      default:
        return "अमान्य इनपुट";
    }
  };
};
function ne_default() {
  return {
    localeError: error36()
  };
}

// node_modules/zod/v4/locales/nl.js
var error37 = () => {
  let Sizable = {
    string: { unit: "tekens", verb: "heeft" },
    file: { unit: "bytes", verb: "heeft" },
    array: { unit: "elementen", verb: "heeft" },
    set: { unit: "elementen", verb: "heeft" },
    map: { unit: "elementen", verb: "heeft" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "invoer",
    email: "emailadres",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO datum en tijd",
    date: "ISO datum",
    time: "ISO tijd",
    duration: "ISO duur",
    ipv4: "IPv4-adres",
    ipv6: "IPv6-adres",
    mac: "MAC-adres",
    cidrv4: "IPv4-bereik",
    cidrv6: "IPv6-bereik",
    base64: "base64-gecodeerde tekst",
    base64url: "base64 URL-gecodeerde tekst",
    json_string: "JSON string",
    e164: "E.164-nummer",
    credit_card: "creditcardnummer",
    currency_code: "valutacode",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "invoer"
  }, TypeDictionary = {
    nan: "NaN",
    number: "getal"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return /^[A-Z]/.test(issue3.expected) ? `Ongeldige invoer: verwacht instanceof ${issue3.expected}, ontving ${received}` : `Ongeldige invoer: verwacht ${expected2}, ontving ${received}`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `Ongeldige invoer: verwacht ${stringifyPrimitive(issue3.values[0])}` : `Ongeldige optie: verwacht één van ${joinValues(issue3.values, "|")}`;
      case "too_big": {
        let adj = issue3.inclusive ? "<=" : "<", sizing = getSizing(issue3.origin), longName = issue3.origin === "date" ? "laat" : issue3.origin === "string" ? "lang" : "groot";
        return sizing ? `Te ${longName}: verwacht dat ${issue3.origin ?? "waarde"} ${adj}${issue3.maximum.toString()} ${sizing.unit ?? "elementen"} ${sizing.verb}` : `Te ${longName}: verwacht dat ${issue3.origin ?? "waarde"} ${adj}${issue3.maximum.toString()} is`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? ">=" : ">", sizing = getSizing(issue3.origin), shortName = issue3.origin === "date" ? "vroeg" : issue3.origin === "string" ? "kort" : "klein";
        return sizing ? `Te ${shortName}: verwacht dat ${issue3.origin} ${adj}${issue3.minimum.toString()} ${sizing.unit} ${sizing.verb}` : `Te ${shortName}: verwacht dat ${issue3.origin} ${adj}${issue3.minimum.toString()} is`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `Ongeldige tekst: moet met "${_issue.prefix}" beginnen` : _issue.format === "ends_with" ? `Ongeldige tekst: moet op "${_issue.suffix}" eindigen` : _issue.format === "includes" ? `Ongeldige tekst: moet "${_issue.includes}" bevatten` : _issue.format === "regex" ? `Ongeldige tekst: moet overeenkomen met patroon ${_issue.pattern}` : `Ongeldig: ${FormatDictionary[_issue.format] ?? issue3.format}`;
      }
      case "not_multiple_of":
        return `Ongeldig getal: moet een veelvoud van ${issue3.divisor} zijn`;
      case "unrecognized_keys":
        return `Onbekende key${issue3.keys.length > 1 ? "s" : ""}: ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return `Ongeldige key in ${issue3.origin}`;
      case "invalid_union":
        return "Ongeldige invoer";
      case "invalid_element":
        return `Ongeldige waarde in ${issue3.origin}`;
      default:
        return "Ongeldige invoer";
    }
  };
};
function nl_default() {
  return {
    localeError: error37()
  };
}

// node_modules/zod/v4/locales/nn.js
var error38 = () => {
  let Sizable = {
    string: { unit: "teikn", verb: "å ha" },
    file: { unit: "bytes", verb: "å ha" },
    array: { unit: "element", verb: "å innehalde" },
    set: { unit: "element", verb: "å innehalde" },
    map: { unit: "element", verb: "å innehalde" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "input",
    email: "e-postadresse",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO dato- og klokkeslett",
    date: "ISO-dato",
    time: "ISO-klokkeslett",
    duration: "ISO-varigheit",
    ipv4: "IPv4-adresse",
    ipv6: "IPv6-adresse",
    mac: "MAC-adresse",
    cidrv4: "IPv4-spekter",
    cidrv6: "IPv6-spekter",
    base64: "base64-enkoda streng",
    base64url: "base64url-enkoda streng",
    json_string: "JSON-streng",
    e164: "E.164-nummer",
    credit_card: "kredittkortnummer",
    currency_code: "valutakode",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "input"
  }, TypeDictionary = {
    nan: "NaN",
    number: "tal",
    array: "liste"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return /^[A-Z]/.test(issue3.expected) ? `Ugyldig input: forventa instanceof ${issue3.expected}, fekk ${received}` : `Ugyldig input: forventa ${expected2}, fekk ${received}`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `Ugyldig verdi: forventa ${stringifyPrimitive(issue3.values[0])}` : `Ugyldig val: forventa eitt av ${joinValues(issue3.values, "|")}`;
      case "too_big": {
        let adj = issue3.inclusive ? "<=" : "<", sizing = getSizing(issue3.origin);
        return sizing ? `For stor(t): forventa ${issue3.origin ?? "value"} til å ha ${adj}${issue3.maximum.toString()} ${sizing.unit ?? "element"}` : `For stor(t): forventa ${issue3.origin ?? "value"} til å ha ${adj}${issue3.maximum.toString()}`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? ">=" : ">", sizing = getSizing(issue3.origin);
        return sizing ? `For lite(n): forventa ${issue3.origin} til å ha ${adj}${issue3.minimum.toString()} ${sizing.unit}` : `For lite(n): forventa ${issue3.origin} til å ha ${adj}${issue3.minimum.toString()}`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `Ugyldig streng: må starte med "${_issue.prefix}"` : _issue.format === "ends_with" ? `Ugyldig streng: må slutte med "${_issue.suffix}"` : _issue.format === "includes" ? `Ugyldig streng: må innehalde "${_issue.includes}"` : _issue.format === "regex" ? `Ugyldig streng: må matche mønsteret ${_issue.pattern}` : `Ugyldig ${FormatDictionary[_issue.format] ?? issue3.format}`;
      }
      case "not_multiple_of":
        return `Ugyldig tal: må vere eit multiplum av ${issue3.divisor}`;
      case "unrecognized_keys":
        return `${issue3.keys.length > 1 ? "Ukjende nøklar" : "Ukjend nøkkel"}: ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return `Ugyldig nøkkel i ${issue3.origin}`;
      case "invalid_union":
        return "Ugyldig input";
      case "invalid_element":
        return `Ugyldig verdi i ${issue3.origin}`;
      default:
        return "Ugyldig input";
    }
  };
};
function nn_default() {
  return {
    localeError: error38()
  };
}

// node_modules/zod/v4/locales/no.js
var error39 = () => {
  let Sizable = {
    string: { unit: "tegn", verb: "å ha" },
    file: { unit: "bytes", verb: "å ha" },
    array: { unit: "elementer", verb: "å inneholde" },
    set: { unit: "elementer", verb: "å inneholde" },
    map: { unit: "elementer", verb: "å inneholde" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "input",
    email: "e-postadresse",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO dato- og klokkeslett",
    date: "ISO-dato",
    time: "ISO-klokkeslett",
    duration: "ISO-varighet",
    ipv4: "IPv4-adresse",
    ipv6: "IPv6-adresse",
    mac: "MAC-adresse",
    cidrv4: "IPv4-spekter",
    cidrv6: "IPv6-spekter",
    base64: "base64-enkodet streng",
    base64url: "base64url-enkodet streng",
    json_string: "JSON-streng",
    e164: "E.164-nummer",
    credit_card: "kredittkortnummer",
    currency_code: "valutakode",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "input"
  }, TypeDictionary = {
    nan: "NaN",
    number: "tall",
    array: "liste"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return /^[A-Z]/.test(issue3.expected) ? `Ugyldig input: forventet instanceof ${issue3.expected}, fikk ${received}` : `Ugyldig input: forventet ${expected2}, fikk ${received}`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `Ugyldig verdi: forventet ${stringifyPrimitive(issue3.values[0])}` : `Ugyldig valg: forventet en av ${joinValues(issue3.values, "|")}`;
      case "too_big": {
        let adj = issue3.inclusive ? "<=" : "<", sizing = getSizing(issue3.origin);
        return sizing ? `For stor(t): forventet ${issue3.origin ?? "value"} til å ha ${adj}${issue3.maximum.toString()} ${sizing.unit ?? "elementer"}` : `For stor(t): forventet ${issue3.origin ?? "value"} til å ha ${adj}${issue3.maximum.toString()}`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? ">=" : ">", sizing = getSizing(issue3.origin);
        return sizing ? `For lite(n): forventet ${issue3.origin} til å ha ${adj}${issue3.minimum.toString()} ${sizing.unit}` : `For lite(n): forventet ${issue3.origin} til å ha ${adj}${issue3.minimum.toString()}`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `Ugyldig streng: må starte med "${_issue.prefix}"` : _issue.format === "ends_with" ? `Ugyldig streng: må ende med "${_issue.suffix}"` : _issue.format === "includes" ? `Ugyldig streng: må inneholde "${_issue.includes}"` : _issue.format === "regex" ? `Ugyldig streng: må matche mønsteret ${_issue.pattern}` : `Ugyldig ${FormatDictionary[_issue.format] ?? issue3.format}`;
      }
      case "not_multiple_of":
        return `Ugyldig tall: må være et multiplum av ${issue3.divisor}`;
      case "unrecognized_keys":
        return `${issue3.keys.length > 1 ? "Ukjente nøkler" : "Ukjent nøkkel"}: ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return `Ugyldig nøkkel i ${issue3.origin}`;
      case "invalid_union":
        return "Ugyldig input";
      case "invalid_element":
        return `Ugyldig verdi i ${issue3.origin}`;
      default:
        return "Ugyldig input";
    }
  };
};
function no_default() {
  return {
    localeError: error39()
  };
}

// node_modules/zod/v4/locales/ota.js
var error40 = () => {
  let Sizable = {
    string: { unit: "harf", verb: "olmalıdır" },
    file: { unit: "bayt", verb: "olmalıdır" },
    array: { unit: "unsur", verb: "olmalıdır" },
    set: { unit: "unsur", verb: "olmalıdır" },
    map: { unit: "unsur", verb: "olmalıdır" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "giren",
    email: "epostagâh",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO hengâmı",
    date: "ISO tarihi",
    time: "ISO zamanı",
    duration: "ISO müddeti",
    ipv4: "IPv4 nişânı",
    ipv6: "IPv6 nişânı",
    mac: "MAC nişânı",
    cidrv4: "IPv4 menzili",
    cidrv6: "IPv6 menzili",
    base64: "base64-şifreli metin",
    base64url: "base64url-şifreli metin",
    json_string: "JSON metin",
    e164: "E.164 sayısı",
    credit_card: "i'tibâr kartı numarası",
    currency_code: "para birimi kodu",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "giren"
  }, TypeDictionary = {
    nan: "NaN",
    number: "numara",
    array: "saf",
    null: "gayb"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return /^[A-Z]/.test(issue3.expected) ? `Fâsit giren: umulan instanceof ${issue3.expected}, alınan ${received}` : `Fâsit giren: umulan ${expected2}, alınan ${received}`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `Fâsit giren: umulan ${stringifyPrimitive(issue3.values[0])}` : `Fâsit tercih: mûteberler ${joinValues(issue3.values, "|")}`;
      case "too_big": {
        let adj = issue3.inclusive ? "<=" : "<", sizing = getSizing(issue3.origin);
        return sizing ? `Fazla büyük: ${issue3.origin ?? "value"}, ${adj}${issue3.maximum.toString()} ${sizing.unit ?? "elements"} sahip olmalıydı.` : `Fazla büyük: ${issue3.origin ?? "value"}, ${adj}${issue3.maximum.toString()} olmalıydı.`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? ">=" : ">", sizing = getSizing(issue3.origin);
        return sizing ? `Fazla küçük: ${issue3.origin}, ${adj}${issue3.minimum.toString()} ${sizing.unit} sahip olmalıydı.` : `Fazla küçük: ${issue3.origin}, ${adj}${issue3.minimum.toString()} olmalıydı.`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `Fâsit metin: "${_issue.prefix}" ile başlamalı.` : _issue.format === "ends_with" ? `Fâsit metin: "${_issue.suffix}" ile bitmeli.` : _issue.format === "includes" ? `Fâsit metin: "${_issue.includes}" ihtivâ etmeli.` : _issue.format === "regex" ? `Fâsit metin: ${_issue.pattern} nakşına uymalı.` : `Fâsit ${FormatDictionary[_issue.format] ?? issue3.format}`;
      }
      case "not_multiple_of":
        return `Fâsit sayı: ${issue3.divisor} katı olmalıydı.`;
      case "unrecognized_keys":
        return `Tanınmayan anahtar ${issue3.keys.length > 1 ? "s" : ""}: ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return `${issue3.origin} için tanınmayan anahtar var.`;
      case "invalid_union":
        return "Giren tanınamadı.";
      case "invalid_element":
        return `${issue3.origin} için tanınmayan kıymet var.`;
      default:
        return "Kıymet tanınamadı.";
    }
  };
};
function ota_default() {
  return {
    localeError: error40()
  };
}

// node_modules/zod/v4/locales/ps.js
var error41 = () => {
  let Sizable = {
    string: { unit: "توکي", verb: "ولري" },
    file: { unit: "بایټس", verb: "ولري" },
    array: { unit: "توکي", verb: "ولري" },
    set: { unit: "توکي", verb: "ولري" },
    map: { unit: "توکي", verb: "ولري" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "ورودي",
    email: "بریښنالیک",
    url: "یو آر ال",
    emoji: "ایموجي",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "نیټه او وخت",
    date: "نېټه",
    time: "وخت",
    duration: "موده",
    ipv4: "د IPv4 پته",
    ipv6: "د IPv6 پته",
    mac: "د MAC پته",
    cidrv4: "د IPv4 ساحه",
    cidrv6: "د IPv6 ساحه",
    base64: "base64-encoded متن",
    base64url: "base64url-encoded متن",
    json_string: "JSON متن",
    e164: "د E.164 شمېره",
    credit_card: "د کریډیټ کارت شمیره",
    currency_code: "د اسعارو کوډ",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "ورودي"
  }, TypeDictionary = {
    nan: "NaN",
    number: "عدد",
    array: "ارې"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return /^[A-Z]/.test(issue3.expected) ? `ناسم ورودي: باید instanceof ${issue3.expected} وای, مګر ${received} ترلاسه شو` : `ناسم ورودي: باید ${expected2} وای, مګر ${received} ترلاسه شو`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `ناسم ورودي: باید ${stringifyPrimitive(issue3.values[0])} وای` : `ناسم انتخاب: باید یو له ${joinValues(issue3.values, "|")} څخه وای`;
      case "too_big": {
        let adj = issue3.inclusive ? "<=" : "<", sizing = getSizing(issue3.origin);
        return sizing ? `ډیر لوی: ${issue3.origin ?? "ارزښت"} باید ${adj}${issue3.maximum.toString()} ${sizing.unit ?? "عنصرونه"} ولري` : `ډیر لوی: ${issue3.origin ?? "ارزښت"} باید ${adj}${issue3.maximum.toString()} وي`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? ">=" : ">", sizing = getSizing(issue3.origin);
        return sizing ? `ډیر کوچنی: ${issue3.origin} باید ${adj}${issue3.minimum.toString()} ${sizing.unit} ولري` : `ډیر کوچنی: ${issue3.origin} باید ${adj}${issue3.minimum.toString()} وي`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `ناسم متن: باید د "${_issue.prefix}" سره پیل شي` : _issue.format === "ends_with" ? `ناسم متن: باید د "${_issue.suffix}" سره پای ته ورسيږي` : _issue.format === "includes" ? `ناسم متن: باید "${_issue.includes}" ولري` : _issue.format === "regex" ? `ناسم متن: باید د ${_issue.pattern} سره مطابقت ولري` : `${FormatDictionary[_issue.format] ?? issue3.format} ناسم دی`;
      }
      case "not_multiple_of":
        return `ناسم عدد: باید د ${issue3.divisor} مضرب وي`;
      case "unrecognized_keys":
        return `ناسم ${issue3.keys.length > 1 ? "کلیډونه" : "کلیډ"}: ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return `ناسم کلیډ په ${issue3.origin} کې`;
      case "invalid_union":
        return "ناسمه ورودي";
      case "invalid_element":
        return `ناسم عنصر په ${issue3.origin} کې`;
      default:
        return "ناسمه ورودي";
    }
  };
};
function ps_default() {
  return {
    localeError: error41()
  };
}

// node_modules/zod/v4/locales/pl.js
var error42 = () => {
  let Sizable = {
    string: { unit: "znaków", verb: "mieć" },
    file: { unit: "bajtów", verb: "mieć" },
    array: { unit: "elementów", verb: "mieć" },
    set: { unit: "elementów", verb: "mieć" },
    map: { unit: "elementów", verb: "mieć" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "wyrażenie",
    email: "adres email",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "data i godzina w formacie ISO",
    date: "data w formacie ISO",
    time: "godzina w formacie ISO",
    duration: "czas trwania ISO",
    ipv4: "adres IPv4",
    ipv6: "adres IPv6",
    mac: "adres MAC",
    cidrv4: "zakres IPv4",
    cidrv6: "zakres IPv6",
    base64: "ciąg znaków zakodowany w formacie base64",
    base64url: "ciąg znaków zakodowany w formacie base64url",
    json_string: "ciąg znaków w formacie JSON",
    e164: "liczba E.164",
    credit_card: "numer karty kredytowej",
    currency_code: "kod waluty",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "wejście"
  }, TypeDictionary = {
    nan: "NaN",
    number: "liczba",
    array: "tablica"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return /^[A-Z]/.test(issue3.expected) ? `Nieprawidłowe dane wejściowe: oczekiwano instanceof ${issue3.expected}, otrzymano ${received}` : `Nieprawidłowe dane wejściowe: oczekiwano ${expected2}, otrzymano ${received}`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `Nieprawidłowe dane wejściowe: oczekiwano ${stringifyPrimitive(issue3.values[0])}` : `Nieprawidłowa opcja: oczekiwano jednej z wartości ${joinValues(issue3.values, "|")}`;
      case "too_big": {
        let adj = issue3.inclusive ? "<=" : "<", sizing = getSizing(issue3.origin);
        return sizing ? `Za duża wartość: oczekiwano, że ${issue3.origin ?? "wartość"} będzie mieć ${adj}${issue3.maximum.toString()} ${sizing.unit ?? "elementów"}` : `Zbyt duż(y/a/e): oczekiwano, że ${issue3.origin ?? "wartość"} będzie wynosić ${adj}${issue3.maximum.toString()}`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? ">=" : ">", sizing = getSizing(issue3.origin);
        return sizing ? `Za mała wartość: oczekiwano, że ${issue3.origin ?? "wartość"} będzie mieć ${adj}${issue3.minimum.toString()} ${sizing.unit ?? "elementów"}` : `Zbyt mał(y/a/e): oczekiwano, że ${issue3.origin ?? "wartość"} będzie wynosić ${adj}${issue3.minimum.toString()}`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `Nieprawidłowy ciąg znaków: musi zaczynać się od "${_issue.prefix}"` : _issue.format === "ends_with" ? `Nieprawidłowy ciąg znaków: musi kończyć się na "${_issue.suffix}"` : _issue.format === "includes" ? `Nieprawidłowy ciąg znaków: musi zawierać "${_issue.includes}"` : _issue.format === "regex" ? `Nieprawidłowy ciąg znaków: musi odpowiadać wzorcowi ${_issue.pattern}` : `Nieprawidłow(y/a/e) ${FormatDictionary[_issue.format] ?? issue3.format}`;
      }
      case "not_multiple_of":
        return `Nieprawidłowa liczba: musi być wielokrotnością ${issue3.divisor}`;
      case "unrecognized_keys":
        return `Nierozpoznane klucze${issue3.keys.length > 1 ? "s" : ""}: ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return `Nieprawidłowy klucz w ${issue3.origin}`;
      case "invalid_union":
        return "Nieprawidłowe dane wejściowe";
      case "invalid_element":
        return `Nieprawidłowa wartość w ${issue3.origin}`;
      default:
        return "Nieprawidłowe dane wejściowe";
    }
  };
};
function pl_default() {
  return {
    localeError: error42()
  };
}

// node_modules/zod/v4/locales/pt.js
var error43 = () => {
  let Sizable = {
    string: { unit: "caracteres" },
    file: { unit: "bytes" },
    array: { unit: "elementos" },
    set: { unit: "elementos" },
    map: { unit: "entradas" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "a entrada",
    email: "o endereço de e-mail",
    url: "o URL",
    emoji: "o emoji",
    uuid: "o UUID",
    uuidv4: "o UUIDv4",
    uuidv6: "o UUIDv6",
    nanoid: "o nanoid",
    guid: "o GUID",
    cuid: "o cuid",
    cuid2: "o cuid2",
    ulid: "o ULID",
    xid: "o XID",
    ksuid: "o KSUID",
    datetime: "a data e hora ISO",
    date: "a data ISO",
    time: "a hora ISO",
    duration: "a duração ISO",
    ipv4: "o endereço IPv4",
    ipv6: "o endereço IPv6",
    mac: "o endereço MAC",
    cidrv4: "o intervalo de endereços IPv4",
    cidrv6: "o intervalo de endereços IPv6",
    base64: "o texto codificado em base64",
    base64url: "o texto codificado em base64url",
    json_string: "o texto JSON",
    e164: "o número E.164",
    credit_card: "o número de cartão de crédito",
    currency_code: "o código de moeda",
    iban: "o IBAN",
    jwt: "o JWT",
    template_literal: "a entrada"
  }, Gender = {
    masculine: { definite: "o", indefinite: "um" },
    feminine: { definite: "a", indefinite: "uma" }
  }, TypeDictionary = {
    string: { name: "texto", articles: Gender.masculine },
    number: { name: "número", articles: Gender.masculine },
    int: { name: "número inteiro", articles: Gender.masculine },
    boolean: { name: "valor booleano", articles: Gender.masculine },
    bigint: { name: "número bigint", articles: Gender.masculine },
    symbol: { name: "símbolo", articles: Gender.masculine },
    undefined: { name: 'valor "undefined"', articles: Gender.masculine },
    null: { name: 'valor "nulo"', articles: Gender.masculine },
    never: { name: 'valor "never"', articles: Gender.masculine },
    void: { name: 'valor "void"', articles: Gender.masculine },
    date: { name: "data", articles: Gender.feminine },
    array: { name: "vetor", articles: Gender.masculine },
    object: { name: "objeto", articles: Gender.masculine },
    tuple: { name: "tuplo", articles: Gender.masculine },
    record: { name: "registo", articles: Gender.masculine },
    map: { name: "mapa", articles: Gender.masculine },
    set: { name: "conjunto", articles: Gender.masculine },
    file: { name: "ficheiro", articles: Gender.masculine },
    nonoptional: { name: "valor não opcional", articles: Gender.masculine },
    nan: { name: 'valor "NaN"', articles: Gender.masculine },
    // Compatibility: "nan" -> "NaN" for display
    function: { name: "função", articles: Gender.feminine }
  };
  function translateOriginWithArticle(type, articleType) {
    let translatedValue = TypeDictionary[type] ?? { name: `valor "${type}"`, articles: Gender.masculine };
    return `${translatedValue.articles[articleType]} ${translatedValue.name}`;
  }
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = translateOriginWithArticle(issue3.expected, "indefinite"), receivedType = parsedType(issue3.input), received = translateOriginWithArticle(receivedType, "indefinite");
        return `Entrada inválida: esperava ${expected2}, recebeu ${received}`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `Entrada inválida: esperava ${stringifyPrimitive(issue3.values[0])}` : `Opção inválida: esperava uma das seguintes opções: ${joinValues(issue3.values, "|")}`;
      case "too_big": {
        let adj = issue3.inclusive ? "<=" : "<", sizing = getSizing(issue3.origin);
        return sizing ? `Demasiado grande: esperava que ${translateOriginWithArticle(issue3.origin, "definite")} tivesse ${adj} ${issue3.maximum.toString()} ${sizing.unit ?? "elementos"}` : `Demasiado grande: esperava que ${translateOriginWithArticle(issue3.origin, "definite")} fosse ${adj} ${issue3.maximum.toString()}`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? ">=" : ">", sizing = getSizing(issue3.origin);
        return sizing ? `Demasiado pequeno: esperava que ${translateOriginWithArticle(issue3.origin, "definite")} tivesse ${adj} ${issue3.minimum.toString()} ${sizing.unit ?? "elementos"}` : `Demasiado pequeno: esperava que ${translateOriginWithArticle(issue3.origin, "definite")} fosse ${adj} ${issue3.minimum.toString()}`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `Texto inválido: deve começar por "${_issue.prefix}"` : _issue.format === "ends_with" ? `Texto inválido: deve terminar em "${_issue.suffix}"` : _issue.format === "includes" ? `Texto inválido: deve incluir "${_issue.includes}"` : _issue.format === "regex" ? `Texto inválido: deve corresponder ao padrão ${_issue.pattern}` : `Formato d${FormatDictionary[_issue.format] ?? issue3.format} inválido`;
      }
      case "not_multiple_of":
        return `Número inválido: deve ser múltiplo de ${issue3.divisor}`;
      case "unrecognized_keys": {
        let plural2 = issue3.keys.length > 1 ? "s" : "";
        return `Chave${plural2} inválida${plural2}: ${joinValues(issue3.keys, ", ")}`;
      }
      case "invalid_key":
        return `Entrada inválida n${translateOriginWithArticle(issue3.origin, "definite")}`;
      case "invalid_union":
        return issue3.options && Array.isArray(issue3.options) && issue3.options.length > 0 ? `Valor de discriminação inválido. Esperava ${issue3.options.map((o) => `'${o}'`).join(" | ")}` : "Entrada inválida";
      case "invalid_element":
        return `Entrada inválida n${translateOriginWithArticle(issue3.origin, "definite")}`;
      default:
        return "Entrada inválida";
    }
  };
};
function pt_default() {
  return {
    localeError: error43()
  };
}

// node_modules/zod/v4/locales/pt-BR.js
var error44 = () => {
  let Sizable = {
    string: { unit: "caracteres" },
    file: { unit: "bytes" },
    array: { unit: "elementos" },
    set: { unit: "elementos" },
    map: { unit: "entradas" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "a entrada",
    email: "o endereço de e-mail",
    url: "o URL",
    emoji: "o emoji",
    uuid: "o UUID",
    uuidv4: "o UUIDv4",
    uuidv6: "o UUIDv6",
    nanoid: "o nanoid",
    guid: "o GUID",
    cuid: "o cuid",
    cuid2: "o cuid2",
    ulid: "o ULID",
    xid: "o XID",
    ksuid: "o KSUID",
    datetime: "a data e hora ISO",
    date: "a data ISO",
    time: "a hora ISO",
    duration: "a duração ISO",
    ipv4: "o endereço IPv4",
    ipv6: "o endereço IPv6",
    mac: "o endereço MAC",
    cidrv4: "a faixa de endereços IPv4",
    cidrv6: "a faixa de endereços IPv6",
    base64: "o texto codificado em base64",
    base64url: "o texto codificado em base64url",
    json_string: "o texto JSON",
    e164: "o número E.164",
    credit_card: "o número de cartão de crédito",
    currency_code: "o código de moeda",
    iban: "o IBAN",
    jwt: "o JWT",
    template_literal: "a entrada"
  }, Gender = {
    masculine: { definite: "o", indefinite: "um" },
    feminine: { definite: "a", indefinite: "uma" }
  }, TypeDictionary = {
    string: { name: "texto", articles: Gender.masculine },
    number: { name: "número", articles: Gender.masculine },
    int: { name: "número inteiro", articles: Gender.masculine },
    boolean: { name: "valor booleano", articles: Gender.masculine },
    bigint: { name: "número bigint", articles: Gender.masculine },
    symbol: { name: "símbolo", articles: Gender.masculine },
    undefined: { name: 'valor "undefined"', articles: Gender.masculine },
    null: { name: 'valor "nulo"', articles: Gender.masculine },
    never: { name: 'valor "never"', articles: Gender.masculine },
    void: { name: 'valor "void"', articles: Gender.masculine },
    date: { name: "data", articles: Gender.feminine },
    array: { name: "vetor", articles: Gender.masculine },
    object: { name: "objeto", articles: Gender.masculine },
    tuple: { name: "tupla", articles: Gender.feminine },
    record: { name: "registro", articles: Gender.masculine },
    map: { name: "mapa", articles: Gender.masculine },
    set: { name: "conjunto", articles: Gender.masculine },
    file: { name: "arquivo", articles: Gender.masculine },
    nonoptional: { name: "valor não opcional", articles: Gender.masculine },
    nan: { name: 'valor "NaN"', articles: Gender.masculine },
    // Compatibility: "nan" -> "NaN" for display
    function: { name: "função", articles: Gender.feminine }
  };
  function translateOriginWithArticle(type, articleType) {
    let translatedValue = TypeDictionary[type] ?? { name: `valor "${type}"`, articles: Gender.masculine };
    return `${translatedValue.articles[articleType]} ${translatedValue.name}`;
  }
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = translateOriginWithArticle(issue3.expected, "indefinite"), receivedType = parsedType(issue3.input), received = translateOriginWithArticle(receivedType, "indefinite");
        return `Entrada inválida: esperava ${expected2}, recebeu ${received}`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `Entrada inválida: esperava ${stringifyPrimitive(issue3.values[0])}` : `Opção inválida: esperava uma das seguintes opções: ${joinValues(issue3.values, "|")}`;
      case "too_big": {
        let adj = issue3.inclusive ? "<=" : "<", sizing = getSizing(issue3.origin);
        return sizing ? `Grande demais: esperava que ${translateOriginWithArticle(issue3.origin, "definite")} tivesse ${adj} ${issue3.maximum.toString()} ${sizing.unit ?? "elementos"}` : `Grande demais: esperava que ${translateOriginWithArticle(issue3.origin, "definite")} fosse ${adj} ${issue3.maximum.toString()}`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? ">=" : ">", sizing = getSizing(issue3.origin);
        return sizing ? `Pequeno demais: esperava que ${translateOriginWithArticle(issue3.origin, "definite")} tivesse ${adj} ${issue3.minimum.toString()} ${sizing.unit ?? "elementos"}` : `Pequeno demais: esperava que ${translateOriginWithArticle(issue3.origin, "definite")} fosse ${adj} ${issue3.minimum.toString()}`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `Texto inválido: deve começar com "${_issue.prefix}"` : _issue.format === "ends_with" ? `Texto inválido: deve terminar com "${_issue.suffix}"` : _issue.format === "includes" ? `Texto inválido: deve incluir "${_issue.includes}"` : _issue.format === "regex" ? `Texto inválido: deve corresponder ao padrão ${_issue.pattern}` : `Formato d${FormatDictionary[_issue.format] ?? issue3.format} inválido`;
      }
      case "not_multiple_of":
        return `Número inválido: deve ser múltiplo de ${issue3.divisor}`;
      case "unrecognized_keys": {
        let plural2 = issue3.keys.length > 1 ? "s" : "";
        return `Chave${plural2} inválida${plural2}: ${joinValues(issue3.keys, ", ")}`;
      }
      case "invalid_key":
        return `Entrada inválida n${translateOriginWithArticle(issue3.origin, "definite")}`;
      case "invalid_union":
        return issue3.options && Array.isArray(issue3.options) && issue3.options.length > 0 ? `Valor de discriminação inválido. Esperava ${issue3.options.map((o) => `'${o}'`).join(" | ")}` : "Entrada inválida";
      case "invalid_element":
        return `Entrada inválida n${translateOriginWithArticle(issue3.origin, "definite")}`;
      default:
        return "Entrada inválida";
    }
  };
};
function pt_BR_default() {
  return {
    localeError: error44()
  };
}

// node_modules/zod/v4/locales/ro.js
var error45 = () => {
  let Sizable = {
    string: { unit: "caractere", verb: "să aibă" },
    file: { unit: "octeți", verb: "să aibă" },
    array: { unit: "elemente", verb: "să aibă" },
    set: { unit: "elemente", verb: "să aibă" },
    map: { unit: "intrări", verb: "să aibă" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "intrare",
    email: "adresă de email",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "dată și oră ISO",
    date: "dată ISO",
    time: "oră ISO",
    duration: "durată ISO",
    ipv4: "adresă IPv4",
    ipv6: "adresă IPv6",
    mac: "adresă MAC",
    cidrv4: "interval IPv4",
    cidrv6: "interval IPv6",
    base64: "șir codat base64",
    base64url: "șir codat base64url",
    json_string: "șir JSON",
    e164: "număr E.164",
    credit_card: "număr de card de credit",
    currency_code: "cod valutar",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "intrare"
  }, TypeDictionary = {
    nan: "NaN",
    string: "șir",
    number: "număr",
    boolean: "boolean",
    function: "funcție",
    array: "matrice",
    object: "obiect",
    undefined: "nedefinit",
    symbol: "simbol",
    bigint: "număr mare",
    void: "void",
    never: "never",
    map: "hartă",
    set: "set"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return `Intrare invalidă: așteptat ${expected2}, primit ${received}`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `Intrare invalidă: așteptat ${stringifyPrimitive(issue3.values[0])}` : `Opțiune invalidă: așteptat una dintre ${joinValues(issue3.values, "|")}`;
      case "too_big": {
        let adj = issue3.inclusive ? "<=" : "<", sizing = getSizing(issue3.origin);
        return sizing ? `Prea mare: așteptat ca ${issue3.origin ?? "valoarea"} ${sizing.verb} ${adj}${issue3.maximum.toString()} ${sizing.unit ?? "elemente"}` : `Prea mare: așteptat ca ${issue3.origin ?? "valoarea"} să fie ${adj}${issue3.maximum.toString()}`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? ">=" : ">", sizing = getSizing(issue3.origin);
        return sizing ? `Prea mic: așteptat ca ${issue3.origin} ${sizing.verb} ${adj}${issue3.minimum.toString()} ${sizing.unit}` : `Prea mic: așteptat ca ${issue3.origin} să fie ${adj}${issue3.minimum.toString()}`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `Șir invalid: trebuie să înceapă cu "${_issue.prefix}"` : _issue.format === "ends_with" ? `Șir invalid: trebuie să se termine cu "${_issue.suffix}"` : _issue.format === "includes" ? `Șir invalid: trebuie să includă "${_issue.includes}"` : _issue.format === "regex" ? `Șir invalid: trebuie să se potrivească cu modelul ${_issue.pattern}` : `Format invalid: ${FormatDictionary[_issue.format] ?? issue3.format}`;
      }
      case "not_multiple_of":
        return `Număr invalid: trebuie să fie multiplu de ${issue3.divisor}`;
      case "unrecognized_keys":
        return `Chei nerecunoscute: ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return `Cheie invalidă în ${issue3.origin}`;
      case "invalid_union":
        return "Intrare invalidă";
      case "invalid_element":
        return `Valoare invalidă în ${issue3.origin}`;
      default:
        return "Intrare invalidă";
    }
  };
};
function ro_default() {
  return {
    localeError: error45()
  };
}

// node_modules/zod/v4/locales/ru.js
function getRussianPlural(count2, one, few, many) {
  let absCount = Math.abs(count2), lastDigit = absCount % 10, lastTwoDigits = absCount % 100;
  return lastTwoDigits >= 11 && lastTwoDigits <= 19 ? many : lastDigit === 1 ? one : lastDigit >= 2 && lastDigit <= 4 ? few : many;
}
var error46 = () => {
  let Sizable = {
    string: {
      unit: {
        one: "символ",
        few: "символа",
        many: "символов"
      },
      verb: "иметь"
    },
    file: {
      unit: {
        one: "байт",
        few: "байта",
        many: "байт"
      },
      verb: "иметь"
    },
    array: {
      unit: {
        one: "элемент",
        few: "элемента",
        many: "элементов"
      },
      verb: "иметь"
    },
    set: {
      unit: {
        one: "элемент",
        few: "элемента",
        many: "элементов"
      },
      verb: "иметь"
    },
    map: {
      unit: {
        one: "элемент",
        few: "элемента",
        many: "элементов"
      },
      verb: "иметь"
    }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "ввод",
    email: "email адрес",
    url: "URL",
    emoji: "эмодзи",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO дата и время",
    date: "ISO дата",
    time: "ISO время",
    duration: "ISO длительность",
    ipv4: "IPv4 адрес",
    ipv6: "IPv6 адрес",
    mac: "MAC адрес",
    cidrv4: "IPv4 диапазон",
    cidrv6: "IPv6 диапазон",
    base64: "строка в формате base64",
    base64url: "строка в формате base64url",
    json_string: "JSON строка",
    e164: "номер E.164",
    credit_card: "номер кредитной карты",
    currency_code: "код валюты",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "ввод"
  }, TypeDictionary = {
    nan: "NaN",
    number: "число",
    array: "массив"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return /^[A-Z]/.test(issue3.expected) ? `Неверный ввод: ожидалось instanceof ${issue3.expected}, получено ${received}` : `Неверный ввод: ожидалось ${expected2}, получено ${received}`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `Неверный ввод: ожидалось ${stringifyPrimitive(issue3.values[0])}` : `Неверный вариант: ожидалось одно из ${joinValues(issue3.values, "|")}`;
      case "too_big": {
        let adj = issue3.inclusive ? "<=" : "<", sizing = getSizing(issue3.origin);
        if (sizing) {
          let maxValue = Number(issue3.maximum), unit = getRussianPlural(maxValue, sizing.unit.one, sizing.unit.few, sizing.unit.many);
          return `Слишком большое значение: ожидалось, что ${issue3.origin ?? "значение"} будет иметь ${adj}${issue3.maximum.toString()} ${unit}`;
        }
        return `Слишком большое значение: ожидалось, что ${issue3.origin ?? "значение"} будет ${adj}${issue3.maximum.toString()}`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? ">=" : ">", sizing = getSizing(issue3.origin);
        if (sizing) {
          let minValue = Number(issue3.minimum), unit = getRussianPlural(minValue, sizing.unit.one, sizing.unit.few, sizing.unit.many);
          return `Слишком маленькое значение: ожидалось, что ${issue3.origin} будет иметь ${adj}${issue3.minimum.toString()} ${unit}`;
        }
        return `Слишком маленькое значение: ожидалось, что ${issue3.origin} будет ${adj}${issue3.minimum.toString()}`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `Неверная строка: должна начинаться с "${_issue.prefix}"` : _issue.format === "ends_with" ? `Неверная строка: должна заканчиваться на "${_issue.suffix}"` : _issue.format === "includes" ? `Неверная строка: должна содержать "${_issue.includes}"` : _issue.format === "regex" ? `Неверная строка: должна соответствовать шаблону ${_issue.pattern}` : `Неверный ${FormatDictionary[_issue.format] ?? issue3.format}`;
      }
      case "not_multiple_of":
        return `Неверное число: должно быть кратным ${issue3.divisor}`;
      case "unrecognized_keys":
        return `Нераспознанн${issue3.keys.length > 1 ? "ые" : "ый"} ключ${issue3.keys.length > 1 ? "и" : ""}: ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return `Неверный ключ в ${issue3.origin}`;
      case "invalid_union":
        return "Неверные входные данные";
      case "invalid_element":
        return `Неверное значение в ${issue3.origin}`;
      default:
        return "Неверные входные данные";
    }
  };
};
function ru_default() {
  return {
    localeError: error46()
  };
}

// node_modules/zod/v4/locales/sk.js
var error47 = () => {
  let Sizable = {
    string: { unit: "znakov", verb: "mať" },
    file: { unit: "bajtov", verb: "mať" },
    array: { unit: "prvkov", verb: "mať" },
    set: { unit: "prvkov", verb: "mať" },
    map: { unit: "položiek", verb: "mať" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "regulárny výraz",
    email: "e-mailová adresa",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "dátum a čas vo formáte ISO",
    date: "dátum vo formáte ISO",
    time: "čas vo formáte ISO",
    duration: "doba trvania ISO",
    ipv4: "IPv4 adresa",
    ipv6: "IPv6 adresa",
    mac: "MAC adresa",
    cidrv4: "rozsah IPv4",
    cidrv6: "rozsah IPv6",
    base64: "reťazec zakódovaný vo formáte base64",
    base64url: "reťazec zakódovaný vo formáte base64url",
    json_string: "reťazec vo formáte JSON",
    e164: "číslo E.164",
    credit_card: "číslo kreditnej karty",
    currency_code: "kód meny",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "vstup"
  }, TypeDictionary = {
    nan: "NaN",
    number: "číslo",
    string: "reťazec",
    function: "funkcia",
    array: "pole"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return /^[A-Z]/.test(issue3.expected) ? `Neplatný vstup: očakávané instanceof ${issue3.expected}, obdržané ${received}` : `Neplatný vstup: očakávané ${expected2}, obdržané ${received}`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `Neplatný vstup: očakávané ${stringifyPrimitive(issue3.values[0])}` : `Neplatný vstup: očakávaná jedna z hodnôt ${joinValues(issue3.values, "|")}`;
      case "too_big": {
        let adj = issue3.inclusive ? "<=" : "<", sizing = getSizing(issue3.origin);
        return sizing ? `Hodnota je príliš veľká: ${issue3.origin ?? "hodnota"} musí mať ${adj}${issue3.maximum.toString()} ${sizing.unit ?? "prvkov"}` : `Hodnota je príliš veľká: ${issue3.origin ?? "hodnota"} musí byť ${adj}${issue3.maximum.toString()}`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? ">=" : ">", sizing = getSizing(issue3.origin);
        return sizing ? `Hodnota je príliš malá: ${issue3.origin ?? "hodnota"} musí mať ${adj}${issue3.minimum.toString()} ${sizing.unit ?? "prvkov"}` : `Hodnota je príliš malá: ${issue3.origin ?? "hodnota"} musí byť ${adj}${issue3.minimum.toString()}`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `Neplatný reťazec: musí začínať na "${_issue.prefix}"` : _issue.format === "ends_with" ? `Neplatný reťazec: musí končiť na "${_issue.suffix}"` : _issue.format === "includes" ? `Neplatný reťazec: musí obsahovať "${_issue.includes}"` : _issue.format === "regex" ? `Neplatný reťazec: musí zodpovedať vzoru ${_issue.pattern}` : `Neplatný formát ${FormatDictionary[_issue.format] ?? issue3.format}`;
      }
      case "not_multiple_of":
        return `Neplatné číslo: musí byť násobkom ${issue3.divisor}`;
      case "unrecognized_keys":
        return `Neznáme klúče: ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return `Neplatný klúč v ${issue3.origin}`;
      case "invalid_union":
        return "Neplatný vstup";
      case "invalid_element":
        return `Neplatná hodnota v ${issue3.origin}`;
      default:
        return "Neplatný vstup";
    }
  };
};
function sk_default() {
  return {
    localeError: error47()
  };
}

// node_modules/zod/v4/locales/sl.js
var error48 = () => {
  let Sizable = {
    string: { unit: "znakov", verb: "imeti" },
    file: { unit: "bajtov", verb: "imeti" },
    array: { unit: "elementov", verb: "imeti" },
    set: { unit: "elementov", verb: "imeti" },
    map: { unit: "elementov", verb: "imeti" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "vnos",
    email: "e-poštni naslov",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO datum in čas",
    date: "ISO datum",
    time: "ISO čas",
    duration: "ISO trajanje",
    ipv4: "IPv4 naslov",
    ipv6: "IPv6 naslov",
    mac: "MAC naslov",
    cidrv4: "obseg IPv4",
    cidrv6: "obseg IPv6",
    base64: "base64 kodiran niz",
    base64url: "base64url kodiran niz",
    json_string: "JSON niz",
    e164: "E.164 številka",
    credit_card: "številka kreditne kartice",
    currency_code: "koda valute",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "vnos"
  }, TypeDictionary = {
    nan: "NaN",
    number: "število",
    array: "tabela"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return /^[A-Z]/.test(issue3.expected) ? `Neveljaven vnos: pričakovano instanceof ${issue3.expected}, prejeto ${received}` : `Neveljaven vnos: pričakovano ${expected2}, prejeto ${received}`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `Neveljaven vnos: pričakovano ${stringifyPrimitive(issue3.values[0])}` : `Neveljavna možnost: pričakovano eno izmed ${joinValues(issue3.values, "|")}`;
      case "too_big": {
        let adj = issue3.inclusive ? "<=" : "<", sizing = getSizing(issue3.origin);
        return sizing ? `Preveliko: pričakovano, da bo ${issue3.origin ?? "vrednost"} imelo ${adj}${issue3.maximum.toString()} ${sizing.unit ?? "elementov"}` : `Preveliko: pričakovano, da bo ${issue3.origin ?? "vrednost"} ${adj}${issue3.maximum.toString()}`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? ">=" : ">", sizing = getSizing(issue3.origin);
        return sizing ? `Premajhno: pričakovano, da bo ${issue3.origin} imelo ${adj}${issue3.minimum.toString()} ${sizing.unit}` : `Premajhno: pričakovano, da bo ${issue3.origin} ${adj}${issue3.minimum.toString()}`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `Neveljaven niz: mora se začeti z "${_issue.prefix}"` : _issue.format === "ends_with" ? `Neveljaven niz: mora se končati z "${_issue.suffix}"` : _issue.format === "includes" ? `Neveljaven niz: mora vsebovati "${_issue.includes}"` : _issue.format === "regex" ? `Neveljaven niz: mora ustrezati vzorcu ${_issue.pattern}` : `Neveljaven ${FormatDictionary[_issue.format] ?? issue3.format}`;
      }
      case "not_multiple_of":
        return `Neveljavno število: mora biti večkratnik ${issue3.divisor}`;
      case "unrecognized_keys":
        return `Neprepoznan${issue3.keys.length > 1 ? "i ključi" : " ključ"}: ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return `Neveljaven ključ v ${issue3.origin}`;
      case "invalid_union":
        return "Neveljaven vnos";
      case "invalid_element":
        return `Neveljavna vrednost v ${issue3.origin}`;
      default:
        return "Neveljaven vnos";
    }
  };
};
function sl_default() {
  return {
    localeError: error48()
  };
}

// node_modules/zod/v4/locales/sv.js
var error49 = () => {
  let Sizable = {
    string: { unit: "tecken", verb: "att ha" },
    file: { unit: "bytes", verb: "att ha" },
    array: { unit: "objekt", verb: "att innehålla" },
    set: { unit: "objekt", verb: "att innehålla" },
    map: { unit: "objekt", verb: "att innehålla" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "reguljärt uttryck",
    email: "e-postadress",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO-datum och tid",
    date: "ISO-datum",
    time: "ISO-tid",
    duration: "ISO-varaktighet",
    ipv4: "IPv4-adress",
    ipv6: "IPv6-adress",
    mac: "MAC-adress",
    cidrv4: "IPv4-spektrum",
    cidrv6: "IPv6-spektrum",
    base64: "base64-kodad sträng",
    base64url: "base64url-kodad sträng",
    json_string: "JSON-sträng",
    e164: "E.164-nummer",
    credit_card: "kreditkortsnummer",
    currency_code: "valutakod",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "mall-literal"
  }, TypeDictionary = {
    nan: "NaN",
    number: "antal",
    array: "lista"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return /^[A-Z]/.test(issue3.expected) ? `Ogiltig inmatning: förväntat instanceof ${issue3.expected}, fick ${received}` : `Ogiltig inmatning: förväntat ${expected2}, fick ${received}`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `Ogiltig inmatning: förväntat ${stringifyPrimitive(issue3.values[0])}` : `Ogiltigt val: förväntade en av ${joinValues(issue3.values, "|")}`;
      case "too_big": {
        let adj = issue3.inclusive ? "<=" : "<", sizing = getSizing(issue3.origin);
        return sizing ? `För stor(t): förväntade ${issue3.origin ?? "värdet"} att ha ${adj}${issue3.maximum.toString()} ${sizing.unit ?? "element"}` : `För stor(t): förväntat ${issue3.origin ?? "värdet"} att ha ${adj}${issue3.maximum.toString()}`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? ">=" : ">", sizing = getSizing(issue3.origin);
        return sizing ? `För lite(t): förväntade ${issue3.origin ?? "värdet"} att ha ${adj}${issue3.minimum.toString()} ${sizing.unit}` : `För lite(t): förväntade ${issue3.origin ?? "värdet"} att ha ${adj}${issue3.minimum.toString()}`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `Ogiltig sträng: måste börja med "${_issue.prefix}"` : _issue.format === "ends_with" ? `Ogiltig sträng: måste sluta med "${_issue.suffix}"` : _issue.format === "includes" ? `Ogiltig sträng: måste innehålla "${_issue.includes}"` : _issue.format === "regex" ? `Ogiltig sträng: måste matcha mönstret "${_issue.pattern}"` : `Ogiltig(t) ${FormatDictionary[_issue.format] ?? issue3.format}`;
      }
      case "not_multiple_of":
        return `Ogiltigt tal: måste vara en multipel av ${issue3.divisor}`;
      case "unrecognized_keys":
        return `${issue3.keys.length > 1 ? "Okända nycklar" : "Okänd nyckel"}: ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return `Ogiltig nyckel i ${issue3.origin ?? "värdet"}`;
      case "invalid_union":
        return "Ogiltig input";
      case "invalid_element":
        return `Ogiltigt värde i ${issue3.origin ?? "värdet"}`;
      default:
        return "Ogiltig input";
    }
  };
};
function sv_default() {
  return {
    localeError: error49()
  };
}

// node_modules/zod/v4/locales/ta.js
var error50 = () => {
  let Sizable = {
    string: { unit: "எழுத்துக்கள்", verb: "கொண்டிருக்க வேண்டும்" },
    file: { unit: "பைட்டுகள்", verb: "கொண்டிருக்க வேண்டும்" },
    array: { unit: "உறுப்புகள்", verb: "கொண்டிருக்க வேண்டும்" },
    set: { unit: "உறுப்புகள்", verb: "கொண்டிருக்க வேண்டும்" },
    map: { unit: "உறுப்புகள்", verb: "கொண்டிருக்க வேண்டும்" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "உள்ளீடு",
    email: "மின்னஞ்சல் முகவரி",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO தேதி நேரம்",
    date: "ISO தேதி",
    time: "ISO நேரம்",
    duration: "ISO கால அளவு",
    ipv4: "IPv4 முகவரி",
    ipv6: "IPv6 முகவரி",
    mac: "MAC முகவரி",
    cidrv4: "IPv4 வரம்பு",
    cidrv6: "IPv6 வரம்பு",
    base64: "base64-encoded சரம்",
    base64url: "base64url-encoded சரம்",
    json_string: "JSON சரம்",
    e164: "E.164 எண்",
    credit_card: "கடன் அட்டை எண்",
    currency_code: "நாணயக் குறியீடு",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "input"
  }, TypeDictionary = {
    nan: "NaN",
    number: "எண்",
    array: "அணி",
    null: "வெறுமை"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return /^[A-Z]/.test(issue3.expected) ? `தவறான உள்ளீடு: எதிர்பார்க்கப்பட்டது instanceof ${issue3.expected}, பெறப்பட்டது ${received}` : `தவறான உள்ளீடு: எதிர்பார்க்கப்பட்டது ${expected2}, பெறப்பட்டது ${received}`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `தவறான உள்ளீடு: எதிர்பார்க்கப்பட்டது ${stringifyPrimitive(issue3.values[0])}` : `தவறான விருப்பம்: எதிர்பார்க்கப்பட்டது ${joinValues(issue3.values, "|")} இல் ஒன்று`;
      case "too_big": {
        let adj = issue3.inclusive ? "<=" : "<", sizing = getSizing(issue3.origin);
        return sizing ? `மிக பெரியது: எதிர்பார்க்கப்பட்டது ${issue3.origin ?? "மதிப்பு"} ${adj}${issue3.maximum.toString()} ${sizing.unit ?? "உறுப்புகள்"} ஆக இருக்க வேண்டும்` : `மிக பெரியது: எதிர்பார்க்கப்பட்டது ${issue3.origin ?? "மதிப்பு"} ${adj}${issue3.maximum.toString()} ஆக இருக்க வேண்டும்`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? ">=" : ">", sizing = getSizing(issue3.origin);
        return sizing ? `மிகச் சிறியது: எதிர்பார்க்கப்பட்டது ${issue3.origin} ${adj}${issue3.minimum.toString()} ${sizing.unit} ஆக இருக்க வேண்டும்` : `மிகச் சிறியது: எதிர்பார்க்கப்பட்டது ${issue3.origin} ${adj}${issue3.minimum.toString()} ஆக இருக்க வேண்டும்`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `தவறான சரம்: "${_issue.prefix}" இல் தொடங்க வேண்டும்` : _issue.format === "ends_with" ? `தவறான சரம்: "${_issue.suffix}" இல் முடிவடைய வேண்டும்` : _issue.format === "includes" ? `தவறான சரம்: "${_issue.includes}" ஐ உள்ளடக்க வேண்டும்` : _issue.format === "regex" ? `தவறான சரம்: ${_issue.pattern} முறைபாட்டுடன் பொருந்த வேண்டும்` : `தவறான ${FormatDictionary[_issue.format] ?? issue3.format}`;
      }
      case "not_multiple_of":
        return `தவறான எண்: ${issue3.divisor} இன் பலமாக இருக்க வேண்டும்`;
      case "unrecognized_keys":
        return `அடையாளம் தெரியாத விசை${issue3.keys.length > 1 ? "கள்" : ""}: ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return `${issue3.origin} இல் தவறான விசை`;
      case "invalid_union":
        return "தவறான உள்ளீடு";
      case "invalid_element":
        return `${issue3.origin} இல் தவறான மதிப்பு`;
      default:
        return "தவறான உள்ளீடு";
    }
  };
};
function ta_default() {
  return {
    localeError: error50()
  };
}

// node_modules/zod/v4/locales/tg.js
var error51 = () => {
  let Sizable = {
    string: { unit: "аломат", verb: "дошта бошад" },
    file: { unit: "байт", verb: "дошта бошад" },
    array: { unit: "унсур", verb: "дошта бошад" },
    set: { unit: "унсур", verb: "дошта бошад" },
    map: { unit: "сабт", verb: "дошта бошад" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "вуруд",
    email: "суроғаи email",
    url: "URL",
    emoji: "эмоҷи",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "санаву вақти ISO",
    date: "санаи ISO",
    time: "вақти ISO",
    duration: "давомнокии ISO",
    ipv4: "суроғаи IPv4",
    ipv6: "суроғаи IPv6",
    mac: "суроғаи MAC",
    cidrv4: "маҳдудаи IPv4",
    cidrv6: "маҳдудаи IPv6",
    base64: "сатри дар формати base64",
    base64url: "сатри дар формати base64url",
    json_string: "сатри JSON",
    e164: "рақами E.164",
    credit_card: "рақами корти кредитӣ",
    currency_code: "рамзи асъор",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "вуруд"
  }, TypeDictionary = {
    nan: "NaN",
    number: "рақам",
    string: "сатр",
    array: "массив",
    object: "объект",
    date: "сана"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return `Вуруди нодуруст: ${expected2} интизор мерафт, ${received} гирифта шуд`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `Вуруди нодуруст: ${stringifyPrimitive(issue3.values[0])} интизор мерафт` : `Интихоби нодуруст: яке аз ${joinValues(issue3.values, "|")} интизор мерафт`;
      case "too_big": {
        let adj = issue3.inclusive ? "<=" : "<", sizing = getSizing(issue3.origin);
        return sizing ? `Хеле калон: ${issue3.origin ?? "қимат"} бояд ${adj}${issue3.maximum.toString()} ${sizing.unit} ${sizing.verb}` : `Хеле калон: ${issue3.origin ?? "қимат"} бояд ${adj}${issue3.maximum.toString()} бошад`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? ">=" : ">", sizing = getSizing(issue3.origin);
        return sizing ? `Хеле хурд: ${issue3.origin} бояд ${adj}${issue3.minimum.toString()} ${sizing.unit} ${sizing.verb}` : `Хеле хурд: ${issue3.origin} бояд ${adj}${issue3.minimum.toString()} бошад`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `Сатри нодуруст: бояд бо "${_issue.prefix}" оғоз шавад` : _issue.format === "ends_with" ? `Сатри нодуруст: бояд бо "${_issue.suffix}" анҷом ёбад` : _issue.format === "includes" ? `Сатри нодуруст: бояд "${_issue.includes}"-ро дар бар гирад` : _issue.format === "regex" ? `Сатри нодуруст: бояд ба намунаи ${_issue.pattern} мувофиқат кунад` : `${FormatDictionary[_issue.format] ?? issue3.format}-и нодуруст`;
      }
      case "not_multiple_of":
        return `Рақами нодуруст: бояд ба ${issue3.divisor} бе бақия тақсим шавад`;
      case "unrecognized_keys":
        return `Калид${issue3.keys.length > 1 ? "ҳои" : "и"} номаълум: ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return `Калиди нодуруст дар ${issue3.origin}`;
      case "invalid_union":
        return issue3.options && Array.isArray(issue3.options) && issue3.options.length > 0 ? `Қимати нодурусти дискриминатор: ${issue3.options.map((o) => `'${o}'`).join(" | ")} интизор мерафт` : "Вуруди нодуруст";
      case "invalid_element":
        return `Қимати нодуруст дар ${issue3.origin}`;
      default:
        return "Вуруди нодуруст";
    }
  };
};
function tg_default() {
  return {
    localeError: error51()
  };
}

// node_modules/zod/v4/locales/th.js
var error52 = () => {
  let Sizable = {
    string: { unit: "ตัวอักษร", verb: "ควรมี" },
    file: { unit: "ไบต์", verb: "ควรมี" },
    array: { unit: "รายการ", verb: "ควรมี" },
    set: { unit: "รายการ", verb: "ควรมี" },
    map: { unit: "รายการ", verb: "ควรมี" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "ข้อมูลที่ป้อน",
    email: "ที่อยู่อีเมล",
    url: "URL",
    emoji: "อิโมจิ",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "วันที่เวลาแบบ ISO",
    date: "วันที่แบบ ISO",
    time: "เวลาแบบ ISO",
    duration: "ช่วงเวลาแบบ ISO",
    ipv4: "ที่อยู่ IPv4",
    ipv6: "ที่อยู่ IPv6",
    mac: "ที่อยู่ MAC",
    cidrv4: "ช่วง IP แบบ IPv4",
    cidrv6: "ช่วง IP แบบ IPv6",
    base64: "ข้อความแบบ Base64",
    base64url: "ข้อความแบบ Base64 สำหรับ URL",
    json_string: "ข้อความแบบ JSON",
    e164: "เบอร์โทรศัพท์ระหว่างประเทศ (E.164)",
    credit_card: "หมายเลขบัตรเครดิต",
    currency_code: "รหัสสกุลเงิน",
    iban: "IBAN",
    jwt: "โทเคน JWT",
    template_literal: "ข้อมูลที่ป้อน"
  }, TypeDictionary = {
    nan: "NaN",
    number: "ตัวเลข",
    array: "อาร์เรย์ (Array)",
    null: "ไม่มีค่า (null)"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return /^[A-Z]/.test(issue3.expected) ? `ประเภทข้อมูลไม่ถูกต้อง: ควรเป็น instanceof ${issue3.expected} แต่ได้รับ ${received}` : `ประเภทข้อมูลไม่ถูกต้อง: ควรเป็น ${expected2} แต่ได้รับ ${received}`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `ค่าไม่ถูกต้อง: ควรเป็น ${stringifyPrimitive(issue3.values[0])}` : `ตัวเลือกไม่ถูกต้อง: ควรเป็นหนึ่งใน ${joinValues(issue3.values, "|")}`;
      case "too_big": {
        let adj = issue3.inclusive ? "ไม่เกิน" : "น้อยกว่า", sizing = getSizing(issue3.origin);
        return sizing ? `เกินกำหนด: ${issue3.origin ?? "ค่า"} ควรมี${adj} ${issue3.maximum.toString()} ${sizing.unit ?? "รายการ"}` : `เกินกำหนด: ${issue3.origin ?? "ค่า"} ควรมี${adj} ${issue3.maximum.toString()}`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? "อย่างน้อย" : "มากกว่า", sizing = getSizing(issue3.origin);
        return sizing ? `น้อยกว่ากำหนด: ${issue3.origin} ควรมี${adj} ${issue3.minimum.toString()} ${sizing.unit}` : `น้อยกว่ากำหนด: ${issue3.origin} ควรมี${adj} ${issue3.minimum.toString()}`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `รูปแบบไม่ถูกต้อง: ข้อความต้องขึ้นต้นด้วย "${_issue.prefix}"` : _issue.format === "ends_with" ? `รูปแบบไม่ถูกต้อง: ข้อความต้องลงท้ายด้วย "${_issue.suffix}"` : _issue.format === "includes" ? `รูปแบบไม่ถูกต้อง: ข้อความต้องมี "${_issue.includes}" อยู่ในข้อความ` : _issue.format === "regex" ? `รูปแบบไม่ถูกต้อง: ต้องตรงกับรูปแบบที่กำหนด ${_issue.pattern}` : `รูปแบบไม่ถูกต้อง: ${FormatDictionary[_issue.format] ?? issue3.format}`;
      }
      case "not_multiple_of":
        return `ตัวเลขไม่ถูกต้อง: ต้องเป็นจำนวนที่หารด้วย ${issue3.divisor} ได้ลงตัว`;
      case "unrecognized_keys":
        return `พบคีย์ที่ไม่รู้จัก: ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return `คีย์ไม่ถูกต้องใน ${issue3.origin}`;
      case "invalid_union":
        return "ข้อมูลไม่ถูกต้อง: ไม่ตรงกับรูปแบบยูเนียนที่กำหนดไว้";
      case "invalid_element":
        return `ข้อมูลไม่ถูกต้องใน ${issue3.origin}`;
      default:
        return "ข้อมูลไม่ถูกต้อง";
    }
  };
};
function th_default() {
  return {
    localeError: error52()
  };
}

// node_modules/zod/v4/locales/tk.js
var error53 = () => {
  let Sizable = {
    string: { unit: "simwol", verb: "bolmaly" },
    file: { unit: "baýt", verb: "bolmaly" },
    array: { unit: "elementler", verb: "bolmaly" },
    set: { unit: "elementler", verb: "bolmaly" },
    map: { unit: "elementler", verb: "bolmaly" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "giriş",
    email: "e-poçta salgysy",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO sene we wagt",
    date: "ISO sene",
    time: "ISO wagt",
    duration: "ISO wagt aralygy",
    ipv4: "IPv4 salgysy",
    ipv6: "IPv6 salgysy",
    mac: "MAC salgysy",
    cidrv4: "IPv4 aralygy",
    cidrv6: "IPv6 aralygy",
    base64: "base64 bilen şifrlenen setir",
    base64url: "base64url bilen şifrlenen setir",
    json_string: "JSON setiri",
    e164: "E.164 nomeri",
    credit_card: "kredit kartynyň nomeri",
    currency_code: "walýuta kody",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "şablon"
  }, TypeDictionary = {
    nan: "NaN"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return `Nädogry baha: garaşylan ${expected2} ýerine ${received} alyndy`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `Nädogry baha: ${stringifyPrimitive(issue3.values[0])} bolmaly` : `Nädogry saýlaw: aşakdakylardan biri bolmaly: ${joinValues(issue3.values, "|")}`;
      case "too_big": {
        let adj = issue3.inclusive ? "<=" : "<", sizing = getSizing(issue3.origin);
        return sizing ? `Has uly: garaşylýan ${issue3.origin ?? "baha"} ${adj} ${issue3.maximum.toString()} ${sizing.unit ?? "element"}` : `Has uly: garaşylýan ${issue3.origin ?? "baha"} ${adj} ${issue3.maximum.toString()}`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? ">=" : ">", sizing = getSizing(issue3.origin);
        return sizing ? `Has kiçi: garaşylýan ${issue3.origin} ${adj} ${issue3.minimum.toString()} ${sizing.unit}` : `Has kiçi: garaşylýan ${issue3.origin} ${adj} ${issue3.minimum.toString()}`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `Nädogry setir: "${_issue.prefix}" bilen başlamaly` : _issue.format === "ends_with" ? `Nädogry setir: "${_issue.suffix}" bilen gutarmaly` : _issue.format === "includes" ? `Nädogry setir: "${_issue.includes}" saklamaly` : _issue.format === "regex" ? `Nädogry setir: ${_issue.pattern} nusga laýyk bolmaly` : `Nädogry ${FormatDictionary[_issue.format] ?? issue3.format}`;
      }
      case "not_multiple_of":
        return `Nädogry san: ${issue3.divisor} bilen galyndysyz bölünmeli`;
      case "unrecognized_keys":
        return `Tanalmaýan açar${issue3.keys.length > 1 ? "lar" : ""}: ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return `${issue3.origin} içinde nädogry açar`;
      case "invalid_union":
        return "Nädogry baha";
      case "invalid_element":
        return `${issue3.origin} içinde nädogry baha`;
      default:
        return "Nädogry baha";
    }
  };
};
function tk_default() {
  return {
    localeError: error53()
  };
}

// node_modules/zod/v4/locales/tr.js
var error54 = () => {
  let Sizable = {
    string: { unit: "karakter", verb: "olmalı" },
    file: { unit: "bayt", verb: "olmalı" },
    array: { unit: "öğe", verb: "olmalı" },
    set: { unit: "öğe", verb: "olmalı" },
    map: { unit: "öğe", verb: "olmalı" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "girdi",
    email: "e-posta adresi",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO tarih ve saat",
    date: "ISO tarih",
    time: "ISO saat",
    duration: "ISO süre",
    ipv4: "IPv4 adresi",
    ipv6: "IPv6 adresi",
    mac: "MAC adresi",
    cidrv4: "IPv4 aralığı",
    cidrv6: "IPv6 aralığı",
    base64: "base64 ile şifrelenmiş metin",
    base64url: "base64url ile şifrelenmiş metin",
    json_string: "JSON dizesi",
    e164: "E.164 sayısı",
    credit_card: "kredi kartı numarası",
    currency_code: "para birimi kodu",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "Şablon dizesi"
  }, TypeDictionary = {
    nan: "NaN"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return /^[A-Z]/.test(issue3.expected) ? `Geçersiz değer: beklenen instanceof ${issue3.expected}, alınan ${received}` : `Geçersiz değer: beklenen ${expected2}, alınan ${received}`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `Geçersiz değer: beklenen ${stringifyPrimitive(issue3.values[0])}` : `Geçersiz seçenek: aşağıdakilerden biri olmalı: ${joinValues(issue3.values, "|")}`;
      case "too_big": {
        let adj = issue3.inclusive ? "<=" : "<", sizing = getSizing(issue3.origin);
        return sizing ? `Çok büyük: beklenen ${issue3.origin ?? "değer"} ${adj}${issue3.maximum.toString()} ${sizing.unit ?? "öğe"}` : `Çok büyük: beklenen ${issue3.origin ?? "değer"} ${adj}${issue3.maximum.toString()}`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? ">=" : ">", sizing = getSizing(issue3.origin);
        return sizing ? `Çok küçük: beklenen ${issue3.origin} ${adj}${issue3.minimum.toString()} ${sizing.unit}` : `Çok küçük: beklenen ${issue3.origin} ${adj}${issue3.minimum.toString()}`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `Geçersiz metin: "${_issue.prefix}" ile başlamalı` : _issue.format === "ends_with" ? `Geçersiz metin: "${_issue.suffix}" ile bitmeli` : _issue.format === "includes" ? `Geçersiz metin: "${_issue.includes}" içermeli` : _issue.format === "regex" ? `Geçersiz metin: ${_issue.pattern} desenine uymalı` : `Geçersiz ${FormatDictionary[_issue.format] ?? issue3.format}`;
      }
      case "not_multiple_of":
        return `Geçersiz sayı: ${issue3.divisor} ile tam bölünebilmeli`;
      case "unrecognized_keys":
        return `Tanınmayan anahtar${issue3.keys.length > 1 ? "lar" : ""}: ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return `${issue3.origin} içinde geçersiz anahtar`;
      case "invalid_union":
        return "Geçersiz değer";
      case "invalid_element":
        return `${issue3.origin} içinde geçersiz değer`;
      default:
        return "Geçersiz değer";
    }
  };
};
function tr_default() {
  return {
    localeError: error54()
  };
}

// node_modules/zod/v4/locales/uk.js
var error55 = () => {
  let Sizable = {
    string: { unit: "символів", verb: "матиме" },
    file: { unit: "байтів", verb: "матиме" },
    array: { unit: "елементів", verb: "матиме" },
    set: { unit: "елементів", verb: "матиме" },
    map: { unit: "елементів", verb: "матиме" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "вхідні дані",
    email: "адреса електронної пошти",
    url: "URL",
    emoji: "емодзі",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "дата та час ISO",
    date: "дата ISO",
    time: "час ISO",
    duration: "тривалість ISO",
    ipv4: "адреса IPv4",
    ipv6: "адреса IPv6",
    mac: "адреса MAC",
    cidrv4: "діапазон IPv4",
    cidrv6: "діапазон IPv6",
    base64: "рядок у кодуванні base64",
    base64url: "рядок у кодуванні base64url",
    json_string: "рядок JSON",
    e164: "номер E.164",
    credit_card: "номер кредитної картки",
    currency_code: "код валюти",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "вхідні дані"
  }, TypeDictionary = {
    nan: "NaN",
    number: "число",
    array: "масив"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return /^[A-Z]/.test(issue3.expected) ? `Неправильні вхідні дані: очікується instanceof ${issue3.expected}, отримано ${received}` : `Неправильні вхідні дані: очікується ${expected2}, отримано ${received}`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `Неправильні вхідні дані: очікується ${stringifyPrimitive(issue3.values[0])}` : `Неправильна опція: очікується одне з ${joinValues(issue3.values, "|")}`;
      case "too_big": {
        let adj = issue3.inclusive ? "<=" : "<", sizing = getSizing(issue3.origin);
        return sizing ? `Занадто велике: очікується, що ${issue3.origin ?? "значення"} ${sizing.verb} ${adj}${issue3.maximum.toString()} ${sizing.unit ?? "елементів"}` : `Занадто велике: очікується, що ${issue3.origin ?? "значення"} буде ${adj}${issue3.maximum.toString()}`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? ">=" : ">", sizing = getSizing(issue3.origin);
        return sizing ? `Занадто мале: очікується, що ${issue3.origin} ${sizing.verb} ${adj}${issue3.minimum.toString()} ${sizing.unit}` : `Занадто мале: очікується, що ${issue3.origin} буде ${adj}${issue3.minimum.toString()}`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `Неправильний рядок: повинен починатися з "${_issue.prefix}"` : _issue.format === "ends_with" ? `Неправильний рядок: повинен закінчуватися на "${_issue.suffix}"` : _issue.format === "includes" ? `Неправильний рядок: повинен містити "${_issue.includes}"` : _issue.format === "regex" ? `Неправильний рядок: повинен відповідати шаблону ${_issue.pattern}` : `Неправильний ${FormatDictionary[_issue.format] ?? issue3.format}`;
      }
      case "not_multiple_of":
        return `Неправильне число: повинно бути кратним ${issue3.divisor}`;
      case "unrecognized_keys":
        return `Нерозпізнаний ключ${issue3.keys.length > 1 ? "і" : ""}: ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return `Неправильний ключ у ${issue3.origin}`;
      case "invalid_union":
        return "Неправильні вхідні дані";
      case "invalid_element":
        return `Неправильне значення у ${issue3.origin}`;
      default:
        return "Неправильні вхідні дані";
    }
  };
};
function uk_default() {
  return {
    localeError: error55()
  };
}

// node_modules/zod/v4/locales/ua.js
function ua_default() {
  return uk_default();
}

// node_modules/zod/v4/locales/ur.js
var error56 = () => {
  let Sizable = {
    string: { unit: "حروف", verb: "ہونا" },
    file: { unit: "بائٹس", verb: "ہونا" },
    array: { unit: "آئٹمز", verb: "ہونا" },
    set: { unit: "آئٹمز", verb: "ہونا" },
    map: { unit: "آئٹمز", verb: "ہونا" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "ان پٹ",
    email: "ای میل ایڈریس",
    url: "یو آر ایل",
    emoji: "ایموجی",
    uuid: "یو یو آئی ڈی",
    uuidv4: "یو یو آئی ڈی وی 4",
    uuidv6: "یو یو آئی ڈی وی 6",
    nanoid: "نینو آئی ڈی",
    guid: "جی یو آئی ڈی",
    cuid: "سی یو آئی ڈی",
    cuid2: "سی یو آئی ڈی 2",
    ulid: "یو ایل آئی ڈی",
    xid: "ایکس آئی ڈی",
    ksuid: "کے ایس یو آئی ڈی",
    datetime: "آئی ایس او ڈیٹ ٹائم",
    date: "آئی ایس او تاریخ",
    time: "آئی ایس او وقت",
    duration: "آئی ایس او مدت",
    ipv4: "آئی پی وی 4 ایڈریس",
    ipv6: "آئی پی وی 6 ایڈریس",
    mac: "ایم اے سی ایڈریس",
    cidrv4: "آئی پی وی 4 رینج",
    cidrv6: "آئی پی وی 6 رینج",
    base64: "بیس 64 ان کوڈڈ سٹرنگ",
    base64url: "بیس 64 یو آر ایل ان کوڈڈ سٹرنگ",
    json_string: "جے ایس او این سٹرنگ",
    e164: "ای 164 نمبر",
    credit_card: "کریڈٹ کارڈ نمبر",
    currency_code: "کرنسی کوڈ",
    iban: "IBAN",
    jwt: "جے ڈبلیو ٹی",
    template_literal: "ان پٹ"
  }, TypeDictionary = {
    nan: "NaN",
    number: "نمبر",
    array: "آرے",
    null: "نل"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return /^[A-Z]/.test(issue3.expected) ? `غلط ان پٹ: instanceof ${issue3.expected} متوقع تھا، ${received} موصول ہوا` : `غلط ان پٹ: ${expected2} متوقع تھا، ${received} موصول ہوا`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `غلط ان پٹ: ${stringifyPrimitive(issue3.values[0])} متوقع تھا` : `غلط آپشن: ${joinValues(issue3.values, "|")} میں سے ایک متوقع تھا`;
      case "too_big": {
        let adj = issue3.inclusive ? "<=" : "<", sizing = getSizing(issue3.origin);
        return sizing ? `بہت بڑا: ${issue3.origin ?? "ویلیو"} کے ${adj}${issue3.maximum.toString()} ${sizing.unit ?? "عناصر"} ہونے متوقع تھے` : `بہت بڑا: ${issue3.origin ?? "ویلیو"} کا ${adj}${issue3.maximum.toString()} ہونا متوقع تھا`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? ">=" : ">", sizing = getSizing(issue3.origin);
        return sizing ? `بہت چھوٹا: ${issue3.origin} کے ${adj}${issue3.minimum.toString()} ${sizing.unit} ہونے متوقع تھے` : `بہت چھوٹا: ${issue3.origin} کا ${adj}${issue3.minimum.toString()} ہونا متوقع تھا`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `غلط سٹرنگ: "${_issue.prefix}" سے شروع ہونا چاہیے` : _issue.format === "ends_with" ? `غلط سٹرنگ: "${_issue.suffix}" پر ختم ہونا چاہیے` : _issue.format === "includes" ? `غلط سٹرنگ: "${_issue.includes}" شامل ہونا چاہیے` : _issue.format === "regex" ? `غلط سٹرنگ: پیٹرن ${_issue.pattern} سے میچ ہونا چاہیے` : `غلط ${FormatDictionary[_issue.format] ?? issue3.format}`;
      }
      case "not_multiple_of":
        return `غلط نمبر: ${issue3.divisor} کا مضاعف ہونا چاہیے`;
      case "unrecognized_keys":
        return `غیر تسلیم شدہ کی${issue3.keys.length > 1 ? "ز" : ""}: ${joinValues(issue3.keys, "، ")}`;
      case "invalid_key":
        return `${issue3.origin} میں غلط کی`;
      case "invalid_union":
        return "غلط ان پٹ";
      case "invalid_element":
        return `${issue3.origin} میں غلط ویلیو`;
      default:
        return "غلط ان پٹ";
    }
  };
};
function ur_default() {
  return {
    localeError: error56()
  };
}

// node_modules/zod/v4/locales/uz.js
var error57 = () => {
  let Sizable = {
    string: { unit: "belgi", verb: "bo‘lishi kerak" },
    file: { unit: "bayt", verb: "bo‘lishi kerak" },
    array: { unit: "element", verb: "bo‘lishi kerak" },
    set: { unit: "element", verb: "bo‘lishi kerak" },
    map: { unit: "yozuv", verb: "bo‘lishi kerak" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "kirish",
    email: "elektron pochta manzili",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO sana va vaqti",
    date: "ISO sana",
    time: "ISO vaqt",
    duration: "ISO davomiylik",
    ipv4: "IPv4 manzil",
    ipv6: "IPv6 manzil",
    mac: "MAC manzil",
    cidrv4: "IPv4 diapazon",
    cidrv6: "IPv6 diapazon",
    base64: "base64 kodlangan satr",
    base64url: "base64url kodlangan satr",
    json_string: "JSON satr",
    e164: "E.164 raqam",
    credit_card: "kredit karta raqami",
    currency_code: "valyuta kodi",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "kirish"
  }, TypeDictionary = {
    nan: "NaN",
    number: "raqam",
    array: "massiv"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return /^[A-Z]/.test(issue3.expected) ? `Noto‘g‘ri kirish: kutilgan instanceof ${issue3.expected}, qabul qilingan ${received}` : `Noto‘g‘ri kirish: kutilgan ${expected2}, qabul qilingan ${received}`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `Noto‘g‘ri kirish: kutilgan ${stringifyPrimitive(issue3.values[0])}` : `Noto‘g‘ri variant: quyidagilardan biri kutilgan ${joinValues(issue3.values, "|")}`;
      case "too_big": {
        let adj = issue3.inclusive ? "<=" : "<", sizing = getSizing(issue3.origin);
        return sizing ? `Juda katta: kutilgan ${issue3.origin ?? "qiymat"} ${adj}${issue3.maximum.toString()} ${sizing.unit} ${sizing.verb}` : `Juda katta: kutilgan ${issue3.origin ?? "qiymat"} ${adj}${issue3.maximum.toString()}`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? ">=" : ">", sizing = getSizing(issue3.origin);
        return sizing ? `Juda kichik: kutilgan ${issue3.origin} ${adj}${issue3.minimum.toString()} ${sizing.unit} ${sizing.verb}` : `Juda kichik: kutilgan ${issue3.origin} ${adj}${issue3.minimum.toString()}`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `Noto‘g‘ri satr: "${_issue.prefix}" bilan boshlanishi kerak` : _issue.format === "ends_with" ? `Noto‘g‘ri satr: "${_issue.suffix}" bilan tugashi kerak` : _issue.format === "includes" ? `Noto‘g‘ri satr: "${_issue.includes}" ni o‘z ichiga olishi kerak` : _issue.format === "regex" ? `Noto‘g‘ri satr: ${_issue.pattern} shabloniga mos kelishi kerak` : `Noto‘g‘ri ${FormatDictionary[_issue.format] ?? issue3.format}`;
      }
      case "not_multiple_of":
        return `Noto‘g‘ri raqam: ${issue3.divisor} ning karralisi bo‘lishi kerak`;
      case "unrecognized_keys":
        return `Noma’lum kalit${issue3.keys.length > 1 ? "lar" : ""}: ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return `${issue3.origin} dagi kalit noto‘g‘ri`;
      case "invalid_union":
        return "Noto‘g‘ri kirish";
      case "invalid_element":
        return `${issue3.origin} da noto‘g‘ri qiymat`;
      default:
        return "Noto‘g‘ri kirish";
    }
  };
};
function uz_default() {
  return {
    localeError: error57()
  };
}

// node_modules/zod/v4/locales/vi.js
var error58 = () => {
  let Sizable = {
    string: { unit: "ký tự", verb: "có" },
    file: { unit: "byte", verb: "có" },
    array: { unit: "phần tử", verb: "có" },
    set: { unit: "phần tử", verb: "có" },
    map: { unit: "phần tử", verb: "có" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "đầu vào",
    email: "địa chỉ email",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ngày giờ ISO",
    date: "ngày ISO",
    time: "giờ ISO",
    duration: "khoảng thời gian ISO",
    ipv4: "địa chỉ IPv4",
    ipv6: "địa chỉ IPv6",
    mac: "địa chỉ MAC",
    cidrv4: "dải IPv4",
    cidrv6: "dải IPv6",
    base64: "chuỗi mã hóa base64",
    base64url: "chuỗi mã hóa base64url",
    json_string: "chuỗi JSON",
    e164: "số E.164",
    credit_card: "số thẻ tín dụng",
    currency_code: "mã tiền tệ",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "đầu vào"
  }, TypeDictionary = {
    nan: "NaN",
    number: "số",
    array: "mảng"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return /^[A-Z]/.test(issue3.expected) ? `Đầu vào không hợp lệ: mong đợi instanceof ${issue3.expected}, nhận được ${received}` : `Đầu vào không hợp lệ: mong đợi ${expected2}, nhận được ${received}`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `Đầu vào không hợp lệ: mong đợi ${stringifyPrimitive(issue3.values[0])}` : `Tùy chọn không hợp lệ: mong đợi một trong các giá trị ${joinValues(issue3.values, "|")}`;
      case "too_big": {
        let adj = issue3.inclusive ? "<=" : "<", sizing = getSizing(issue3.origin);
        return sizing ? `Quá lớn: mong đợi ${issue3.origin ?? "giá trị"} ${sizing.verb} ${adj}${issue3.maximum.toString()} ${sizing.unit ?? "phần tử"}` : `Quá lớn: mong đợi ${issue3.origin ?? "giá trị"} ${adj}${issue3.maximum.toString()}`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? ">=" : ">", sizing = getSizing(issue3.origin);
        return sizing ? `Quá nhỏ: mong đợi ${issue3.origin} ${sizing.verb} ${adj}${issue3.minimum.toString()} ${sizing.unit}` : `Quá nhỏ: mong đợi ${issue3.origin} ${adj}${issue3.minimum.toString()}`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `Chuỗi không hợp lệ: phải bắt đầu bằng "${_issue.prefix}"` : _issue.format === "ends_with" ? `Chuỗi không hợp lệ: phải kết thúc bằng "${_issue.suffix}"` : _issue.format === "includes" ? `Chuỗi không hợp lệ: phải bao gồm "${_issue.includes}"` : _issue.format === "regex" ? `Chuỗi không hợp lệ: phải khớp với mẫu ${_issue.pattern}` : `${FormatDictionary[_issue.format] ?? issue3.format} không hợp lệ`;
      }
      case "not_multiple_of":
        return `Số không hợp lệ: phải là bội số của ${issue3.divisor}`;
      case "unrecognized_keys":
        return `Khóa không được nhận dạng: ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return `Khóa không hợp lệ trong ${issue3.origin}`;
      case "invalid_union":
        return "Đầu vào không hợp lệ";
      case "invalid_element":
        return `Giá trị không hợp lệ trong ${issue3.origin}`;
      default:
        return "Đầu vào không hợp lệ";
    }
  };
};
function vi_default() {
  return {
    localeError: error58()
  };
}

// node_modules/zod/v4/locales/zh-CN.js
var error59 = () => {
  let Sizable = {
    string: { unit: "字符", verb: "包含" },
    file: { unit: "字节", verb: "包含" },
    array: { unit: "项", verb: "包含" },
    set: { unit: "项", verb: "包含" },
    map: { unit: "项", verb: "包含" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "输入",
    email: "电子邮件",
    url: "URL",
    emoji: "表情符号",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO日期时间",
    date: "ISO日期",
    time: "ISO时间",
    duration: "ISO时长",
    ipv4: "IPv4地址",
    ipv6: "IPv6地址",
    mac: "MAC地址",
    cidrv4: "IPv4网段",
    cidrv6: "IPv6网段",
    base64: "base64编码字符串",
    base64url: "base64url编码字符串",
    json_string: "JSON字符串",
    e164: "E.164号码",
    credit_card: "信用卡号",
    currency_code: "货币代码",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "输入"
  }, TypeDictionary = {
    nan: "NaN",
    number: "数字",
    array: "数组",
    null: "空值(null)"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return /^[A-Z]/.test(issue3.expected) ? `无效输入：期望 instanceof ${issue3.expected}，实际接收 ${received}` : `无效输入：期望 ${expected2}，实际接收 ${received}`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `无效输入：期望 ${stringifyPrimitive(issue3.values[0])}` : `无效选项：期望以下之一 ${joinValues(issue3.values, "|")}`;
      case "too_big": {
        let adj = issue3.inclusive ? "<=" : "<", sizing = getSizing(issue3.origin);
        return sizing ? `数值过大：期望 ${issue3.origin ?? "值"} ${adj}${issue3.maximum.toString()} ${sizing.unit ?? "个元素"}` : `数值过大：期望 ${issue3.origin ?? "值"} ${adj}${issue3.maximum.toString()}`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? ">=" : ">", sizing = getSizing(issue3.origin);
        return sizing ? `数值过小：期望 ${issue3.origin} ${adj}${issue3.minimum.toString()} ${sizing.unit}` : `数值过小：期望 ${issue3.origin} ${adj}${issue3.minimum.toString()}`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `无效字符串：必须以 "${_issue.prefix}" 开头` : _issue.format === "ends_with" ? `无效字符串：必须以 "${_issue.suffix}" 结尾` : _issue.format === "includes" ? `无效字符串：必须包含 "${_issue.includes}"` : _issue.format === "regex" ? `无效字符串：必须满足正则表达式 ${_issue.pattern}` : `无效${FormatDictionary[_issue.format] ?? issue3.format}`;
      }
      case "not_multiple_of":
        return `无效数字：必须是 ${issue3.divisor} 的倍数`;
      case "unrecognized_keys":
        return `出现未知的键(key): ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return `${issue3.origin} 中的键(key)无效`;
      case "invalid_union":
        return "无效输入";
      case "invalid_element":
        return `${issue3.origin} 中包含无效值(value)`;
      default:
        return "无效输入";
    }
  };
};
function zh_CN_default() {
  return {
    localeError: error59()
  };
}

// node_modules/zod/v4/locales/zh-TW.js
var error60 = () => {
  let Sizable = {
    string: { unit: "字元", verb: "擁有" },
    file: { unit: "位元組", verb: "擁有" },
    array: { unit: "項目", verb: "擁有" },
    set: { unit: "項目", verb: "擁有" },
    map: { unit: "項目", verb: "擁有" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "輸入",
    email: "郵件地址",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO 日期時間",
    date: "ISO 日期",
    time: "ISO 時間",
    duration: "ISO 期間",
    ipv4: "IPv4 位址",
    ipv6: "IPv6 位址",
    mac: "MAC 位址",
    cidrv4: "IPv4 範圍",
    cidrv6: "IPv6 範圍",
    base64: "base64 編碼字串",
    base64url: "base64url 編碼字串",
    json_string: "JSON 字串",
    e164: "E.164 數值",
    credit_card: "信用卡號",
    currency_code: "貨幣代碼",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "輸入"
  }, TypeDictionary = {
    nan: "NaN"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return /^[A-Z]/.test(issue3.expected) ? `無效的輸入值：預期為 instanceof ${issue3.expected}，但收到 ${received}` : `無效的輸入值：預期為 ${expected2}，但收到 ${received}`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `無效的輸入值：預期為 ${stringifyPrimitive(issue3.values[0])}` : `無效的選項：預期為以下其中之一 ${joinValues(issue3.values, "|")}`;
      case "too_big": {
        let adj = issue3.inclusive ? "<=" : "<", sizing = getSizing(issue3.origin);
        return sizing ? `數值過大：預期 ${issue3.origin ?? "值"} 應為 ${adj}${issue3.maximum.toString()} ${sizing.unit ?? "個元素"}` : `數值過大：預期 ${issue3.origin ?? "值"} 應為 ${adj}${issue3.maximum.toString()}`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? ">=" : ">", sizing = getSizing(issue3.origin);
        return sizing ? `數值過小：預期 ${issue3.origin} 應為 ${adj}${issue3.minimum.toString()} ${sizing.unit}` : `數值過小：預期 ${issue3.origin} 應為 ${adj}${issue3.minimum.toString()}`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `無效的字串：必須以 "${_issue.prefix}" 開頭` : _issue.format === "ends_with" ? `無效的字串：必須以 "${_issue.suffix}" 結尾` : _issue.format === "includes" ? `無效的字串：必須包含 "${_issue.includes}"` : _issue.format === "regex" ? `無效的字串：必須符合格式 ${_issue.pattern}` : `無效的 ${FormatDictionary[_issue.format] ?? issue3.format}`;
      }
      case "not_multiple_of":
        return `無效的數字：必須為 ${issue3.divisor} 的倍數`;
      case "unrecognized_keys":
        return `無法識別的鍵值${issue3.keys.length > 1 ? "們" : ""}：${joinValues(issue3.keys, "、")}`;
      case "invalid_key":
        return `${issue3.origin} 中有無效的鍵值`;
      case "invalid_union":
        return "無效的輸入值";
      case "invalid_element":
        return `${issue3.origin} 中有無效的值`;
      default:
        return "無效的輸入值";
    }
  };
};
function zh_TW_default() {
  return {
    localeError: error60()
  };
}

// node_modules/zod/v4/locales/yo.js
var error61 = () => {
  let Sizable = {
    string: { unit: "àmi", verb: "ní" },
    file: { unit: "bytes", verb: "ní" },
    array: { unit: "nkan", verb: "ní" },
    set: { unit: "nkan", verb: "ní" },
    map: { unit: "nkan", verb: "ní" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "ẹ̀rọ ìbáwọlé",
    email: "àdírẹ́sì ìmẹ́lì",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "àkókò ISO",
    date: "ọjọ́ ISO",
    time: "àkókò ISO",
    duration: "àkókò tó pé ISO",
    ipv4: "àdírẹ́sì IPv4",
    ipv6: "àdírẹ́sì IPv6",
    mac: "àdírẹ́sì MAC",
    cidrv4: "àgbègbè IPv4",
    cidrv6: "àgbègbè IPv6",
    base64: "ọ̀rọ̀ tí a kọ́ ní base64",
    base64url: "ọ̀rọ̀ base64url",
    json_string: "ọ̀rọ̀ JSON",
    e164: "nọ́mbà E.164",
    credit_card: "nọmba kaadi gbese",
    currency_code: "koodu owó",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "ẹ̀rọ ìbáwọlé"
  }, TypeDictionary = {
    nan: "NaN",
    number: "nọ́mbà",
    array: "akopọ"
  };
  return (issue3) => {
    switch (issue3.code) {
      case "invalid_type": {
        let expected2 = TypeDictionary[issue3.expected] ?? issue3.expected, receivedType = parsedType(issue3.input), received = TypeDictionary[receivedType] ?? receivedType;
        return /^[A-Z]/.test(issue3.expected) ? `Ìbáwọlé aṣìṣe: a ní láti fi instanceof ${issue3.expected}, àmọ̀ a rí ${received}` : `Ìbáwọlé aṣìṣe: a ní láti fi ${expected2}, àmọ̀ a rí ${received}`;
      }
      case "invalid_value":
        return issue3.values.length === 1 ? `Ìbáwọlé aṣìṣe: a ní láti fi ${stringifyPrimitive(issue3.values[0])}` : `Àṣàyàn aṣìṣe: yan ọ̀kan lára ${joinValues(issue3.values, "|")}`;
      case "too_big": {
        let adj = issue3.inclusive ? "<=" : "<", sizing = getSizing(issue3.origin);
        return sizing ? `Tó pọ̀ jù: a ní láti jẹ́ pé ${issue3.origin ?? "iye"} ${sizing.verb} ${adj}${issue3.maximum} ${sizing.unit}` : `Tó pọ̀ jù: a ní láti jẹ́ ${adj}${issue3.maximum}`;
      }
      case "too_small": {
        let adj = issue3.inclusive ? ">=" : ">", sizing = getSizing(issue3.origin);
        return sizing ? `Kéré ju: a ní láti jẹ́ pé ${issue3.origin} ${sizing.verb} ${adj}${issue3.minimum} ${sizing.unit}` : `Kéré ju: a ní láti jẹ́ ${adj}${issue3.minimum}`;
      }
      case "invalid_format": {
        let _issue = issue3;
        return _issue.format === "starts_with" ? `Ọ̀rọ̀ aṣìṣe: gbọ́dọ̀ bẹ̀rẹ̀ pẹ̀lú "${_issue.prefix}"` : _issue.format === "ends_with" ? `Ọ̀rọ̀ aṣìṣe: gbọ́dọ̀ parí pẹ̀lú "${_issue.suffix}"` : _issue.format === "includes" ? `Ọ̀rọ̀ aṣìṣe: gbọ́dọ̀ ní "${_issue.includes}"` : _issue.format === "regex" ? `Ọ̀rọ̀ aṣìṣe: gbọ́dọ̀ bá àpẹẹrẹ mu ${_issue.pattern}` : `Aṣìṣe: ${FormatDictionary[_issue.format] ?? issue3.format}`;
      }
      case "not_multiple_of":
        return `Nọ́mbà aṣìṣe: gbọ́dọ̀ jẹ́ èyà pípín ti ${issue3.divisor}`;
      case "unrecognized_keys":
        return `Bọtìnì àìmọ̀: ${joinValues(issue3.keys, ", ")}`;
      case "invalid_key":
        return `Bọtìnì aṣìṣe nínú ${issue3.origin}`;
      case "invalid_union":
        return "Ìbáwọlé aṣìṣe";
      case "invalid_element":
        return `Iye aṣìṣe nínú ${issue3.origin}`;
      default:
        return "Ìbáwọlé aṣìṣe";
    }
  };
};
function yo_default() {
  return {
    localeError: error61()
  };
}

// node_modules/zod/v4/core/registries.js
var _a2, $output = /* @__PURE__ */ Symbol("ZodOutput"), $input = /* @__PURE__ */ Symbol("ZodInput"), $ZodRegistry = class {
  constructor() {
    this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map();
  }
  add(schema, ..._meta) {
    let meta3 = _meta[0];
    return this._map.set(schema, meta3), meta3 && typeof meta3 == "object" && "id" in meta3 && this._idmap.set(meta3.id, schema), this;
  }
  clear() {
    return this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map(), this;
  }
  remove(schema) {
    let meta3 = this._map.get(schema);
    return meta3 && typeof meta3 == "object" && "id" in meta3 && this._idmap.delete(meta3.id), this._map.delete(schema), this;
  }
  get(schema) {
    let p = schema._zod.parent;
    if (p) {
      let pm = { ...this.get(p) ?? {} };
      delete pm.id;
      let f = { ...pm, ...this._map.get(schema) };
      return Object.keys(f).length ? f : void 0;
    }
    return this._map.get(schema);
  }
  has(schema) {
    return this._map.has(schema);
  }
};
function registry() {
  return new $ZodRegistry();
}
(_a2 = globalThis).__zod_globalRegistry ?? (_a2.__zod_globalRegistry = registry());
var globalRegistry = globalThis.__zod_globalRegistry;

// node_modules/zod/v4/core/compile.js
var INVALID = Symbol.for("zod.compile.invalid"), FALLBACK_FLAG = Symbol.for("zod.compile.fallback"), ZodCompileAsyncError = class extends Error {
  constructor(message2 = "z.compile does not support async refinements, transforms, or checks") {
    super(message2), this.name = "ZodCompileAsyncError";
  }
}, ZodCompileUnsupportedError = class extends Error {
  constructor(feature, islandable = !0) {
    super(`z.compile does not support ${feature}; this schema must use the runtime parser`), this.name = "ZodCompileUnsupportedError", this.islandable = islandable;
  }
};
function compileValidator(schema, parser) {
  try {
    return compileFn(schema, { assertOnly: !0 });
  } catch {
    return parser;
  }
}
function compile(schema, options) {
  try {
    let parser = compileFn(schema), clone2 = withParser(schema, parser);
    return clone2._zod.bag.validator = compileValidator(schema, parser), clone2;
  } catch (err) {
    if (options?.strict)
      throw err;
    return schema;
  }
}
function withParser(schema, parser) {
  if (isRecursiveSchema(schema))
    throw new ZodCompileUnsupportedError("a schema whose subtree contains a reference cycle");
  let clone2 = clone(schema), liveRun = schema._zod.run, originalRun = liveRun.__originalRun ?? liveRun, wrapped = (payload, ctx) => {
    if (ctx?.async || ctx?.direction === "backward" || ctx?.skipChecks || ctx?.[FALLBACK_FLAG] || ctx && isBackEdge(ctx, payload.value))
      return originalRun(payload, ctx);
    let out = parser(payload.value);
    return out !== INVALID ? (payload.value = out, payload) : (ctx && (ctx[FALLBACK_FLAG] = !0), originalRun(payload, ctx));
  };
  return wrapped.__originalRun = originalRun, clone2._zod.bag.fallbackRun = originalRun, clone2._zod.bag.validator = parser, clone2._zod.run = wrapped, liveRun.__originalRun || installCompiledUserMethods(clone2, schema, parser), clone2;
}
function installCompiledUserMethods(target, source, parser) {
  let targetAny = target, sourceAny = source;
  if (typeof sourceAny.safeParse == "function") {
    let originalSafeParse = sourceAny.safeParse;
    targetAny.safeParse = (data, params) => {
      let out = parser(data);
      return out !== INVALID ? { success: !0, data: out } : originalSafeParse(data, params);
    };
  }
  if (typeof sourceAny.parse == "function") {
    let originalParse = sourceAny.parse;
    targetAny.parse = (data, params) => {
      let out = parser(data);
      return out !== INVALID ? out : originalParse(data, params);
    };
  }
}
function compileFn(schema, options) {
  let recursive2 = !0;
  try {
    recursive2 = isRecursiveSchema(schema);
  } catch {
  }
  if (recursive2)
    throw new ZodCompileUnsupportedError("a schema whose subtree contains a reference cycle");
  let ctx = {
    constants: /* @__PURE__ */ new Map(),
    constantCounter: 0,
    varCounter: 0,
    definite: !0
  }, doc = new Doc(["input"]), outputAccessor = generateCheck(doc, ctx, schema, "input", !options?.assertOnly);
  doc.write(outputAccessor === null ? "return true;" : `return ${outputAccessor};`);
  let constantNames = ["INVALID", ...ctx.constants.keys()], constantValues = [INVALID, ...ctx.constants.values()], code = doc.content.join(`
`), fullCode = options?.debug ? constantNames.length > 0 ? `// Constants: ${constantNames.join(", ")}
${code}` : code : "", F = Function, factoryCode = `return (input) => {
${code}
}`, fn;
  try {
    fn = new F(...constantNames, factoryCode)(...constantValues);
  } catch (err) {
    throw new ZodCompileUnsupportedError(`this schema (generated code failed to evaluate: ${err.message})`);
  }
  return options?.debug && (fn.code = fullCode), fn.definite = ctx.definite, fn;
}
function addConstant(ctx, value) {
  for (let [name5, v] of ctx.constants)
    if (v === value)
      return name5;
  let name4 = `c${ctx.constantCounter++}`;
  return ctx.constants.set(name4, value), name4;
}
function addUserConstant(ctx, fn) {
  return ctx.definite = !1, addConstant(ctx, fn);
}
function newVar(ctx) {
  return `v${ctx.varCounter++}`;
}
function runtimeRun(schema, value) {
  let result = schema._zod.run({ value, issues: [] }, {});
  if (result && typeof result.then == "function")
    return INVALID;
  let r = result;
  return r.issues.length === 0 ? r.value : INVALID;
}
function compileChild(doc, ctx, schema, accessor, needsValue = !0) {
  let contentLen = doc.content.length, constantCount = ctx.constants.size, constantCounter = ctx.constantCounter, varCounter = ctx.varCounter;
  try {
    return generateCheck(doc, ctx, schema, accessor, needsValue);
  } catch (err) {
    if (!(err instanceof ZodCompileUnsupportedError) || !err.islandable)
      throw err;
    if (doc.content.length = contentLen, ctx.constants.size > constantCount) {
      let trailing = Array.from(ctx.constants.keys()).slice(constantCount);
      for (let k of trailing)
        ctx.constants.delete(k);
    }
    return ctx.constantCounter = constantCounter, ctx.varCounter = varCounter, emitRuntimeIsland(doc, ctx, schema, accessor);
  }
}
function emitRuntimeIsland(doc, ctx, schema, accessor) {
  ctx.definite = !1;
  let schemaConst = addConstant(ctx, schema), runConst = addConstant(ctx, runtimeRun), outVar = newVar(ctx);
  return doc.write(`const ${outVar} = ${runConst}(${schemaConst}, ${accessor});`), doc.write(`if (${outVar} === INVALID) return INVALID;`), outVar;
}
var WHEN_DEFAULTED_CHECKS = /* @__PURE__ */ new Set([
  "max_size",
  "min_size",
  "size_equals",
  "max_length",
  "min_length",
  "length_equals"
]);
function generateChecks(doc, ctx, schema, accessor) {
  let schemaChecks = schema._zod.def.checks;
  if (!schemaChecks || schemaChecks.length === 0)
    return accessor;
  let currentAccessor = accessor;
  for (let check2 of schemaChecks) {
    let def = check2._zod.def;
    if (def.when && !WHEN_DEFAULTED_CHECKS.has(def.check))
      throw new ZodCompileUnsupportedError('check with a custom "when" condition');
    switch (def.check) {
      case "greater_than":
        generateGreaterThanCheck(doc, ctx, def, currentAccessor);
        break;
      case "less_than":
        generateLessThanCheck(doc, ctx, def, currentAccessor);
        break;
      case "multiple_of":
        generateMultipleOfCheck(doc, ctx, def, currentAccessor);
        break;
      case "number_format":
        generateNumberFormatCheck(doc, def, currentAccessor);
        break;
      case "min_length": {
        let min = numericOperand(def.minimum, "min_length"), len = codePointLengthVar(doc, ctx, currentAccessor, `${currentAccessor}.length >= ${min} && ${currentAccessor}.length < ${def.minimum * 2}`);
        doc.write(`if (${len} < ${min}) return INVALID;`);
        break;
      }
      case "max_length": {
        let max2 = numericOperand(def.maximum, "max_length"), len = codePointLengthVar(doc, ctx, currentAccessor, `${currentAccessor}.length > ${max2}`);
        doc.write(`if (${len} > ${max2}) return INVALID;`);
        break;
      }
      case "length_equals": {
        let exact = numericOperand(def.length, "length_equals"), len = codePointLengthVar(doc, ctx, currentAccessor, `${currentAccessor}.length >= ${exact} && ${currentAccessor}.length <= ${def.length * 2}`);
        doc.write(`if (${len} !== ${exact}) return INVALID;`);
        break;
      }
      case "min_size":
        doc.write(`if (${currentAccessor}.size < ${numericOperand(def.minimum, "min_size")}) return INVALID;`);
        break;
      case "max_size":
        doc.write(`if (${currentAccessor}.size > ${numericOperand(def.maximum, "max_size")}) return INVALID;`);
        break;
      case "size_equals":
        doc.write(`if (${currentAccessor}.size !== ${numericOperand(def.size, "size_equals")}) return INVALID;`);
        break;
      case "string_format":
        currentAccessor = generateStringFormatCheck(doc, ctx, def, currentAccessor);
        break;
      case "custom":
        currentAccessor = generateCustomRefineCheck(doc, ctx, check2, currentAccessor);
        break;
      case "bigint_format":
        generateBigIntFormatCheck(doc, def, currentAccessor);
        break;
      case "mime_type":
        generateMimeTypeCheck(doc, ctx, def, currentAccessor);
        break;
      case "property":
        generatePropertyCheck(doc, ctx, def, currentAccessor);
        break;
      case "properties":
        generatePropertiesChecks(doc, ctx, def, currentAccessor);
        break;
      case "overwrite": {
        let newAccessor = newVar(ctx);
        generateOverwriteCheck(doc, ctx, check2, currentAccessor, newAccessor), currentAccessor = newAccessor;
        break;
      }
      default:
        throw new ZodCompileUnsupportedError(`check type ${def.check}`);
    }
  }
  return currentAccessor;
}
function codePointLengthVar(doc, ctx, accessor, inDoubt) {
  let cpLen = addConstant(ctx, codePointLength), v = newVar(ctx);
  return doc.write(`const ${v} = typeof ${accessor} === "string" && ${inDoubt} ? ${cpLen}(${accessor}) : ${accessor}.length;`), v;
}
function numericOperand(value, label) {
  if (typeof value != "number" || !Number.isFinite(value))
    throw new ZodCompileUnsupportedError(`${label} bound of type ${typeof value}`);
  return `${value}`;
}
function comparisonOperand(ctx, value) {
  if (typeof value == "bigint")
    return `${value}n`;
  if (typeof value == "number") {
    if (Number.isNaN(value))
      throw new ZodCompileUnsupportedError("comparison check with NaN bound");
    return `${value}`;
  }
  if (value instanceof Date) {
    if (Number.isNaN(value.getTime()))
      throw new ZodCompileUnsupportedError("comparison check with Invalid Date bound");
    return addConstant(ctx, value);
  }
  throw new ZodCompileUnsupportedError(`comparison check bound of type ${typeof value}`);
}
function generateGreaterThanCheck(doc, ctx, def, accessor) {
  let op = def.inclusive ? "<" : "<=";
  doc.write(`if (${accessor} ${op} ${comparisonOperand(ctx, def.value)}) return INVALID;`);
}
function generateLessThanCheck(doc, ctx, def, accessor) {
  let op = def.inclusive ? ">" : ">=";
  doc.write(`if (${accessor} ${op} ${comparisonOperand(ctx, def.value)}) return INVALID;`);
}
function generateMultipleOfCheck(doc, ctx, def, accessor) {
  if (typeof def.value == "bigint") {
    if (def.value === BigInt(0))
      throw new ZodCompileUnsupportedError("multiple_of check with a zero divisor");
    doc.write(`if (${accessor} % ${def.value}n !== 0n) return INVALID;`);
  } else {
    let remainder = addConstant(ctx, floatSafeRemainder);
    doc.write(`if (${remainder}(${accessor}, ${numericOperand(def.value, "multiple_of")}) !== 0) return INVALID;`);
  }
}
function generateNumberFormatCheck(doc, def, accessor) {
  let format = def.format;
  switch (format) {
    case "safeint":
      doc.write(`if (!Number.isSafeInteger(${accessor})) return INVALID;`);
      break;
    case "int32":
      doc.write(`if (!Number.isInteger(${accessor}) || ${accessor} < -2147483648 || ${accessor} > 2147483647) return INVALID;`);
      break;
    case "uint32":
      doc.write(`if (!Number.isInteger(${accessor}) || ${accessor} < 0 || ${accessor} > 4294967295) return INVALID;`);
      break;
    case "float32":
      doc.write(`if (!Number.isFinite(${accessor}) || ${accessor} < -3.4028234663852886e38 || ${accessor} > 3.4028234663852886e38) return INVALID;`);
      break;
    case "float64":
      doc.write(`if (!Number.isFinite(${accessor})) return INVALID;`);
      break;
    default:
      throw new ZodCompileUnsupportedError(`number format ${format}`);
  }
}
function generateBigIntFormatCheck(doc, def, accessor) {
  let format = def.format;
  if (format)
    switch (format) {
      case "int64":
        doc.write(`if (${accessor} < -9223372036854775808n || ${accessor} > 9223372036854775807n) return INVALID;`);
        break;
      case "uint64":
        doc.write(`if (${accessor} < 0n || ${accessor} > 18446744073709551615n) return INVALID;`);
        break;
      default:
        throw new ZodCompileUnsupportedError(`bigint format ${format}`);
    }
}
function generateMimeTypeCheck(doc, ctx, def, accessor) {
  let mimeTypes = def.mime;
  if (mimeTypes && mimeTypes.length > 0) {
    let mimeSet = addConstant(ctx, new Set(mimeTypes));
    doc.write(`if (!${mimeSet}.has(${accessor}.type)) return INVALID;`);
  }
}
function generatePropertiesChecks(doc, ctx, def, accessor) {
  if (def.when)
    throw new ZodCompileUnsupportedError('check with a custom "when" condition');
  doc.write(`if (${accessor} == null) return INVALID;`);
  let shape = def.shape;
  for (let key of Reflect.ownKeys(shape)) {
    let keyExpr = typeof key == "symbol" ? addConstant(ctx, key) : esc(key), inputVar = newVar(ctx);
    doc.write(`const ${inputVar} = ${accessor}[${keyExpr}];`), compileChild(doc, ctx, shape[key], inputVar, !1);
  }
}
function generatePropertyCheck(doc, ctx, def, accessor) {
  let propAccessor = `${accessor}[${JSON.stringify(def.property)}]`;
  generateCheck(doc, ctx, def.schema, propAccessor);
}
function generateOverwriteCheck(doc, ctx, check2, currentAccessor, newAccessor) {
  let tx = check2._zod.def.tx;
  if (!tx)
    throw new ZodCompileUnsupportedError("overwrite check without a transform function");
  if (isAsyncFunction(tx))
    throw new ZodCompileAsyncError("z.compile: async overwrite transforms are not supported");
  let txConst = addConstant(ctx, tx);
  doc.write(`const ${newAccessor} = ${txConst}(${currentAccessor});`);
}
function throwAsync() {
  throw new $ZodAsyncError();
}
function pushIssue(issue3) {
  this.issues.push(issue3);
}
function generateCustomRefineCheck(doc, ctx, check2, accessor) {
  let def = check2._zod.def;
  if (def.fn) {
    if (isAsyncFunction(def.fn))
      throw new ZodCompileAsyncError("z.compile: async .refine() predicates are not supported");
    let fnConst = addUserConstant(ctx, def.fn), throwAsyncConst = addConstant(ctx, throwAsync), resVar = newVar(ctx);
    return doc.write(`const ${resVar} = ${fnConst}(${accessor});`), doc.write(`if (${resVar} instanceof Promise) ${throwAsyncConst}();`), doc.write(`if (!${resVar}) return INVALID;`), accessor;
  }
  if (check2._zod.check) {
    if (isAsyncFunction(check2._zod.check))
      throw new ZodCompileAsyncError("z.compile: async .superRefine() / check functions are not supported");
    let checkFn = check2._zod.check, helperConst = addUserConstant(ctx, (value) => {
      let fakePayload = { value, issues: [], addIssue: pushIssue };
      return checkFn(fakePayload) instanceof Promise && throwAsync(), fakePayload.issues.length === 0 ? fakePayload.value : INVALID;
    }), outVar = newVar(ctx);
    return doc.write(`const ${outVar} = ${helperConst}(${accessor});`), doc.write(`if (${outVar} === INVALID) return INVALID;`), outVar;
  }
  throw new ZodCompileUnsupportedError("custom check without a predicate or check function");
}
var PATTERN_IS_COMPLETE = /* @__PURE__ */ new Set([
  "cidrv4",
  "cuid",
  "cuid2",
  "date",
  "datetime",
  "duration",
  "e164",
  "email",
  "emoji",
  "ends_with",
  "guid",
  "includes",
  "ipv4",
  "ksuid",
  "lowercase",
  "mac",
  "nanoid",
  "regex",
  "starts_with",
  "time",
  "ulid",
  "uppercase",
  "uuid",
  "xid"
]);
function generateStringFormatCheck(doc, ctx, def, accessor, needsValue = !0) {
  let fmt = def.format;
  if (fmt === "base64") {
    let validator = addConstant(ctx, isValidBase64);
    return doc.write(`if (!${validator}(${accessor})) return INVALID;`), accessor;
  }
  if (fmt === "base64url") {
    let validator = addConstant(ctx, isValidBase64URL);
    return doc.write(`if (!${validator}(${accessor})) return INVALID;`), accessor;
  }
  if (fmt === "jwt") {
    let validator = addConstant(ctx, isValidJWT), alg = addConstant(ctx, def.alg ?? null);
    return doc.write(`if (!${validator}(${accessor}, ${alg})) return INVALID;`), accessor;
  }
  if (fmt === "ipv6") {
    let validator = addConstant(ctx, isValidIPv6);
    return doc.write(`if (!${validator}(${accessor})) return INVALID;`), accessor;
  }
  if (fmt === "cidrv6") {
    let validator = addConstant(ctx, isValidCIDRv6);
    return doc.write(`if (!${validator}(${accessor})) return INVALID;`), accessor;
  }
  if (fmt === "credit_card") {
    let validator = addConstant(ctx, isValidCreditCard);
    return doc.write(`if (!${validator}(${accessor})) return INVALID;`), accessor;
  }
  if (fmt === "iban") {
    let validator = addConstant(ctx, isValidIBAN);
    return doc.write(`if (!${validator}(${accessor})) return INVALID;`), accessor;
  }
  let formatDef = def;
  if (fmt === "url" || fmt === "httpurl" || formatDef.normalize || formatDef.hostname !== void 0 || formatDef.protocol !== void 0) {
    let parseConst = addConstant(ctx, validateURL), defConst = addConstant(ctx, def), trimVar = newVar(ctx), urlVar = newVar(ctx);
    if (doc.write(`const ${trimVar} = ${accessor}.trim();`), doc.write(`const ${urlVar} = ${parseConst}(${trimVar}, ${defConst});`), doc.write(`if (typeof ${urlVar} === "number") return INVALID;`), formatDef.hostname !== void 0) {
      let hostnameConst = addConstant(ctx, urlHostnameOk);
      doc.write(`if (!${hostnameConst}(${urlVar}, ${defConst}.hostname)) return INVALID;`);
    }
    if (formatDef.protocol !== void 0) {
      let protocolConst = addConstant(ctx, urlProtocolOk);
      doc.write(`if (!${protocolConst}(${urlVar}, ${defConst}.protocol)) return INVALID;`);
    }
    if (!needsValue)
      return null;
    let outputVar = newVar(ctx), outputExpr = formatDef.normalize ? `${urlVar}.href` : `${addConstant(ctx, stripTabAndNewline)}(${trimVar})`;
    return doc.write(`const ${outputVar} = ${outputExpr};`), outputVar;
  }
  let customFn = def.fn;
  if (customFn) {
    if (isAsyncFunction(customFn))
      throw new ZodCompileUnsupportedError(`async string format ${fmt}`);
    let fnConst = addConstant(ctx, customFn);
    return doc.write(`if (!${fnConst}(${accessor})) return INVALID;`), accessor;
  }
  if (PATTERN_IS_COMPLETE.has(fmt) && def.pattern) {
    let patternConst = addConstant(ctx, def.pattern);
    return doc.write(`${patternConst}.lastIndex = 0;`), doc.write(`if (!${patternConst}.test(${accessor})) return INVALID;`), accessor;
  }
  let format = def.format;
  switch (format) {
    case "regex":
      throw new ZodCompileUnsupportedError("regex format without a pattern");
    case "lowercase":
      doc.write(`if (${accessor} !== ${accessor}.toLowerCase()) return INVALID;`);
      break;
    case "uppercase":
      doc.write(`if (${accessor} !== ${accessor}.toUpperCase()) return INVALID;`);
      break;
    case "includes":
      doc.write(`if (!${accessor}.includes(${esc(def.includes)})) return INVALID;`);
      break;
    case "starts_with": {
      let prefix = def.prefix;
      doc.write(`if (${accessor}.slice(0, ${prefix.length}) !== ${esc(prefix)}) return INVALID;`);
      break;
    }
    case "ends_with": {
      let suffix = def.suffix;
      doc.write(`if (${accessor}.slice(-${suffix.length}) !== ${esc(suffix)}) return INVALID;`);
      break;
    }
    default:
      throw new ZodCompileUnsupportedError(`string format ${format}`);
  }
  return accessor;
}
function generateCheck(doc, ctx, schema, accessor, needsValue = !0) {
  let def = schema._zod.def, type = def.type;
  if (def.coerce)
    throw new ZodCompileUnsupportedError(`coercion (z.coerce.${type}())`);
  let buildsValue = needsValue || !!def.checks?.length, typeAccessor;
  switch (type) {
    case "string":
      typeAccessor = generateStringCheck(doc, ctx, schema, accessor, buildsValue);
      break;
    case "number":
      typeAccessor = generateNumberCheck(doc, schema, accessor);
      break;
    case "boolean":
      typeAccessor = generateBooleanCheck(doc, accessor);
      break;
    case "bigint":
      typeAccessor = generateBigIntCheck(doc, schema, accessor);
      break;
    case "symbol":
      typeAccessor = generateSymbolCheck(doc, accessor);
      break;
    case "undefined":
      typeAccessor = generateUndefinedCheck(doc, accessor);
      break;
    case "null":
      typeAccessor = generateNullCheck(doc, accessor);
      break;
    case "any":
    case "unknown":
      typeAccessor = accessor;
      break;
    case "never":
      doc.write("return INVALID;"), typeAccessor = accessor;
      break;
    case "void":
      typeAccessor = generateVoidCheck(doc, accessor);
      break;
    case "nan":
      typeAccessor = generateNaNCheck(doc, accessor);
      break;
    case "date":
      typeAccessor = generateDateCheck(doc, accessor);
      break;
    case "object":
      typeAccessor = generateObjectCheck(doc, ctx, schema, accessor, buildsValue);
      break;
    case "optional":
      typeAccessor = generateOptionalCheck(doc, ctx, schema, accessor, buildsValue);
      break;
    case "nullable":
      typeAccessor = generateNullableCheck(doc, ctx, schema, accessor, buildsValue);
      break;
    case "array":
      typeAccessor = generateArrayCheck(doc, ctx, schema, accessor, buildsValue);
      break;
    case "literal":
      typeAccessor = generateLiteralCheck(doc, ctx, schema, accessor);
      break;
    case "enum":
      typeAccessor = generateEnumCheck(doc, ctx, schema, accessor);
      break;
    case "readonly": {
      let innerOut = generateWrapperCheck(doc, ctx, schema, accessor), frozenVar = newVar(ctx);
      doc.write(`const ${frozenVar} = Object.freeze(${innerOut});`), typeAccessor = frozenVar;
      break;
    }
    case "success":
      generateWrapperCheck(doc, ctx, schema, accessor), typeAccessor = "true";
      break;
    case "default":
    case "prefault":
      typeAccessor = generateDefaultCheck(doc, ctx, schema, accessor);
      break;
    case "nonoptional":
      typeAccessor = generateNonOptionalCheck(doc, ctx, schema, accessor);
      break;
    case "tuple":
      typeAccessor = generateTupleCheck(doc, ctx, schema, accessor);
      break;
    case "union":
      typeAccessor = generateUnionCheck(doc, ctx, schema, accessor);
      break;
    case "intersection":
      typeAccessor = generateIntersectionCheck(doc, ctx, schema, accessor);
      break;
    case "record":
      typeAccessor = generateRecordCheck(doc, ctx, schema, accessor);
      break;
    case "map":
      typeAccessor = generateMapCheck(doc, ctx, schema, accessor);
      break;
    case "set":
      typeAccessor = generateSetCheck(doc, ctx, schema, accessor);
      break;
    case "file":
      typeAccessor = generateFileCheck(doc, accessor);
      break;
    case "template_literal":
      typeAccessor = generateTemplateLiteralCheck(doc, ctx, schema, accessor);
      break;
    case "lazy":
      typeAccessor = generateLazyCheck(doc, ctx, schema, accessor);
      break;
    case "pipe":
      typeAccessor = generatePipeCheck(doc, ctx, schema, accessor);
      break;
    case "custom":
      typeAccessor = generateCustomCheck(doc, ctx, schema, accessor);
      break;
    case "transform":
      typeAccessor = generateTransformCheck(doc, ctx, schema, accessor);
      break;
    case "catch":
      typeAccessor = generateCatchCheck(doc, ctx, schema, accessor);
      break;
    default:
      throw new ZodCompileUnsupportedError(`schema type ${type}`);
  }
  return typeAccessor === null ? null : generateChecks(doc, ctx, schema, typeAccessor);
}
function generateStringCheck(doc, ctx, schema, accessor, needsValue = !0) {
  doc.write(`if (typeof ${accessor} !== "string") return INVALID;`);
  let def = schema._zod.def;
  return def.format === void 0 ? accessor : generateStringFormatCheck(doc, ctx, def, accessor, needsValue);
}
function generateNumberCheck(doc, schema, accessor) {
  doc.write(`if (typeof ${accessor} !== "number" || !Number.isFinite(${accessor})) return INVALID;`);
  let def = schema._zod.def;
  return def.check === "number_format" && def.format && generateNumberFormatCheck(doc, { format: def.format }, accessor), accessor;
}
function generateBooleanCheck(doc, accessor) {
  return doc.write(`if (typeof ${accessor} !== "boolean") return INVALID;`), accessor;
}
function generateBigIntCheck(doc, schema, accessor) {
  doc.write(`if (typeof ${accessor} !== "bigint") return INVALID;`);
  let def = schema._zod.def;
  if (def.format)
    switch (def.format) {
      case "int64":
        doc.write(`if (${accessor} < -9223372036854775808n || ${accessor} > 9223372036854775807n) return INVALID;`);
        break;
      case "uint64":
        doc.write(`if (${accessor} < 0n || ${accessor} > 18446744073709551615n) return INVALID;`);
        break;
    }
  return accessor;
}
function generateSymbolCheck(doc, accessor) {
  return doc.write(`if (typeof ${accessor} !== "symbol") return INVALID;`), accessor;
}
function generateUndefinedCheck(doc, accessor) {
  return doc.write(`if (${accessor} !== undefined) return INVALID;`), accessor;
}
function generateNullCheck(doc, accessor) {
  return doc.write(`if (${accessor} !== null) return INVALID;`), accessor;
}
function generateVoidCheck(doc, accessor) {
  return doc.write(`if (${accessor} !== undefined) return INVALID;`), accessor;
}
function generateNaNCheck(doc, accessor) {
  return doc.write(`if (typeof ${accessor} !== "number" || !Number.isNaN(${accessor})) return INVALID;`), accessor;
}
function generateDateCheck(doc, accessor) {
  return doc.write(`if (!(${accessor} instanceof Date) || Number.isNaN(${accessor}.getTime())) return INVALID;`), accessor;
}
function generateObjectCheck(doc, ctx, schema, accessor, buildsValue = !0) {
  let def = schema._zod.def;
  doc.write(`if (typeof ${accessor} !== "object" || ${accessor} === null || Array.isArray(${accessor})) return INVALID;`);
  let shape = def.shape, keys = Object.keys(shape), symbolKeys = Object.getOwnPropertySymbols(shape), allKeys = symbolKeys.length ? [...keys, ...symbolKeys] : keys, keyExpr = (k) => typeof k == "symbol" ? addConstant(ctx, k) : esc(k), propKey = (k) => typeof k == "symbol" ? `[${keyExpr(k)}]` : esc(k), propShape = shape;
  if (keys.includes("__proto__"))
    throw new ZodCompileUnsupportedError('object shape key "__proto__"');
  let propOutputs = /* @__PURE__ */ new Map();
  for (let key of allKeys) {
    let propSchema = propShape[key], kx = keyExpr(key), inputVar = newVar(ctx);
    if (doc.write(`const ${inputVar} = ${accessor}[${kx}];`), propSchema._zod.optin !== void 0) {
      let outputVar2 = newVar(ctx);
      doc.write(`let ${outputVar2} = (() => {`), doc.indented((d) => {
        let outputAccessor = compileChild(d, ctx, propSchema, inputVar);
        d.write(`return ${outputAccessor};`);
      }), doc.write("})();"), propSchema._zod.optout === "optional" ? (doc.write(`if (${outputVar2} === INVALID) {`), doc.indented((d) => {
        d.write(`if (${kx} in ${accessor}) return INVALID;`), d.write(`${outputVar2} = undefined;`);
      }), doc.write("}")) : doc.write(`if (${outputVar2} === INVALID) return INVALID;`), propOutputs.set(key, outputVar2);
    } else {
      requiresPresenceCheck(propSchema) && doc.write(`if (!(${kx} in ${accessor})) return INVALID;`);
      let outputAccessor = compileChild(doc, ctx, propSchema, inputVar, buildsValue);
      outputAccessor !== null && propOutputs.set(key, outputAccessor);
    }
  }
  let catchall = def.catchall, unknownKeysMode = "none";
  if (catchall) {
    let catchallType = catchall._zod.def.type;
    if (catchallType === "never") {
      let condition2 = keys.map((k) => `k !== ${esc(k)}`).join(" && ") || "true";
      doc.write(`for (const k in ${accessor}) {`), doc.indented((d) => {
        d.write(`if (${condition2}) return INVALID;`);
      }), doc.write("}");
    } else (catchallType === "unknown" || catchallType === "any") && !catchall._zod.def.checks?.length ? unknownKeysMode = "passthrough" : unknownKeysMode = "schema";
  }
  let outputVar = newVar(ctx), hasConditionalKeys = allKeys.some((k) => mayOmitUndefined(propShape[k]) || dropsWhenAbsent(propShape[k]));
  if (!buildsValue) {
    if (unknownKeysMode === "schema") {
      let knownSet = keys.length > 0 ? addConstant(ctx, new Set(keys)) : null;
      doc.write(`for (const k in ${accessor}) {`), doc.indented((d) => {
        d.write('if (k === "__proto__") continue;'), knownSet && d.write(`if (${knownSet}.has(k)) continue;`);
        let valVar = newVar(ctx);
        d.write(`const ${valVar} = ${accessor}[k];`), compileChild(d, ctx, catchall, valVar, !1);
      }), doc.write("}");
    }
    return null;
  }
  if (hasConditionalKeys) {
    doc.write(`const ${outputVar} = {};`);
    for (let k of allKeys) {
      let kx = keyExpr(k), out = propOutputs.get(k);
      dropsWhenAbsent(propShape[k]) ? doc.write(`if (${kx} in ${accessor}) ${outputVar}[${kx}] = ${out};`) : mayOmitUndefined(propShape[k]) ? doc.write(`if (${out} !== undefined || ${kx} in ${accessor}) ${outputVar}[${kx}] = ${out};`) : doc.write(`${outputVar}[${kx}] = ${out};`);
    }
  } else {
    let propLiterals = allKeys.map((k) => `${propKey(k)}: ${propOutputs.get(k)}`).join(", ");
    doc.write(`const ${outputVar} = { ${propLiterals} };`);
  }
  if (unknownKeysMode !== "none") {
    let knownSet = keys.length > 0 ? addConstant(ctx, new Set(keys)) : null;
    doc.write(`for (const k in ${accessor}) {`), doc.indented((d) => {
      if (d.write('if (k === "__proto__") continue;'), knownSet && d.write(`if (${knownSet}.has(k)) continue;`), unknownKeysMode === "passthrough")
        d.write(`${outputVar}[k] = ${accessor}[k];`);
      else {
        let valVar = newVar(ctx);
        d.write(`const ${valVar} = ${accessor}[k];`);
        let catchallOut = compileChild(d, ctx, catchall, valVar);
        d.write(`${outputVar}[k] = ${catchallOut};`);
      }
    }), doc.write("}");
  }
  return outputVar;
}
function generateOptionalCheck(doc, ctx, schema, accessor, buildsValue = !0) {
  let def = schema._zod.def;
  if (isExactOptional(schema))
    return generateCheck(doc, ctx, def.innerType, accessor, buildsValue);
  if (def.innerType._zod.optin === "defaulted") {
    let outputVar2 = newVar(ctx), branchVar = newVar(ctx);
    return doc.write(`let ${outputVar2};`), doc.write(`if (${accessor} === undefined) {`), doc.indented((d) => {
      d.write(`const ${branchVar} = (() => {`), d.indented((d2) => {
        let innerOutput = generateCheck(d2, ctx, def.innerType, accessor);
        d2.write(`return ${innerOutput};`);
      }), d.write("})();"), d.write(`if (${branchVar} !== INVALID) ${outputVar2} = ${branchVar};`);
    }), doc.write("} else {"), doc.indented((d) => {
      let innerOutput = generateCheck(d, ctx, def.innerType, accessor);
      d.write(`${outputVar2} = ${innerOutput};`);
    }), doc.write("}"), outputVar2;
  }
  let outputVar = buildsValue ? newVar(ctx) : null;
  return outputVar && doc.write(`let ${outputVar};`), doc.write(`if (${accessor} !== undefined) {`), doc.indented((d) => {
    let innerOutput = generateCheck(d, ctx, def.innerType, accessor, buildsValue);
    outputVar && innerOutput !== null && d.write(`${outputVar} = ${innerOutput};`);
  }), doc.write("}"), outputVar;
}
function isExactOptional(schema) {
  return schema._zod.traits?.has("$ZodExactOptional") === !0;
}
function requiresPresenceCheck(schema) {
  return schema._zod.optin === void 0 && fastPathAcceptsAbsence(schema);
}
function fastPathAcceptsAbsence(schema) {
  if (schema._zod.def.coerce)
    return !0;
  let def = schema._zod.def;
  switch (def.type) {
    case "any":
    case "unknown":
    case "undefined":
    case "void":
    case "default":
    case "prefault":
    case "transform":
    case "custom":
    case "lazy":
      return !0;
    case "string":
    case "number":
    case "boolean":
    case "bigint":
    case "symbol":
    case "null":
    case "never":
    case "nan":
    case "date":
    case "object":
    case "array":
    case "tuple":
    case "record":
    case "map":
    case "set":
    case "file":
    case "template_literal":
      return !1;
    case "nonoptional":
      return def.innerType ? fastPathAcceptsAbsence(def.innerType) : !1;
    case "literal":
      return !!def.values?.includes(void 0);
    case "enum":
      return !!schema._zod.values?.has(void 0);
    case "optional":
    case "nullable":
    case "readonly":
    case "success":
      return def.innerType ? fastPathAcceptsAbsence(def.innerType) : !0;
    case "catch":
      return !0;
    case "union":
      return def.options ? def.options.some(fastPathAcceptsAbsence) : !0;
    case "intersection":
      return !def.left || !def.right ? !0 : fastPathAcceptsAbsence(def.left) && fastPathAcceptsAbsence(def.right);
    case "pipe":
      return def.in ? fastPathAcceptsAbsence(def.in) : !0;
    default:
      return !0;
  }
}
function dropsWhenAbsent(schema) {
  return schema._zod.optin === "optional" && schema._zod.optout === "optional";
}
function mayOmitUndefined(schema) {
  return (schema._zod.optin !== "defaulted" || schema._zod.optout === "optional") && mayOutputUndefined(schema);
}
function mayOutputUndefined(schema) {
  let def = schema._zod.def;
  switch (def.type) {
    case "string":
    case "number":
    case "boolean":
    case "bigint":
    case "symbol":
    case "null":
    case "nan":
    case "date":
    case "object":
    case "array":
    case "tuple":
    case "record":
    case "map":
    case "set":
    case "file":
    case "template_literal":
    case "never":
    case "success":
      return !1;
    case "literal":
      return !!def.values?.includes(void 0);
    case "enum":
      return !!schema._zod.values?.has(void 0);
    case "optional":
      return !0;
    case "nullable":
    case "readonly":
    case "nonoptional":
      return def.innerType ? mayOutputUndefined(def.innerType) : !0;
    case "union":
      return def.options ? def.options.some(mayOutputUndefined) : !0;
    case "intersection":
      return !def.left || !def.right || mayOutputUndefined(def.left) || mayOutputUndefined(def.right);
    case "pipe":
      return def.out ? mayOutputUndefined(def.out) : !0;
    default:
      return !0;
  }
}
function generateNullableCheck(doc, ctx, schema, accessor, buildsValue = !0) {
  let def = schema._zod.def, outputVar = buildsValue ? newVar(ctx) : null;
  return outputVar && doc.write(`let ${outputVar} = null;`), doc.write(`if (${accessor} !== null) {`), doc.indented((d) => {
    let innerOutput = generateCheck(d, ctx, def.innerType, accessor, buildsValue);
    outputVar && innerOutput !== null && d.write(`${outputVar} = ${innerOutput};`);
  }), doc.write("}"), outputVar;
}
function generateSizeGate(doc, schema, size) {
  for (let [max2, check2] of sizeCaps(schema._zod.def.checks))
    doc.write(`if (${size} > ${numericOperand(max2, check2._zod.def.check)}) return INVALID;`);
}
function generateArrayCheck(doc, ctx, schema, accessor, buildsValue = !0) {
  let def = schema._zod.def;
  doc.write(`if (!Array.isArray(${accessor})) return INVALID;`), generateSizeGate(doc, schema, `${accessor}.length`);
  let outputVar = buildsValue ? newVar(ctx) : null, iVar = newVar(ctx), elemVar = newVar(ctx);
  return outputVar && doc.write(`const ${outputVar} = new Array(${accessor}.length);`), doc.write(`for (let ${iVar} = 0; ${iVar} < ${accessor}.length; ${iVar}++) {`), doc.indented((d) => {
    d.write(`const ${elemVar} = ${accessor}[${iVar}];`);
    let elemOutput = compileChild(d, ctx, def.element, elemVar, buildsValue);
    outputVar && elemOutput !== null && d.write(`${outputVar}[${iVar}] = ${elemOutput};`);
  }), doc.write("}"), outputVar;
}
function generateLiteralCheck(doc, ctx, schema, accessor) {
  let values2 = schema._zod.def.values;
  if (values2.length !== 1) {
    let literalSet = addConstant(ctx, new Set(values2));
    return doc.write(`if (!${literalSet}.has(${accessor})) return INVALID;`), accessor;
  }
  let value = values2[0];
  if (typeof value == "number" && Number.isNaN(value)) {
    let literalSet = addConstant(ctx, new Set(values2));
    return doc.write(`if (!${literalSet}.has(${accessor})) return INVALID;`), accessor;
  }
  if (typeof value == "string")
    doc.write(`if (${accessor} !== ${esc(value)}) return INVALID;`);
  else if (typeof value == "number" || typeof value == "boolean")
    doc.write(`if (${accessor} !== ${value}) return INVALID;`);
  else if (value === null)
    doc.write(`if (${accessor} !== null) return INVALID;`);
  else if (value === void 0)
    doc.write(`if (${accessor} !== undefined) return INVALID;`);
  else if (typeof value == "bigint")
    doc.write(`if (${accessor} !== ${value}n) return INVALID;`);
  else
    throw new ZodCompileUnsupportedError(`literal type ${typeof value}`);
  return accessor;
}
function generateEnumCheck(doc, ctx, schema, accessor) {
  let values2 = schema._zod.values;
  if (!values2)
    throw new ZodCompileUnsupportedError("enum schema without enumerated values");
  let enumSet = addConstant(ctx, values2);
  return doc.write(`if (!${enumSet}.has(${accessor})) return INVALID;`), accessor;
}
function generateWrapperCheck(doc, ctx, schema, accessor) {
  let def = schema._zod.def;
  return generateCheck(doc, ctx, def.innerType, accessor);
}
function generateDefaultCheck(doc, ctx, schema, accessor) {
  let def = schema._zod.def, defaultGetter = Object.getOwnPropertyDescriptor(schema._zod.def, "defaultValue") ? () => schema._zod.def.defaultValue : void 0;
  if (schema._zod.def.type === "prefault") {
    if (!defaultGetter)
      return generateCheck(doc, ctx, def.innerType, accessor);
    let defaultFn = addConstant(ctx, defaultGetter), inputVar = newVar(ctx);
    return doc.write(`let ${inputVar} = ${accessor};`), doc.write(`if (${accessor} === undefined) ${inputVar} = ${defaultFn}();`), generateCheck(doc, ctx, def.innerType, inputVar);
  }
  let outputVar = newVar(ctx);
  if (defaultGetter) {
    let defaultFn = addConstant(ctx, defaultGetter), cloneFn = addConstant(ctx, shallowClone);
    doc.write(`let ${outputVar};`), doc.write(`if (${accessor} === undefined) {`), doc.indented((d) => {
      d.write(`${outputVar} = ${cloneFn}(${defaultFn}());`);
    }), doc.write("} else {"), doc.indented((d) => {
      let innerOutput = generateCheck(d, ctx, def.innerType, accessor);
      d.write(`${outputVar} = ${innerOutput} === undefined ? ${cloneFn}(${defaultFn}()) : ${innerOutput};`);
    }), doc.write("}");
  } else
    doc.write(`let ${outputVar};`), doc.write(`if (${accessor} !== undefined) {`), doc.indented((d) => {
      let innerOutput = generateCheck(d, ctx, def.innerType, accessor);
      d.write(`${outputVar} = ${innerOutput};`);
    }), doc.write("}");
  return outputVar;
}
function generateNonOptionalCheck(doc, ctx, schema, accessor) {
  let def = schema._zod.def, innerOutput = generateCheck(doc, ctx, def.innerType, accessor), outputVar = newVar(ctx);
  return doc.write(`const ${outputVar} = ${innerOutput};`), doc.write(`if (${outputVar} === undefined) return INVALID;`), outputVar;
}
function generateTupleCheck(doc, ctx, schema, accessor) {
  let def = schema._zod.def, items = def.items, rest = def.rest;
  doc.write(`if (!Array.isArray(${accessor})) return INVALID;`);
  let optinStart = getTupleOptStart2(items, "optin"), optoutStart = getTupleOptStart2(items, "optout");
  rest ? doc.write(`if (${accessor}.length < ${optinStart}) return INVALID;`) : doc.write(`if (${accessor}.length < ${optinStart} || ${accessor}.length > ${items.length}) return INVALID;`);
  let outputVar = newVar(ctx);
  doc.write(`const ${outputVar} = [];`);
  for (let i = 0; i < items.length; i++) {
    let itemSchema = items[i];
    if (i >= optoutStart)
      doc.write(`if (${outputVar}.length === ${i}) {`), doc.indented((d) => {
        d.write(`if (${i} < ${accessor}.length) {`), d.indented((d2) => {
          let elemVar = newVar(ctx);
          d2.write(`const ${elemVar} = ${accessor}[${i}];`);
          let elemOutput = compileChild(d2, ctx, itemSchema, elemVar);
          d2.write(`${outputVar}[${i}] = ${elemOutput};`);
        }), d.write("} else {"), d.indented((d2) => {
          if (dropsWhenAbsent(itemSchema)) {
            d2.write(`${outputVar}.length = ${i};`);
            return;
          }
          let elemVar = newVar(ctx), branchVar = newVar(ctx);
          d2.write(`const ${elemVar} = undefined;`), d2.write(`const ${branchVar} = (() => {`), d2.indented((d3) => {
            let elemOutput = compileChild(d3, ctx, itemSchema, elemVar);
            d3.write(`return ${elemOutput};`);
          }), d2.write("})();"), d2.write(`if (${branchVar} === INVALID || ${branchVar} === undefined) ${outputVar}.length = ${i};`), d2.write(`else ${outputVar}[${i}] = ${branchVar};`);
        }), d.write("}");
      }), doc.write("}");
    else {
      let elemVar = newVar(ctx);
      doc.write(`const ${elemVar} = ${accessor}[${i}];`);
      let elemOutput = compileChild(doc, ctx, itemSchema, elemVar);
      doc.write(`${outputVar}[${i}] = ${elemOutput};`);
    }
  }
  if (rest) {
    let iVar = newVar(ctx), elemVar = newVar(ctx);
    doc.write(`for (let ${iVar} = ${items.length}; ${iVar} < ${accessor}.length; ${iVar}++) {`), doc.indented((d) => {
      d.write(`const ${elemVar} = ${accessor}[${iVar}];`);
      let elemOutput = compileChild(d, ctx, rest, elemVar);
      d.write(`${outputVar}[${iVar}] = ${elemOutput};`);
    }), doc.write("}");
  }
  return outputVar;
}
function getTupleOptStart2(items, key) {
  for (let i = items.length - 1; i >= 0; i--)
    if (!(key === "optin" ? items[i]._zod.optin !== void 0 : items[i]._zod.optout === "optional"))
      return i + 1;
  return 0;
}
function generateUnionCheck(doc, ctx, schema, accessor) {
  let def = schema._zod.def, options = def.options;
  if (def.discriminator)
    return generateDiscriminatedUnionCheck(doc, ctx, def, accessor);
  if (def.inclusive === !1)
    throw new ZodCompileUnsupportedError("exclusive unions (z.xor)");
  if (options.length === 0)
    return doc.write("return INVALID;"), accessor;
  if (options.length === 1)
    return generateCheck(doc, ctx, options[0], accessor);
  if (options.every((opt) => opt._zod.def.type === "literal" && !opt._zod.def.checks?.length)) {
    let values2 = new Set(options.flatMap((opt) => opt._zod.def.values)), valuesConst = addConstant(ctx, values2);
    return doc.write(`if (!${valuesConst}.has(${accessor})) return INVALID;`), accessor;
  }
  let outputVar = newVar(ctx);
  doc.write(`let ${outputVar};`);
  for (let i = 0; i < options.length; i++) {
    let opt = options[i];
    i === 0 ? doc.write(`${outputVar} = (() => {`) : doc.write(`if (${outputVar} === INVALID) ${outputVar} = (() => {`), doc.indented((d) => {
      let branchOutput = generateCheck(d, ctx, opt, accessor);
      d.write(`return ${branchOutput};`);
    }), doc.write("})();");
  }
  return doc.write(`if (${outputVar} === INVALID) return INVALID;`), outputVar;
}
function generateDiscriminatedUnionCheck(doc, ctx, def, accessor) {
  if (def.unionFallback)
    throw new ZodCompileUnsupportedError("discriminated union with unionFallback");
  if (def.options.length === 0)
    return doc.write("return INVALID;"), accessor;
  let discVar = newVar(ctx), outputVar = newVar(ctx);
  doc.write(`const ${discVar} = ${accessor}?.[${esc(def.discriminator)}];`), doc.write(`let ${outputVar};`);
  let firstBranch = !0, claimed = /* @__PURE__ */ new Set();
  for (let option of def.options) {
    let values2 = option._zod.propValues?.[def.discriminator];
    if (!values2 || values2.size === 0)
      throw new ZodCompileUnsupportedError("discriminated union option without static discriminator values");
    for (let value of values2) {
      if (claimed.has(value))
        throw new ZodCompileUnsupportedError(`duplicate discriminator value ${String(value)}`);
      claimed.add(value);
    }
    let conditions = Array.from(values2, (value) => literalEquality(ctx, discVar, value)), prefix = firstBranch ? "if" : "else if";
    doc.write(`${prefix} (${conditions.join(" || ")}) {`), doc.indented((d) => {
      let branchOutput = generateCheck(d, ctx, option, accessor);
      d.write(`${outputVar} = ${branchOutput};`);
    }), doc.write("}"), firstBranch = !1;
  }
  return doc.write("else { return INVALID; }"), outputVar;
}
function literalEquality(ctx, accessor, value) {
  if (typeof value == "string")
    return `${accessor} === ${esc(value)}`;
  if (typeof value == "number")
    return Number.isNaN(value) ? `Number.isNaN(${accessor})` : `${accessor} === ${value}`;
  if (typeof value == "boolean")
    return `${accessor} === ${value}`;
  if (value === null)
    return `${accessor} === null`;
  if (value === void 0)
    return `${accessor} === undefined`;
  if (typeof value == "bigint")
    return `${accessor} === ${value}n`;
  if (typeof value == "symbol") {
    let symbolConst = addConstant(ctx, value);
    return `${accessor} === ${symbolConst}`;
  }
  throw new ZodCompileUnsupportedError(`literal discriminator value ${String(value)}`);
}
function generateIntersectionCheck(doc, ctx, schema, accessor) {
  let def = schema._zod.def;
  ctx.definite = !1;
  let leftOutput = compileChild(doc, ctx, def.left, accessor), rightOutput = compileChild(doc, ctx, def.right, accessor), mergeConst = addConstant(ctx, mergeValues), mergedVar = newVar(ctx);
  return doc.write(`const ${mergedVar} = ${mergeConst}(${leftOutput}, ${rightOutput});`), doc.write(`if (!${mergedVar}.valid) return INVALID;`), `${mergedVar}.data`;
}
function generateRecordCheck(doc, ctx, schema, accessor) {
  let def = schema._zod.def, isPlainObjectConst = addConstant(ctx, isPlainObject);
  doc.write(`if (!${isPlainObjectConst}(${accessor})) return INVALID;`);
  let outputVar = newVar(ctx), kVar = newVar(ctx), valVar = newVar(ctx);
  doc.write(`const ${outputVar} = {};`);
  let recordDef = def, keyValues = recordDef.partial ? void 0 : def.keyType._zod.values;
  if (keyValues) {
    let inputKeys = [];
    for (let key of keyValues) {
      if (!(typeof key == "string" || typeof key == "number" || typeof key == "symbol"))
        throw new ZodCompileUnsupportedError(`record key value ${String(key)}`);
      let inputKey = typeof key == "number" ? key.toString() : key;
      if (inputKey === "__proto__")
        throw new ZodCompileUnsupportedError('record key "__proto__"');
      inputKeys.push(inputKey);
      let keyConst = addConstant(ctx, key), outKey = generateCheck(doc, ctx, def.keyType, keyConst), valueVar = newVar(ctx);
      doc.write(`const ${valueVar} = ${accessor}[${literalPropertyKey(ctx, inputKey)}];`);
      let valOutput = compileChild(doc, ctx, def.valueType, valueVar);
      doc.write(`${outputVar}[${outKey}] = ${valOutput};`);
    }
    let knownKeysConst = addConstant(ctx, new Set(inputKeys));
    return doc.write(`for (const ${kVar} in ${accessor}) {`), doc.indented((d) => {
      d.write(`if (${knownKeysConst}.has(${kVar})) continue;`), recordDef.mode === "loose" ? d.write(`if (${kVar} !== "__proto__") ${outputVar}[${kVar}] = ${accessor}[${kVar}];`) : d.write("return INVALID;");
    }), doc.write("}"), outputVar;
  }
  let keyDef = def.keyType._zod.def;
  if (!(keyDef.type === "string" && keyDef.format === void 0 && !keyDef.coerce && (keyDef.checks?.length ?? 0) === 0)) {
    let isLoose = def.mode === "loose", keyFn = compileFn(def.keyType);
    keyFn.definite === !1 && (ctx.definite = !1);
    let keyFast = addConstant(ctx, keyFn), numericConst = addConstant(ctx, number), outKeyVar = newVar(ctx);
    return emitOwnKeys(doc, ctx, accessor, kVar, (d) => {
      d.write(`let ${outKeyVar} = ${keyFast}(${kVar});`), d.write(`if (${outKeyVar} === INVALID && typeof ${kVar} === "string" && ${numericConst}.test(${kVar})) ${outKeyVar} = ${keyFast}(Number(${kVar}));`), isLoose ? d.write(`if (${outKeyVar} === INVALID) { ${outputVar}[${kVar}] = ${accessor}[${kVar}]; continue; }`) : d.write(`if (${outKeyVar} === INVALID) return INVALID;`), d.write(`if (${outKeyVar} === "__proto__") continue;`);
      let valueVar = newVar(ctx);
      d.write(`const ${valueVar} = ${accessor}[${kVar}];`);
      let valOutput = compileChild(d, ctx, def.valueType, valueVar);
      d.write(`${outputVar}[${outKeyVar}] = ${valOutput};`);
    }), outputVar;
  }
  return emitOwnKeys(doc, ctx, accessor, kVar, (d) => {
    d.write(`const ${valVar} = ${accessor}[${kVar}];`);
    let valOutput = compileChild(d, ctx, def.valueType, valVar);
    d.write(`${outputVar}[${kVar}] = ${valOutput};`);
  }, "return INVALID;"), outputVar;
}
function emitOwnKeys(doc, ctx, accessor, kVar, body, onSymbol) {
  let propIsEnumerableConst = addConstant(ctx, Object.prototype.propertyIsEnumerable), symsVar = newVar(ctx), keysVar = newVar(ctx), iVar = newVar(ctx);
  doc.write(`const ${symsVar} = Object.getOwnPropertySymbols(${accessor});`), doc.write(`const ${keysVar} = Object.getOwnPropertyNames(${accessor});`), doc.write(`for (let ${iVar} = 0; ${iVar} < ${keysVar}.length; ${iVar}++) {`), doc.indented((d) => {
    d.write(`const ${kVar} = ${keysVar}[${iVar}];`), d.write(`if (${kVar} === "__proto__" || !${propIsEnumerableConst}.call(${accessor}, ${kVar})) continue;`), body(d);
  }), doc.write("}"), doc.write(`for (let ${iVar} = 0; ${iVar} < ${symsVar}.length; ${iVar}++) {`), doc.indented((d) => {
    d.write(`const ${kVar} = ${symsVar}[${iVar}];`), d.write(`if (!${propIsEnumerableConst}.call(${accessor}, ${kVar})) continue;`), onSymbol ? d.write(onSymbol) : body(d);
  }), doc.write("}");
}
function literalPropertyKey(ctx, key) {
  return typeof key == "string" ? esc(key) : addConstant(ctx, key);
}
function generateMapCheck(doc, ctx, schema, accessor) {
  let def = schema._zod.def;
  doc.write(`if (!(${accessor} instanceof Map)) return INVALID;`), generateSizeGate(doc, schema, `${accessor}.size`);
  let outputVar = newVar(ctx), kVar = newVar(ctx), valVar = newVar(ctx);
  return doc.write(`const ${outputVar} = new Map();`), doc.write(`for (const [${kVar}, ${valVar}] of ${accessor}) {`), doc.indented((d) => {
    let keyOutput = generateCheck(d, ctx, def.keyType, kVar), valOutput = generateCheck(d, ctx, def.valueType, valVar);
    d.write(`${outputVar}.set(${keyOutput}, ${valOutput});`);
  }), doc.write("}"), outputVar;
}
function generateSetCheck(doc, ctx, schema, accessor) {
  let def = schema._zod.def;
  doc.write(`if (!(${accessor} instanceof Set)) return INVALID;`), generateSizeGate(doc, schema, `${accessor}.size`);
  let outputVar = newVar(ctx), valVar = newVar(ctx);
  return doc.write(`const ${outputVar} = new Set();`), doc.write(`for (const ${valVar} of ${accessor}) {`), doc.indented((d) => {
    let valOutput = generateCheck(d, ctx, def.valueType, valVar);
    d.write(`${outputVar}.add(${valOutput});`);
  }), doc.write("}"), outputVar;
}
function generateFileCheck(doc, accessor) {
  return doc.write(`if (!(${accessor} instanceof File)) return INVALID;`), accessor;
}
function generateTemplateLiteralCheck(doc, ctx, schema, accessor) {
  doc.write(`if (typeof ${accessor} !== "string") return INVALID;`);
  let pattern = schema._zod.pattern;
  if (pattern) {
    let patternConst = addConstant(ctx, pattern);
    doc.write(`${patternConst}.lastIndex = 0;`), doc.write(`if (!${patternConst}.test(${accessor})) return INVALID;`);
  }
  return accessor;
}
function generateLazyCheck(doc, ctx, schema, accessor) {
  let def = schema._zod.def, getterConst = addUserConstant(ctx, def.getter), cacheConst = addConstant(ctx, { parser: null });
  doc.write(`if (!${cacheConst}.parser) {`), doc.indented((d) => {
    d.write(`const inner = ${getterConst}();`), d.write(`${cacheConst}.parser = function(input) {`), d.indented((d2) => {
      d2.write("const result = inner._zod.run({ value: input, issues: [] }, {});"), d2.write("return result.issues.length === 0 ? result.value : INVALID;");
    }), d.write("};");
  }), doc.write("}");
  let outputVar = newVar(ctx);
  return doc.write(`const ${outputVar} = ${cacheConst}.parser(${accessor});`), doc.write(`if (${outputVar} === INVALID) return INVALID;`), outputVar;
}
function generatePipeCheck(doc, ctx, schema, accessor) {
  let def = schema._zod.def, inputOutput = generateCheck(doc, ctx, def.in, accessor);
  if (def.transform) {
    if (isAsyncFunction(def.transform))
      throw new ZodCompileAsyncError("z.compile: async transforms in pipes are not supported");
    let transformFn = def.transform, helperConst = addUserConstant(ctx, (value) => {
      let fakePayload = { value, issues: [], addIssue: pushIssue }, result = transformFn(value, fakePayload);
      return result instanceof Promise ? INVALID : fakePayload.issues.length === 0 ? result : INVALID;
    }), transformedVar = newVar(ctx);
    return doc.write(`const ${transformedVar} = ${helperConst}(${inputOutput});`), doc.write(`if (${transformedVar} === INVALID) return INVALID;`), generateCheck(doc, ctx, def.out, transformedVar);
  } else
    return generateCheck(doc, ctx, def.out, inputOutput);
}
function isAsyncFunction(fn) {
  return typeof fn == "function" && (fn.constructor.name === "AsyncFunction" || fn[Symbol.toStringTag] === "AsyncFunction");
}
function generateCustomCheck(doc, ctx, schema, accessor) {
  let def = schema._zod.def;
  if (def.fn) {
    if (isAsyncFunction(def.fn))
      throw new ZodCompileAsyncError("z.compile: async custom predicates are not supported");
    let fnConst = addUserConstant(ctx, def.fn), throwAsyncConst = addConstant(ctx, throwAsync), resVar = newVar(ctx);
    doc.write(`const ${resVar} = ${fnConst}(${accessor});`), doc.write(`if (${resVar} instanceof Promise) ${throwAsyncConst}();`), doc.write(`if (!${resVar}) return INVALID;`);
  } else
    throw new ZodCompileUnsupportedError("custom schema without a predicate function");
  return accessor;
}
function runtimeCatch(innerSchema, catchValue, value) {
  let result = innerSchema._zod.run({ value, issues: [] }, {});
  if (result && typeof result.then == "function")
    return INVALID;
  let r = result;
  return r.issues.length === 0 ? r.value : catchValue();
}
function generateCatchCheck(doc, ctx, schema, accessor) {
  let def = schema._zod.def;
  if (!def.catchValue[CONSTANT_CATCH])
    throw new ZodCompileUnsupportedError("catch with a callback (only a constant catch value compiles)", !1);
  let outputVar = newVar(ctx);
  doc.write(`let ${outputVar} = (() => {`), doc.indented((d) => {
    let innerOut = compileChild(d, ctx, def.innerType, accessor);
    d.write(`return ${innerOut};`);
  }), doc.write("})();");
  let innerConst = addConstant(ctx, def.innerType), catchConst = addUserConstant(ctx, def.catchValue), catchHelperConst = addConstant(ctx, runtimeCatch);
  return doc.write(`if (${outputVar} === INVALID) {`), doc.indented((d) => {
    d.write(`${outputVar} = ${catchHelperConst}(${innerConst}, ${catchConst}, ${accessor});`), d.write(`if (${outputVar} === INVALID) return INVALID;`);
  }), doc.write("}"), outputVar;
}
function generateTransformCheck(doc, ctx, schema, accessor) {
  let def = schema._zod.def;
  if (def.transform) {
    if (isAsyncFunction(def.transform))
      throw new ZodCompileAsyncError("z.compile: async transforms are not supported");
    let transformFn = def.transform, helperConst = addUserConstant(ctx, (value) => {
      let fakePayload = { value, issues: [], addIssue: pushIssue }, result = transformFn(value, fakePayload);
      return result instanceof Promise ? INVALID : fakePayload.issues.length === 0 ? result : INVALID;
    }), outputVar = newVar(ctx);
    return doc.write(`const ${outputVar} = ${helperConst}(${accessor});`), doc.write(`if (${outputVar} === INVALID) return INVALID;`), outputVar;
  }
  return accessor;
}

// node_modules/zod/v4/core/api.js
function snapshotChecks(def) {
  return def.checks && (def.checks = [...def.checks]), def;
}
// @__NO_SIDE_EFFECTS__
function _string(Class2, params) {
  return new Class2(snapshotChecks({ type: "string", ...normalizeParams(params) }));
}
// @__NO_SIDE_EFFECTS__
function _coercedString(Class2, params) {
  return new Class2(snapshotChecks({ type: "string", coerce: !0, ...normalizeParams(params) }));
}
// @__NO_SIDE_EFFECTS__
function _email(Class2, params) {
  return new Class2({
    type: "string",
    format: "email",
    check: "string_format",
    abort: !1,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _guid(Class2, params) {
  return new Class2({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: !1,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uuid(Class2, params) {
  return new Class2({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uuidv4(Class2, params) {
  return new Class2({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v4",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uuidv6(Class2, params) {
  return new Class2({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v6",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uuidv7(Class2, params) {
  return new Class2({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v7",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _url(Class2, params) {
  return new Class2({
    type: "string",
    format: "url",
    check: "string_format",
    abort: !1,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _emoji2(Class2, params) {
  return new Class2({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: !1,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _nanoid(Class2, params) {
  return new Class2({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: !1,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _cuid(Class2, params) {
  return new Class2({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: !1,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _cuid2(Class2, params) {
  return new Class2({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: !1,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _ulid(Class2, params) {
  return new Class2({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: !1,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _xid(Class2, params) {
  return new Class2({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: !1,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _ksuid(Class2, params) {
  return new Class2({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: !1,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _ipv4(Class2, params) {
  return new Class2({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: !1,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _ipv6(Class2, params) {
  return new Class2({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: !1,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _mac(Class2, params) {
  return new Class2({
    type: "string",
    format: "mac",
    check: "string_format",
    abort: !1,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _cidrv4(Class2, params) {
  return new Class2({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: !1,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _cidrv6(Class2, params) {
  return new Class2({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: !1,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _base64(Class2, params) {
  return new Class2({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: !1,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _base64url(Class2, params) {
  return new Class2({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: !1,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _e164(Class2, params) {
  return new Class2({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: !1,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _creditCard(Class2, params) {
  return new Class2({
    type: "string",
    format: "credit_card",
    check: "string_format",
    abort: !1,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _iban(Class2, params) {
  return new Class2({
    type: "string",
    format: "iban",
    check: "string_format",
    abort: !1,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _jwt(Class2, params) {
  return new Class2({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: !1,
    ...normalizeParams(params)
  });
}
var TimePrecision = {
  Any: null,
  Minute: -1,
  Second: 0,
  Millisecond: 3,
  Microsecond: 6
};
// @__NO_SIDE_EFFECTS__
function _isoDateTime(Class2, params) {
  return new Class2({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: !1,
    local: !1,
    precision: null,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _isoDate(Class2, params) {
  return new Class2({
    type: "string",
    format: "date",
    check: "string_format",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _isoTime(Class2, params) {
  return new Class2({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _isoDuration(Class2, params) {
  return new Class2({
    type: "string",
    format: "duration",
    check: "string_format",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _number(Class2, params) {
  return new Class2(snapshotChecks({ type: "number", checks: [], ...normalizeParams(params) }));
}
// @__NO_SIDE_EFFECTS__
function _coercedNumber(Class2, params) {
  return new Class2(snapshotChecks({ type: "number", coerce: !0, checks: [], ...normalizeParams(params) }));
}
// @__NO_SIDE_EFFECTS__
function _int(Class2, params) {
  return new Class2({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "safeint",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _float32(Class2, params) {
  return new Class2({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "float32",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _float64(Class2, params) {
  return new Class2({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "float64",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _int32(Class2, params) {
  return new Class2({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "int32",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uint32(Class2, params) {
  return new Class2({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "uint32",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _boolean(Class2, params) {
  return new Class2({
    type: "boolean",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _coercedBoolean(Class2, params) {
  return new Class2({
    type: "boolean",
    coerce: !0,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _bigint(Class2, params) {
  return new Class2({
    type: "bigint",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _coercedBigint(Class2, params) {
  return new Class2({
    type: "bigint",
    coerce: !0,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _int64(Class2, params) {
  return new Class2({
    type: "bigint",
    check: "bigint_format",
    abort: !1,
    format: "int64",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uint64(Class2, params) {
  return new Class2({
    type: "bigint",
    check: "bigint_format",
    abort: !1,
    format: "uint64",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _symbol(Class2, params) {
  return new Class2({
    type: "symbol",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _undefined2(Class2, params) {
  return new Class2({
    type: "undefined",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _null2(Class2, params) {
  return new Class2({
    type: "null",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _any(Class2) {
  return new Class2({
    type: "any"
  });
}
// @__NO_SIDE_EFFECTS__
function _unknown(Class2) {
  return new Class2({
    type: "unknown"
  });
}
// @__NO_SIDE_EFFECTS__
function _never(Class2, params) {
  return new Class2({
    type: "never",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _void(Class2, params) {
  return new Class2({
    type: "void",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _date(Class2, params) {
  return new Class2({
    type: "date",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _coercedDate(Class2, params) {
  return new Class2({
    type: "date",
    coerce: !0,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _nan(Class2, params) {
  return new Class2({
    type: "nan",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _lt(value, params) {
  return new $ZodCheckLessThan({
    check: "less_than",
    ...normalizeParams(params),
    value,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function _lte(value, params) {
  return new $ZodCheckLessThan({
    check: "less_than",
    ...normalizeParams(params),
    value,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function _gt(value, params) {
  return new $ZodCheckGreaterThan({
    check: "greater_than",
    ...normalizeParams(params),
    value,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function _gte(value, params) {
  return new $ZodCheckGreaterThan({
    check: "greater_than",
    ...normalizeParams(params),
    value,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function _positive(params) {
  return /* @__PURE__ */ _gt(0, params);
}
// @__NO_SIDE_EFFECTS__
function _negative(params) {
  return /* @__PURE__ */ _lt(0, params);
}
// @__NO_SIDE_EFFECTS__
function _nonpositive(params) {
  return /* @__PURE__ */ _lte(0, params);
}
// @__NO_SIDE_EFFECTS__
function _nonnegative(params) {
  return /* @__PURE__ */ _gte(0, params);
}
// @__NO_SIDE_EFFECTS__
function _multipleOf(value, params) {
  return new $ZodCheckMultipleOf({
    check: "multiple_of",
    ...normalizeParams(params),
    value
  });
}
// @__NO_SIDE_EFFECTS__
function _maxSize(maximum, params) {
  return new $ZodCheckMaxSize({
    check: "max_size",
    ...normalizeParams(params),
    maximum
  });
}
// @__NO_SIDE_EFFECTS__
function _minSize(minimum, params) {
  return new $ZodCheckMinSize({
    check: "min_size",
    ...normalizeParams(params),
    minimum
  });
}
// @__NO_SIDE_EFFECTS__
function _size(size, params) {
  return new $ZodCheckSizeEquals({
    check: "size_equals",
    ...normalizeParams(params),
    size
  });
}
// @__NO_SIDE_EFFECTS__
function _maxLength(maximum, params) {
  return new $ZodCheckMaxLength({
    check: "max_length",
    ...normalizeParams(params),
    maximum
  });
}
// @__NO_SIDE_EFFECTS__
function _minLength(minimum, params) {
  return new $ZodCheckMinLength({
    check: "min_length",
    ...normalizeParams(params),
    minimum
  });
}
// @__NO_SIDE_EFFECTS__
function _length(length, params) {
  return new $ZodCheckLengthEquals({
    check: "length_equals",
    ...normalizeParams(params),
    length
  });
}
// @__NO_SIDE_EFFECTS__
function _regex(pattern, params) {
  return new $ZodCheckRegex({
    check: "string_format",
    format: "regex",
    ...normalizeParams(params),
    pattern
  });
}
// @__NO_SIDE_EFFECTS__
function _lowercase(params) {
  return new $ZodCheckLowerCase({
    check: "string_format",
    format: "lowercase",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uppercase(params) {
  return new $ZodCheckUpperCase({
    check: "string_format",
    format: "uppercase",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _includes(includes, params) {
  return new $ZodCheckIncludes({
    check: "string_format",
    format: "includes",
    ...normalizeParams(params),
    includes
  });
}
// @__NO_SIDE_EFFECTS__
function _startsWith(prefix, params) {
  return new $ZodCheckStartsWith({
    check: "string_format",
    format: "starts_with",
    ...normalizeParams(params),
    prefix
  });
}
// @__NO_SIDE_EFFECTS__
function _endsWith(suffix, params) {
  return new $ZodCheckEndsWith({
    check: "string_format",
    format: "ends_with",
    ...normalizeParams(params),
    suffix
  });
}
// @__NO_SIDE_EFFECTS__
function _property(property, schema, params) {
  return new $ZodCheckProperty({
    check: "property",
    property,
    schema,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _properties(shape, params) {
  return new $ZodCheckProperties({
    check: "properties",
    shape,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _mime(types, params) {
  return new $ZodCheckMimeType({
    check: "mime_type",
    mime: types,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _overwrite(tx) {
  return new $ZodCheckOverwrite({
    check: "overwrite",
    tx
  });
}
// @__NO_SIDE_EFFECTS__
function _normalize(form) {
  return /* @__PURE__ */ _overwrite((input3) => input3.normalize(form));
}
// @__NO_SIDE_EFFECTS__
function _trim() {
  return /* @__PURE__ */ _overwrite((input3) => input3.trim());
}
// @__NO_SIDE_EFFECTS__
function _toLowerCase() {
  return /* @__PURE__ */ _overwrite((input3) => input3.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function _toUpperCase() {
  return /* @__PURE__ */ _overwrite((input3) => input3.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function _slugify() {
  return /* @__PURE__ */ _overwrite((input3) => slugify(input3));
}
// @__NO_SIDE_EFFECTS__
function _array(Class2, element, params) {
  return new Class2({
    type: "array",
    element,
    // get element() {
    //   return element;
    // },
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _union(Class2, options, params) {
  return new Class2({
    type: "union",
    options,
    ...normalizeParams(params)
  });
}
function _xor(Class2, options, params) {
  return new Class2({
    type: "union",
    options,
    inclusive: !1,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _discriminatedUnion(Class2, discriminator, options, params) {
  return new Class2({
    type: "union",
    options,
    discriminator,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _intersection(Class2, left, right) {
  return new Class2({
    type: "intersection",
    left,
    right
  });
}
// @__NO_SIDE_EFFECTS__
function _tuple(Class2, items, _paramsOrRest, _params) {
  let hasRest = _paramsOrRest instanceof $ZodType, params = hasRest ? _params : _paramsOrRest, rest = hasRest ? _paramsOrRest : null;
  return new Class2({
    type: "tuple",
    items,
    rest,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _record(Class2, keyType, valueType, params) {
  return new Class2({
    type: "record",
    keyType,
    valueType,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _map(Class2, keyType, valueType, params) {
  return new Class2({
    type: "map",
    keyType,
    valueType,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _set(Class2, valueType, params) {
  return new Class2({
    type: "set",
    valueType,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _enum(Class2, values2, params) {
  let entries = Array.isArray(values2) ? Object.fromEntries(values2.map((v) => [v, v])) : values2;
  return new Class2({
    type: "enum",
    entries,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _nativeEnum(Class2, entries, params) {
  return new Class2({
    type: "enum",
    entries,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _literal(Class2, value, params) {
  return new Class2({
    type: "literal",
    values: Array.isArray(value) ? value : [value],
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _file(Class2, params) {
  return new Class2({
    type: "file",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _transform(Class2, fn) {
  return new Class2({
    type: "transform",
    transform: fn
  });
}
// @__NO_SIDE_EFFECTS__
function _optional(Class2, innerType) {
  return new Class2({
    type: "optional",
    innerType
  });
}
// @__NO_SIDE_EFFECTS__
function _nullable(Class2, innerType) {
  return new Class2({
    type: "nullable",
    innerType
  });
}
// @__NO_SIDE_EFFECTS__
function _default(Class2, innerType, defaultValue) {
  return new Class2({
    type: "default",
    innerType,
    get defaultValue() {
      return typeof defaultValue == "function" ? defaultValue() : shallowClone(defaultValue);
    }
  });
}
// @__NO_SIDE_EFFECTS__
function _nonoptional(Class2, innerType, params) {
  return new Class2({
    type: "nonoptional",
    innerType,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _success(Class2, innerType) {
  return new Class2({
    type: "success",
    innerType
  });
}
// @__NO_SIDE_EFFECTS__
function _catch(Class2, innerType, catchValue) {
  return new Class2({
    type: "catch",
    innerType,
    catchValue: typeof catchValue == "function" ? catchValue : constantCatch(catchValue)
  });
}
// @__NO_SIDE_EFFECTS__
function _pipe(Class2, in_, out) {
  return new Class2({
    type: "pipe",
    in: in_,
    out
  });
}
// @__NO_SIDE_EFFECTS__
function _readonly(Class2, innerType) {
  return new Class2({
    type: "readonly",
    innerType
  });
}
// @__NO_SIDE_EFFECTS__
function _templateLiteral(Class2, parts, params) {
  return new Class2({
    type: "template_literal",
    parts,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _lazy(Class2, getter) {
  return new Class2({
    type: "lazy",
    getter
  });
}
// @__NO_SIDE_EFFECTS__
function _promise(Class2, innerType) {
  return new Class2({
    type: "promise",
    innerType
  });
}
// @__NO_SIDE_EFFECTS__
function _custom(Class2, fn, _params) {
  let norm = normalizeParams(_params);
  return norm.abort ?? (norm.abort = !0), new Class2({
    type: "custom",
    check: "custom",
    fn,
    ...norm
  });
}
// @__NO_SIDE_EFFECTS__
function _refine(Class2, fn, _params) {
  return new Class2({
    type: "custom",
    check: "custom",
    fn,
    ...normalizeParams(_params)
  });
}
// @__NO_SIDE_EFFECTS__
function _superRefine(fn, params) {
  let ch = /* @__PURE__ */ _check((payload) => (payload.addIssue = (issue3) => {
    if (typeof issue3 == "string")
      payload.issues.push(issue(issue3, payload.value, ch._zod.def));
    else {
      let _issue = issue3;
      _issue.fatal && (_issue.continue = !1), _issue.code ?? (_issue.code = "custom"), "input" in _issue || (_issue.input = payload.value), _issue.inst ?? (_issue.inst = ch), _issue.continue ?? (_issue.continue = !ch._zod.def.abort), payload.issues.push(issue(_issue));
    }
  }, fn(payload.value, payload)), params);
  return ch;
}
// @__NO_SIDE_EFFECTS__
function _check(fn, params) {
  let ch = new $ZodCheck({
    check: "custom",
    ...normalizeParams(params)
  });
  return ch._zod.check = fn, ch;
}
// @__NO_SIDE_EFFECTS__
function describe(description) {
  let ch = new $ZodCheck({ check: "describe" });
  return ch._zod.onattach = [
    (inst) => {
      let existing = globalRegistry.get(inst) ?? {};
      globalRegistry.add(inst, { ...existing, description });
    }
  ], ch._zod.check = () => {
  }, ch;
}
// @__NO_SIDE_EFFECTS__
function meta(metadata) {
  let ch = new $ZodCheck({ check: "meta" });
  return ch._zod.onattach = [
    (inst) => {
      let existing = globalRegistry.get(inst) ?? {};
      globalRegistry.add(inst, { ...existing, ...metadata });
    }
  ], ch._zod.check = () => {
  }, ch;
}
// @__NO_SIDE_EFFECTS__
function _stringbool(Classes, _params) {
  let params = normalizeParams(_params), truthyArray = params.truthy ?? ["true", "1", "yes", "on", "y", "enabled"], falsyArray = params.falsy ?? ["false", "0", "no", "off", "n", "disabled"];
  params.case !== "sensitive" && (truthyArray = truthyArray.map((v) => typeof v == "string" ? v.toLowerCase() : v), falsyArray = falsyArray.map((v) => typeof v == "string" ? v.toLowerCase() : v));
  let truthySet = new Set(truthyArray), falsySet = new Set(falsyArray), _Codec = Classes.Codec ?? $ZodCodec, _Boolean = Classes.Boolean ?? $ZodBoolean, _String = Classes.String ?? $ZodString, stringSchema = new _String({ type: "string", error: params.error }), booleanSchema = new _Boolean({ type: "boolean", error: params.error }), codec2 = new _Codec({
    type: "pipe",
    in: stringSchema,
    out: booleanSchema,
    transform: ((input3, payload) => {
      let data = input3;
      return params.case !== "sensitive" && (data = data.toLowerCase()), truthySet.has(data) ? !0 : falsySet.has(data) ? !1 : (payload.issues.push({
        code: "invalid_value",
        expected: "stringbool",
        values: [...truthySet, ...falsySet],
        input: payload.value,
        inst: codec2,
        continue: !1
      }), {});
    }),
    reverseTransform: ((input3, _payload) => input3 === !0 ? truthyArray[0] || "true" : falsyArray[0] || "false"),
    error: params.error
  });
  return codec2._zod.bag.truthy = truthyArray, codec2._zod.bag.falsy = falsyArray, codec2._zod.bag.case = params.case ?? "insensitive", codec2;
}
// @__NO_SIDE_EFFECTS__
function _stringFormat(Class2, format, fnOrRegex, _params = {}) {
  let params = normalizeParams(_params), def = {
    check: "string_format",
    type: "string",
    format,
    fn: typeof fnOrRegex == "function" ? fnOrRegex : (val) => fnOrRegex.test(val),
    ...params
  };
  return fnOrRegex instanceof RegExp && (def.pattern = fnOrRegex), new Class2(def);
}

// node_modules/zod/v4/core/to-json-schema.js
function assignProps(target, ...sources) {
  for (let source of sources)
    for (let key of Reflect.ownKeys(source))
      Object.prototype.propertyIsEnumerable.call(source, key) && assignProp(target, key, source[key]);
  return target;
}
function initializeContext(params) {
  let target = params?.target ?? "draft-2020-12";
  return target === "draft-4" && (target = "draft-04"), target === "draft-7" && (target = "draft-07"), {
    processors: params.processors ?? {},
    metadataRegistry: params?.metadata ?? globalRegistry,
    target,
    unrepresentable: params?.unrepresentable ?? "throw",
    override: params?.override ?? (() => {
    }),
    io: params?.io ?? "output",
    counter: 0,
    seen: /* @__PURE__ */ new Map(),
    sharedDefsExtractedFor: void 0,
    sharedEmitDoneFor: void 0,
    cycles: params?.cycles ?? "ref",
    reused: params?.reused ?? "inline",
    intersections: [],
    deferred: [],
    external: params?.external ?? void 0
  };
}
function handleUnrepresentable(schema, ctx, json5, params, message2) {
  let result = typeof ctx.unrepresentable == "function" ? ctx.unrepresentable({ zodSchema: schema, path: params.path, message: message2 }) : ctx.unrepresentable;
  if (result === "any")
    return !1;
  if (result === void 0 || result === "throw")
    throw new Error(message2);
  return Object.assign(json5, result), !0;
}
function processSchema(schema, ctx, _params = { path: [], schemaPath: [] }) {
  var _a3;
  let def = schema._zod.def, seen = ctx.seen.get(schema);
  if (seen)
    return seen.count++, _params.schemaPath.includes(schema) && (seen.cycle = _params.path), seen.schema;
  let result = { schema: {}, count: 1, cycle: void 0, path: _params.path };
  ctx.seen.set(schema, result), ctx.sharedDefsExtractedFor = void 0, ctx.sharedEmitDoneFor = void 0;
  let overrideSchema = schema._zod.toJSONSchema?.();
  if (overrideSchema)
    result.schema = overrideSchema;
  else {
    let params = {
      ..._params,
      schemaPath: [..._params.schemaPath, schema],
      path: _params.path
    };
    if (schema._zod.processJSONSchema)
      schema._zod.processJSONSchema(ctx, result.schema, params);
    else {
      let _json = result.schema, processor = ctx.processors[def.type];
      if (!processor)
        throw new Error(`[toJSONSchema]: Non-representable type encountered: ${def.type}`);
      processor(schema, ctx, _json, params);
    }
    let parent = schema._zod.parent;
    parent && (result.ref || (result.ref = parent), processSchema(parent, ctx, params), ctx.seen.get(parent).isParent = !0);
  }
  let meta3 = ctx.metadataRegistry.get(schema);
  return meta3 && assignProps(result.schema, meta3), ctx.io === "input" && isTransforming(schema) && (delete result.schema.examples, delete result.schema.default), ctx.io === "input" && "_prefault" in result.schema && ((_a3 = result.schema).default ?? (_a3.default = result.schema._prefault)), delete result.schema._prefault, ctx.seen.get(schema).schema;
}
function encodeJSONPointerSegment(segment) {
  return segment.replace(/~/g, "~0").replace(/\//g, "~1");
}
function extractDefs(ctx, schema) {
  let root = ctx.seen.get(schema);
  if (!root)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  if (ctx.external && ctx.sharedDefsExtractedFor === ctx.external)
    return;
  let idToSchema = /* @__PURE__ */ new Map();
  for (let entry3 of ctx.seen.entries()) {
    let id3 = ctx.metadataRegistry.get(entry3[0])?.id;
    if (id3) {
      let existing = idToSchema.get(id3);
      if (existing && existing !== entry3[0])
        throw new Error(`Duplicate schema id "${id3}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
      idToSchema.set(id3, entry3[0]);
    }
  }
  let makeURI = (entry3) => {
    let defsSegment = ctx.target === "draft-2020-12" ? "$defs" : "definitions";
    if (ctx.external) {
      let externalId = ctx.external.registry.get(entry3[0])?.id, uriGenerator = ctx.external.uri ?? ((id4) => id4);
      if (externalId)
        return { ref: uriGenerator(externalId) };
      let id3 = entry3[1].defId ?? entry3[1].schema.id ?? `schema${ctx.counter++}`;
      return entry3[1].defId = id3, { defId: id3, ref: `${uriGenerator("__shared")}#/${defsSegment}/${encodeJSONPointerSegment(id3)}` };
    }
    let uriPrefix = "#", defUriPrefix = `${uriPrefix}/${defsSegment}/`;
    if (entry3[1] === root && !entry3[1].schema.id)
      return { ref: uriPrefix };
    let defId = entry3[1].schema.id ?? `__schema${ctx.counter++}`;
    return { defId, ref: defUriPrefix + encodeJSONPointerSegment(defId) };
  }, extractToDef = (entry3) => {
    if (entry3[1].schema.$ref)
      return;
    let seen = entry3[1], { ref, defId } = makeURI(entry3);
    seen.def = { ...seen.schema }, defId && (seen.defId = defId);
    let schema2 = seen.schema;
    for (let key in schema2)
      delete schema2[key];
    schema2.$ref = ref;
  };
  if (ctx.cycles === "throw")
    for (let entry3 of ctx.seen.entries()) {
      let seen = entry3[1];
      if (seen.cycle)
        throw new Error(`Cycle detected: #/${seen.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
    }
  for (let entry3 of ctx.seen.entries()) {
    let seen = entry3[1];
    if (schema === entry3[0]) {
      extractToDef(entry3);
      continue;
    }
    if (ctx.external) {
      let ext = ctx.external.registry.get(entry3[0])?.id;
      if (schema !== entry3[0] && ext) {
        extractToDef(entry3);
        continue;
      }
    }
    if (ctx.metadataRegistry.get(entry3[0])?.id) {
      extractToDef(entry3);
      continue;
    }
    if (seen.cycle) {
      extractToDef(entry3);
      continue;
    }
    seen.count > 1 && ctx.reused === "ref" && extractToDef(entry3);
  }
  ctx.external && (ctx.sharedDefsExtractedFor = ctx.external);
}
function compactTypeUnion(schema) {
  let options = schema.anyOf;
  if (!Array.isArray(options) || options.length === 0 || schema.type !== void 0)
    return;
  let types = [];
  for (let option of options) {
    if (!option || typeof option != "object")
      return;
    compactTypeUnion(option);
    let keys = Object.keys(option);
    if (keys.length !== 1 || keys[0] !== "type")
      return;
    let type = option.type;
    for (let member of Array.isArray(type) ? type : [type]) {
      if (typeof member != "string")
        return;
      types.includes(member) || types.push(member);
    }
  }
  delete schema.anyOf, schema.type = types.length === 1 ? types[0] : types;
}
var FOLDABLE_KEYS = /* @__PURE__ */ new Set(["type", "properties", "required", "additionalProperties"]), UNION_KEYS = ["oneOf", "anyOf"];
function undeclaredConstraint(member) {
  let extra = member.additionalProperties;
  return extra === void 0 || extra === !1 || typeof extra != "object" || extra === null ? null : Object.keys(extra).length ? extra : null;
}
function foldObjects(members2) {
  let objects = [];
  for (let member of members2) {
    if (typeof member != "object" || member.type !== "object")
      return null;
    for (let key in member)
      if (!FOLDABLE_KEYS.has(key))
        return null;
    objects.push(member);
  }
  let properties = {}, required2 = /* @__PURE__ */ new Set();
  for (let object2 of objects) {
    for (let key in object2.properties) {
      if (Object.prototype.hasOwnProperty.call(properties, key))
        continue;
      let parts = [];
      for (let other of objects) {
        let part2 = other.properties?.[key] ?? undeclaredConstraint(other);
        part2 != null && (parts.some((seen) => JSON.stringify(seen) === JSON.stringify(part2)) || parts.push(part2));
      }
      let merged = parts.length === 1 ? parts[0] : foldObjects(parts) ?? { allOf: parts };
      assignProp(properties, key, merged);
    }
    for (let key of object2.required ?? [])
      required2.add(key);
  }
  let folded = { type: "object", properties };
  if (required2.size && (folded.required = [...required2]), objects.every((object2) => object2.additionalProperties === !1))
    folded.additionalProperties = !1;
  else {
    let constraints = [];
    for (let object2 of objects) {
      let constraint = undeclaredConstraint(object2);
      constraint && !constraints.some((seen) => JSON.stringify(seen) === JSON.stringify(constraint)) && constraints.push(constraint);
    }
    constraints.length === 1 ? folded.additionalProperties = constraints[0] : constraints.length > 1 && (folded.additionalProperties = { allOf: constraints });
  }
  return folded;
}
function foldIntersection(json5) {
  let allOf = json5.allOf;
  if (!Array.isArray(allOf) || allOf.length < 2)
    return;
  for (let key of FOLDABLE_KEYS)
    if (key in json5)
      return;
  let unions = allOf.filter((m) => UNION_KEYS.some((k) => Array.isArray(m[k]))), folded = null;
  if (!unions.length)
    folded = foldObjects(allOf);
  else {
    let union2 = unions[0], keyword = UNION_KEYS.find((k) => Array.isArray(union2[k]));
    if (Object.keys(union2).length !== 1)
      return;
    let rest = allOf.filter((m) => m !== union2), branches = union2[keyword].map((branch) => foldObjects([...rest, branch]));
    if (branches.some((b) => !b))
      return;
    folded = { [keyword]: branches };
  }
  folded && (delete json5.allOf, assignProps(json5, folded));
}
function finalize(ctx, schema) {
  let root = ctx.seen.get(schema);
  if (!root)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  let flattenRef = (zodSchema) => {
    let seen = ctx.seen.get(zodSchema);
    if (seen.ref === null)
      return;
    let schema2 = seen.def ?? seen.schema, _cached = { ...schema2 }, ref = seen.ref;
    if (seen.ref = null, ref) {
      flattenRef(ref);
      let refSeen = ctx.seen.get(ref), refSchema = refSeen.schema;
      if (refSchema.$ref && (ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0") ? (schema2.allOf = schema2.allOf ?? [], schema2.allOf.push(refSchema)) : assignProps(schema2, refSchema), assignProps(schema2, _cached), zodSchema._zod.parent === ref)
        for (let key in schema2)
          key === "$ref" || key === "allOf" || key in _cached || delete schema2[key];
      if (refSchema.$ref && refSeen.def)
        for (let key in schema2)
          key === "$ref" || key === "allOf" || key in refSeen.def && JSON.stringify(schema2[key]) === JSON.stringify(refSeen.def[key]) && delete schema2[key];
    }
    let parent = zodSchema._zod.parent;
    if (parent && parent !== ref) {
      flattenRef(parent);
      let parentSeen = ctx.seen.get(parent);
      if (parentSeen?.schema.$ref && (schema2.$ref = parentSeen.schema.$ref, parentSeen.def))
        for (let key in schema2)
          key === "$ref" || key === "allOf" || key in parentSeen.def && JSON.stringify(schema2[key]) === JSON.stringify(parentSeen.def[key]) && delete schema2[key];
    }
    ctx.override({
      zodSchema,
      jsonSchema: schema2,
      path: seen.path ?? []
    });
  };
  if (!ctx.external || ctx.sharedEmitDoneFor !== ctx.external) {
    for (let entry3 of [...ctx.seen.entries()].reverse())
      flattenRef(entry3[0]);
    if (ctx.target !== "openapi-3.0")
      for (let entry3 of ctx.seen.entries())
        compactTypeUnion(entry3[1].def ?? entry3[1].schema);
    for (let rewrite of ctx.deferred)
      rewrite();
    if (ctx.intersections.length) {
      let carriers = /* @__PURE__ */ new Map();
      for (let seen of ctx.seen.values())
        for (let json5 of [seen.schema, seen.def]) {
          let allOf = json5?.allOf;
          if (!Array.isArray(allOf))
            continue;
          let existing = carriers.get(allOf);
          existing ? existing.push(json5) : carriers.set(allOf, [json5]);
        }
      for (let allOf of ctx.intersections)
        for (let json5 of carriers.get(allOf) ?? [])
          foldIntersection(json5);
    }
  }
  let result = {};
  if (ctx.target === "draft-2020-12" ? result.$schema = "https://json-schema.org/draft/2020-12/schema" : ctx.target === "draft-07" ? result.$schema = "http://json-schema.org/draft-07/schema#" : ctx.target === "draft-04" ? result.$schema = "http://json-schema.org/draft-04/schema#" : ctx.target, ctx.external?.uri) {
    let id3 = ctx.external.registry.get(schema)?.id;
    if (!id3)
      throw new Error("Schema is missing an `id` property");
    result.$id = ctx.external.uri(id3);
  }
  assignProps(result, root.defId ? root.schema : root.def ?? root.schema);
  let rootMetaId = ctx.metadataRegistry.get(schema)?.id;
  rootMetaId !== void 0 && result.id === rootMetaId && delete result.id;
  let defs = ctx.external?.defs ?? {};
  if (!ctx.external || ctx.sharedEmitDoneFor !== ctx.external)
    for (let entry3 of ctx.seen.entries()) {
      let seen = entry3[1];
      seen.def && seen.defId && (seen.def.id === seen.defId && delete seen.def.id, assignProp(defs, seen.defId, seen.def));
    }
  ctx.external && (ctx.sharedEmitDoneFor = ctx.external), ctx.external || Object.keys(defs).length > 0 && (ctx.target === "draft-2020-12" ? result.$defs = defs : result.definitions = defs);
  try {
    let finalized = JSON.parse(JSON.stringify(result));
    return Object.defineProperty(finalized, "~standard", {
      value: {
        ...schema["~standard"],
        jsonSchema: {
          input: createStandardJSONSchemaMethod(schema, "input", ctx.processors),
          output: createStandardJSONSchemaMethod(schema, "output", ctx.processors)
        }
      },
      enumerable: !1,
      writable: !1
    }), finalized;
  } catch {
    throw new Error("Error converting schema to JSON.");
  }
}
function isTransforming(_schema, _ctx) {
  let ctx = _ctx ?? { seen: /* @__PURE__ */ new Set() };
  if (ctx.seen.has(_schema))
    return !1;
  ctx.seen.add(_schema);
  let def = _schema._zod.def;
  if (def.type === "transform")
    return !0;
  if (def.type === "array")
    return isTransforming(def.element, ctx);
  if (def.type === "set")
    return isTransforming(def.valueType, ctx);
  if (def.type === "lazy")
    return isTransforming(def.getter(), ctx);
  if (def.type === "promise" || def.type === "optional" || def.type === "nonoptional" || def.type === "nullable" || def.type === "readonly" || def.type === "default" || def.type === "prefault" || def.type === "catch")
    return isTransforming(def.innerType, ctx);
  if (def.type === "intersection")
    return isTransforming(def.left, ctx) || isTransforming(def.right, ctx);
  if (def.type === "record" || def.type === "map")
    return isTransforming(def.keyType, ctx) || isTransforming(def.valueType, ctx);
  if (def.type === "pipe")
    return _schema._zod.traits.has("$ZodCodec") ? !0 : isTransforming(def.in, ctx) || isTransforming(def.out, ctx);
  if (def.type === "object") {
    for (let key in def.shape)
      if (isTransforming(def.shape[key], ctx))
        return !0;
    return !1;
  }
  if (def.type === "union") {
    for (let option of def.options)
      if (isTransforming(option, ctx))
        return !0;
    return !1;
  }
  if (def.type === "tuple") {
    for (let item3 of def.items)
      if (isTransforming(item3, ctx))
        return !0;
    return !!(def.rest && isTransforming(def.rest, ctx));
  }
  return !1;
}
var createToJSONSchemaMethod = (schema, processors = {}) => (params) => {
  let ctx = initializeContext({ ...params, processors });
  return processSchema(schema, ctx), extractDefs(ctx, schema), finalize(ctx, schema);
}, createStandardJSONSchemaMethod = (schema, io, processors = {}) => (params) => {
  let { libraryOptions, target } = params ?? {}, ctx = initializeContext({ ...libraryOptions ?? {}, target, io, processors });
  return processSchema(schema, ctx), extractDefs(ctx, schema), finalize(ctx, schema);
};

// node_modules/zod/v4/core/json-schema-processors.js
var narrowMin = (agg, key, value) => {
  (agg[key] === void 0 || value > agg[key]) && (agg[key] = value);
}, narrowMax = (agg, key, value) => {
  (agg[key] === void 0 || value < agg[key]) && (agg[key] = value);
}, narrowBoth = (agg, value) => {
  narrowMin(agg, "minimum", value), narrowMax(agg, "maximum", value);
}, addDivisor = (agg, value) => {
  agg.multipleOf ?? (agg.multipleOf = []), agg.multipleOf.includes(value) || agg.multipleOf.push(value);
}, addPattern = (agg, pattern) => {
  agg.patterns ?? (agg.patterns = /* @__PURE__ */ new Set()), agg.patterns.add(pattern);
}, intersectMime = (agg, mime) => {
  agg.mime = agg.mime ? agg.mime.filter((m) => mime.includes(m)) : [...mime];
}, setFormat = (agg, format) => {
  agg.format = format, format.includes("int") && (agg.isInt = !0);
}, minContributor = (agg, def) => narrowMin(agg, "minimum", def.minimum), maxContributor = (agg, def) => narrowMax(agg, "maximum", def.maximum), formatContributor = (ranges) => (agg, def) => {
  setFormat(agg, def.format);
  let [minimum, maximum] = ranges[def.format];
  narrowMin(agg, "minimum", minimum), narrowMax(agg, "maximum", maximum);
}, contributors = {
  greater_than: (agg, def) => narrowMin(agg, def.inclusive ? "minimum" : "exclusiveMinimum", def.value),
  less_than: (agg, def) => narrowMax(agg, def.inclusive ? "maximum" : "exclusiveMaximum", def.value),
  multiple_of: (agg, def) => addDivisor(agg, def.value),
  number_format: formatContributor(NUMBER_FORMAT_RANGES),
  bigint_format: formatContributor(BIGINT_FORMAT_RANGES),
  min_length: minContributor,
  max_length: maxContributor,
  length_equals: (agg, def) => narrowBoth(agg, def.length),
  min_size: minContributor,
  max_size: maxContributor,
  size_equals: (agg, def) => narrowBoth(agg, def.size),
  string_format: (agg, def) => {
    setFormat(agg, def.format), def.pattern && addPattern(agg, def.pattern), (def.format === "base64" || def.format === "base64url") && (agg.contentEncoding = def.format), (def.local || def.precision === -1) && (agg.laxFormat = !0);
  },
  mime_type: (agg, def) => intersectMime(agg, def.mime)
};
function aggregateChecks(schema) {
  let agg = {}, def = schema._zod.def, list = schema._zod.traits.has("$ZodCheck") ? [schema, ...def.checks ?? []] : def.checks ?? [];
  for (let ch of list)
    contributors[ch._zod.def.check]?.(agg, ch._zod.def);
  let bag = schema._zod.bag;
  bag.minimum !== void 0 && narrowMin(agg, "minimum", bag.minimum), bag.exclusiveMinimum !== void 0 && narrowMin(agg, "exclusiveMinimum", bag.exclusiveMinimum), bag.maximum !== void 0 && narrowMax(agg, "maximum", bag.maximum), bag.exclusiveMaximum !== void 0 && narrowMax(agg, "exclusiveMaximum", bag.exclusiveMaximum), bag.multipleOf !== void 0 && addDivisor(agg, bag.multipleOf), bag.format !== void 0 && (agg.format ?? (agg.format = bag.format), bag.format.includes("int") && (agg.isInt = !0)), bag.mime && intersectMime(agg, bag.mime);
  for (let pattern of bag.patterns ?? [])
    addPattern(agg, pattern);
  return agg;
}
var formatMap = {
  guid: "uuid",
  url: "uri",
  datetime: "date-time",
  json_string: "json-string",
  regex: ""
  // do not set
}, exactPatterns = /* @__PURE__ */ new Map([
  [base64Charset, base64],
  [base64urlCharset, base64url]
]), exactPattern = (p) => exactPatterns.get(p) ?? p, stringProcessor = (schema, ctx, _json, _params) => {
  let json5 = _json;
  json5.type = "string";
  let { minimum, maximum, format, patterns, contentEncoding, laxFormat } = aggregateChecks(schema);
  if (typeof minimum == "number" && (json5.minLength = minimum), typeof maximum == "number" && (json5.maxLength = maximum), format && (json5.format = formatMap[format] ?? format, json5.format === "" && delete json5.format, (format === "time" || laxFormat) && delete json5.format), contentEncoding && (json5.contentEncoding = contentEncoding), patterns && patterns.size > 0) {
    let patternList = [...patterns].map(exactPattern);
    patternList.length === 1 ? json5.pattern = patternList[0].source : patternList.length > 1 && (json5.allOf = [
      ...patternList.map((regex) => ({
        ...ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0" ? { type: "string" } : {},
        pattern: regex.source
      }))
    ]);
  }
}, numberProcessor = (schema, ctx, _json, params) => {
  let json5 = _json, { minimum, maximum, multipleOf, exclusiveMaximum, exclusiveMinimum, isInt } = aggregateChecks(schema);
  json5.type = isInt ? "integer" : "number";
  let exMin = typeof exclusiveMinimum == "number" && exclusiveMinimum >= (minimum ?? Number.NEGATIVE_INFINITY), exMax = typeof exclusiveMaximum == "number" && exclusiveMaximum <= (maximum ?? Number.POSITIVE_INFINITY), legacy = ctx.target === "draft-04" || ctx.target === "openapi-3.0";
  if (exMin ? legacy ? (json5.minimum = exclusiveMinimum, json5.exclusiveMinimum = !0) : json5.exclusiveMinimum = exclusiveMinimum : typeof minimum == "number" && (json5.minimum = minimum), exMax ? legacy ? (json5.maximum = exclusiveMaximum, json5.exclusiveMaximum = !0) : json5.exclusiveMaximum = exclusiveMaximum : typeof maximum == "number" && (json5.maximum = maximum), multipleOf) {
    let divisors = /* @__PURE__ */ new Set();
    for (let divisor of multipleOf)
      Number.isFinite(divisor) && divisor !== 0 ? divisors.add(Math.abs(divisor)) : handleUnrepresentable(schema, ctx, json5, params, `A multipleOf divisor of ${divisor} cannot be represented in JSON Schema`);
    let [first, ...rest] = divisors;
    first !== void 0 && (json5.multipleOf = first), rest.length && (json5.allOf = [...json5.allOf ?? [], ...rest.map((m) => ({ multipleOf: m }))]);
  }
}, booleanProcessor = (_schema, _ctx, json5, _params) => {
  json5.type = "boolean";
}, bigintProcessor = (schema, ctx, json5, params) => {
  handleUnrepresentable(schema, ctx, json5, params, "BigInt cannot be represented in JSON Schema");
}, symbolProcessor = (schema, ctx, json5, params) => {
  handleUnrepresentable(schema, ctx, json5, params, "Symbols cannot be represented in JSON Schema");
}, nullProcessor = (_schema, ctx, json5, _params) => {
  ctx.target === "openapi-3.0" ? (json5.type = "string", json5.nullable = !0, json5.enum = [null]) : json5.type = "null";
}, undefinedProcessor = (schema, ctx, json5, params) => {
  handleUnrepresentable(schema, ctx, json5, params, "Undefined cannot be represented in JSON Schema");
}, voidProcessor = (schema, ctx, json5, params) => {
  handleUnrepresentable(schema, ctx, json5, params, "Void cannot be represented in JSON Schema");
}, neverProcessor = (_schema, _ctx, json5, _params) => {
  json5.not = {};
}, anyProcessor = (_schema, _ctx, _json, _params) => {
}, unknownProcessor = (_schema, _ctx, _json, _params) => {
}, dateProcessor = (schema, ctx, json5, params) => {
  handleUnrepresentable(schema, ctx, json5, params, "Date cannot be represented in JSON Schema");
}, enumProcessor = (schema, _ctx, json5, _params) => {
  let def = schema._zod.def, values2 = getEnumValues(def.entries);
  if (values2.length === 0) {
    json5.not = {};
    return;
  }
  values2.every((v) => typeof v == "number") && (json5.type = "number"), values2.every((v) => typeof v == "string") && (json5.type = "string"), json5.enum = values2;
}, literalProcessor = (schema, ctx, json5, params) => {
  let def = schema._zod.def;
  if (def.values.length === 0) {
    json5.not = {};
    return;
  }
  let vals = [];
  for (let val of def.values)
    if (val === void 0) {
      if (handleUnrepresentable(schema, ctx, json5, params, "Literal `undefined` cannot be represented in JSON Schema"))
        return;
    } else if (typeof val == "bigint") {
      if (handleUnrepresentable(schema, ctx, json5, params, "BigInt literals cannot be represented in JSON Schema"))
        return;
      vals.push(Number(val));
    } else
      vals.push(val);
  if (vals.length !== 0)
    if (vals.length === 1) {
      let val = vals[0];
      json5.type = val === null ? "null" : typeof val, ctx.target === "draft-04" || ctx.target === "openapi-3.0" ? json5.enum = [val] : json5.const = val;
    } else
      vals.every((v) => typeof v == "number") && (json5.type = "number"), vals.every((v) => typeof v == "string") && (json5.type = "string"), vals.every((v) => typeof v == "boolean") && (json5.type = "boolean"), vals.every((v) => v === null) && (json5.type = "null"), json5.enum = vals;
}, nanProcessor = (schema, ctx, json5, params) => {
  handleUnrepresentable(schema, ctx, json5, params, "NaN cannot be represented in JSON Schema");
}, templateLiteralProcessor = (schema, _ctx, json5, _params) => {
  let _json = json5, pattern = schema._zod.pattern;
  if (!pattern)
    throw new Error("Pattern not found in template literal");
  _json.type = "string", _json.pattern = pattern.source;
}, fileProcessor = (schema, _ctx, json5, _params) => {
  let _json = json5;
  _json.type = "string", _json.format = "binary", _json.contentEncoding = "binary";
  let { minimum, maximum, mime } = aggregateChecks(schema);
  minimum !== void 0 && (_json.minLength = minimum), maximum !== void 0 && (_json.maxLength = maximum), mime && (mime.length === 0 ? _json.not = {} : mime.length === 1 ? _json.contentMediaType = mime[0] : _json.anyOf = mime.map((m) => ({ contentMediaType: m })));
}, successProcessor = (_schema, _ctx, json5, _params) => {
  json5.type = "boolean";
}, customProcessor = (schema, ctx, json5, params) => {
  handleUnrepresentable(schema, ctx, json5, params, "Custom types cannot be represented in JSON Schema");
}, functionProcessor = (schema, ctx, json5, params) => {
  handleUnrepresentable(schema, ctx, json5, params, "Function types cannot be represented in JSON Schema");
}, transformProcessor = (schema, ctx, json5, params) => {
  handleUnrepresentable(schema, ctx, json5, params, "Transforms cannot be represented in JSON Schema");
}, mapProcessor = (schema, ctx, json5, params) => {
  handleUnrepresentable(schema, ctx, json5, params, "Map cannot be represented in JSON Schema");
}, setProcessor = (schema, ctx, json5, params) => {
  handleUnrepresentable(schema, ctx, json5, params, "Set cannot be represented in JSON Schema");
}, arrayProcessor = (schema, ctx, _json, params) => {
  let json5 = _json, def = schema._zod.def, { minimum, maximum } = aggregateChecks(schema);
  typeof minimum == "number" && (json5.minItems = minimum), typeof maximum == "number" && (json5.maxItems = maximum), json5.type = "array", json5.items = processSchema(def.element, ctx, {
    ...params,
    path: [...params.path, "items"]
  });
};
function inputOptin(schema) {
  let def = schema._zod.def;
  return def.type === "pipe" && def.in._zod.traits.has("$ZodTransform") ? inputOptin(def.out) : def.type === "catch" ? inputOptin(def.innerType) : schema._zod.optin;
}
var objectProcessor = (schema, ctx, _json, params) => {
  let json5 = _json, def = schema._zod.def, shape = def.shape;
  if (Object.getOwnPropertySymbols(shape).length && handleUnrepresentable(schema, ctx, json5, params, "Symbol keys cannot be represented in JSON Schema"))
    return;
  json5.type = "object", json5.properties = {};
  for (let key in shape)
    assignProp(json5.properties, key, processSchema(shape[key], ctx, {
      ...params,
      path: [...params.path, "properties", key]
    }));
  let requiredKeys = [];
  for (let key of Object.keys(shape)) {
    let field = def.shape[key];
    (ctx.io === "input" ? inputOptin(field) === void 0 : field._zod.optout === void 0) && requiredKeys.push(key);
  }
  requiredKeys.length > 0 && (json5.required = requiredKeys), def.catchall?._zod.def.type === "never" ? json5.additionalProperties = !1 : def.catchall ? def.catchall && (json5.additionalProperties = processSchema(def.catchall, ctx, {
    ...params,
    path: [...params.path, "additionalProperties"]
  })) : ctx.io === "output" && (json5.additionalProperties = !1);
}, unionProcessor = (schema, ctx, json5, params) => {
  let def = schema._zod.def, isExclusive = def.inclusive === !1, options = def.options.map((x, i) => processSchema(x, ctx, {
    ...params,
    path: [...params.path, isExclusive ? "oneOf" : "anyOf", i]
  }));
  isExclusive ? json5.oneOf = options : json5.anyOf = options;
}, intersectionProcessor = (schema, ctx, json5, params) => {
  let def = schema._zod.def, a = processSchema(def.left, ctx, {
    ...params,
    path: [...params.path, "allOf", 0]
  }), b = processSchema(def.right, ctx, {
    ...params,
    path: [...params.path, "allOf", 1]
  }), isSimpleIntersection = (val) => "allOf" in val && Object.keys(val).length === 1, allOf = [
    ...isSimpleIntersection(a) ? a.allOf : [a],
    ...isSimpleIntersection(b) ? b.allOf : [b]
  ];
  json5.allOf = allOf, ctx.intersections.push(allOf);
}, tupleProcessor = (schema, ctx, _json, params) => {
  let json5 = _json, def = schema._zod.def;
  json5.type = "array";
  let prefixPath = ctx.target === "draft-2020-12" ? "prefixItems" : "items", restPath = ctx.target === "draft-2020-12" || ctx.target === "openapi-3.0" ? "items" : "additionalItems", prefixItems = def.items.map((x, i) => processSchema(x, ctx, {
    ...params,
    path: [...params.path, prefixPath, i]
  })), rest = def.rest ? processSchema(def.rest, ctx, {
    ...params,
    path: [...params.path, restPath, ...ctx.target === "openapi-3.0" ? [def.items.length] : []]
  }) : null, minItems = def.items.length;
  for (; minItems > 0; ) {
    let item3 = def.items[minItems - 1];
    if (!(ctx.io === "input" ? inputOptin(item3) !== void 0 : item3._zod.optout === "optional"))
      break;
    minItems--;
  }
  let maxItems = def.items.length, isClosed = !def.rest;
  ctx.target === "draft-2020-12" ? (json5.prefixItems = prefixItems, isClosed ? json5.items = !1 : rest && (json5.items = rest), minItems > 0 && (json5.minItems = minItems), isClosed && (json5.maxItems = maxItems)) : ctx.target === "openapi-3.0" ? (json5.items = {
    anyOf: prefixItems
  }, rest && json5.items.anyOf.push(rest), minItems > 0 && (json5.minItems = minItems), isClosed && (json5.maxItems = maxItems)) : (json5.items = prefixItems, isClosed ? json5.additionalItems = !1 : rest && (json5.additionalItems = rest), minItems > 0 && (json5.minItems = minItems), isClosed && (json5.maxItems = maxItems));
  let { minimum, maximum } = aggregateChecks(schema);
  typeof minimum == "number" && (json5.minItems = minimum), typeof maximum == "number" && (json5.maxItems = maximum);
};
function stringifyKeyNames(bySchema, json5, visited) {
  if (json5.$ref) {
    if (visited.has(json5))
      return json5;
    visited.add(json5);
    let def = bySchema.get(json5)?.def;
    if (!def)
      return json5;
    let inlined = stringifyKeyNames(bySchema, def, visited);
    return inlined === def ? json5 : inlined;
  }
  for (let keyword of ["anyOf", "oneOf"]) {
    let branches = json5[keyword];
    if (!Array.isArray(branches))
      continue;
    let mapped = branches.map((branch) => stringifyKeyNames(bySchema, branch, visited));
    mapped.some((branch, i) => branch !== branches[i]) && (json5 = { ...json5, [keyword]: mapped });
  }
  let types = Array.isArray(json5.type) ? json5.type : [json5.type], numericType = !types.includes("string") && types.some((t) => t === "number" || t === "integer"), values2 = json5.enum ?? (json5.const !== void 0 ? [json5.const] : void 0);
  if (!numericType && !values2?.some((v) => typeof v == "number"))
    return json5;
  let { minimum, maximum, exclusiveMinimum, exclusiveMaximum, multipleOf, format, id: id3, ...rest } = json5;
  return rest.enum ? rest.enum = rest.enum.map((v) => typeof v == "number" ? String(v) : v) : typeof rest.const == "number" && (rest.const = String(rest.const)), numericType && (rest.type = "string", values2 || (rest.pattern = (types.includes("number") ? number : integer).source)), rest;
}
var pendingRecords = /* @__PURE__ */ new WeakMap();
function rewriteKeyNames(ctx) {
  let bySchema = /* @__PURE__ */ new Map();
  for (let entry3 of ctx.seen.values())
    entry3.def && !bySchema.has(entry3.schema) && bySchema.set(entry3.schema, entry3);
  let rewrites = /* @__PURE__ */ new Map();
  for (let record3 of pendingRecords.get(ctx) ?? []) {
    let seen = ctx.seen.get(record3), names = (seen?.def ?? seen?.schema)?.propertyNames;
    if (!names || names === !0 || rewrites.has(names))
      continue;
    let rewritten = stringifyKeyNames(bySchema, names, /* @__PURE__ */ new Set());
    rewritten !== names && rewrites.set(names, rewritten);
  }
  if (rewrites.size)
    for (let entry3 of ctx.seen.values())
      for (let carrier of [entry3.schema, entry3.def]) {
        let rewritten = carrier && rewrites.get(carrier.propertyNames);
        rewritten && (carrier.propertyNames = rewritten);
      }
}
var recordProcessor = (schema, ctx, _json, params) => {
  let json5 = _json, def = schema._zod.def;
  json5.type = "object";
  let keyType = def.keyType, patterns = aggregateChecks(keyType).patterns;
  if (def.mode === "loose" && patterns && patterns.size > 0) {
    let valueSchema = processSchema(def.valueType, ctx, {
      ...params,
      path: [...params.path, "patternProperties", "*"]
    });
    json5.patternProperties = {};
    for (let pattern of patterns)
      assignProp(json5.patternProperties, exactPattern(pattern).source, valueSchema);
  } else {
    if (ctx.target === "draft-07" || ctx.target === "draft-2020-12") {
      json5.propertyNames = processSchema(def.keyType, ctx, {
        ...params,
        path: [...params.path, "propertyNames"]
      });
      let pending = pendingRecords.get(ctx);
      pending || (pending = [], pendingRecords.set(ctx, pending), ctx.deferred.push(() => rewriteKeyNames(ctx))), pending.push(schema);
    }
    json5.additionalProperties = processSchema(def.valueType, ctx, {
      ...params,
      path: [...params.path, "additionalProperties"]
    });
  }
  let keyValues = keyType._zod.values, omittableOnInput = ctx.io === "input" && inputOptin(def.valueType) !== void 0;
  if (keyValues && !def.partial && !omittableOnInput) {
    let validKeyValues = [...keyValues].filter((v) => typeof v == "string" || typeof v == "number");
    validKeyValues.length > 0 && (json5.required = validKeyValues.map(String));
  }
}, nullableProcessor = (schema, ctx, json5, params) => {
  let def = schema._zod.def, inner = processSchema(def.innerType, ctx, params), seen = ctx.seen.get(schema);
  ctx.target === "openapi-3.0" ? (seen.ref = def.innerType, json5.nullable = !0) : json5.anyOf = [inner, { type: "null" }];
}, nonoptionalProcessor = (schema, ctx, _json, params) => {
  let def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  let seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
}, UNREPRESENTABLE_DEFAULT = Symbol();
function serializeDefaultValue(value, schema, ctx, json5, params) {
  let unrepresentable = !1, serialized = JSON.stringify(value, (_, val) => typeof val != "bigint" ? val : (unrepresentable = !0, null));
  return unrepresentable ? (handleUnrepresentable(schema, ctx, json5, params, "BigInt defaults cannot be represented in JSON Schema"), UNREPRESENTABLE_DEFAULT) : JSON.parse(serialized);
}
var defaultProcessor = (schema, ctx, json5, params) => {
  let def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  let seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  let value = serializeDefaultValue(def.defaultValue, schema, ctx, json5, params);
  value !== UNREPRESENTABLE_DEFAULT && (json5.default = value);
}, prefaultProcessor = (schema, ctx, json5, params) => {
  let def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  let seen = ctx.seen.get(schema);
  if (seen.ref = def.innerType, ctx.io !== "input")
    return;
  let value = serializeDefaultValue(def.defaultValue, schema, ctx, json5, params);
  value !== UNREPRESENTABLE_DEFAULT && (json5._prefault = value);
}, catchProcessor = (schema, ctx, json5, params) => {
  let def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  let seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  let catchValue;
  try {
    catchValue = def.catchValue(void 0);
  } catch {
    handleUnrepresentable(schema, ctx, json5, params, "Dynamic catch values are not supported in JSON Schema");
    return;
  }
  json5.default = catchValue;
}, pipeProcessor = (schema, ctx, _json, params) => {
  let def = schema._zod.def, inIsTransform = def.in._zod.traits.has("$ZodTransform"), innerType = ctx.io === "input" ? inIsTransform ? def.out : def.in : def.out;
  processSchema(innerType, ctx, params);
  let seen = ctx.seen.get(schema);
  seen.ref = innerType;
}, readonlyProcessor = (schema, ctx, json5, params) => {
  let def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  let seen = ctx.seen.get(schema);
  seen.ref = def.innerType, json5.readOnly = !0;
}, promiseProcessor = (schema, ctx, _json, params) => {
  let def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  let seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
}, optionalProcessor = (schema, ctx, _json, params) => {
  let def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  let seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
}, lazyProcessor = (schema, ctx, _json, params) => {
  let innerType = schema._zod.innerType;
  processSchema(innerType, ctx, params);
  let seen = ctx.seen.get(schema);
  seen.ref = innerType;
}, allProcessors = {
  string: stringProcessor,
  number: numberProcessor,
  boolean: booleanProcessor,
  bigint: bigintProcessor,
  symbol: symbolProcessor,
  null: nullProcessor,
  undefined: undefinedProcessor,
  void: voidProcessor,
  never: neverProcessor,
  any: anyProcessor,
  unknown: unknownProcessor,
  date: dateProcessor,
  enum: enumProcessor,
  literal: literalProcessor,
  nan: nanProcessor,
  template_literal: templateLiteralProcessor,
  file: fileProcessor,
  success: successProcessor,
  custom: customProcessor,
  function: functionProcessor,
  transform: transformProcessor,
  map: mapProcessor,
  set: setProcessor,
  array: arrayProcessor,
  object: objectProcessor,
  union: unionProcessor,
  intersection: intersectionProcessor,
  tuple: tupleProcessor,
  record: recordProcessor,
  nullable: nullableProcessor,
  nonoptional: nonoptionalProcessor,
  default: defaultProcessor,
  prefault: prefaultProcessor,
  catch: catchProcessor,
  pipe: pipeProcessor,
  readonly: readonlyProcessor,
  promise: promiseProcessor,
  optional: optionalProcessor,
  lazy: lazyProcessor
};
function toJSONSchema(input3, params) {
  if ("_idmap" in input3) {
    let registry3 = input3, ctx2 = initializeContext({ ...params, processors: allProcessors }), defs = {};
    for (let entry3 of registry3._idmap.entries()) {
      let [_, schema] = entry3;
      processSchema(schema, ctx2);
    }
    let schemas = {}, external = {
      registry: registry3,
      uri: params?.uri,
      defs
    };
    ctx2.external = external;
    for (let entry3 of registry3._idmap.entries()) {
      let [key, schema] = entry3;
      extractDefs(ctx2, schema), assignProp(schemas, key, finalize(ctx2, schema));
    }
    if (Object.keys(defs).length > 0) {
      let defsSegment = ctx2.target === "draft-2020-12" ? "$defs" : "definitions";
      schemas.__shared = {
        [defsSegment]: defs
      };
    }
    return { schemas };
  }
  let ctx = initializeContext({ ...params, processors: allProcessors });
  return processSchema(input3, ctx), extractDefs(ctx, input3), finalize(ctx, input3);
}

// node_modules/zod/v4/core/json-schema-generator.js
var JSONSchemaGenerator = class {
  /** @deprecated Access via ctx instead */
  get metadataRegistry() {
    return this.ctx.metadataRegistry;
  }
  /** @deprecated Access via ctx instead */
  get target() {
    return this.ctx.target;
  }
  // annotated so the .d.cts emits an indexed access rather than an inline `import()` of an ESM path
  /** @deprecated Access via ctx instead */
  get unrepresentable() {
    return this.ctx.unrepresentable;
  }
  /** @deprecated Access via ctx instead */
  get override() {
    return this.ctx.override;
  }
  /** @deprecated Access via ctx instead */
  get io() {
    return this.ctx.io;
  }
  /** @deprecated Access via ctx instead */
  get counter() {
    return this.ctx.counter;
  }
  set counter(value) {
    this.ctx.counter = value;
  }
  /** @deprecated Access via ctx instead */
  get seen() {
    return this.ctx.seen;
  }
  constructor(params) {
    let normalizedTarget = params?.target ?? "draft-2020-12";
    normalizedTarget === "draft-4" && (normalizedTarget = "draft-04"), normalizedTarget === "draft-7" && (normalizedTarget = "draft-07"), this.ctx = initializeContext({
      processors: allProcessors,
      target: normalizedTarget,
      ...params?.metadata && { metadata: params.metadata },
      ...params?.unrepresentable && { unrepresentable: params.unrepresentable },
      ...params?.override && { override: params.override },
      ...params?.io && { io: params.io }
    });
  }
  /**
   * Process a schema to prepare it for JSON Schema generation.
   * This must be called before emit().
   */
  process(schema, _params = { path: [], schemaPath: [] }) {
    return processSchema(schema, this.ctx, _params);
  }
  /**
   * Emit the final JSON Schema after processing.
   * Must call process() first.
   */
  emit(schema, _params) {
    _params && (_params.cycles && (this.ctx.cycles = _params.cycles), _params.reused && (this.ctx.reused = _params.reused), _params.external && (this.ctx.external = _params.external)), this.ctx.sharedDefsExtractedFor = void 0, this.ctx.sharedEmitDoneFor = void 0, extractDefs(this.ctx, schema);
    let result = finalize(this.ctx, schema), { "~standard": _, ...plainResult } = result;
    return plainResult;
  }
};

// node_modules/zod/v4/core/json-schema.js
var json_schema_exports = {};

// node_modules/zod/v4/classic/schemas.js
var schemas_exports2 = {};
__export(schemas_exports2, {
  ZodAny: () => ZodAny,
  ZodArray: () => ZodArray,
  ZodBase64: () => ZodBase64,
  ZodBase64URL: () => ZodBase64URL,
  ZodBigInt: () => ZodBigInt,
  ZodBigIntFormat: () => ZodBigIntFormat,
  ZodBoolean: () => ZodBoolean,
  ZodCIDRv4: () => ZodCIDRv4,
  ZodCIDRv6: () => ZodCIDRv6,
  ZodCUID: () => ZodCUID,
  ZodCUID2: () => ZodCUID2,
  ZodCatch: () => ZodCatch,
  ZodCodec: () => ZodCodec,
  ZodCreditCard: () => ZodCreditCard,
  ZodCustom: () => ZodCustom,
  ZodCustomStringFormat: () => ZodCustomStringFormat,
  ZodDate: () => ZodDate,
  ZodDefault: () => ZodDefault,
  ZodDiscriminatedUnion: () => ZodDiscriminatedUnion,
  ZodE164: () => ZodE164,
  ZodEmail: () => ZodEmail,
  ZodEmoji: () => ZodEmoji,
  ZodEnum: () => ZodEnum,
  ZodExactOptional: () => ZodExactOptional,
  ZodFile: () => ZodFile,
  ZodFunction: () => ZodFunction,
  ZodGUID: () => ZodGUID,
  ZodIBAN: () => ZodIBAN,
  ZodIPv4: () => ZodIPv4,
  ZodIPv6: () => ZodIPv6,
  ZodISODate: () => ZodISODate,
  ZodISODateTime: () => ZodISODateTime,
  ZodISODuration: () => ZodISODuration,
  ZodISOTime: () => ZodISOTime,
  ZodInstanceOf: () => ZodInstanceOf,
  ZodIntersection: () => ZodIntersection,
  ZodJWT: () => ZodJWT,
  ZodKSUID: () => ZodKSUID,
  ZodLazy: () => ZodLazy,
  ZodLiteral: () => ZodLiteral,
  ZodMAC: () => ZodMAC,
  ZodMap: () => ZodMap,
  ZodNaN: () => ZodNaN,
  ZodNanoID: () => ZodNanoID,
  ZodNever: () => ZodNever,
  ZodNonOptional: () => ZodNonOptional,
  ZodNull: () => ZodNull,
  ZodNullable: () => ZodNullable,
  ZodNumber: () => ZodNumber,
  ZodNumberFormat: () => ZodNumberFormat,
  ZodObject: () => ZodObject,
  ZodOptional: () => ZodOptional,
  ZodPipe: () => ZodPipe,
  ZodPrefault: () => ZodPrefault,
  ZodPreprocess: () => ZodPreprocess,
  ZodPromise: () => ZodPromise,
  ZodReadonly: () => ZodReadonly,
  ZodRecord: () => ZodRecord,
  ZodSet: () => ZodSet,
  ZodString: () => ZodString,
  ZodStringFormat: () => ZodStringFormat,
  ZodSuccess: () => ZodSuccess,
  ZodSymbol: () => ZodSymbol,
  ZodTemplateLiteral: () => ZodTemplateLiteral,
  ZodTransform: () => ZodTransform,
  ZodTuple: () => ZodTuple,
  ZodType: () => ZodType,
  ZodULID: () => ZodULID,
  ZodURL: () => ZodURL,
  ZodUUID: () => ZodUUID,
  ZodUndefined: () => ZodUndefined,
  ZodUnion: () => ZodUnion,
  ZodUnknown: () => ZodUnknown,
  ZodVoid: () => ZodVoid,
  ZodXID: () => ZodXID,
  ZodXor: () => ZodXor,
  _ZodString: () => _ZodString,
  _default: () => _default2,
  _function: () => _function,
  any: () => any,
  array: () => array,
  base64: () => base642,
  base64url: () => base64url2,
  bigint: () => bigint2,
  boolean: () => boolean2,
  catch: () => _catch2,
  check: () => check,
  cidrv4: () => cidrv42,
  cidrv6: () => cidrv62,
  codec: () => codec,
  creditCard: () => creditCard2,
  cuid: () => cuid3,
  cuid2: () => cuid22,
  currencyCode: () => currencyCode2,
  custom: () => custom,
  date: () => date2,
  describe: () => describe2,
  discriminatedUnion: () => discriminatedUnion,
  e164: () => e1642,
  email: () => email2,
  emoji: () => emoji2,
  enum: () => _enum2,
  exactOptional: () => exactOptional,
  file: () => file,
  float32: () => float32,
  float64: () => float64,
  function: () => _function,
  guid: () => guid2,
  hash: () => hash,
  hex: () => hex2,
  hostname: () => hostname2,
  httpUrl: () => httpUrl,
  iban: () => iban2,
  instanceof: () => _instanceof,
  int: () => int,
  int32: () => int32,
  int64: () => int64,
  intersection: () => intersection,
  invertCodec: () => invertCodec,
  ipv4: () => ipv42,
  ipv6: () => ipv62,
  json: () => json,
  jwt: () => jwt,
  keyof: () => keyof,
  ksuid: () => ksuid2,
  lazy: () => lazy,
  literal: () => literal,
  looseObject: () => looseObject,
  looseRecord: () => looseRecord,
  mac: () => mac2,
  map: () => map,
  meta: () => meta2,
  nan: () => nan,
  nanoid: () => nanoid2,
  nativeEnum: () => nativeEnum,
  never: () => never,
  nonoptional: () => nonoptional,
  null: () => _null3,
  nullable: () => nullable,
  nullish: () => nullish2,
  number: () => number2,
  object: () => object,
  optional: () => optional,
  partialRecord: () => partialRecord,
  pipe: () => pipe,
  prefault: () => prefault,
  preprocess: () => preprocess,
  promise: () => promise,
  readonly: () => readonly,
  record: () => record2,
  refine: () => refine,
  set: () => set,
  strictObject: () => strictObject,
  string: () => string2,
  stringFormat: () => stringFormat,
  stringbool: () => stringbool,
  success: () => success,
  superRefine: () => superRefine,
  symbol: () => symbol,
  templateLiteral: () => templateLiteral,
  transform: () => transform,
  tuple: () => tuple,
  uint32: () => uint32,
  uint64: () => uint64,
  ulid: () => ulid2,
  undefined: () => _undefined3,
  union: () => union,
  unknown: () => unknown,
  url: () => url,
  uuid: () => uuid2,
  uuidv4: () => uuidv4,
  uuidv6: () => uuidv6,
  uuidv7: () => uuidv7,
  void: () => _void2,
  xid: () => xid2,
  xor: () => xor
});

// node_modules/zod/v4/classic/checks.js
var checks_exports2 = {};
__export(checks_exports2, {
  endsWith: () => _endsWith,
  gt: () => _gt,
  gte: () => _gte,
  includes: () => _includes,
  length: () => _length,
  lowercase: () => _lowercase,
  lt: () => _lt,
  lte: () => _lte,
  maxLength: () => _maxLength,
  maxSize: () => _maxSize,
  mime: () => _mime,
  minLength: () => _minLength,
  minSize: () => _minSize,
  multipleOf: () => _multipleOf,
  negative: () => _negative,
  nonnegative: () => _nonnegative,
  nonpositive: () => _nonpositive,
  normalize: () => _normalize,
  overwrite: () => _overwrite,
  positive: () => _positive,
  properties: () => _properties,
  property: () => _property,
  regex: () => _regex,
  size: () => _size,
  slugify: () => _slugify,
  startsWith: () => _startsWith,
  toLowerCase: () => _toLowerCase,
  toUpperCase: () => _toUpperCase,
  trim: () => _trim,
  uppercase: () => _uppercase
});

// node_modules/zod/v4/classic/errors.js
var _installedErrorProtos = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
function _lazyMethod(proto, key, make) {
  Object.defineProperty(proto, key, {
    configurable: !0,
    enumerable: !1,
    get() {
      let value = make(this);
      return Object.defineProperty(this, key, { value, configurable: !0, writable: !0 }), value;
    },
    set(value) {
      Object.defineProperty(this, key, { value, configurable: !0, writable: !0 });
    }
  });
}
var initializer2 = (inst, issues) => {
  $ZodError.init(inst, issues), inst.name = "ZodError";
  let proto = Object.getPrototypeOf(inst);
  _installedErrorProtos.has(proto) || (_installedErrorProtos.add(proto), _lazyMethod(proto, "format", (self) => (mapper) => formatError(self, mapper)), _lazyMethod(proto, "flatten", (self) => (mapper) => flattenError(self, mapper)), _lazyMethod(proto, "addIssue", (self) => (issue3) => {
    self.issues.push(issue3), self.message = JSON.stringify(self.issues, jsonStringifyReplacer, 2);
  }), _lazyMethod(proto, "addIssues", (self) => (issues2) => {
    self.issues.push(...issues2), self.message = JSON.stringify(self.issues, jsonStringifyReplacer, 2);
  }), Object.defineProperty(proto, "isEmpty", {
    configurable: !0,
    enumerable: !1,
    get() {
      return this.issues.length === 0;
    }
  }));
}, ZodError = /* @__PURE__ */ $constructor("ZodError", initializer2), ZodRealError = /* @__PURE__ */ $constructor("ZodError", initializer2, void 0, {
  Parent: Error
});

// node_modules/zod/v4/classic/parse.js
var parse2 = /* @__PURE__ */ _parse(ZodRealError), parseAsync2 = /* @__PURE__ */ _parseAsync(ZodRealError), safeParse2 = /* @__PURE__ */ _safeParse(ZodRealError), safeParseAsync2 = /* @__PURE__ */ _safeParseAsync(ZodRealError), encode2 = /* @__PURE__ */ _encode(ZodRealError), decode2 = /* @__PURE__ */ _decode(ZodRealError), encodeAsync2 = /* @__PURE__ */ _encodeAsync(ZodRealError), decodeAsync2 = /* @__PURE__ */ _decodeAsync(ZodRealError), safeEncode2 = /* @__PURE__ */ _safeEncode(ZodRealError), safeDecode2 = /* @__PURE__ */ _safeDecode(ZodRealError), safeEncodeAsync2 = /* @__PURE__ */ _safeEncodeAsync(ZodRealError), safeDecodeAsync2 = /* @__PURE__ */ _safeDecodeAsync(ZodRealError);

// node_modules/zod/v4/classic/schemas.js
function _ensureDefaultLocale() {
  globalConfig.localeError || config(en_default());
}
function _ensureDefaultMemoizer() {
  globalConfig.memoizer || config({ memoizer: memoizer() });
}
var ZodType = /* @__PURE__ */ $constructor("ZodType", (inst, def) => (_ensureDefaultLocale(), $ZodType.init(inst, def), inst.def = def, inst.type = def.type, inst), {
  check(...chks) {
    let def = this.def;
    return this.clone(util_exports.mergeDefs(def, {
      checks: [
        ...def.checks ?? [],
        ...chks.map((ch) => typeof ch == "function" ? { _zod: { check: ch, def: { check: "custom" }, onattach: [] } } : ch)
      ]
    }), { parent: !0 });
  },
  with(...chks) {
    return this.check(...chks);
  },
  clone(def, params) {
    return clone(this, def, params);
  },
  brand() {
    return this;
  },
  register(reg, meta3) {
    return reg.add(this, meta3), this;
  },
  refine(check2, params) {
    return this.check(refine(check2, params));
  },
  superRefine(refinement, params) {
    return this.check(superRefine(refinement, params));
  },
  overwrite(fn) {
    return this.check(_overwrite(fn));
  },
  optional() {
    return optional(this);
  },
  exactOptional() {
    return exactOptional(this);
  },
  nullable() {
    return nullable(this);
  },
  nullish() {
    return optional(nullable(this));
  },
  nonoptional(params) {
    return nonoptional(this, params);
  },
  array() {
    return array(this);
  },
  or(arg) {
    return union([this, arg]);
  },
  and(arg) {
    return intersection(this, arg);
  },
  transform(tx) {
    return pipe(this, transform(tx));
  },
  default(d) {
    return _default2(this, d);
  },
  prefault(d) {
    return prefault(this, d);
  },
  catch(params) {
    return _catch2(this, params);
  },
  pipe(target) {
    return pipe(this, target);
  },
  readonly() {
    return readonly(this);
  },
  describe(description) {
    let cl = this.clone();
    return globalRegistry.add(cl, { description }), cl;
  },
  meta(...args) {
    if (args.length === 0)
      return globalRegistry.get(this);
    let cl = this.clone();
    return globalRegistry.add(cl, args[0]), cl;
  },
  isOptional() {
    return this.safeParse(void 0).success;
  },
  isNullable() {
    return this.safeParse(null).success;
  },
  apply(fn, ...args) {
    return args.length === 0 ? fn(this) : fn(this, ...args);
  },
  // Overrides core's `~standard` to add `jsonSchema`. Must stay a prototype entry: redefining it per instance demotes instances to dictionary mode.
  get "~standard"() {
    return util_exports.hide(this, "~standard", {
      ...standardProps(this),
      jsonSchema: {
        input: createStandardJSONSchemaMethod(this, "input"),
        output: createStandardJSONSchemaMethod(this, "output")
      }
    });
  },
  set "~standard"(value) {
    util_exports.own(this, "~standard", value);
  },
  parse: function _parse2(data, params) {
    return parse2(this, data, params, { callee: _parse2 });
  },
  parseAsync: async function _parseAsync2(data, params) {
    return await parseAsync2(this, data, params, { callee: _parseAsync2 });
  },
  safeParse(data, params) {
    return safeParse2(this, data, params);
  },
  async safeParseAsync(data, params) {
    return safeParseAsync2(this, data, params);
  },
  // `spa` is an alias: same function object as `safeParseAsync`, as before.
  get spa() {
    return this?.safeParseAsync;
  },
  set spa(value) {
    util_exports.own(this, "spa", value);
  },
  validate(data, params) {
    return validate(this, data, params);
  },
  validateAsync(data, params) {
    return validateAsync(this, data, params);
  },
  encode: function _encode2(data, params) {
    return encode2(this, data, params, { callee: _encode2 });
  },
  decode: function _decode2(data, params) {
    return decode2(this, data, params, { callee: _decode2 });
  },
  encodeAsync: async function _encodeAsync2(data, params) {
    return await encodeAsync2(this, data, params, { callee: _encodeAsync2 });
  },
  decodeAsync: async function _decodeAsync2(data, params) {
    return await decodeAsync2(this, data, params, { callee: _decodeAsync2 });
  },
  safeEncode(data, params) {
    return safeEncode2(this, data, params);
  },
  safeDecode(data, params) {
    return safeDecode2(this, data, params);
  },
  async safeEncodeAsync(data, params) {
    return safeEncodeAsync2(this, data, params);
  },
  async safeDecodeAsync(data, params) {
    return safeDecodeAsync2(this, data, params);
  },
  toJSONSchema(params) {
    return createToJSONSchemaMethod(this, {})(params);
  },
  // Reads through to the registry on every access, so it must not cache.
  get description() {
    return globalRegistry.get(this)?.description;
  },
  // No setter: `schema._def = x` throws, as it did when `_def` was a non-writable own property.
  get _def() {
    return this._zod.def;
  }
}), _ZodString = /* @__PURE__ */ $constructor(
  "_ZodString",
  (inst, def) => {
    $ZodString.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json5, params) => stringProcessor(inst, ctx, json5, params);
  },
  /* @__PURE__ */ util_exports.derived({
    format: (inst) => aggregateChecks(inst).format ?? null,
    minLength: (inst) => aggregateChecks(inst).minimum ?? null,
    maxLength: (inst) => aggregateChecks(inst).maximum ?? null
  }, {
    regex(...args) {
      return this.check(_regex(...args));
    },
    includes(...args) {
      return this.check(_includes(...args));
    },
    startsWith(...args) {
      return this.check(_startsWith(...args));
    },
    endsWith(...args) {
      return this.check(_endsWith(...args));
    },
    min(...args) {
      return this.check(_minLength(...args));
    },
    max(...args) {
      return this.check(_maxLength(...args));
    },
    length(...args) {
      return this.check(_length(...args));
    },
    nonempty(...args) {
      return this.check(_minLength(1, ...args));
    },
    lowercase(params) {
      return this.check(_lowercase(params));
    },
    uppercase(params) {
      return this.check(_uppercase(params));
    },
    trim() {
      return this.check(_trim());
    },
    normalize(...args) {
      return this.check(_normalize(...args));
    },
    toLowerCase() {
      return this.check(_toLowerCase());
    },
    toUpperCase() {
      return this.check(_toUpperCase());
    },
    slugify() {
      return this.check(_slugify());
    }
  })
), ZodString = /* @__PURE__ */ $constructor("ZodString", (inst, def) => {
  $ZodString.init(inst, def), _ZodString.init(inst, def);
}, {
  email(params) {
    return this.check(_email(ZodEmail, params));
  },
  url(params) {
    return this.check(_url(ZodURL, params));
  },
  jwt(params) {
    return this.check(_jwt(ZodJWT, params));
  },
  emoji(params) {
    return this.check(_emoji2(ZodEmoji, params));
  },
  guid(params) {
    return this.check(_guid(ZodGUID, params));
  },
  uuid(params) {
    return this.check(_uuid(ZodUUID, params));
  },
  uuidv4(params) {
    return this.check(_uuidv4(ZodUUID, params));
  },
  uuidv6(params) {
    return this.check(_uuidv6(ZodUUID, params));
  },
  uuidv7(params) {
    return this.check(_uuidv7(ZodUUID, params));
  },
  nanoid(params) {
    return this.check(_nanoid(ZodNanoID, params));
  },
  cuid(params) {
    return this.check(_cuid(ZodCUID, params));
  },
  cuid2(params) {
    return this.check(_cuid2(ZodCUID2, params));
  },
  ulid(params) {
    return this.check(_ulid(ZodULID, params));
  },
  base64(params) {
    return this.check(_base64(ZodBase64, params));
  },
  base64url(params) {
    return this.check(_base64url(ZodBase64URL, params));
  },
  xid(params) {
    return this.check(_xid(ZodXID, params));
  },
  ksuid(params) {
    return this.check(_ksuid(ZodKSUID, params));
  },
  ipv4(params) {
    return this.check(_ipv4(ZodIPv4, params));
  },
  ipv6(params) {
    return this.check(_ipv6(ZodIPv6, params));
  },
  cidrv4(params) {
    return this.check(_cidrv4(ZodCIDRv4, params));
  },
  cidrv6(params) {
    return this.check(_cidrv6(ZodCIDRv6, params));
  },
  e164(params) {
    return this.check(_e164(ZodE164, params));
  },
  datetime(params) {
    return this.check(_isoDateTime(ZodISODateTime, params));
  },
  date(params) {
    return this.check(_isoDate(ZodISODate, params));
  },
  time(params) {
    return this.check(_isoTime(ZodISOTime, params));
  },
  duration(params) {
    return this.check(_isoDuration(ZodISODuration, params));
  }
});
function string2(params) {
  return _string(ZodString, params);
}
var ZodStringFormat = /* @__PURE__ */ $constructor("ZodStringFormat", (inst, def) => {
  $ZodStringFormat.init(inst, def), _ZodString.init(inst, def);
}), ZodISODateTime = /* @__PURE__ */ $constructor("ZodISODateTime", (inst, def) => {
  $ZodISODateTime.init(inst, def), ZodStringFormat.init(inst, def);
}), ZodISODate = /* @__PURE__ */ $constructor("ZodISODate", (inst, def) => {
  $ZodISODate.init(inst, def), ZodStringFormat.init(inst, def);
}), ZodISOTime = /* @__PURE__ */ $constructor("ZodISOTime", (inst, def) => {
  $ZodISOTime.init(inst, def), ZodStringFormat.init(inst, def);
}), ZodISODuration = /* @__PURE__ */ $constructor("ZodISODuration", (inst, def) => {
  $ZodISODuration.init(inst, def), ZodStringFormat.init(inst, def);
}), ZodEmail = /* @__PURE__ */ $constructor("ZodEmail", (inst, def) => {
  $ZodEmail.init(inst, def), ZodStringFormat.init(inst, def);
});
function email2(params) {
  return _email(ZodEmail, params);
}
var ZodGUID = /* @__PURE__ */ $constructor("ZodGUID", (inst, def) => {
  $ZodGUID.init(inst, def), ZodStringFormat.init(inst, def);
});
function guid2(params) {
  return _guid(ZodGUID, params);
}
var ZodUUID = /* @__PURE__ */ $constructor("ZodUUID", (inst, def) => {
  $ZodUUID.init(inst, def), ZodStringFormat.init(inst, def);
});
function uuid2(params) {
  return _uuid(ZodUUID, params);
}
function uuidv4(params) {
  return _uuidv4(ZodUUID, params);
}
function uuidv6(params) {
  return _uuidv6(ZodUUID, params);
}
function uuidv7(params) {
  return _uuidv7(ZodUUID, params);
}
var ZodURL = /* @__PURE__ */ $constructor("ZodURL", (inst, def) => {
  $ZodURL.init(inst, def), ZodStringFormat.init(inst, def);
});
function url(params) {
  return _url(ZodURL, params);
}
function httpUrl(params) {
  return _url(ZodURL, {
    protocol: httpProtocol,
    hostname: domain,
    ...util_exports.normalizeParams(params)
  });
}
var ZodEmoji = /* @__PURE__ */ $constructor("ZodEmoji", (inst, def) => {
  $ZodEmoji.init(inst, def), ZodStringFormat.init(inst, def);
});
function emoji2(params) {
  return _emoji2(ZodEmoji, params);
}
var ZodNanoID = /* @__PURE__ */ $constructor("ZodNanoID", (inst, def) => {
  $ZodNanoID.init(inst, def), ZodStringFormat.init(inst, def);
});
function nanoid2(params) {
  return _nanoid(ZodNanoID, params);
}
var ZodCUID = /* @__PURE__ */ $constructor("ZodCUID", (inst, def) => {
  $ZodCUID.init(inst, def), ZodStringFormat.init(inst, def);
});
function cuid3(params) {
  return _cuid(ZodCUID, params);
}
var ZodCUID2 = /* @__PURE__ */ $constructor("ZodCUID2", (inst, def) => {
  $ZodCUID2.init(inst, def), ZodStringFormat.init(inst, def);
});
function cuid22(params) {
  return _cuid2(ZodCUID2, params);
}
var ZodULID = /* @__PURE__ */ $constructor("ZodULID", (inst, def) => {
  $ZodULID.init(inst, def), ZodStringFormat.init(inst, def);
});
function ulid2(params) {
  return _ulid(ZodULID, params);
}
var ZodXID = /* @__PURE__ */ $constructor("ZodXID", (inst, def) => {
  $ZodXID.init(inst, def), ZodStringFormat.init(inst, def);
});
function xid2(params) {
  return _xid(ZodXID, params);
}
var ZodKSUID = /* @__PURE__ */ $constructor("ZodKSUID", (inst, def) => {
  $ZodKSUID.init(inst, def), ZodStringFormat.init(inst, def);
});
function ksuid2(params) {
  return _ksuid(ZodKSUID, params);
}
var ZodIPv4 = /* @__PURE__ */ $constructor("ZodIPv4", (inst, def) => {
  $ZodIPv4.init(inst, def), ZodStringFormat.init(inst, def);
});
function ipv42(params) {
  return _ipv4(ZodIPv4, params);
}
var ZodMAC = /* @__PURE__ */ $constructor("ZodMAC", (inst, def) => {
  $ZodMAC.init(inst, def), ZodStringFormat.init(inst, def);
});
function mac2(params) {
  return _mac(ZodMAC, params);
}
var ZodIPv6 = /* @__PURE__ */ $constructor("ZodIPv6", (inst, def) => {
  $ZodIPv6.init(inst, def), ZodStringFormat.init(inst, def);
});
function ipv62(params) {
  return _ipv6(ZodIPv6, params);
}
var ZodCIDRv4 = /* @__PURE__ */ $constructor("ZodCIDRv4", (inst, def) => {
  $ZodCIDRv4.init(inst, def), ZodStringFormat.init(inst, def);
});
function cidrv42(params) {
  return _cidrv4(ZodCIDRv4, params);
}
var ZodCIDRv6 = /* @__PURE__ */ $constructor("ZodCIDRv6", (inst, def) => {
  $ZodCIDRv6.init(inst, def), ZodStringFormat.init(inst, def);
});
function cidrv62(params) {
  return _cidrv6(ZodCIDRv6, params);
}
var ZodBase64 = /* @__PURE__ */ $constructor("ZodBase64", (inst, def) => {
  $ZodBase64.init(inst, def), ZodStringFormat.init(inst, def);
});
function base642(params) {
  return _base64(ZodBase64, params);
}
var ZodBase64URL = /* @__PURE__ */ $constructor("ZodBase64URL", (inst, def) => {
  $ZodBase64URL.init(inst, def), ZodStringFormat.init(inst, def);
});
function base64url2(params) {
  return _base64url(ZodBase64URL, params);
}
var ZodE164 = /* @__PURE__ */ $constructor("ZodE164", (inst, def) => {
  $ZodE164.init(inst, def), ZodStringFormat.init(inst, def);
});
function e1642(params) {
  return _e164(ZodE164, params);
}
var ZodCreditCard = /* @__PURE__ */ $constructor("ZodCreditCard", (inst, def) => {
  $ZodCreditCard.init(inst, def), ZodStringFormat.init(inst, def);
});
function creditCard2(params) {
  return _creditCard(ZodCreditCard, params);
}
var ZodIBAN = /* @__PURE__ */ $constructor("ZodIBAN", (inst, def) => {
  $ZodIBAN.init(inst, def), ZodStringFormat.init(inst, def);
});
function iban2(params) {
  return _iban(ZodIBAN, params);
}
var ZodJWT = /* @__PURE__ */ $constructor("ZodJWT", (inst, def) => {
  $ZodJWT.init(inst, def), ZodStringFormat.init(inst, def);
});
function jwt(params) {
  return _jwt(ZodJWT, params);
}
var ZodCustomStringFormat = /* @__PURE__ */ $constructor("ZodCustomStringFormat", (inst, def) => {
  $ZodCustomStringFormat.init(inst, def), ZodStringFormat.init(inst, def);
});
function stringFormat(format, fnOrRegex, _params = {}) {
  return _stringFormat(ZodCustomStringFormat, format, fnOrRegex, _params);
}
function hostname2(_params) {
  return _stringFormat(ZodCustomStringFormat, "hostname", hostname, _params);
}
function hex2(_params) {
  return _stringFormat(ZodCustomStringFormat, "hex", hex, _params);
}
function currencyCode2(_params) {
  return _stringFormat(ZodCustomStringFormat, "currency_code", currencyCode, _params);
}
function hash(alg, params) {
  let enc = params?.enc ?? "hex", format = `${alg}_${enc}`, regex = regexes_exports[format];
  if (!regex)
    throw new Error(`Unrecognized hash format: ${format}`);
  return _stringFormat(ZodCustomStringFormat, format, regex, params);
}
var ZodNumber = /* @__PURE__ */ $constructor(
  "ZodNumber",
  (inst, def) => {
    $ZodNumber.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json5, params) => numberProcessor(inst, ctx, json5, params), inst.isFinite = !0;
  },
  /* @__PURE__ */ util_exports.derived({
    minValue: (inst) => {
      let { minimum, exclusiveMinimum } = aggregateChecks(inst);
      return Math.max(minimum ?? Number.NEGATIVE_INFINITY, exclusiveMinimum ?? Number.NEGATIVE_INFINITY);
    },
    maxValue: (inst) => {
      let { maximum, exclusiveMaximum } = aggregateChecks(inst);
      return Math.min(maximum ?? Number.POSITIVE_INFINITY, exclusiveMaximum ?? Number.POSITIVE_INFINITY);
    },
    isInt: (inst) => {
      let { isInt, multipleOf } = aggregateChecks(inst);
      return !!isInt || !!multipleOf?.some(Number.isSafeInteger);
    },
    format: (inst) => aggregateChecks(inst).format ?? null
  }, {
    gt(value, params) {
      return this.check(_gt(value, params));
    },
    gte(value, params) {
      return this.check(_gte(value, params));
    },
    min(value, params) {
      return this.check(_gte(value, params));
    },
    lt(value, params) {
      return this.check(_lt(value, params));
    },
    lte(value, params) {
      return this.check(_lte(value, params));
    },
    max(value, params) {
      return this.check(_lte(value, params));
    },
    int(params) {
      return this.check(int(params));
    },
    safe(params) {
      return this.check(int(params));
    },
    positive(params) {
      return this.check(_gt(0, params));
    },
    nonnegative(params) {
      return this.check(_gte(0, params));
    },
    negative(params) {
      return this.check(_lt(0, params));
    },
    nonpositive(params) {
      return this.check(_lte(0, params));
    },
    multipleOf(value, params) {
      return this.check(_multipleOf(value, params));
    },
    step(value, params) {
      return this.check(_multipleOf(value, params));
    },
    finite() {
      return this;
    }
  })
);
function number2(params) {
  return _number(ZodNumber, params);
}
var ZodNumberFormat = /* @__PURE__ */ $constructor("ZodNumberFormat", (inst, def) => {
  $ZodNumberFormat.init(inst, def), ZodNumber.init(inst, def);
});
function int(params) {
  return _int(ZodNumberFormat, params);
}
function float32(params) {
  return _float32(ZodNumberFormat, params);
}
function float64(params) {
  return _float64(ZodNumberFormat, params);
}
function int32(params) {
  return _int32(ZodNumberFormat, params);
}
function uint32(params) {
  return _uint32(ZodNumberFormat, params);
}
var ZodBoolean = /* @__PURE__ */ $constructor("ZodBoolean", (inst, def) => {
  $ZodBoolean.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json5, params) => booleanProcessor(inst, ctx, json5, params);
});
function boolean2(params) {
  return _boolean(ZodBoolean, params);
}
var ZodBigInt = /* @__PURE__ */ $constructor(
  "ZodBigInt",
  (inst, def) => {
    $ZodBigInt.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json5, params) => bigintProcessor(inst, ctx, json5, params);
  },
  /* @__PURE__ */ util_exports.derived({
    minValue: (inst) => aggregateChecks(inst).minimum ?? null,
    maxValue: (inst) => aggregateChecks(inst).maximum ?? null,
    format: (inst) => aggregateChecks(inst).format ?? null
  }, {
    gte(value, params) {
      return this.check(_gte(value, params));
    },
    min(value, params) {
      return this.check(_gte(value, params));
    },
    gt(value, params) {
      return this.check(_gt(value, params));
    },
    lt(value, params) {
      return this.check(_lt(value, params));
    },
    lte(value, params) {
      return this.check(_lte(value, params));
    },
    max(value, params) {
      return this.check(_lte(value, params));
    },
    positive(params) {
      return this.check(_gt(BigInt(0), params));
    },
    negative(params) {
      return this.check(_lt(BigInt(0), params));
    },
    nonpositive(params) {
      return this.check(_lte(BigInt(0), params));
    },
    nonnegative(params) {
      return this.check(_gte(BigInt(0), params));
    },
    multipleOf(value, params) {
      return this.check(_multipleOf(value, params));
    }
  })
);
function bigint2(params) {
  return _bigint(ZodBigInt, params);
}
var ZodBigIntFormat = /* @__PURE__ */ $constructor("ZodBigIntFormat", (inst, def) => {
  $ZodBigIntFormat.init(inst, def), ZodBigInt.init(inst, def);
});
function int64(params) {
  return _int64(ZodBigIntFormat, params);
}
function uint64(params) {
  return _uint64(ZodBigIntFormat, params);
}
var ZodSymbol = /* @__PURE__ */ $constructor("ZodSymbol", (inst, def) => {
  $ZodSymbol.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json5, params) => symbolProcessor(inst, ctx, json5, params);
});
function symbol(params) {
  return _symbol(ZodSymbol, params);
}
var ZodUndefined = /* @__PURE__ */ $constructor("ZodUndefined", (inst, def) => {
  $ZodUndefined.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json5, params) => undefinedProcessor(inst, ctx, json5, params);
});
function _undefined3(params) {
  return _undefined2(ZodUndefined, params);
}
var ZodNull = /* @__PURE__ */ $constructor("ZodNull", (inst, def) => {
  $ZodNull.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json5, params) => nullProcessor(inst, ctx, json5, params);
});
function _null3(params) {
  return _null2(ZodNull, params);
}
var ZodAny = /* @__PURE__ */ $constructor("ZodAny", (inst, def) => {
  $ZodAny.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json5, params) => anyProcessor(inst, ctx, json5, params);
});
function any() {
  return _any(ZodAny);
}
var ZodUnknown = /* @__PURE__ */ $constructor("ZodUnknown", (inst, def) => {
  $ZodUnknown.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json5, params) => unknownProcessor(inst, ctx, json5, params);
});
function unknown() {
  return _unknown(ZodUnknown);
}
var ZodNever = /* @__PURE__ */ $constructor("ZodNever", (inst, def) => {
  $ZodNever.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json5, params) => neverProcessor(inst, ctx, json5, params);
});
function never(params) {
  return _never(ZodNever, params);
}
var ZodVoid = /* @__PURE__ */ $constructor("ZodVoid", (inst, def) => {
  $ZodVoid.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json5, params) => voidProcessor(inst, ctx, json5, params);
});
function _void2(params) {
  return _void(ZodVoid, params);
}
var ZodDate = /* @__PURE__ */ $constructor(
  "ZodDate",
  (inst, def) => {
    $ZodDate.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json5, params) => dateProcessor(inst, ctx, json5, params), inst.min = (value, params) => inst.check(_gte(value, params)), inst.max = (value, params) => inst.check(_lte(value, params));
  },
  /* @__PURE__ */ util_exports.derived({
    minDate: (inst) => {
      let { minimum } = aggregateChecks(inst);
      return minimum ? new Date(minimum) : null;
    },
    maxDate: (inst) => {
      let { maximum } = aggregateChecks(inst);
      return maximum ? new Date(maximum) : null;
    }
  }, {})
);
function date2(params) {
  return _date(ZodDate, params);
}
var ZodArray = /* @__PURE__ */ $constructor("ZodArray", (inst, def) => {
  _ensureDefaultMemoizer(), $ZodArray.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json5, params) => arrayProcessor(inst, ctx, json5, params), inst.element = def.element;
}, {
  min(n, params) {
    return this.check(_minLength(n, params));
  },
  nonempty(params) {
    return this.check(_minLength(1, params));
  },
  max(n, params) {
    return this.check(_maxLength(n, params));
  },
  length(n, params) {
    return this.check(_length(n, params));
  },
  unwrap() {
    return this.element;
  }
});
function array(element, params) {
  return _array(ZodArray, element, params);
}
function keyof(schema) {
  let shape = schema._zod.def.shape;
  return _enum2(Object.keys(shape));
}
var ZodObject = /* @__PURE__ */ $constructor("ZodObject", (inst, def) => {
  _ensureDefaultMemoizer(), $ZodObjectJIT.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json5, params) => objectProcessor(inst, ctx, json5, params), util_exports.installLazyProp(inst, "shape", (self) => self._zod.def.shape, !1);
}, {
  keyof() {
    return _enum2(Object.keys(this._zod.def.shape));
  },
  catchall(catchall) {
    return this.clone(util_exports.mergeDefs(this._zod.def, { catchall }));
  },
  passthrough() {
    return this.clone(util_exports.mergeDefs(this._zod.def, { catchall: unknown() }));
  },
  loose() {
    return this.clone(util_exports.mergeDefs(this._zod.def, { catchall: unknown() }));
  },
  strict() {
    return this.clone(util_exports.mergeDefs(this._zod.def, { catchall: never() }));
  },
  strip() {
    return this.clone(util_exports.mergeDefs(this._zod.def, { catchall: void 0 }));
  },
  extend(incoming) {
    return util_exports.extend(this, incoming);
  },
  safeExtend(incoming) {
    return util_exports.safeExtend(this, incoming);
  },
  merge(other) {
    return util_exports.merge(this, other);
  },
  pick(mask) {
    return util_exports.pick(this, mask);
  },
  omit(mask) {
    return util_exports.omit(this, mask);
  },
  partial(...args) {
    return util_exports.partial(ZodOptional, this, args[0]);
  },
  exactPartial(...args) {
    return util_exports.partial(ZodExactOptional, this, args[0], "exactPartial");
  },
  required(...args) {
    return util_exports.required(ZodNonOptional, this, args[0]);
  }
});
function object(shape, params) {
  let def = {
    type: "object",
    shape: shape ?? {},
    ...util_exports.normalizeParams(params)
  };
  return new ZodObject(def);
}
function strictObject(shape, params) {
  return new ZodObject({
    type: "object",
    shape,
    catchall: never(),
    ...util_exports.normalizeParams(params)
  });
}
function looseObject(shape, params) {
  return new ZodObject({
    type: "object",
    shape,
    catchall: unknown(),
    ...util_exports.normalizeParams(params)
  });
}
var ZodUnion = /* @__PURE__ */ $constructor("ZodUnion", (inst, def) => {
  $ZodUnion.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json5, params) => unionProcessor(inst, ctx, json5, params), inst.options = def.options;
});
function union(options, params) {
  return new ZodUnion({
    type: "union",
    options,
    ...util_exports.normalizeParams(params)
  });
}
var ZodXor = /* @__PURE__ */ $constructor("ZodXor", (inst, def) => {
  ZodUnion.init(inst, def), $ZodXor.init(inst, def), inst._zod.processJSONSchema = (ctx, json5, params) => unionProcessor(inst, ctx, json5, params), inst.options = def.options;
});
function xor(options, params) {
  return new ZodXor({
    type: "union",
    options,
    inclusive: !1,
    ...util_exports.normalizeParams(params)
  });
}
var ZodDiscriminatedUnion = /* @__PURE__ */ $constructor("ZodDiscriminatedUnion", (inst, def) => {
  ZodUnion.init(inst, def), $ZodDiscriminatedUnion.init(inst, def);
});
function discriminatedUnion(discriminator, options, params) {
  return new ZodDiscriminatedUnion({
    type: "union",
    options,
    discriminator,
    ...util_exports.normalizeParams(params)
  });
}
var ZodIntersection = /* @__PURE__ */ $constructor("ZodIntersection", (inst, def) => {
  $ZodIntersection.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json5, params) => intersectionProcessor(inst, ctx, json5, params);
});
function intersection(left, right) {
  return new ZodIntersection({
    type: "intersection",
    left,
    right
  });
}
var ZodTuple = /* @__PURE__ */ $constructor("ZodTuple", (inst, def) => {
  _ensureDefaultMemoizer(), $ZodTuple.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json5, params) => tupleProcessor(inst, ctx, json5, params);
}, {
  rest(rest) {
    return this.clone({
      ...this._zod.def,
      rest
    });
  },
  partial() {
    let def = this._zod.def;
    if (def.checks?.length)
      throw new Error(".partial() cannot be used on tuple schemas containing refinements");
    return this.clone({
      ...def,
      items: def.items.map((item3) => new ZodOptional({ type: "optional", innerType: item3 }))
    });
  }
});
function tuple(items, _paramsOrRest, _params) {
  let hasRest = _paramsOrRest instanceof $ZodType, params = hasRest ? _params : _paramsOrRest, rest = hasRest ? _paramsOrRest : null;
  return new ZodTuple({
    type: "tuple",
    items,
    rest,
    ...util_exports.normalizeParams(params)
  });
}
var ZodRecord = /* @__PURE__ */ $constructor("ZodRecord", (inst, def) => {
  _ensureDefaultMemoizer(), $ZodRecord.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json5, params) => recordProcessor(inst, ctx, json5, params), inst.keyType = def.keyType, inst.valueType = def.valueType;
});
function record2(keyType, valueType, params) {
  return !valueType || !valueType._zod ? new ZodRecord({
    type: "record",
    keyType: string2(),
    valueType: keyType,
    ...util_exports.normalizeParams(valueType)
  }) : new ZodRecord({
    type: "record",
    keyType,
    valueType,
    ...util_exports.normalizeParams(params)
  });
}
function partialRecord(keyType, valueType, params) {
  return new ZodRecord({
    type: "record",
    keyType,
    valueType,
    ...util_exports.normalizeParams(params),
    partial: !0
  });
}
function looseRecord(keyType, valueType, params) {
  return new ZodRecord({
    type: "record",
    keyType,
    valueType,
    mode: "loose",
    ...util_exports.normalizeParams(params)
  });
}
var ZodMap = /* @__PURE__ */ $constructor("ZodMap", (inst, def) => {
  _ensureDefaultMemoizer(), $ZodMap.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json5, params) => mapProcessor(inst, ctx, json5, params), inst.keyType = def.keyType, inst.valueType = def.valueType, inst.min = (...args) => inst.check(_minSize(...args)), inst.nonempty = (params) => inst.check(_minSize(1, params)), inst.max = (...args) => inst.check(_maxSize(...args)), inst.size = (...args) => inst.check(_size(...args));
});
function map(keyType, valueType, params) {
  return new ZodMap({
    type: "map",
    keyType,
    valueType,
    ...util_exports.normalizeParams(params)
  });
}
var ZodSet = /* @__PURE__ */ $constructor("ZodSet", (inst, def) => {
  _ensureDefaultMemoizer(), $ZodSet.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json5, params) => setProcessor(inst, ctx, json5, params), inst.min = (...args) => inst.check(_minSize(...args)), inst.nonempty = (params) => inst.check(_minSize(1, params)), inst.max = (...args) => inst.check(_maxSize(...args)), inst.size = (...args) => inst.check(_size(...args));
});
function set(valueType, params) {
  return new ZodSet({
    type: "set",
    valueType,
    ...util_exports.normalizeParams(params)
  });
}
var ZodEnum = /* @__PURE__ */ $constructor("ZodEnum", (inst, def) => {
  $ZodEnum.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json5, params) => enumProcessor(inst, ctx, json5, params), inst.enum = def.entries, inst.options = [...inst._zod.values];
  let keys = new Set(Object.keys(def.entries));
  inst.extract = (values2, params) => {
    let newEntries = {};
    for (let value of values2)
      if (keys.has(value))
        newEntries[value] = def.entries[value];
      else
        throw new Error(`Key ${value} not found in enum`);
    return new ZodEnum({
      ...def,
      checks: [],
      ...util_exports.normalizeParams(params),
      entries: newEntries
    });
  }, inst.exclude = (values2, params) => {
    let newEntries = { ...def.entries };
    for (let value of values2)
      if (keys.has(value))
        delete newEntries[value];
      else
        throw new Error(`Key ${value} not found in enum`);
    return new ZodEnum({
      ...def,
      checks: [],
      ...util_exports.normalizeParams(params),
      entries: newEntries
    });
  };
});
function _enum2(values2, params) {
  let entries = Array.isArray(values2) ? Object.fromEntries(values2.map((v) => [v, v])) : values2;
  return new ZodEnum({
    type: "enum",
    entries,
    ...util_exports.normalizeParams(params)
  });
}
function nativeEnum(entries, params) {
  return new ZodEnum({
    type: "enum",
    entries,
    ...util_exports.normalizeParams(params)
  });
}
var ZodLiteral = /* @__PURE__ */ $constructor("ZodLiteral", (inst, def) => {
  $ZodLiteral.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json5, params) => literalProcessor(inst, ctx, json5, params), inst.values = new Set(def.values), Object.defineProperty(inst, "value", {
    get() {
      if (def.values.length > 1)
        throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
      return def.values[0];
    }
  });
});
function literal(value, params) {
  return new ZodLiteral({
    type: "literal",
    values: Array.isArray(value) ? value : [value],
    ...util_exports.normalizeParams(params)
  });
}
var ZodFile = /* @__PURE__ */ $constructor("ZodFile", (inst, def) => {
  $ZodFile.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json5, params) => fileProcessor(inst, ctx, json5, params), inst.min = (size, params) => inst.check(_minSize(size, params)), inst.max = (size, params) => inst.check(_maxSize(size, params)), inst.mime = (types, params) => inst.check(_mime(Array.isArray(types) ? types : [types], params));
});
function file(params) {
  return _file(ZodFile, params);
}
var ZodTransform = /* @__PURE__ */ $constructor("ZodTransform", (inst, def) => {
  _ensureDefaultMemoizer(), $ZodTransform.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json5, params) => transformProcessor(inst, ctx, json5, params), inst._zod.parse = (payload, _ctx) => {
    if (_ctx.direction === "backward")
      throw new $ZodEncodeError(inst.constructor.name);
    payload.addIssue = (issue3) => {
      if (typeof issue3 == "string")
        payload.issues.push(util_exports.issue(issue3, payload.value, def));
      else {
        let _issue = issue3;
        _issue.fatal && (_issue.continue = !1), _issue.code ?? (_issue.code = "custom"), "input" in _issue || (_issue.input = payload.value), _issue.inst ?? (_issue.inst = inst), payload.issues.push(util_exports.issue(_issue));
      }
    };
    let output3 = def.transform(payload.value, payload);
    return output3 instanceof Promise ? output3.then((output4) => (payload.value = output4, payload)) : (payload.value = output3, payload);
  };
});
function transform(fn) {
  return new ZodTransform({
    type: "transform",
    transform: fn
  });
}
var ZodOptional = /* @__PURE__ */ $constructor("ZodOptional", (inst, def) => {
  $ZodOptional.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json5, params) => optionalProcessor(inst, ctx, json5, params), inst.unwrap = () => inst._zod.def.innerType;
});
function optional(innerType) {
  return new ZodOptional({
    type: "optional",
    innerType
  });
}
var ZodExactOptional = /* @__PURE__ */ $constructor("ZodExactOptional", (inst, def) => {
  $ZodExactOptional.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json5, params) => optionalProcessor(inst, ctx, json5, params), inst.unwrap = () => inst._zod.def.innerType;
});
function exactOptional(innerType) {
  return new ZodExactOptional({
    type: "optional",
    innerType
  });
}
var ZodNullable = /* @__PURE__ */ $constructor("ZodNullable", (inst, def) => {
  $ZodNullable.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json5, params) => nullableProcessor(inst, ctx, json5, params), inst.unwrap = () => inst._zod.def.innerType;
});
function nullable(innerType) {
  return new ZodNullable({
    type: "nullable",
    innerType
  });
}
function nullish2(innerType) {
  return optional(nullable(innerType));
}
var ZodDefault = /* @__PURE__ */ $constructor("ZodDefault", (inst, def) => {
  $ZodDefault.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json5, params) => defaultProcessor(inst, ctx, json5, params), inst.unwrap = () => inst._zod.def.innerType, inst.removeDefault = inst.unwrap;
});
function _default2(innerType, defaultValue) {
  return new ZodDefault({
    type: "default",
    innerType,
    get defaultValue() {
      return typeof defaultValue == "function" ? defaultValue() : util_exports.shallowClone(defaultValue);
    }
  });
}
var ZodPrefault = /* @__PURE__ */ $constructor("ZodPrefault", (inst, def) => {
  $ZodPrefault.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json5, params) => prefaultProcessor(inst, ctx, json5, params), inst.unwrap = () => inst._zod.def.innerType;
});
function prefault(innerType, defaultValue) {
  return new ZodPrefault({
    type: "prefault",
    innerType,
    get defaultValue() {
      return typeof defaultValue == "function" ? defaultValue() : util_exports.shallowClone(defaultValue);
    }
  });
}
var ZodNonOptional = /* @__PURE__ */ $constructor("ZodNonOptional", (inst, def) => {
  $ZodNonOptional.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json5, params) => nonoptionalProcessor(inst, ctx, json5, params), inst.unwrap = () => inst._zod.def.innerType;
});
function nonoptional(innerType, params) {
  return new ZodNonOptional({
    type: "nonoptional",
    innerType,
    ...util_exports.normalizeParams(params)
  });
}
var ZodSuccess = /* @__PURE__ */ $constructor("ZodSuccess", (inst, def) => {
  $ZodSuccess.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json5, params) => successProcessor(inst, ctx, json5, params), inst.unwrap = () => inst._zod.def.innerType;
});
function success(innerType) {
  return new ZodSuccess({
    type: "success",
    innerType
  });
}
var ZodCatch = /* @__PURE__ */ $constructor("ZodCatch", (inst, def) => {
  $ZodCatch.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json5, params) => catchProcessor(inst, ctx, json5, params), inst.unwrap = () => inst._zod.def.innerType, inst.removeCatch = inst.unwrap;
});
function _catch2(innerType, catchValue) {
  return new ZodCatch({
    type: "catch",
    innerType,
    catchValue: typeof catchValue == "function" ? catchValue : util_exports.constantCatch(catchValue)
  });
}
var ZodNaN = /* @__PURE__ */ $constructor("ZodNaN", (inst, def) => {
  $ZodNaN.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json5, params) => nanProcessor(inst, ctx, json5, params);
});
function nan(params) {
  return _nan(ZodNaN, params);
}
var ZodPipe = /* @__PURE__ */ $constructor("ZodPipe", (inst, def) => {
  $ZodPipe.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json5, params) => pipeProcessor(inst, ctx, json5, params), inst.in = def.in, inst.out = def.out;
});
function pipe(in_, out) {
  return new ZodPipe({
    type: "pipe",
    in: in_,
    out
    // ...util.normalizeParams(params),
  });
}
var ZodCodec = /* @__PURE__ */ $constructor("ZodCodec", (inst, def) => {
  ZodPipe.init(inst, def), $ZodCodec.init(inst, def);
});
function codec(in_, out, params) {
  return new ZodCodec({
    type: "pipe",
    in: in_,
    out,
    transform: params.decode,
    reverseTransform: params.encode
  });
}
function invertCodec(codec2) {
  let def = codec2._zod.def;
  return new ZodCodec({
    type: "pipe",
    in: def.out,
    out: def.in,
    transform: def.reverseTransform,
    reverseTransform: def.transform
  });
}
var ZodPreprocess = /* @__PURE__ */ $constructor("ZodPreprocess", (inst, def) => {
  ZodPipe.init(inst, def), $ZodPreprocess.init(inst, def);
}), ZodReadonly = /* @__PURE__ */ $constructor("ZodReadonly", (inst, def) => {
  $ZodReadonly.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json5, params) => readonlyProcessor(inst, ctx, json5, params), inst.unwrap = () => inst._zod.def.innerType;
});
function readonly(innerType) {
  return new ZodReadonly({
    type: "readonly",
    innerType
  });
}
var ZodTemplateLiteral = /* @__PURE__ */ $constructor("ZodTemplateLiteral", (inst, def) => {
  $ZodTemplateLiteral.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json5, params) => templateLiteralProcessor(inst, ctx, json5, params);
});
function templateLiteral(parts, params) {
  return new ZodTemplateLiteral({
    type: "template_literal",
    parts,
    ...util_exports.normalizeParams(params)
  });
}
var ZodLazy = /* @__PURE__ */ $constructor("ZodLazy", (inst, def) => {
  $ZodLazy.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json5, params) => lazyProcessor(inst, ctx, json5, params), inst.unwrap = () => inst._zod.def.getter();
});
function lazy(getter) {
  return new ZodLazy({
    type: "lazy",
    getter
  });
}
var ZodPromise = /* @__PURE__ */ $constructor("ZodPromise", (inst, def) => {
  $ZodPromise.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json5, params) => promiseProcessor(inst, ctx, json5, params), inst.unwrap = () => inst._zod.def.innerType;
});
function promise(innerType) {
  return new ZodPromise({
    type: "promise",
    innerType
  });
}
var ZodFunction = /* @__PURE__ */ $constructor("ZodFunction", (inst, def) => {
  $ZodFunction.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json5, params) => functionProcessor(inst, ctx, json5, params);
});
function _function(params) {
  return new ZodFunction({
    type: "function",
    input: Array.isArray(params?.input) ? tuple(params?.input) : params?.input ?? array(unknown()),
    output: params?.output ?? unknown()
  });
}
var ZodCustom = /* @__PURE__ */ $constructor("ZodCustom", (inst, def) => {
  $ZodCustom.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json5, params) => customProcessor(inst, ctx, json5, params);
});
function check(fn) {
  let ch = new $ZodCheck({
    check: "custom"
    // ...util.normalizeParams(params),
  });
  return ch._zod.check = fn, ch;
}
function custom(fn, _params) {
  return _custom(ZodCustom, fn ?? (() => !0), _params);
}
function refine(fn, _params = {}) {
  return _refine(ZodCustom, fn, _params);
}
function superRefine(fn, params) {
  return _superRefine(fn, params);
}
var describe2 = describe, meta2 = meta, ZodInstanceOf = /* @__PURE__ */ $constructor("ZodInstanceOf", (inst, def) => {
  ZodCustom.init(inst, def);
}, {
  properties(shape, params) {
    return this.check(_properties(shape, params));
  }
});
function _instanceof(cls, params = {}) {
  let inst = new ZodInstanceOf({
    type: "custom",
    check: "custom",
    fn: (data) => data instanceof cls,
    abort: !0,
    ...util_exports.normalizeParams(params)
  });
  return inst._zod.bag.Class = cls, inst._zod.check = (payload) => {
    payload.value instanceof cls || payload.issues.push({
      code: "invalid_type",
      expected: cls.name,
      input: payload.value,
      inst,
      path: [...inst._zod.def.path ?? []]
    });
  }, inst;
}
var stringbool = (...args) => _stringbool({
  Codec: ZodCodec,
  Boolean: ZodBoolean,
  String: ZodString
}, ...args);
function json(params) {
  let jsonSchema = lazy(() => union([string2(params), number2(), boolean2(), _null3(), array(jsonSchema), record2(string2(), jsonSchema)]));
  return jsonSchema;
}
function preprocess(fn, schema) {
  return new ZodPreprocess({
    type: "pipe",
    in: transform(fn),
    out: schema
  });
}

// node_modules/zod/v4/classic/compat.js
var ZodIssueCode = {
  invalid_type: "invalid_type",
  too_big: "too_big",
  too_small: "too_small",
  invalid_format: "invalid_format",
  not_multiple_of: "not_multiple_of",
  unrecognized_keys: "unrecognized_keys",
  invalid_union: "invalid_union",
  invalid_key: "invalid_key",
  invalid_element: "invalid_element",
  invalid_value: "invalid_value",
  custom: "custom"
};
function setErrorMap(map2) {
  config({
    customError: map2
  });
}
function getErrorMap() {
  return config().customError;
}
var ZodFirstPartyTypeKind;
ZodFirstPartyTypeKind || (ZodFirstPartyTypeKind = {});

// node_modules/zod/v4/classic/iso.js
var iso_exports = {};
__export(iso_exports, {
  ZodISODate: () => ZodISODate,
  ZodISODateTime: () => ZodISODateTime,
  ZodISODuration: () => ZodISODuration,
  ZodISOTime: () => ZodISOTime,
  date: () => date3,
  datetime: () => datetime2,
  duration: () => duration2,
  time: () => time2
});
function datetime2(params) {
  return _isoDateTime(ZodISODateTime, params);
}
function date3(params) {
  return _isoDate(ZodISODate, params);
}
function time2(params) {
  return _isoTime(ZodISOTime, params);
}
function duration2(params) {
  return _isoDuration(ZodISODuration, params);
}

// node_modules/zod/v4/classic/from-json-schema.js
var z = {
  ...schemas_exports2,
  ...checks_exports2,
  iso: iso_exports
}, RECOGNIZED_KEYS = /* @__PURE__ */ new Set([
  // Schema identification
  "$schema",
  "$ref",
  "$defs",
  "definitions",
  // Core schema keywords
  "$id",
  "id",
  "$comment",
  "$anchor",
  "$vocabulary",
  "$dynamicRef",
  "$dynamicAnchor",
  // Type
  "type",
  "enum",
  "const",
  // Composition
  "anyOf",
  "oneOf",
  "allOf",
  "not",
  // Object
  "properties",
  "required",
  "additionalProperties",
  "patternProperties",
  "propertyNames",
  "minProperties",
  "maxProperties",
  // Array
  "items",
  "prefixItems",
  "additionalItems",
  "minItems",
  "maxItems",
  "uniqueItems",
  "contains",
  "minContains",
  "maxContains",
  // String
  "minLength",
  "maxLength",
  "pattern",
  "format",
  // Number
  "minimum",
  "maximum",
  "exclusiveMinimum",
  "exclusiveMaximum",
  "multipleOf",
  // Already handled metadata
  "description",
  "default",
  // Content
  "contentEncoding",
  "contentMediaType",
  "contentSchema",
  // Unsupported (error-throwing)
  "unevaluatedItems",
  "unevaluatedProperties",
  "if",
  "then",
  "else",
  "dependentSchemas",
  "dependentRequired",
  // OpenAPI
  "nullable",
  "readOnly"
]);
function detectVersion(schema, defaultTarget) {
  let $schema = schema.$schema;
  return $schema === "https://json-schema.org/draft/2020-12/schema" ? "draft-2020-12" : $schema === "http://json-schema.org/draft-07/schema#" ? "draft-7" : $schema === "http://json-schema.org/draft-04/schema#" ? "draft-4" : defaultTarget ?? "draft-2020-12";
}
function applyMinItems(items, minItems) {
  return items.map((item3, index) => index < minItems ? item3 : item3.optional());
}
function decodeJSONPointerSegment(segment) {
  return segment.replace(/~1/g, "/").replace(/~0/g, "~");
}
function resolveRef(ref, ctx) {
  if (!ref.startsWith("#"))
    throw new Error("External $ref is not supported, only local refs (#/...) are allowed");
  let path2 = ref.slice(1).split("/").filter(Boolean);
  if (path2.length === 0)
    return ctx.rootSchema;
  let defsKey = ctx.version === "draft-2020-12" ? "$defs" : "definitions";
  if (path2[0] === defsKey) {
    let key = path2[1] === void 0 ? void 0 : decodeJSONPointerSegment(path2[1]);
    if (!key || !ctx.defs[key])
      throw new Error(`Reference not found: ${ref}`);
    return ctx.defs[key];
  }
  throw new Error(`Reference not found: ${ref}`);
}
function checkObjectGuards(objectSchema, guards) {
  return z.transform((value) => value).check((payload) => {
    let value = payload.value;
    if (typeof value != "object" || value === null || Array.isArray(value))
      return;
    let keys = Object.getOwnPropertyNames(value);
    if (guards.minProperties !== void 0 && keys.length < guards.minProperties && payload.issues.push({
      origin: "object",
      code: "too_small",
      minimum: guards.minProperties,
      inclusive: !0,
      message: `Too small: expected object to have >=${guards.minProperties} properties`,
      input: value,
      inst: objectSchema,
      continue: !0
    }), guards.maxProperties !== void 0 && keys.length > guards.maxProperties && payload.issues.push({
      origin: "object",
      code: "too_big",
      maximum: guards.maxProperties,
      inclusive: !0,
      message: `Too big: expected object to have <=${guards.maxProperties} properties`,
      input: value,
      inst: objectSchema,
      continue: !0
    }), guards.keySchema)
      for (let key of keys) {
        let result = guards.keySchema.safeParse(key);
        result.success || payload.issues.push({
          code: "invalid_key",
          origin: "record",
          issues: result.error.issues,
          input: key,
          path: [key],
          continue: !0
        });
      }
  }).pipe(objectSchema);
}
function canonicalKey(value, seen) {
  if (value === null)
    return "z";
  let type = typeof value;
  if (type !== "object") {
    if (type === "number" && Number.isNaN(value))
      return null;
    let raw2 = String(value);
    return `${type[0]}${raw2.length}:${raw2}`;
  }
  if (seen.has(value))
    return null;
  seen.add(value);
  try {
    if (Array.isArray(value)) {
      let parts2 = [];
      for (let item3 of value) {
        let key = canonicalKey(item3, seen);
        if (key === null)
          return null;
        parts2.push(key);
      }
      return `a${parts2.length}:[${parts2.join(",")}]`;
    }
    let keys = Object.keys(value).sort(), parts = [];
    for (let k of keys) {
      let key = canonicalKey(value[k], seen);
      if (key === null)
        return null;
      parts.push(`${k.length}:${k}=${key}`);
    }
    return `o${parts.length}:{${parts.join(",")}}`;
  } finally {
    seen.delete(value);
  }
}
var SCHEMA_KEYWORDS = /* @__PURE__ */ new Set([
  "items",
  "prefixItems",
  "additionalItems",
  "additionalProperties",
  "contains",
  "propertyNames",
  "not",
  "if",
  "then",
  "else",
  "allOf",
  "anyOf",
  "oneOf",
  "unevaluatedItems",
  "unevaluatedProperties",
  "contentSchema"
]), SCHEMA_MAP_KEYWORDS = /* @__PURE__ */ new Set([
  "properties",
  "patternProperties",
  "dependentSchemas",
  "dependencies",
  "$defs",
  "definitions"
]);
function containsRef(value) {
  return typeof value != "object" || value === null ? !1 : Array.isArray(value) ? value.some(containsRef) : typeof value.$ref == "string" ? !0 : Object.entries(value).some(([key, sub]) => SCHEMA_KEYWORDS.has(key) ? containsRef(sub) : !SCHEMA_MAP_KEYWORDS.has(key) || typeof sub != "object" || sub === null ? !1 : Object.values(sub).some(containsRef));
}
function plural(n) {
  return n === 1 ? "element" : "elements";
}
function checkArrayGuards(arraySchema, guards) {
  return z.transform((value) => value).check((payload) => {
    let items = payload.value;
    if (Array.isArray(items)) {
      if (guards.uniqueItems === !0) {
        let firstSeen = /* @__PURE__ */ new Map();
        for (let i = 0; i < items.length; i++) {
          let key = canonicalKey(items[i], /* @__PURE__ */ new Set());
          if (key === null)
            continue;
          let first = firstSeen.get(key);
          if (first === void 0) {
            firstSeen.set(key, i);
            continue;
          }
          payload.issues.push({
            code: "custom",
            message: `Array items must be unique: element at index ${i} duplicates the one at index ${first}`,
            input: items,
            path: [i],
            continue: !0
          });
        }
      }
      if (guards.containsSchema) {
        let minContains = guards.minContains ?? 1, ceiling = guards.maxContains !== void 0 ? guards.maxContains + 1 : Number.POSITIVE_INFINITY, matches2 = 0;
        for (let item3 of items)
          if (guards.containsSchema.safeParse(item3).success && ++matches2 >= ceiling)
            break;
        matches2 < minContains && payload.issues.push({
          code: "custom",
          message: `Array must contain at least ${minContains} matching ${plural(minContains)}; found ${matches2}`,
          input: items,
          continue: !0
        }), guards.maxContains !== void 0 && matches2 > guards.maxContains && payload.issues.push({
          code: "custom",
          message: `Array must contain at most ${guards.maxContains} matching ${plural(guards.maxContains)}`,
          input: items,
          continue: !0
        });
      }
    }
  }).pipe(arraySchema);
}
function getTupleRest(restSchema, ctx) {
  if (restSchema !== !1)
    return restSchema === void 0 || restSchema === !0 ? z.any() : convertSchema(restSchema, ctx);
}
var fullTime = /^(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)$/;
function convertBaseSchema(schema, ctx) {
  if (schema.not !== void 0) {
    if (typeof schema.not == "object" && Object.keys(schema.not).length === 0)
      return z.never();
    throw new Error("not is not supported in Zod (except { not: {} } for never)");
  }
  if (schema.unevaluatedItems !== void 0)
    throw new Error("unevaluatedItems is not supported");
  if (schema.unevaluatedProperties !== void 0)
    throw new Error("unevaluatedProperties is not supported");
  if (schema.if !== void 0 || schema.then !== void 0 || schema.else !== void 0)
    throw new Error("Conditional schemas (if/then/else) are not supported");
  if (schema.dependentSchemas !== void 0 || schema.dependentRequired !== void 0)
    throw new Error("dependentSchemas and dependentRequired are not supported");
  if (schema.$ref) {
    let refPath = schema.$ref;
    if (ctx.refs.has(refPath))
      return ctx.refs.get(refPath);
    if (ctx.processing.has(refPath))
      return z.lazy(() => {
        if (!ctx.refs.has(refPath))
          throw new Error(`Circular reference not resolved: ${refPath}`);
        return ctx.refs.get(refPath);
      });
    ctx.processing.add(refPath);
    let resolved = resolveRef(refPath, ctx), zodSchema2 = convertSchema(resolved, ctx);
    return ctx.refs.set(refPath, zodSchema2), ctx.processing.delete(refPath), zodSchema2;
  }
  if (schema.enum !== void 0) {
    let enumValues = schema.enum;
    if (ctx.version === "openapi-3.0" && schema.nullable === !0 && enumValues.length === 1 && enumValues[0] === null)
      return z.null();
    if (enumValues.length === 0)
      return z.never();
    if (enumValues.length === 1)
      return z.literal(enumValues[0]);
    if (enumValues.every((v) => typeof v == "string"))
      return z.enum(enumValues);
    let literalSchemas = enumValues.map((v) => z.literal(v));
    return literalSchemas.length < 2 ? literalSchemas[0] : z.union([literalSchemas[0], literalSchemas[1], ...literalSchemas.slice(2)]);
  }
  if (schema.const !== void 0)
    return z.literal(schema.const);
  let type = schema.type;
  if (Array.isArray(type)) {
    let typeSchemas = type.map((t) => {
      let typeSchema = { ...schema, type: t };
      return convertBaseSchema(typeSchema, ctx);
    });
    return typeSchemas.length === 0 ? z.never() : typeSchemas.length === 1 ? typeSchemas[0] : z.union(typeSchemas);
  }
  if (!type)
    return z.any();
  let zodSchema;
  switch (type) {
    case "string": {
      let stringSchema = z.string();
      if (schema.format) {
        let format = schema.format;
        format === "email" ? stringSchema = stringSchema.check(z.email()) : format === "uri" || format === "uri-reference" ? stringSchema = stringSchema.check(z.url()) : format === "uuid" || format === "guid" ? stringSchema = stringSchema.check(z.uuid()) : format === "date-time" ? stringSchema = stringSchema.check(z.iso.datetime({ offset: !0 })) : format === "date" ? stringSchema = stringSchema.check(z.iso.date()) : format === "time" ? stringSchema = stringSchema.check(z.regex(fullTime)) : format === "duration" ? stringSchema = stringSchema.check(z.iso.duration()) : format === "hostname" ? stringSchema = stringSchema.check(z.hostname()) : format === "ipv4" ? stringSchema = stringSchema.check(z.ipv4()) : format === "ipv6" ? stringSchema = stringSchema.check(z.ipv6()) : format === "mac" ? stringSchema = stringSchema.check(z.mac()) : format === "cidr" ? stringSchema = stringSchema.check(z.cidrv4()) : format === "cidr-v6" ? stringSchema = stringSchema.check(z.cidrv6()) : format === "base64" ? stringSchema = stringSchema.check(z.base64()) : format === "base64url" ? stringSchema = stringSchema.check(z.base64url()) : format === "e164" ? stringSchema = stringSchema.check(z.e164()) : format === "credit_card" ? stringSchema = stringSchema.check(z.creditCard()) : format === "iban" ? stringSchema = stringSchema.check(z.iban()) : format === "jwt" ? stringSchema = stringSchema.check(z.jwt()) : format === "emoji" ? stringSchema = stringSchema.check(z.emoji()) : format === "nanoid" ? stringSchema = stringSchema.check(z.nanoid()) : format === "cuid" ? stringSchema = stringSchema.check(z.cuid()) : format === "cuid2" ? stringSchema = stringSchema.check(z.cuid2()) : format === "ulid" ? stringSchema = stringSchema.check(z.ulid()) : format === "xid" ? stringSchema = stringSchema.check(z.xid()) : format === "ksuid" && (stringSchema = stringSchema.check(z.ksuid()));
      }
      typeof schema.minLength == "number" && (stringSchema = stringSchema.min(schema.minLength)), typeof schema.maxLength == "number" && (stringSchema = stringSchema.max(schema.maxLength)), schema.pattern && (stringSchema = stringSchema.regex(new RegExp(schema.pattern))), zodSchema = stringSchema;
      break;
    }
    case "number":
    case "integer": {
      let numberSchema = type === "integer" ? z.number().int() : z.number();
      typeof schema.minimum == "number" && schema.exclusiveMinimum !== !0 && (numberSchema = numberSchema.min(schema.minimum)), typeof schema.maximum == "number" && schema.exclusiveMaximum !== !0 && (numberSchema = numberSchema.max(schema.maximum)), typeof schema.exclusiveMinimum == "number" ? numberSchema = numberSchema.gt(schema.exclusiveMinimum) : schema.exclusiveMinimum === !0 && typeof schema.minimum == "number" && (numberSchema = numberSchema.gt(schema.minimum)), typeof schema.exclusiveMaximum == "number" ? numberSchema = numberSchema.lt(schema.exclusiveMaximum) : schema.exclusiveMaximum === !0 && typeof schema.maximum == "number" && (numberSchema = numberSchema.lt(schema.maximum)), typeof schema.multipleOf == "number" && (numberSchema = numberSchema.multipleOf(schema.multipleOf)), zodSchema = numberSchema;
      break;
    }
    case "boolean": {
      zodSchema = z.boolean();
      break;
    }
    case "null": {
      zodSchema = z.null();
      break;
    }
    case "object": {
      let shape = {}, properties = schema.properties || {}, requiredSet = new Set(schema.required || []), additionalSchema = typeof schema.additionalProperties == "object" ? convertSchema(schema.additionalProperties, ctx) : void 0;
      for (let [key, propSchema] of Object.entries(properties)) {
        let propZodSchema = convertSchema(propSchema, ctx);
        assignProp(shape, key, requiredSet.has(key) ? propZodSchema : propZodSchema.optional());
      }
      if (schema.patternProperties) {
        let patternProps = schema.patternProperties, patternKeys = Object.keys(patternProps), looseRecords = [];
        for (let pattern of patternKeys) {
          let patternValue = convertSchema(patternProps[pattern], ctx), keySchema = z.string().regex(new RegExp(pattern));
          looseRecords.push(z.looseRecord(keySchema, patternValue));
        }
        let schemasToIntersect = [];
        if (Object.keys(shape).length > 0 && schemasToIntersect.push(z.object(shape).passthrough()), schemasToIntersect.push(...looseRecords), schemasToIntersect.length === 0)
          zodSchema = z.object({}).passthrough();
        else if (schemasToIntersect.length === 1)
          zodSchema = schemasToIntersect[0];
        else {
          let result = z.intersection(schemasToIntersect[0], schemasToIntersect[1]);
          for (let i = 2; i < schemasToIntersect.length; i++)
            result = z.intersection(result, schemasToIntersect[i]);
          zodSchema = result;
        }
        if (schema.additionalProperties === !1) {
          let propertyKeys = Object.keys(shape), patterns = patternKeys.map((p) => new RegExp(p)), basePatternSchema = zodSchema;
          zodSchema = zodSchema.check((payload) => {
            if (!isPlainObject(payload.value))
              return;
            let unrecognized = [];
            for (let key of Object.keys(payload.value))
              propertyKeys.includes(key) || patterns.some((regex) => regex.test(key)) || unrecognized.push(key);
            unrecognized.length && payload.issues.push({
              code: "unrecognized_keys",
              keys: unrecognized,
              input: payload.value,
              inst: basePatternSchema
            });
          });
        }
      } else {
        let objectSchema = z.object(shape);
        schema.additionalProperties === !1 ? zodSchema = objectSchema.strict() : additionalSchema ? zodSchema = objectSchema.catchall(additionalSchema) : zodSchema = objectSchema.passthrough();
      }
      let hasKeyGuard = schema.propertyNames !== void 0 && schema.propertyNames !== !0, minProperties = typeof schema.minProperties == "number" ? schema.minProperties : void 0, maxProperties = typeof schema.maxProperties == "number" ? schema.maxProperties : void 0;
      if (hasKeyGuard || minProperties !== void 0 || maxProperties !== void 0) {
        let keySchema;
        if (hasKeyGuard) {
          let keyJSONSchema = typeof schema.propertyNames == "object" && schema.propertyNames.type === void 0 ? { type: "string", ...schema.propertyNames } : schema.propertyNames;
          keySchema = convertSchema(keyJSONSchema, ctx);
        }
        zodSchema = checkObjectGuards(zodSchema, { keySchema, minProperties, maxProperties });
      }
      break;
    }
    case "array": {
      let prefixItems = schema.prefixItems, items = schema.items;
      if (prefixItems && Array.isArray(prefixItems)) {
        let minItems = typeof schema.minItems == "number" ? schema.minItems : 0, tupleItems = prefixItems.map((item3) => convertSchema(item3, ctx)), positionalItems = applyMinItems(tupleItems, minItems), rest = Array.isArray(items) ? void 0 : getTupleRest(items, ctx), tupleSchema = z.tuple(positionalItems);
        zodSchema = rest ? tupleSchema.rest(rest) : tupleSchema, typeof schema.minItems == "number" && (zodSchema = zodSchema.check(z.minLength(schema.minItems))), typeof schema.maxItems == "number" && (zodSchema = zodSchema.check(z.maxLength(schema.maxItems)));
      } else if (Array.isArray(items)) {
        let minItems = typeof schema.minItems == "number" ? schema.minItems : 0, tupleItems = items.map((item3) => convertSchema(item3, ctx)), positionalItems = applyMinItems(tupleItems, minItems), rest = getTupleRest(schema.additionalItems, ctx), tupleSchema = z.tuple(positionalItems);
        zodSchema = rest ? tupleSchema.rest(rest) : tupleSchema, typeof schema.minItems == "number" && (zodSchema = zodSchema.check(z.minLength(schema.minItems))), typeof schema.maxItems == "number" && (zodSchema = zodSchema.check(z.maxLength(schema.maxItems)));
      } else if (items !== void 0) {
        let element = convertSchema(items, ctx), arraySchema = z.array(element);
        typeof schema.minItems == "number" && (arraySchema = arraySchema.min(schema.minItems)), typeof schema.maxItems == "number" && (arraySchema = arraySchema.max(schema.maxItems)), zodSchema = arraySchema;
      } else
        zodSchema = z.array(z.any());
      (schema.uniqueItems === !0 || schema.contains !== void 0) && (zodSchema = checkArrayGuards(zodSchema, {
        uniqueItems: schema.uniqueItems === !0,
        containsSchema: schema.contains !== void 0 ? convertSchema(schema.contains, ctx) : void 0,
        minContains: typeof schema.minContains == "number" ? schema.minContains : void 0,
        maxContains: typeof schema.maxContains == "number" ? schema.maxContains : void 0
      }));
      break;
    }
    default:
      throw new Error(`Unsupported type: ${type}`);
  }
  return zodSchema;
}
function convertSchema(schema, ctx) {
  if (typeof schema == "boolean")
    return schema ? z.any() : z.never();
  let baseSchema = convertBaseSchema(schema, ctx), hasExplicitType = schema.type || schema.enum !== void 0 || schema.const !== void 0;
  if (schema.anyOf && Array.isArray(schema.anyOf)) {
    let options = schema.anyOf.map((s) => convertSchema(s, ctx)), anyOfUnion = z.union(options);
    baseSchema = hasExplicitType ? z.intersection(baseSchema, anyOfUnion) : anyOfUnion;
  }
  if (schema.oneOf && Array.isArray(schema.oneOf)) {
    let options = schema.oneOf.map((s) => convertSchema(s, ctx)), oneOfUnion = z.xor(options);
    baseSchema = hasExplicitType ? z.intersection(baseSchema, oneOfUnion) : oneOfUnion;
  }
  if (schema.allOf && Array.isArray(schema.allOf))
    if (schema.allOf.length === 0)
      baseSchema = hasExplicitType ? baseSchema : z.any();
    else {
      let result = hasExplicitType ? baseSchema : convertSchema(schema.allOf[0], ctx), startIdx = hasExplicitType ? 0 : 1;
      for (let i = startIdx; i < schema.allOf.length; i++)
        result = z.intersection(result, convertSchema(schema.allOf[i], ctx));
      baseSchema = result;
    }
  schema.nullable === !0 && ctx.version === "openapi-3.0" && (baseSchema = z.nullable(baseSchema)), schema.readOnly === !0 && (baseSchema = z.readonly(baseSchema)), schema.default !== void 0 && (baseSchema = baseSchema.default(schema.default));
  let extraMeta = {}, coreMetadataKeys = ["$id", "id", "$comment", "$anchor", "$vocabulary", "$dynamicRef", "$dynamicAnchor"];
  for (let key of coreMetadataKeys)
    key in schema && (extraMeta[key] = schema[key]);
  let contentMetadataKeys = ["contentEncoding", "contentMediaType", "contentSchema"];
  for (let key of contentMetadataKeys)
    key in schema && (extraMeta[key] = schema[key]);
  if (schema.type === "object" && schema.$ref === void 0) {
    schema.propertyNames !== void 0 && !containsRef(schema.propertyNames) && (extraMeta.propertyNames = schema.propertyNames);
    for (let key of ["minProperties", "maxProperties"])
      schema[key] !== void 0 && (extraMeta[key] = schema[key]);
  }
  if (schema.type === "array" && schema.$ref === void 0) {
    schema.contains !== void 0 && !containsRef(schema.contains) && (extraMeta.contains = schema.contains);
    for (let key of ["uniqueItems", "minContains", "maxContains"])
      schema[key] !== void 0 && (extraMeta[key] = schema[key]);
  }
  for (let key of Object.keys(schema))
    RECOGNIZED_KEYS.has(key) || assignProp(extraMeta, key, schema[key]);
  return Object.keys(extraMeta).length > 0 && ctx.registry.add(baseSchema, extraMeta), schema.description && (baseSchema = baseSchema.describe(schema.description)), baseSchema;
}
function fromJSONSchema(schema, params) {
  if (typeof schema == "boolean")
    return schema ? z.any() : z.never();
  let normalized;
  try {
    normalized = JSON.parse(JSON.stringify(schema));
  } catch {
    throw new Error("fromJSONSchema input is not valid JSON (possibly cyclic); use $defs/$ref for recursive schemas");
  }
  let version2 = detectVersion(normalized, params?.defaultTarget), defs = normalized.$defs || normalized.definitions || {}, ctx = {
    version: version2,
    defs,
    refs: /* @__PURE__ */ new Map(),
    processing: /* @__PURE__ */ new Set(),
    rootSchema: normalized,
    registry: params?.registry ?? globalRegistry
  };
  return convertSchema(normalized, ctx);
}

// node_modules/zod/v4/core/visit.js
var RESOLVING = Symbol("z.visit/resolving");
function visit(schema, fnOrHandlers) {
  let fn = typeof fnOrHandlers == "function" ? fnOrHandlers : (node2, rewritten) => {
    let h = fnOrHandlers[node2._zod.def.type];
    return h ? h(node2, rewritten) : node2;
  }, cache2 = /* @__PURE__ */ new Map();
  function run(s) {
    let cached2 = cache2.get(s);
    if (cached2 === RESOLVING)
      return new $ZodLazy({
        type: "lazy",
        getter: () => cache2.get(s)
      });
    if (cached2 !== void 0)
      return cached2;
    cache2.set(s, RESOLVING);
    let inner = mapInner(s), mapped = fn(inner, inner !== s);
    return cache2.set(s, mapped), mapped;
  }
  function mapInner(s) {
    let def = s._zod.def, kind = def.type;
    switch (kind) {
      case "object": {
        let oldShape = def.shape, keys = Object.keys(oldShape), changed = !1, newShape = {};
        for (let k of keys) {
          let mapped = run(oldShape[k]);
          mapped !== oldShape[k] && (changed = !0), newShape[k] = mapped;
        }
        let newCatchall = def.catchall;
        return def.catchall && (newCatchall = run(def.catchall), newCatchall !== def.catchall && (changed = !0)), changed ? clone(s, { ...def, shape: newShape, catchall: newCatchall }) : s;
      }
      case "array": {
        let mapped = run(def.element);
        return mapped === def.element ? s : clone(s, { ...def, element: mapped });
      }
      case "tuple": {
        let oldItems = def.items, changed = !1, newItems = [];
        for (let item3 of oldItems) {
          let mapped = run(item3);
          mapped !== item3 && (changed = !0), newItems.push(mapped);
        }
        let newRest = def.rest;
        return def.rest && (newRest = run(def.rest), newRest !== def.rest && (changed = !0)), changed ? clone(s, { ...def, items: newItems, rest: newRest }) : s;
      }
      case "record":
      case "map": {
        let newKey = run(def.keyType), newVal = run(def.valueType);
        return newKey === def.keyType && newVal === def.valueType ? s : clone(s, { ...def, keyType: newKey, valueType: newVal });
      }
      case "set": {
        let newVal = run(def.valueType);
        return newVal === def.valueType ? s : clone(s, { ...def, valueType: newVal });
      }
      case "union": {
        let oldOptions = def.options, changed = !1, newOptions = [];
        for (let opt of oldOptions) {
          let mapped = run(opt);
          mapped !== opt && (changed = !0), newOptions.push(mapped);
        }
        return changed ? clone(s, { ...def, options: newOptions }) : s;
      }
      case "intersection": {
        let newLeft = run(def.left), newRight = run(def.right);
        return newLeft === def.left && newRight === def.right ? s : clone(s, { ...def, left: newLeft, right: newRight });
      }
      case "optional":
      case "nullable":
      case "default":
      case "prefault":
      case "catch":
      case "readonly":
      case "nonoptional":
      case "promise":
      case "success": {
        let newInner = run(def.innerType);
        return newInner === def.innerType ? s : clone(s, { ...def, innerType: newInner });
      }
      case "pipe": {
        let newIn = run(def.in), newOut = run(def.out);
        return newIn === def.in && newOut === def.out ? s : clone(s, { ...def, in: newIn, out: newOut });
      }
      case "function": {
        let newInput = run(def.input), newOutput = run(def.output);
        return newInput === def.input && newOutput === def.output ? s : clone(s, { ...def, input: newInput, output: newOutput });
      }
      case "lazy": {
        let original = def.getter, { _cachedInner, ...rest } = def;
        return clone(s, { ...rest, getter: () => run(original()) });
      }
      // A leaf by choice: `parts` are regex fragments, not data positions.
      case "template_literal":
      // Leaves.
      case "string":
      case "number":
      case "int":
      case "boolean":
      case "bigint":
      case "symbol":
      case "undefined":
      case "null":
      case "void":
      case "never":
      case "any":
      case "unknown":
      case "date":
      case "nan":
      case "enum":
      case "literal":
      case "file":
      case "transform":
      case "custom":
        return s;
      default:
        return s;
    }
  }
  return run(schema);
}

// node_modules/zod/v4/classic/deep-partial.js
function deepPartial(schema) {
  return visit(schema, {
    object: (s) => s.partial(),
    // Every partialed option now admits `undefined`, which the constructor rejects as a duplicate.
    union: (s) => {
      let def = s._zod.def;
      return def.discriminator === void 0 ? s : union(def.options);
    }
  });
}

// node_modules/zod/v4/classic/in-out.js
function withChecks(side, checks2) {
  if (!checks2?.length)
    return side;
  let def = side._zod.def;
  return clone(side, mergeDefs(def, { checks: [...def.checks ?? [], ...checks2] }), { parent: !0 });
}
function outSide(def) {
  return withChecks(def.out, def.checks);
}
function inSide(def) {
  return def.in._zod.traits.has("$ZodTransform") ? outSide(def) : def.in;
}
function input(schema) {
  return visit(schema, {
    pipe: (s) => inSide(s._zod.def),
    // A default value belongs to the output side, so a rewritten inner type leaves it stranded. `.default()` widens the declared input type with `undefined`, and `optional` is what carries that across.
    default: (s, rewritten) => rewritten ? optional(s._zod.def.innerType) : s,
    // A catch value is output-side too, but `.catch()` leaves the declared input type alone, so the inner schema stands on its own.
    catch: (s, rewritten) => rewritten ? s._zod.def.innerType : s
  });
}
function output(schema) {
  return visit(schema, {
    pipe: (s) => outSide(s._zod.def),
    // A prefault value is fed through the schema, which makes it input-side, so a rewritten inner type leaves it stranded.
    prefault: (s, rewritten) => rewritten ? s._zod.def.innerType : s
  });
}

// node_modules/zod/v4/classic/coerce.js
var coerce_exports = {};
__export(coerce_exports, {
  bigint: () => bigint3,
  boolean: () => boolean3,
  date: () => date4,
  number: () => number3,
  string: () => string3
});
function string3(params) {
  return _coercedString(ZodString, params);
}
function number3(params) {
  return _coercedNumber(ZodNumber, params);
}
function boolean3(params) {
  return _coercedBoolean(ZodBoolean, params);
}
function bigint3(params) {
  return _coercedBigint(ZodBigInt, params);
}
function date4(params) {
  return _coercedDate(ZodDate, params);
}

// src/host/skill/actions.ts
import { join as join9 } from "node:path";

// src/host/workspace/files.ts
import { randomUUID } from "node:crypto";
import { lstat, mkdir, readFile, readdir, rename, unlink, writeFile } from "node:fs/promises";
import { join } from "node:path";

// src/shared/path.ts
var validPart = (part2) => !!part2 && !part2.startsWith(".") && part2 !== "node_modules" && !/[\\/:\x00-\x1f]/.test(part2), under = (path2, parent) => path2 === parent || path2.startsWith(parent + "/");
var leaf = (path2) => path2.split("/").at(-1) ?? "", joinPath = (folder2, name4) => folder2 ? `${folder2}/${name4}` : name4, editable = /\.(?:[cm]?[jt]s|tsx|jsx|json|md|txt|ya?ml|css)$/i;

// src/host/workspace/files.ts
var maxBytes = 1024 * 1024;
async function replace(path2, data) {
  let tmp = `${path2}.${randomUUID()}.tmp`;
  await writeFile(tmp, data, { flag: "wx", mode: 384 });
  try {
    await rename(tmp, path2);
  } catch (error62) {
    throw await unlink(tmp).catch(() => {
    }), error62;
  }
}
async function directory(path2, create = !1) {
  if (create && await mkdir(path2, { recursive: !0, mode: 448 }), !(await lstat(path2)).isDirectory()) throw Error("工作区目录无效，不支持符号链接");
  return path2;
}
async function listFiles(root) {
  let result = [], visit2 = async (dir, prefix) => {
    let items = await readdir(dir, { withFileTypes: !0 });
    items.sort((a, b) => Number(b.isDirectory()) - Number(a.isDirectory()) || a.name.localeCompare(b.name));
    for (let item3 of items) {
      if (!validPart(item3.name) || item3.isSymbolicLink()) continue;
      let path2 = prefix + item3.name;
      if (result.length >= 3e3) throw Error("项目文件过多，最多显示 3000 个条目");
      item3.isDirectory() ? (result.push({ path: path2, directory: !0 }), await visit2(await directory(join(dir, item3.name)), path2 + "/")) : item3.isFile() && editable.test(path2) && result.push({ path: path2, directory: !1 });
    }
  };
  return await visit2(root, ""), result;
}
async function resolveFile(root, path2, creating = !1) {
  let parts = path2.split("/");
  if (!editable.test(path2) || !parts.every(validPart)) throw Error("无效的工作区路径");
  let dir = root;
  for (let name4 of parts.slice(0, -1)) dir = await directory(join(dir, name4), creating);
  let absolute = join(dir, parts[parts.length - 1]);
  if (!creating) {
    let info = await lstat(absolute);
    if (!info.isFile() || info.nlink !== 1 || info.size > maxBytes) throw Error("仅支持 1 MB 以内的常规文本文件");
  }
  return absolute;
}
async function readText(absolute) {
  return new TextDecoder("utf-8", { fatal: !0, ignoreBOM: !0 }).decode(await readFile(absolute));
}

// src/shared/events.ts
function spec(label, fields, scope, depth, action, message2) {
  return { label, fields, scope, depth, action, message: message2 };
}
var events = {
  "command.invoked": spec("脚本命令执行", "commandId:string; name:string; rawInput:string; text:string; attachmentCount:number", "session", "base", "command", !1),
  "command.started": spec("原生命令开始", "commandId:string; name:string", "session", "base", "observe", !1),
  "command.finished": spec("原生命令完成", "commandId:string; status:string; durationMs:number", "session", "base", "observe", !1),
  "command.failed": spec("原生命令失败", "commandId:string; errorCode:string; message:string", "session", "base", "observe", !1),
  "project.opened": spec("项目打开", "projectId:string; name:string", "project", "base", "observe", !1),
  "project.closed": spec("项目关闭", "projectId:string", "closed", "base", "observe", !1),
  "project.renamed": spec("项目改名", "projectId:string; name:string", "project", "base", "observe", !1),
  "project.sessionAdded": spec("会话加入项目", "projectId:string; sessionId:string", "member", "base", "observe", !1),
  "project.sessionRemoved": spec("会话移出项目", "projectId:string; sessionId:string", "member", "base", "observe", !1),
  "input.enter": spec("用户输入回车", "text:string; mode:Mode; attachmentCount:number", "session", "base", "edit", !1),
  "input.sendClicked": spec("点击发送", "text:string; mode:Mode; attachmentCount:number", "session", "base", "observe", !1),
  "input.beforeSubmit": spec("普通输入提交前", 'text:string; mode:Mode; attachmentCount:number; source:"enter"|"button"; submissionId:string', "session", "base", "edit", !1),
  "prompt.beforeSend": spec("提示词发送前", "messageId:string; turn:number; step:number; text:string", "session", "step", "edit", !0),
  "prompt.afterSend": spec("提示词发送后", "messageId:string; turn:number; step:number; text:string", "session", "step", "observe", !0),
  "inbox.inserted": spec("消息入队", "messageId:string; queue:Mode; position:number", "session", "base", "observe", !1),
  "inbox.claimed": spec("消息出队", "messageId:string; turn:number", "session", "turn", "observe", !1),
  "inbox.discarded": spec("移除排队消息", "messageId:string", "session", "base", "observe", !1),
  "agent.created": spec("代理创建", "agentId:string; source:string", "session", "base", "observe", !1),
  "agent.disposed": spec("代理释放", "agentId:string", "session", "base", "observe", !1),
  "agent.statusChanged": spec("代理状态变化", "agentId:string; status:string", "session", "base", "observe", !1),
  "agent.turnStopping": spec("轮次准备结束", "turn:number", "session", "turn", "observe", !1),
  "agent.error": spec("代理错误", "turn:number; step:number; message:string", "session", "step", "observe", !1),
  "turn.started": spec("轮次开始", "turn:number", "session", "turn", "observe", !1),
  "turn.completed": spec("轮次正常结束", "turn:number; reason:string; stepCount:number", "session", "turn", "observe", !1),
  "turn.cancelled": spec("轮次已取消", "turn:number; reason:string; stepCount:number", "session", "turn", "observe", !1),
  "turn.blocked": spec("轮次被阻止", "turn:number; reason:string; stepCount:number", "session", "turn", "observe", !1),
  "turn.failed": spec("轮次失败", "turn:number; reason:string; stepCount:number", "session", "turn", "observe", !1),
  "turn.limitReached": spec("轮次达到令牌上限", "turn:number; reason:string; stepCount:number", "session", "turn", "observe", !1),
  "turn.interrupted": spec("轮次中断", "turn:number; reason:string; stepCount:number", "session", "turn", "observe", !1),
  "step.proposed": spec("步骤提案", "turn:number; step:number; messageIds:readonly string[]", "session", "step", "observe", !1),
  "step.started": spec("步骤开始", "turn:number; step:number", "session", "step", "observe", !1),
  "step.ended": spec("步骤结束", "turn:number; step:number; durationMs:number", "session", "step", "observe", !1),
  "message.userCommitted": spec("用户消息写入", "messageId:string; text:string; attachmentIds:readonly string[]", "session", "base", "observe", !0),
  "message.assistantCommitted": spec("助手消息写入", "turn:number; step:number; messageId:string; text:string; interrupted:boolean", "session", "step", "observe", !0),
  "message.toolCommitted": spec("工具消息写入", "turn:number; step:number; messageId:string; callId:string; isError:boolean", "session", "step", "observe", !1),
  "message.systemChanged": spec("系统消息更新", "turn:number; step:number; messageId:string", "session", "step", "observe", !1),
  "message.developerChanged": spec("开发者消息更新", "turn:number; step:number; messageId:string", "session", "step", "observe", !1),
  "assistant.attemptRecorded": spec("模型尝试写入", "turn:number; step:number; seq:number", "session", "step", "observe", !1),
  "assistant.textCompleted": spec("助手文本完成", "turn:number; step:number; messageId:string; text:string", "session", "step", "observe", !0),
  "assistant.interrupted": spec("助手输出中断", "turn:number; step:number; messageId:string; text:string", "session", "step", "observe", !0),
  "assistant.toolCallsReady": spec("工具调用已生成", "turn:number; step:number; messageId:string; callIds:readonly string[]; names:readonly string[]", "session", "step", "observe", !1),
  "assistant.firstText": spec("首次输出文本", "turn:number; step:number; attemptId:string; delta:string", "session", "attempt", "observe", !1),
  "tool.requested": spec("模型请求工具", "turn:number; step:number; callId:string; name:string", "session", "step", "observe", !1),
  "tool.settled": spec("工具调用结算", "turn:number; step:number; callId:string; isError:boolean", "session", "step", "observe", !1),
  "tool.groupEnded": spec("本步工具调用完成", "turn:number; step:number; callIds:readonly string[]; failedIds:readonly string[]", "session", "step", "observe", !1),
  "request.headerChanged": spec("请求头更新", "turn:number; step:number; reason:string; startsSeries:boolean", "session", "step", "observe", !1),
  "request.contextChanged": spec("请求路由更新", "turn:number; step:number; provider:string; model:string; contextLimit?:number", "session", "step", "observe", !1),
  "model.capacityChanged": spec("模型容量变化", "oldLimit:number; newLimit:number", "session", "base", "observe", !1),
  "usage.requestRecorded": spec("单次请求用量（含重试与压缩，按请求标识去重）", 'requestId:string; kind:"normal"|"retry"|"compaction"; provider:string|null; model:string|null; usage:Usage', "session", "base", "observe", !1),
  "usage.compactionRecorded": spec("压缩请求用量结算（不并入步骤统计）", "requestId:string; compactionId:string; provider:string|null; model:string|null; usage:Usage; beforeTokens:number|null; afterTokens:number|null", "session", "base", "observe", !1),
  "compaction.started": spec("开始压缩上下文", "compactionId:string", "session", "base", "observe", !1),
  "compaction.completed": spec("压缩已完成", "compactionId:string", "session", "base", "observe", !1),
  "compaction.failed": spec("压缩失败", "compactionId:string; error:string", "session", "base", "observe", !1),
  "compaction.cancelled": spec("压缩已取消", "compactionId:string; error:string", "session", "base", "observe", !1),
  "usage.stepRecorded": spec("步骤用量结算", "turn:number; step:number; usage:Usage", "session", "step", "observe", !1),
  "usage.turnSummed": spec("轮次用量汇总", "turn:number; usage:Usage; partial:boolean", "session", "turn", "observe", !1),
  "stream.started": spec("模型流开始", "turn:number; step:number; attemptId:string", "session", "attempt", "observe", !1),
  "stream.blockOpened": spec("模型流内容块开始", "turn:number; step:number; attemptId:string; index:number; blockType:string", "session", "attempt", "observe", !1),
  "stream.blockClosed": spec("模型流内容块结束", "turn:number; step:number; attemptId:string; index:number; blockType:string", "session", "attempt", "observe", !1),
  "stream.textDelta": spec("模型流文本增量", "turn:number; step:number; attemptId:string; index:number; seq:number; delta:string", "session", "attempt", "observe", !1),
  "stream.toolArgsDelta": spec("模型流工具参数增量", "turn:number; step:number; attemptId:string; index:number; callId:string; bytes:number", "session", "attempt", "observe", !1),
  "stream.usage": spec("模型流用量更新", "turn:number; step:number; attemptId:string; usage:Usage", "session", "attempt", "observe", !1),
  "stream.finish": spec("模型流输出结束", "turn:number; step:number; attemptId:string; reason:string", "session", "attempt", "observe", !1),
  "stream.committed": spec("模型流持久化完成", "turn:number; step:number; attemptId:string; eventType:string; seq:number", "session", "attempt", "observe", !1),
  "stream.abandoned": spec("模型流放弃写入", "turn:number; step:number; attemptId:string", "session", "attempt", "observe", !1),
  "workspace.created": spec("脚本工作区创建", "workspaceId:string; name:string", "workspace", "base", "observe", !1),
  "workspace.renamed": spec("脚本工作区改名", "workspaceId:string; name:string; previous:string", "workspace", "base", "observe", !1),
  "workspace.enabled": spec("脚本工作区开启", "workspaceId:string; name:string", "workspace", "base", "observe", !1),
  "workspace.disabled": spec("脚本工作区关闭", "workspaceId:string; name:string", "workspace", "base", "observe", !1),
  "hook.bound": spec("脚本绑定", "workspaceId:string; hookId:string; eventType:string; entry:string", "workspace", "base", "observe", !1),
  "hook.unbound": spec("脚本解绑", "workspaceId:string; hookId:string; eventType:string; entry:string", "workspace", "base", "observe", !1),
  "hook.manuallyEnabled": spec("脚本启用", "workspaceId:string; hookId:string; eventType:string; entry:string", "workspace", "base", "observe", !1),
  "hook.manuallyDisabled": spec("脚本停用", "workspaceId:string; hookId:string; eventType:string; entry:string", "workspace", "base", "observe", !1),
  "editor.saved": spec("保存脚本文件", "workspaceId:string; path:string; revision:string; previousRevision:string", "workspace", "base", "observe", !1)
}, eventNames = Object.keys(events);
var writable = (key) => events[key].action === "edit", canSubmit = (key) => events[key].action !== "observe", workspaceEvent = (key) => events[key].scope === "workspace", hasSessionId = (key) => ["session", "member"].includes(events[key].scope);

// src/shared/protocol.ts
var plugin = "dsh-plugin-event-scripts", endpoint = "/api/" + plugin, notice = external_exports.object({
  level: external_exports.enum(["info", "success", "warning", "error"]),
  text: external_exports.string().min(1).max(500),
  holdMs: external_exports.number().min(500).max(1e4).optional()
}), delivery = notice.extend({ sessionId: external_exports.string().nullable(), script: external_exports.literal(!0).optional() }), id = external_exports.uuid(), name = external_exports.string().trim().min(1, "名称不能为空").max(80, "名称最多 80 个字符").regex(/^[^\x00-\x1f]+$/, "名称中不能包含控制字符"), event = external_exports.enum(eventNames), logLevel = external_exports.enum(["info", "warn", "error"]), logLimit = 5e3, logRecord = external_exports.object({
  repeats: external_exports.int().optional(),
  seq: external_exports.int().positive(),
  time: external_exports.number(),
  level: logLevel,
  text: external_exports.string().max(4096),
  workspaceId: id,
  workspace: name,
  hookId: id,
  hook: name,
  entry: external_exports.string(),
  event,
  sessionId: external_exports.string().optional(),
  source: external_exports.enum(["script", "runtime", "compile"])
}), logFrame = external_exports.object({ limit: external_exports.number().optional(), overflow: external_exports.number().optional(), reset: external_exports.boolean(), records: external_exports.array(logRecord).max(logLimit) }), filename = external_exports.string().trim().transform((s) => s.replace(/\.ts$/i, "")).pipe(
  external_exports.string().max(80, "文件名最多 80 个字符").regex(/^[\p{L}\p{N}_-][\p{L}\p{N}_.-]*$/u, "文件名仅支持文字、数字、下划线、短横线和非首位的点号").refine((s) => !/\.(?:d|ts)?$/i.test(s) && !/^(con|prn|aux|nul|com\d|lpt\d)(\.|$)/i.test(s), "文件名不可用")
), entryFor = (stem) => `src/hooks/${stem}.ts`, path = external_exports.string().min(1).max(800), folder = external_exports.string().max(800), item = external_exports.object({ id, path, directory: external_exports.boolean() }), fileAction = external_exports.discriminatedUnion("kind", [
  external_exports.object({ kind: external_exports.literal("new"), id, folder, name: external_exports.string().trim().min(1).max(180), directory: external_exports.boolean() }),
  item.extend({ kind: external_exports.literal("delete") }),
  item.extend({ kind: external_exports.enum(["copy", "move"]), to: id, folder })
]), isEntry = (value) => /\.m?ts$/.test(value) && !/\.d\.m?ts$/i.test(value) && value.split("/").every(validPart), entry = path.refine(isEntry, "请选择工作区内的 TypeScript 脚本"), commandName = external_exports.string().trim().regex(/^[a-z][a-z0-9_-]{0,47}$/, "命令名称仅支持小写字母、数字、短横线和下划线").optional(), rules = external_exports.object({
  sessions: external_exports.array(external_exports.string()),
  projects: external_exports.array(external_exports.string()),
  models: external_exports.array(external_exports.string()),
  providers: external_exports.array(external_exports.string()),
  presets: external_exports.array(external_exports.string()),
  excludeAgents: external_exports.boolean(),
  humanOnly: external_exports.boolean(),
  failLimit: external_exports.int().min(0).max(100)
}), values = external_exports.record(external_exports.string().regex(/^[a-z][a-z0-9_]*$/i), external_exports.union([external_exports.boolean(), external_exports.number(), external_exports.string().max(1024)])), hook = external_exports.strictObject({
  id,
  name,
  event,
  commandName,
  enabled: external_exports.boolean(),
  entry,
  error: external_exports.string().optional(),
  rules: rules.optional(),
  settings: values.optional()
}).refine((h) => h.event === "command.invoked" == !!h.commandName, "命令绑定格式无效"), labels = external_exports.object({ group: external_exports.string().max(60), favorite: external_exports.boolean(), color: external_exports.string().regex(/^#[a-f0-9]{6}$/i), tags: external_exports.array(external_exports.string().max(60)).max(20), icon: external_exports.string().max(12) }), workspace = external_exports.strictObject({ id, name, enabled: external_exports.boolean(), hooks: external_exports.array(hook), labels: labels.optional() }), registry2 = external_exports.array(workspace), catalog = external_exports.array(workspace.extend({ root: external_exports.string(), revision: external_exports.string().optional(), reason: external_exports.string().optional(), stale: external_exports.boolean().optional(), edited: external_exports.number().optional(), triggered: external_exports.number().optional(), verified: external_exports.string().optional(), active: external_exports.string().optional(), pending: external_exports.string().optional() })), text = external_exports.string().max(1024 * 1024), tree = external_exports.array(external_exports.object({ path, directory: external_exports.boolean() })), file2 = external_exports.object({ path, absolutePath: external_exports.string(), text, revision: external_exports.string() }), enter = external_exports.object({
  type: external_exports.literal("input.enter"),
  sessionId: external_exports.string().min(1).max(512),
  timestamp: external_exports.number(),
  text,
  mode: external_exports.enum(["queue", "steer"]),
  attachmentCount: external_exports.int().nonnegative()
}), composition = external_exports.union([external_exports.object({ text, mode: external_exports.enum(["queue", "steer"]) }), external_exports.object({ ticket: id })]).nullable(), expected = external_exports.string().length(64).optional(), command = external_exports.discriminatedUnion("op", [
  external_exports.object({ op: external_exports.literal("manage"), data: external_exports.unknown() }),
  external_exports.object({ op: external_exports.literal("list") }),
  external_exports.object({ op: external_exports.literal("clearLogs") }),
  external_exports.object({ op: external_exports.literal("files"), action: fileAction }),
  external_exports.object({ op: external_exports.literal("create"), name }),
  external_exports.object({ op: external_exports.literal("rename"), id, name, expected }),
  external_exports.object({ op: external_exports.literal("workspace"), id, expected, enabled: external_exports.boolean() }),
  external_exports.object({ op: external_exports.literal("add"), id, expected, event, commandName, name, filename, template: external_exports.string().max(32).optional() }),
  external_exports.object({ op: external_exports.literal("bind"), id, expected, event, commandName, name, path: entry }),
  external_exports.object({ op: external_exports.literal("edit"), id, expected, hookId: id, name, event, commandName, path: entry.optional(), enabled: external_exports.boolean().optional(), rules: rules.optional(), settings: values.optional() }),
  external_exports.object({ op: external_exports.literal("enable"), id, expected, hookId: id, enabled: external_exports.boolean() }),
  external_exports.object({ op: external_exports.literal("unlink"), id, expected, hookId: id }),
  external_exports.object({ op: external_exports.literal("tree"), id }),
  external_exports.object({ op: external_exports.literal("read"), id, path }),
  external_exports.object({ op: external_exports.literal("save"), id, path, revision: external_exports.string().length(64), text }),
  external_exports.object({ op: external_exports.literal("compose"), event: enter.extend({ type: external_exports.literal("input.beforeSubmit"), submissionId: id, source: external_exports.enum(["enter", "button"]) }) }),
  external_exports.object({ op: external_exports.literal("commit"), sessionId: external_exports.string().min(1).max(512), ticket: id })
]), fileResult = external_exports.object({ catalog, path: path.optional() }), cleared = external_exports.literal(!0), changeResult = external_exports.object({ catalog, id, entry: external_exports.string().optional() }), problem = (error62) => error62 instanceof Error ? error62.message : String(error62);

// src/shared/studio.ts
var id2 = external_exports.uuid(), name2 = external_exports.string().trim().min(1).max(80).regex(/^[^\x00-\x1f]+$/), bundle = external_exports.strictObject({ format: external_exports.literal("dsh-script/1"), sdk: external_exports.string(), workspace, files: external_exports.array(external_exports.strictObject({ path: external_exports.string().max(800), text: external_exports.string().max(1048576) })).max(3e3) }), sample = external_exports.object({ hook: external_exports.string().optional(), event: external_exports.record(external_exports.string(), external_exports.json()), expect: external_exports.object({
  notifications: external_exports.int().nonnegative().optional(),
  blocked: external_exports.boolean().optional(),
  text: external_exports.string().optional(),
  log: external_exports.string().optional(),
  variable: external_exports.record(external_exports.string(), external_exports.json()).optional()
}).strict().optional() }).strict(), samples = external_exports.array(sample).max(100), mode = external_exports.enum(["doctor", "check", "compile", "verify", "test", "diagnose"]), assist = external_exports.object({ action: external_exports.literal("assist"), id: id2, method: external_exports.enum(["info", "lint", "format"]), path: external_exports.string().max(800), position: external_exports.int().min(0).max(1048576), text: external_exports.string().max(1048576) }), edits = external_exports.array(external_exports.object({ from: external_exports.int(), to: external_exports.int(), insert: external_exports.string() })), assistance = external_exports.object({
  info: external_exports.string().optional(),
  target: external_exports.object({ path: external_exports.string(), line: external_exports.int(), column: external_exports.int(), offset: external_exports.int() }).optional(),
  edits: edits.optional(),
  issues: external_exports.array(external_exports.object({ from: external_exports.int(), to: external_exports.int(), message: external_exports.string(), warning: external_exports.boolean(), fixes: external_exports.array(external_exports.object({ name: external_exports.string(), edits })) })).optional()
}), request = external_exports.discriminatedUnion("action", [
  assist,
  external_exports.object({ action: mode, id: id2, cases: samples.optional(), hookId: id2.optional(), path: external_exports.string().max(800).optional(), text: external_exports.string().max(1048576).optional() }),
  external_exports.object({ action: external_exports.enum(["history", "export", "status", "preview"]), id: id2 }),
  external_exports.object({ action: external_exports.enum(["trash", "repair", "dismiss"]), id: id2, expected: external_exports.string(), fingerprint: external_exports.string().optional() }),
  external_exports.object({ action: external_exports.literal("rollback"), id: id2, version: id2, expected: external_exports.string() }),
  external_exports.object({ action: external_exports.literal("snapshot"), id: id2, version: id2 }),
  external_exports.object({ action: external_exports.literal("saveCases"), id: id2, text: external_exports.string().max(1048576), revision: external_exports.string() }),
  external_exports.object({ action: external_exports.literal("label"), id: id2, labels, expected: external_exports.string() }),
  external_exports.object({ action: external_exports.literal("move"), id: id2, hookId: id2.optional(), to: external_exports.int().nonnegative(), expected: external_exports.string() }),
  external_exports.object({ action: external_exports.literal("duplicate"), id: id2, name: name2, experiment: external_exports.boolean().optional() }),
  external_exports.object({ action: external_exports.literal("import"), bundle, name: name2 }),
  external_exports.object({ action: external_exports.literal("recover"), id: id2, name: name2 }),
  external_exports.object({ action: external_exports.literal("purge"), id: id2 }),
  external_exports.object({ action: external_exports.literal("bin") }),
  external_exports.object({ action: external_exports.literal("retention"), days: external_exports.int().min(0).max(3650) }),
  external_exports.object({ action: external_exports.enum(["metrics", "variables", "settings"]) }),
  external_exports.object({ action: external_exports.literal("reset"), entries: external_exports.array(external_exports.object({ key: external_exports.string(), version: id2 })).min(1).max(8192) }),
  external_exports.object({ action: external_exports.literal("logging"), limit: external_exports.int().min(100).max(5e3), minutes: external_exports.int().min(0).max(1440) }),
  external_exports.object({ action: external_exports.literal("clear"), workspace: id2.optional(), hook: id2.optional() })
]), configItem = external_exports.discriminatedUnion("type", [
  external_exports.object({ type: external_exports.literal("number"), title: external_exports.string(), default: external_exports.number(), min: external_exports.number().optional(), max: external_exports.number().optional(), unit: external_exports.string().optional() }),
  external_exports.object({ type: external_exports.literal("boolean"), title: external_exports.string(), default: external_exports.boolean() }),
  external_exports.object({ type: external_exports.literal("string"), title: external_exports.string(), default: external_exports.string().max(1024) })
]), configSchema = external_exports.record(external_exports.string().regex(/^[a-z][a-z0-9_]*$/i), configItem);
function validateSettings(schema, stored = {}) {
  let values2 = {};
  for (let key of Object.keys(stored)) if (!Object.hasOwn(schema, key)) throw Error("未知配置：" + key);
  for (let [key, field] of Object.entries(schema)) {
    let value = stored[key] ?? field.default;
    if (typeof value != "number" && typeof value != "boolean" && typeof value != "string") throw Error("配置无效：" + key);
    if (typeof value !== field.type || field.type === "number" && typeof value == "number" && (value < (field.min ?? -1 / 0) || value > (field.max ?? 1 / 0))) throw Error("配置类型或范围错误：" + key);
    values2[key] = value;
  }
  return values2;
}
var issue2 = external_exports.object({ code: external_exports.string(), message: external_exports.string(), entry: external_exports.string().optional(), hookId: external_exports.string().optional(), line: external_exports.number().optional(), column: external_exports.number().optional() }), checkReport = external_exports.object({
  status: external_exports.enum(["passed", "failed", "untested", "checked", "compiled", "simulated"]),
  revision: external_exports.string(),
  sdk: external_exports.string(),
  checked: external_exports.number(),
  compiled: external_exports.number(),
  loaded: external_exports.number(),
  tests: external_exports.number(),
  assertions: external_exports.number(),
  issues: external_exports.array(issue2),
  results: external_exports.array(external_exports.object({ hook: external_exports.string(), effects: external_exports.array(external_exports.json()), value: external_exports.json().optional(), plan: external_exports.json().optional(), ms: external_exports.number() })),
  config: external_exports.record(external_exports.string(), configSchema),
  omitted: external_exports.array(external_exports.string())
});

// src/host/isolation/worker.ts
import { Worker } from "node:worker_threads";
function compileProject(root, hooks, signal, overlay) {
  return new Promise((resolve2, reject) => {
    signal.throwIfAborted();
    let worker = new Worker(new URL("./compiler.js", import.meta.url), { workerData: { root, hooks, overlay }, execArgv: [] }), timeout = setTimeout(() => finish(Error("项目编译超过 60 秒")), 6e4), abort = () => finish(signal.reason), settled = !1;
    function finish(error62, value) {
      settled || (settled = !0, clearTimeout(timeout), signal.removeEventListener("abort", abort), worker.terminate(), error62 ? reject(error62) : resolve2(value));
    }
    signal.addEventListener("abort", abort, { once: !0 }), worker.once("message", (value) => finish(null, value)), worker.once("error", finish), worker.once("exit", (code) => finish(Error(`编译进程提前退出 (${code})`)));
  });
}

// src/host/workspace/verify.ts
import { randomUUID as randomUUID4 } from "node:crypto";
import { isDeepStrictEqual } from "node:util";

// src/shared/variables.ts
var scopes = ["session", "workspace", "global"], variableOps = ["get", "exists", "reset", "set", "compare_and_set", "increment", "decrement", "set_if_greater", "toggle", "push", "clear"];
function variableKey(request2, profile, workspace2, session) {
  let { scope, namespace, key } = request2;
  if (scope === "session" && !session) throw Error("SESSION_UNAVAILABLE");
  return JSON.stringify(["variable", profile, scope, scope === "global" ? "" : scope === "workspace" ? workspace2 : session, namespace, key]);
}
function scalar(value) {
  return typeof value == "string" || typeof value == "boolean" || typeof value == "number" && Number.isFinite(value);
}
function validVariable(value) {
  return scalar(value) || Array.isArray(value) && value.every(scalar);
}
function matches(initial, value) {
  if (!validVariable(value)) return !1;
  if (!Array.isArray(initial)) return typeof initial == typeof value;
  if (!Array.isArray(value)) return !1;
  let kinds = new Set(initial.map((item3) => typeof item3));
  return !kinds.size || value.every((item3) => kinds.has(typeof item3));
}
function evaluateVariable({ initial, action, args }, saved) {
  if (!validVariable(initial)) throw Error("INVALID_VARIABLE_DEFAULT");
  let current = saved === void 0 ? initial : saved;
  if (action === "exists") return { result: saved !== void 0 };
  if (action === "reset") return { remove: !0 };
  if (!matches(initial, current)) throw Error("VARIABLE_TYPE_MISMATCH");
  let [arg, next] = args;
  switch (action) {
    case "get":
      return { result: current };
    case "set":
      if (matches(initial, arg)) return { write: arg };
      break;
    case "compare_and_set":
      if (!matches(initial, arg) || !matches(initial, next)) break;
      return JSON.stringify(current) === JSON.stringify(arg) ? { write: next, result: !0 } : { result: !1 };
    case "increment":
    case "decrement": {
      let by = args.length ? arg : 1;
      if (typeof current != "number" || typeof by != "number") break;
      let value = action === "increment" ? current + by : current - by;
      if (!Number.isFinite(value)) throw Error("VARIABLE_OVERFLOW");
      return { write: value, result: value };
    }
    case "set_if_greater":
      if (typeof current != "number" || typeof arg != "number" || !Number.isFinite(arg)) break;
      return arg > current ? { write: arg, result: !0 } : { result: !1 };
    case "toggle":
      if (typeof current == "boolean") return { write: !current, result: !current };
      break;
    case "push":
      if (Array.isArray(current) && scalar(arg) && matches(initial, [arg]))
        return { write: [...current, arg], result: current.length + 1 };
      break;
    case "clear":
      if (Array.isArray(current)) return { write: [] };
      break;
  }
  throw Error("INVALID_VARIABLE_OPERATION");
}

// src/host/isolation/process.ts
import { spawn } from "node:child_process";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
var runner = fileURLToPath(new URL("./runner.js", import.meta.url)), limit = 8 * 1024 * 1024;
async function runProcess(sandbox, job, signal, receive) {
  if (!sandbox) throw Error("DSH 进程沙箱不可用");
  let deadline = AbortSignal.timeout(Math.max(1, job.snapshot.deadline_ms - Date.now())), active = AbortSignal.any([signal, deadline]), command2 = [process.execPath, "--permission", "--no-addons", "--max-old-space-size=96", "--disable-sigusr1", runner], { argv } = await sandbox.confine(command2, { mode: "read-only", workspaceRoot: job.snapshot.workspace.root }, active);
  if (active.throwIfAborted(), !argv.length) throw Error("DSH 沙箱未返回可执行命令");
  let payload = JSON.stringify(job) + `
`;
  return new Promise((resolve2, reject) => {
    let child = spawn(argv[0], argv.slice(1), {
      cwd: dirname(runner),
      windowsHide: !0,
      stdio: "pipe",
      env: { ELECTRON_RUN_AS_NODE: "1", ...process.platform === "win32" ? { SystemRoot: process.env.SystemRoot } : {} }
    }), settled = !1, buffer = "", diagnostic = "", count2 = 0, bytes = 0, abort = () => finish(signal.aborted ? signal.reason : Error("脚本处理超过 15 秒"));
    function finish(error62, outcome) {
      settled || (settled = !0, active.removeEventListener("abort", abort), child.stdin.destroy(), child.kill("SIGKILL"), outcome ? resolve2(outcome.result) : reject(error62));
    }
    active.addEventListener("abort", abort, { once: !0 }), child.once("error", finish), child.once("close", (code) => finish(Error(`脚本进程提前退出 (${code})：${diagnostic}`))), child.stdin.on("error", (error62) => finish(error62)), child.stderr.setEncoding("utf8").on("data", (text3) => {
      diagnostic = (diagnostic + text3).slice(-1024);
    }), child.stdout.setEncoding("utf8").on("data", (text3) => {
      if (!settled) {
        if ((bytes += Buffer.byteLength(text3)) > limit) return finish(Error("脚本输出超过 8 MiB"));
        buffer += text3;
        try {
          let i;
          for (; !settled && (i = buffer.indexOf(`
`)) >= 0; ) {
            if (++count2 > 257) throw Error("脚本调用超限");
            let message2 = JSON.parse(buffer.slice(0, i));
            buffer = buffer.slice(i + 1);
            let outcome = receive(message2, (value) => {
              settled || child.stdin.write(JSON.stringify(value) + `
`);
            });
            outcome && finish(void 0, outcome);
          }
        } catch (error62) {
          finish(error62);
        }
      }
    }), child.stdin.write(payload);
  });
}

// src/host/runtime/storage.ts
import { randomUUID as randomUUID2 } from "node:crypto";
import { lstat as lstat2, readFile as readFile2, rename as rename2, writeFile as writeFile2 } from "node:fs/promises";
import { join as join3 } from "node:path";

// node_modules/@deepseek-ai/dsh-home-paths/lib/index.js
import { homedir } from "node:os";
import { basename, dirname as dirname2, join as join2, resolve } from "node:path";
var DSH_HOME_DIR_NAME = ".dsh", DEFAULT_DSH_HOME_DISPLAY = `~/${DSH_HOME_DIR_NAME}`, DSH_HOME_ENV = "DSH_HOME", AGENTS_HOME_DIR_NAME = ".agents", DEFAULT_AGENTS_HOME_DISPLAY = `~/${AGENTS_HOME_DIR_NAME}`;
function defaultDshHome() {
  return join2(homedir(), DSH_HOME_DIR_NAME);
}
function expandHomePath(path2) {
  return path2 === "~" ? homedir() : path2.startsWith("~/") || path2.startsWith("~\\") ? join2(homedir(), path2.slice(2)) : path2;
}
function resolveRoot(configured, env, envName, fallback) {
  let fromEnv = env[envName];
  return resolve(expandHomePath(configured ?? (fromEnv !== void 0 && fromEnv.trim().length > 0 ? fromEnv : fallback())));
}
function resolveDshHome(configured, env = process.env) {
  return resolveRoot(configured, env, DSH_HOME_ENV, defaultDshHome);
}
function dshPath(location, ...segments) {
  let { category, dshHome } = typeof location == "string" ? {
    category: location,
    dshHome: void 0
  } : location;
  return join2(resolveDshHome(dshHome), category, ...segments);
}

// src/host/runtime/storage.ts
var selector = external_exports.object({ owner: external_exports.enum(["hook", "session", "project"]), kind: external_exports.enum(["state", "cache"]), key: external_exports.string().min(1).max(256) }), file3 = external_exports.object({ id: external_exports.uuid() }), condition = external_exports.strictObject({ if_version: external_exports.uuid().nullable() }), rpc = external_exports.discriminatedUnion("op", [
  external_exports.strictObject({
    op: external_exports.literal("variable"),
    scope: external_exports.enum(scopes),
    namespace: external_exports.string().min(1).max(128),
    key: external_exports.string().min(1).max(256),
    initial: external_exports.json(),
    action: external_exports.enum(variableOps),
    args: external_exports.array(external_exports.json()).max(2)
  }),
  file3.extend({ op: external_exports.literal("list") }),
  file3.extend({ op: external_exports.literal("read"), path: external_exports.string().max(800) }),
  selector.extend({ op: external_exports.enum(["has", "get"]) }),
  selector.extend({ op: external_exports.literal("set"), value: external_exports.json(), options: external_exports.union([condition, external_exports.strictObject({ ttl_ms: external_exports.int().positive().max(864e5) })]).optional() }),
  selector.extend({ op: external_exports.literal("delete"), options: condition.optional() })
]), entry2 = external_exports.object({ key: external_exports.string(), value: external_exports.json(), version: external_exports.uuid() }), Storage = class {
  path = join3(dshPath("data", plugin), "state.json");
  profile = process.env.DSH_PROFILE || "default";
  cache = /* @__PURE__ */ new Map();
  states;
  tail = Promise.resolve();
  async load() {
    if (this.states) return this.states;
    try {
      let info = await lstat2(this.path);
      if (!info.isFile() || info.size > 8388608) throw Error("状态文件无效");
      let pairs = external_exports.array(external_exports.tuple([external_exports.string(), entry2])).parse(JSON.parse(await readFile2(this.path, "utf8")));
      return this.states = new Map(pairs);
    } catch (error62) {
      if (!(error62 instanceof Error && "code" in error62 && error62.code === "ENOENT")) throw error62;
      return this.states = /* @__PURE__ */ new Map();
    }
  }
  serial(operation) {
    let result = this.tail.then(operation);
    return this.tail = result.catch(() => {
    }), result;
  }
  async commit(next, cache2, signal) {
    let json5 = JSON.stringify([...next]);
    if (Buffer.byteLength(json5) > 8388608 || next.size > 8192) throw Error("STORAGE_FULL");
    if (signal.throwIfAborted(), cache2) {
      this.cache = next;
      return;
    }
    let temp = this.path + "." + randomUUID2();
    await writeFile2(temp, json5, { flag: "wx", mode: 384 }), await rename2(temp, this.path), this.states = next;
  }
  /** DSH rc.4 has no delete event. Reconcile saved session keys when persistence mounts.
   * Ignore transient errors; do not block script writes while asking the backend. */
  async reconcile(stat, signal) {
    let snapshot = await this.serial(() => this.load()), sessions = /* @__PURE__ */ new Map();
    for (let id3 of snapshot.keys()) {
      let parts = JSON.parse(id3);
      if (!Array.isArray(parts) || parts[0] !== "variable" || parts[1] !== this.profile || parts[2] !== "session") continue;
      let keys = sessions.get(parts[3]) ?? [];
      keys.push(id3), sessions.set(parts[3], keys);
    }
    let missing = [];
    for (let [sid, keys] of sessions) {
      if (signal.aborted) return;
      try {
        await stat(sid);
      } catch (error62) {
        error62 instanceof Error && error62.name === "SessionPersistenceNotFoundError" && missing.push(...keys);
      }
    }
    !missing.length || signal.aborted || await this.serial(async () => {
      let records = await this.load(), next = new Map(records);
      for (let id3 of missing) records.get(id3) === snapshot.get(id3) && next.delete(id3);
      next.size !== records.size && await this.commit(next, !1, signal);
    });
  }
  variables() {
    return this.serial(async () => {
      let rows = [];
      for (let [key, item3] of await this.load()) {
        let parts = JSON.parse(key);
        if (!Array.isArray(parts) || parts[0] !== "variable" || parts[1] !== this.profile) continue;
        let [, , scope, owner, namespace, name4] = parts;
        rows.push({ key, version: item3.version, scope, owner, namespace, name: name4, value: item3.value, bytes: Buffer.byteLength(JSON.stringify(item3.value)), ...this.meta.get(key) });
      }
      return rows;
    });
  }
  meta = /* @__PURE__ */ new Map();
  reset(entries, signal) {
    return this.serial(async () => {
      let next = new Map(await this.load());
      for (let { key, version: version2 } of entries) {
        let parts = JSON.parse(key);
        if (!Array.isArray(parts) || parts[0] !== "variable" || parts[1] !== this.profile || next.get(key)?.version !== version2) throw Error("变量已变化，请刷新");
        next.delete(key);
      }
      await this.commit(next, !1, signal);
      for (let { key } of entries) this.meta.delete(key);
      return !0;
    });
  }
  purge(id3, signal) {
    return this.serial(async () => {
      let next = new Map(await this.load());
      for (let map2 of [next, this.cache]) for (let key of map2.keys()) {
        let parts = JSON.parse(key);
        Array.isArray(parts) && (parts[0] === id3 || parts[0] === "variable" && parts[1] === this.profile && parts[2] === "workspace" && parts[3] === id3) && (map2.delete(key), this.meta.delete(key));
      }
      await this.commit(next, !1, signal);
    });
  }
  async call(store, s, sessionId, body, signal) {
    let action = rpc.parse(JSON.parse(body));
    if (signal.throwIfAborted(), action.op === "list" || action.op === "read") {
      let target = workspaceEvent(s.type) ? s.target?.id : void 0;
      if (action.id !== s.workspace.id && action.id !== target) throw Error("WORKSPACE_DENIED");
      return action.op === "list" ? store.tree(action.id) : (await store.read(action.id, action.path)).text;
    }
    return this.serial(async () => {
      if (signal.throwIfAborted(), action.op === "variable") {
        let id4 = variableKey(action, this.profile, s.workspace.id, hasSessionId(s.type) ? sessionId : void 0), records2 = await this.load(), old2 = records2.get(id4);
        if (this.meta.size < 8192 || this.meta.has(id4)) {
          let info = this.meta.get(id4) ?? { initial: action.initial, writers: [], conflict: !1 };
          info.conflict ||= JSON.stringify(info.initial) !== JSON.stringify(action.initial);
          let source = s.workspace.name + " / " + s.hook.name;
          !info.writers.includes(source) && info.writers.length < 20 && info.writers.push(source), this.meta.set(id4, info);
        }
        let change2 = evaluateVariable(action, old2?.value);
        if (change2.write !== void 0 || change2.remove && old2) {
          let next2 = new Map(records2);
          if (change2.remove) next2.delete(id4);
          else if (change2.write !== void 0) {
            if (Buffer.byteLength(JSON.stringify(change2.write)) > 65536) throw Error("VARIABLE_TOO_LARGE");
            next2.set(id4, { key: action.key, value: change2.write, version: randomUUID2() });
          }
          await this.commit(next2, !1, signal);
        }
        return change2.result;
      }
      if (action.owner === "session" && !sessionId) throw Error("SESSION_UNAVAILABLE");
      if (action.owner === "project" && !s.project) throw Error("PROJECT_UNAVAILABLE");
      let resource = action.owner === "project" ? s.project?.id : action.owner === "session" ? sessionId : null, id3 = JSON.stringify([s.workspace.id, s.hook.id, action.owner, resource, action.key]), cache2 = action.kind === "cache", records = cache2 ? this.cache : await this.load(), now = Date.now();
      if (cache2) for (let [k, v] of records) (v.expires ?? 0) <= now && records.delete(k);
      let old = records.get(id3);
      if (action.op === "get") return old ?? null;
      if (action.op !== "set" && action.op !== "delete") return !!old;
      if (!s.writable) throw Error("READ_ONLY");
      let options = action.options;
      if (options && "if_version" in options && (old?.version ?? null) !== options.if_version) throw Error("STALE_REVISION");
      let ttl = options && "ttl_ms" in options ? options.ttl_ms : void 0;
      if (action.op === "set" && cache2 !== !!ttl) throw Error("INVALID_EXPIRY");
      if (!old && action.op === "delete") return !1;
      let next = new Map(records), value = action.op === "set" ? { key: action.key, value: action.value, version: randomUUID2(), ...ttl ? { expires: now + ttl } : {} } : null;
      return value ? next.set(id3, value) : next.delete(id3), await this.commit(next, cache2, signal), value ?? !0;
    });
  }
};

// src/host/runtime/execute.ts
var HandlerException = class extends Error {
}, message = external_exports.discriminatedUnion("kind", [
  external_exports.object({ kind: external_exports.literal("failure"), text: external_exports.string().max(4096) }),
  external_exports.object({ kind: external_exports.literal("exception"), text: external_exports.string().max(4096) }),
  external_exports.object({ kind: external_exports.literal("result"), value: external_exports.unknown().optional(), plan: external_exports.unknown().optional() }),
  external_exports.object({ kind: external_exports.literal("rpc"), seq: external_exports.int().positive(), body: external_exports.string().max(131072) }),
  notice.extend({ kind: external_exports.literal("notify") }),
  external_exports.object({ kind: external_exports.literal("log"), level: logLevel, text: external_exports.string().max(4096) })
]), Executor = class {
  constructor(store, logger, notifications, logs, services) {
    this.store = store;
    this.logger = logger;
    this.notifications = notifications;
    this.logs = logs;
    this.services = services;
  }
  storage = new Storage();
  execute(ws, hook2, event2, snapshot, code, signal) {
    let sid = "sessionId" in event2 ? event2.sessionId : void 0, lease = new AbortController(), active = AbortSignal.any([signal, lease.signal]);
    return runProcess(this.services.sandbox, { code, event: event2, snapshot }, signal, (value, reply) => {
      let msg = message.parse(value);
      if (msg.kind === "result") return { result: msg };
      if (msg.kind === "failure") throw Error(msg.text);
      if (msg.kind === "exception") throw new HandlerException(msg.text);
      if (msg.kind === "rpc") {
        let respond = (value2) => reply({ seq: msg.seq, body: JSON.stringify(value2) });
        this.storage.call(this.store, snapshot, sid, msg.body, active).then((result) => respond({ result }), (error62) => respond({ error: problem(error62) }));
      } else msg.kind === "notify" ? events[event2.type].scope !== "session" ? this.notifications.send(null, msg, !0) : sid && this.notifications.send(sid, msg) : (this.logs.append(ws, hook2, "script", msg.level, msg.text, sid), this.logger[msg.level](`${ws.name} / ${hook2.name}: ${msg.text}`));
    }).finally(() => lease.abort());
  }
};

// src/host/platform/usage.ts
function ratio(prompt, read) {
  return !Number.isSafeInteger(prompt) || prompt < read ? { kind: "unknown", reason: "inconsistent" } : prompt === 0 ? { kind: "unknown", reason: "empty" } : { kind: "known", prompt_tokens: prompt, rate: read / prompt };
}
function cacheOf(u) {
  let { input_tokens: input3, cached_input_tokens: read, cache_write_tokens: write, total_tokens: total, output_tokens: output3 } = u;
  if (input3 === null || read === null) return { kind: "unknown", reason: "missing" };
  let exact = total !== null && output3 !== null ? total - output3 : void 0, known = input3 + read + (write ?? 0);
  return exact !== void 0 && (exact < known || write !== null && known !== exact) ? { kind: "unknown", reason: "inconsistent" } : write === null && exact === void 0 ? { kind: "unknown", reason: "missing" } : ratio(exact ?? known, read);
}
function usageOf(value) {
  let u = record(value), input3 = count(u.inputTokens), output3 = count(u.outputTokens), total = count(u.totalTokens), counts = {
    input_tokens: input3,
    output_tokens: output3,
    total_tokens: total,
    cached_input_tokens: count(u.cacheReadTokens),
    cache_write_tokens: count(u.cacheWriteTokens),
    reasoning_tokens: count(u.reasoningTokens),
    partial: total === null || input3 === null || output3 === null
  };
  return { ...counts, cache: cacheOf(counts) };
}
function sumUsage(values2) {
  if (!values2.length) return usageOf(null);
  let field = (key) => {
    let numbers = values2.map((v) => v?.[key]).filter((x) => typeof x == "number");
    return numbers.length ? numbers.reduce((a, b) => a + b, 0) : null;
  }, read = field("cached_input_tokens"), prompt = 0, failure2;
  for (let v of values2) {
    if (!v) {
      failure2 = { kind: "unknown", reason: "missing" };
      break;
    }
    if (v.cache.kind === "known") prompt += v.cache.prompt_tokens;
    else if (v.cache.reason !== "empty") {
      failure2 = v.cache;
      break;
    }
  }
  return {
    input_tokens: field("input_tokens"),
    output_tokens: field("output_tokens"),
    total_tokens: field("total_tokens"),
    cached_input_tokens: read,
    cache_write_tokens: field("cache_write_tokens"),
    reasoning_tokens: field("reasoning_tokens"),
    partial: values2.some((v) => !v || v.partial),
    cache: failure2 ?? ratio(prompt, read ?? 0)
  };
}
function committedUsage(data) {
  if ("message" in data) return data.usage ? usageOf(data.usage) : null;
  if (Array.isArray(data.stream)) for (let i = data.stream.length - 1; i >= 0; i--) {
    let chunk = record(record(data.stream[i]).chunk);
    if (chunk.type === "usage") return usageOf(chunk.usage);
  }
  return null;
}

// src/host/workspace/audit.ts
import { join as join8 } from "node:path";
import { watch } from "node:fs";
import { setTimeout as delay } from "node:timers/promises";

// src/host/workspace/disk.ts
import { createHash } from "node:crypto";
import { lstat as lstat4, readFile as readFile4, unlink as unlink2, writeFile as writeFile4 } from "node:fs/promises";
import { join as join6 } from "node:path";

// src/host/workspace/sdk.ts
import { lstat as lstat3, readFile as readFile3 } from "node:fs/promises";
import { join as join5 } from "node:path";

// src/host/workspace/template.ts
import { writeFile as writeFile3 } from "node:fs/promises";
import { join as join4 } from "node:path";
var sdkName = "dsh-event-scripts", json2 = (value) => JSON.stringify(value, null, 2) + `
`;
function contracts(hooks) {
  return [
    "// 工作台根据入口绑定生成。请在工作台修改绑定。",
    `import type { Handler } from '${sdkName}'`,
    "type Check<T, Actual extends T> = Actual",
    ...hooks.map(({ entry: entry3, event: event2 }, i) => `export type Hook${i} = Check<Handler<'${event2}'>, typeof import(${JSON.stringify("../" + entry3)}).default>`),
    ""
  ].join(`
`);
}
async function initialize(root, id3) {
  for (let path2 of ["src/hooks", "src/utils", "sdk"]) await directory(join4(root, path2), !0);
  let files = {
    "package.json": json2({
      name: `events-${id3}`,
      private: !0,
      type: "module",
      engines: { node: ">=24" },
      scripts: { check: "tsc --noEmit --skipLibCheck false", build: "tsc", test: "npm run build && node --test" },
      devDependencies: { "@types/node": "24.10.1", typescript: "5.9.3" }
    }),
    "tsconfig.json": json2({ compilerOptions: {
      strict: !0,
      skipLibCheck: !0,
      typeRoots: ["./node_modules/@types"],
      lib: ["ES2022"],
      target: "ES2022",
      module: "NodeNext",
      rootDir: ".",
      outDir: "dist",
      rewriteRelativeImportExtensions: !0,
      noEmitOnError: !0,
      noUncheckedSideEffectImports: !0,
      verbatimModuleSyntax: !0
    }, include: ["src", "sdk/*.d.ts"] }),
    "sdk/bindings.d.ts": contracts([]),
    ".npmrc": `cache=.npm-cache
`,
    ".gitignore": `node_modules/
dist/
.npm-cache/
`
  };
  for (let [path2, body] of Object.entries(files)) await writeFile3(join4(root, path2), body, { flag: "wx", mode: 384 });
}

// src/host/workspace/sdk.ts
var sdkFiles = {
  "package.json": json2({ name: sdkName, version: "1.0.0", private: !0, type: "module", exports: {
    ".": { types: "./index.d.ts", default: "./index.js" },
    "./testing": { types: "./testing.d.ts", default: "./index.js" }
  } }),
  "index.d.ts": `/** 事件脚本。导入运行值仅支持 Content，其他声明使用 import type。 */
/** 模型以服务方标识和模型标识联合定位。 */
export interface ModelRef { readonly provider_id:string; readonly model_id:string }
/** 模型目录条目；未公布的模态或上下文容量为 null。 */
export interface Model extends ModelRef {
  readonly name:string; readonly modalities:readonly string[] | null; readonly context_limit:number | null
  /** 对文本作本地估算，不是服务方结算值。 */
  estimate_tokens(text:string):number
}
/** 当前服务方可用的模型。 */
export interface Provider { readonly id:string; readonly name:string; readonly models:readonly Model[] }
/** 本次执行的只读模型目录快照。 */
export interface Settings {
  readonly providers:readonly Provider[]
  /** 按服务方标识查询。 */
  get_provider(id:string):Provider | null
  /** 汇总全部服务方的模型。 */
  get_models():readonly Model[]
  /** 使用联合标识查找；找不到返回 null。 */
  get_model(ref:ModelRef):Model | null
}
/** 缓存命中率采用互斥的输入、缓存读、缓存写分桶，不包含模型输出。 */
export type CacheUsage = {readonly kind:'known'; readonly rate:number; readonly prompt_tokens:number} |
  {readonly kind:'unknown'; readonly reason:'missing'|'empty'|'inconsistent'}
/** 未上报的计数为 null，不能当作零。汇总按 token 加权，而非计算百分比平均数。 */
export interface Usage {
  /** 未命中缓存的普通输入，不含缓存读写。 */
  readonly input_tokens:number | null
  /** 输出令牌数，包括推理。 */
  readonly output_tokens:number | null
  /** 模型报告的输入与输出合计。 */
  readonly total_tokens:number | null
  /** 从缓存读取的输入。 */
  readonly cached_input_tokens:number | null
  /** 新写入缓存的输入。 */
  readonly cache_write_tokens:number | null
  /** 输出中的推理令牌，不能再计入总量。 */
  readonly reasoning_tokens:number | null
  /** 至少一项基本计数（输入、输出、合计）或一次尝试缺失。 */
  readonly partial:boolean
  /** kind 为 known 时 rate 在 0～1 之间；缺报或分母为零时为 unknown。 */
  readonly cache:CacheUsage
}

/** 事件时刻的只读集合。使用 for await (const item of collection.query()) 迭代。 */
export interface Collection<Key,T> {
  /** 按标识或编号查找，找不到返回 null。 */
  get(key:Key):Promise<T | null>
  /** 按快照顺序遍历全部记录。 */
  query():AsyncIterable<T>
}
/** 私有存储接受的可序列化值。 */
export type Json = null | boolean | number | string | readonly Json[] | {readonly [key:string]:Json}
/** 版本号可用于条件写入。 */
export interface Entry {readonly key:string; readonly value:Json; readonly version:string}
/** 旧绑定私有存储的只读视图，资源相同的不同绑定仍互相隔离。 */
export interface StoreView { get(key:string):Promise<Entry | null>; has(key:string):Promise<boolean> }
/** 持久状态。if_version 为 null 时仅允许首次创建，版本不符则拒绝写入。 */
export interface Store extends StoreView {
  set(key:string,value:Json,guard?:{if_version:string | null}):Promise<Entry>
  delete(key:string,guard?:{if_version:string}):Promise<boolean>
}
/** 内存临时缓存。ttl_ms 为 1～86400000 毫秒，重启后清空。 */
export interface Cache extends StoreView {
  set(key:string,value:Json,options:{ttl_ms:number}):Promise<Entry>
  delete(key:string):Promise<boolean>
}
/** state 与 cache 由当前绑定分区，和 get_vars() 共享变量分开存储。 */
export interface StorageOwner {readonly state:StoreView; readonly cache:StoreView}
/** 允许修改旧绑定私有存储的资源视图。 */
export type Writable<T> = T & {readonly state:Store; readonly cache:Cache}

export type Mode = 'queue' | 'steer'
/** 事件载荷。Handler 自动补充 type、timestamp 和归属会话的 sessionId。 */
export interface EventData {
  /** 返回 null 完成，返回 {kind:"error",text} 拒绝并取消暂存投递。 */
  'command.invoked': { commandId:string; name:string; rawInput:string; text:string; attachmentCount:number }
  /** 原生命令开始。只读，返回值忽略。 */
  'command.started': { commandId:string; name:string }
  /** 原生命令完成。只读，返回值忽略。 */
  'command.finished': { commandId:string; status:string; durationMs:number }
  /** 原生命令失败。只读，返回值忽略。 */
  'command.failed': { commandId:string; errorCode:string; message:string }
  /** 项目打开。只读，返回值忽略。 */
  'project.opened': { projectId:string; name:string }
  /** 关闭后只有项目摘要，无目录与成员查询。 */
  'project.closed': { projectId:string }
  /** 项目改名。只读，返回值忽略。 */
  'project.renamed': { projectId:string; name:string }
  /** 会话加入项目。只读，返回值忽略。 */
  'project.sessionAdded': { projectId:string; sessionId:string }
  /** 会话移出项目。只读，返回值忽略。 */
  'project.sessionRemoved': { projectId:string; sessionId:string }
  /** 用户输入回车。返回事件放行，null 拦截。 */
  'input.enter': { text:string; mode:Mode; attachmentCount:number }
  /** 点击发送。只读，返回值忽略。 */
  'input.sendClicked': { text:string; mode:Mode; attachmentCount:number }
  /** 回车与点击共用的提交前入口；返回原事件放行，null 拦截。 */
  'input.beforeSubmit': { text:string; mode:Mode; attachmentCount:number; source:'enter'|'button'; submissionId:string }
  /** 提示词发送前。返回事件放行，null 拦截。 */
  'prompt.beforeSend': { messageId:string; turn:number; step:number; text:string }
  /** 模型响应流首次开始时触发，每条已发送用户消息一次。 */
  'prompt.afterSend': { messageId:string; turn:number; step:number; text:string }
  /** 消息入队。只读，返回值忽略。 */
  'inbox.inserted': { messageId:string; queue:Mode; position:number }
  /** 消息出队。只读，返回值忽略。 */
  'inbox.claimed': { messageId:string; turn:number }
  /** 移除排队消息。只读，返回值忽略。 */
  'inbox.discarded': { messageId:string }
  /** 代理创建。只读，返回值忽略。 */
  'agent.created': { agentId:string; source:string }
  /** 代理释放。只读，返回值忽略。 */
  'agent.disposed': { agentId:string }
  /** 代理状态变化。只读，返回值忽略。 */
  'agent.statusChanged': { agentId:string; status:string }
  /** 轮次准备结束。只读，返回值忽略。 */
  'agent.turnStopping': { turn:number }
  /** 代理错误。只读，返回值忽略。 */
  'agent.error': { turn:number; step:number; message:string }
  /** 轮次开始。只读，返回值忽略。 */
  'turn.started': { turn:number }
  /** 轮次正常结束。只读，返回值忽略。 */
  'turn.completed': { turn:number; reason:string; stepCount:number }
  /** 轮次已取消。只读，返回值忽略。 */
  'turn.cancelled': { turn:number; reason:string; stepCount:number }
  /** 轮次被阻止。只读，返回值忽略。 */
  'turn.blocked': { turn:number; reason:string; stepCount:number }
  /** 轮次失败。只读，返回值忽略。 */
  'turn.failed': { turn:number; reason:string; stepCount:number }
  /** 轮次达到令牌上限。只读，返回值忽略。 */
  'turn.limitReached': { turn:number; reason:string; stepCount:number }
  /** 轮次中断。只读，返回值忽略。 */
  'turn.interrupted': { turn:number; reason:string; stepCount:number }
  /** 步骤提案。只读，返回值忽略。 */
  'step.proposed': { turn:number; step:number; messageIds:readonly string[] }
  /** 步骤开始。只读，返回值忽略。 */
  'step.started': { turn:number; step:number }
  /** 步骤结束。只读，返回值忽略。 */
  'step.ended': { turn:number; step:number; durationMs:number }
  /** 用户消息写入。只读，返回值忽略。 */
  'message.userCommitted': { messageId:string; text:string; attachmentIds:readonly string[] }
  /** 助手消息写入。只读，返回值忽略。 */
  'message.assistantCommitted': { turn:number; step:number; messageId:string; text:string; interrupted:boolean }
  /** 工具消息写入。只读，返回值忽略。 */
  'message.toolCommitted': { turn:number; step:number; messageId:string; callId:string; isError:boolean }
  /** 系统消息更新。只读，返回值忽略。 */
  'message.systemChanged': { turn:number; step:number; messageId:string }
  /** 开发者消息更新。只读，返回值忽略。 */
  'message.developerChanged': { turn:number; step:number; messageId:string }
  /** 模型尝试写入。只读，返回值忽略。 */
  'assistant.attemptRecorded': { turn:number; step:number; seq:number }
  /** 助手文本完成。只读，返回值忽略。 */
  'assistant.textCompleted': { turn:number; step:number; messageId:string; text:string }
  /** 助手输出中断。只读，返回值忽略。 */
  'assistant.interrupted': { turn:number; step:number; messageId:string; text:string }
  /** 工具调用已生成。只读，返回值忽略。 */
  'assistant.toolCallsReady': { turn:number; step:number; messageId:string; callIds:readonly string[]; names:readonly string[] }
  /** 首次输出文本。只读，返回值忽略。 */
  'assistant.firstText': { turn:number; step:number; attemptId:string; delta:string }
  /** 模型请求工具。只读，返回值忽略。 */
  'tool.requested': { turn:number; step:number; callId:string; name:string }
  /** 工具调用结算。只读，返回值忽略。 */
  'tool.settled': { turn:number; step:number; callId:string; isError:boolean }
  /** 本步工具调用完成。只读，返回值忽略。 */
  'tool.groupEnded': { turn:number; step:number; callIds:readonly string[]; failedIds:readonly string[] }
  /** 请求头更新。只读，返回值忽略。 */
  'request.headerChanged': { turn:number; step:number; reason:string; startsSeries:boolean }
  /** 请求路由更新。只读，返回值忽略。 */
  'request.contextChanged': { turn:number; step:number; provider:string; model:string; contextLimit?:number }
  /** 模型容量变化。只读，返回值忽略。 */
  'model.capacityChanged': { oldLimit:number; newLimit:number }
  /** 单次请求用量（含重试与压缩，按请求标识去重）。 */
  'usage.requestRecorded': { requestId:string; kind:"normal"|"retry"|"compaction"; provider:string|null; model:string|null; usage:Usage }
  /** 压缩请求用量结算（不并入步骤统计）。 */
  'usage.compactionRecorded': { requestId:string; compactionId:string; provider:string|null; model:string|null; usage:Usage; beforeTokens:number|null; afterTokens:number|null }
  /** 开始压缩上下文。 */
  'compaction.started': { compactionId:string }
  /** 压缩已完成。 */
  'compaction.completed': { compactionId:string }
  /** 压缩失败。 */
  'compaction.failed': { compactionId:string; error:string }
  /** 压缩已取消。 */
  'compaction.cancelled': { compactionId:string; error:string }
  /** 步骤结束且有用量时触发，合计本步全部尝试；可立即通知来源会话。 */
  'usage.stepRecorded': { turn:number; step:number; usage:Usage }
  /** 轮次结束时汇总各步。只关联轮次，不假设存在最后一步。 */
  'usage.turnSummed': { turn:number; usage:Usage; partial:boolean }
  /** 模型流开始。只读，返回值忽略。 */
  'stream.started': { turn:number; step:number; attemptId:string }
  /** 模型流内容块开始。只读，返回值忽略。 */
  'stream.blockOpened': { turn:number; step:number; attemptId:string; index:number; blockType:string }
  /** 模型流内容块结束。只读，返回值忽略。 */
  'stream.blockClosed': { turn:number; step:number; attemptId:string; index:number; blockType:string }
  /** 模型流文本增量。只读，返回值忽略。 */
  'stream.textDelta': { turn:number; step:number; attemptId:string; index:number; seq:number; delta:string }
  /** 模型流工具参数增量。只读，返回值忽略。 */
  'stream.toolArgsDelta': { turn:number; step:number; attemptId:string; index:number; callId:string; bytes:number }
  /** 当前尝试的用量快照，后续可能更新；不要累加各次流更新。 */
  'stream.usage': { turn:number; step:number; attemptId:string; usage:Usage }
  /** 模型流输出结束。只读，返回值忽略。 */
  'stream.finish': { turn:number; step:number; attemptId:string; reason:string }
  /** 模型流持久化完成。只读，返回值忽略。 */
  'stream.committed': { turn:number; step:number; attemptId:string; eventType:string; seq:number }
  /** 模型流放弃写入。只读，返回值忽略。 */
  'stream.abandoned': { turn:number; step:number; attemptId:string }
  /** 脚本工作区创建。只读，返回值忽略。 */
  'workspace.created': { workspaceId:string; name:string }
  /** 脚本工作区改名。只读，返回值忽略。 */
  'workspace.renamed': { workspaceId:string; name:string; previous:string }
  /** 脚本工作区开启。只读，返回值忽略。 */
  'workspace.enabled': { workspaceId:string; name:string }
  /** 脚本工作区关闭。只读，返回值忽略。 */
  'workspace.disabled': { workspaceId:string; name:string }
  /** 脚本绑定。只读，返回值忽略。 */
  'hook.bound': { workspaceId:string; hookId:string; eventType:string; entry:string }
  /** 脚本解绑。只读，返回值忽略。 */
  'hook.unbound': { workspaceId:string; hookId:string; eventType:string; entry:string }
  /** 脚本启用。只读，返回值忽略。 */
  'hook.manuallyEnabled': { workspaceId:string; hookId:string; eventType:string; entry:string }
  /** 脚本停用。只读，返回值忽略。 */
  'hook.manuallyDisabled': { workspaceId:string; hookId:string; eventType:string; entry:string }
  /** 保存脚本文件。只读，返回值忽略。 */
  'editor.saved': { workspaceId:string; path:string; revision:string; previousRevision:string }
}
export type EventName = keyof EventData
/** 运行时与构建时共同使用的事件元数据。 */
type EventCatalog = {
  'command.invoked': {scope:'session'; depth:'base'; action:'command'; message:false}
  'command.started': {scope:'session'; depth:'base'; action:'observe'; message:false}
  'command.finished': {scope:'session'; depth:'base'; action:'observe'; message:false}
  'command.failed': {scope:'session'; depth:'base'; action:'observe'; message:false}
  'project.opened': {scope:'project'; depth:'base'; action:'observe'; message:false}
  'project.closed': {scope:'closed'; depth:'base'; action:'observe'; message:false}
  'project.renamed': {scope:'project'; depth:'base'; action:'observe'; message:false}
  'project.sessionAdded': {scope:'member'; depth:'base'; action:'observe'; message:false}
  'project.sessionRemoved': {scope:'member'; depth:'base'; action:'observe'; message:false}
  'input.enter': {scope:'session'; depth:'base'; action:'edit'; message:false}
  'input.sendClicked': {scope:'session'; depth:'base'; action:'observe'; message:false}
  'input.beforeSubmit': {scope:'session'; depth:'base'; action:'edit'; message:false}
  'prompt.beforeSend': {scope:'session'; depth:'step'; action:'edit'; message:true}
  'prompt.afterSend': {scope:'session'; depth:'step'; action:'observe'; message:true}
  'inbox.inserted': {scope:'session'; depth:'base'; action:'observe'; message:false}
  'inbox.claimed': {scope:'session'; depth:'turn'; action:'observe'; message:false}
  'inbox.discarded': {scope:'session'; depth:'base'; action:'observe'; message:false}
  'agent.created': {scope:'session'; depth:'base'; action:'observe'; message:false}
  'agent.disposed': {scope:'session'; depth:'base'; action:'observe'; message:false}
  'agent.statusChanged': {scope:'session'; depth:'base'; action:'observe'; message:false}
  'agent.turnStopping': {scope:'session'; depth:'turn'; action:'observe'; message:false}
  'agent.error': {scope:'session'; depth:'step'; action:'observe'; message:false}
  'turn.started': {scope:'session'; depth:'turn'; action:'observe'; message:false}
  'turn.completed': {scope:'session'; depth:'turn'; action:'observe'; message:false}
  'turn.cancelled': {scope:'session'; depth:'turn'; action:'observe'; message:false}
  'turn.blocked': {scope:'session'; depth:'turn'; action:'observe'; message:false}
  'turn.failed': {scope:'session'; depth:'turn'; action:'observe'; message:false}
  'turn.limitReached': {scope:'session'; depth:'turn'; action:'observe'; message:false}
  'turn.interrupted': {scope:'session'; depth:'turn'; action:'observe'; message:false}
  'step.proposed': {scope:'session'; depth:'step'; action:'observe'; message:false}
  'step.started': {scope:'session'; depth:'step'; action:'observe'; message:false}
  'step.ended': {scope:'session'; depth:'step'; action:'observe'; message:false}
  'message.userCommitted': {scope:'session'; depth:'base'; action:'observe'; message:true}
  'message.assistantCommitted': {scope:'session'; depth:'step'; action:'observe'; message:true}
  'message.toolCommitted': {scope:'session'; depth:'step'; action:'observe'; message:false}
  'message.systemChanged': {scope:'session'; depth:'step'; action:'observe'; message:false}
  'message.developerChanged': {scope:'session'; depth:'step'; action:'observe'; message:false}
  'assistant.attemptRecorded': {scope:'session'; depth:'step'; action:'observe'; message:false}
  'assistant.textCompleted': {scope:'session'; depth:'step'; action:'observe'; message:true}
  'assistant.interrupted': {scope:'session'; depth:'step'; action:'observe'; message:true}
  'assistant.toolCallsReady': {scope:'session'; depth:'step'; action:'observe'; message:false}
  'assistant.firstText': {scope:'session'; depth:'attempt'; action:'observe'; message:false}
  'tool.requested': {scope:'session'; depth:'step'; action:'observe'; message:false}
  'tool.settled': {scope:'session'; depth:'step'; action:'observe'; message:false}
  'tool.groupEnded': {scope:'session'; depth:'step'; action:'observe'; message:false}
  'request.headerChanged': {scope:'session'; depth:'step'; action:'observe'; message:false}
  'request.contextChanged': {scope:'session'; depth:'step'; action:'observe'; message:false}
  'model.capacityChanged': {scope:'session'; depth:'base'; action:'observe'; message:false}
  'usage.requestRecorded': {scope:'session'; depth:'base'; action:'observe'; message:false}
  'usage.compactionRecorded': {scope:'session'; depth:'base'; action:'observe'; message:false}
  'compaction.started': {scope:'session'; depth:'base'; action:'observe'; message:false}
  'compaction.completed': {scope:'session'; depth:'base'; action:'observe'; message:false}
  'compaction.failed': {scope:'session'; depth:'base'; action:'observe'; message:false}
  'compaction.cancelled': {scope:'session'; depth:'base'; action:'observe'; message:false}
  'usage.stepRecorded': {scope:'session'; depth:'step'; action:'observe'; message:false}
  'usage.turnSummed': {scope:'session'; depth:'turn'; action:'observe'; message:false}
  'stream.started': {scope:'session'; depth:'attempt'; action:'observe'; message:false}
  'stream.blockOpened': {scope:'session'; depth:'attempt'; action:'observe'; message:false}
  'stream.blockClosed': {scope:'session'; depth:'attempt'; action:'observe'; message:false}
  'stream.textDelta': {scope:'session'; depth:'attempt'; action:'observe'; message:false}
  'stream.toolArgsDelta': {scope:'session'; depth:'attempt'; action:'observe'; message:false}
  'stream.usage': {scope:'session'; depth:'attempt'; action:'observe'; message:false}
  'stream.finish': {scope:'session'; depth:'attempt'; action:'observe'; message:false}
  'stream.committed': {scope:'session'; depth:'attempt'; action:'observe'; message:false}
  'stream.abandoned': {scope:'session'; depth:'attempt'; action:'observe'; message:false}
  'workspace.created': {scope:'workspace'; depth:'base'; action:'observe'; message:false}
  'workspace.renamed': {scope:'workspace'; depth:'base'; action:'observe'; message:false}
  'workspace.enabled': {scope:'workspace'; depth:'base'; action:'observe'; message:false}
  'workspace.disabled': {scope:'workspace'; depth:'base'; action:'observe'; message:false}
  'hook.bound': {scope:'workspace'; depth:'base'; action:'observe'; message:false}
  'hook.unbound': {scope:'workspace'; depth:'base'; action:'observe'; message:false}
  'hook.manuallyEnabled': {scope:'workspace'; depth:'base'; action:'observe'; message:false}
  'hook.manuallyDisabled': {scope:'workspace'; depth:'base'; action:'observe'; message:false}
  'editor.saved': {scope:'workspace'; depth:'base'; action:'observe'; message:false}
}
export type EventsMatching<P> = { [K in EventName]: EventCatalog[K] extends P ? K : never }[EventName]
/** 可以改写、返回事件或用 null 拦截的事件。 */
export type Editable = EventsMatching<{action:'edit'}>

/** 文件或目录引用，不包含文件正文。 */
export interface Reference {readonly kind:'reference'; readonly target:'file'|'directory'; readonly path:string; readonly text:string}
/** 工作目录中的路径及可提交引用。 */
export interface PathReference {readonly path:string; readonly reference:Reference}
/** 会话工作目录；与脚本工作区目录不同。 */
export interface WorkingDirectory {
  readonly path:string
  get_file(path:string):Promise<PathReference>
  get_directory(path:string):Promise<PathReference>
}
/** 按本次投递需要转换为图片或文件部件。 */
export interface MediaSource {
  as_image():Promise<ImagePart>
  as_file():Promise<FilePart>
}
/** 从字节或 Base64 数据创建本次调用的媒体源。 */
export interface MediaFactory {
  bytes(name:string,media_type:string,data:Uint8Array):MediaSource
  base64(name:string,media_type:string,data:string):MediaSource
}

/** 消息文本引用，保留来源 ID。 */
export interface Quote { readonly kind:'quote'; readonly text:string; readonly message_id:string }
/** 图片元数据；宽高未知时为 null。 */
export interface ImagePart {readonly kind:'image'; readonly name:string; readonly media_type:string; readonly size:number; readonly width:number | null; readonly height:number | null}
/** 文件元数据，size 以字节计。 */
export interface FilePart {readonly kind:'file'; readonly name:string; readonly size:number}
/** 已准入的图片或文件部件。 */
export type Attachment = ImagePart | FilePart
/** 消息中单个有序部件。 */
export type Part = string | Attachment | Quote | Reference
/** 按传入顺序组合文本、附件、引用。各 get_* 方法返回对应部件。 */
export declare class Content {
  readonly parts:readonly Part[]
  constructor(...parts:Part[])
  get_images():readonly ImagePart[]
  get_files():readonly FilePart[]
  get_quotes():readonly Quote[]
  get_references():readonly Reference[]
  get_attachments():readonly Attachment[]
}

/** 只读脚本目录，路径相对于工作区根目录。 */
export interface Directory {
  readonly path:string
  /** 列出目录中的文件与子目录。 */
  list():Promise<readonly {path:string; directory:boolean}[]>
  /** 读取工作区内的文本文件，目标必须是允许访问的常规文件。 */
  get_file(path:string):Promise<SourceFile>
}
/** 调用 read_text() 获取文件的 UTF-8 内容快照。 */
export interface SourceFile {
  readonly path:string; read_text():Promise<string>
}
/** 绑定元数据。enabled 表示绑定开关，与工作区总开关独立。 */
export interface HookSummary {readonly id:string; readonly name:string; readonly entry:string; readonly event:EventName; readonly enabled:boolean}
/** 脚本工作区。root 用于读取源文件，hooks 按绑定 ID 查询。 */
export interface ScriptWorkspace {
  readonly id:string; readonly name:string; readonly enabled:boolean
  readonly root:Directory; readonly hooks:Collection<string,HookSummary>
}
/** 当前绑定及其私有状态；跨绑定共享请使用 ctx.get_vars()。 */
export interface Hook extends HookSummary, StorageOwner { readonly workspace:ScriptWorkspace }
/** 一次独立的脚本调用。root_id 用于关联同一来源，deadline_ms 是绝对截止时间。 */
export interface HookRun {
  readonly id:string; readonly root_id:string; readonly deadline_ms:number; readonly hook:Hook
  /** 只写调试日志，不弹窗或改变 Hook 开关。 */
  readonly log:Readonly<Record<'info'|'warn'|'error',(text:string)=>void>>
}
/** 通知目标由宿主根据事件来源确定。 */
export interface Client {
  /** 向在线界面弹出即时提示。文本最多 500 字符；hold_ms 为 500～10000 毫秒。离线不补发。 */
  notify(message:string, options?:{level?:'info'|'success'|'warning'|'error'; hold_ms?:number}):void
}
/** 项目关闭后保留的标识与名称。 */
export interface ProjectSummary { readonly id:string; readonly name:string }
/** 仍可访问的项目及成员目录。 */
export interface Project extends ProjectSummary, StorageOwner {
  readonly root:{readonly path:string}
  readonly sessions:Collection<string,SessionSummary>
}
/** 项目中的会话标识，不会激活会话。 */
export interface SessionSummary {readonly id:string; readonly project_id:string}

/** 可用命令的本地描述，prepare 只构造调用数据，不执行命令。 */
export interface Command {
  readonly name:string; readonly description:string; readonly accepts_attachments:boolean
  prepare(raw_input:string,attachments?:readonly Attachment[]):CommandCall
}
/** 准备好的命令及参数和附件。 */
export interface CommandCall {
  readonly kind:'command'; readonly command:Command; readonly raw_input:string; readonly attachments:readonly Attachment[]
}
/** parse 解析已注册命令；不认识的命令返回 null。 */
export interface CommandCatalog extends Collection<string,Command> { parse(line:string):Promise<CommandCall | null> }
/** 会话视图使用 kind 区分独立会话与项目会话。 */
interface SessionBase extends StorageOwner {
  readonly cwd:WorkingDirectory | null
  readonly commands:CommandCatalog
  readonly id:string; readonly selected_model:ModelRef | null; readonly usage:Usage
  readonly context:{readonly limit_tokens:number | null}
  readonly turns:Collection<number,Turn>; readonly messages:Collection<string,Message>
}
/** 通过 kind === "project" 收窄后可直接访问所属项目。 */
export interface ProjectSession extends SessionBase { readonly kind:'project'; readonly project:Project }
/** 未加入任何项目的独立会话。 */
export interface StandaloneSession extends SessionBase { readonly kind:'standalone'; readonly project?:never }
/** 触发会话；历史由当前步骤可见的宿主记录构造。 */
export type Session = ProjectSession | StandaloneSession
/** 一个用户轮次可能包含多个工具续步。 */
export interface Turn {
  readonly number:number; readonly session:Session; readonly usage:Usage; readonly steps:Collection<number,Step>
}
/** 一个步骤的用量汇总其所有请求尝试（含重试）。 */
export interface Step {
  readonly number:number; readonly turn:Turn; readonly usage:Usage; readonly locked_model:ModelRef | null
  readonly attempts:Collection<string,Attempt>
}
/** 模型的一次请求尝试。尚未上报时 usage 为 null。 */
export interface Attempt {readonly id:string; readonly step:Step; readonly usage:Usage | null}
/** 消息文本与部件快照，不可直接修改历史消息。 */
export interface Message {
  readonly id:string; readonly session:Session; readonly role:'user'|'assistant'|'tool'; readonly seq:number
  readonly text:string; readonly content:Content
  /** 按 UTF-16 下标截取引用，结束下标不包含在内。 */
  quote(range?:{start:number; end:number}):Quote
}

/** 已暂存的投递意图索引。 */
export interface Pending {readonly index:number; readonly kind:'message'}
/** 本次发送计划，send 仅暂存，处理函数返回 null 后宿主才执行。 */
export interface Submission {
  readonly session:Session; readonly content:Content; readonly intents:readonly Pending[]
  mode:Mode; original_policy:'first' | 'each' | 'manual'; dispatch_policy:'enqueue' | 'after_success'
  /** 按当前策略暂存消息；不会立即唤醒会话。 */
  send(content:Part | Content):Pending
  /** 丢弃已暂存的发送意图。 */
  discard():void
  /** 预览暂存数量、字节数和校验结果。 */
  preview():Promise<{readonly message_count:number; readonly bytes:number; readonly errors:readonly string[]}>
}

/** 按命名空间共享变量。用 satisfies VariableSchema 保留键名；空数组要注明元素类型。 */
export interface VariableSchema {
  /** 同一命名空间应共用一份声明。不同用途请使用不同名称。 */
  readonly namespace:string
  /** 按会话隔离，跨绑定、跨脚本工作区共享。 */
  readonly session?:VariableDefaults
  /** 仅执行脚本所在工作区的所有绑定共享。 */
  readonly workspace?:VariableDefaults
  /** 当前 DSH 配置下跨会话和脚本工作区共享，重启保留。 */
  readonly global?:VariableDefaults
}
type VariableScalar = string | number | boolean
type VariableDefaults = Readonly<Record<string, VariableScalar | readonly VariableScalar[]>>
type WideScalar<T> = T extends number ? number : T extends boolean ? boolean : string
type VariableType<T> = T extends readonly (infer V)[] ? readonly WideScalar<V>[] : WideScalar<T>

/** 每个操作由宿主串行处理。读取返回快照，未写入时使用声明的默认值。 */
export interface Variable<T> {
  /** 读取最新值。 */
  get():Promise<T>
  /** 持久保存新值。 */
  set(value:T):Promise<void>
  /** 删除已保存值，后续读取使用默认值。 */
  reset():Promise<void>
  /** 是否有已保存值（与是否等于默认值无关）。 */
  exists():Promise<boolean>
  /** 当前值等于 expected 才原子替换；返回是否替换。 */
  compare_and_set(expected:T, next:T):Promise<boolean>
}
export interface NumberVariable extends Variable<number> {
  /** 原子加，默认加一，返回新值。 */
  increment(amount?:number):Promise<number>
  /** 原子减，默认减一，返回新值。 */
  decrement(amount?:number):Promise<number>
  /** 仅当新值更大才写入，适合按轮次去重。 */
  set_if_greater(value:number):Promise<boolean>
}
export interface BooleanVariable extends Variable<boolean> {
  /** 反转并返回新值。 */
  toggle():Promise<boolean>
}
export interface ArrayVariable<T> extends Variable<readonly T[]> {
  /** 原子追加，返回新长度。 */
  push(value:T):Promise<number>
  /** 保存空数组。与 reset 不同，不会恢复为初始数组。 */
  clear():Promise<void>
}
type VariableHandle<T> = [T] extends [number] ? NumberVariable : [T] extends [boolean] ? BooleanVariable :
  [T] extends [readonly (infer V)[]] ? ArrayVariable<V> : Variable<T>
/** 只包含声明过且本事件有权使用的作用域。 */
export type Variables<D extends VariableSchema, HasSession extends boolean> = {
  readonly [S in keyof D as S extends 'workspace' | 'global' | (HasSession extends true ? 'session' : never) ? S : never]: {
    readonly [K in keyof D[S]]: VariableHandle<VariableType<D[S][K]>>
  }
}

type SessionEvent = EventsMatching<{scope:'session'}>
type MemberEvent = EventsMatching<{scope:'member'}>
type WriteEvent = EventsMatching<{action:'edit'|'command'}>
type InputEvent = Extract<EventName, \`input.\${string}\`>
type AtTurn = EventsMatching<{depth:'turn'|'step'|'attempt'}>
type AtStep = EventsMatching<{depth:'step'|'attempt'}>
type AtAttempt = EventsMatching<{depth:'attempt'}>
type AtMessage = EventsMatching<{message:true}>

/** 绑定事件的载荷。timestamp 为毫秒时间戳，轮次和步骤从 1 开始。 */
export type EventOf<K extends EventName> = K extends EventName ? Readonly<{type:K; timestamp:number} & EventData[K]> &
  (K extends SessionEvent ? {readonly sessionId:string} : {}) &
  (K extends Editable ? {text:string} & (K extends InputEvent ? {mode:Mode} : {}) : {}) : never
export type ScriptEvent = EventOf<EventName>
/** 默认导出异步处理器。观察事件无返回值，编辑事件返回事件或 null，命令返回 null 或错误。 */
export type Handler<K extends EventName> = (event:EventOf<K>, ctx:Context<K>) =>
  K extends Editable ? Promise<EventOf<K> | null> :
  K extends 'command.invoked' ? Promise<null | {kind:'error'; text:string}> : Promise<void>

type CurrentStep<K> = Step & (K extends AtAttempt ? {readonly attempt:Attempt} : {})
type CurrentTurn<K> = Turn & (K extends AtStep ? {readonly step:CurrentStep<K>} : {})
type EventSession<K> = (K extends WriteEvent ? Writable<Session> & {readonly project?:Writable<Project>} : Session) &
  (K extends AtTurn ? {readonly turn:CurrentTurn<K>} : {}) &
  (K extends AtMessage ? {readonly message:Message} : {})
type SubmissionRun = HookRun & {readonly hook:Writable<Hook>; readonly submission:Submission; readonly media:MediaFactory}

/** 公共能力与事件修改权无关。可用的方法总是返回确定的资源。 */
export interface BaseContext<R extends HookRun = HookRun, HasSession extends boolean = false> {
  /** 获取本次调用的服务方、模型和容量快照。 */
  get_settings():Settings
  /** 工作台确认的入口静态配置（包含默认值）。 */
  get_config():Readonly<Record<string,number|boolean|string>>
  /** 获取执行标识、绑定、截止时间及调试日志。 */
  get_run():R
  /** 脚本所在工作区，区别于工作区事件的被操作目标。 */
  get_script_workspace():ScriptWorkspace
  /** 会话事件通知来源会话；项目及工作区事件向当前在线界面发送全局通知。 */
  get_client():Client
  /** 绑定共享变量。只有会话事件及项目成员事件可用 session 变量。
   * @example
   * const schema = {namespace:'monitor',session:{last:0},global:{limit:0.9}} satisfies VariableSchema
   * const vars = ctx.get_vars(schema)
   * if (await vars.session.last.set_if_greater(event.turn)) ctx.get_client().notify('本轮首次提醒')
   */
  get_vars<D extends VariableSchema>(schema:D):Variables<D,HasSession>
}
export interface SessionAccess<S extends Session = Session> {
  /** 触发事件的会话，含历史、累计用量、命令及当前事件关联资源。 */
  get_session():S
}
export interface TurnAccess<T extends Turn = Turn> {
  /** 触发轮次，与 get_session().turn 是同一个对象。 */
  get_turn():T
}
export interface StepAccess<S extends Step = Step> {
  /** 触发步骤，并非历史中的最后一步。 */
  get_step():S
}
export interface AttemptAccess {
  /** 触发本次流事件的请求尝试。 */
  get_attempt():Attempt
}
export interface MessageAccess {
  /** 触发消息的快照，未写入历史的草稿 seq 为 0。 */
  get_message():Message
}
export interface SubmissionAccess {
  /** 暂存替换投递；返回 null 时才采纳。 */
  get_submission():Submission
  /** 创建本次投递可用的媒体源。 */
  get_media():MediaFactory
}
export interface ProjectAccess<P extends ProjectSummary = Project> {
  /** 关联项目；project.closed 仅有标识和名称。 */
  get_project():P
}
export interface MemberAccess {
  /** 项目成员变化仅保证关联会话的标识，不打开该会话。 */
  get_session_ref():{readonly id:string}
}
export interface WorkspaceAccess {
  /** 事件目标工作区，可以不同于执行脚本所在工作区。 */
  get_workspace():ScriptWorkspace
}

export type SessionContext<K extends SessionEvent> = BaseContext<K extends WriteEvent ? SubmissionRun : HookRun,true> &
  SessionAccess<EventSession<K>> & (K extends AtTurn ? TurnAccess<CurrentTurn<K>> : {}) &
  (K extends AtStep ? StepAccess<CurrentStep<K>> : {}) & (K extends AtAttempt ? AttemptAccess : {}) &
  (K extends AtMessage ? MessageAccess : {}) & (K extends WriteEvent ? SubmissionAccess : {})
type ContextFor<K extends EventName> = K extends SessionEvent ? SessionContext<K> :
  K extends MemberEvent ? BaseContext<HookRun,true> & ProjectAccess & MemberAccess :
  K extends EventsMatching<{scope:'closed'}> ? BaseContext & ProjectAccess<ProjectSummary> :
  K extends EventsMatching<{scope:'project'}> ? BaseContext & ProjectAccess : BaseContext & WorkspaceAccess
/** 按事件名索引的能力组合。未关联的资源不会出现在补全中。 */
export type ContextMap = { [K in EventName]: ContextFor<K> }
export type Context<K extends EventName> = ContextMap[K]
`,
  "index.js": `// src/shared/events.ts
function spec(label, fields, scope, depth, action, message) {
  return { label, fields, scope, depth, action, message };
}
var events = {
  "command.invoked": spec("脚本命令执行", "commandId:string; name:string; rawInput:string; text:string; attachmentCount:number", "session", "base", "command", false),
  "command.started": spec("原生命令开始", "commandId:string; name:string", "session", "base", "observe", false),
  "command.finished": spec("原生命令完成", "commandId:string; status:string; durationMs:number", "session", "base", "observe", false),
  "command.failed": spec("原生命令失败", "commandId:string; errorCode:string; message:string", "session", "base", "observe", false),
  "project.opened": spec("项目打开", "projectId:string; name:string", "project", "base", "observe", false),
  "project.closed": spec("项目关闭", "projectId:string", "closed", "base", "observe", false),
  "project.renamed": spec("项目改名", "projectId:string; name:string", "project", "base", "observe", false),
  "project.sessionAdded": spec("会话加入项目", "projectId:string; sessionId:string", "member", "base", "observe", false),
  "project.sessionRemoved": spec("会话移出项目", "projectId:string; sessionId:string", "member", "base", "observe", false),
  "input.enter": spec("用户输入回车", "text:string; mode:Mode; attachmentCount:number", "session", "base", "edit", false),
  "input.sendClicked": spec("点击发送", "text:string; mode:Mode; attachmentCount:number", "session", "base", "observe", false),
  "input.beforeSubmit": spec("普通输入提交前", 'text:string; mode:Mode; attachmentCount:number; source:"enter"|"button"; submissionId:string', "session", "base", "edit", false),
  "prompt.beforeSend": spec("提示词发送前", "messageId:string; turn:number; step:number; text:string", "session", "step", "edit", true),
  "prompt.afterSend": spec("提示词发送后", "messageId:string; turn:number; step:number; text:string", "session", "step", "observe", true),
  "inbox.inserted": spec("消息入队", "messageId:string; queue:Mode; position:number", "session", "base", "observe", false),
  "inbox.claimed": spec("消息出队", "messageId:string; turn:number", "session", "turn", "observe", false),
  "inbox.discarded": spec("移除排队消息", "messageId:string", "session", "base", "observe", false),
  "agent.created": spec("代理创建", "agentId:string; source:string", "session", "base", "observe", false),
  "agent.disposed": spec("代理释放", "agentId:string", "session", "base", "observe", false),
  "agent.statusChanged": spec("代理状态变化", "agentId:string; status:string", "session", "base", "observe", false),
  "agent.turnStopping": spec("轮次准备结束", "turn:number", "session", "turn", "observe", false),
  "agent.error": spec("代理错误", "turn:number; step:number; message:string", "session", "step", "observe", false),
  "turn.started": spec("轮次开始", "turn:number", "session", "turn", "observe", false),
  "turn.completed": spec("轮次正常结束", "turn:number; reason:string; stepCount:number", "session", "turn", "observe", false),
  "turn.cancelled": spec("轮次已取消", "turn:number; reason:string; stepCount:number", "session", "turn", "observe", false),
  "turn.blocked": spec("轮次被阻止", "turn:number; reason:string; stepCount:number", "session", "turn", "observe", false),
  "turn.failed": spec("轮次失败", "turn:number; reason:string; stepCount:number", "session", "turn", "observe", false),
  "turn.limitReached": spec("轮次达到令牌上限", "turn:number; reason:string; stepCount:number", "session", "turn", "observe", false),
  "turn.interrupted": spec("轮次中断", "turn:number; reason:string; stepCount:number", "session", "turn", "observe", false),
  "step.proposed": spec("步骤提案", "turn:number; step:number; messageIds:readonly string[]", "session", "step", "observe", false),
  "step.started": spec("步骤开始", "turn:number; step:number", "session", "step", "observe", false),
  "step.ended": spec("步骤结束", "turn:number; step:number; durationMs:number", "session", "step", "observe", false),
  "message.userCommitted": spec("用户消息写入", "messageId:string; text:string; attachmentIds:readonly string[]", "session", "base", "observe", true),
  "message.assistantCommitted": spec("助手消息写入", "turn:number; step:number; messageId:string; text:string; interrupted:boolean", "session", "step", "observe", true),
  "message.toolCommitted": spec("工具消息写入", "turn:number; step:number; messageId:string; callId:string; isError:boolean", "session", "step", "observe", false),
  "message.systemChanged": spec("系统消息更新", "turn:number; step:number; messageId:string", "session", "step", "observe", false),
  "message.developerChanged": spec("开发者消息更新", "turn:number; step:number; messageId:string", "session", "step", "observe", false),
  "assistant.attemptRecorded": spec("模型尝试写入", "turn:number; step:number; seq:number", "session", "step", "observe", false),
  "assistant.textCompleted": spec("助手文本完成", "turn:number; step:number; messageId:string; text:string", "session", "step", "observe", true),
  "assistant.interrupted": spec("助手输出中断", "turn:number; step:number; messageId:string; text:string", "session", "step", "observe", true),
  "assistant.toolCallsReady": spec("工具调用已生成", "turn:number; step:number; messageId:string; callIds:readonly string[]; names:readonly string[]", "session", "step", "observe", false),
  "assistant.firstText": spec("首次输出文本", "turn:number; step:number; attemptId:string; delta:string", "session", "attempt", "observe", false),
  "tool.requested": spec("模型请求工具", "turn:number; step:number; callId:string; name:string", "session", "step", "observe", false),
  "tool.settled": spec("工具调用结算", "turn:number; step:number; callId:string; isError:boolean", "session", "step", "observe", false),
  "tool.groupEnded": spec("本步工具调用完成", "turn:number; step:number; callIds:readonly string[]; failedIds:readonly string[]", "session", "step", "observe", false),
  "request.headerChanged": spec("请求头更新", "turn:number; step:number; reason:string; startsSeries:boolean", "session", "step", "observe", false),
  "request.contextChanged": spec("请求路由更新", "turn:number; step:number; provider:string; model:string; contextLimit?:number", "session", "step", "observe", false),
  "model.capacityChanged": spec("模型容量变化", "oldLimit:number; newLimit:number", "session", "base", "observe", false),
  "usage.requestRecorded": spec("单次请求用量（含重试与压缩，按请求标识去重）", 'requestId:string; kind:"normal"|"retry"|"compaction"; provider:string|null; model:string|null; usage:Usage', "session", "base", "observe", false),
  "usage.compactionRecorded": spec("压缩请求用量结算（不并入步骤统计）", "requestId:string; compactionId:string; provider:string|null; model:string|null; usage:Usage; beforeTokens:number|null; afterTokens:number|null", "session", "base", "observe", false),
  "compaction.started": spec("开始压缩上下文", "compactionId:string", "session", "base", "observe", false),
  "compaction.completed": spec("压缩已完成", "compactionId:string", "session", "base", "observe", false),
  "compaction.failed": spec("压缩失败", "compactionId:string; error:string", "session", "base", "observe", false),
  "compaction.cancelled": spec("压缩已取消", "compactionId:string; error:string", "session", "base", "observe", false),
  "usage.stepRecorded": spec("步骤用量结算", "turn:number; step:number; usage:Usage", "session", "step", "observe", false),
  "usage.turnSummed": spec("轮次用量汇总", "turn:number; usage:Usage; partial:boolean", "session", "turn", "observe", false),
  "stream.started": spec("模型流开始", "turn:number; step:number; attemptId:string", "session", "attempt", "observe", false),
  "stream.blockOpened": spec("模型流内容块开始", "turn:number; step:number; attemptId:string; index:number; blockType:string", "session", "attempt", "observe", false),
  "stream.blockClosed": spec("模型流内容块结束", "turn:number; step:number; attemptId:string; index:number; blockType:string", "session", "attempt", "observe", false),
  "stream.textDelta": spec("模型流文本增量", "turn:number; step:number; attemptId:string; index:number; seq:number; delta:string", "session", "attempt", "observe", false),
  "stream.toolArgsDelta": spec("模型流工具参数增量", "turn:number; step:number; attemptId:string; index:number; callId:string; bytes:number", "session", "attempt", "observe", false),
  "stream.usage": spec("模型流用量更新", "turn:number; step:number; attemptId:string; usage:Usage", "session", "attempt", "observe", false),
  "stream.finish": spec("模型流输出结束", "turn:number; step:number; attemptId:string; reason:string", "session", "attempt", "observe", false),
  "stream.committed": spec("模型流持久化完成", "turn:number; step:number; attemptId:string; eventType:string; seq:number", "session", "attempt", "observe", false),
  "stream.abandoned": spec("模型流放弃写入", "turn:number; step:number; attemptId:string", "session", "attempt", "observe", false),
  "workspace.created": spec("脚本工作区创建", "workspaceId:string; name:string", "workspace", "base", "observe", false),
  "workspace.renamed": spec("脚本工作区改名", "workspaceId:string; name:string; previous:string", "workspace", "base", "observe", false),
  "workspace.enabled": spec("脚本工作区开启", "workspaceId:string; name:string", "workspace", "base", "observe", false),
  "workspace.disabled": spec("脚本工作区关闭", "workspaceId:string; name:string", "workspace", "base", "observe", false),
  "hook.bound": spec("脚本绑定", "workspaceId:string; hookId:string; eventType:string; entry:string", "workspace", "base", "observe", false),
  "hook.unbound": spec("脚本解绑", "workspaceId:string; hookId:string; eventType:string; entry:string", "workspace", "base", "observe", false),
  "hook.manuallyEnabled": spec("脚本启用", "workspaceId:string; hookId:string; eventType:string; entry:string", "workspace", "base", "observe", false),
  "hook.manuallyDisabled": spec("脚本停用", "workspaceId:string; hookId:string; eventType:string; entry:string", "workspace", "base", "observe", false),
  "editor.saved": spec("保存脚本文件", "workspaceId:string; path:string; revision:string; previousRevision:string", "workspace", "base", "observe", false)
};
var eventNames = Object.keys(events);
var canSubmit = (key) => events[key].action !== "observe";
var workspaceEvent = (key) => events[key].scope === "workspace";
var hasSessionId = (key) => ["session", "member"].includes(events[key].scope);
var hasTurn = (key) => events[key].depth !== "base";
var hasStep = (key) => ["step", "attempt"].includes(events[key].depth);
var hasAttempt = (key) => events[key].depth === "attempt";

// src/sandbox/domain/media.ts
var enc = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
function base64(bytes) {
  if (bytes.length > 1024 * 1024) throw Error("MEDIA_TOO_LARGE");
  let result = "";
  for (let i = 0; i < bytes.length; i += 3) {
    const n = bytes[i] << 16 | (bytes[i + 1] ?? 0) << 8 | (bytes[i + 2] ?? 0);
    result += enc[n >>> 18] + enc[n >>> 12 & 63] + (i + 1 < bytes.length ? enc[n >>> 6 & 63] : "=") + (i + 2 < bytes.length ? enc[n & 63] : "=");
  }
  return result;
}
var Media = class {
  #inputs = /* @__PURE__ */ new WeakMap();
  lookup(part) {
    return this.#inputs.get(part);
  }
  bytes(name, media_type, data) {
    if (!(data instanceof Uint8Array)) throw Error("INVALID_BYTES");
    return this.base64(name, media_type, base64(data));
  }
  base64(name, media_type, data) {
    if (!name || name.length > 180 || /[\\/\\\\\\x00-\\x1f]/.test(name) || !data || data.length > 1398104 || data.length % 4 || !/^[A-Za-z0-9+/]+={0,2}$/.test(data)) throw Error("INVALID_MEDIA");
    const size = data.length / 4 * 3 - (data.endsWith("==") ? 2 : data.endsWith("=") ? 1 : 0);
    if (size > 1048576) throw Error("MEDIA_TOO_LARGE");
    return Object.freeze({
      as_image: async () => {
        if (!/^image\\/(png|jpeg|webp|gif)$/.test(media_type)) throw Error("INVALID_IMAGE_TYPE");
        const image = Object.freeze({ kind: "image", name, media_type, size, width: null, height: null });
        this.#inputs.set(image, { type: "image", name, mediaType: media_type, data });
        return image;
      },
      as_file: async () => {
        const file = Object.freeze({ kind: "file", name, size });
        this.#inputs.set(file, { type: "file", name, data });
        return file;
      }
    });
  }
};
function workingDirectory(root) {
  const entry = (target, input) => {
    const path = input.replace(/\\/$/, "");
    if (!path || path.length > 800 || path.split("/").some((x) => !x || x === "." || x === ".." || /[\\x00-\\x1f\\\\:"]/u.test(x))) throw Error("INVALID_REFERENCE");
    const name = path + (target === "directory" ? "/" : "");
    const text = /\\s/.test(name) ? '@"' + name + '"' : "@" + name;
    const reference = Object.freeze({ kind: "reference", target, path: name, text });
    return Object.freeze({ path: name, reference });
  };
  return Object.freeze({
    path: root,
    async get_file(path) {
      return entry("file", path);
    },
    async get_directory(path) {
      return entry("directory", path);
    }
  });
}

// src/sandbox/domain/values.ts
var freeze = Object.freeze;
function readonly(value) {
  if (value && typeof value === "object" && !Object.isFrozen(value)) {
    freeze(value);
    for (const item of Object.values(value)) readonly(item);
  }
  return value;
}
function collection(data, key) {
  let index;
  return freeze({
    async get(k) {
      index ??= new Map(data.map((item) => [key(item), item]));
      return index.get(k) ?? null;
    },
    async *query() {
      yield* data;
    }
  });
}
function byteLength(text) {
  let n = 0;
  for (const c of text) {
    const cp = c.codePointAt(0);
    n += cp < 128 ? 1 : cp < 2048 ? 2 : cp < 65536 ? 3 : 4;
  }
  return n;
}

// src/sandbox/domain/content.ts
var Content = class {
  parts;
  constructor(...parts) {
    this.parts = freeze([...parts]);
    freeze(this);
  }
  get_images() {
    return freeze(this.parts.filter((part) => typeof part !== "string" && part.kind === "image"));
  }
  get_files() {
    return freeze(this.parts.filter((part) => typeof part !== "string" && part.kind === "file"));
  }
  get_references() {
    return freeze(this.parts.filter((part) => typeof part !== "string" && part.kind === "reference"));
  }
  get_quotes() {
    return freeze(this.parts.filter((part) => typeof part !== "string" && part.kind === "quote"));
  }
  get_attachments() {
    return freeze(this.parts.filter((part) => typeof part !== "string" && (part.kind === "image" || part.kind === "file")));
  }
};

// src/sandbox/domain/session.ts
function sessionOf({ snapshot: s, event }, owner) {
  const project = !s.project ? null : freeze({
    id: s.project.id,
    name: s.project.name,
    root: freeze({ path: s.project.path }),
    ...owner("project"),
    sessions: collection(s.project.members.map((id) => freeze({ id, project_id: s.project.id })), (item) => item.id)
  });
  const summary = project && freeze({ id: project.id, name: project.name });
  const definitions = s.commands.map((data) => {
    const command = freeze({ ...data, prepare(raw_input, attachments = []) {
      if (attachments.length && (!data.accepts_attachments || data.name === "goal" && /^\\s*(pause|resume|clear)(?:\\s|$)/.test(raw_input))) throw Error("ATTACHMENTS_NOT_ALLOWED");
      return freeze({ kind: "command", command, raw_input, attachments: freeze([...attachments]) });
    } });
    return command;
  });
  const commands = freeze({ ...collection(definitions, (d) => d.name), async parse(line) {
    const match = /^\\/([a-z][a-z0-9_-]*)(?=$|[\\t\\n\\r ])/.exec(line);
    const command = match && definitions.find((d) => d.name === match[1]);
    return command && match ? command.prepare(line.slice(match[0].length)) : null;
  } });
  const { history } = s;
  const turns = [];
  const messages = [];
  const membership = project ? { kind: "project", project } : { kind: "standalone" };
  let currentTurn, currentStep, currentAttempt, currentMessage;
  const session = {
    ...membership,
    commands,
    cwd: s.cwd ? workingDirectory(s.cwd) : null,
    id: String(event.sessionId),
    selected_model: s.model,
    usage: history.usage,
    context: freeze({ limit_tokens: history.limit }),
    ...owner("session"),
    turns: collection(turns, (t) => t.number),
    messages: collection(messages, (m) => m.id)
  };
  for (const t of history.turns) {
    const steps = [];
    const turn = { number: t.number, session, usage: t.usage, steps: collection(steps, (step) => step.number) };
    for (const item of t.steps) {
      const attempts = [];
      const step = { number: item.number, turn, usage: item.usage, locked_model: item.model, attempts: collection(attempts, (a) => a.id) };
      for (const a of item.attempts) attempts.push(freeze({ ...a, step }));
      if (event.turn === t.number && event.step === item.number) {
        const attempt = attempts.find((a) => a.id === event.attemptId);
        currentStep = step;
        currentAttempt = attempt;
        if (attempt) Object.assign(step, { attempt });
        Object.assign(turn, { step });
      }
      steps.push(freeze(step));
    }
    turns.push(freeze(turn));
    if (event.turn === t.number) {
      currentTurn = turn;
      Object.assign(session, { turn });
    }
  }
  const related = events[s.type].message && typeof event.messageId === "string" ? event.messageId : void 0;
  const rows = [...history.messages];
  if (related !== void 0 && !rows.some((m) => m.id === related)) {
    const user = s.type.startsWith("prompt.") || s.type === "message.userCommitted";
    rows.push({ id: related, role: user ? "user" : "assistant", seq: 0, text: String(event.text ?? "") });
  }
  for (const [index, m] of rows.entries()) {
    const message = freeze({
      ...m,
      session,
      content: new Content(m.text),
      quote({ start, end } = { start: 0, end: m.text.length }) {
        const splits = (i) => /[\\uD800-\\uDBFF]/.test(m.text.charAt(i - 1)) && /[\\uDC00-\\uDFFF]/.test(m.text.charAt(i));
        if (!Number.isInteger(start) || !Number.isInteger(end) || start < 0 || end < start || end > m.text.length || splits(start) || splits(end)) throw Error("INVALID_RANGE");
        return freeze({ kind: "quote", message_id: m.id, text: m.text.slice(start, end) });
      }
    });
    if (index < history.messages.length) messages.push(message);
    if (related === m.id) {
      currentMessage = message;
      Object.assign(session, { message });
    }
  }
  return { session, project, summary, currentTurn, currentStep, currentAttempt, currentMessage };
}

// src/sandbox/domain/settings.ts
function settingsOf(providers) {
  const entries = providers.map((p) => ({ ...p, models: p.models.map((model) => ({
    ...model,
    estimate_tokens(text) {
      return Math.ceil(byteLength(text) / 4);
    }
  })) }));
  const get_provider = (id) => entries.find((p) => p.id === id) ?? null;
  return readonly({
    providers: entries,
    get_provider,
    get_models: () => freeze(entries.flatMap((p) => p.models)),
    get_model: ({ provider_id, model_id }) => get_provider(provider_id)?.models.find((m) => m.model_id === model_id) ?? null
  });
}

// src/sandbox/domain/submission.ts
function submissionFor(session, content, canSend, media) {
  const originals = content.get_attachments();
  const messages = [];
  const plan = { mode: "queue", original_policy: "first", dispatch_policy: "enqueue", messages };
  let bytes = 0;
  const unlocked = () => {
    if (messages.length) throw Error("OPTIONS_LOCKED");
  };
  const missing = () => originals.some((_, i) => !messages.some((parts) => parts.includes(i)));
  const submission = freeze({
    session,
    content,
    get intents() {
      return freeze(messages.map((_, index) => freeze({ index, kind: "message" })));
    },
    get mode() {
      return plan.mode;
    },
    set mode(value) {
      unlocked();
      plan.mode = value;
    },
    get original_policy() {
      return plan.original_policy;
    },
    set original_policy(value) {
      unlocked();
      plan.original_policy = value;
    },
    get dispatch_policy() {
      return plan.dispatch_policy;
    },
    set dispatch_policy(value) {
      unlocked();
      plan.dispatch_policy = value;
    },
    send(body) {
      if (!canSend) throw Error("DELIVERY_UNAVAILABLE");
      if (messages.length >= 8 || plan.mode === "steer" && (messages.length || plan.dispatch_policy !== "enqueue")) throw Error("INVALID_DELIVERY");
      const parts = (body instanceof Content ? body.parts : [body]).map((p) => {
        if (typeof p === "string") return p;
        if (p.kind === "quote" || p.kind === "reference") return p.text;
        const encoded = media.lookup(p);
        if (encoded) return encoded;
        const index = originals.indexOf(p);
        if (index < 0) throw Error("UNBOUND_ATTACHMENT");
        return index;
      });
      if (!parts.some((p) => typeof p !== "string" || p.trim())) throw Error("EMPTY_INPUT");
      const size = byteLength(parts.filter((p) => typeof p === "string").join(""));
      if (bytes + size > 65536) throw Error("DELIVERY_TOO_LARGE");
      bytes += size;
      return freeze({ kind: "message", index: messages.push(parts) - 1 });
    },
    discard() {
      messages.length = 0;
      bytes = 0;
    },
    async preview() {
      return { message_count: messages.length, bytes, errors: plan.original_policy === "manual" && missing() ? ["UNASSIGNED_PART"] : [] };
    }
  });
  return { submission, plan };
}

// src/shared/variables.ts
var scopes = ["session", "workspace", "global"];
function variableKey(request, profile, workspace, session) {
  const { scope, namespace, key } = request;
  if (scope === "session" && !session) throw Error("SESSION_UNAVAILABLE");
  const owner = scope === "global" ? "" : scope === "workspace" ? workspace : session;
  return JSON.stringify(["variable", profile, scope, owner, namespace, key]);
}
function scalar(value) {
  return typeof value === "string" || typeof value === "boolean" || typeof value === "number" && Number.isFinite(value);
}
function validVariable(value) {
  return scalar(value) || Array.isArray(value) && value.every(scalar);
}
function matches(initial, value) {
  if (!validVariable(value)) return false;
  if (!Array.isArray(initial)) return typeof initial === typeof value;
  if (!Array.isArray(value)) return false;
  const kinds = new Set(initial.map((item) => typeof item));
  return !kinds.size || value.every((item) => kinds.has(typeof item));
}
function evaluateVariable({ initial, action, args }, saved) {
  if (!validVariable(initial)) throw Error("INVALID_VARIABLE_DEFAULT");
  const current = saved === void 0 ? initial : saved;
  if (action === "exists") return { result: saved !== void 0 };
  if (action === "reset") return { remove: true };
  if (!matches(initial, current)) throw Error("VARIABLE_TYPE_MISMATCH");
  const [arg, next] = args;
  switch (action) {
    case "get":
      return { result: current };
    case "set":
      if (matches(initial, arg)) return { write: arg };
      break;
    case "compare_and_set":
      if (!matches(initial, arg) || !matches(initial, next)) break;
      return JSON.stringify(current) === JSON.stringify(arg) ? { write: next, result: true } : { result: false };
    case "increment":
    case "decrement": {
      const by = args.length ? arg : 1;
      if (typeof current !== "number" || typeof by !== "number") break;
      const value = action === "increment" ? current + by : current - by;
      if (!Number.isFinite(value)) throw Error("VARIABLE_OVERFLOW");
      return { write: value, result: value };
    }
    case "set_if_greater":
      if (typeof current !== "number" || typeof arg !== "number" || !Number.isFinite(arg)) break;
      return arg > current ? { write: arg, result: true } : { result: false };
    case "toggle":
      if (typeof current === "boolean") return { write: !current, result: !current };
      break;
    case "push":
      if (Array.isArray(current) && scalar(arg) && matches(initial, [arg])) {
        return { write: [...current, arg], result: current.length + 1 };
      }
      break;
    case "clear":
      if (Array.isArray(current)) return { write: [] };
      break;
  }
  throw Error("INVALID_VARIABLE_OPERATION");
}

// src/sandbox/variables.ts
function bindVariables(schema, session, request) {
  const { namespace } = schema;
  if (typeof namespace !== "string" || !namespace.trim() || namespace.length > 128) throw Error("INVALID_VARIABLE_NAMESPACE");
  const groups = {};
  for (const scope of scopes) {
    const defaults = schema[scope];
    if (!defaults || scope === "session" && !session) continue;
    const entries = Object.entries(defaults).map(([key, value]) => {
      if (!key || key.length > 256 || !validVariable(value)) throw Error("INVALID_VARIABLE_DEFAULT: " + key);
      const initial = Array.isArray(value) ? [...value] : value;
      const call = (action, ...args) => request("variable", { scope, namespace, key, initial, action, args });
      const handle = {
        get: () => call("get"),
        exists: () => call("exists"),
        reset: () => call("reset"),
        set: (v) => call("set", v),
        compare_and_set: (old, next) => call("compare_and_set", old, next),
        ...typeof value === "number" ? {
          increment: (n = 1) => call("increment", n),
          decrement: (n = 1) => call("decrement", n),
          set_if_greater: (n) => call("set_if_greater", n)
        } : {},
        ...typeof value === "boolean" ? { toggle: () => call("toggle") } : {},
        ...Array.isArray(value) ? { push: (v) => call("push", v), clear: () => call("clear") } : {}
      };
      return [key, freeze(handle)];
    });
    groups[scope] = freeze(Object.fromEntries(entries));
  }
  return freeze(groups);
}

// src/sandbox/resources.ts
function resources(s, transport) {
  const request = async (op, args) => {
    const reply = JSON.parse(await transport.request(JSON.stringify({ op, ...args })));
    if (reply.error) throw Error(reply.error);
    return readonly(reply.result);
  };
  const owner = (owner2) => {
    const store = (kind) => {
      const read = {
        get: (key) => request("get", { owner: owner2, kind, key }),
        has: async (key) => await read.get(key) !== null
      };
      if (!s.writable) return freeze(read);
      return freeze({
        ...read,
        set: (key, value, options) => request("set", { owner: owner2, kind, key, value, options }),
        delete: (key, options) => request("delete", { owner: owner2, kind, key, options })
      });
    };
    return { state: store("state"), cache: store("cache") };
  };
  function workspace(data) {
    const root = freeze({
      path: data.root,
      list: () => request("list", { id: data.id }),
      async get_file(path) {
        const text = await request("read", { id: data.id, path });
        return freeze({ path, async read_text() {
          return text;
        } });
      }
    });
    return freeze({ ...data, root, hooks: collection(data.hooks, (h) => h.id) });
  }
  const ws = workspace(s.workspace);
  const target = s.target?.id === ws.id ? ws : s.target && workspace(s.target);
  const hook = freeze({ ...s.hook, workspace: ws, ...owner("hook") });
  const logAt = (level) => (text) => transport.post(JSON.stringify({ kind: "log", level, text: String(text).slice(0, 4096) }));
  const log = freeze({ info: logAt("info"), warn: logAt("warn"), error: logAt("error") });
  const client = freeze({ notify(text, { level = "info", hold_ms } = {}) {
    transport.post(JSON.stringify({ kind: "notify", text: String(text).trim().slice(0, 500), level, holdMs: hold_ms }));
  } });
  const variables = (schema) => bindVariables(schema, hasSessionId(s.type), request);
  return { owner, hook, target, client, log, variables };
}

// src/sandbox/sdk.ts
async function invoke(input, transport, load) {
  const { snapshot: s, event } = input;
  const settings = settingsOf(s.providers);
  readonly(s);
  const { owner, hook, target, client, log, variables } = resources(s, transport);
  const { session, project, summary, currentTurn, currentStep, currentAttempt, currentMessage } = sessionOf(input, owner);
  freeze(session);
  const factory = new Media();
  const media = freeze({ bytes: factory.bytes.bind(factory), base64: factory.base64.bind(factory) });
  const { submission, plan } = submissionFor(session, new Content(...s.parts), s.canSend, factory);
  const run = freeze({ id: s.id, root_id: s.root_id, deadline_ms: s.deadline_ms, hook, log, ...s.writable ? { submission, media } : {} });
  const { scope, message } = events[s.type];
  const member = freeze({ id: event.sessionId });
  const ctx = freeze({
    get_config: () => s.settings ?? freeze({}),
    get_settings: () => settings,
    get_run: () => run,
    get_script_workspace: () => hook.workspace,
    get_client: () => client,
    get_vars: variables,
    ...scope === "session" ? { get_session: () => session } : {},
    ...scope === "workspace" ? { get_workspace: () => target } : {},
    ...scope === "project" || scope === "member" || scope === "closed" ? { get_project: () => scope === "closed" ? summary : project } : {},
    ...scope === "member" ? { get_session_ref: () => member } : {},
    ...hasTurn(s.type) ? { get_turn: () => currentTurn } : {},
    ...hasStep(s.type) ? { get_step: () => currentStep } : {},
    ...hasAttempt(s.type) ? { get_attempt: () => currentAttempt } : {},
    ...message ? { get_message: () => currentMessage } : {},
    ...s.writable ? { get_submission: () => submission, get_media: () => media } : {}
  });
  const { default: handler } = await load();
  if (typeof handler !== "function") throw Error("入口必须 default 导出函数");
  let value;
  try {
    value = await handler(s.writable ? event : readonly(event), ctx);
  } catch (error) {
    return JSON.stringify({ kind: "exception", text: String(error instanceof Error ? error.message : error).slice(0, 4096) });
  }
  return JSON.stringify({ kind: "result", value: s.writable ? value : void 0, plan: value === null && plan.messages.length ? plan : void 0 });
}

// src/host/platform/records.ts
function record(val) {
  return val && typeof val === "object" && !Array.isArray(val) ? val : {};
}
var count = (v) => typeof v === "number" && Number.isSafeInteger(v) && v >= 0 ? v : null;

// src/host/platform/usage.ts
function ratio(prompt, read) {
  if (!Number.isSafeInteger(prompt) || prompt < read) return { kind: "unknown", reason: "inconsistent" };
  return prompt === 0 ? { kind: "unknown", reason: "empty" } : { kind: "known", prompt_tokens: prompt, rate: read / prompt };
}
function cacheOf(u) {
  const { input_tokens: input, cached_input_tokens: read, cache_write_tokens: write, total_tokens: total, output_tokens: output } = u;
  if (input === null || read === null) return { kind: "unknown", reason: "missing" };
  const exact = total !== null && output !== null ? total - output : void 0;
  const known = input + read + (write ?? 0);
  if (exact !== void 0 && (exact < known || write !== null && known !== exact)) {
    return { kind: "unknown", reason: "inconsistent" };
  }
  if (write === null && exact === void 0) return { kind: "unknown", reason: "missing" };
  return ratio(exact ?? known, read);
}
function usageOf(value) {
  const u = record(value);
  const input = count(u.inputTokens), output = count(u.outputTokens), total = count(u.totalTokens);
  const counts = {
    input_tokens: input,
    output_tokens: output,
    total_tokens: total,
    cached_input_tokens: count(u.cacheReadTokens),
    cache_write_tokens: count(u.cacheWriteTokens),
    reasoning_tokens: count(u.reasoningTokens),
    partial: total === null || input === null || output === null
  };
  return { ...counts, cache: cacheOf(counts) };
}

// src/sandbox/testing.ts
async function simulate(handler, input, options = {}) {
  const variables = options.variables ?? /* @__PURE__ */ new Map();
  const event = structuredClone(input);
  const hook = { id: "test-hook", name: "test", entry: "test.ts", enabled: true, event: event.type };
  const workspace = { id: options.workspaceId ?? "test-workspace", name: "Test", root: ".", enabled: true, hooks: [hook] };
  const sessionId = "sessionId" in event ? event.sessionId : void 0;
  if ("usage" in event && !event.usage.cache) Object.assign(event.usage, { cache: cacheOf(event.usage) });
  const usage = "usage" in event ? event.usage : usageOf(null);
  const data = { event, snapshot: {
    id: "test-run",
    root_id: "test-root",
    deadline_ms: Date.now() + 15e3,
    type: event.type,
    hook,
    workspace,
    target: workspaceEvent(event.type) && "workspaceId" in event ? { ...workspace, id: event.workspaceId } : void 0,
    commands: [],
    providers: [],
    model: null,
    project: { id: "projectId" in event ? event.projectId : "test-project", name: "Test", path: ".", members: sessionId ? [sessionId] : [] },
    parts: "text" in event ? [event.text] : [],
    canSend: canSubmit(event.type),
    writable: canSubmit(event.type),
    history: { messages: [], usage, limit: null, turns: "turn" in event ? [{ number: event.turn, usage, steps: "step" in event ? [{ number: event.step, model: null, usage, attempts: "attemptId" in event ? [{ id: event.attemptId, usage: event.type === "stream.usage" ? usage : null }] : [] }] : [] }] : [] }
  } };
  const effects = [];
  const values = /* @__PURE__ */ new Map();
  const output = JSON.parse(await invoke(data, {
    post: (body) => effects.push(JSON.parse(body)),
    async request(body) {
      const op = JSON.parse(body);
      if (op.op === "variable") {
        const id = variableKey(op, "test", workspace.id, sessionId);
        const change = evaluateVariable(op, variables.get(id));
        if (change.remove) variables.delete(id);
        if (change.write !== void 0) variables.set(id, change.write);
        if (change.remove || change.write !== void 0) effects.push(op);
        return JSON.stringify({ result: change.result });
      }
      const key = JSON.stringify([op.owner, op.kind, op.key]);
      switch (op.op) {
        case "get":
          return JSON.stringify({ result: values.get(key) ?? null });
        case "list":
          return JSON.stringify({ result: [] });
        case "set": {
          const result = { key: op.key, value: op.value, version: crypto.randomUUID() };
          values.set(key, result);
          effects.push(op);
          return JSON.stringify({ result });
        }
        case "delete":
          effects.push(op);
          return JSON.stringify({ result: values.delete(key) });
        default:
          throw Error("模拟环境不读取真实工作区");
      }
    }
  }, async () => ({ default: handler })));
  if (output.kind === "exception") throw Error(output.text);
  return { value: output.value, plan: output.plan, effects };
}
export {
  Content,
  simulate
};
`,
  "testing.d.ts": [
    "import type { EventName, EventOf, Handler } from './index.js'",
    "/** 显式传入同一个 variables Map 可模拟跨调用持久变量；默认每次独立。 */",
    "export function simulate<K extends EventName>(handler:Handler<K>,event:EventOf<K>,",
    "  options?:{variables?:Map<string,unknown>; workspaceId?:string}):",
    "  Promise<{ value:Awaited<ReturnType<Handler<K>>>; plan:unknown; effects:unknown[] }>",
    ""
  ].join(`
`)
};
async function matchesFile(path2, expected2) {
  try {
    let stat = await lstat3(path2);
    return stat.isFile() && stat.nlink === 1 && stat.size === Buffer.byteLength(expected2) && await readFile3(path2, "utf8") === expected2;
  } catch (error62) {
    if (error62 instanceof Error && "code" in error62 && error62.code === "ENOENT") return !1;
    throw error62;
  }
}
async function ensureSdk(root) {
  let modules = await directory(join5(root, "node_modules"), !0), sdk = await directory(join5(modules, sdkName), !0);
  for (let [file4, body] of Object.entries(sdkFiles)) {
    let path2 = join5(sdk, file4);
    await matchesFile(path2, body) || await replace(path2, body);
  }
}

// src/host/workspace/disk.ts
var json3 = (value) => JSON.stringify(value, null, 2) + `
`, revision = (text3) => createHash("sha256").update(text3).digest("hex"), WorkspaceDisk = class {
  root = dshPath("data", plugin);
  registry = join6(this.root, "projects.json");
  location(id3) {
    return join6(this.root, "workspaces", id3);
  }
  previous = null;
  async original() {
    try {
      if (!(await lstat4(this.registry)).isFile()) throw Error("工作区索引无效");
      return await readFile4(this.registry, "utf8");
    } catch (e) {
      if (e instanceof Error && "code" in e && e.code === "ENOENT") return null;
      throw e;
    }
  }
  async writeIndex(items) {
    let lock = this.registry + ".lock";
    await writeFile4(lock, String(process.pid), { flag: "wx", mode: 384 }).catch((e) => {
      throw e.code === "EEXIST" ? Error("工作区有其他写入任务，请稍后重试") : e;
    });
    try {
      if (await this.original() !== this.previous) throw Error("STALE_INDEX：索引被其他进程修改，本次写入已取消");
      let next = json3(registry2.parse(items));
      await replace(this.registry, next), this.previous = next;
    } finally {
      await unlink2(lock);
    }
  }
  async proof(id3) {
    return join6(await directory(join6(this.root, "verified"), !0), id3 + ".txt");
  }
  async commit(items, previous, updated) {
    let before = contracts(previous.hooks), after = contracts(updated.hooks);
    if (before === after) return this.writeIndex(items);
    let sdk = await directory(join6(await this.base(updated.id), "sdk")), path2 = join6(sdk, "bindings.d.ts");
    updated.enabled = !1, await replace(path2, after);
    try {
      await this.writeIndex(items);
    } catch (error62) {
      throw await replace(path2, before), error62;
    }
  }
  async artifact(id3) {
    return join6(await directory(join6(this.root, "builds"), !0), id3 + ".json");
  }
  async load(warn) {
    let items = [];
    await directory(this.root, !0), await directory(join6(this.root, "workspaces"), !0), await ensureSdk(this.root);
    let lock = this.registry + ".lock", owner = Number(await readFile4(lock, "utf8").catch(() => ""));
    if (Number.isSafeInteger(owner) && owner > 0) try {
      process.kill(owner, 0);
    } catch (e) {
      e instanceof Error && "code" in e && e.code === "ESRCH" && await unlink2(lock).catch(() => {
      });
    }
    if (this.previous = await this.original(), this.previous !== null) {
      let rows = JSON.parse(this.previous);
      if (!Array.isArray(rows)) throw Error("工作区索引应为数组");
      let seen = /* @__PURE__ */ new Set();
      for (let row of rows) {
        let valid = workspace.safeParse(row);
        !valid.success || seen.has(valid.data.id) || (seen.add(valid.data.id), items.push(valid.data));
      }
      if (items.length !== rows.length) {
        let backup = "rejected-" + Date.now() + ".json";
        await replace(join6(this.root, backup), this.previous), await this.writeIndex(items), warn(`已隔离 ${rows.length - items.length} 条无效工作区配置，完整备份：${backup}`);
      }
    }
    return items;
  }
  async base(id3, create = !1) {
    let parent = await directory(join6(await directory(this.root), "workspaces"));
    return directory(join6(parent, id3), create);
  }
  async init(id3) {
    await initialize(await this.base(id3, !0), id3);
  }
  async tree(id3) {
    return listFiles(await this.base(id3));
  }
  async resolve(id3, path2, creating = !1) {
    return resolveFile(await this.base(id3), path2, creating);
  }
  async read(id3, path2) {
    let absolutePath = await this.resolve(id3, path2), text3 = await readText(absolutePath);
    return { path: path2, absolutePath, text: text3, revision: revision(text3) };
  }
  async save(id3, path2, expected2, text3) {
    let current = await this.read(id3, path2);
    if (current.revision !== expected2) throw Error("文件已被其他编辑器修改，本次保存已取消。重新打开前需先备份当前改动。");
    if (Buffer.byteLength(text3) > maxBytes) throw Error("文件不能超过 1 MB");
    return await replace(current.absolutePath, text3), { ...current, text: text3, revision: revision(text3) };
  }
};

// src/host/workspace/archive.ts
import { randomUUID as randomUUID3 } from "node:crypto";
import { lstat as lstat5, readFile as readFile5, readdir as readdir2, rename as rename3, rm, unlink as unlink3, writeFile as writeFile5 } from "node:fs/promises";
import { join as join7 } from "node:path";
var sdkRevision = revision(`/** 事件脚本。导入运行值仅支持 Content，其他声明使用 import type。 */
/** 模型以服务方标识和模型标识联合定位。 */
export interface ModelRef { readonly provider_id:string; readonly model_id:string }
/** 模型目录条目；未公布的模态或上下文容量为 null。 */
export interface Model extends ModelRef {
  readonly name:string; readonly modalities:readonly string[] | null; readonly context_limit:number | null
  /** 对文本作本地估算，不是服务方结算值。 */
  estimate_tokens(text:string):number
}
/** 当前服务方可用的模型。 */
export interface Provider { readonly id:string; readonly name:string; readonly models:readonly Model[] }
/** 本次执行的只读模型目录快照。 */
export interface Settings {
  readonly providers:readonly Provider[]
  /** 按服务方标识查询。 */
  get_provider(id:string):Provider | null
  /** 汇总全部服务方的模型。 */
  get_models():readonly Model[]
  /** 使用联合标识查找；找不到返回 null。 */
  get_model(ref:ModelRef):Model | null
}
/** 缓存命中率采用互斥的输入、缓存读、缓存写分桶，不包含模型输出。 */
export type CacheUsage = {readonly kind:'known'; readonly rate:number; readonly prompt_tokens:number} |
  {readonly kind:'unknown'; readonly reason:'missing'|'empty'|'inconsistent'}
/** 未上报的计数为 null，不能当作零。汇总按 token 加权，而非计算百分比平均数。 */
export interface Usage {
  /** 未命中缓存的普通输入，不含缓存读写。 */
  readonly input_tokens:number | null
  /** 输出令牌数，包括推理。 */
  readonly output_tokens:number | null
  /** 模型报告的输入与输出合计。 */
  readonly total_tokens:number | null
  /** 从缓存读取的输入。 */
  readonly cached_input_tokens:number | null
  /** 新写入缓存的输入。 */
  readonly cache_write_tokens:number | null
  /** 输出中的推理令牌，不能再计入总量。 */
  readonly reasoning_tokens:number | null
  /** 至少一项基本计数（输入、输出、合计）或一次尝试缺失。 */
  readonly partial:boolean
  /** kind 为 known 时 rate 在 0～1 之间；缺报或分母为零时为 unknown。 */
  readonly cache:CacheUsage
}

/** 事件时刻的只读集合。使用 for await (const item of collection.query()) 迭代。 */
export interface Collection<Key,T> {
  /** 按标识或编号查找，找不到返回 null。 */
  get(key:Key):Promise<T | null>
  /** 按快照顺序遍历全部记录。 */
  query():AsyncIterable<T>
}
/** 私有存储接受的可序列化值。 */
export type Json = null | boolean | number | string | readonly Json[] | {readonly [key:string]:Json}
/** 版本号可用于条件写入。 */
export interface Entry {readonly key:string; readonly value:Json; readonly version:string}
/** 旧绑定私有存储的只读视图，资源相同的不同绑定仍互相隔离。 */
export interface StoreView { get(key:string):Promise<Entry | null>; has(key:string):Promise<boolean> }
/** 持久状态。if_version 为 null 时仅允许首次创建，版本不符则拒绝写入。 */
export interface Store extends StoreView {
  set(key:string,value:Json,guard?:{if_version:string | null}):Promise<Entry>
  delete(key:string,guard?:{if_version:string}):Promise<boolean>
}
/** 内存临时缓存。ttl_ms 为 1～86400000 毫秒，重启后清空。 */
export interface Cache extends StoreView {
  set(key:string,value:Json,options:{ttl_ms:number}):Promise<Entry>
  delete(key:string):Promise<boolean>
}
/** state 与 cache 由当前绑定分区，和 get_vars() 共享变量分开存储。 */
export interface StorageOwner {readonly state:StoreView; readonly cache:StoreView}
/** 允许修改旧绑定私有存储的资源视图。 */
export type Writable<T> = T & {readonly state:Store; readonly cache:Cache}

export type Mode = 'queue' | 'steer'
/** 事件载荷。Handler 自动补充 type、timestamp 和归属会话的 sessionId。 */
export interface EventData {
  /** 返回 null 完成，返回 {kind:"error",text} 拒绝并取消暂存投递。 */
  'command.invoked': { commandId:string; name:string; rawInput:string; text:string; attachmentCount:number }
  /** 原生命令开始。只读，返回值忽略。 */
  'command.started': { commandId:string; name:string }
  /** 原生命令完成。只读，返回值忽略。 */
  'command.finished': { commandId:string; status:string; durationMs:number }
  /** 原生命令失败。只读，返回值忽略。 */
  'command.failed': { commandId:string; errorCode:string; message:string }
  /** 项目打开。只读，返回值忽略。 */
  'project.opened': { projectId:string; name:string }
  /** 关闭后只有项目摘要，无目录与成员查询。 */
  'project.closed': { projectId:string }
  /** 项目改名。只读，返回值忽略。 */
  'project.renamed': { projectId:string; name:string }
  /** 会话加入项目。只读，返回值忽略。 */
  'project.sessionAdded': { projectId:string; sessionId:string }
  /** 会话移出项目。只读，返回值忽略。 */
  'project.sessionRemoved': { projectId:string; sessionId:string }
  /** 用户输入回车。返回事件放行，null 拦截。 */
  'input.enter': { text:string; mode:Mode; attachmentCount:number }
  /** 点击发送。只读，返回值忽略。 */
  'input.sendClicked': { text:string; mode:Mode; attachmentCount:number }
  /** 回车与点击共用的提交前入口；返回原事件放行，null 拦截。 */
  'input.beforeSubmit': { text:string; mode:Mode; attachmentCount:number; source:'enter'|'button'; submissionId:string }
  /** 提示词发送前。返回事件放行，null 拦截。 */
  'prompt.beforeSend': { messageId:string; turn:number; step:number; text:string }
  /** 模型响应流首次开始时触发，每条已发送用户消息一次。 */
  'prompt.afterSend': { messageId:string; turn:number; step:number; text:string }
  /** 消息入队。只读，返回值忽略。 */
  'inbox.inserted': { messageId:string; queue:Mode; position:number }
  /** 消息出队。只读，返回值忽略。 */
  'inbox.claimed': { messageId:string; turn:number }
  /** 移除排队消息。只读，返回值忽略。 */
  'inbox.discarded': { messageId:string }
  /** 代理创建。只读，返回值忽略。 */
  'agent.created': { agentId:string; source:string }
  /** 代理释放。只读，返回值忽略。 */
  'agent.disposed': { agentId:string }
  /** 代理状态变化。只读，返回值忽略。 */
  'agent.statusChanged': { agentId:string; status:string }
  /** 轮次准备结束。只读，返回值忽略。 */
  'agent.turnStopping': { turn:number }
  /** 代理错误。只读，返回值忽略。 */
  'agent.error': { turn:number; step:number; message:string }
  /** 轮次开始。只读，返回值忽略。 */
  'turn.started': { turn:number }
  /** 轮次正常结束。只读，返回值忽略。 */
  'turn.completed': { turn:number; reason:string; stepCount:number }
  /** 轮次已取消。只读，返回值忽略。 */
  'turn.cancelled': { turn:number; reason:string; stepCount:number }
  /** 轮次被阻止。只读，返回值忽略。 */
  'turn.blocked': { turn:number; reason:string; stepCount:number }
  /** 轮次失败。只读，返回值忽略。 */
  'turn.failed': { turn:number; reason:string; stepCount:number }
  /** 轮次达到令牌上限。只读，返回值忽略。 */
  'turn.limitReached': { turn:number; reason:string; stepCount:number }
  /** 轮次中断。只读，返回值忽略。 */
  'turn.interrupted': { turn:number; reason:string; stepCount:number }
  /** 步骤提案。只读，返回值忽略。 */
  'step.proposed': { turn:number; step:number; messageIds:readonly string[] }
  /** 步骤开始。只读，返回值忽略。 */
  'step.started': { turn:number; step:number }
  /** 步骤结束。只读，返回值忽略。 */
  'step.ended': { turn:number; step:number; durationMs:number }
  /** 用户消息写入。只读，返回值忽略。 */
  'message.userCommitted': { messageId:string; text:string; attachmentIds:readonly string[] }
  /** 助手消息写入。只读，返回值忽略。 */
  'message.assistantCommitted': { turn:number; step:number; messageId:string; text:string; interrupted:boolean }
  /** 工具消息写入。只读，返回值忽略。 */
  'message.toolCommitted': { turn:number; step:number; messageId:string; callId:string; isError:boolean }
  /** 系统消息更新。只读，返回值忽略。 */
  'message.systemChanged': { turn:number; step:number; messageId:string }
  /** 开发者消息更新。只读，返回值忽略。 */
  'message.developerChanged': { turn:number; step:number; messageId:string }
  /** 模型尝试写入。只读，返回值忽略。 */
  'assistant.attemptRecorded': { turn:number; step:number; seq:number }
  /** 助手文本完成。只读，返回值忽略。 */
  'assistant.textCompleted': { turn:number; step:number; messageId:string; text:string }
  /** 助手输出中断。只读，返回值忽略。 */
  'assistant.interrupted': { turn:number; step:number; messageId:string; text:string }
  /** 工具调用已生成。只读，返回值忽略。 */
  'assistant.toolCallsReady': { turn:number; step:number; messageId:string; callIds:readonly string[]; names:readonly string[] }
  /** 首次输出文本。只读，返回值忽略。 */
  'assistant.firstText': { turn:number; step:number; attemptId:string; delta:string }
  /** 模型请求工具。只读，返回值忽略。 */
  'tool.requested': { turn:number; step:number; callId:string; name:string }
  /** 工具调用结算。只读，返回值忽略。 */
  'tool.settled': { turn:number; step:number; callId:string; isError:boolean }
  /** 本步工具调用完成。只读，返回值忽略。 */
  'tool.groupEnded': { turn:number; step:number; callIds:readonly string[]; failedIds:readonly string[] }
  /** 请求头更新。只读，返回值忽略。 */
  'request.headerChanged': { turn:number; step:number; reason:string; startsSeries:boolean }
  /** 请求路由更新。只读，返回值忽略。 */
  'request.contextChanged': { turn:number; step:number; provider:string; model:string; contextLimit?:number }
  /** 模型容量变化。只读，返回值忽略。 */
  'model.capacityChanged': { oldLimit:number; newLimit:number }
  /** 单次请求用量（含重试与压缩，按请求标识去重）。 */
  'usage.requestRecorded': { requestId:string; kind:"normal"|"retry"|"compaction"; provider:string|null; model:string|null; usage:Usage }
  /** 压缩请求用量结算（不并入步骤统计）。 */
  'usage.compactionRecorded': { requestId:string; compactionId:string; provider:string|null; model:string|null; usage:Usage; beforeTokens:number|null; afterTokens:number|null }
  /** 开始压缩上下文。 */
  'compaction.started': { compactionId:string }
  /** 压缩已完成。 */
  'compaction.completed': { compactionId:string }
  /** 压缩失败。 */
  'compaction.failed': { compactionId:string; error:string }
  /** 压缩已取消。 */
  'compaction.cancelled': { compactionId:string; error:string }
  /** 步骤结束且有用量时触发，合计本步全部尝试；可立即通知来源会话。 */
  'usage.stepRecorded': { turn:number; step:number; usage:Usage }
  /** 轮次结束时汇总各步。只关联轮次，不假设存在最后一步。 */
  'usage.turnSummed': { turn:number; usage:Usage; partial:boolean }
  /** 模型流开始。只读，返回值忽略。 */
  'stream.started': { turn:number; step:number; attemptId:string }
  /** 模型流内容块开始。只读，返回值忽略。 */
  'stream.blockOpened': { turn:number; step:number; attemptId:string; index:number; blockType:string }
  /** 模型流内容块结束。只读，返回值忽略。 */
  'stream.blockClosed': { turn:number; step:number; attemptId:string; index:number; blockType:string }
  /** 模型流文本增量。只读，返回值忽略。 */
  'stream.textDelta': { turn:number; step:number; attemptId:string; index:number; seq:number; delta:string }
  /** 模型流工具参数增量。只读，返回值忽略。 */
  'stream.toolArgsDelta': { turn:number; step:number; attemptId:string; index:number; callId:string; bytes:number }
  /** 当前尝试的用量快照，后续可能更新；不要累加各次流更新。 */
  'stream.usage': { turn:number; step:number; attemptId:string; usage:Usage }
  /** 模型流输出结束。只读，返回值忽略。 */
  'stream.finish': { turn:number; step:number; attemptId:string; reason:string }
  /** 模型流持久化完成。只读，返回值忽略。 */
  'stream.committed': { turn:number; step:number; attemptId:string; eventType:string; seq:number }
  /** 模型流放弃写入。只读，返回值忽略。 */
  'stream.abandoned': { turn:number; step:number; attemptId:string }
  /** 脚本工作区创建。只读，返回值忽略。 */
  'workspace.created': { workspaceId:string; name:string }
  /** 脚本工作区改名。只读，返回值忽略。 */
  'workspace.renamed': { workspaceId:string; name:string; previous:string }
  /** 脚本工作区开启。只读，返回值忽略。 */
  'workspace.enabled': { workspaceId:string; name:string }
  /** 脚本工作区关闭。只读，返回值忽略。 */
  'workspace.disabled': { workspaceId:string; name:string }
  /** 脚本绑定。只读，返回值忽略。 */
  'hook.bound': { workspaceId:string; hookId:string; eventType:string; entry:string }
  /** 脚本解绑。只读，返回值忽略。 */
  'hook.unbound': { workspaceId:string; hookId:string; eventType:string; entry:string }
  /** 脚本启用。只读，返回值忽略。 */
  'hook.manuallyEnabled': { workspaceId:string; hookId:string; eventType:string; entry:string }
  /** 脚本停用。只读，返回值忽略。 */
  'hook.manuallyDisabled': { workspaceId:string; hookId:string; eventType:string; entry:string }
  /** 保存脚本文件。只读，返回值忽略。 */
  'editor.saved': { workspaceId:string; path:string; revision:string; previousRevision:string }
}
export type EventName = keyof EventData
/** 运行时与构建时共同使用的事件元数据。 */
type EventCatalog = {
  'command.invoked': {scope:'session'; depth:'base'; action:'command'; message:false}
  'command.started': {scope:'session'; depth:'base'; action:'observe'; message:false}
  'command.finished': {scope:'session'; depth:'base'; action:'observe'; message:false}
  'command.failed': {scope:'session'; depth:'base'; action:'observe'; message:false}
  'project.opened': {scope:'project'; depth:'base'; action:'observe'; message:false}
  'project.closed': {scope:'closed'; depth:'base'; action:'observe'; message:false}
  'project.renamed': {scope:'project'; depth:'base'; action:'observe'; message:false}
  'project.sessionAdded': {scope:'member'; depth:'base'; action:'observe'; message:false}
  'project.sessionRemoved': {scope:'member'; depth:'base'; action:'observe'; message:false}
  'input.enter': {scope:'session'; depth:'base'; action:'edit'; message:false}
  'input.sendClicked': {scope:'session'; depth:'base'; action:'observe'; message:false}
  'input.beforeSubmit': {scope:'session'; depth:'base'; action:'edit'; message:false}
  'prompt.beforeSend': {scope:'session'; depth:'step'; action:'edit'; message:true}
  'prompt.afterSend': {scope:'session'; depth:'step'; action:'observe'; message:true}
  'inbox.inserted': {scope:'session'; depth:'base'; action:'observe'; message:false}
  'inbox.claimed': {scope:'session'; depth:'turn'; action:'observe'; message:false}
  'inbox.discarded': {scope:'session'; depth:'base'; action:'observe'; message:false}
  'agent.created': {scope:'session'; depth:'base'; action:'observe'; message:false}
  'agent.disposed': {scope:'session'; depth:'base'; action:'observe'; message:false}
  'agent.statusChanged': {scope:'session'; depth:'base'; action:'observe'; message:false}
  'agent.turnStopping': {scope:'session'; depth:'turn'; action:'observe'; message:false}
  'agent.error': {scope:'session'; depth:'step'; action:'observe'; message:false}
  'turn.started': {scope:'session'; depth:'turn'; action:'observe'; message:false}
  'turn.completed': {scope:'session'; depth:'turn'; action:'observe'; message:false}
  'turn.cancelled': {scope:'session'; depth:'turn'; action:'observe'; message:false}
  'turn.blocked': {scope:'session'; depth:'turn'; action:'observe'; message:false}
  'turn.failed': {scope:'session'; depth:'turn'; action:'observe'; message:false}
  'turn.limitReached': {scope:'session'; depth:'turn'; action:'observe'; message:false}
  'turn.interrupted': {scope:'session'; depth:'turn'; action:'observe'; message:false}
  'step.proposed': {scope:'session'; depth:'step'; action:'observe'; message:false}
  'step.started': {scope:'session'; depth:'step'; action:'observe'; message:false}
  'step.ended': {scope:'session'; depth:'step'; action:'observe'; message:false}
  'message.userCommitted': {scope:'session'; depth:'base'; action:'observe'; message:true}
  'message.assistantCommitted': {scope:'session'; depth:'step'; action:'observe'; message:true}
  'message.toolCommitted': {scope:'session'; depth:'step'; action:'observe'; message:false}
  'message.systemChanged': {scope:'session'; depth:'step'; action:'observe'; message:false}
  'message.developerChanged': {scope:'session'; depth:'step'; action:'observe'; message:false}
  'assistant.attemptRecorded': {scope:'session'; depth:'step'; action:'observe'; message:false}
  'assistant.textCompleted': {scope:'session'; depth:'step'; action:'observe'; message:true}
  'assistant.interrupted': {scope:'session'; depth:'step'; action:'observe'; message:true}
  'assistant.toolCallsReady': {scope:'session'; depth:'step'; action:'observe'; message:false}
  'assistant.firstText': {scope:'session'; depth:'attempt'; action:'observe'; message:false}
  'tool.requested': {scope:'session'; depth:'step'; action:'observe'; message:false}
  'tool.settled': {scope:'session'; depth:'step'; action:'observe'; message:false}
  'tool.groupEnded': {scope:'session'; depth:'step'; action:'observe'; message:false}
  'request.headerChanged': {scope:'session'; depth:'step'; action:'observe'; message:false}
  'request.contextChanged': {scope:'session'; depth:'step'; action:'observe'; message:false}
  'model.capacityChanged': {scope:'session'; depth:'base'; action:'observe'; message:false}
  'usage.requestRecorded': {scope:'session'; depth:'base'; action:'observe'; message:false}
  'usage.compactionRecorded': {scope:'session'; depth:'base'; action:'observe'; message:false}
  'compaction.started': {scope:'session'; depth:'base'; action:'observe'; message:false}
  'compaction.completed': {scope:'session'; depth:'base'; action:'observe'; message:false}
  'compaction.failed': {scope:'session'; depth:'base'; action:'observe'; message:false}
  'compaction.cancelled': {scope:'session'; depth:'base'; action:'observe'; message:false}
  'usage.stepRecorded': {scope:'session'; depth:'step'; action:'observe'; message:false}
  'usage.turnSummed': {scope:'session'; depth:'turn'; action:'observe'; message:false}
  'stream.started': {scope:'session'; depth:'attempt'; action:'observe'; message:false}
  'stream.blockOpened': {scope:'session'; depth:'attempt'; action:'observe'; message:false}
  'stream.blockClosed': {scope:'session'; depth:'attempt'; action:'observe'; message:false}
  'stream.textDelta': {scope:'session'; depth:'attempt'; action:'observe'; message:false}
  'stream.toolArgsDelta': {scope:'session'; depth:'attempt'; action:'observe'; message:false}
  'stream.usage': {scope:'session'; depth:'attempt'; action:'observe'; message:false}
  'stream.finish': {scope:'session'; depth:'attempt'; action:'observe'; message:false}
  'stream.committed': {scope:'session'; depth:'attempt'; action:'observe'; message:false}
  'stream.abandoned': {scope:'session'; depth:'attempt'; action:'observe'; message:false}
  'workspace.created': {scope:'workspace'; depth:'base'; action:'observe'; message:false}
  'workspace.renamed': {scope:'workspace'; depth:'base'; action:'observe'; message:false}
  'workspace.enabled': {scope:'workspace'; depth:'base'; action:'observe'; message:false}
  'workspace.disabled': {scope:'workspace'; depth:'base'; action:'observe'; message:false}
  'hook.bound': {scope:'workspace'; depth:'base'; action:'observe'; message:false}
  'hook.unbound': {scope:'workspace'; depth:'base'; action:'observe'; message:false}
  'hook.manuallyEnabled': {scope:'workspace'; depth:'base'; action:'observe'; message:false}
  'hook.manuallyDisabled': {scope:'workspace'; depth:'base'; action:'observe'; message:false}
  'editor.saved': {scope:'workspace'; depth:'base'; action:'observe'; message:false}
}
export type EventsMatching<P> = { [K in EventName]: EventCatalog[K] extends P ? K : never }[EventName]
/** 可以改写、返回事件或用 null 拦截的事件。 */
export type Editable = EventsMatching<{action:'edit'}>

/** 文件或目录引用，不包含文件正文。 */
export interface Reference {readonly kind:'reference'; readonly target:'file'|'directory'; readonly path:string; readonly text:string}
/** 工作目录中的路径及可提交引用。 */
export interface PathReference {readonly path:string; readonly reference:Reference}
/** 会话工作目录；与脚本工作区目录不同。 */
export interface WorkingDirectory {
  readonly path:string
  get_file(path:string):Promise<PathReference>
  get_directory(path:string):Promise<PathReference>
}
/** 按本次投递需要转换为图片或文件部件。 */
export interface MediaSource {
  as_image():Promise<ImagePart>
  as_file():Promise<FilePart>
}
/** 从字节或 Base64 数据创建本次调用的媒体源。 */
export interface MediaFactory {
  bytes(name:string,media_type:string,data:Uint8Array):MediaSource
  base64(name:string,media_type:string,data:string):MediaSource
}

/** 消息文本引用，保留来源 ID。 */
export interface Quote { readonly kind:'quote'; readonly text:string; readonly message_id:string }
/** 图片元数据；宽高未知时为 null。 */
export interface ImagePart {readonly kind:'image'; readonly name:string; readonly media_type:string; readonly size:number; readonly width:number | null; readonly height:number | null}
/** 文件元数据，size 以字节计。 */
export interface FilePart {readonly kind:'file'; readonly name:string; readonly size:number}
/** 已准入的图片或文件部件。 */
export type Attachment = ImagePart | FilePart
/** 消息中单个有序部件。 */
export type Part = string | Attachment | Quote | Reference
/** 按传入顺序组合文本、附件、引用。各 get_* 方法返回对应部件。 */
export declare class Content {
  readonly parts:readonly Part[]
  constructor(...parts:Part[])
  get_images():readonly ImagePart[]
  get_files():readonly FilePart[]
  get_quotes():readonly Quote[]
  get_references():readonly Reference[]
  get_attachments():readonly Attachment[]
}

/** 只读脚本目录，路径相对于工作区根目录。 */
export interface Directory {
  readonly path:string
  /** 列出目录中的文件与子目录。 */
  list():Promise<readonly {path:string; directory:boolean}[]>
  /** 读取工作区内的文本文件，目标必须是允许访问的常规文件。 */
  get_file(path:string):Promise<SourceFile>
}
/** 调用 read_text() 获取文件的 UTF-8 内容快照。 */
export interface SourceFile {
  readonly path:string; read_text():Promise<string>
}
/** 绑定元数据。enabled 表示绑定开关，与工作区总开关独立。 */
export interface HookSummary {readonly id:string; readonly name:string; readonly entry:string; readonly event:EventName; readonly enabled:boolean}
/** 脚本工作区。root 用于读取源文件，hooks 按绑定 ID 查询。 */
export interface ScriptWorkspace {
  readonly id:string; readonly name:string; readonly enabled:boolean
  readonly root:Directory; readonly hooks:Collection<string,HookSummary>
}
/** 当前绑定及其私有状态；跨绑定共享请使用 ctx.get_vars()。 */
export interface Hook extends HookSummary, StorageOwner { readonly workspace:ScriptWorkspace }
/** 一次独立的脚本调用。root_id 用于关联同一来源，deadline_ms 是绝对截止时间。 */
export interface HookRun {
  readonly id:string; readonly root_id:string; readonly deadline_ms:number; readonly hook:Hook
  /** 只写调试日志，不弹窗或改变 Hook 开关。 */
  readonly log:Readonly<Record<'info'|'warn'|'error',(text:string)=>void>>
}
/** 通知目标由宿主根据事件来源确定。 */
export interface Client {
  /** 向在线界面弹出即时提示。文本最多 500 字符；hold_ms 为 500～10000 毫秒。离线不补发。 */
  notify(message:string, options?:{level?:'info'|'success'|'warning'|'error'; hold_ms?:number}):void
}
/** 项目关闭后保留的标识与名称。 */
export interface ProjectSummary { readonly id:string; readonly name:string }
/** 仍可访问的项目及成员目录。 */
export interface Project extends ProjectSummary, StorageOwner {
  readonly root:{readonly path:string}
  readonly sessions:Collection<string,SessionSummary>
}
/** 项目中的会话标识，不会激活会话。 */
export interface SessionSummary {readonly id:string; readonly project_id:string}

/** 可用命令的本地描述，prepare 只构造调用数据，不执行命令。 */
export interface Command {
  readonly name:string; readonly description:string; readonly accepts_attachments:boolean
  prepare(raw_input:string,attachments?:readonly Attachment[]):CommandCall
}
/** 准备好的命令及参数和附件。 */
export interface CommandCall {
  readonly kind:'command'; readonly command:Command; readonly raw_input:string; readonly attachments:readonly Attachment[]
}
/** parse 解析已注册命令；不认识的命令返回 null。 */
export interface CommandCatalog extends Collection<string,Command> { parse(line:string):Promise<CommandCall | null> }
/** 会话视图使用 kind 区分独立会话与项目会话。 */
interface SessionBase extends StorageOwner {
  readonly cwd:WorkingDirectory | null
  readonly commands:CommandCatalog
  readonly id:string; readonly selected_model:ModelRef | null; readonly usage:Usage
  readonly context:{readonly limit_tokens:number | null}
  readonly turns:Collection<number,Turn>; readonly messages:Collection<string,Message>
}
/** 通过 kind === "project" 收窄后可直接访问所属项目。 */
export interface ProjectSession extends SessionBase { readonly kind:'project'; readonly project:Project }
/** 未加入任何项目的独立会话。 */
export interface StandaloneSession extends SessionBase { readonly kind:'standalone'; readonly project?:never }
/** 触发会话；历史由当前步骤可见的宿主记录构造。 */
export type Session = ProjectSession | StandaloneSession
/** 一个用户轮次可能包含多个工具续步。 */
export interface Turn {
  readonly number:number; readonly session:Session; readonly usage:Usage; readonly steps:Collection<number,Step>
}
/** 一个步骤的用量汇总其所有请求尝试（含重试）。 */
export interface Step {
  readonly number:number; readonly turn:Turn; readonly usage:Usage; readonly locked_model:ModelRef | null
  readonly attempts:Collection<string,Attempt>
}
/** 模型的一次请求尝试。尚未上报时 usage 为 null。 */
export interface Attempt {readonly id:string; readonly step:Step; readonly usage:Usage | null}
/** 消息文本与部件快照，不可直接修改历史消息。 */
export interface Message {
  readonly id:string; readonly session:Session; readonly role:'user'|'assistant'|'tool'; readonly seq:number
  readonly text:string; readonly content:Content
  /** 按 UTF-16 下标截取引用，结束下标不包含在内。 */
  quote(range?:{start:number; end:number}):Quote
}

/** 已暂存的投递意图索引。 */
export interface Pending {readonly index:number; readonly kind:'message'}
/** 本次发送计划，send 仅暂存，处理函数返回 null 后宿主才执行。 */
export interface Submission {
  readonly session:Session; readonly content:Content; readonly intents:readonly Pending[]
  mode:Mode; original_policy:'first' | 'each' | 'manual'; dispatch_policy:'enqueue' | 'after_success'
  /** 按当前策略暂存消息；不会立即唤醒会话。 */
  send(content:Part | Content):Pending
  /** 丢弃已暂存的发送意图。 */
  discard():void
  /** 预览暂存数量、字节数和校验结果。 */
  preview():Promise<{readonly message_count:number; readonly bytes:number; readonly errors:readonly string[]}>
}

/** 按命名空间共享变量。用 satisfies VariableSchema 保留键名；空数组要注明元素类型。 */
export interface VariableSchema {
  /** 同一命名空间应共用一份声明。不同用途请使用不同名称。 */
  readonly namespace:string
  /** 按会话隔离，跨绑定、跨脚本工作区共享。 */
  readonly session?:VariableDefaults
  /** 仅执行脚本所在工作区的所有绑定共享。 */
  readonly workspace?:VariableDefaults
  /** 当前 DSH 配置下跨会话和脚本工作区共享，重启保留。 */
  readonly global?:VariableDefaults
}
type VariableScalar = string | number | boolean
type VariableDefaults = Readonly<Record<string, VariableScalar | readonly VariableScalar[]>>
type WideScalar<T> = T extends number ? number : T extends boolean ? boolean : string
type VariableType<T> = T extends readonly (infer V)[] ? readonly WideScalar<V>[] : WideScalar<T>

/** 每个操作由宿主串行处理。读取返回快照，未写入时使用声明的默认值。 */
export interface Variable<T> {
  /** 读取最新值。 */
  get():Promise<T>
  /** 持久保存新值。 */
  set(value:T):Promise<void>
  /** 删除已保存值，后续读取使用默认值。 */
  reset():Promise<void>
  /** 是否有已保存值（与是否等于默认值无关）。 */
  exists():Promise<boolean>
  /** 当前值等于 expected 才原子替换；返回是否替换。 */
  compare_and_set(expected:T, next:T):Promise<boolean>
}
export interface NumberVariable extends Variable<number> {
  /** 原子加，默认加一，返回新值。 */
  increment(amount?:number):Promise<number>
  /** 原子减，默认减一，返回新值。 */
  decrement(amount?:number):Promise<number>
  /** 仅当新值更大才写入，适合按轮次去重。 */
  set_if_greater(value:number):Promise<boolean>
}
export interface BooleanVariable extends Variable<boolean> {
  /** 反转并返回新值。 */
  toggle():Promise<boolean>
}
export interface ArrayVariable<T> extends Variable<readonly T[]> {
  /** 原子追加，返回新长度。 */
  push(value:T):Promise<number>
  /** 保存空数组。与 reset 不同，不会恢复为初始数组。 */
  clear():Promise<void>
}
type VariableHandle<T> = [T] extends [number] ? NumberVariable : [T] extends [boolean] ? BooleanVariable :
  [T] extends [readonly (infer V)[]] ? ArrayVariable<V> : Variable<T>
/** 只包含声明过且本事件有权使用的作用域。 */
export type Variables<D extends VariableSchema, HasSession extends boolean> = {
  readonly [S in keyof D as S extends 'workspace' | 'global' | (HasSession extends true ? 'session' : never) ? S : never]: {
    readonly [K in keyof D[S]]: VariableHandle<VariableType<D[S][K]>>
  }
}

type SessionEvent = EventsMatching<{scope:'session'}>
type MemberEvent = EventsMatching<{scope:'member'}>
type WriteEvent = EventsMatching<{action:'edit'|'command'}>
type InputEvent = Extract<EventName, \`input.\${string}\`>
type AtTurn = EventsMatching<{depth:'turn'|'step'|'attempt'}>
type AtStep = EventsMatching<{depth:'step'|'attempt'}>
type AtAttempt = EventsMatching<{depth:'attempt'}>
type AtMessage = EventsMatching<{message:true}>

/** 绑定事件的载荷。timestamp 为毫秒时间戳，轮次和步骤从 1 开始。 */
export type EventOf<K extends EventName> = K extends EventName ? Readonly<{type:K; timestamp:number} & EventData[K]> &
  (K extends SessionEvent ? {readonly sessionId:string} : {}) &
  (K extends Editable ? {text:string} & (K extends InputEvent ? {mode:Mode} : {}) : {}) : never
export type ScriptEvent = EventOf<EventName>
/** 默认导出异步处理器。观察事件无返回值，编辑事件返回事件或 null，命令返回 null 或错误。 */
export type Handler<K extends EventName> = (event:EventOf<K>, ctx:Context<K>) =>
  K extends Editable ? Promise<EventOf<K> | null> :
  K extends 'command.invoked' ? Promise<null | {kind:'error'; text:string}> : Promise<void>

type CurrentStep<K> = Step & (K extends AtAttempt ? {readonly attempt:Attempt} : {})
type CurrentTurn<K> = Turn & (K extends AtStep ? {readonly step:CurrentStep<K>} : {})
type EventSession<K> = (K extends WriteEvent ? Writable<Session> & {readonly project?:Writable<Project>} : Session) &
  (K extends AtTurn ? {readonly turn:CurrentTurn<K>} : {}) &
  (K extends AtMessage ? {readonly message:Message} : {})
type SubmissionRun = HookRun & {readonly hook:Writable<Hook>; readonly submission:Submission; readonly media:MediaFactory}

/** 公共能力与事件修改权无关。可用的方法总是返回确定的资源。 */
export interface BaseContext<R extends HookRun = HookRun, HasSession extends boolean = false> {
  /** 获取本次调用的服务方、模型和容量快照。 */
  get_settings():Settings
  /** 工作台确认的入口静态配置（包含默认值）。 */
  get_config():Readonly<Record<string,number|boolean|string>>
  /** 获取执行标识、绑定、截止时间及调试日志。 */
  get_run():R
  /** 脚本所在工作区，区别于工作区事件的被操作目标。 */
  get_script_workspace():ScriptWorkspace
  /** 会话事件通知来源会话；项目及工作区事件向当前在线界面发送全局通知。 */
  get_client():Client
  /** 绑定共享变量。只有会话事件及项目成员事件可用 session 变量。
   * @example
   * const schema = {namespace:'monitor',session:{last:0},global:{limit:0.9}} satisfies VariableSchema
   * const vars = ctx.get_vars(schema)
   * if (await vars.session.last.set_if_greater(event.turn)) ctx.get_client().notify('本轮首次提醒')
   */
  get_vars<D extends VariableSchema>(schema:D):Variables<D,HasSession>
}
export interface SessionAccess<S extends Session = Session> {
  /** 触发事件的会话，含历史、累计用量、命令及当前事件关联资源。 */
  get_session():S
}
export interface TurnAccess<T extends Turn = Turn> {
  /** 触发轮次，与 get_session().turn 是同一个对象。 */
  get_turn():T
}
export interface StepAccess<S extends Step = Step> {
  /** 触发步骤，并非历史中的最后一步。 */
  get_step():S
}
export interface AttemptAccess {
  /** 触发本次流事件的请求尝试。 */
  get_attempt():Attempt
}
export interface MessageAccess {
  /** 触发消息的快照，未写入历史的草稿 seq 为 0。 */
  get_message():Message
}
export interface SubmissionAccess {
  /** 暂存替换投递；返回 null 时才采纳。 */
  get_submission():Submission
  /** 创建本次投递可用的媒体源。 */
  get_media():MediaFactory
}
export interface ProjectAccess<P extends ProjectSummary = Project> {
  /** 关联项目；project.closed 仅有标识和名称。 */
  get_project():P
}
export interface MemberAccess {
  /** 项目成员变化仅保证关联会话的标识，不打开该会话。 */
  get_session_ref():{readonly id:string}
}
export interface WorkspaceAccess {
  /** 事件目标工作区，可以不同于执行脚本所在工作区。 */
  get_workspace():ScriptWorkspace
}

export type SessionContext<K extends SessionEvent> = BaseContext<K extends WriteEvent ? SubmissionRun : HookRun,true> &
  SessionAccess<EventSession<K>> & (K extends AtTurn ? TurnAccess<CurrentTurn<K>> : {}) &
  (K extends AtStep ? StepAccess<CurrentStep<K>> : {}) & (K extends AtAttempt ? AttemptAccess : {}) &
  (K extends AtMessage ? MessageAccess : {}) & (K extends WriteEvent ? SubmissionAccess : {})
type ContextFor<K extends EventName> = K extends SessionEvent ? SessionContext<K> :
  K extends MemberEvent ? BaseContext<HookRun,true> & ProjectAccess & MemberAccess :
  K extends EventsMatching<{scope:'closed'}> ? BaseContext & ProjectAccess<ProjectSummary> :
  K extends EventsMatching<{scope:'project'}> ? BaseContext & ProjectAccess : BaseContext & WorkspaceAccess
/** 按事件名索引的能力组合。未关联的资源不会出现在补全中。 */
export type ContextMap = { [K in EventName]: ContextFor<K> }
export type Context<K extends EventName> = ContextMap[K]
`), item2 = external_exports.object({ workspace, time: external_exports.number(), version: external_exports.uuid(), reason: external_exports.string() }), raw = (path2) => readFile5(path2, "utf8").then((s) => JSON.parse(s)), portable = (p) => !p.startsWith("dist/") && !p.startsWith("sdk/") && !p.includes("/dist/"), max = 3 * 1024 * 1024, Archive = class {
  constructor(disk, warn) {
    this.disk = disk;
    this.warn = warn;
  }
  async pack(ws) {
    let files = [], bytes = 0;
    for (let f of await this.disk.tree(ws.id)) {
      if (f.directory || !portable(f.path)) continue;
      let { text: text3 } = await this.disk.read(ws.id, f.path);
      if ((bytes += Buffer.byteLength(text3)) > max) throw Error("可导出源码超过 3 MiB");
      files.push({ path: f.path, text: text3 });
    }
    return { format: "dsh-script/1", sdk: sdkRevision, workspace: { ...ws, enabled: !1 }, files };
  }
  async history(id3) {
    return directory(join7(await directory(join7(this.disk.root, "history"), !0), external_exports.uuid().parse(id3)), !0);
  }
  async versions(id3) {
    let root = await this.history(id3), items = [];
    for (let f of await readdir2(root))
      if (/^[a-f0-9-]{36}\.json$/.test(f))
        try {
          let { version: version2, time: time3, reason } = item2.parse(await raw(join7(root, f)));
          items.push({ version: version2, time: time3, reason });
        } catch (e) {
          this.warn(e);
        }
    return items.sort((a, b) => b.time - a.time);
  }
  async snapshot(ws, reason) {
    let version2 = randomUUID3(), root = await this.history(ws.id), data = await this.pack(ws);
    await replace(join7(root, version2 + ".json"), JSON.stringify({ ...data, version: version2, time: Date.now(), reason }));
    for (let old of (await this.versions(ws.id)).slice(20)) await unlink3(join7(root, old.version + ".json")).catch(this.warn);
    return data;
  }
  async version(id3, version2) {
    return bundle.strip().parse(await raw(join7(await this.history(id3), external_exports.uuid().parse(version2) + ".json")));
  }
  async unpack(data, name4, items, reuse) {
    let id3 = reuse ?? randomUUID3(), ws = { ...data.workspace, id: id3, name: name4, enabled: !1, hooks: data.workspace.hooks.map((h) => ({ ...h, id: reuse ? h.id : randomUUID3(), error: void 0 })) }, entries = /* @__PURE__ */ new Set(), commands = new Set(items.filter((w) => w.id !== id3).flatMap((w) => w.hooks.map((h) => h.commandName)));
    for (let h of ws.hooks) {
      if (entries.has(h.entry)) throw Error("重复入口：" + h.entry);
      if (entries.add(h.entry), h.commandName) {
        if (commands.has(h.commandName)) {
          if (reuse) throw Error("命令名称冲突：" + h.commandName);
          h.commandName = h.commandName.slice(0, 38) + "-" + h.id.slice(0, 8);
        }
        commands.add(h.commandName);
      }
    }
    reuse || await this.disk.init(id3);
    let dir = await this.disk.base(id3);
    try {
      let seen = /* @__PURE__ */ new Set();
      for (let f of data.files) {
        if (!portable(f.path) || seen.has(f.path) || Buffer.byteLength(f.text) > 1048576) throw Error("无效或重复的文件：" + f.path);
        seen.add(f.path);
        let file4 = await resolveFile(dir, f.path, !0);
        if (await lstat5(file4).catch((e) => {
          if (e.code !== "ENOENT") throw e;
        }) && await resolveFile(dir, f.path), reuse) await replace(file4, f.text);
        else if (f.path === "package.json") {
          let deps = external_exports.object({ dependencies: external_exports.record(external_exports.string(), external_exports.string()).optional(), devDependencies: external_exports.record(external_exports.string(), external_exports.string()).optional() }).parse(JSON.parse(f.text)), current = JSON.parse(await readText(file4));
          await replace(file4, JSON.stringify({ ...current, ...deps }, null, 2) + `
`);
        } else f.path === "tsconfig.json" ? await replace(file4, f.text) : await writeFile5(file4, f.text, { flag: "wx", mode: 384 });
      }
      if (reuse)
        for (let f of await this.disk.tree(id3)) !f.directory && portable(f.path) && !seen.has(f.path) && await unlink3(await resolveFile(dir, f.path));
      for (let h of ws.hooks) await resolveFile(dir, h.entry);
      return await replace(join7(await directory(join7(dir, "sdk")), "bindings.d.ts"), contracts(ws.hooks)), ws;
    } catch (e) {
      throw reuse || await rm(dir, { recursive: !0, force: !0 }), e;
    }
  }
  async bin() {
    return directory(join7(this.disk.root, "trash"), !0);
  }
  async list() {
    let root = await this.bin(), items = [];
    for (let d of await readdir2(root, { withFileTypes: !0 }))
      if (!(!d.isDirectory() || !external_exports.uuid().safeParse(d.name).success))
        try {
          let meta3 = item2.parse(await raw(join7(root, d.name, "item.json")));
          meta3.workspace.id === d.name && items.push(meta3);
        } catch (e) {
          this.warn(e);
        }
    return items.sort((a, b) => b.time - a.time);
  }
  async days(days) {
    let path2 = join7(await this.bin(), "retention.json");
    days !== void 0 && await replace(path2, String(days));
    try {
      return external_exports.int().min(0).max(3650).parse(await raw(path2));
    } catch {
      return 0;
    }
  }
  async trash(ws, commit) {
    let dir = await directory(join7(await this.bin(), ws.id), !0), origin = await this.disk.base(ws.id), dest = join7(dir, "project"), meta3 = { workspace: { ...ws, enabled: !1 }, time: Date.now(), version: randomUUID3(), reason: "移入回收站" };
    await writeFile5(join7(dir, "item.json"), JSON.stringify(meta3), { flag: "wx", mode: 384 });
    try {
      await rename3(origin, dest);
      try {
        await commit();
      } catch (e) {
        throw await rename3(dest, origin), e;
      }
    } catch (error62) {
      throw await unlink3(join7(dir, "item.json")).catch(this.warn), error62;
    }
    await unlink3(await this.disk.artifact(ws.id)).catch((e) => {
      e.code !== "ENOENT" && this.warn(e);
    });
  }
  async recover(id3, name4, items, commit) {
    let ws = (await this.list()).find((x) => x.workspace.id === id3)?.workspace;
    if (!ws || items.some((w) => w.id === id3)) throw Error("无法恢复此工作区");
    let used = new Set(items.flatMap((w) => w.hooks.map((h) => h.commandName)));
    for (let h of ws.hooks) h.commandName && used.has(h.commandName) && (h.commandName = h.commandName.slice(0, 38) + "-" + h.id.slice(0, 8));
    let dir = await directory(join7(await this.bin(), id3)), origin = await directory(join7(dir, "project")), dest = this.disk.location(id3);
    if (await lstat5(dest).catch((e) => {
      if (e.code !== "ENOENT") throw e;
    })) throw Error("目标目录已存在");
    await rename3(origin, dest);
    try {
      await commit({ ...ws, name: name4, enabled: !1 });
    } catch (e) {
      throw await rename3(dest, origin), e;
    }
    await rm(dir, { recursive: !0, force: !0 }).catch(this.warn);
  }
  async purge(id3) {
    if (!(await this.list()).some((x) => x.workspace.id === id3)) throw Error("回收站项目不存在");
    await rm(await directory(join7(await this.bin(), id3)), { recursive: !0, force: !0 }), await rm(await this.history(id3), { recursive: !0, force: !0 });
  }
};

// src/host/workspace/audit.ts
async function fingerprint(disk, ws) {
  let files = [];
  for (let f of await disk.tree(ws.id)) if (!f.directory && !f.path.startsWith("dist/"))
    try {
      files.push([f.path, (await disk.read(ws.id, f.path)).revision]);
    } catch (e) {
      files.push([f.path, problem(e)]);
    }
  return revision(JSON.stringify([sdkRevision, files, ws.hooks.map(({ id: id3, entry: entry3, event: event2, enabled, settings, commandName: commandName2, rules: rules2 }) => [id3, entry3, event2, enabled, settings, commandName2, rules2])]));
}
async function syncBindings(disk, ws) {
  let dir = await directory(join8(await disk.base(ws.id), "sdk"), !0);
  await replace(join8(dir, "bindings.d.ts"), contracts(ws.hooks));
}
async function audit(disk, ws) {
  let issues = [];
  try {
    let items = registry2.parse(JSON.parse(await readText(disk.registry))), saved = items.find((w) => w.id === ws.id);
    JSON.stringify(saved) !== JSON.stringify(registry2.parse([ws])[0]) && issues.push({ code: "E_INDEX", message: "宿主与磁盘索引不一致，请核对变更" });
    let seen2 = /* @__PURE__ */ new Set();
    for (let w of items) for (let key of [w.id, ...w.hooks.flatMap((h) => [h.id, ...h.commandName ? [h.commandName] : []])])
      seen2.has(key) && issues.push({ code: "E_DUPLICATE", message: "标识或命令重复：" + key }), seen2.add(key);
  } catch (e) {
    issues.push({ code: "E_INDEX", message: problem(e) });
  }
  let seen = /* @__PURE__ */ new Set();
  for (let h of ws.hooks) {
    seen.has(h.entry) && issues.push({ code: "E_DUPLICATE", entry: h.entry, hookId: h.id, message: "重复入口" }), seen.add(h.entry);
    try {
      await disk.read(ws.id, h.entry);
    } catch (e) {
      issues.push({ code: "E_ENTRY_MISSING", entry: h.entry, hookId: h.id, message: problem(e) });
    }
  }
  let sdk = await readText(join8(disk.root, "node_modules/dsh-event-scripts/index.d.ts")).catch(() => null);
  return (!sdk || revision(sdk) !== sdkRevision) && issues.push({ code: "E_SDK", message: "共享 SDK 缺失或版本不一致" }), (await disk.read(ws.id, "sdk/bindings.d.ts").catch(() => null))?.text !== contracts(ws.hooks) && issues.push({ code: "E_BINDINGS", message: "SDK 绑定声明缺失或过期" }), ws.hooks.some((h) => h.enabled) || issues.push({ code: "E_EMPTY", message: "没有勾选的 Hook" }), issues;
}
async function guardFiles(root, signal) {
  process.platform === "darwin" && await delay(90, void 0, { signal });
  let control = new AbortController(), active = AbortSignal.any([signal, control.signal]);
  return watch(root, { recursive: !0, persistent: !1, signal: active }, () => control.abort(Error("检查期间文件已变更，请重试"))).on("error", (e) => control.abort(e)), { active, close: () => control.abort() };
}

// src/host/workspace/preflight.ts
import { watch as watch2 } from "node:fs";
import { setTimeout as delay2 } from "node:timers/promises";
import { readFile as readFile6 } from "node:fs/promises";
var output2 = external_exports.array(external_exports.strictObject({ id: external_exports.uuid(), config: configSchema, code: external_exports.string().min(1).max(8 * 1024 * 1024) })), checks = external_exports.strictObject({ failures: external_exports.array(external_exports.strictObject({ id: external_exports.uuid(), error: external_exports.string() })), verified: output2 }), artifact = external_exports.array(external_exports.strictObject({ id: external_exports.uuid(), entry: external_exports.string(), event: external_exports.string(), settings: values, code: external_exports.string().min(1).max(8 * 1024 * 1024) })), savedBuild = external_exports.object({ revision: external_exports.string(), sdk: external_exports.string(), modules: artifact }), Preflight = class {
  constructor(disk, logs, invalidated) {
    this.disk = disk;
    this.logs = logs;
    this.invalidated = invalidated;
  }
  running = /* @__PURE__ */ new Map();
  get(id3, hook2) {
    let build = this.running.get(id3), module = build?.modules.get(hook2.id);
    if (build && module && module.entry === hook2.entry && module.event === hook2.event)
      return { code: module.code, settings: module.settings, signal: build.controller.signal };
  }
  version(id3) {
    return this.running.get(id3)?.revision;
  }
  generation(id3) {
    return this.running.get(id3)?.controller.signal;
  }
  live(id3) {
    return this.running.has(id3);
  }
  close(id3) {
    let build = this.running.get(id3);
    this.running.delete(id3), build?.controller.abort();
  }
  dispose() {
    for (let id3 of this.running.keys()) this.close(id3);
  }
  // Install the watch BEFORE compilation. A concurrent edit cancels this exact generation.
  async start(ws, restore, signal) {
    process.platform === "darwin" && await delay2(80, void 0, { signal });
    let root = await this.disk.base(ws.id);
    signal.throwIfAborted();
    let build = { revision: "", controller: new AbortController(), modules: /* @__PURE__ */ new Map() }, lifetime = AbortSignal.any([signal, build.controller.signal]), interruption, invalidate = (reason) => {
      this.running.get(ws.id) === build && (interruption = reason, this.close(ws.id), this.invalidated(ws.id, reason));
    };
    this.running.set(ws.id, build);
    try {
      let watcher = watch2(root, { recursive: !0, persistent: !1, signal: lifetime }, (_, file4) => invalidate("项目文件已变更：" + (file4 ?? ws.name)));
      watcher.on("error", (error62) => invalidate("目录监听失败：" + problem(error62))), watcher.on("close", () => {
        lifetime.aborted || invalidate("目录监听已中断");
      });
      let path2 = await this.disk.artifact(ws.id), hooks = ws.hooks.filter((h) => h.enabled);
      if (restore) {
        let saved = savedBuild.parse(JSON.parse(await readFile6(path2, "utf8")));
        if (saved.sdk !== sdkRevision) throw Error("SDK 已更新，请重新检查并开启");
        build.revision = saved.revision;
        for (let module of saved.modules) build.modules.set(module.id, module);
      } else {
        let result = hooks.length ? checks.parse(await compileProject(root, hooks, lifetime)) : { failures: [], verified: [] };
        for (let h of hooks) {
          delete h.error;
          let failure2 = result.failures.find((issue3) => issue3.id === h.id);
          failure2 && (h.error = failure2.error.slice(0, 1e3), this.logs.append(ws, h, "compile", "error", h.error));
        }
        if (result.failures.length) throw Error("编译失败：" + result.failures[0].error);
        for (let { id: id3, code, config: config2 } of result.verified) {
          let h = hooks.find((item3) => item3.id === id3);
          build.modules.set(id3, { id: id3, entry: h.entry, event: h.event, code, settings: validateSettings(config2, h.settings) });
        }
        lifetime.throwIfAborted(), build.revision = await fingerprint(this.disk, ws), lifetime.throwIfAborted(), await replace(path2, JSON.stringify({ sdk: sdkRevision, revision: build.revision, modules: [...build.modules.values()] }));
      }
      if (lifetime.throwIfAborted(), hooks.some((h) => !this.get(ws.id, h))) throw Error("缺少已确认的构建产物，请重新开启");
      ws.enabled = !0;
    } catch (error62) {
      throw this.close(ws.id), ws.enabled = !1, interruption ? Error(interruption) : error62;
    }
  }
};

// src/host/workspace/verify.ts
var json4 = external_exports.json(), Trial = class {
  constructor(sandbox, ws, signal) {
    this.sandbox = sandbox;
    this.ws = ws;
    this.signal = signal;
  }
  state = /* @__PURE__ */ new Map();
  async run(h, code, settings, sample2) {
    let type = h.event, start = Date.now(), fields = events[type].fields;
    if (sample2?.event.type && sample2.event.type !== type) throw Error("模拟事件与绑定不符");
    let input3 = sample2?.event ?? {}, sid = str(input3.sessionId) || "demo", event2 = {
      sessionId: sid,
      turn: 1,
      step: 1,
      text: "",
      mode: "queue",
      source: "enter",
      submissionId: randomUUID4(),
      attachmentCount: 0,
      messageId: "demo",
      projectId: "demo",
      workspaceId: this.ws.id,
      attemptId: "demo",
      rawInput: "",
      name: h.commandName ?? h.name,
      ...input3,
      type,
      timestamp: start
    };
    for (let field of fields.split("; ")) {
      let [key, t] = field.split(":");
      !key.endsWith("?") && !(key in event2) && (event2[key] = t.includes("[]") ? [] : t === "number" ? 1 : t === "boolean" ? !1 : "demo");
    }
    let usage = { ...usageOf(null), ...record(input3.usage) };
    fields.includes("usage:Usage") && (event2.usage = usage);
    let workspace2 = { ...this.ws, root: "." }, effects = [], result = { hook: h.name, effects, ms: 0 }, vars = /* @__PURE__ */ new Map();
    await runProcess(this.sandbox, { code, loadOnly: !sample2, event: event2, snapshot: {
      id: randomUUID4(),
      root_id: "simulation",
      deadline_ms: start + 15e3,
      settings,
      type,
      hook: h,
      workspace: workspace2,
      target: workspace2,
      providers: [],
      model: null,
      commands: [],
      project: { id: "demo", path: ".", members: [sid], name: "模拟项目" },
      parts: [str(event2.text)],
      canSend: canSubmit(type),
      writable: canSubmit(type),
      history: { usage, limit: null, messages: [], turns: [{ number: Number(event2.turn), usage, steps: [{ number: Number(event2.step), model: null, usage, attempts: [{ id: str(event2.attemptId), usage }] }] }] }
    } }, this.signal, (value, reply) => {
      let msg = message.parse(value);
      if (msg.kind === "exception" || msg.kind === "failure") throw Error(msg.text);
      if (msg.kind === "result") {
        if (msg.value !== void 0 && (result.value = json4.parse(msg.value)), msg.plan !== void 0 && (result.plan = json4.parse(msg.plan)), sample2 && canSubmit(type) && msg.value !== null) {
          let v = record(msg.value);
          if (type === "command.invoked" ? v.kind !== "error" || !str(v.text) : v.type !== type || typeof v.text != "string" || type !== "prompt.beforeSend" && !["queue", "steer"].includes(str(v.mode))) throw Error("返回值不符合 " + type + " 约定");
        }
        return { result: void 0 };
      }
      if (!sample2) throw Error("加载阶段不允许副作用");
      if (msg.kind !== "rpc") {
        effects.push(json4.parse(msg));
        return;
      }
      let op = rpc.parse(JSON.parse(msg.body)), answer;
      if (op.op === "variable") {
        let key = variableKey(op, "test", this.ws.id, sid), change2 = evaluateVariable(op, this.state.get(key));
        change2.remove && this.state.delete(key), change2.write !== void 0 && this.state.set(key, change2.write), answer = change2.result, vars.set(op.namespace + "." + op.key, this.state.get(key) ?? op.initial), (change2.remove || change2.write !== void 0) && effects.push(json4.parse({ kind: "variable", scope: op.scope, key: op.key, namespace: op.namespace, value: change2.write ?? null }));
      } else {
        if (op.op === "read" || op.op === "list") throw Error("模拟不能读取真实目录");
        {
          let key = JSON.stringify([h.id, op.owner, op.owner === "session" ? sid : null, op.kind, op.key]);
          op.op === "get" ? answer = this.state.get(key) ?? null : op.op === "has" ? answer = this.state.has(key) : op.op === "delete" ? answer = this.state.delete(key) : op.op === "set" && (answer = { key: op.key, value: op.value, version: randomUUID4() }, this.state.set(key, answer));
        }
      }
      reply({ seq: msg.seq, body: JSON.stringify({ result: answer }) });
    }), result.ms = Date.now() - start;
    let expected2 = sample2?.expect;
    if (expected2) {
      if (expected2.notifications !== void 0 && effects.filter((x) => record(x).kind === "notify").length !== expected2.notifications) throw Error("通知数量与预期不符：期望 " + expected2.notifications);
      if (expected2.blocked !== void 0 && result.value === null !== expected2.blocked) throw Error("拦截状态不符");
      if (expected2.text !== void 0 && record(result.value).text !== expected2.text) throw Error("返回文本不符");
      if (expected2.log !== void 0 && !effects.some((x) => record(x).kind === "log" && str(record(x).text).includes(expected2.log))) throw Error("缺少预期日志");
      for (let [key, value] of Object.entries(expected2.variable ?? {})) if (!isDeepStrictEqual(vars.get(key), value)) throw Error("变量断言失败：" + key);
    }
    return result;
  }
};
async function verify(store, c, sandbox, signal) {
  let snapshot = store.inspect(c.id), ws = store.list().find((w) => w.id === c.id), disk = store.disk, root = await disk.base(c.id), guard = await guardFiles(root, AbortSignal.any([signal, AbortSignal.timeout(105e3), store.signal])), hooks = ws.hooks.filter((h) => h.enabled || c.action === "diagnose" && c.path === h.entry), report = { status: "failed", sdk: sdkRevision, revision: "", checked: hooks.length, compiled: 0, loaded: 0, tests: 0, assertions: 0, issues: [], results: [], config: {}, omitted: [] };
  try {
    if (report.revision = await fingerprint(disk, snapshot), report.issues = await audit(disk, snapshot), c.action === "doctor")
      return guard.active.throwIfAborted(), report.issues.length || (report.status = "checked"), report;
    let result = checks.parse(await compileProject(root, hooks, guard.active));
    for (let f of result.failures) {
      let where = /^(.+?):(\d+):(\d+) · /.exec(f.error);
      report.issues.push({ code: "E_COMPILE", message: f.error, hookId: f.id, entry: where?.[1] ?? hooks.find((h) => h.id === f.id)?.entry, ...where ? { line: +where[2], column: +where[3] } : {} });
    }
    for (let v of result.verified) report.config[v.id] = v.config;
    if (report.compiled = result.verified.length, report.issues.length) return report;
    if (c.action === "verify" || c.action === "test") {
      let trial = new Trial(sandbox, ws, guard.active), compiled = new Map(result.verified.map((m) => [m.id, m])), run = (h, sample2) => {
        let m = compiled.get(h.id);
        return trial.run(h, m.code, validateSettings(m.config, h.settings), sample2);
      };
      for (let h of hooks)
        try {
          await run(h), report.loaded++;
        } catch (e) {
          report.issues.push({ code: "E_LOAD", message: problem(e), entry: h.entry, hookId: h.id });
        }
      if (report.issues.length) return report;
      let stored = async () => {
        let path2 = "tests/events.json";
        return (await disk.tree(c.id)).some((f) => f.path === path2) ? samples.parse(JSON.parse((await disk.read(c.id, path2)).text)) : [];
      }, cases = c.cases ?? await stored(), covered = /* @__PURE__ */ new Set();
      for (let [i, sample2] of cases.entries()) {
        let matches2 = hooks.filter((h2) => sample2.hook ? h2.id === sample2.hook || h2.name === sample2.hook || h2.entry === sample2.hook : c.hookId ? h2.id === c.hookId : !sample2.event.type || h2.event === sample2.event.type);
        if (matches2.length !== 1) throw Error(`用例 ${i + 1} 需要唯一且已勾选的 Hook`);
        let h = matches2[0];
        try {
          report.results.push(await run(h, sample2)), report.tests++;
          let n = Object.keys(sample2.expect ?? {}).filter((k) => k !== "variable").length + Object.keys(sample2.expect?.variable ?? {}).length;
          if (n && (report.assertions += n, covered.add(h.id)), JSON.stringify(report.results).length > 2e6) throw Error("模拟输出过多，请缩小用例");
        } catch (e) {
          report.issues.push({ code: "E_TEST", entry: h.entry, hookId: h.id, message: `用例 ${i + 1}：${problem(e)}` });
          break;
        }
      }
      report.omitted = hooks.filter((h) => !covered.has(h.id)).map((h) => h.entry);
    }
    if (guard.active.throwIfAborted(), ws.revision !== store.list().find((w) => w.id === c.id)?.revision || report.revision !== await fingerprint(disk, snapshot) || (await audit(disk, snapshot)).length) throw Error("验收期间工作区已改变，请重新执行");
    guard.active.throwIfAborted(), report.issues.length || (report.status = c.action === "verify" ? report.omitted.length ? "untested" : "passed" : c.action === "test" ? report.tests ? "simulated" : "untested" : c.action === "compile" ? "compiled" : "checked", report.status === "passed" && await store.markVerified(c.id, report.revision));
  } catch (e) {
    report.status = "failed", report.issues.push({ code: "E_VERIFY", message: problem(e) });
  } finally {
    guard.close();
  }
  return report;
}

// src/host/operations.ts
async function manage(store, runtime, data, signal) {
  let c = request.parse(data);
  switch (c.action) {
    case "assist": {
      if (!/\.m?ts$/.test(c.path) || c.position > c.text.length) throw Error("无效编辑器位置");
      return await store.read(c.id, c.path), assistance.parse(await compileProject(await store.disk.base(c.id), [], AbortSignal.any([store.signal, signal]), c));
    }
    case "doctor":
    case "diagnose":
    case "verify":
    case "test":
    case "check":
    case "compile":
      return verify(store, c, runtime.sandbox, signal);
    case "saveCases": {
      samples.parse(JSON.parse(c.text));
      let path2 = "tests/events.json";
      return c.revision === "new" ? store.createSource(c.id, path2, c.text) : store.save(c.id, path2, c.revision, c.text);
    }
    case "preview": {
      let ws = store.inspect(c.id), tree2 = await store.tree(c.id), count2 = (await runtime.storage.variables()).filter((v) => v.scope === "workspace" && v.owner === ws.id).length;
      return { files: tree2.filter((f) => !f.directory).length, commands: ws.hooks.filter((h) => h.commandName).length, hooks: ws.hooks.length, variables: count2 };
    }
    case "clear":
      return runtime.logs.clear(c.workspace, c.hook), !0;
    case "metrics":
    case "variables":
    case "reset":
    case "settings":
    case "logging":
      return runtime.inspect(c);
    default:
      return store.manage(c);
  }
}
async function change(store, runtime, c) {
  let before = "id" in c ? store.list().find((w) => w.id === c.id) : void 0;
  function unbound(target2, h) {
    runtime.observe({ type: "hook.unbound", workspaceId: target2.id, timestamp: Date.now(), hookId: h.id, eventType: h.event, entry: h.entry }, { target: target2 });
  }
  let result = await store.change(c), target = result.catalog.find((w) => w.id === result.id);
  if (target) {
    let base = { workspaceId: target.id, timestamp: Date.now(), name: target.name };
    c.op === "create" && runtime.observe({ ...base, type: "workspace.created" }, { target }), c.op === "rename" && before?.name !== target.name && runtime.observe({ ...base, type: "workspace.renamed", previous: before?.name ?? "" }, { target }), c.op === "workspace" && before && before.enabled !== target.enabled && runtime.observe({ ...base, type: target.enabled ? "workspace.enabled" : "workspace.disabled" }, { target });
    let h = "hookId" in c ? before?.hooks.find((h2) => h2.id === c.hookId) : target.hooks.find((h2) => h2.entry === result.entry);
    if (h) {
      let fact = { workspaceId: target.id, timestamp: Date.now(), hookId: h.id, eventType: h.event, entry: h.entry };
      (c.op === "bind" || c.op === "add") && runtime.observe({ ...fact, type: "hook.bound" }, { target }), c.op === "unlink" && unbound(target, h), c.op === "enable" && h.enabled !== c.enabled && target.hooks.some((x) => x.id === h.id && x.enabled === c.enabled) && runtime.observe({ ...fact, type: c.enabled ? "hook.manuallyEnabled" : "hook.manuallyDisabled" }, { target });
    }
  }
  return result;
}

// src/host/skill/actions.ts
var actions = ["list", "info", "status", "events", "describe", "sdk", "create", "rename", "duplicate", "export", "delete", "add", "bind", "edit", "unbind", "tree", "read", "save", "doctor", "repair", "check", "compile", "test", "verify"], text2 = external_exports.string().optional(), input2 = external_exports.strictObject({ action: external_exports.enum(actions), workspace: text2, hook: text2, "hook-id": external_exports.uuid().optional(), name: text2, event: text2, file: text2, search: text2, command: text2, enabled: external_exports.enum(["true", "false"]).optional(), expected: text2, revision: text2, text: text2, cases: samples.optional(), template: text2 }), parameters = {
  type: "object",
  properties: {
    action: { type: "string", enum: actions },
    ...Object.fromEntries(Object.keys(input2.shape).filter((k) => !["action", "cases"].includes(k)).map((k) => [k, { type: "string" }])),
    cases: { type: "string", description: "JSON 数组文本，包含 event、expect、可选 hook" }
  },
  required: ["action"],
  additionalProperties: !1
};
function actionsFor(store, runtime) {
  return async (arg, signal = store.signal) => {
    await store.ready, signal.throwIfAborted(), store.signal.throwIfAborted();
    let a = input2.parse(arg), op = a.action, sdk = join9(store.disk.root, "node_modules/dsh-event-scripts/index.d.ts");
    if (op === "sdk") {
      let source = await readText(sdk);
      return { sdk, revision: sdkRevision, source: a.search ? source.split(`
`).filter((s) => s.includes(a.search)).join(`
`) : source };
    }
    if (op === "events" || op === "describe") {
      if (op === "describe" && !a.event) throw Error("请指定事件名");
      let list = eventNames.filter((k) => (!a.event || a.event === k) && (!a.search || (k + " " + events[k].label + " " + events[k].fields).toLowerCase().includes(a.search.toLowerCase())));
      if (op === "describe" && !list.length) throw Error("当前 SDK 不支持该事件。请说明能力缺口，停止探索。");
      return { sdk: sdkRevision, events: list.map((k) => op === "events" ? { event: k, label: events[k].label } : { event: k, ...events[k], notify: !0, variables: !0, submit: canSubmit(k), granularity: k === "usage.stepRecorded" ? "每步汇总，不含压缩" : k === "usage.requestRecorded" ? "每次请求（含重试和压缩）" : events[k].depth }) };
    }
    let all = store.list(), w = all.find((w2) => w2.name === a.workspace);
    if (op === "list" && a.workspace === void 0) return { workspaces: all };
    if (!a.workspace) throw Error("请指定脚本工作区");
    let mutate = async (fields) => {
      let c = command.parse(fields);
      switch (c.op) {
        case "create":
        case "rename":
        case "edit":
        case "unlink":
        case "add":
        case "bind": {
          let r = await change(store, runtime, c), target = r.catalog.find((x) => x.id === r.id);
          return { id: r.id, root: target.root, sdk, revision: target.revision, enabled: target.enabled, entry: r.entry && join9(target.root, r.entry), hook: target.hooks.find((h2) => h2.entry === r.entry || "hookId" in c && h2.id === c.hookId), unbound: c.op === "unlink" ? c.hookId : void 0 };
        }
        default:
          throw Error("此操作仅可由用户执行");
      }
    };
    if (op === "create") return mutate({ op, name: a.workspace });
    if (!w) throw Error("找不到指定工作区");
    let id3 = w.id, expected2 = a.expected ?? w.revision;
    if (expected2 !== w.revision) throw Error("STALE_REVISION：请重新查看工作区");
    if (op === "list") return { workspaces: [w] };
    if (op === "info" || op === "status") return store.status(id3);
    if (op === "rename") return mutate({ op, id: id3, expected: expected2, name: a.name });
    if (op === "delete" || op === "repair")
      return store.requests.set(id3, op === "delete" ? "删除" : "修复"), store.updates.publish(), { status: "pending", message: "请用户在工作台确认" + store.requests.get(id3) };
    if (op === "duplicate" || op === "export") return manage(store, runtime, { action: op, id: id3, name: a.name }, signal);
    if (op === "tree") return store.tree(id3);
    if (op === "read" || op === "save") {
      if (!a.file) throw Error("缺少文件路径");
      if (op === "read") return store.read(id3, a.file);
      if (!/^(?:src|tests)\//.test(a.file) || a.text === void 0 || !a.revision) throw Error("仅允许保存 src 或 tests 内的文件，请指定 text、revision；新文件使用 new");
      return a.revision === "new" ? store.createSource(id3, a.file, a.text) : store.save(id3, a.file, a.revision, a.text);
    }
    if (["doctor", "check", "compile", "test", "verify"].includes(op)) return manage(store, runtime, { action: op, id: id3, cases: a.cases, hookId: a["hook-id"] }, signal);
    if (op === "add" || op === "bind") return mutate({ op, id: id3, expected: expected2, name: a.hook, event: a.event, filename: a.file, path: a.file, commandName: a.command, template: a.template });
    let matches2 = w.hooks.filter((h2) => a["hook-id"] ? h2.id === a["hook-id"] : h2.name === a.hook);
    if (matches2.length !== 1 || !!a.hook == !!a["hook-id"]) throw Error("请用 hook 或 hook-id 唯一定位 Hook");
    let h = matches2[0];
    if (op === "unbind") return mutate({ op: "unlink", id: id3, expected: expected2, hookId: h.id });
    let event2 = a.event ?? h.event;
    return mutate({ op: "edit", id: id3, expected: expected2, hookId: h.id, event: event2, name: a.name ?? h.name, path: a.file, commandName: a.command ?? (event2 === "command.invoked" ? h.commandName : void 0), enabled: a.enabled === void 0 ? void 0 : a.enabled === "true" });
  };
}

// src/host/skill/policy.ts
function documentation(root, file4) {
  if (typeof file4 != "string" || !isAbsolute(file4)) return !1;
  let path2 = relative(root, file4);
  if (path2 !== "SKILL.md" && !(path2.startsWith("references" + sep) && extname(path2) === ".md")) return !1;
  try {
    return realpathSync(file4) === join10(realpathSync(root), path2);
  } catch {
    return !1;
  }
}
function literalDispatch(code, root) {
  let match = /^\s*inspect\s*\(\s*await\s+tools\.(read|event_scripts|ask_user_question|skill|timeline_tree|timeline_tasks|timeline_read|timeline_pull)\s*\(\s*(\{[\s\S]*\})\s*\)\s*\)\s*;?\s*$/.exec(code);
  if (!match) return !1;
  if (match[1] === "read") {
    let path2 = /^\{\s*file_path\s*:\s*(['"])([^'"\\\r\n]+)\1\s*,?\s*\}$/.exec(match[2]);
    if (path2) return documentation(root, path2[2]);
  }
  try {
    let args = record(JSON.parse(match[2]));
    return match[1] === "read" ? documentation(root, args.file_path) : match[1] !== "skill" || args.name === "event-scripts";
  } catch {
    return !1;
  }
}
var ScriptPolicy = class {
  constructor(skillRoot) {
    this.skillRoot = skillRoot;
  }
  active = /* @__PURE__ */ new Set();
  prompt(id3, text3) {
    /^\s*\/event-scripts\s+(?:exit|退出)\s*$/i.test(text3) ? this.active.delete(id3) : /^\s*\/event-scripts(?:\s|$)/.test(text3) && this.active.add(id3);
  }
  release(id3) {
    this.active.delete(id3);
  }
  install(tools, run) {
    let release = tools.guard(({ agent, name: name4, arguments: args }) => {
      if (agent && (name4 === "skill" && record(args).name === "event-scripts" && this.active.add(agent.id), !!this.active.has(agent.id) && !(name4 === "event_scripts" || name4 === "ask_user_question" || ["timeline_tree", "timeline_tasks", "timeline_read", "timeline_pull"].includes(name4)) && !(name4 === "skill" && record(args).name === "event-scripts") && !(name4 === "read" && documentation(this.skillRoot, record(args).file_path)) && !(name4 === "run_code" && literalDispatch(str(record(args).code), this.skillRoot))))
        return "脚本模式仅允许读取本技能文档、使用公开脚本工具、询问用户和记录进度。用户可发送 /event-scripts 退出。";
    }), off = tools.register({
      name: "event_scripts",
      parameters,
      timeoutMs: 115e3,
      description: "使用公开 SDK 查询事件、管理脚本工作区和 Hook、保存源码及验收脚本。",
      output: { schema: { type: "string" }, render: (_, value) => [{ type: "text", text: value }] },
      async execute(input3, exec) {
        let args = record(input3);
        exec.agent && policy.active.add(exec.agent.id);
        let data = await run(typeof args.cases == "string" ? { ...args, cases: JSON.parse(args.cases) } : args, exec.signal);
        return JSON.stringify(data);
      }
    }), policy = this;
    return () => {
      off(), release(), this.active.clear();
    };
  }
};

// src/host/skill/inbox.ts
import { watch as watch3 } from "node:fs";
import { randomUUID as randomUUID5 } from "node:crypto";
import { join as join11 } from "node:path";
import { lstat as lstat6, readFile as readFile7, readdir as readdir3, rm as rm2, unlink as unlink4 } from "node:fs/promises";
async function inbox(root, signal, run, warn) {
  let parent = await directory(join11(root, "requests"), !0), dir = await directory(join11(parent, process.pid + "-" + randomUUID5()), !0);
  if (signal.aborted) {
    await rm2(dir, { recursive: !0, force: !0 });
    return;
  }
  let active = /* @__PURE__ */ new Set();
  async function receive(file4) {
    if (!/^[a-f0-9-]{36}\.in$/.test(file4) || active.has(file4) || signal.aborted) return;
    active.add(file4);
    let path2 = join11(dir, file4);
    try {
      let stat = await lstat6(path2).catch(() => {
      });
      if (!stat) return;
      let result;
      try {
        if (!stat.isFile() || stat.nlink !== 1 || stat.size > 4 * 1024 * 1024) throw Error("无效操作文件");
        let data = external_exports.object({ until: external_exports.number(), input: external_exports.unknown() }).parse(JSON.parse(await readFile7(path2, "utf8")));
        if (Date.now() > data.until || signal.aborted) return;
        await unlink4(path2), result = { data: await run(data.input) };
      } catch (error62) {
        result = { error: problem(error62) };
      }
      if (signal.aborted) return;
      let out = path2 + ".out";
      await replace(out, JSON.stringify(result)), setTimeout(() => void unlink4(out).catch(() => {
      }), 6e4).unref();
    } finally {
      active.delete(file4);
    }
  }
  let scan = async () => {
    for (let name4 of await readdir3(dir)) await receive(name4);
  }, watcher = watch3(dir, { persistent: !1 }, (_, name4) => void (name4 ? receive(name4) : scan()).catch((e) => {
    signal.aborted || warn(e);
  }));
  watcher.on("error", warn), signal.addEventListener("abort", () => {
    watcher.close(), rm2(dir, { recursive: !0, force: !0 }).catch(warn);
  }, { once: !0 }), await replace(join11(dir, "ready"), JSON.stringify({ profile: process.env.DSH_PROFILE ?? "" })), await scan();
}

// src/index.ts
import { fileURLToPath as fileURLToPath2 } from "node:url";

// src/host/platform/catalogs.ts
function commandCatalog(agent, commands) {
  return !agent || !commands ? [] : commands.list(agent).flatMap((raw2) => {
    let d = record(raw2);
    return typeof d.name == "string" ? [{ name: d.name, description: str(d.description), accepts_attachments: record(d.input).attachments === !0 }] : [];
  });
}
function projects(registry3) {
  return (registry3?.list() ?? []).flatMap((raw2) => {
    let { id: id3, title, path: path2, sessionIds, defaultEnvironmentId } = record(raw2);
    if (typeof id3 != "string" || !Array.isArray(sessionIds)) return [];
    let root = typeof defaultEnvironmentId == "string" ? registry3?.environments?.mainDirectory(defaultEnvironmentId) : path2;
    return [{ id: id3, name: str(title), path: str(root), members: sessionIds.filter((v) => typeof v == "string") }];
  });
}

// src/host/bridge/projects.ts
function observeProjects(ctx, runtime, registry3) {
  let known = new Map(projects(registry3).map((p) => [p.id, p]));
  return ctx.on("domain/changed", (change2) => {
    if (record(change2).domain !== "workspace") return;
    let next = new Map(projects(registry3).map((p) => [p.id, p])), timestamp = Date.now();
    for (let [projectId, project] of next) {
      let old = known.get(projectId);
      old ? old.name !== project.name && runtime.observe({ type: "project.renamed", projectId, timestamp, name: project.name }, { project }) : runtime.observe({ type: "project.opened", projectId, timestamp, name: project.name }, { project });
      let before = new Set(old?.members), after = new Set(project.members);
      for (let sessionId of after) before.has(sessionId) || runtime.observe({ type: "project.sessionAdded", timestamp, projectId, sessionId }, { project });
      for (let sessionId of before) after.has(sessionId) || runtime.observe({ type: "project.sessionRemoved", timestamp, projectId, sessionId }, { project });
    }
    for (let [projectId, project] of known) next.has(projectId) || runtime.observe({ type: "project.closed", projectId, timestamp }, { project });
    known = next;
  });
}

// src/host/delivery/deferred.ts
var canWake = (m) => m.role === "user" && (m.source.kind === "user" || m.source.kind === plugin), DeferredSubmissions = class {
  constructor(warn) {
    this.warn = warn;
  }
  waiting = /* @__PURE__ */ new Map();
  schedule(agent, work) {
    let queue = this.waiting.get(agent.id);
    if (queue) {
      queue.push(work);
      return;
    }
    let first = [work];
    this.waiting.set(agent.id, first), this.drain(agent, first).catch(this.warn);
  }
  async drain(agent, queue) {
    let current = () => this.waiting.get(agent.id) === queue;
    try {
      for (let { signal, commits, wake } of queue) {
        if (await agent.whenIdle(), !current()) return;
        if (!signal.aborted) {
          for (let commit of commits) {
            if (agent.status === "running" && await agent.whenIdle(), !current()) return;
            if (signal.aborted) break;
            try {
              commit();
            } catch (error62) {
              this.warn(error62);
            }
          }
          wake && current() && !signal.aborted && agent.status === "idle" && (agent.inbox.nextTurn.some(canWake) || agent.inbox.nextStep.some(canWake)) && (agent.wake ?? agent.wakeDriver)?.call(agent);
        }
      }
    } finally {
      current() && this.release(agent);
    }
  }
  release(agent) {
    this.waiting.delete(agent.id);
  }
  dispose() {
    this.waiting.clear();
  }
};

// src/host/bridge/commands.ts
function registerCommands(service, store, runtime, warn) {
  let entries = /* @__PURE__ */ new Map();
  return store.watch(() => {
    let failures = /* @__PURE__ */ new Map(), desired = /* @__PURE__ */ new Map();
    for (let ws of store.list()) if (ws.enabled) for (let h of ws.hooks)
      h.enabled && h.event === "command.invoked" && h.commandName && desired.set(h.commandName, { key: JSON.stringify([h.id, h.name]), hookId: h.id, description: h.name });
    for (let [name4, item3] of entries) item3.key !== desired.get(name4)?.key && (item3.dispose(), entries.delete(name4));
    for (let [name4, { key, hookId, description }] of desired)
      if (!entries.has(name4))
        try {
          let dispose = service.register({
            name: name4,
            description,
            recordInput: !1,
            input: { hint: "参数或附件", attachments: !0 },
            async handler({ commandId, agent, rawInput, attachments: attachments2, signal }) {
              if (!runtime.deliveries.claim("command:" + commandId)) return { kind: "error", text: "命令已经处理" };
              let commit, failure2;
              try {
                let outcome = await runtime.run({
                  type: "command.invoked",
                  sessionId: agent.id,
                  timestamp: Date.now(),
                  name: name4,
                  commandId,
                  rawInput,
                  text: rawInput,
                  attachmentCount: attachments2.length
                }, signal, {
                  agent,
                  hookId,
                  root: commandId,
                  blocks: [...attachments2, { type: "text", text: rawInput }],
                  stage: (action) => {
                    commit = action;
                  },
                  reject: (reason) => {
                    failure2 = reason;
                  }
                });
                return signal.throwIfAborted(), outcome !== null || failure2 || entries.get(name4)?.key !== key ? { kind: "error", text: failure2 ?? "脚本命令未完成" } : (commit?.(), { kind: "success" });
              } catch (error62) {
                return { kind: "error", text: problem(error62) };
              }
            }
          });
          entries.set(name4, { key, dispose });
        } catch (error62) {
          let reason = `命令 /${name4} 注册失败：${problem(error62)}`;
          failures.set(hookId, reason), warn(reason);
        }
    return failures;
  }, () => {
    for (let entry3 of entries.values()) entry3.dispose();
    entries.clear();
  });
}
var CommandFeed = class {
  pending = /* @__PURE__ */ new Map();
  observe(runtime, sessionId, event2) {
    if (event2.type !== "command/run" && event2.type !== "command/done") return;
    let data = record(event2.data), commandId = str(data.commandId), timestamp = Date.now();
    if (commandId)
      if (event2.type === "command/run") {
        if (record(data.source).kind !== "user" || this.pending.has(commandId)) return;
        this.pending.size >= 1024 && this.pending.delete(this.pending.keys().next().value), this.pending.set(commandId, { start: timestamp, sessionId }), runtime.observe({ type: "command.started", sessionId, commandId, timestamp, name: str(data.name) }, { root: commandId });
      } else {
        let row = this.pending.get(commandId);
        if (row?.sessionId !== sessionId) return;
        this.pending.delete(commandId), data.kind === "error" && runtime.observe({ type: "command.failed", sessionId, commandId, timestamp, errorCode: "COMMAND_ERROR", message: str(data.text) }, { root: commandId }), runtime.observe({ type: "command.finished", sessionId, commandId, timestamp, status: str(data.kind), durationMs: Math.max(0, timestamp - row.start) }, { root: commandId });
      }
  }
};

// src/host/bridge/messages.ts
function userMessage(value) {
  return !value || typeof value != "object" || !("role" in value) || value.role !== "user" || !("id" in value) || typeof value.id != "string" || !("source" in value) || !value.source || typeof value.source != "object" || !("kind" in value.source) || value.source.kind !== "user" ? !1 : "content" in value && Array.isArray(value.content) && value.content.every((block) => !!block && typeof block == "object" && "type" in block && typeof block.type == "string" && (block.type !== "text" || "text" in block && typeof block.text == "string"));
}
var textOf = (msg) => msg.content.filter((b) => b.type === "text").map((b) => b.text).join("");
function updateText(msg, text3) {
  if (text3 === textOf(msg)) return msg;
  let content = [], changed = !1;
  for (let block of msg.content)
    block.type !== "text" ? content.push(block) : changed || (content.push(Object.freeze({ ...block, text: text3 })), changed = !0);
  return changed || content.push(Object.freeze({ type: "text", text: text3 })), Object.freeze({ ...msg, content: Object.freeze(content) });
}

// src/host/bridge/session-activity.ts
var capacity = (value) => typeof value == "number" && Number.isSafeInteger(value) && value > 0 ? value : void 0, SessionActivity = class {
  constructor(runtime, agent) {
    this.runtime = runtime;
    this.agent = agent;
    this.limit = capacity(record(agent.session?.requestContext?.()).contextWindow);
  }
  started;
  root;
  limit;
  status(status) {
    if (status === "running") {
      if (this.started !== void 0) return;
      this.started = Date.now();
      let inbox2 = this.agent.inbox, human = inbox2?.nextStep.find(userMessage) ?? inbox2?.nextTurn.find(userMessage);
      human && this.admit(human.id);
    } else status === "idle" && (this.root && this.publish("idle", Date.now(), this.root), this.started = void 0, this.root = void 0);
  }
  // If the host already removed the waking item, pre-step supplies its verified origin.
  admit(root) {
    this.started === void 0 || this.root || (this.root = root, this.publish("running", this.started, root));
  }
  publish(status, timestamp, root) {
    let { agent } = this;
    this.runtime.observe({ type: "agent.statusChanged", sessionId: agent.id, agentId: agent.id, status, timestamp }, { agent, root });
  }
  updateLimit(value) {
    let previous = this.limit, next = capacity(value);
    return next !== void 0 && (this.limit = next), { previous, next };
  }
};

// src/host/bridge/stream-feed.ts
var StreamFeed = class {
  constructor(turn, emit, wantsText) {
    this.turn = turn;
    this.emit = emit;
    this.wantsText = wantsText;
  }
  stream;
  flush(s) {
    clearTimeout(s.timer), s.timer = void 0, s.delta && this.emit({ type: "stream.textDelta", turn: this.turn, step: s.step, attemptId: s.id, index: s.index, seq: s.seq, delta: s.delta }), s.delta = "";
  }
  frame(frame) {
    let attemptId = str(frame.attemptId), turn = this.turn;
    if (!attemptId) return;
    if (frame.type === "start" && frame.turn === turn && typeof frame.step == "number") {
      if (this.stream?.id === attemptId) return;
      this.stream && this.flush(this.stream), this.stream = { id: attemptId, first: !0, step: frame.step, index: 0, seq: -1, delta: "" }, this.emit({ type: "stream.started", turn, step: frame.step, attemptId });
      return;
    }
    let s = this.stream;
    if (!s || s.id !== attemptId) return;
    let at = { turn, step: s.step, attemptId };
    if (frame.type === "end") {
      this.flush(s), this.stream = void 0;
      let outcome = record(frame.outcome);
      outcome.kind === "committed" && typeof outcome.seq == "number" ? this.emit({ type: "stream.committed", ...at, eventType: str(outcome.eventType), seq: outcome.seq }) : this.emit({ type: "stream.abandoned", ...at });
      return;
    }
    if (frame.type !== "chunk" || typeof frame.index != "number" || frame.index <= s.seq) return;
    let chunk = record(frame.chunk), index = typeof chunk.index == "number" ? chunk.index : 0;
    switch ((chunk.type !== "text-delta" || s.index !== index) && this.flush(s), s.seq = frame.index, s.index = index, chunk.type) {
      case "text-delta": {
        let delta = str(chunk.text);
        if (!delta) break;
        s.first && (s.first = !1, this.emit({ type: "assistant.firstText", ...at, delta })), this.wantsText() && (s.delta += delta, s.delta.length >= 65536 ? this.flush(s) : s.timer ??= setTimeout(() => this.flush(s), 100));
        break;
      }
      case "block-start":
        this.emit({ type: "stream.blockOpened", ...at, index, blockType: str(chunk.blockType) });
        break;
      case "block-end":
        this.emit({ type: "stream.blockClosed", ...at, index, blockType: str(record(chunk.block).type) });
        break;
      case "tool-call-delta":
        this.emit({ type: "stream.toolArgsDelta", ...at, index, callId: str(chunk.id), bytes: Buffer.byteLength(str(chunk.argumentsDelta)) });
        break;
      case "usage":
        this.emit({ type: "stream.usage", ...at, usage: usageOf(chunk.usage) });
        break;
      case "finish":
        this.emit({ type: "stream.finish", ...at, reason: str(record(chunk.reason).kind) });
        break;
    }
  }
  close() {
    this.stream && clearTimeout(this.stream.timer), this.stream = void 0;
  }
};

// src/host/bridge/turn-feed.ts
var TurnFeed = class {
  constructor(runtime, agent, turn, root, activity) {
    this.runtime = runtime;
    this.agent = agent;
    this.turn = turn;
    this.root = root;
    this.activity = activity;
    this.stream = new StreamFeed(turn, (fact) => this.emit(fact), () => runtime.has("stream.textDelta")), this.emit({ type: "turn.started", turn });
  }
  stream;
  step = 0;
  start = 0;
  calls = [];
  failed = [];
  usage = [];
  totals = [];
  attempts = 0;
  request(d, seq) {
    let usage = committedUsage(d), attempt = this.attempts++;
    if (this.usage.push(usage), !usage) return;
    let route2 = record(record(d.message).source), locked = record(this.locked);
    this.emit({
      type: "usage.requestRecorded",
      requestId: this.agent.id + ":" + (seq ?? [this.turn, this.step, attempt].join(":")),
      kind: attempt ? "retry" : "normal",
      provider: str(route2.provider) || str(locked.provider) || null,
      model: str(route2.model) || str(locked.model) || null,
      usage
    });
  }
  lastSeq = -1;
  locked;
  session;
  emit(fact) {
    this.runtime.observe({ ...fact, timestamp: Date.now(), sessionId: this.agent.id }, { human: !0, agent: this.agent, session: this.session, root: this.root, locked: this.locked });
  }
  proposed(step, messageIds, locked) {
    this.locked = locked, this.emit({ type: "step.proposed", turn: this.turn, step, messageIds });
  }
  append(session, event2, user) {
    if (event2.seq !== void 0 && event2.seq <= this.lastSeq) return;
    this.lastSeq = event2.seq ?? this.lastSeq, this.session = session;
    let d = record(event2.data), turn = this.turn;
    if (typeof d.turn == "number" && d.turn !== turn) return;
    let step = typeof d.step == "number" ? d.step : this.step, at = { turn, step }, m = record(d.message), messageId = str(m.id);
    switch (event2.type) {
      case "step/start":
        this.step = step, this.start = Date.now(), this.calls = [], this.failed = [], this.usage = [], this.attempts = 0, this.emit({ type: "step.started", ...at });
        break;
      case "user/message":
        user && this.emit({
          type: "message.userCommitted",
          messageId: user.id,
          text: textOfRecord(d),
          attachmentIds: user.content.map((b) => str(record(b.attachment).attachmentId)).filter(Boolean)
        });
        break;
      case "assistant/attempt":
        this.request(d, event2.seq), this.emit({ type: "assistant.attemptRecorded", ...at, seq: event2.seq ?? 0 });
        break;
      case "assistant/message": {
        let text3 = textOfRecord(m);
        this.request(d, event2.seq), this.emit({ type: "message.assistantCommitted", ...at, messageId, text: text3, interrupted: d.interrupted === !0 }), text3 && this.emit({ type: d.interrupted ? "assistant.interrupted" : "assistant.textCompleted", ...at, messageId, text: text3 });
        let calls = Array.isArray(m.content) ? m.content.map(record).filter((b) => b.type === "tool-call") : [];
        calls.length && this.emit({ type: "assistant.toolCallsReady", ...at, messageId, callIds: calls.map((c) => str(c.id)), names: calls.map((c) => str(c.name)) });
        break;
      }
      case "system/message":
      case "developer/message":
        this.emit({ type: event2.type === "system/message" ? "message.systemChanged" : "message.developerChanged", ...at, messageId });
        break;
      case "tool/call":
        this.calls.push(str(d.callId)), this.emit({ type: "tool.requested", ...at, callId: str(d.callId), name: str(d.name) });
        break;
      case "tool/result": {
        let callId = str(record(m.source).callId), isError = m.isError === !0;
        isError && this.failed.push(callId), this.emit({ type: "message.toolCommitted", ...at, messageId, callId, isError }), this.emit({ type: "tool.settled", ...at, callId, isError });
        break;
      }
      case "request/header":
        this.emit({ type: "request.headerChanged", ...at, reason: str(d.reason), startsSeries: d.startsSeries === !0 });
        break;
      case "request/context": {
        let { previous, next } = this.activity.updateLimit(d.contextWindow);
        this.emit({ type: "request.contextChanged", ...at, provider: str(d.provider), model: str(d.model), contextLimit: next }), next && previous && next !== previous && this.emit({ type: "model.capacityChanged", oldLimit: previous, newLimit: next });
        break;
      }
      case "step/end": {
        this.calls.length && this.emit({ type: "tool.groupEnded", ...at, callIds: this.calls, failedIds: this.failed });
        let usage = sumUsage(this.usage);
        this.totals.push(usage), this.usage.some(Boolean) && this.emit({ type: "usage.stepRecorded", ...at, usage }), this.emit({ type: "step.ended", ...at, durationMs: Math.max(0, Date.now() - this.start) });
        break;
      }
      case "turn/end": {
        let reason = str(record(d.reason).kind), type = reason === "completed" ? "turn.completed" : reason === "aborted" ? "turn.cancelled" : reason === "blocked" ? "turn.blocked" : reason === "error" ? "turn.failed" : reason === "max-tokens" ? "turn.limitReached" : "turn.interrupted", usage = sumUsage(this.totals);
        this.emit({ type: "usage.turnSummed", turn, usage, partial: usage.partial }), this.emit({ type, turn, reason, stepCount: this.step });
      }
    }
  }
};

// src/host/bridge/agent.ts
function listen(ctx, runtime, warn, policy) {
  let active = !0, commands = new CommandFeed(), compactions = /* @__PURE__ */ new WeakMap(), deferred = new DeferredSubmissions(warn), feeds = /* @__PURE__ */ new Map(), sessions = /* @__PURE__ */ new Map();
  function activity(agent) {
    let state = sessions.get(agent.id);
    return state || (state = new SessionActivity(runtime, agent), sessions.set(agent.id, state)), state;
  }
  let pending = /* @__PURE__ */ new Map(), release = (id3) => {
    feeds.get(id3)?.stream.close(), feeds.delete(id3), pending.delete(id3);
  }, base = (agent) => ({ sessionId: agent.id, timestamp: Date.now() }), subscriptions = [];
  function on(event2, fn) {
    subscriptions.push(ctx.on(event2, (...args) => {
      if (active) try {
        fn(...args);
      } catch (error62) {
        warn(error62);
      }
    }));
  }
  return on("llm/models-updated", () => runtime.invalidateModels()), on("llm/adapters-updated", () => runtime.invalidateModels()), on("agent/created", ({ agent, source }) => {
    release(agent.id), sessions.delete(agent.id), deferred.release(agent), runtime.observe({ type: "agent.created", ...base(agent), agentId: agent.id, source }, { agent });
  }), on("agent/disposed", ({ agent }) => {
    policy.release(agent.id), release(agent.id), sessions.delete(agent.id), deferred.release(agent), runtime.deliveries.release(agent), runtime.observe({ type: "agent.disposed", ...base(agent), agentId: agent.id }, { agent });
  }), on("agent/status", ({ agent, status }) => {
    activity(agent).status(status);
  }), on("agent/error", ({ agent, turn, step, error: error62 }) => {
    feeds.get(agent.id)?.turn === turn && runtime.observe({ type: "agent.error", ...base(agent), turn, step, message: problem(error62) }, { agent });
  }), on("agent/turn-stopping", ({ agent, turn }) => {
    feeds.get(agent.id)?.turn === turn && runtime.observe({ type: "agent.turnStopping", ...base(agent), turn }, { agent });
  }), on("agent/inbox/inserted", ({ agent, message: message2 }) => {
    if (!userMessage(message2)) return;
    let index = agent.inbox.nextTurn.findIndex((m) => m.id === message2.id);
    runtime.observe({
      type: "inbox.inserted",
      ...base(agent),
      messageId: message2.id,
      queue: index < 0 ? "steer" : "queue",
      position: index < 0 ? agent.inbox.nextStep.findIndex((m) => m.id === message2.id) : index
    }, { agent, root: message2.id });
  }), on("agent/inbox/claimed", ({ agent, message: message2, turn }) => {
    runtime.deliveries.claimed(agent, message2.id, turn), userMessage(message2) && runtime.observe({ type: "inbox.claimed", ...base(agent), messageId: message2.id, turn }, { agent, root: message2.id });
  }), on("agent/inbox/discarded", ({ agent, message: message2 }) => {
    runtime.deliveries.discarded(message2.id), userMessage(message2) && runtime.observe({ type: "inbox.discarded", ...base(agent), messageId: message2.id }, { agent, root: message2.id });
  }), subscriptions.push(ctx.on("agent/pre-step", async (input3, next) => {
    let { agent, turn, step, signal } = input3, sessionId = agent.id;
    for (let msg of input3.messages) userMessage(msg) && policy.prompt(agent.id, textOf(msg));
    pending.delete(sessionId);
    let fresh = new Set(input3.messages.filter((m) => userMessage(m) && m.content.length).map((m) => m.id)), derived2 = input3.messages.some((m) => m.source.kind === plugin);
    for (let m of input3.messages) m.source.kind === plugin && runtime.deliveries.claimed(agent, m.id, turn);
    (feeds.get(sessionId)?.turn !== turn || derived2 && !fresh.size) && release(sessionId);
    let [root] = fresh;
    if (root) {
      let session = activity(agent);
      session.admit(root), feeds.has(sessionId) || feeds.set(sessionId, new TurnFeed(runtime, agent, turn, root, session));
    }
    feeds.get(sessionId)?.proposed(step, [...fresh], input3.modelSelection);
    let decision = await next();
    if (!active || decision.kind !== "enter" || !fresh.size || signal.aborted) return decision;
    let messages = [], staged = [], accepted = /* @__PURE__ */ new Set(), dropped = 0;
    for (let msg of decision.messages) {
      if (!fresh.has(msg.id) || !userMessage(msg)) {
        messages.push(msg);
        continue;
      }
      let event2 = { type: "prompt.beforeSend", sessionId, turn, step, messageId: msg.id, text: textOf(msg), timestamp: Date.now() }, result = await runtime.run(event2, signal, { human: !0, agent, root: msg.id, locked: input3.modelSelection, blocks: msg.content, stage: (commit) => staged.push(commit) }).catch((e) => (warn(e), event2));
      if (result === null) {
        dropped++;
        continue;
      }
      accepted.add(msg.id), messages.push(updateText(msg, result.text));
    }
    if (!active || signal.aborted) return decision;
    let empty = dropped > 0 && !accepted.size && input3.messages.every(userMessage), wake = empty && step === 1 && !!(agent.wake ?? agent.wakeDriver);
    return (staged.length || wake) && deferred.schedule(agent, { signal, commits: staged, wake }), empty ? { ...decision, messages: [] } : (accepted.size && pending.set(sessionId, { turn, step, ids: accepted, messages: [] }), { ...decision, messages });
  })), on("session/event", (session, event2) => {
    if (event2.type.startsWith("compaction/") && (event2.seq === void 0 || event2.seq > (compactions.get(session) ?? -1))) {
      event2.seq !== void 0 && compactions.set(session, event2.seq);
      let d = record(event2.data), compactionId = str(d.compactionId), sessionId = session.id, fact = { sessionId, timestamp: Date.now(), compactionId }, source = { session, root: compactionId };
      if (event2.type === "compaction/start" && runtime.observe({ ...fact, type: "compaction.started" }, source), event2.type === "compaction/summary" && d.usage) {
        let usage = usageOf(d.usage), info = { requestId: sessionId + ":compact:" + compactionId, usage, provider: str(d.provider) || null, model: str(d.model) || null };
        runtime.observe({ ...fact, ...info, type: "usage.compactionRecorded", beforeTokens: count(d.shadowedTokenCount), afterTokens: usage.output_tokens }, source), runtime.observe({ ...fact, ...info, type: "usage.requestRecorded", kind: "compaction" }, source);
      }
      if (event2.type === "compaction/end") {
        let error62 = str(d.error);
        error62 ? runtime.observe({ ...fact, type: /abort|cancel|取消|中止/i.test(error62) ? "compaction.cancelled" : "compaction.failed", error: error62 }, source) : runtime.observe({ ...fact, type: "compaction.completed" }, source);
      }
    }
    commands.observe(runtime, session.id, event2), runtime.deliveries.observe(session.id, event2);
    let batch = pending.get(session.id), user = event2.type === "user/message" && userMessage(event2.data) && batch?.ids.delete(event2.data.id) ? event2.data : void 0;
    user && batch?.messages.push(user);
    let feed = feeds.get(session.id);
    feed ? feed.append(session, event2, user) : event2.type === "request/context" && sessions.get(session.id)?.updateLimit(record(event2.data).contextWindow), event2.type === "step/end" && pending.delete(session.id), event2.type === "turn/end" && release(session.id);
  }), on("agent/assistant-stream", ({ agent, frame }) => {
    if (feeds.get(agent.id)?.stream.frame(frame), frame.type !== "start") return;
    let batch = pending.get(agent.id);
    if (!(!batch || batch.step !== frame.step || batch.turn !== frame.turn)) {
      pending.delete(agent.id);
      for (let msg of batch.messages) runtime.observe({
        type: "prompt.afterSend",
        ...base(agent),
        turn: batch.turn,
        step: batch.step,
        messageId: msg.id,
        text: textOf(msg)
      }, { human: !0, agent, root: msg.id });
    }
  }), () => {
    active = !1, deferred.dispose(), sessions.clear();
    for (let dispose of subscriptions.reverse()) dispose();
    for (let id3 of feeds.keys()) release(id3);
    pending.clear();
  };
}

// src/host/workspace/store.ts
import { readFile as readFile8, rm as rm4, unlink as unlink5, writeFile as writeFile8 } from "node:fs/promises";

// src/host/workspace/file-actions.ts
import { constants } from "node:fs";
import { copyFile, lstat as lstat7, mkdir as mkdir2, readdir as readdir4, realpath, rename as rename4, rm as rm3, writeFile as writeFile6 } from "node:fs/promises";
import { randomUUID as randomUUID6 } from "node:crypto";
import { extname as extname2, join as join12, relative as relative2, sep as sep2 } from "node:path";
async function folderAt(root, path2) {
  if (!path2) return root;
  for (let part2 of path2.split("/")) {
    if (!validPart(part2)) throw Error("无效的文件夹路径");
    root = await directory(join12(root, part2));
  }
  return root;
}
async function exists(path2) {
  try {
    return await lstat7(path2), !0;
  } catch (error62) {
    if (error62 instanceof Error && "code" in error62 && error62.code === "ENOENT") return !1;
    throw error62;
  }
}
async function contents(root) {
  let entries = [];
  async function visit2(folder2) {
    for (let child of await readdir4(join12(root, folder2), { withFileTypes: !0 })) {
      let path2 = joinPath(folder2, child.name);
      if (!validPart(child.name) || !(child.isDirectory() || child.isFile() && editable.test(child.name)))
        throw Error(`文件夹中存在未显示的项目：${path2}`);
      if (entries.length >= 3e3) throw Error("文件夹条目过多");
      if (entries.push({ path: path2, directory: child.isDirectory() }), child.isDirectory())
        await directory(join12(root, path2)), await visit2(path2);
      else {
        let stat = await lstat7(join12(root, path2));
        if (!stat.isFile() || stat.nlink !== 1 || stat.size > maxBytes) throw Error(`无法操作：${path2}`);
      }
    }
  }
  return await visit2(""), entries;
}
async function duplicate(from, to, entries) {
  if (!entries) return copyFile(from, to, constants.COPYFILE_EXCL);
  await mkdir2(to, { mode: 448 });
  try {
    for (let item3 of entries) {
      let target = join12(to, item3.path);
      item3.directory ? await mkdir2(target, { mode: 448 }) : await copyFile(join12(from, item3.path), target, constants.COPYFILE_EXCL);
    }
  } catch (error62) {
    throw await rm3(to, { recursive: !0, force: !0 }), error62;
  }
}
async function manageFiles(action, root, targetRoot, ws, target, persist) {
  if (action.kind === "new") {
    let destDir2 = await folderAt(targetRoot, action.folder), name5 = action.name;
    if (!validPart(name5) || /[<>"|?*]|[. ]$/.test(name5) || /^(con|prn|aux|nul|com[1-9]|lpt[1-9])(\.|$)/i.test(name5)) throw Error("名称不可用");
    if (!action.directory && !editable.test(name5)) throw Error("请输入带扩展名的文本文件名，例如 script.ts");
    let path3 = joinPath(action.folder, name5);
    if (path3.length > 800) throw Error("路径太长");
    let dest2 = join12(destDir2, name5);
    if (await exists(dest2)) throw Error("已存在同名文件或文件夹");
    return action.directory ? await mkdir2(dest2, { mode: 448 }) : await writeFile6(dest2, "", { flag: "wx", mode: 384 }), path3;
  }
  let from = action.directory ? await folderAt(root, action.path) : await resolveFile(root, action.path), entries = action.directory ? await contents(from) : void 0, bound = ws.hooks.filter((h) => under(h.entry, action.path));
  if (action.kind === "delete") {
    let staged = join12(root, `.removed-${randomUUID6()}`);
    await rename4(from, staged);
    try {
      bound.length && (ws.hooks = ws.hooks.filter((h) => !bound.includes(h)), await persist());
    } catch (error62) {
      throw await rename4(staged, from), error62;
    }
    await rm3(staged, { recursive: action.directory });
    return;
  }
  let destDir = await folderAt(targetRoot, action.folder);
  if (action.directory) {
    let diff = relative2(await realpath(from), await realpath(destDir));
    if (diff !== ".." && !diff.startsWith(".." + sep2)) throw Error("不能将文件夹粘贴到自身或子目录");
  }
  let name4 = leaf(action.path), ext = action.directory ? "" : extname2(name4), base = name4.slice(0, name4.length - ext.length), next = name4;
  for (let i = 1; await exists(join12(destDir, next)); i++) {
    if (action.kind === "move") throw Error("目标目录已有同名项目");
    next = `${base} 副本${i === 1 ? "" : " " + i}${ext}`;
  }
  let dest = join12(destDir, next), path2 = joinPath(action.folder, next);
  if (path2.length > 800 || entries?.some((e) => path2.length + e.path.length + 1 > 800)) throw Error("路径太长");
  if (target.hooks.some((h) => under(h.entry, path2))) throw Error("目标路径已绑定 Hook");
  if (action.kind === "copy")
    return await duplicate(from, dest, entries), path2;
  if (bound.length && ws.id !== target.id) throw Error("跨工作区移动前，请先移除入口绑定，或改用复制");
  await rename4(from, dest);
  try {
    if (bound.length) {
      for (let h of bound) h.entry = path2 + h.entry.slice(action.path.length);
      await persist();
    }
  } catch (error62) {
    throw await rename4(dest, from), error62;
  }
  return path2;
}

// src/shared/templates.ts
var recipes = {
  cache: { label: "缓存命中率告警", event: "usage.requestRecorded", config: `export const config = {
  threshold: {type:'number',title:'最低缓存命中率',default:85,min:0,max:100,unit:'%'},
  drop: {type:'number',title:'下跌告警',default:5,min:0,max:100,unit:'个百分点'},
  notify: {type:'boolean',title:'弹窗提醒',default:true},
} as const`, body: [
    "const cache = event.usage.cache",
    "if (cache.kind !== 'known') return",
    "const opts = ctx.get_config()",
    "const {session} = ctx.get_vars({namespace:'cache-'+ctx.get_run().hook.id,session:{lastRate:-1}})",
    "const last = await session.lastRate.get()",
    "await session.lastRate.set(cache.rate)",
    "const below = cache.rate < Number(opts.threshold)/100",
    "const dropped = last >= 0 && (last-cache.rate)*100 > Number(opts.drop)+1e-10",
    "if (!below && !dropped) return",
    "const text = '缓存命中率 '+(cache.rate*100).toFixed(2)+'% · '+event.kind+(below?' 低于阈值':'')+(dropped?' 下跌 '+((last-cache.rate)*100).toFixed(2)+' 个百分点':'')",
    "ctx.get_run().log.warn(text)",
    "if (opts.notify) ctx.get_client().notify(text,{level:'warning'})"
  ] },
  tokens: { label: "Token 用量统计", event: "usage.turnSummed", body: ["ctx.get_run().log.info('本轮用量：'+(event.usage.total_tokens??'未上报'))"] },
  length: { label: "长会话提醒", event: "turn.started", body: ["if (event.turn % 20 === 0) ctx.get_client().notify('当前对话已到第 '+event.turn+' 轮')"] },
  draft: { label: "保留草稿", event: "input.beforeSubmit", body: ["if (event.text.startsWith('/draft ')) return null", "return event"] },
  trim: { label: "清理输入空格", event: "input.beforeSubmit", body: ["event.text=event.text.trim()", "return event"] },
  command: { label: "自定义斜杠命令", event: "command.invoked", body: ["ctx.get_client().notify(event.rawInput || '命令已执行')", "return null"] },
  steps: { label: "两步审阅", event: "input.beforeSubmit", body: ["if(event.text!=='分步审阅'||event.attachmentCount)return event", "const send=ctx.get_submission()", "send.dispatch_policy='after_success'", "send.send('列出需要审阅的文件')", "send.send('逐项检查上述文件')", "return null"] },
  counter: { label: "共享计数器", event: "turn.started", body: ["const vars=ctx.get_vars({namespace:'counter',workspace:{runs:0}})", "ctx.get_run().log.info(String(await vars.workspace.runs.increment()))"] },
  failures: { label: "工具失败提醒", event: "tool.settled", body: ["if(event.isError)ctx.get_client().notify(event.name+' 执行失败',{level:'error'})"] }
};
function recipe(name4, event2) {
  let spec2 = recipes[name4];
  if (!Object.hasOwn(recipes, name4) || spec2.event !== event2) throw Error("模板和事件不匹配");
  return ["import type { Handler } from 'dsh-event-scripts'", "", spec2.config ?? "", `const handler: Handler<'${event2}'> = async (event, ctx) => {`, ...spec2.body.map((s) => "  " + s), "}", "", "export default handler", ""].join(`
`);
}

// src/host/workspace/bindings.ts
import { randomUUID as randomUUID7 } from "node:crypto";
import { writeFile as writeFile7 } from "node:fs/promises";
function template(event2) {
  let body = event2 === "command.invoked" ? "  return null" : writable(event2) ? "  return event" : "  ctx.get_run().log.info(event.type)";
  return [
    "import type { Handler } from 'dsh-event-scripts'",
    "",
    `const handler: Handler<'${event2}'> = async (event, ctx) => {`,
    body,
    "}",
    "",
    "export default handler",
    ""
  ].join(`
`);
}
function definition(id3, all) {
  let item3 = all.find((w) => w.id === id3);
  if (!item3) throw Error("工作区不存在或已移除");
  return item3;
}
var Bindings = class {
  constructor(disk) {
    this.disk = disk;
  }
  async apply(action, next) {
    let id3 = action.op === "create" ? randomUUID7() : action.id, entry3, createdFile;
    if (action.op === "create" || action.op === "rename") {
      if (next.some((w) => w.id !== id3 && w.name === action.name)) throw Error("工作区名称已存在");
      action.op === "create" ? (await this.disk.init(id3), next.push({ id: id3, name: action.name, enabled: !1, hooks: [] })) : definition(id3, next).name = action.name;
    } else {
      let ws = definition(id3, next), { hooks } = ws, commandName2;
      if ((action.op === "add" || action.op === "bind" || action.op === "edit") && action.event === "command.invoked") {
        if (commandName2 = action.commandName, !commandName2) throw Error("脚本命令需要命令名称");
        let other = action.op === "edit" ? action.hookId : void 0;
        if (next.some((w) => w.hooks.some((h) => h.id !== other && h.commandName === commandName2))) throw Error("命令名称已绑定");
      }
      if (action.op === "workspace")
        ws.enabled = action.enabled;
      else if (action.op === "add" || action.op === "bind") {
        if (entry3 = action.op === "add" ? entryFor(action.filename) : action.path, hooks.some((h) => h.entry === entry3)) throw Error("入口文件名已使用");
        if (action.op === "bind")
          await this.disk.read(id3, entry3);
        else {
          let path2 = await this.disk.resolve(id3, entry3, !0);
          try {
            await writeFile7(path2, action.template ? recipe(action.template, action.event) : template(action.event), { flag: "wx", mode: 384 });
          } catch (error62) {
            throw error62 instanceof Error && "code" in error62 && error62.code === "EEXIST" ? Error("文件已存在，入口文件名不能重复") : error62;
          }
          createdFile = path2;
        }
        let hook2 = { id: randomUUID7(), entry: entry3, name: action.name, event: action.event, ...commandName2 ? { commandName: commandName2 } : {}, enabled: !0 };
        hooks.push(hook2), ws.enabled = !1;
      } else {
        let item3 = hooks.find((h) => h.id === action.hookId);
        if (!item3) throw Error("Hook 不存在或已移除");
        if (action.op === "edit") {
          if (item3.event !== action.event && (ws.enabled = !1), action.path && action.path !== item3.entry) {
            if (hooks.some((h) => h.entry === action.path)) throw Error("入口文件名已使用");
            await this.disk.read(id3, action.path), item3.entry = action.path, ws.enabled = !1;
          }
          action.enabled !== void 0 && (item3.enabled = action.enabled), action.rules && (item3.rules = action.rules), action.settings && (item3.settings = action.settings), (item3.commandName !== commandName2 || action.settings || action.rules) && (ws.enabled = !1), delete item3.error, item3.name = action.name, item3.event = action.event, item3.commandName = commandName2;
        } else action.op === "enable" ? (item3.enabled = action.enabled, item3.enabled && delete item3.error) : hooks.splice(hooks.indexOf(item3), 1);
      }
    }
    return { id: id3, entry: entry3, createdFile };
  }
};

// src/host/workspace/changes.ts
import { watch as watch4 } from "node:fs";
import { join as join13 } from "node:path";
var Changes = class {
  constructor(root, warn, touch) {
    this.root = root;
    this.warn = warn;
    this.touch = touch;
  }
  clients = /* @__PURE__ */ new Map();
  timer;
  watcher;
  frame = new TextEncoder().encode(`data: refresh

`);
  publish = () => {
    !this.clients.size || this.timer || (this.timer = setTimeout(() => {
      this.timer = void 0;
      for (let c of this.clients.keys()) (c.desiredSize ?? 0) > 0 && c.enqueue(this.frame);
    }, 100));
  };
  open(signal) {
    let detach, stream = new ReadableStream({
      start: (c) => {
        let close = () => {
          detach(), c.close();
        };
        if (detach = () => {
          this.clients.delete(c), signal.removeEventListener("abort", close), this.clients.size || (this.watcher?.close(), this.watcher = void 0);
        }, signal.aborted) return close();
        if (this.clients.set(c, close), signal.addEventListener("abort", close, { once: !0 }), !this.watcher) try {
          this.watcher = watch4(join13(this.root, "workspaces"), { recursive: !0, persistent: !1 }, (_, file4) => {
            (!file4 || !/(?:^|[\\/])(?:node_modules|dist|\.npm-cache|\.git)[\\/]/.test(file4)) && (file4 && this.touch(file4.split(/[\\/]/)[0]), this.publish());
          }), this.watcher.on("error", (error62) => {
            this.warn(error62), this.dispose();
          });
        } catch (error62) {
          this.warn(error62);
        }
        c.enqueue(this.frame);
      },
      cancel: () => detach()
    });
    return new Response(stream, { headers: { "Content-Type": "text/event-stream", "Cache-Control": "no-store" } });
  }
  dispose() {
    clearTimeout(this.timer), this.timer = void 0;
    for (let close of this.clients.values()) close();
  }
};

// src/host/workspace/registrations.ts
var Registrations = class {
  constructor(logs, notify) {
    this.logs = logs;
    this.notify = notify;
  }
  listeners = /* @__PURE__ */ new Set();
  watch(sync, cleanup) {
    return this.listeners.add(sync), () => {
      this.listeners.delete(sync), cleanup();
    };
  }
  reconcile(items) {
    let changed = !1;
    for (let sync of this.listeners) {
      let failures = sync();
      if (failures.size)
        for (let workspace2 of items) for (let hook2 of workspace2.hooks) {
          let error62 = failures.get(hook2.id);
          !error62 || !hook2.enabled || (hook2.enabled = !1, hook2.error = error62.slice(0, 1e3), this.logs.append(workspace2, hook2, "runtime", "error", hook2.error), this.notify(`注册失败，已停用 Hook · ${workspace2.name} / ${hook2.name}：${hook2.error}`), changed = !0);
        }
    }
    return changed;
  }
  dispose() {
    this.listeners.clear();
  }
};

// src/host/workspace/store.ts
var Store = class {
  constructor(warn, notify, logs) {
    this.warn = warn;
    this.notify = notify;
    this.preflight = new Preflight(this.disk, logs, (id3, reason) => {
      this.locked(async () => {
        this.preflight.live(id3) || await this.stopProject(id3, reason);
      }).catch(this.warn);
    }), this.bindings = new Bindings(this.disk), this.registrations = new Registrations(logs, notify), this.ready = this.locked(() => this.load());
  }
  disk = new WorkspaceDisk();
  reasons = /* @__PURE__ */ new Map();
  requests = /* @__PURE__ */ new Map();
  stale = /* @__PURE__ */ new Set();
  edited = /* @__PURE__ */ new Map();
  triggered = /* @__PURE__ */ new Map();
  updates = new Changes(this.disk.root, (error62) => this.warn(error62), (id3) => {
    this.workspaces.some((w) => w.id === id3) && this.edited.set(id3, Date.now()), this.verified.has(id3) && this.stale.add(id3);
  });
  workspaces = [];
  preflight;
  bindings;
  registrations;
  get signal() {
    return this.lifetime.signal;
  }
  lifetime = new AbortController();
  queue = Promise.resolve();
  ready;
  archive = new Archive(this.disk, (e) => this.warn(e));
  onPurge;
  async purge(id3) {
    if (this.workspaces.some((w) => w.id === id3)) throw Error("工作区仍在使用");
    if (!(await this.archive.list()).some((x) => x.workspace.id === id3)) throw Error("回收站项目不存在");
    await this.onPurge?.(id3), await this.archive.purge(id3), await unlink5(await this.disk.proof(id3)).catch((e) => {
      e.code !== "ENOENT" && this.warn(e);
    });
  }
  async expire() {
    let days = await this.archive.days();
    if (days) for (let rec of await this.archive.list()) rec.time < Date.now() - days * 864e5 && await this.purge(rec.workspace.id);
  }
  version(id3) {
    return this.preflight.version(id3);
  }
  async status(id3) {
    let ws = this.get(id3);
    return { source: await fingerprint(this.disk, ws), sdk: sdkRevision, verified: this.verified.get(id3), active: this.preflight.version(id3), workspace: this.list().find((w) => w.id === id3) };
  }
  verified = /* @__PURE__ */ new Map();
  async markVerified(id3, proof) {
    await this.locked(async () => {
      if (proof !== await fingerprint(this.disk, this.get(id3))) throw Error("验收结果已过期");
      await replace(await this.disk.proof(id3), proof), this.verified.set(id3, proof), this.stale.delete(id3), this.reasons.delete(id3), this.updates.publish();
    });
  }
  inspect(id3) {
    return structuredClone(this.get(id3));
  }
  manage(c) {
    return this.locked(async () => {
      let next = structuredClone(this.workspaces), a = this.archive, commit = async () => {
        await this.disk.writeIndex(next), this.workspaces = next, await this.changed();
      };
      if (c.action === "bin" || c.action === "retention")
        return c.action === "retention" && await a.days(c.days), await this.expire(), { days: await a.days(), items: await a.list() };
      if (c.action === "purge")
        return await this.purge(c.id), !0;
      if (c.action === "import" || c.action === "duplicate" || c.action === "recover") {
        if (next.some((w) => w.name === c.name)) throw Error("工作区名称已存在");
        if (c.action === "recover") await a.recover(c.id, c.name, next, async (w) => {
          next.push(w), await commit();
        });
        else {
          let data = c.action === "import" ? c.bundle : await a.pack(this.get(c.id));
          if (data.sdk !== sdkRevision) throw Error("SDK 版本不一致，请用当前版本重新导出");
          let copy = await a.unpack(data, c.name, next);
          next.push(copy);
          try {
            await commit();
          } catch (e) {
            throw this.workspaces !== next && await rm4(await this.disk.base(copy.id), { recursive: !0, force: !0 }), e;
          }
          c.action === "duplicate" && c.experiment && await a.snapshot(copy, "实验起点");
        }
        return { id: next.at(-1).id, catalog: this.list() };
      }
      let ws = this.get(c.id, next);
      if (c.action === "status") return this.status(c.id);
      if (c.action === "history") return a.versions(c.id);
      if (c.action === "snapshot") return a.version(c.id, c.version);
      if (c.action === "export") return a.pack(ws);
      if (!("expected" in c)) throw Error("无效操作");
      if (this.assertVersion(ws, c.expected), c.action === "dismiss")
        return this.requests.delete(ws.id), this.updates.publish(), !0;
      if (c.action === "label")
        return ws.labels = c.labels, await commit(), !0;
      if (c.action === "move" && !c.hookId)
        return next.splice(next.indexOf(ws), 1), next.splice(c.to, 0, ws), await commit(), !0;
      if (c.action === "trash") {
        this.preflight.close(ws.id), next.splice(next.indexOf(ws), 1);
        try {
          await a.trash(ws, commit);
        } catch (e) {
          throw await this.stopProject(ws.id, "移入回收站失败"), e;
        }
        return this.triggered.delete(ws.id), this.edited.delete(ws.id), this.stale.delete(ws.id), this.verified.delete(ws.id), this.reasons.delete(ws.id), this.requests.delete(ws.id), !0;
      }
      if (c.action === "repair" && (!c.fingerprint || c.fingerprint !== await fingerprint(this.disk, ws))) throw Error("请先重新诊断");
      let backup = await a.snapshot(ws, "更改前：" + c.action);
      this.preflight.close(ws.id), ws.enabled = !1;
      try {
        if (c.action === "move") {
          let i = ws.hooks.findIndex((h) => h.id === c.hookId);
          if (i < 0) throw Error("找不到 Hook");
          ws.hooks.splice(c.to, 0, ...ws.hooks.splice(i, 1));
        } else if (c.action === "repair") {
          let keep = [];
          for (let h of ws.hooks)
            try {
              await this.disk.read(ws.id, h.entry), keep.push(h);
            } catch (e) {
              if (!(e instanceof Error && "code" in e && e.code === "ENOENT")) throw e;
            }
          ws.hooks = keep, this.requests.delete(ws.id);
        } else if (c.action === "rollback") {
          let data = await a.version(ws.id, c.version);
          if (data.workspace.id !== ws.id) throw Error("快照不属于当前工作区");
          Object.assign(ws, await a.unpack(data, ws.name, next, ws.id));
        }
        return await syncBindings(this.disk, ws), await commit(), await unlink5(await this.disk.artifact(ws.id)).catch((e) => {
          e.code !== "ENOENT" && this.warn(e);
        }), this.verified.delete(ws.id), this.reasons.set(ws.id, "项目已变更"), !0;
      } catch (e) {
        throw this.workspaces !== next && (c.action === "rollback" && await a.unpack(backup, ws.name, next, ws.id).catch(this.warn), await syncBindings(this.disk, this.get(ws.id)).catch(this.warn), await this.stopProject(ws.id, "变更失败")), e;
      }
    });
  }
  onDisabled;
  reportClosed(ws, reason) {
    this.reasons.set(ws.id, reason), this.updates.publish(), this.notify(`${reason}，已关闭工作区「${ws.name}」。检查完成后可手动开启。`, !0), this.onDisabled?.({ ...ws, root: this.disk.location(ws.id) });
  }
  loaded = !1;
  watch(sync, cleanup) {
    let stop = this.registrations.watch(sync, cleanup);
    return this.loaded && this.locked(() => this.changed()).catch(this.warn), stop;
  }
  async changed() {
    this.updates.publish(), this.registrations.reconcile(this.workspaces) && await this.disk.writeIndex(this.workspaces);
  }
  dispose() {
    this.updates.dispose(), this.lifetime.abort(), this.preflight.dispose(), this.registrations.dispose();
  }
  async load() {
    this.workspaces = await this.disk.load(this.notify);
    for (let ws of this.workspaces) {
      let proof = await readFile8(await this.disk.proof(ws.id), "utf8").catch(() => null);
      proof && /^[a-f0-9]{64}$/.test(proof) && this.verified.set(ws.id, proof);
    }
    let dirty = !1;
    await Promise.all(this.workspaces.filter((ws) => ws.enabled).map(async (ws) => {
      try {
        await this.preflight.start(ws, !0, this.lifetime.signal);
      } catch (error62) {
        this.lifetime.signal.throwIfAborted(), dirty = !0, ws.enabled = !1, this.notify(`未开启工作区 ${ws.name}：${problem(error62)}`);
      }
    }));
    for (let ws of this.workspaces) if (this.verified.has(ws.id) || this.preflight.live(ws.id)) {
      let current = await fingerprint(this.disk, ws).catch(() => null);
      (this.version(ws.id) ?? this.verified.get(ws.id)) !== current && this.stale.add(ws.id);
    }
    await this.expire().catch(this.warn), this.loaded = !0, (this.registrations.reconcile(this.workspaces) || dirty) && await this.disk.writeIndex(this.workspaces);
  }
  async stopProject(id3, reason) {
    if (this.lifetime.signal.aborted) return;
    let ws = this.workspaces.find((item3) => item3.id === id3);
    if (ws?.enabled) {
      this.preflight.close(id3), ws.enabled = !1, this.registrations.reconcile(this.workspaces);
      try {
        await this.disk.writeIndex(this.workspaces);
      } finally {
        this.reportClosed(ws, reason);
      }
    }
  }
  active(id3, expected2) {
    let ws = this.get(id3);
    return ws.enabled && this.preflight.live(id3) && ws.hooks.some((h) => h.id === expected2.id && h.enabled && h.entry === expected2.entry && h.event === expected2.event && h.commandName === expected2.commandName);
  }
  has(event2) {
    return this.workspaces.some((ws) => ws.enabled && this.preflight.live(ws.id) && ws.hooks.some((h) => h.enabled && h.event === event2));
  }
  // Capture a generation per event, never per session. Old queued events must not run new code.
  targets(event2) {
    let targets = [];
    for (let item3 of this.workspaces) {
      if (!item3.enabled || !item3.hooks.some((h) => h.enabled && h.event === event2)) continue;
      let generation = this.preflight.generation(item3.id);
      generation && targets.push({ ws: { ...item3, root: this.disk.location(item3.id) }, generation });
    }
    return targets;
  }
  prepare(id3, hook2) {
    if (this.active(id3, hook2)) return this.preflight.get(id3, hook2);
  }
  disable(id3, hook2, reason, generation) {
    return this.locked(async () => {
      if (generation.aborted || this.lifetime.signal.aborted || !this.active(id3, hook2)) return;
      let next = structuredClone(this.workspaces), ws = this.get(id3, next), item3 = ws.hooks.find((h) => h.id === hook2.id);
      item3.enabled = !1, item3.error = reason.slice(0, 1e3), this.workspaces = next, await this.changed(), this.notify(`调用失败，已停用 Hook · ${ws.name} / ${item3.name}：${item3.error}`), await this.disk.writeIndex(next).catch(this.warn);
    });
  }
  revision(ws) {
    return revision(JSON.stringify(workspace.parse(ws)));
  }
  assertVersion(ws, expected2) {
    if (expected2 && this.revision(ws) !== expected2) throw Error("STALE_REVISION：工作区已变更，请刷新后重试");
  }
  list() {
    return this.workspaces.map((ws) => ({
      ...ws,
      enabled: ws.enabled && this.preflight.live(ws.id),
      root: this.disk.location(ws.id),
      edited: this.edited.get(ws.id),
      triggered: this.triggered.get(ws.id),
      revision: this.revision(ws),
      active: this.version(ws.id),
      stale: this.stale.has(ws.id) || void 0,
      verified: this.verified.get(ws.id),
      reason: this.reasons.get(ws.id),
      pending: this.requests.get(ws.id)
    }));
  }
  get(id3, items = this.workspaces) {
    return definition(id3, items);
  }
  locked(task) {
    let result = this.queue.then(task);
    return this.queue = result.then(() => {
    }, () => {
    }), result;
  }
  change(action) {
    return this.locked(async () => {
      let next = structuredClone(this.workspaces);
      action.op !== "create" && this.assertVersion(this.get(action.id), action.expected);
      let enabledBefore = action.op !== "create" && this.get(action.id).enabled;
      action.op !== "create" && action.op !== "rename" && action.op !== "workspace" && await this.archive.snapshot(this.get(action.id), "绑定变更前").catch(this.warn);
      let { id: id3, entry: entry3, createdFile } = await this.bindings.apply(action, next), ws = this.get(id3, next), wasActive = this.preflight.live(id3), failure2;
      if (action.op === "workspace" && action.enabled && !wasActive)
        try {
          await this.preflight.start(ws, !1, this.lifetime.signal), await this.archive.snapshot(ws, "已确认构建").catch(this.warn);
        } catch (error62) {
          this.lifetime.signal.throwIfAborted(), ws.enabled = !1, failure2 = problem(error62), this.warn(`工作区开启失败：${failure2}`);
        }
      else ws.enabled && ws.hooks.some((h) => h.enabled && !this.preflight.get(id3, h)) && (ws.enabled = !1);
      try {
        action.op === "create" ? await this.disk.writeIndex(next) : await this.disk.commit(next, this.get(id3), ws);
      } catch (error62) {
        throw wasActive || this.preflight.close(id3), createdFile && await unlink5(createdFile).catch(this.warn), error62;
      }
      return ws.enabled || this.preflight.close(id3), this.workspaces = next, await this.changed(), action.op === "workspace" ? (this.reasons.delete(id3), ws.enabled && this.stale.delete(id3)) : action.op !== "rename" && this.verified.has(id3) && this.stale.add(id3), failure2 && this.reasons.set(id3, failure2), failure2 ? this.notify(`未开启工作区 ${ws.name}：${failure2}`) : enabledBefore && !ws.enabled && action.op !== "workspace" && this.reportClosed(ws, "项目已变更"), { id: id3, catalog: this.list(), entry: entry3 };
    });
  }
  files(action) {
    return this.locked(async () => {
      let next = structuredClone(this.workspaces), ws = this.get(action.id, next), previous = ws.hooks.slice(), target = "to" in action ? this.get(action.to, next) : ws, root = await this.disk.base(ws.id);
      (action.kind === "delete" || action.kind === "move") && await this.archive.snapshot(ws, "文件操作前").catch(this.warn);
      let path2 = await manageFiles(action, root, ws === target ? root : await this.disk.base(target.id), ws, target, async () => {
        let previous2 = this.get(ws.id);
        await this.disk.commit(next, previous2, ws), ws.enabled || this.preflight.close(ws.id), this.workspaces = next, await this.changed(), previous2.enabled && !ws.enabled && this.reportClosed(ws, "项目文件已变更");
      });
      (target === ws || action.kind !== "copy") && await this.stopProject(ws.id, "项目文件已变更"), target !== ws && await this.stopProject(target.id, "项目文件已变更");
      let remaining = new Set(ws.hooks.map((h) => h.id)), removed = previous.filter((h) => !remaining.has(h.id));
      return this.updates.publish(), { catalog: this.list(), path: path2, removed };
    });
  }
  createSource(id3, path2, text3) {
    return this.locked(async () => {
      if (this.get(id3), Buffer.byteLength(text3) > 1048576) throw Error("文件超过 1 MiB");
      return await writeFile8(await this.disk.resolve(id3, path2, !0), text3, { flag: "wx", mode: 384 }), this.edited.set(id3, Date.now()), await this.stopProject(id3, "项目新增文件"), this.updates.publish(), this.disk.read(id3, path2);
    });
  }
  async tree(id3) {
    return this.get(id3), this.disk.tree(id3);
  }
  async read(id3, path2) {
    return this.get(id3), this.disk.read(id3, path2);
  }
  save(id3, path2, expected2, text3) {
    return this.locked(async () => {
      if (this.get(id3), (await this.disk.read(id3, path2)).revision !== expected2) throw Error("文件已被其他编辑器修改，请刷新后合并。");
      await this.archive.snapshot(this.get(id3), "保存前").catch(this.warn);
      let saved = await this.disk.save(id3, path2, expected2, text3);
      return this.edited.set(id3, Date.now()), this.verified.has(id3) && this.stale.add(id3), await this.stopProject(id3, "项目文件已变更"), this.updates.publish(), saved;
    });
  }
};

// src/host/diagnostics/notifications.ts
var encoder = new TextEncoder(), Notifications = class {
  pending = [];
  clients = /* @__PURE__ */ new Map();
  open(signal) {
    let detach, stream = new ReadableStream({
      start: (controller) => {
        let close = () => {
          detach(), controller.close();
        };
        if (detach = () => {
          this.clients.delete(controller), signal.removeEventListener("abort", close);
        }, signal.aborted) return close();
        this.clients.set(controller, close), signal.addEventListener("abort", close, { once: !0 }), controller.enqueue(encoder.encode(`: connected

`));
        for (let notice2 of this.pending.splice(0)) this.send(null, notice2);
      },
      cancel: () => detach()
    }, { highWaterMark: 8 });
    return new Response(stream, { headers: { "Content-Type": "text/event-stream", "Cache-Control": "no-store" } });
  }
  failure(text3) {
    let notice2 = { level: "error", text: text3.slice(0, 500), holdMs: 8e3 };
    this.clients.size ? this.send(null, notice2) : (this.pending.length === 5 && this.pending.shift(), this.pending.push(notice2));
  }
  send(sessionId, { level, text: text3, holdMs }, script = !1) {
    let frame = encoder.encode(`data: ${JSON.stringify({ sessionId, level, text: text3, holdMs, ...script ? { script: !0 } : {} })}

`);
    for (let client of this.clients.keys()) (client.desiredSize ?? 0) > 0 && client.enqueue(frame);
  }
  dispose() {
    this.pending.length = 0;
    for (let close of this.clients.values()) close();
  }
};

// src/host/diagnostics/logs.ts
import { readFile as readFile9, unlink as unlink6 } from "node:fs/promises";
import { join as join14 } from "node:path";
var encoder2 = new TextEncoder(), DebugLogs = class {
  records = [];
  errors = [];
  sequence = 0;
  limit = 500;
  overflow = 0;
  until = 0;
  expires;
  file = join14(dshPath("data", plugin), "debug-session.json");
  writes = Promise.resolve();
  closed = !1;
  async resume() {
    try {
      let data = JSON.parse(await readFile9(this.file, "utf8"));
      if (this.closed) return;
      let { records, limit: limit2 } = logFrame.parse(data);
      if (!Number.isFinite(data.until) || data.until <= Date.now() || data.until > Date.now() + 864e5) {
        await unlink6(this.file);
        return;
      }
      this.until = data.until, this.limit = Math.min(5e3, Math.max(100, limit2 ?? 500)), this.records = records.concat(this.records).slice(-this.limit).map((r) => ({ ...r, seq: ++this.sequence })), this.schedule(), this.generation++, this.broadcast();
    } catch (e) {
      e instanceof Error && "code" in e && e.code === "ENOENT" || this.overflow++;
    }
  }
  persist() {
    let until = this.until;
    this.writes = this.writes.then(() => until > Date.now() ? replace(this.file, JSON.stringify({ until, limit: this.limit, reset: !0, records: this.records })) : unlink6(this.file).catch(() => {
    })).catch(() => {
      this.overflow++;
    });
  }
  schedule() {
    clearTimeout(this.expires), this.until > Date.now() && (this.expires = setTimeout(() => {
      this.until = 0, this.persist();
    }, this.until - Date.now()).unref());
  }
  settings(c) {
    return c && (this.limit = c.limit, this.records = this.records.slice(-this.limit), this.generation++, this.until = c.minutes ? Date.now() + c.minutes * 6e4 : 0, this.schedule(), this.persist(), this.broadcast()), { limit: this.limit, until: this.until, overflow: this.overflow, errors: this.errors.slice().reverse() };
  }
  generation = 0;
  clients = /* @__PURE__ */ new Map();
  timer;
  append(ws, hook2, source, level, text3, sessionId) {
    let last = this.records.at(-1);
    level === "error" && last?.level === level && last.text === text3 && last.hookId === hook2.id && last.sessionId === sessionId && Date.now() - last.time < 5e3 ? (last.repeats = (last.repeats ?? 1) + 1, last.time = Date.now(), this.generation++) : this.records.push({
      seq: ++this.sequence,
      time: Date.now(),
      workspaceId: ws.id,
      workspace: ws.name,
      hookId: hook2.id,
      hook: hook2.name,
      entry: hook2.entry,
      event: hook2.event,
      source,
      level,
      sessionId,
      text: text3.slice(0, 4096)
    });
    let latest = this.records.at(-1);
    level === "error" && latest && latest !== this.errors.at(-1) && (this.errors.push(latest), this.errors.length > 100 && this.errors.shift()), this.records.length > this.limit && (this.records.shift(), this.overflow++), (this.clients.size || this.until) && !this.timer && (this.timer = setTimeout(() => {
      this.timer = void 0, this.until && this.persist(), this.broadcast();
    }, 40));
  }
  broadcast() {
    for (let send of this.clients.keys()) send();
  }
  clear(workspace2, hook2) {
    this.records = this.records.filter((r) => workspace2 && r.workspaceId !== workspace2 || hook2 && r.hookId !== hook2), this.errors = this.errors.filter((r) => workspace2 && r.workspaceId !== workspace2 || hook2 && r.hookId !== hook2), !workspace2 && !hook2 && (this.overflow = 0), this.until && this.persist(), this.generation++, this.broadcast();
  }
  open(signal) {
    let generation = -1, cursor = 0, send, detach, stream = new ReadableStream({
      start: (controller) => {
        let close = () => {
          detach(), controller.close();
        };
        if (send = () => {
          if ((controller.desiredSize ?? 0) <= 0) return;
          let reset = generation !== this.generation || cursor < this.sequence - this.records.length;
          if (!reset && cursor === this.sequence) return;
          let records = reset ? this.records : this.records.slice(cursor - this.sequence);
          controller.enqueue(encoder2.encode(`data: ${JSON.stringify({ reset, records, limit: this.limit, overflow: this.overflow })}

`)), cursor = this.sequence, generation = this.generation;
        }, detach = () => {
          this.clients.delete(send), signal.removeEventListener("abort", close);
        }, signal.aborted) return close();
        this.clients.set(send, close), signal.addEventListener("abort", close, { once: !0 }), send();
      },
      pull: () => send(),
      cancel: () => detach()
    });
    return new Response(stream, { headers: { "Content-Type": "text/event-stream", "Cache-Control": "no-store" } });
  }
  dispose() {
    this.closed = !0, clearTimeout(this.expires), clearTimeout(this.timer);
    for (let close of this.clients.values()) close();
    this.until && this.persist();
  }
};

// src/host/diagnostics/metrics.ts
var Metrics = class {
  rows = [];
  counters = /* @__PURE__ */ new Map();
  failed = /* @__PURE__ */ new Map();
  dropped = 0;
  maxWait = 0;
  record(ws, h, root, run, start, result, build) {
    let last = { time: Date.now(), ms: Date.now() - start, workspace: ws.name, hook: h.name, id: h.id, event: h.event, root, run, result, build };
    if (this.rows.push(last), this.rows.length > 500 && this.rows.shift(), result.startsWith("跳过")) return 0;
    let stats = this.counters.get(h.id) ?? { calls: 0, failures: 0, total: 0, recent: [], last };
    stats.last = last, stats.calls++, stats.total += last.ms, stats.recent.push(last.ms), stats.recent.length > 100 && stats.recent.shift();
    let failure2 = result === "异常";
    failure2 && stats.failures++, this.counters.set(h.id, stats);
    let count2 = failure2 ? (this.failed.get(h.id) ?? 0) + 1 : 0;
    if (this.failed.set(h.id, count2), this.counters.size > 2048) {
      let id3 = this.counters.keys().next().value;
      id3 && (this.counters.delete(id3), this.failed.delete(id3));
    }
    return count2;
  }
  view(pending) {
    let stats = [...this.counters.values()].map(({ calls, failures, total, recent, last }) => ({
      calls,
      failures,
      mean: Math.round(total / calls),
      last,
      p95: recent.slice().sort((a, b) => a - b)[Math.ceil(recent.length * 0.95) - 1]
    }));
    return { pending, dropped: this.dropped, maxWait: this.maxWait, stats, trace: this.rows.slice().reverse() };
  }
}, Observers = class {
  constructor(stats, warn) {
    this.stats = stats;
    this.warn = warn;
  }
  tails = /* @__PURE__ */ new Map();
  waiters = [];
  busy = 0;
  pending = 0;
  submit(key, type, run) {
    let important = type.startsWith("usage.") || type.startsWith("compaction.") || type.startsWith("turn.");
    if (this.pending >= (important ? 128 : 104)) {
      this.stats.dropped++, this.stats.dropped % 50 === 1 && this.warn("事件脚本观察队列已满：" + type);
      return;
    }
    let start = Date.now();
    this.pending++;
    let before = key ? this.tails.get(key) : Promise.all(this.tails.values()), task = Promise.resolve(before).then(async () => {
      this.busy >= 4 ? await new Promise((resolve2) => this.waiters.push(resolve2)) : this.busy++, this.stats.maxWait = Math.max(this.stats.maxWait, Date.now() - start);
      try {
        await run();
      } catch (e) {
        this.warn(String(e));
      } finally {
        let next = this.waiters.shift();
        next ? next() : this.busy--;
      }
    }).finally(() => {
      this.pending--, this.tails.get(key) === task && this.tails.delete(key);
    });
    this.tails.set(key, task);
  }
};

// src/host/platform/models.ts
function selection(value) {
  let { provider, model } = record(value);
  return typeof provider == "string" && typeof model == "string" ? { provider_id: provider, model_id: model } : null;
}
async function catalog2(llm, lifetime) {
  if (!llm) return [];
  let routes = /* @__PURE__ */ new Map();
  for (let item3 of llm.listProviders()) {
    let { id: id3, name: name4 } = record(item3);
    typeof id3 == "string" && id3 && routes.set(id3, str(name4) || id3);
  }
  let providers = await Promise.all([...routes].map(async ([id3, name4]) => {
    let seen = /* @__PURE__ */ new Set(), models = (await llm.listModels(id3).catch(() => [])).flatMap((raw2) => {
      let m = record(raw2);
      return m.provider !== id3 || typeof m.id != "string" || seen.has(m.id) ? [] : (seen.add(m.id), [{
        provider_id: id3,
        model_id: m.id,
        name: str(m.name) || m.id,
        context_limit: null,
        modalities: Array.isArray(m.inputModalities) ? m.inputModalities.filter((v) => typeof v == "string") : null
      }]);
    });
    return { id: id3, name: name4, models };
  }));
  return await enrich(llm, providers, AbortSignal.any([lifetime, AbortSignal.timeout(2e3)])), providers;
}
async function enrich(llm, providers, signal) {
  if (!llm.resolveModelInfo) return;
  let tasks = providers.flatMap(({ models }) => models.map((_, index) => ({ models, index }))), work = tasks.values();
  async function worker() {
    for (let { models, index } of work) {
      if (signal.aborted) break;
      let model = models[index], { provider_id: provider, model_id: id3 } = model;
      try {
        let exact = record(await llm.resolveModelInfo(provider, id3, signal));
        if (signal.aborted || exact.provider !== provider || exact.id !== id3) continue;
        let limit2 = record(exact.context).contextWindow;
        typeof limit2 == "number" && Number.isSafeInteger(limit2) && limit2 > 0 && (models[index] = { ...model, context_limit: limit2 });
      } catch {
      }
    }
  }
  if (!tasks.length || signal.aborted) return;
  let cancel, stopped = new Promise((resolve2) => {
    cancel = resolve2;
  });
  signal.addEventListener("abort", cancel, { once: !0 });
  try {
    let done = Promise.all(Array.from({ length: Math.min(4, tasks.length) }, worker));
    await Promise.race([done, stopped]);
  } finally {
    signal.removeEventListener("abort", cancel);
  }
}

// src/host/delivery/queue.ts
import { randomUUID as randomUUID9 } from "node:crypto";

// src/host/delivery/materialize.ts
import { randomUUID as randomUUID8 } from "node:crypto";
var encoded = external_exports.object({ name: external_exports.string().min(1).max(180).regex(/^[^\/\\\x00-\x1f]+$/), data: external_exports.string().min(4).max(1398104).regex(/^[A-Za-z0-9+/]+={0,2}$/) }), media = external_exports.discriminatedUnion("type", [
  encoded.extend({ type: external_exports.literal("file") }),
  encoded.extend({ type: external_exports.literal("image"), mediaType: external_exports.enum(["image/png", "image/jpeg", "image/webp", "image/gif"]) })
]), intent = external_exports.strictObject({
  mode: external_exports.enum(["queue", "steer"]),
  original_policy: external_exports.enum(["first", "each", "manual"]),
  dispatch_policy: external_exports.enum(["enqueue", "after_success"]),
  messages: external_exports.array(external_exports.array(external_exports.union([external_exports.string().max(65536), external_exports.int().nonnegative(), media])).min(1).max(128)).min(1).max(8)
});
function attachments(blocks) {
  return blocks.filter((b) => b.type === "image" || b.type === "file");
}
function part(b) {
  let a = record(b.attachment), name4 = str(a.name) || b.type, size = typeof a.bytes == "number" ? a.bytes : 0;
  return b.type === "image" ? { kind: "image", name: name4, size, media_type: str(a.mediaType), width: Number(a.width) || 0, height: Number(a.height) || 0 } : { kind: "file", name: name4, size };
}
function canReplace(agent, blocks = []) {
  return !!agent && typeof agent.followup == "function" && blocks.every((b) => b.type === "text" || (b.type === "image" || b.type === "file") && !!str(record(b.attachment).attachmentId) && !b.offloaded);
}
async function materialize(plan, blocks, root, service, signal) {
  let originals = attachments(blocks);
  if (plan.mode === "steer" && (plan.messages.length !== 1 || plan.dispatch_policy !== "enqueue")) throw Error("INVALID_STEER");
  let bytes = 0, mediaBytes = 0, missing = originals.filter((_, i) => !plan.messages.some((parts) => parts.includes(i)));
  if (plan.original_policy === "manual" && missing.length) throw Error("UNASSIGNED_PART");
  let pending = plan.messages.map((parts, index) => {
    let content = parts.map((p) => {
      if (typeof p == "object") {
        let decoded = Buffer.from(p.data, "base64");
        if (decoded.length > 1048576 || decoded.toString("base64") !== p.data || (mediaBytes += decoded.length) > 4194304) throw Error("MEDIA_TOO_LARGE_OR_INVALID");
        return p;
      }
      if (typeof p == "string") {
        if (bytes += Buffer.byteLength(p), bytes > 65536) throw Error("DELIVERY_TOO_LARGE");
        return { type: "text", text: p };
      }
      if (!originals[p] || parts.indexOf(p) !== parts.lastIndexOf(p)) throw Error("INVALID_ATTACHMENT");
      return originals[p];
    });
    if (plan.original_policy === "each" && content.push(...originals.filter((_, i) => !parts.includes(i))), plan.original_policy === "first" && !index && content.push(...missing), !content.some((b) => b.type !== "text" || b.text?.trim())) throw Error("EMPTY_INPUT");
    return { index, content };
  }), messages = [];
  for (let { index, content } of pending) {
    let admitted = [];
    if (!content.some((b) => "data" in b)) admitted = content;
    else {
      if (!service) throw Error("ATTACHMENT_SERVICE_UNAVAILABLE");
      let parts = [];
      for (let b of content)
        signal.throwIfAborted(), "data" in b && b.type === "file" ? parts.push({ type: "file", attachment: await service.admitEncodedFile({ name: b.name, data: b.data }) }) : b.type === "image" && "attachment" in b ? parts.push({ ...b, encodedBytes: record(b.attachment).bytes }) : parts.push(b);
      admitted = await service.admitPromptContent(parts);
    }
    signal.throwIfAborted(), messages.push(Object.freeze({
      id: randomUUID8(),
      role: "user",
      source: Object.freeze({ kind: plugin, rootId: root, index }),
      content: Object.freeze(admitted.map((b) => Object.freeze({ ...b })))
    }));
  }
  return messages;
}

// src/host/delivery/queue.ts
var Deliveries = class {
  constructor(warn) {
    this.warn = warn;
  }
  pending = /* @__PURE__ */ new Map();
  tickets = /* @__PURE__ */ new Map();
  closed = !1;
  disposed = /* @__PURE__ */ new WeakSet();
  used = /* @__PURE__ */ new Map();
  claim(key) {
    let now = Date.now();
    for (let [id3, until] of this.used) {
      if (until > now) break;
      this.used.delete(id3);
    }
    return this.used.has(key) ? !1 : (this.used.size >= 8192 && this.used.delete(this.used.keys().next().value), this.used.set(key, now + 36e5), !0);
  }
  ticket(agent, commit) {
    if (this.closed || this.tickets.size >= 128) throw Error("DELIVERY_BUSY");
    let id3 = randomUUID9(), timer = setTimeout(() => this.tickets.delete(id3), 3e4);
    return timer.unref(), this.tickets.set(id3, { agent, commit, timer }), id3;
  }
  accept(id3, agent) {
    let entry3 = this.tickets.get(id3);
    if (!entry3 || entry3.agent !== agent || this.closed) throw Error("DELIVERY_EXPIRED");
    this.tickets.delete(id3), clearTimeout(entry3.timer), entry3.commit();
  }
  async prepare(agent, root, payload, blocks, service, signal, snapshot, current) {
    let plan = intent.parse(payload);
    if (plan.messages.some((parts) => parts.some((p) => typeof p == "object" && p.type === "image"))) {
      let selected = snapshot.model;
      if (!snapshot.providers.find((p) => p.id === selected?.provider_id)?.models.find((m) => m.model_id === selected?.model_id)?.modalities?.includes("image")) throw Error("MODEL_NO_IMAGE");
    }
    if (!canReplace(agent, blocks) || plan.mode === "steer" && !agent.steer) throw Error("DELIVERY_UNAVAILABLE");
    let messages = await materialize(plan, blocks, root, service, signal);
    return () => {
      if (!current()) throw Error("DELIVERY_EXPIRED");
      if (this.closed || !this.claim("commit:" + root)) throw Error("DUPLICATE_SUBMISSION");
      if (plan.mode === "steer") agent.steer(messages[0]);
      else if (plan.dispatch_policy === "after_success") this.next({ agent, messages, committed: !1, answered: !1, current });
      else for (let message2 of messages) agent.followup(message2);
    };
  }
  next(chain) {
    if (this.closed || !chain.current()) return;
    let message2 = chain.messages.shift();
    if (message2) {
      chain.turn = void 0, chain.committed = !1, chain.answered = !1, chain.messages.length && this.pending.set(message2.id, chain);
      try {
        chain.agent.followup(message2);
      } catch (error62) {
        throw this.pending.delete(message2.id), error62;
      }
    }
  }
  claimed(agent, id3, turn) {
    let chain = this.pending.get(id3);
    chain && chain.agent.id === agent.id && !this.disposed.has(chain.agent) && (chain.turn = turn);
  }
  discarded(id3) {
    this.pending.delete(id3);
  }
  observe(sessionId, event2) {
    let d = record(event2.data);
    for (let [id3, c] of this.pending) {
      if (!c.current()) {
        this.pending.delete(id3);
        continue;
      }
      sessionId !== c.agent.id || c.turn === void 0 || (event2.type === "user/message" && d.id === id3 && record(d.source).kind === plugin && (c.committed = !0), c.turn === d.turn && (event2.type === "assistant/message" && c.committed && !d.interrupted && (c.answered = !0), event2.type === "turn/end" && (this.pending.delete(id3), record(d.reason).kind === "completed" && c.answered && c.agent.whenIdle().then(() => {
        this.closed || this.disposed.has(c.agent) || this.next(c);
      }).catch(this.warn))));
    }
  }
  release(agent) {
    this.disposed.add(agent);
    for (let [id3, c] of this.pending) c.agent === agent && this.pending.delete(id3);
    for (let [id3, c] of this.tickets) c.agent === agent && (clearTimeout(c.timer), this.tickets.delete(id3));
  }
  dispose() {
    this.closed = !0;
    for (let c of this.tickets.values()) clearTimeout(c.timer);
    this.tickets.clear(), this.pending.clear(), this.used.clear();
  }
};

// src/host/runtime/scope.ts
import { randomUUID as randomUUID10 } from "node:crypto";

// src/host/platform/history.ts
var cache = /* @__PURE__ */ new WeakMap();
async function historyFor(session, seq, event2, selected) {
  let end = seq ?? session?.seq, prev = session && cache.get(session), state = prev && end !== void 0 && prev.end <= end ? prev : { turns: [], messages: [], limit: null, model: null, end: 0 }, from = state.end, rows = session?.readEvents ? await session.readEvents(from, end) : session?.snapshotEvents?.(void 0, end)?.slice(from) ?? [];
  if (state.end > (end ?? 1 / 0)) return historyFor(session, end, event2, selected);
  let events2 = rows.slice(state.end - from), turns = state.turns, messages = state.messages, active = state.active, model = state.model, limit2 = state.limit, remaining = 512 * 1024, index = new Map(turns.map((t) => [t.number, t]));
  function turn(number4) {
    let t = index.get(number4);
    return t || (t = { number: number4, usage: usageOf(null), steps: [] }, index.set(number4, t), turns.push(t)), t;
  }
  function step(t, n) {
    let steps = turn(t).steps, prev2 = steps.find((x) => x.number === n);
    if (prev2) return prev2;
    let item3 = { number: n, usage: usageOf(null), model, attempts: [] };
    return steps.push(item3), item3;
  }
  for (let e of events2) {
    let d = record(e.data);
    if (e.type === "request/context") {
      model = selection(d), limit2 = count(d.contextWindow), active && model && (active.model = model);
      continue;
    }
    if ((e.type === "turn/start" || e.type === "turn/end" || e.type === "step/end") && (active = void 0), typeof d.turn == "number" && (turn(d.turn), typeof d.step == "number")) {
      let s = step(d.turn, d.step);
      if (e.type === "step/start" && (active = s), e.type === "assistant/message" || e.type === "assistant/attempt") {
        s.model = selection(record(d.message).source) ?? model, s.attempts.push({ id: String(e.seq), usage: committedUsage(d) }), s.usage = sumUsage(s.attempts.map((a) => a.usage));
        let t = turn(d.turn);
        t.usage = sumUsage(t.steps.map((s2) => s2.usage));
      }
    }
    let m = e.type === "user/message" ? d : record(d.message);
    (e.type === "user/message" && record(m.source).kind === "user" || e.type === "assistant/message") && typeof m.id == "string" && (m.role === "user" || m.role === "assistant") && messages.push({ id: m.id, role: m.role, seq: e.seq ?? 0, text: textOfRecord(m) });
  }
  for (let i = messages.length - 1; i >= 0; i--)
    if ((remaining -= messages[i].text.length) < 0 || messages.length - i > 256) {
      messages.splice(0, i + 1);
      break;
    }
  session && end !== void 0 && (Object.assign(state, { active, model, limit: limit2, end }), (cache.get(session)?.end ?? 0) <= end && cache.set(session, state)), turns = structuredClone(turns), messages = messages.slice(), index.clear();
  for (let t of turns) index.set(t.number, t);
  if ("turn" in event2) {
    let t = turn(event2.turn);
    if ("step" in event2) {
      let s = step(event2.turn, event2.step);
      if (event2.type === "step.proposed" || event2.type === "step.started" || event2.type === "prompt.beforeSend" ? s.model = selected ?? s.model : s.model ??= selected, "attemptId" in event2) {
        let last = s.attempts.at(-1);
        event2.type === "stream.committed" && last?.id === String(event2.seq) ? last.id = event2.attemptId : s.attempts.push({ id: event2.attemptId, usage: event2.type === "stream.usage" ? event2.usage : null }), s.usage = sumUsage(s.attempts.map((a) => a.usage));
      }
      t.usage = sumUsage(t.steps.map((s2) => s2.usage));
    }
  }
  return event2.type === "prompt.afterSend" && !messages.some((m) => m.id === event2.messageId) && messages.push({ id: event2.messageId, role: "user", seq: 0, text: event2.text }), { turns, messages, limit: limit2, usage: sumUsage(turns.map((t) => t.usage)) };
}

// src/host/runtime/scope.ts
var workspaceData = (ws) => ({
  id: ws.id,
  name: ws.name,
  root: ws.root,
  enabled: ws.enabled,
  hooks: ws.hooks.map(({ id: id3, name: name4, entry: entry3, event: event2, enabled }) => ({ id: id3, name: name4, entry: entry3, event: event2, enabled }))
}), EventScope = class {
  constructor(services, original, source, seq) {
    this.source = source;
    let sid = "sessionId" in original ? original.sessionId : void 0, agent = source.agent ?? (sid ? services.agents?.get(sid) : void 0), session = source.session ?? agent?.session, project = source.project ?? (sid ? projects(services.workspaceRegistry).find((p) => p.members.includes(sid)) : void 0), dirs = services.workingDirectory, remote = session && (dirs?.host?.(session) ?? dirs?.environment?.(session)), cwd = session && !remote ? dirs?.get(session) : void 0, commands = commandCatalog(agent, services.commands), model = selection(agent?.model?.current()), root = source.root ?? randomUUID10();
    this.history = historyFor(session, seq, original, selection(source.locked) ?? model), this.sid = sid, this.agent = agent, this.root = root, this.blocks = source.blocks ?? [], this.facts = { model, project, commands, cwd };
  }
  sid;
  agent;
  root;
  blocks;
  facts;
  history;
  permits(hook2) {
    let r = hook2.rules;
    if (!r) return !0;
    let header = (this.source.session ?? this.agent?.session)?.header, model = selection(this.source.locked) ?? this.facts.model, matches2 = (set2, value) => !set2.length || !!value && set2.includes(value);
    return matches2(r.sessions, this.sid) && matches2(r.projects, this.facts.project?.id) && matches2(r.presets, header?.agentPreset) && matches2(r.providers, model?.provider_id) && matches2(r.models, model?.model_id) && (!r.excludeAgents || !header?.delegationDepth) && (!r.humanOnly || !!this.source.human);
  }
  forHook(ws, hook2, current, providers, history) {
    let { blocks, source, agent } = this, target = workspaceEvent(current.type) && "workspaceId" in current && current.workspaceId === source.target?.id ? source.target : void 0, text3 = "text" in current ? current.text : "", parts = blocks.length ? blocks.flatMap((b) => b.type === "text" ? [b.text ?? ""] : b.type === "image" || b.type === "file" ? [part(b)] : []) : [text3];
    return parts.filter((p) => typeof p == "string").join("") !== text3 && parts.splice(0, parts.length, text3, ...parts.filter((p) => typeof p != "string")), {
      ...this.facts,
      history,
      id: randomUUID10(),
      root_id: this.root,
      deadline_ms: Date.now() + 15e3,
      workspace: workspaceData(ws),
      target: target && workspaceData(target),
      hook: hook2,
      providers,
      parts,
      type: current.type,
      canSend: !!source.stage && canReplace(agent, blocks),
      writable: canSubmit(current.type)
    };
  }
};

// src/host/runtime/dispatch.ts
var returned = external_exports.object({ type: external_exports.literal("prompt.beforeSend"), text: external_exports.string().max(1048576) }), submitted = external_exports.object({ type: external_exports.literal("input.beforeSubmit"), text: external_exports.string().max(1048576), mode: external_exports.enum(["queue", "steer"]) }), Runtime = class {
  constructor(store, logger, notifications, logs, services = {}) {
    this.store = store;
    this.logger = logger;
    this.notifications = notifications;
    this.logs = logs;
    this.services = services;
    store.onPurge = (id3) => this.storage.purge(id3, this.lifetime.signal), store.onDisabled = (target) => this.observe({
      type: "workspace.disabled",
      workspaceId: target.id,
      name: target.name,
      timestamp: Date.now()
    }, { target }), this.deliveries = new Deliveries((e) => logger.warn(problem(e))), this.executor = new Executor(store, logger, notifications, logs, services);
  }
  lifetime = new AbortController();
  executor;
  deliveries;
  providers;
  stats = new Metrics();
  observers = new Observers(this.stats, (message2) => this.logger.warn(message2));
  inspect(c) {
    return c.action === "variables" ? this.storage.variables() : c.action === "reset" ? this.storage.reset(c.entries, this.lifetime.signal) : c.action === "metrics" ? this.stats.view(this.observers.pending) : this.logs.settings(c.action === "logging" ? c : void 0);
  }
  dispose() {
    this.lifetime.abort(), this.deliveries.dispose(), this.store.dispose(), this.notifications.dispose(), this.logs.dispose();
  }
  reconcileSessions(stat) {
    return this.executor.storage.reconcile(stat, this.lifetime.signal);
  }
  get sandbox() {
    return this.services.sandbox;
  }
  get storage() {
    return this.executor.storage;
  }
  invalidateModels() {
    this.providers = void 0;
  }
  agent(id3) {
    return this.services.agents?.get(id3);
  }
  has(type) {
    return this.store.has(type);
  }
  // Observers are ordered, bounded and never block the DSH publication stack.
  observe(event2, source = {}) {
    if (this.lifetime.signal.aborted) return;
    let targets = this.store.targets(event2.type);
    if (!targets.length) return;
    let seq = (source.session ?? source.agent?.session)?.seq;
    this.observers.submit("sessionId" in event2 ? event2.sessionId : "", event2.type, () => this.run(event2, void 0, source, seq, targets));
  }
  async run(original, cancel, source = {}, seq, queued) {
    await this.store.ready;
    let signal = cancel ? AbortSignal.any([cancel, this.lifetime.signal]) : this.lifetime.signal, targets = queued ?? this.store.targets(original.type);
    if (signal.aborted || !targets.some((target) => !target.generation.aborted)) return original;
    let scope = new EventScope(this.services, original, source, seq), { agent, root, blocks, sid } = scope, history = await scope.history, providers = await (this.providers ??= catalog2(this.services.llm, this.lifetime.signal).catch((error62) => (this.logger.warn(problem(error62)), this.invalidateModels(), []))), current = original;
    for (let { ws, generation } of targets)
      if (!generation.aborted)
        for (let hook2 of ws.hooks) {
          if (!hook2.enabled || hook2.event !== original.type || source.hookId && source.hookId !== hook2.id) continue;
          if (signal.aborted) return current;
          if (!scope.permits(hook2)) {
            this.stats.record(ws, hook2, root, "", Date.now(), "跳过：不在作用范围");
            continue;
          }
          let build = this.store.prepare(ws.id, hook2);
          if (!build || build.signal !== generation) continue;
          let running = AbortSignal.any([signal, build.signal]), start = Date.now(), before = JSON.stringify(current);
          this.store.triggered.set(ws.id, start);
          let runId = "", outcome = "完成", failure2;
          try {
            let snapshot = scope.forHook(ws, hook2, current, providers, history);
            snapshot.settings = build.settings, runId = snapshot.id;
            let { value, plan } = await this.executor.execute(ws, hook2, current, snapshot, build.code, running);
            if (running.aborted || !canSubmit(current.type) || !this.store.active(ws.id, hook2)) continue;
            if (value === null) {
              if (outcome = plan ? "替换" : "拦截", plan === void 0) return null;
              try {
                if (!snapshot.canSend || !source.stage || !agent) throw Error("DELIVERY_UNAVAILABLE");
                let valid = () => !generation.aborted && this.store.active(ws.id, hook2), commit = await this.deliveries.prepare(agent, root, plan, blocks, this.services.attachments, running, snapshot, valid);
                if (running.aborted || !valid()) continue;
                source.stage(commit);
              } catch (error62) {
                if (build.signal.aborted) continue;
                if (!signal.aborted) {
                  let reason = error62 instanceof external_exports.ZodError ? "INVALID_DELIVERY" : problem(error62), message2 = `替换投递失败：${reason === "MODEL_NO_IMAGE" ? "当前模型不支持图片（MODEL_NO_IMAGE）" : reason}`;
                  this.logs.append(ws, hook2, "runtime", "error", message2, sid), this.logger.warn(`${ws.name} / ${hook2.name}: ${message2}`), sid && this.notifications.send(sid, { level: "error", text: message2.slice(0, 500), holdMs: 8e3 }), source.reject?.(message2);
                }
              }
              return null;
            }
            if (current.type === "command.invoked") {
              let rejection = external_exports.object({ kind: external_exports.literal("error"), text: external_exports.string().min(1).max(4096) }).parse(value);
              return source.reject?.(rejection.text), current;
            }
            if (current.type === "prompt.beforeSend") current = { ...current, text: returned.parse(value).text };
            else {
              let { text: text3, mode: mode2 } = current.type === "input.enter" ? enter.parse(value) : submitted.parse(value);
              current = { ...current, text: text3, mode: mode2 };
            }
          } catch (error62) {
            if (!running.aborted) {
              outcome = "异常", failure2 = error62;
              let reason = error62 instanceof external_exports.ZodError ? `返回值不符合 ${hook2.event} 约定：${error62.issues[0]?.path.join(".") || "应返回事件或 null"}` : problem(error62);
              this.logs.append(ws, hook2, "runtime", "error", reason, sid), this.logger.warn(`${ws.name} / ${hook2.name}: ${reason}`), error62 instanceof HandlerException || await this.store.disable(ws.id, hook2, reason, build.signal);
            }
          } finally {
            running.aborted ? outcome = "已取消" : outcome === "完成" && before !== JSON.stringify(current) && (outcome = "改写");
            let count2 = this.stats.record(ws, hook2, root, runId, start, outcome, this.store.version(ws.id));
            hook2.rules?.failLimit && count2 >= hook2.rules.failLimit && failure2 instanceof HandlerException && await this.store.disable(ws.id, hook2, "连续异常 " + count2 + " 次，已停用", build.signal);
          }
        }
    return current;
  }
  async compose(event2, signal) {
    let { sessionId, submissionId, source, timestamp, attachmentCount } = event2;
    if (!this.deliveries.claim("input:" + sessionId + ":" + submissionId)) return null;
    let agent = this.agent(sessionId), ticket, binding = { human: !0, root: submissionId, agent };
    agent && !attachmentCount && (binding.stage = (commit) => {
      ticket = this.deliveries.ticket(agent, commit);
    });
    let { text: text3, mode: mode2 } = event2;
    if (source === "enter") {
      let result2 = await this.run({ type: "input.enter", sessionId, timestamp, text: text3, mode: mode2, attachmentCount }, signal, binding);
      if (result2 === null) return ticket ? { ticket } : null;
      ({ text: text3, mode: mode2 } = result2);
    } else this.observe({ type: "input.sendClicked", sessionId, timestamp, text: text3, mode: mode2, attachmentCount }, binding);
    let result = await this.run({ ...event2, text: text3, mode: mode2 }, signal, binding);
    return result ? { text: result.text, mode: result.mode } : ticket ? { ticket } : null;
  }
};

// src/host/api.ts
function route(store, runtime) {
  function unbound(target, h) {
    runtime.observe({
      type: "hook.unbound",
      workspaceId: target.id,
      timestamp: Date.now(),
      hookId: h.id,
      eventType: h.event,
      entry: h.entry
    }, { target });
  }
  let respond = (data, status = 200) => Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
  return async (request2) => {
    if (request2.method === "GET" && request2.headers.get("accept")?.includes("text/event-stream"))
      return new URL(request2.url).searchParams.get("stream") === "changes" ? (await store.ready, store.updates.open(request2.signal)) : new URL(request2.url).searchParams.get("stream") === "debug" ? runtime.logs.open(request2.signal) : runtime.notifications.open(request2.signal);
    if (request2.method !== "POST" || !/^application\/json(?:\s*;|$)/i.test(request2.headers.get("content-type") ?? ""))
      return respond({ error: "仅支持 JSON POST" }, 415);
    try {
      let body = await request2.text();
      if (Buffer.byteLength(body) > 4 * 1024 * 1024) return respond({ error: "请求过大" }, 413);
      let parsed = command.safeParse(JSON.parse(body));
      if (!parsed.success) return respond({ error: parsed.error.issues[0]?.message ?? "参数有误" }, 400);
      let c = parsed.data;
      if (await store.ready, request2.signal.throwIfAborted(), c.op === "manage") return respond(await manage(store, runtime, c.data, request2.signal));
      switch (c.op) {
        case "list":
          return respond(store.list());
        case "clearLogs":
          return runtime.logs.clear(), respond(!0);
        case "files": {
          let { removed, ...result } = await store.files(c.action), id3 = c.action.id, target = result.catalog.find((w) => w.id === id3);
          if (target) for (let hook2 of removed) unbound(target, hook2);
          return respond(result);
        }
        case "tree":
          return respond(await store.tree(c.id));
        case "read":
          return respond(await store.read(c.id, c.path));
        case "compose":
          return respond(await runtime.compose(c.event, request2.signal));
        case "commit":
          return runtime.deliveries.accept(c.ticket, runtime.agent(c.sessionId)), respond(!0);
        case "save": {
          let saved = await store.save(c.id, c.path, c.revision, c.text), target = store.list().find((ws) => ws.id === c.id);
          return target && runtime.observe({ type: "editor.saved", workspaceId: c.id, path: c.path, revision: saved.revision, previousRevision: c.revision, timestamp: Date.now() }, { target }), respond(saved);
        }
        default:
          return respond(await change(store, runtime, c));
      }
    } catch (error62) {
      return respond({ error: problem(error62) }, 400);
    }
  };
}

// src/index.ts
var name3 = plugin, skill = {
  ...define_EVENT_SCRIPTS_SKILL_default,
  path: fileURLToPath2(new URL("../skills/event-scripts/SKILL.md", import.meta.url)),
  resourceBase: { kind: "directory", path: fileURLToPath2(new URL("../skills/event-scripts/", import.meta.url)) }
};
function apply(ctx) {
  let warn = (error62) => ctx.logger.warn(`[${name3}] ${problem(error62)}`), notifications = new Notifications(), logs = new DebugLogs();
  logs.resume().catch(warn);
  let store = new Store(warn, (text3, changed) => changed ? notifications.send(null, { level: "warning", text: text3.slice(0, 500), holdMs: 2200 }) : notifications.failure(text3), logs);
  store.ready.catch(warn);
  let runtime = new Runtime(store, ctx.logger, notifications, logs, {
    get sandbox() {
      return ctx.get("sandbox");
    },
    get attachments() {
      return ctx.get("attachments");
    },
    get workingDirectory() {
      return ctx.get("workingDirectory");
    },
    get commands() {
      return ctx.get("commands");
    },
    get workspaceRegistry() {
      return ctx.get("workspaceRegistry");
    },
    get agents() {
      return ctx.get("agents");
    },
    get llm() {
      return ctx.get("llm");
    }
  }), policy = new ScriptPolicy(skill.resourceBase.path), run = actionsFor(store, runtime);
  ctx.inject(["tools"], (scope) => scope.effect(() => policy.install(scope.tools, run), `${name3}: script mode`)), store.ready.then(() => inbox(store.disk.root, store.signal, run, warn)).catch(warn), ctx.effect(() => {
    let release = listen(ctx, runtime, warn, policy);
    return () => {
      release(), runtime.dispose();
    };
  }, `${name3}: prompt lifecycle`), ctx.inject(["skills"], (scope) => {
    scope.skills.register(skill);
  }), ctx.inject(["sessionPersistence"], (scope) => {
    store.ready.then(() => runtime.reconcileSessions((id3) => scope.sessionPersistence.stat(id3))).catch(warn);
  }), ctx.inject(["commands"], (scope) => {
    scope.effect(() => registerCommands(scope.commands, store, runtime, warn), `${name3}: commands`);
  }), ctx.inject(["workspaceRegistry"], (scope) => {
    scope.effect(() => observeProjects(scope, runtime, scope.workspaceRegistry), `${name3}: projects`);
  }), ctx.inject(["connection"], (scope) => scope.effect(() => scope.connection.fetch.register({
    path: endpoint,
    methods: ["GET", "POST"],
    requestBody: "buffered",
    fetch: route(store, runtime)
  }), `${name3}: workspace`));
}
export {
  apply,
  name3 as name
};
