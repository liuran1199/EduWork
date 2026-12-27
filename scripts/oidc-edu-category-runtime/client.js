window.__ModuleLoader__.load({
	id: "@eduwork/dsh-oidc",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		// \0rolldown/runtime.js
		var __create = Object.create;
		var __defProp = Object.defineProperty;
		var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
		var __getOwnPropNames = Object.getOwnPropertyNames;
		var __getProtoOf = Object.getPrototypeOf;
		var __hasOwnProp = Object.prototype.hasOwnProperty;
		var __copyProps = (to, from, except, desc) => {
			if (from && typeof from === "object" || typeof from === "function") for (var keys = __getOwnPropNames(from), i = 0, n = keys.length, key; i < n; i++) {
				key = keys[i];
				if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
					get: ((k) => from[k]).bind(null, key),
					enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
				});
			}
			return to;
		};
		var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", {
			value: mod,
			enumerable: true
		}) : target, mod));
		let react = require("react");
		react = __toESM(react, 1);
		let react_dom = require("react-dom");
		// src/client/locale.ts
		const NS = "eduwork.oidc";
		const dictionaries = {
			"zh": {
				"account.waiting": "请在浏览器中完成登录…",
				"account.cancelLogin": "取消登录",
				"account.identityDescription": "使用组织账号登录。模型服务可在设置中单独配置。",
				"account.identityConnected": "组织身份已登录",
				"account.unavailable": "企业模型服务暂时不可用",
				"account.connected": "已连接",
				"account.disconnected": "尚未连接",
				"account.description": "使用组织统一身份认证连接企业模型。密码不会进入本应用；模型请求使用登录授权。",
				"account.connecting": "正在连接…",
				"account.login": "使用企业账号登录",
				"account.checking": "正在检查…",
				"account.check": "检查连接",
				"account.logout": "退出登录",
				"account.help": "帮助",
				"account.dialog": "连接企业模型",
				"account.shortDescription": "通过组织统一身份认证连接企业模型；密码不会进入本应用。",
				"account.other": "使用其他模型",
				"account.enabled": "完成后将启用",
				"account.footerConnected": "企业模型已连接",
				"account.footerSetup": "点击设置完成登录",
				"account.useModels": "使用企业模型",
				"account.eduCategory.staff": "教职工",
				"account.eduCategory.undergraduate": "本科生",
				"account.eduCategory.graduate": "研究生",
				"managed.waiting": "请在浏览器中完成登录…",
				"managed.cancelLogin": "取消登录",
				"managed.title": "学校 / 企业服务",
				"managed.description": "已验证机构和兼容协议服务使用统一入口管理；普通 API Key 提供方继续在模型设置中管理。",
				"managed.loading": "正在读取学校 / 企业服务…",
				"managed.add": "+ 添加学校 / 企业服务",
				"managed.verified": "已验证机构",
				"managed.custom": "自定义服务",
				"managed.connected": "已连接",
				"managed.enabled": "已启用",
				"managed.disabled": "未启用",
				"managed.configure": "配置",
				"managed.enable": "启用并重载",
				"managed.login": "登录",
				"managed.refresh": "刷新状态",
				"managed.processing": "处理中…",
				"managed.profileManaged": "Enterprise Profile 管理",
				"managed.addTitle": "添加学校 / 企业服务",
				"managed.addDescription": "选择已验证机构，或填写一个兼容协议 Base URL。",
				"managed.addVerified": "添加",
				"managed.compatible": "连接兼容协议服务",
				"managed.compatibleHint": "默认从服务端发现登录、模型和能力。若元数据不完整，添加后可手动补充模型目录。",
				"managed.saveService": "保存服务",
				"managed.saving": "保存中…",
				"managed.providerID": "Provider ID",
				"managed.modelCatalog": "模型目录",
				"managed.defaultContext": "默认上下文",
				"managed.defaultOutput": "默认最大输出",
				"managed.unspecified": "未声明",
				"managed.modelCapability": "模型能力",
				"managed.readonlyModels": "该机构的模型参数由 Enterprise Profile 或发行目录管理，只读。",
				"managed.customModels": "默认自动发现；仅在服务端元数据不完整时使用手动模式。",
				"managed.automatic": "自动发现",
				"managed.manual": "手动配置",
				"managed.baseModel": "基础模型",
				"managed.context": "上下文",
				"managed.output": "最大输出",
				"managed.input": "输入",
				"managed.reasoning": "思考强度",
				"managed.decidedByService": "由服务决定",
				"managed.unsupported": "暂不支持",
				"managed.noModels": "尚未同步模型目录。完成机构登录后会自动读取，也可使用手动配置补充。",
				"managed.capabilityFallback": "服务未提供完整的能力元数据，部分模型已使用保守默认值（32768 / 4096 / 仅文本）；请管理员补全并验证模型能力。",
				"managed.model": "模型",
				"managed.remove": "删除",
				"managed.modelID": "模型 ID *",
				"managed.displayName": "显示名称",
				"managed.baseModelID": "基础模型 ID",
				"managed.contextWindow": "上下文窗口",
				"managed.maxOutput": "最大输出",
				"managed.modalities": "输入模态",
				"managed.reasoningLevels": "思考强度",
				"managed.defaultReasoning": "默认思考强度",
				"managed.supportsReasoning": "支持思考",
				"managed.addModel": "+ 添加模型",
				"managed.cancel": "取消",
				"managed.saveModels": "保存模型配置",
				"managed.close": "关闭",
				"managed.editAddress": "企业服务地址",
				"managed.editAddressHint": "修改地址会清除与旧服务绑定的本地登录状态；当前已启用时还需要重载 Runtime。",
				"managed.save": "保存修改",
				"managed.removeService": "移除服务",
				"managed.deleteService": "删除服务",
				"managed.confirmRemove": "确认从当前配置中移除？以后仍可重新添加。",
				"managed.confirmDelete": "确认永久删除这项本地配置？",
				"managed.confirm": "确认删除",
				"managed.disable": "停用并重载",
				"managed.restartNotice": "机构配置已保存。重启后会加载对应的 Provider、品牌和本地能力组合。",
				"managed.restart": "立即重启应用",
				"managed.emptyTitle": "尚未配置学校 / 企业服务",
				"managed.emptyHint": "添加只保存配置；需要使用时再显式启用。全局同时只会启用一个企业服务。",
				"managed.profileNotice": "应用从受信 Enterprise Profile 读取机构与模型目录；如需修改，请更新 Profile 后重启应用。",
				"managed.fileHint": "通过配置文件连接学校或企业服务。修改后退出应用，再重新启动。",
				"managed.openConfig": "打开配置文件",
				"managed.openExamples": "查看示例",
				"managed.configOpened": "已请求系统打开配置文件，修改后请退出并重新启动应用。",
				"managed.examplesOpened": "已请求系统打开示例目录。",
				"managed.fileFallback": "请在运行应用的电脑上打开：",
				"managed.examplesHint": "完整示例见同目录下的 examples 文件夹。",
				"managed.sourcePreset": "内置审核目录",
				"managed.sourceDiscovered": "服务端自动发现",
				"managed.sourcePending": "等待服务端同步",
				"managed.sourceManual": "本机手动配置",
				"managed.sourceProvider": "提供方声明",
				"managed.effortOff": "关闭",
				"managed.effortMinimal": "极低",
				"managed.effortLow": "低",
				"managed.effortMedium": "中",
				"managed.effortHigh": "高",
				"managed.effortExtraHigh": "极高",
				"managed.modalityText": "文本",
				"managed.modalityImage": "图片",
				"managed.modalityAudio": "音频",
				"managed.modalityVideo": "视频",
				"managed.fileModelsHint": "尚未同步模型目录。登录后将读取服务端模型；也可在配置文件中声明模型目录。",
				"managed.identityOnly": "身份登录 · 模型可自行配置",
				"managed.configurationFile": "配置文件",
				"managed.viewDetails": "查看详情",
				"managed.fileEmptyHint": "参考上方示例，在配置文件的 organizations 中填写企业信息，保存并退出后重新启动。也可以直接在模型设置中使用自己的 API Key。",
				"managed.multimodal": "多模态",
				"menu.menu": "账户菜单",
				"menu.check": "刷新账户",
				"menu.logout": "退出登录",
				"menu.login": "登录账户",
				"menu.waiting": "请在浏览器中完成登录…",
				"menu.cancel": "取消登录",
				"menu.processing": "正在处理…"
			},
			"en": {
				"account.waiting": "Complete sign-in in your browser…",
				"account.cancelLogin": "Cancel sign-in",
				"account.identityDescription": "Sign in with your organization account. Configure model services separately in settings.",
				"account.identityConnected": "Organization identity connected",
				"account.unavailable": "Enterprise model service is temporarily unavailable",
				"account.connected": "Connected",
				"account.disconnected": "Not connected",
				"account.description": "Connect with your organization account. Your password never enters the app; model requests use your sign-in authorization.",
				"account.connecting": "Connecting…",
				"account.login": "Sign in with organization",
				"account.checking": "Checking…",
				"account.check": "Check connection",
				"account.logout": "Sign out",
				"account.help": "Help",
				"account.dialog": "Connect enterprise models",
				"account.shortDescription": "Connect enterprise models through your organization identity provider. Your password never enters the app.",
				"account.other": "Use another model",
				"account.enabled": "This enables",
				"account.footerConnected": "Enterprise models connected",
				"account.footerSetup": "Open settings to connect",
				"account.useModels": "Use organization model",
				"account.eduCategory.staff": "Faculty & Staff",
				"account.eduCategory.undergraduate": "Undergraduate",
				"account.eduCategory.graduate": "Graduate",
				"managed.waiting": "Complete sign-in in your browser…",
				"managed.cancelLogin": "Cancel sign-in",
				"managed.title": "Organization services",
				"managed.description": "Manage verified organizations and compatible enterprise services here; ordinary API-key providers remain in model settings.",
				"managed.loading": "Loading organization services…",
				"managed.add": "+ Add organization service",
				"managed.verified": "Verified organization",
				"managed.custom": "Custom service",
				"managed.connected": "Connected",
				"managed.enabled": "Enabled",
				"managed.disabled": "Disabled",
				"managed.configure": "Configure",
				"managed.enable": "Enable and reload",
				"managed.login": "Sign in",
				"managed.refresh": "Refresh",
				"managed.processing": "Working…",
				"managed.profileManaged": "Enterprise Profile managed",
				"managed.addTitle": "Add organization service",
				"managed.addDescription": "Select a verified organization or enter a compatible protocol Base URL.",
				"managed.addVerified": "Add",
				"managed.compatible": "Connect a compatible service",
				"managed.compatibleHint": "Login, models, and capabilities are discovered by default. A model catalog can be supplied manually when metadata is incomplete.",
				"managed.saveService": "Save service",
				"managed.saving": "Saving…",
				"managed.providerID": "Provider ID",
				"managed.modelCatalog": "Model catalog",
				"managed.defaultContext": "Default context",
				"managed.defaultOutput": "Default output",
				"managed.unspecified": "Unspecified",
				"managed.modelCapability": "Model capabilities",
				"managed.readonlyModels": "This catalog is read-only and managed by the Enterprise Profile or distribution.",
				"managed.customModels": "Automatic discovery is preferred; use manual mode only when server metadata is incomplete.",
				"managed.automatic": "Automatic discovery",
				"managed.manual": "Manual configuration",
				"managed.baseModel": "Base model",
				"managed.context": "Context",
				"managed.output": "Max output",
				"managed.input": "Input",
				"managed.reasoning": "Reasoning effort",
				"managed.decidedByService": "Service default",
				"managed.unsupported": "Unsupported",
				"managed.noModels": "No model catalog is available yet. Sign in to discover models or configure them manually.",
				"managed.capabilityFallback": "The service did not provide complete capability metadata. Some models use conservative defaults (32768 / 4096 / text only); ask the administrator to complete and verify their capabilities.",
				"managed.model": "Model",
				"managed.remove": "Remove",
				"managed.modelID": "Model ID *",
				"managed.displayName": "Display name",
				"managed.baseModelID": "Base model ID",
				"managed.contextWindow": "Context window",
				"managed.maxOutput": "Max output",
				"managed.modalities": "Input modalities",
				"managed.reasoningLevels": "Reasoning effort",
				"managed.defaultReasoning": "Default reasoning effort",
				"managed.supportsReasoning": "Supports reasoning",
				"managed.addModel": "+ Add model",
				"managed.cancel": "Cancel",
				"managed.saveModels": "Save models",
				"managed.close": "Close",
				"managed.editAddress": "Service address",
				"managed.editAddressHint": "Changing the address clears the old local login binding and requires a Runtime reload when active.",
				"managed.save": "Save",
				"managed.removeService": "Remove service",
				"managed.deleteService": "Delete service",
				"managed.confirmRemove": "Remove this service from the current configuration?",
				"managed.confirmDelete": "Permanently delete this local configuration?",
				"managed.confirm": "Confirm",
				"managed.disable": "Disable and reload",
				"managed.restartNotice": "Configuration was saved. Reload to apply the Provider, brand, and local capabilities.",
				"managed.restart": "Restart now",
				"managed.emptyTitle": "No organization service configured",
				"managed.emptyHint": "Adding a service only saves its configuration. Enable one explicitly when needed; only one service is active at a time.",
				"managed.profileNotice": "The app reads organizations and models from a trusted Enterprise Profile. Update the Profile and restart the app to change them.",
				"managed.fileHint": "Connect an organization through the configuration file. Quit and relaunch after editing.",
				"managed.openConfig": "Open configuration file",
				"managed.openExamples": "View examples",
				"managed.configOpened": "The file was sent to your system editor. Quit and relaunch after editing.",
				"managed.examplesOpened": "The examples folder was sent to your system file manager.",
				"managed.fileFallback": "Open this file on the computer running the app: ",
				"managed.examplesHint": "Complete examples are in the examples folder beside it.",
				"managed.sourcePreset": "Reviewed catalog",
				"managed.sourceDiscovered": "Server discovery",
				"managed.sourcePending": "Awaiting discovery",
				"managed.sourceManual": "Local manual catalog",
				"managed.sourceProvider": "Provider declaration",
				"managed.effortOff": "Off",
				"managed.effortMinimal": "Minimal",
				"managed.effortLow": "Low",
				"managed.effortMedium": "Medium",
				"managed.effortHigh": "High",
				"managed.effortExtraHigh": "Extra high",
				"managed.modalityText": "Text",
				"managed.modalityImage": "Image",
				"managed.modalityAudio": "Audio",
				"managed.modalityVideo": "Video",
				"managed.fileModelsHint": "No model catalog has been synced. Sign in to discover models, or declare them in the configuration file.",
				"managed.identityOnly": "Identity sign-in · configure your own models",
				"managed.configurationFile": "Configuration file",
				"managed.viewDetails": "View details",
				"managed.fileEmptyHint": "Use the examples above to fill in organizations, save, quit and relaunch. You can also use your own API key in model settings.",
				"managed.multimodal": "Multimodal",
				"menu.menu": "Account menu",
				"menu.check": "Refresh account",
				"menu.logout": "Sign out",
				"menu.login": "Sign in",
				"menu.waiting": "Complete sign-in in your browser…",
				"menu.cancel": "Cancel sign-in",
				"menu.processing": "Working…"
			}
		};
		// node_modules/zod/v4/core/core.js
		var _a$1;
		/* @__NO_SIDE_EFFECTS__ */
		function $constructor(name, initializer, params) {
			function init(inst, def) {
				if (!inst._zod) Object.defineProperty(inst, "_zod", {
					value: {
						def,
						constr: _,
						traits: /* @__PURE__ */ new Set()
					},
					enumerable: false
				});
				if (inst._zod.traits.has(name)) return;
				inst._zod.traits.add(name);
				initializer(inst, def);
				const proto = _.prototype;
				const keys = Object.keys(proto);
				for (let i = 0; i < keys.length; i++) {
					const k = keys[i];
					if (!(k in inst)) inst[k] = proto[k].bind(inst);
				}
			}
			const Parent = params?.Parent ?? Object;
			class Definition extends Parent {}
			Object.defineProperty(Definition, "name", { value: name });
			function _(def) {
				var _a;
				const inst = params?.Parent ? new Definition() : this;
				init(inst, def);
				(_a = inst._zod).deferred ?? (_a.deferred = []);
				for (const fn of inst._zod.deferred) fn();
				return inst;
			}
			Object.defineProperty(_, "init", { value: init });
			Object.defineProperty(_, Symbol.hasInstance, { value: (inst) => {
				if (params?.Parent && inst instanceof params.Parent) return true;
				return inst?._zod?.traits?.has(name);
			} });
			Object.defineProperty(_, "name", { value: name });
			return _;
		}
		var $ZodAsyncError = class extends Error {
			constructor() {
				super(`Encountered Promise during synchronous parse. Use .parseAsync() instead.`);
			}
		};
		var $ZodEncodeError = class extends Error {
			constructor(name) {
				super(`Encountered unidirectional transform during encode: ${name}`);
				this.name = "ZodEncodeError";
			}
		};
		(_a$1 = globalThis).__zod_globalConfig ?? (_a$1.__zod_globalConfig = {});
		const globalConfig = globalThis.__zod_globalConfig;
		function config(newConfig) {
			if (newConfig) Object.assign(globalConfig, newConfig);
			return globalConfig;
		}
		// node_modules/zod/v4/core/util.js
		function getEnumValues(entries) {
			const numericValues = Object.values(entries).filter((v) => typeof v === "number");
			return Object.entries(entries).filter(([k, _]) => numericValues.indexOf(+k) === -1).map(([_, v]) => v);
		}
		function jsonStringifyReplacer(_, value) {
			if (typeof value === "bigint") return value.toString();
			return value;
		}
		function cached(getter) {
			return { get value() {
				{
					const value = getter();
					Object.defineProperty(this, "value", { value });
					return value;
				}
			} };
		}
		function nullish(input) {
			return input === null || input === void 0;
		}
		function cleanRegex(source) {
			const start = source.startsWith("^") ? 1 : 0;
			const end = source.endsWith("$") ? source.length - 1 : source.length;
			return source.slice(start, end);
		}
		function floatSafeRemainder(val, step) {
			const ratio = val / step;
			const roundedRatio = Math.round(ratio);
			const tolerance = Number.EPSILON * Math.max(Math.abs(ratio), 1);
			if (Math.abs(ratio - roundedRatio) < tolerance) return 0;
			return ratio - roundedRatio;
		}
		const EVALUATING = /* @__PURE__*/ Symbol("evaluating");
		function defineLazy(object, key, getter) {
			let value = void 0;
			Object.defineProperty(object, key, {
				get() {
					if (value === EVALUATING) return;
					if (value === void 0) {
						value = EVALUATING;
						value = getter();
					}
					return value;
				},
				set(v) {
					Object.defineProperty(object, key, { value: v });
				},
				configurable: true
			});
		}
		function assignProp(target, prop, value) {
			Object.defineProperty(target, prop, {
				value,
				writable: true,
				enumerable: true,
				configurable: true
			});
		}
		function mergeDefs(...defs) {
			const mergedDescriptors = {};
			for (const def of defs) {
				const descriptors = Object.getOwnPropertyDescriptors(def);
				Object.assign(mergedDescriptors, descriptors);
			}
			return Object.defineProperties({}, mergedDescriptors);
		}
		function esc(str) {
			return JSON.stringify(str);
		}
		function slugify(input) {
			return input.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
		}
		const captureStackTrace = "captureStackTrace" in Error ? Error.captureStackTrace : (..._args) => {};
		function isObject(data) {
			return typeof data === "object" && data !== null && !Array.isArray(data);
		}
		const allowsEval = /* @__PURE__*/ cached(() => {
			if (globalConfig.jitless) return false;
			if (typeof navigator !== "undefined" && navigator?.userAgent?.includes("Cloudflare")) return false;
			try {
				new Function("");
				return true;
			} catch (_) {
				return false;
			}
		});
		function isPlainObject(o) {
			if (isObject(o) === false) return false;
			const ctor = o.constructor;
			if (ctor === void 0) return true;
			if (typeof ctor !== "function") return true;
			const prot = ctor.prototype;
			if (isObject(prot) === false) return false;
			if (Object.prototype.hasOwnProperty.call(prot, "isPrototypeOf") === false) return false;
			return true;
		}
		function shallowClone(o) {
			if (isPlainObject(o)) return { ...o };
			if (Array.isArray(o)) return [...o];
			if (o instanceof Map) return new Map(o);
			if (o instanceof Set) return new Set(o);
			return o;
		}
		const propertyKeyTypes = /* @__PURE__*/ new Set([
			"string",
			"number",
			"symbol"
		]);
		function escapeRegex(str) {
			return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
		}
		function clone(inst, def, params) {
			const cl = new inst._zod.constr(def ?? inst._zod.def);
			if (!def || params?.parent) cl._zod.parent = inst;
			return cl;
		}
		function normalizeParams(_params) {
			const params = _params;
			if (!params) return {};
			if (typeof params === "string") return { error: () => params };
			if (params?.message !== void 0) {
				if (params?.error !== void 0) throw new Error("Cannot specify both `message` and `error` params");
				params.error = params.message;
			}
			delete params.message;
			if (typeof params.error === "string") return {
				...params,
				error: () => params.error
			};
			return params;
		}
		function optionalKeys(shape) {
			return Object.keys(shape).filter((k) => {
				return shape[k]._zod.optin === "optional" && shape[k]._zod.optout === "optional";
			});
		}
		const NUMBER_FORMAT_RANGES = {
			safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
			int32: [-2147483648, 2147483647],
			uint32: [0, 4294967295],
			float32: [-34028234663852886e22, 34028234663852886e22],
			float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
		};
		function pick(schema, mask) {
			const currDef = schema._zod.def;
			const checks = currDef.checks;
			if (checks && checks.length > 0) throw new Error(".pick() cannot be used on object schemas containing refinements");
			return clone(schema, mergeDefs(schema._zod.def, {
				get shape() {
					const newShape = {};
					for (const key in mask) {
						if (!(key in currDef.shape)) throw new Error(`Unrecognized key: "${key}"`);
						if (!mask[key]) continue;
						newShape[key] = currDef.shape[key];
					}
					assignProp(this, "shape", newShape);
					return newShape;
				},
				checks: []
			}));
		}
		function omit(schema, mask) {
			const currDef = schema._zod.def;
			const checks = currDef.checks;
			if (checks && checks.length > 0) throw new Error(".omit() cannot be used on object schemas containing refinements");
			return clone(schema, mergeDefs(schema._zod.def, {
				get shape() {
					const newShape = { ...schema._zod.def.shape };
					for (const key in mask) {
						if (!(key in currDef.shape)) throw new Error(`Unrecognized key: "${key}"`);
						if (!mask[key]) continue;
						delete newShape[key];
					}
					assignProp(this, "shape", newShape);
					return newShape;
				},
				checks: []
			}));
		}
		function extend(schema, shape) {
			if (!isPlainObject(shape)) throw new Error("Invalid input to extend: expected a plain object");
			const checks = schema._zod.def.checks;
			if (checks && checks.length > 0) {
				const existingShape = schema._zod.def.shape;
				for (const key in shape) if (Object.getOwnPropertyDescriptor(existingShape, key) !== void 0) throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
			}
			return clone(schema, mergeDefs(schema._zod.def, { get shape() {
				const _shape = {
					...schema._zod.def.shape,
					...shape
				};
				assignProp(this, "shape", _shape);
				return _shape;
			} }));
		}
		function safeExtend(schema, shape) {
			if (!isPlainObject(shape)) throw new Error("Invalid input to safeExtend: expected a plain object");
			return clone(schema, mergeDefs(schema._zod.def, { get shape() {
				const _shape = {
					...schema._zod.def.shape,
					...shape
				};
				assignProp(this, "shape", _shape);
				return _shape;
			} }));
		}
		function merge(a, b) {
			if (a._zod.def.checks?.length) throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
			return clone(a, mergeDefs(a._zod.def, {
				get shape() {
					const _shape = {
						...a._zod.def.shape,
						...b._zod.def.shape
					};
					assignProp(this, "shape", _shape);
					return _shape;
				},
				get catchall() {
					return b._zod.def.catchall;
				},
				checks: b._zod.def.checks ?? []
			}));
		}
		function partial(Class, schema, mask) {
			const checks = schema._zod.def.checks;
			if (checks && checks.length > 0) throw new Error(".partial() cannot be used on object schemas containing refinements");
			return clone(schema, mergeDefs(schema._zod.def, {
				get shape() {
					const oldShape = schema._zod.def.shape;
					const shape = { ...oldShape };
					if (mask) for (const key in mask) {
						if (!(key in oldShape)) throw new Error(`Unrecognized key: "${key}"`);
						if (!mask[key]) continue;
						shape[key] = Class ? new Class({
							type: "optional",
							innerType: oldShape[key]
						}) : oldShape[key];
					}
					else for (const key in oldShape) shape[key] = Class ? new Class({
						type: "optional",
						innerType: oldShape[key]
					}) : oldShape[key];
					assignProp(this, "shape", shape);
					return shape;
				},
				checks: []
			}));
		}
		function required(Class, schema, mask) {
			return clone(schema, mergeDefs(schema._zod.def, { get shape() {
				const oldShape = schema._zod.def.shape;
				const shape = { ...oldShape };
				if (mask) for (const key in mask) {
					if (!(key in shape)) throw new Error(`Unrecognized key: "${key}"`);
					if (!mask[key]) continue;
					shape[key] = new Class({
						type: "nonoptional",
						innerType: oldShape[key]
					});
				}
				else for (const key in oldShape) shape[key] = new Class({
					type: "nonoptional",
					innerType: oldShape[key]
				});
				assignProp(this, "shape", shape);
				return shape;
			} }));
		}
		function aborted(x, startIndex = 0) {
			if (x.aborted === true) return true;
			for (let i = startIndex; i < x.issues.length; i++) if (x.issues[i]?.continue !== true) return true;
			return false;
		}
		function explicitlyAborted(x, startIndex = 0) {
			if (x.aborted === true) return true;
			for (let i = startIndex; i < x.issues.length; i++) if (x.issues[i]?.continue === false) return true;
			return false;
		}
		function prefixIssues(path, issues) {
			return issues.map((iss) => {
				var _a;
				(_a = iss).path ?? (_a.path = []);
				iss.path.unshift(path);
				return iss;
			});
		}
		function unwrapMessage(message) {
			return typeof message === "string" ? message : message?.message;
		}
		function finalizeIssue(iss, ctx, config) {
			const message = iss.message ? iss.message : unwrapMessage(iss.inst?._zod.def?.error?.(iss)) ?? unwrapMessage(ctx?.error?.(iss)) ?? unwrapMessage(config.customError?.(iss)) ?? unwrapMessage(config.localeError?.(iss)) ?? "Invalid input";
			const { inst: _inst, continue: _continue, input: _input, ...rest } = iss;
			rest.path ?? (rest.path = []);
			rest.message = message;
			if (ctx?.reportInput) rest.input = _input;
			return rest;
		}
		function getLengthableOrigin(input) {
			if (Array.isArray(input)) return "array";
			if (typeof input === "string") return "string";
			return "unknown";
		}
		function issue(...args) {
			const [iss, input, inst] = args;
			if (typeof iss === "string") return {
				message: iss,
				code: "custom",
				input,
				inst
			};
			return { ...iss };
		}
		// node_modules/zod/v4/core/errors.js
		const initializer$1 = (inst, def) => {
			inst.name = "$ZodError";
			Object.defineProperty(inst, "_zod", {
				value: inst._zod,
				enumerable: false
			});
			Object.defineProperty(inst, "issues", {
				value: def,
				enumerable: false
			});
			inst.message = JSON.stringify(def, jsonStringifyReplacer, 2);
			Object.defineProperty(inst, "toString", {
				value: () => inst.message,
				enumerable: false
			});
		};
		const $ZodError = /* @__PURE__ */ $constructor("$ZodError", initializer$1);
		const $ZodRealError = /* @__PURE__ */ $constructor("$ZodError", initializer$1, { Parent: Error });
		function flattenError(error, mapper = (issue) => issue.message) {
			const fieldErrors = {};
			const formErrors = [];
			for (const sub of error.issues) if (sub.path.length > 0) {
				fieldErrors[sub.path[0]] = fieldErrors[sub.path[0]] || [];
				fieldErrors[sub.path[0]].push(mapper(sub));
			} else formErrors.push(mapper(sub));
			return {
				formErrors,
				fieldErrors
			};
		}
		function formatError(error, mapper = (issue) => issue.message) {
			const fieldErrors = { _errors: [] };
			const processError = (error, path = []) => {
				for (const issue of error.issues) if (issue.code === "invalid_union" && issue.errors.length) issue.errors.map((issues) => processError({ issues }, [...path, ...issue.path]));
				else if (issue.code === "invalid_key") processError({ issues: issue.issues }, [...path, ...issue.path]);
				else if (issue.code === "invalid_element") processError({ issues: issue.issues }, [...path, ...issue.path]);
				else {
					const fullpath = [...path, ...issue.path];
					if (fullpath.length === 0) fieldErrors._errors.push(mapper(issue));
					else {
						let curr = fieldErrors;
						let i = 0;
						while (i < fullpath.length) {
							const el = fullpath[i];
							if (!(i === fullpath.length - 1)) curr[el] = curr[el] || { _errors: [] };
							else {
								curr[el] = curr[el] || { _errors: [] };
								curr[el]._errors.push(mapper(issue));
							}
							curr = curr[el];
							i++;
						}
					}
				}
			};
			processError(error);
			return fieldErrors;
		}
		// node_modules/zod/v4/core/parse.js
		const _parse = (_Err) => (schema, value, _ctx, _params) => {
			const ctx = _ctx ? {
				..._ctx,
				async: false
			} : { async: false };
			const result = schema._zod.run({
				value,
				issues: []
			}, ctx);
			if (result instanceof Promise) throw new $ZodAsyncError();
			if (result.issues.length) {
				const e = new ((_params?.Err) ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
				captureStackTrace(e, _params?.callee);
				throw e;
			}
			return result.value;
		};
		const _parseAsync = (_Err) => async (schema, value, _ctx, params) => {
			const ctx = _ctx ? {
				..._ctx,
				async: true
			} : { async: true };
			let result = schema._zod.run({
				value,
				issues: []
			}, ctx);
			if (result instanceof Promise) result = await result;
			if (result.issues.length) {
				const e = new ((params?.Err) ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
				captureStackTrace(e, params?.callee);
				throw e;
			}
			return result.value;
		};
		const _safeParse = (_Err) => (schema, value, _ctx) => {
			const ctx = _ctx ? {
				..._ctx,
				async: false
			} : { async: false };
			const result = schema._zod.run({
				value,
				issues: []
			}, ctx);
			if (result instanceof Promise) throw new $ZodAsyncError();
			return result.issues.length ? {
				success: false,
				error: new (_Err ?? $ZodError)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
			} : {
				success: true,
				data: result.value
			};
		};
		const safeParse$1 = /* @__PURE__*/ _safeParse($ZodRealError);
		const _safeParseAsync = (_Err) => async (schema, value, _ctx) => {
			const ctx = _ctx ? {
				..._ctx,
				async: true
			} : { async: true };
			let result = schema._zod.run({
				value,
				issues: []
			}, ctx);
			if (result instanceof Promise) result = await result;
			return result.issues.length ? {
				success: false,
				error: new _Err(result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
			} : {
				success: true,
				data: result.value
			};
		};
		const safeParseAsync$1 = /* @__PURE__*/ _safeParseAsync($ZodRealError);
		const _encode = (_Err) => (schema, value, _ctx) => {
			const ctx = _ctx ? {
				..._ctx,
				direction: "backward"
			} : { direction: "backward" };
			return _parse(_Err)(schema, value, ctx);
		};
		const _decode = (_Err) => (schema, value, _ctx) => {
			return _parse(_Err)(schema, value, _ctx);
		};
		const _encodeAsync = (_Err) => async (schema, value, _ctx) => {
			const ctx = _ctx ? {
				..._ctx,
				direction: "backward"
			} : { direction: "backward" };
			return _parseAsync(_Err)(schema, value, ctx);
		};
		const _decodeAsync = (_Err) => async (schema, value, _ctx) => {
			return _parseAsync(_Err)(schema, value, _ctx);
		};
		const _safeEncode = (_Err) => (schema, value, _ctx) => {
			const ctx = _ctx ? {
				..._ctx,
				direction: "backward"
			} : { direction: "backward" };
			return _safeParse(_Err)(schema, value, ctx);
		};
		const _safeDecode = (_Err) => (schema, value, _ctx) => {
			return _safeParse(_Err)(schema, value, _ctx);
		};
		const _safeEncodeAsync = (_Err) => async (schema, value, _ctx) => {
			const ctx = _ctx ? {
				..._ctx,
				direction: "backward"
			} : { direction: "backward" };
			return _safeParseAsync(_Err)(schema, value, ctx);
		};
		const _safeDecodeAsync = (_Err) => async (schema, value, _ctx) => {
			return _safeParseAsync(_Err)(schema, value, _ctx);
		};
		// node_modules/zod/v4/core/regexes.js
		/**
		* @deprecated CUID v1 is deprecated by its authors due to information leakage
		* (timestamps embedded in the id). Use {@link cuid2} instead.
		* See https://github.com/paralleldrive/cuid.
		*/
		const cuid = /^[cC][0-9a-z]{6,}$/;
		const cuid2 = /^[0-9a-z]+$/;
		const ulid = /^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$/;
		const xid = /^[0-9a-vA-V]{20}$/;
		const ksuid = /^[A-Za-z0-9]{27}$/;
		const nanoid = /^[a-zA-Z0-9_-]{21}$/;
		/** ISO 8601-1 duration regex. Does not support the 8601-2 extensions like negative durations or fractional/negative components. */
		const duration$1 = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/;
		/** A regex for any UUID-like identifier: 8-4-4-4-12 hex pattern */
		const guid = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/;
		/** Returns a regex for validating an RFC 9562/4122 UUID.
		*
		* @param version Optionally specify a version 1-8. If no version is specified, all versions are supported. */
		const uuid = (version) => {
			if (!version) return /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/;
			return new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${version}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`);
		};
		/** Practical email validation */
		const email = /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;
		const _emoji$1 = `^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$`;
		function emoji() {
			return new RegExp(_emoji$1, "u");
		}
		const ipv4 = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;
		const ipv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/;
		const cidrv4 = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/;
		const cidrv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/;
		const base64 = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/;
		const base64url = /^[A-Za-z0-9_-]*$/;
		const httpProtocol = /^https?$/;
		const e164 = /^\+[1-9]\d{6,14}$/;
		const dateSource = `(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))`;
		const date$1 = /*@__PURE__*/ new RegExp(`^${dateSource}$`);
		function timeSource(args) {
			const hhmm = `(?:[01]\\d|2[0-3]):[0-5]\\d`;
			return typeof args.precision === "number" ? args.precision === -1 ? `${hhmm}` : args.precision === 0 ? `${hhmm}:[0-5]\\d` : `${hhmm}:[0-5]\\d\\.\\d{${args.precision}}` : `${hhmm}(?::[0-5]\\d(?:\\.\\d+)?)?`;
		}
		function time$1(args) {
			return new RegExp(`^${timeSource(args)}$`);
		}
		function datetime$1(args) {
			const time = timeSource({ precision: args.precision });
			const opts = ["Z"];
			if (args.local) opts.push("");
			if (args.offset) opts.push(`([+-](?:[01]\\d|2[0-3]):[0-5]\\d)`);
			const timeRegex = `${time}(?:${opts.join("|")})`;
			return new RegExp(`^${dateSource}T(?:${timeRegex})$`);
		}
		const string$1 = (params) => {
			const regex = params ? `[\\s\\S]{${params?.minimum ?? 0},${params?.maximum ?? ""}}` : `[\\s\\S]*`;
			return new RegExp(`^${regex}$`);
		};
		const integer = /^-?\d+$/;
		const number$1 = /^-?\d+(?:\.\d+)?$/;
		const boolean$1 = /^(?:true|false)$/i;
		const lowercase = /^[^A-Z]*$/;
		const uppercase = /^[^a-z]*$/;
		// node_modules/zod/v4/core/checks.js
		const $ZodCheck = /*@__PURE__*/ $constructor("$ZodCheck", (inst, def) => {
			var _a;
			inst._zod ?? (inst._zod = {});
			inst._zod.def = def;
			(_a = inst._zod).onattach ?? (_a.onattach = []);
		});
		const numericOriginMap = {
			number: "number",
			bigint: "bigint",
			object: "date"
		};
		const $ZodCheckLessThan = /*@__PURE__*/ $constructor("$ZodCheckLessThan", (inst, def) => {
			$ZodCheck.init(inst, def);
			const origin = numericOriginMap[typeof def.value];
			inst._zod.onattach.push((inst) => {
				const bag = inst._zod.bag;
				const curr = (def.inclusive ? bag.maximum : bag.exclusiveMaximum) ?? Number.POSITIVE_INFINITY;
				if (def.value < curr) {
					if (def.inclusive) bag.maximum = def.value;
					else bag.exclusiveMaximum = def.value;
				}
			});
			inst._zod.check = (payload) => {
				if (def.inclusive ? payload.value <= def.value : payload.value < def.value) return;
				payload.issues.push({
					origin,
					code: "too_big",
					maximum: typeof def.value === "object" ? def.value.getTime() : def.value,
					input: payload.value,
					inclusive: def.inclusive,
					inst,
					continue: !def.abort
				});
			};
		});
		const $ZodCheckGreaterThan = /*@__PURE__*/ $constructor("$ZodCheckGreaterThan", (inst, def) => {
			$ZodCheck.init(inst, def);
			const origin = numericOriginMap[typeof def.value];
			inst._zod.onattach.push((inst) => {
				const bag = inst._zod.bag;
				const curr = (def.inclusive ? bag.minimum : bag.exclusiveMinimum) ?? Number.NEGATIVE_INFINITY;
				if (def.value > curr) {
					if (def.inclusive) bag.minimum = def.value;
					else bag.exclusiveMinimum = def.value;
				}
			});
			inst._zod.check = (payload) => {
				if (def.inclusive ? payload.value >= def.value : payload.value > def.value) return;
				payload.issues.push({
					origin,
					code: "too_small",
					minimum: typeof def.value === "object" ? def.value.getTime() : def.value,
					input: payload.value,
					inclusive: def.inclusive,
					inst,
					continue: !def.abort
				});
			};
		});
		const $ZodCheckMultipleOf = /*@__PURE__*/ $constructor("$ZodCheckMultipleOf", (inst, def) => {
			$ZodCheck.init(inst, def);
			inst._zod.onattach.push((inst) => {
				var _a;
				(_a = inst._zod.bag).multipleOf ?? (_a.multipleOf = def.value);
			});
			inst._zod.check = (payload) => {
				if (typeof payload.value !== typeof def.value) throw new Error("Cannot mix number and bigint in multiple_of check.");
				if (typeof payload.value === "bigint" ? payload.value % def.value === BigInt(0) : floatSafeRemainder(payload.value, def.value) === 0) return;
				payload.issues.push({
					origin: typeof payload.value,
					code: "not_multiple_of",
					divisor: def.value,
					input: payload.value,
					inst,
					continue: !def.abort
				});
			};
		});
		const $ZodCheckNumberFormat = /*@__PURE__*/ $constructor("$ZodCheckNumberFormat", (inst, def) => {
			$ZodCheck.init(inst, def);
			def.format = def.format || "float64";
			const isInt = def.format?.includes("int");
			const origin = isInt ? "int" : "number";
			const [minimum, maximum] = NUMBER_FORMAT_RANGES[def.format];
			inst._zod.onattach.push((inst) => {
				const bag = inst._zod.bag;
				bag.format = def.format;
				bag.minimum = minimum;
				bag.maximum = maximum;
				if (isInt) bag.pattern = integer;
			});
			inst._zod.check = (payload) => {
				const input = payload.value;
				if (isInt) {
					if (!Number.isInteger(input)) {
						payload.issues.push({
							expected: origin,
							format: def.format,
							code: "invalid_type",
							continue: false,
							input,
							inst
						});
						return;
					}
					if (!Number.isSafeInteger(input)) {
						if (input > 0) payload.issues.push({
							input,
							code: "too_big",
							maximum: Number.MAX_SAFE_INTEGER,
							note: "Integers must be within the safe integer range.",
							inst,
							origin,
							inclusive: true,
							continue: !def.abort
						});
						else payload.issues.push({
							input,
							code: "too_small",
							minimum: Number.MIN_SAFE_INTEGER,
							note: "Integers must be within the safe integer range.",
							inst,
							origin,
							inclusive: true,
							continue: !def.abort
						});
						return;
					}
				}
				if (input < minimum) payload.issues.push({
					origin: "number",
					input,
					code: "too_small",
					minimum,
					inclusive: true,
					inst,
					continue: !def.abort
				});
				if (input > maximum) payload.issues.push({
					origin: "number",
					input,
					code: "too_big",
					maximum,
					inclusive: true,
					inst,
					continue: !def.abort
				});
			};
		});
		const $ZodCheckMaxLength = /*@__PURE__*/ $constructor("$ZodCheckMaxLength", (inst, def) => {
			var _a;
			$ZodCheck.init(inst, def);
			(_a = inst._zod.def).when ?? (_a.when = (payload) => {
				const val = payload.value;
				return !nullish(val) && val.length !== void 0;
			});
			inst._zod.onattach.push((inst) => {
				const curr = inst._zod.bag.maximum ?? Number.POSITIVE_INFINITY;
				if (def.maximum < curr) inst._zod.bag.maximum = def.maximum;
			});
			inst._zod.check = (payload) => {
				const input = payload.value;
				if (input.length <= def.maximum) return;
				const origin = getLengthableOrigin(input);
				payload.issues.push({
					origin,
					code: "too_big",
					maximum: def.maximum,
					inclusive: true,
					input,
					inst,
					continue: !def.abort
				});
			};
		});
		const $ZodCheckMinLength = /*@__PURE__*/ $constructor("$ZodCheckMinLength", (inst, def) => {
			var _a;
			$ZodCheck.init(inst, def);
			(_a = inst._zod.def).when ?? (_a.when = (payload) => {
				const val = payload.value;
				return !nullish(val) && val.length !== void 0;
			});
			inst._zod.onattach.push((inst) => {
				const curr = inst._zod.bag.minimum ?? Number.NEGATIVE_INFINITY;
				if (def.minimum > curr) inst._zod.bag.minimum = def.minimum;
			});
			inst._zod.check = (payload) => {
				const input = payload.value;
				if (input.length >= def.minimum) return;
				const origin = getLengthableOrigin(input);
				payload.issues.push({
					origin,
					code: "too_small",
					minimum: def.minimum,
					inclusive: true,
					input,
					inst,
					continue: !def.abort
				});
			};
		});
		const $ZodCheckLengthEquals = /*@__PURE__*/ $constructor("$ZodCheckLengthEquals", (inst, def) => {
			var _a;
			$ZodCheck.init(inst, def);
			(_a = inst._zod.def).when ?? (_a.when = (payload) => {
				const val = payload.value;
				return !nullish(val) && val.length !== void 0;
			});
			inst._zod.onattach.push((inst) => {
				const bag = inst._zod.bag;
				bag.minimum = def.length;
				bag.maximum = def.length;
				bag.length = def.length;
			});
			inst._zod.check = (payload) => {
				const input = payload.value;
				const length = input.length;
				if (length === def.length) return;
				const origin = getLengthableOrigin(input);
				const tooBig = length > def.length;
				payload.issues.push({
					origin,
					...tooBig ? {
						code: "too_big",
						maximum: def.length
					} : {
						code: "too_small",
						minimum: def.length
					},
					inclusive: true,
					exact: true,
					input: payload.value,
					inst,
					continue: !def.abort
				});
			};
		});
		const $ZodCheckStringFormat = /*@__PURE__*/ $constructor("$ZodCheckStringFormat", (inst, def) => {
			var _a, _b;
			$ZodCheck.init(inst, def);
			inst._zod.onattach.push((inst) => {
				const bag = inst._zod.bag;
				bag.format = def.format;
				if (def.pattern) {
					bag.patterns ?? (bag.patterns = /* @__PURE__ */ new Set());
					bag.patterns.add(def.pattern);
				}
			});
			if (def.pattern) (_a = inst._zod).check ?? (_a.check = (payload) => {
				def.pattern.lastIndex = 0;
				if (def.pattern.test(payload.value)) return;
				payload.issues.push({
					origin: "string",
					code: "invalid_format",
					format: def.format,
					input: payload.value,
					...def.pattern ? { pattern: def.pattern.toString() } : {},
					inst,
					continue: !def.abort
				});
			});
			else (_b = inst._zod).check ?? (_b.check = () => {});
		});
		const $ZodCheckRegex = /*@__PURE__*/ $constructor("$ZodCheckRegex", (inst, def) => {
			$ZodCheckStringFormat.init(inst, def);
			inst._zod.check = (payload) => {
				def.pattern.lastIndex = 0;
				if (def.pattern.test(payload.value)) return;
				payload.issues.push({
					origin: "string",
					code: "invalid_format",
					format: "regex",
					input: payload.value,
					pattern: def.pattern.toString(),
					inst,
					continue: !def.abort
				});
			};
		});
		const $ZodCheckLowerCase = /*@__PURE__*/ $constructor("$ZodCheckLowerCase", (inst, def) => {
			def.pattern ?? (def.pattern = lowercase);
			$ZodCheckStringFormat.init(inst, def);
		});
		const $ZodCheckUpperCase = /*@__PURE__*/ $constructor("$ZodCheckUpperCase", (inst, def) => {
			def.pattern ?? (def.pattern = uppercase);
			$ZodCheckStringFormat.init(inst, def);
		});
		const $ZodCheckIncludes = /*@__PURE__*/ $constructor("$ZodCheckIncludes", (inst, def) => {
			$ZodCheck.init(inst, def);
			const escapedRegex = escapeRegex(def.includes);
			const pattern = new RegExp(typeof def.position === "number" ? `^.{${def.position}}${escapedRegex}` : escapedRegex);
			def.pattern = pattern;
			inst._zod.onattach.push((inst) => {
				const bag = inst._zod.bag;
				bag.patterns ?? (bag.patterns = /* @__PURE__ */ new Set());
				bag.patterns.add(pattern);
			});
			inst._zod.check = (payload) => {
				if (payload.value.includes(def.includes, def.position)) return;
				payload.issues.push({
					origin: "string",
					code: "invalid_format",
					format: "includes",
					includes: def.includes,
					input: payload.value,
					inst,
					continue: !def.abort
				});
			};
		});
		const $ZodCheckStartsWith = /*@__PURE__*/ $constructor("$ZodCheckStartsWith", (inst, def) => {
			$ZodCheck.init(inst, def);
			const pattern = new RegExp(`^${escapeRegex(def.prefix)}.*`);
			def.pattern ?? (def.pattern = pattern);
			inst._zod.onattach.push((inst) => {
				const bag = inst._zod.bag;
				bag.patterns ?? (bag.patterns = /* @__PURE__ */ new Set());
				bag.patterns.add(pattern);
			});
			inst._zod.check = (payload) => {
				if (payload.value.startsWith(def.prefix)) return;
				payload.issues.push({
					origin: "string",
					code: "invalid_format",
					format: "starts_with",
					prefix: def.prefix,
					input: payload.value,
					inst,
					continue: !def.abort
				});
			};
		});
		const $ZodCheckEndsWith = /*@__PURE__*/ $constructor("$ZodCheckEndsWith", (inst, def) => {
			$ZodCheck.init(inst, def);
			const pattern = new RegExp(`.*${escapeRegex(def.suffix)}$`);
			def.pattern ?? (def.pattern = pattern);
			inst._zod.onattach.push((inst) => {
				const bag = inst._zod.bag;
				bag.patterns ?? (bag.patterns = /* @__PURE__ */ new Set());
				bag.patterns.add(pattern);
			});
			inst._zod.check = (payload) => {
				if (payload.value.endsWith(def.suffix)) return;
				payload.issues.push({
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
		const $ZodCheckOverwrite = /*@__PURE__*/ $constructor("$ZodCheckOverwrite", (inst, def) => {
			$ZodCheck.init(inst, def);
			inst._zod.check = (payload) => {
				payload.value = def.tx(payload.value);
			};
		});
		// node_modules/zod/v4/core/doc.js
		var Doc = class {
			constructor(args = []) {
				this.content = [];
				this.indent = 0;
				if (this) this.args = args;
			}
			indented(fn) {
				this.indent += 1;
				fn(this);
				this.indent -= 1;
			}
			write(arg) {
				if (typeof arg === "function") {
					arg(this, { execution: "sync" });
					arg(this, { execution: "async" });
					return;
				}
				const lines = arg.split("\n").filter((x) => x);
				const minIndent = Math.min(...lines.map((x) => x.length - x.trimStart().length));
				const dedented = lines.map((x) => x.slice(minIndent)).map((x) => " ".repeat(this.indent * 2) + x);
				for (const line of dedented) this.content.push(line);
			}
			compile() {
				const F = Function;
				const args = this?.args;
				const lines = [...(this?.content ?? [``]).map((x) => `  ${x}`)];
				return new F(...args, lines.join("\n"));
			}
		};
		// node_modules/zod/v4/core/versions.js
		const version = {
			major: 4,
			minor: 4,
			patch: 3
		};
		// node_modules/zod/v4/core/schemas.js
		const $ZodType = /*@__PURE__*/ $constructor("$ZodType", (inst, def) => {
			var _a;
			inst ?? (inst = {});
			inst._zod.def = def;
			inst._zod.bag = inst._zod.bag || {};
			inst._zod.version = version;
			const checks = [...inst._zod.def.checks ?? []];
			if (inst._zod.traits.has("$ZodCheck")) checks.unshift(inst);
			for (const ch of checks) for (const fn of ch._zod.onattach) fn(inst);
			if (checks.length === 0) {
				(_a = inst._zod).deferred ?? (_a.deferred = []);
				inst._zod.deferred?.push(() => {
					inst._zod.run = inst._zod.parse;
				});
			} else {
				const runChecks = (payload, checks, ctx) => {
					let isAborted = aborted(payload);
					let asyncResult;
					for (const ch of checks) {
						if (ch._zod.def.when) {
							if (explicitlyAborted(payload)) continue;
							if (!ch._zod.def.when(payload)) continue;
						} else if (isAborted) continue;
						const currLen = payload.issues.length;
						const _ = ch._zod.check(payload);
						if (_ instanceof Promise && ctx?.async === false) throw new $ZodAsyncError();
						if (asyncResult || _ instanceof Promise) asyncResult = (asyncResult ?? Promise.resolve()).then(async () => {
							await _;
							if (payload.issues.length === currLen) return;
							if (!isAborted) isAborted = aborted(payload, currLen);
						});
						else {
							if (payload.issues.length === currLen) continue;
							if (!isAborted) isAborted = aborted(payload, currLen);
						}
					}
					if (asyncResult) return asyncResult.then(() => {
						return payload;
					});
					return payload;
				};
				const handleCanaryResult = (canary, payload, ctx) => {
					if (aborted(canary)) {
						canary.aborted = true;
						return canary;
					}
					const checkResult = runChecks(payload, checks, ctx);
					if (checkResult instanceof Promise) {
						if (ctx.async === false) throw new $ZodAsyncError();
						return checkResult.then((checkResult) => inst._zod.parse(checkResult, ctx));
					}
					return inst._zod.parse(checkResult, ctx);
				};
				inst._zod.run = (payload, ctx) => {
					if (ctx.skipChecks) return inst._zod.parse(payload, ctx);
					if (ctx.direction === "backward") {
						const canary = inst._zod.parse({
							value: payload.value,
							issues: []
						}, {
							...ctx,
							skipChecks: true
						});
						if (canary instanceof Promise) return canary.then((canary) => {
							return handleCanaryResult(canary, payload, ctx);
						});
						return handleCanaryResult(canary, payload, ctx);
					}
					const result = inst._zod.parse(payload, ctx);
					if (result instanceof Promise) {
						if (ctx.async === false) throw new $ZodAsyncError();
						return result.then((result) => runChecks(result, checks, ctx));
					}
					return runChecks(result, checks, ctx);
				};
			}
			defineLazy(inst, "~standard", () => ({
				validate: (value) => {
					try {
						const r = safeParse$1(inst, value);
						return r.success ? { value: r.data } : { issues: r.error?.issues };
					} catch (_) {
						return safeParseAsync$1(inst, value).then((r) => r.success ? { value: r.data } : { issues: r.error?.issues });
					}
				},
				vendor: "zod",
				version: 1
			}));
		});
		const $ZodString = /*@__PURE__*/ $constructor("$ZodString", (inst, def) => {
			$ZodType.init(inst, def);
			inst._zod.pattern = [...inst?._zod.bag?.patterns ?? []].pop() ?? string$1(inst._zod.bag);
			inst._zod.parse = (payload, _) => {
				if (def.coerce) try {
					payload.value = String(payload.value);
				} catch (_) {}
				if (typeof payload.value === "string") return payload;
				payload.issues.push({
					expected: "string",
					code: "invalid_type",
					input: payload.value,
					inst
				});
				return payload;
			};
		});
		const $ZodStringFormat = /*@__PURE__*/ $constructor("$ZodStringFormat", (inst, def) => {
			$ZodCheckStringFormat.init(inst, def);
			$ZodString.init(inst, def);
		});
		const $ZodGUID = /*@__PURE__*/ $constructor("$ZodGUID", (inst, def) => {
			def.pattern ?? (def.pattern = guid);
			$ZodStringFormat.init(inst, def);
		});
		const $ZodUUID = /*@__PURE__*/ $constructor("$ZodUUID", (inst, def) => {
			if (def.version) {
				const v = {
					v1: 1,
					v2: 2,
					v3: 3,
					v4: 4,
					v5: 5,
					v6: 6,
					v7: 7,
					v8: 8
				}[def.version];
				if (v === void 0) throw new Error(`Invalid UUID version: "${def.version}"`);
				def.pattern ?? (def.pattern = uuid(v));
			} else def.pattern ?? (def.pattern = uuid());
			$ZodStringFormat.init(inst, def);
		});
		const $ZodEmail = /*@__PURE__*/ $constructor("$ZodEmail", (inst, def) => {
			def.pattern ?? (def.pattern = email);
			$ZodStringFormat.init(inst, def);
		});
		const $ZodURL = /*@__PURE__*/ $constructor("$ZodURL", (inst, def) => {
			$ZodStringFormat.init(inst, def);
			inst._zod.check = (payload) => {
				try {
					const trimmed = payload.value.trim();
					if (!def.normalize && def.protocol?.source === httpProtocol.source) {
						if (!/^https?:\/\//i.test(trimmed)) {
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
					}
					const url = new URL(trimmed);
					if (def.hostname) {
						def.hostname.lastIndex = 0;
						if (!def.hostname.test(url.hostname)) payload.issues.push({
							code: "invalid_format",
							format: "url",
							note: "Invalid hostname",
							pattern: def.hostname.source,
							input: payload.value,
							inst,
							continue: !def.abort
						});
					}
					if (def.protocol) {
						def.protocol.lastIndex = 0;
						if (!def.protocol.test(url.protocol.endsWith(":") ? url.protocol.slice(0, -1) : url.protocol)) payload.issues.push({
							code: "invalid_format",
							format: "url",
							note: "Invalid protocol",
							pattern: def.protocol.source,
							input: payload.value,
							inst,
							continue: !def.abort
						});
					}
					if (def.normalize) payload.value = url.href;
					else payload.value = trimmed;
					return;
				} catch (_) {
					payload.issues.push({
						code: "invalid_format",
						format: "url",
						input: payload.value,
						inst,
						continue: !def.abort
					});
				}
			};
		});
		const $ZodEmoji = /*@__PURE__*/ $constructor("$ZodEmoji", (inst, def) => {
			def.pattern ?? (def.pattern = emoji());
			$ZodStringFormat.init(inst, def);
		});
		const $ZodNanoID = /*@__PURE__*/ $constructor("$ZodNanoID", (inst, def) => {
			def.pattern ?? (def.pattern = nanoid);
			$ZodStringFormat.init(inst, def);
		});
		/**
		* @deprecated CUID v1 is deprecated by its authors due to information leakage
		* (timestamps embedded in the id). Use {@link $ZodCUID2} instead.
		* See https://github.com/paralleldrive/cuid.
		*/
		const $ZodCUID = /*@__PURE__*/ $constructor("$ZodCUID", (inst, def) => {
			def.pattern ?? (def.pattern = cuid);
			$ZodStringFormat.init(inst, def);
		});
		const $ZodCUID2 = /*@__PURE__*/ $constructor("$ZodCUID2", (inst, def) => {
			def.pattern ?? (def.pattern = cuid2);
			$ZodStringFormat.init(inst, def);
		});
		const $ZodULID = /*@__PURE__*/ $constructor("$ZodULID", (inst, def) => {
			def.pattern ?? (def.pattern = ulid);
			$ZodStringFormat.init(inst, def);
		});
		const $ZodXID = /*@__PURE__*/ $constructor("$ZodXID", (inst, def) => {
			def.pattern ?? (def.pattern = xid);
			$ZodStringFormat.init(inst, def);
		});
		const $ZodKSUID = /*@__PURE__*/ $constructor("$ZodKSUID", (inst, def) => {
			def.pattern ?? (def.pattern = ksuid);
			$ZodStringFormat.init(inst, def);
		});
		const $ZodISODateTime = /*@__PURE__*/ $constructor("$ZodISODateTime", (inst, def) => {
			def.pattern ?? (def.pattern = datetime$1(def));
			$ZodStringFormat.init(inst, def);
		});
		const $ZodISODate = /*@__PURE__*/ $constructor("$ZodISODate", (inst, def) => {
			def.pattern ?? (def.pattern = date$1);
			$ZodStringFormat.init(inst, def);
		});
		const $ZodISOTime = /*@__PURE__*/ $constructor("$ZodISOTime", (inst, def) => {
			def.pattern ?? (def.pattern = time$1(def));
			$ZodStringFormat.init(inst, def);
		});
		const $ZodISODuration = /*@__PURE__*/ $constructor("$ZodISODuration", (inst, def) => {
			def.pattern ?? (def.pattern = duration$1);
			$ZodStringFormat.init(inst, def);
		});
		const $ZodIPv4 = /*@__PURE__*/ $constructor("$ZodIPv4", (inst, def) => {
			def.pattern ?? (def.pattern = ipv4);
			$ZodStringFormat.init(inst, def);
			inst._zod.bag.format = `ipv4`;
		});
		const $ZodIPv6 = /*@__PURE__*/ $constructor("$ZodIPv6", (inst, def) => {
			def.pattern ?? (def.pattern = ipv6);
			$ZodStringFormat.init(inst, def);
			inst._zod.bag.format = `ipv6`;
			inst._zod.check = (payload) => {
				try {
					new URL(`http://[${payload.value}]`);
				} catch {
					payload.issues.push({
						code: "invalid_format",
						format: "ipv6",
						input: payload.value,
						inst,
						continue: !def.abort
					});
				}
			};
		});
		const $ZodCIDRv4 = /*@__PURE__*/ $constructor("$ZodCIDRv4", (inst, def) => {
			def.pattern ?? (def.pattern = cidrv4);
			$ZodStringFormat.init(inst, def);
		});
		const $ZodCIDRv6 = /*@__PURE__*/ $constructor("$ZodCIDRv6", (inst, def) => {
			def.pattern ?? (def.pattern = cidrv6);
			$ZodStringFormat.init(inst, def);
			inst._zod.check = (payload) => {
				const parts = payload.value.split("/");
				try {
					if (parts.length !== 2) throw new Error();
					const [address, prefix] = parts;
					if (!prefix) throw new Error();
					const prefixNum = Number(prefix);
					if (`${prefixNum}` !== prefix) throw new Error();
					if (prefixNum < 0 || prefixNum > 128) throw new Error();
					new URL(`http://[${address}]`);
				} catch {
					payload.issues.push({
						code: "invalid_format",
						format: "cidrv6",
						input: payload.value,
						inst,
						continue: !def.abort
					});
				}
			};
		});
		function isValidBase64(data) {
			if (data === "") return true;
			if (/\s/.test(data)) return false;
			if (data.length % 4 !== 0) return false;
			try {
				atob(data);
				return true;
			} catch {
				return false;
			}
		}
		const $ZodBase64 = /*@__PURE__*/ $constructor("$ZodBase64", (inst, def) => {
			def.pattern ?? (def.pattern = base64);
			$ZodStringFormat.init(inst, def);
			inst._zod.bag.contentEncoding = "base64";
			inst._zod.check = (payload) => {
				if (isValidBase64(payload.value)) return;
				payload.issues.push({
					code: "invalid_format",
					format: "base64",
					input: payload.value,
					inst,
					continue: !def.abort
				});
			};
		});
		function isValidBase64URL(data) {
			if (!base64url.test(data)) return false;
			const base64 = data.replace(/[-_]/g, (c) => c === "-" ? "+" : "/");
			return isValidBase64(base64.padEnd(Math.ceil(base64.length / 4) * 4, "="));
		}
		const $ZodBase64URL = /*@__PURE__*/ $constructor("$ZodBase64URL", (inst, def) => {
			def.pattern ?? (def.pattern = base64url);
			$ZodStringFormat.init(inst, def);
			inst._zod.bag.contentEncoding = "base64url";
			inst._zod.check = (payload) => {
				if (isValidBase64URL(payload.value)) return;
				payload.issues.push({
					code: "invalid_format",
					format: "base64url",
					input: payload.value,
					inst,
					continue: !def.abort
				});
			};
		});
		const $ZodE164 = /*@__PURE__*/ $constructor("$ZodE164", (inst, def) => {
			def.pattern ?? (def.pattern = e164);
			$ZodStringFormat.init(inst, def);
		});
		function isValidJWT(token, algorithm = null) {
			try {
				const tokensParts = token.split(".");
				if (tokensParts.length !== 3) return false;
				const [header] = tokensParts;
				if (!header) return false;
				const parsedHeader = JSON.parse(atob(header));
				if ("typ" in parsedHeader && parsedHeader?.typ !== "JWT") return false;
				if (!parsedHeader.alg) return false;
				if (algorithm && (!("alg" in parsedHeader) || parsedHeader.alg !== algorithm)) return false;
				return true;
			} catch {
				return false;
			}
		}
		const $ZodJWT = /*@__PURE__*/ $constructor("$ZodJWT", (inst, def) => {
			$ZodStringFormat.init(inst, def);
			inst._zod.check = (payload) => {
				if (isValidJWT(payload.value, def.alg)) return;
				payload.issues.push({
					code: "invalid_format",
					format: "jwt",
					input: payload.value,
					inst,
					continue: !def.abort
				});
			};
		});
		const $ZodNumber = /*@__PURE__*/ $constructor("$ZodNumber", (inst, def) => {
			$ZodType.init(inst, def);
			inst._zod.pattern = inst._zod.bag.pattern ?? number$1;
			inst._zod.parse = (payload, _ctx) => {
				if (def.coerce) try {
					payload.value = Number(payload.value);
				} catch (_) {}
				const input = payload.value;
				if (typeof input === "number" && !Number.isNaN(input) && Number.isFinite(input)) return payload;
				const received = typeof input === "number" ? Number.isNaN(input) ? "NaN" : !Number.isFinite(input) ? "Infinity" : void 0 : void 0;
				payload.issues.push({
					expected: "number",
					code: "invalid_type",
					input,
					inst,
					...received ? { received } : {}
				});
				return payload;
			};
		});
		const $ZodNumberFormat = /*@__PURE__*/ $constructor("$ZodNumberFormat", (inst, def) => {
			$ZodCheckNumberFormat.init(inst, def);
			$ZodNumber.init(inst, def);
		});
		const $ZodBoolean = /*@__PURE__*/ $constructor("$ZodBoolean", (inst, def) => {
			$ZodType.init(inst, def);
			inst._zod.pattern = boolean$1;
			inst._zod.parse = (payload, _ctx) => {
				if (def.coerce) try {
					payload.value = Boolean(payload.value);
				} catch (_) {}
				const input = payload.value;
				if (typeof input === "boolean") return payload;
				payload.issues.push({
					expected: "boolean",
					code: "invalid_type",
					input,
					inst
				});
				return payload;
			};
		});
		const $ZodUnknown = /*@__PURE__*/ $constructor("$ZodUnknown", (inst, def) => {
			$ZodType.init(inst, def);
			inst._zod.parse = (payload) => payload;
		});
		const $ZodNever = /*@__PURE__*/ $constructor("$ZodNever", (inst, def) => {
			$ZodType.init(inst, def);
			inst._zod.parse = (payload, _ctx) => {
				payload.issues.push({
					expected: "never",
					code: "invalid_type",
					input: payload.value,
					inst
				});
				return payload;
			};
		});
		function handleArrayResult(result, final, index) {
			if (result.issues.length) final.issues.push(...prefixIssues(index, result.issues));
			final.value[index] = result.value;
		}
		const $ZodArray = /*@__PURE__*/ $constructor("$ZodArray", (inst, def) => {
			$ZodType.init(inst, def);
			inst._zod.parse = (payload, ctx) => {
				const input = payload.value;
				if (!Array.isArray(input)) {
					payload.issues.push({
						expected: "array",
						code: "invalid_type",
						input,
						inst
					});
					return payload;
				}
				payload.value = Array(input.length);
				const proms = [];
				for (let i = 0; i < input.length; i++) {
					const item = input[i];
					const result = def.element._zod.run({
						value: item,
						issues: []
					}, ctx);
					if (result instanceof Promise) proms.push(result.then((result) => handleArrayResult(result, payload, i)));
					else handleArrayResult(result, payload, i);
				}
				if (proms.length) return Promise.all(proms).then(() => payload);
				return payload;
			};
		});
		function handlePropertyResult(result, final, key, input, isOptionalIn, isOptionalOut) {
			const isPresent = key in input;
			if (result.issues.length) {
				if (isOptionalIn && isOptionalOut && !isPresent) return;
				final.issues.push(...prefixIssues(key, result.issues));
			}
			if (!isPresent && !isOptionalIn) {
				if (!result.issues.length) final.issues.push({
					code: "invalid_type",
					expected: "nonoptional",
					input: void 0,
					path: [key]
				});
				return;
			}
			if (result.value === void 0) {
				if (isPresent) final.value[key] = void 0;
			} else final.value[key] = result.value;
		}
		function normalizeDef(def) {
			const keys = Object.keys(def.shape);
			for (const k of keys) if (!def.shape?.[k]?._zod?.traits?.has("$ZodType")) throw new Error(`Invalid element at key "${k}": expected a Zod schema`);
			const okeys = optionalKeys(def.shape);
			return {
				...def,
				keys,
				keySet: new Set(keys),
				numKeys: keys.length,
				optionalKeys: new Set(okeys)
			};
		}
		function handleCatchall(proms, input, payload, ctx, def, inst) {
			const unrecognized = [];
			const keySet = def.keySet;
			const _catchall = def.catchall._zod;
			const t = _catchall.def.type;
			const isOptionalIn = _catchall.optin === "optional";
			const isOptionalOut = _catchall.optout === "optional";
			for (const key in input) {
				if (key === "__proto__") continue;
				if (keySet.has(key)) continue;
				if (t === "never") {
					unrecognized.push(key);
					continue;
				}
				const r = _catchall.run({
					value: input[key],
					issues: []
				}, ctx);
				if (r instanceof Promise) proms.push(r.then((r) => handlePropertyResult(r, payload, key, input, isOptionalIn, isOptionalOut)));
				else handlePropertyResult(r, payload, key, input, isOptionalIn, isOptionalOut);
			}
			if (unrecognized.length) payload.issues.push({
				code: "unrecognized_keys",
				keys: unrecognized,
				input,
				inst
			});
			if (!proms.length) return payload;
			return Promise.all(proms).then(() => {
				return payload;
			});
		}
		const $ZodObject = /*@__PURE__*/ $constructor("$ZodObject", (inst, def) => {
			$ZodType.init(inst, def);
			if (!Object.getOwnPropertyDescriptor(def, "shape")?.get) {
				const sh = def.shape;
				Object.defineProperty(def, "shape", { get: () => {
					const newSh = { ...sh };
					Object.defineProperty(def, "shape", { value: newSh });
					return newSh;
				} });
			}
			const _normalized = cached(() => normalizeDef(def));
			defineLazy(inst._zod, "propValues", () => {
				const shape = def.shape;
				const propValues = {};
				for (const key in shape) {
					const field = shape[key]._zod;
					if (field.values) {
						propValues[key] ?? (propValues[key] = /* @__PURE__ */ new Set());
						for (const v of field.values) propValues[key].add(v);
					}
				}
				return propValues;
			});
			const isObject$1 = isObject;
			const catchall = def.catchall;
			let value;
			inst._zod.parse = (payload, ctx) => {
				value ?? (value = _normalized.value);
				const input = payload.value;
				if (!isObject$1(input)) {
					payload.issues.push({
						expected: "object",
						code: "invalid_type",
						input,
						inst
					});
					return payload;
				}
				payload.value = {};
				const proms = [];
				const shape = value.shape;
				for (const key of value.keys) {
					const el = shape[key];
					const isOptionalIn = el._zod.optin === "optional";
					const isOptionalOut = el._zod.optout === "optional";
					const r = el._zod.run({
						value: input[key],
						issues: []
					}, ctx);
					if (r instanceof Promise) proms.push(r.then((r) => handlePropertyResult(r, payload, key, input, isOptionalIn, isOptionalOut)));
					else handlePropertyResult(r, payload, key, input, isOptionalIn, isOptionalOut);
				}
				if (!catchall) return proms.length ? Promise.all(proms).then(() => payload) : payload;
				return handleCatchall(proms, input, payload, ctx, _normalized.value, inst);
			};
		});
		const $ZodObjectJIT = /*@__PURE__*/ $constructor("$ZodObjectJIT", (inst, def) => {
			$ZodObject.init(inst, def);
			const superParse = inst._zod.parse;
			const _normalized = cached(() => normalizeDef(def));
			const generateFastpass = (shape) => {
				const doc = new Doc([
					"shape",
					"payload",
					"ctx"
				]);
				const normalized = _normalized.value;
				const parseStr = (key) => {
					const k = esc(key);
					return `shape[${k}]._zod.run({ value: input[${k}], issues: [] }, ctx)`;
				};
				doc.write(`const input = payload.value;`);
				const ids = Object.create(null);
				let counter = 0;
				for (const key of normalized.keys) ids[key] = `key_${counter++}`;
				doc.write(`const newResult = {};`);
				for (const key of normalized.keys) {
					const id = ids[key];
					const k = esc(key);
					const schema = shape[key];
					const isOptionalIn = schema?._zod?.optin === "optional";
					const isOptionalOut = schema?._zod?.optout === "optional";
					doc.write(`const ${id} = ${parseStr(key)};`);
					if (isOptionalIn && isOptionalOut) doc.write(`
        if (${id}.issues.length) {
          if (${k} in input) {
            payload.issues = payload.issues.concat(${id}.issues.map(iss => ({
              ...iss,
              path: iss.path ? [${k}, ...iss.path] : [${k}]
            })));
          }
        }
        
        if (${id}.value === undefined) {
          if (${k} in input) {
            newResult[${k}] = undefined;
          }
        } else {
          newResult[${k}] = ${id}.value;
        }
        
      `);
					else if (!isOptionalIn) doc.write(`
        const ${id}_present = ${k} in input;
        if (${id}.issues.length) {
          payload.issues = payload.issues.concat(${id}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${k}, ...iss.path] : [${k}]
          })));
        }
        if (!${id}_present && !${id}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${k}]
          });
        }

        if (${id}_present) {
          if (${id}.value === undefined) {
            newResult[${k}] = undefined;
          } else {
            newResult[${k}] = ${id}.value;
          }
        }

      `);
					else doc.write(`
        if (${id}.issues.length) {
          payload.issues = payload.issues.concat(${id}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${k}, ...iss.path] : [${k}]
          })));
        }
        
        if (${id}.value === undefined) {
          if (${k} in input) {
            newResult[${k}] = undefined;
          }
        } else {
          newResult[${k}] = ${id}.value;
        }
        
      `);
				}
				doc.write(`payload.value = newResult;`);
				doc.write(`return payload;`);
				const fn = doc.compile();
				return (payload, ctx) => fn(shape, payload, ctx);
			};
			let fastpass;
			const isObject$2 = isObject;
			const jit = !globalConfig.jitless;
			const fastEnabled = jit && allowsEval.value;
			const catchall = def.catchall;
			let value;
			inst._zod.parse = (payload, ctx) => {
				value ?? (value = _normalized.value);
				const input = payload.value;
				if (!isObject$2(input)) {
					payload.issues.push({
						expected: "object",
						code: "invalid_type",
						input,
						inst
					});
					return payload;
				}
				if (jit && fastEnabled && ctx?.async === false && ctx.jitless !== true) {
					if (!fastpass) fastpass = generateFastpass(def.shape);
					payload = fastpass(payload, ctx);
					if (!catchall) return payload;
					return handleCatchall([], input, payload, ctx, value, inst);
				}
				return superParse(payload, ctx);
			};
		});
		function handleUnionResults(results, final, inst, ctx) {
			for (const result of results) if (result.issues.length === 0) {
				final.value = result.value;
				return final;
			}
			const nonaborted = results.filter((r) => !aborted(r));
			if (nonaborted.length === 1) {
				final.value = nonaborted[0].value;
				return nonaborted[0];
			}
			final.issues.push({
				code: "invalid_union",
				input: final.value,
				inst,
				errors: results.map((result) => result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
			});
			return final;
		}
		const $ZodUnion = /*@__PURE__*/ $constructor("$ZodUnion", (inst, def) => {
			$ZodType.init(inst, def);
			defineLazy(inst._zod, "optin", () => def.options.some((o) => o._zod.optin === "optional") ? "optional" : void 0);
			defineLazy(inst._zod, "optout", () => def.options.some((o) => o._zod.optout === "optional") ? "optional" : void 0);
			defineLazy(inst._zod, "values", () => {
				if (def.options.every((o) => o._zod.values)) return new Set(def.options.flatMap((option) => Array.from(option._zod.values)));
			});
			defineLazy(inst._zod, "pattern", () => {
				if (def.options.every((o) => o._zod.pattern)) {
					const patterns = def.options.map((o) => o._zod.pattern);
					return new RegExp(`^(${patterns.map((p) => cleanRegex(p.source)).join("|")})$`);
				}
			});
			const first = def.options.length === 1 ? def.options[0]._zod.run : null;
			inst._zod.parse = (payload, ctx) => {
				if (first) return first(payload, ctx);
				let async = false;
				const results = [];
				for (const option of def.options) {
					const result = option._zod.run({
						value: payload.value,
						issues: []
					}, ctx);
					if (result instanceof Promise) {
						results.push(result);
						async = true;
					} else {
						if (result.issues.length === 0) return result;
						results.push(result);
					}
				}
				if (!async) return handleUnionResults(results, payload, inst, ctx);
				return Promise.all(results).then((results) => {
					return handleUnionResults(results, payload, inst, ctx);
				});
			};
		});
		const $ZodIntersection = /*@__PURE__*/ $constructor("$ZodIntersection", (inst, def) => {
			$ZodType.init(inst, def);
			inst._zod.parse = (payload, ctx) => {
				const input = payload.value;
				const left = def.left._zod.run({
					value: input,
					issues: []
				}, ctx);
				const right = def.right._zod.run({
					value: input,
					issues: []
				}, ctx);
				if (left instanceof Promise || right instanceof Promise) return Promise.all([left, right]).then(([left, right]) => {
					return handleIntersectionResults(payload, left, right);
				});
				return handleIntersectionResults(payload, left, right);
			};
		});
		function mergeValues(a, b) {
			if (a === b) return {
				valid: true,
				data: a
			};
			if (a instanceof Date && b instanceof Date && +a === +b) return {
				valid: true,
				data: a
			};
			if (isPlainObject(a) && isPlainObject(b)) {
				const bKeys = Object.keys(b);
				const sharedKeys = Object.keys(a).filter((key) => bKeys.indexOf(key) !== -1);
				const newObj = {
					...a,
					...b
				};
				for (const key of sharedKeys) {
					const sharedValue = mergeValues(a[key], b[key]);
					if (!sharedValue.valid) return {
						valid: false,
						mergeErrorPath: [key, ...sharedValue.mergeErrorPath]
					};
					newObj[key] = sharedValue.data;
				}
				return {
					valid: true,
					data: newObj
				};
			}
			if (Array.isArray(a) && Array.isArray(b)) {
				if (a.length !== b.length) return {
					valid: false,
					mergeErrorPath: []
				};
				const newArray = [];
				for (let index = 0; index < a.length; index++) {
					const itemA = a[index];
					const itemB = b[index];
					const sharedValue = mergeValues(itemA, itemB);
					if (!sharedValue.valid) return {
						valid: false,
						mergeErrorPath: [index, ...sharedValue.mergeErrorPath]
					};
					newArray.push(sharedValue.data);
				}
				return {
					valid: true,
					data: newArray
				};
			}
			return {
				valid: false,
				mergeErrorPath: []
			};
		}
		function handleIntersectionResults(result, left, right) {
			const unrecKeys = /* @__PURE__ */ new Map();
			let unrecIssue;
			for (const iss of left.issues) if (iss.code === "unrecognized_keys") {
				unrecIssue ?? (unrecIssue = iss);
				for (const k of iss.keys) {
					if (!unrecKeys.has(k)) unrecKeys.set(k, {});
					unrecKeys.get(k).l = true;
				}
			} else result.issues.push(iss);
			for (const iss of right.issues) if (iss.code === "unrecognized_keys") for (const k of iss.keys) {
				if (!unrecKeys.has(k)) unrecKeys.set(k, {});
				unrecKeys.get(k).r = true;
			}
			else result.issues.push(iss);
			const bothKeys = [...unrecKeys].filter(([, f]) => f.l && f.r).map(([k]) => k);
			if (bothKeys.length && unrecIssue) result.issues.push({
				...unrecIssue,
				keys: bothKeys
			});
			if (aborted(result)) return result;
			const merged = mergeValues(left.value, right.value);
			if (!merged.valid) throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(merged.mergeErrorPath)}`);
			result.value = merged.data;
			return result;
		}
		const $ZodRecord = /*@__PURE__*/ $constructor("$ZodRecord", (inst, def) => {
			$ZodType.init(inst, def);
			inst._zod.parse = (payload, ctx) => {
				const input = payload.value;
				if (!isPlainObject(input)) {
					payload.issues.push({
						expected: "record",
						code: "invalid_type",
						input,
						inst
					});
					return payload;
				}
				const proms = [];
				const values = def.keyType._zod.values;
				if (values) {
					payload.value = {};
					const recordKeys = /* @__PURE__ */ new Set();
					for (const key of values) if (typeof key === "string" || typeof key === "number" || typeof key === "symbol") {
						recordKeys.add(typeof key === "number" ? key.toString() : key);
						const keyResult = def.keyType._zod.run({
							value: key,
							issues: []
						}, ctx);
						if (keyResult instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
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
						const outKey = keyResult.value;
						const result = def.valueType._zod.run({
							value: input[key],
							issues: []
						}, ctx);
						if (result instanceof Promise) proms.push(result.then((result) => {
							if (result.issues.length) payload.issues.push(...prefixIssues(key, result.issues));
							payload.value[outKey] = result.value;
						}));
						else {
							if (result.issues.length) payload.issues.push(...prefixIssues(key, result.issues));
							payload.value[outKey] = result.value;
						}
					}
					let unrecognized;
					for (const key in input) if (!recordKeys.has(key)) {
						unrecognized = unrecognized ?? [];
						unrecognized.push(key);
					}
					if (unrecognized && unrecognized.length > 0) payload.issues.push({
						code: "unrecognized_keys",
						input,
						inst,
						keys: unrecognized
					});
				} else {
					payload.value = {};
					for (const key of Reflect.ownKeys(input)) {
						if (key === "__proto__") continue;
						if (!Object.prototype.propertyIsEnumerable.call(input, key)) continue;
						let keyResult = def.keyType._zod.run({
							value: key,
							issues: []
						}, ctx);
						if (keyResult instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
						if (typeof key === "string" && number$1.test(key) && keyResult.issues.length) {
							const retryResult = def.keyType._zod.run({
								value: Number(key),
								issues: []
							}, ctx);
							if (retryResult instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
							if (retryResult.issues.length === 0) keyResult = retryResult;
						}
						if (keyResult.issues.length) {
							if (def.mode === "loose") payload.value[key] = input[key];
							else payload.issues.push({
								code: "invalid_key",
								origin: "record",
								issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config())),
								input: key,
								path: [key],
								inst
							});
							continue;
						}
						const result = def.valueType._zod.run({
							value: input[key],
							issues: []
						}, ctx);
						if (result instanceof Promise) proms.push(result.then((result) => {
							if (result.issues.length) payload.issues.push(...prefixIssues(key, result.issues));
							payload.value[keyResult.value] = result.value;
						}));
						else {
							if (result.issues.length) payload.issues.push(...prefixIssues(key, result.issues));
							payload.value[keyResult.value] = result.value;
						}
					}
				}
				if (proms.length) return Promise.all(proms).then(() => payload);
				return payload;
			};
		});
		const $ZodEnum = /*@__PURE__*/ $constructor("$ZodEnum", (inst, def) => {
			$ZodType.init(inst, def);
			const values = getEnumValues(def.entries);
			const valuesSet = new Set(values);
			inst._zod.values = valuesSet;
			inst._zod.pattern = new RegExp(`^(${values.filter((k) => propertyKeyTypes.has(typeof k)).map((o) => typeof o === "string" ? escapeRegex(o) : o.toString()).join("|")})$`);
			inst._zod.parse = (payload, _ctx) => {
				const input = payload.value;
				if (valuesSet.has(input)) return payload;
				payload.issues.push({
					code: "invalid_value",
					values,
					input,
					inst
				});
				return payload;
			};
		});
		const $ZodLiteral = /*@__PURE__*/ $constructor("$ZodLiteral", (inst, def) => {
			$ZodType.init(inst, def);
			if (def.values.length === 0) throw new Error("Cannot create literal schema with no valid values");
			const values = new Set(def.values);
			inst._zod.values = values;
			inst._zod.pattern = new RegExp(`^(${def.values.map((o) => typeof o === "string" ? escapeRegex(o) : o ? escapeRegex(o.toString()) : String(o)).join("|")})$`);
			inst._zod.parse = (payload, _ctx) => {
				const input = payload.value;
				if (values.has(input)) return payload;
				payload.issues.push({
					code: "invalid_value",
					values: def.values,
					input,
					inst
				});
				return payload;
			};
		});
		const $ZodTransform = /*@__PURE__*/ $constructor("$ZodTransform", (inst, def) => {
			$ZodType.init(inst, def);
			inst._zod.optin = "optional";
			inst._zod.parse = (payload, ctx) => {
				if (ctx.direction === "backward") throw new $ZodEncodeError(inst.constructor.name);
				const _out = def.transform(payload.value, payload);
				if (ctx.async) return (_out instanceof Promise ? _out : Promise.resolve(_out)).then((output) => {
					payload.value = output;
					payload.fallback = true;
					return payload;
				});
				if (_out instanceof Promise) throw new $ZodAsyncError();
				payload.value = _out;
				payload.fallback = true;
				return payload;
			};
		});
		function handleOptionalResult(result, input) {
			if (input === void 0 && (result.issues.length || result.fallback)) return {
				issues: [],
				value: void 0
			};
			return result;
		}
		const $ZodOptional = /*@__PURE__*/ $constructor("$ZodOptional", (inst, def) => {
			$ZodType.init(inst, def);
			inst._zod.optin = "optional";
			inst._zod.optout = "optional";
			defineLazy(inst._zod, "values", () => {
				return def.innerType._zod.values ? /* @__PURE__ */ new Set([...def.innerType._zod.values, void 0]) : void 0;
			});
			defineLazy(inst._zod, "pattern", () => {
				const pattern = def.innerType._zod.pattern;
				return pattern ? new RegExp(`^(${cleanRegex(pattern.source)})?$`) : void 0;
			});
			inst._zod.parse = (payload, ctx) => {
				if (def.innerType._zod.optin === "optional") {
					const input = payload.value;
					const result = def.innerType._zod.run(payload, ctx);
					if (result instanceof Promise) return result.then((r) => handleOptionalResult(r, input));
					return handleOptionalResult(result, input);
				}
				if (payload.value === void 0) return payload;
				return def.innerType._zod.run(payload, ctx);
			};
		});
		const $ZodExactOptional = /*@__PURE__*/ $constructor("$ZodExactOptional", (inst, def) => {
			$ZodOptional.init(inst, def);
			defineLazy(inst._zod, "values", () => def.innerType._zod.values);
			defineLazy(inst._zod, "pattern", () => def.innerType._zod.pattern);
			inst._zod.parse = (payload, ctx) => {
				return def.innerType._zod.run(payload, ctx);
			};
		});
		const $ZodNullable = /*@__PURE__*/ $constructor("$ZodNullable", (inst, def) => {
			$ZodType.init(inst, def);
			defineLazy(inst._zod, "optin", () => def.innerType._zod.optin);
			defineLazy(inst._zod, "optout", () => def.innerType._zod.optout);
			defineLazy(inst._zod, "pattern", () => {
				const pattern = def.innerType._zod.pattern;
				return pattern ? new RegExp(`^(${cleanRegex(pattern.source)}|null)$`) : void 0;
			});
			defineLazy(inst._zod, "values", () => {
				return def.innerType._zod.values ? /* @__PURE__ */ new Set([...def.innerType._zod.values, null]) : void 0;
			});
			inst._zod.parse = (payload, ctx) => {
				if (payload.value === null) return payload;
				return def.innerType._zod.run(payload, ctx);
			};
		});
		const $ZodDefault = /*@__PURE__*/ $constructor("$ZodDefault", (inst, def) => {
			$ZodType.init(inst, def);
			inst._zod.optin = "optional";
			defineLazy(inst._zod, "values", () => def.innerType._zod.values);
			inst._zod.parse = (payload, ctx) => {
				if (ctx.direction === "backward") return def.innerType._zod.run(payload, ctx);
				if (payload.value === void 0) {
					payload.value = def.defaultValue;
					/**
					* $ZodDefault returns the default value immediately in forward direction.
					* It doesn't pass the default value into the validator ("prefault"). There's no reason to pass the default value through validation. The validity of the default is enforced by TypeScript statically. Otherwise, it's the responsibility of the user to ensure the default is valid. In the case of pipes with divergent in/out types, you can specify the default on the `in` schema of your ZodPipe to set a "prefault" for the pipe.   */
					return payload;
				}
				const result = def.innerType._zod.run(payload, ctx);
				if (result instanceof Promise) return result.then((result) => handleDefaultResult(result, def));
				return handleDefaultResult(result, def);
			};
		});
		function handleDefaultResult(payload, def) {
			if (payload.value === void 0) payload.value = def.defaultValue;
			return payload;
		}
		const $ZodPrefault = /*@__PURE__*/ $constructor("$ZodPrefault", (inst, def) => {
			$ZodType.init(inst, def);
			inst._zod.optin = "optional";
			defineLazy(inst._zod, "values", () => def.innerType._zod.values);
			inst._zod.parse = (payload, ctx) => {
				if (ctx.direction === "backward") return def.innerType._zod.run(payload, ctx);
				if (payload.value === void 0) payload.value = def.defaultValue;
				return def.innerType._zod.run(payload, ctx);
			};
		});
		const $ZodNonOptional = /*@__PURE__*/ $constructor("$ZodNonOptional", (inst, def) => {
			$ZodType.init(inst, def);
			defineLazy(inst._zod, "values", () => {
				const v = def.innerType._zod.values;
				return v ? new Set([...v].filter((x) => x !== void 0)) : void 0;
			});
			inst._zod.parse = (payload, ctx) => {
				const result = def.innerType._zod.run(payload, ctx);
				if (result instanceof Promise) return result.then((result) => handleNonOptionalResult(result, inst));
				return handleNonOptionalResult(result, inst);
			};
		});
		function handleNonOptionalResult(payload, inst) {
			if (!payload.issues.length && payload.value === void 0) payload.issues.push({
				code: "invalid_type",
				expected: "nonoptional",
				input: payload.value,
				inst
			});
			return payload;
		}
		const $ZodCatch = /*@__PURE__*/ $constructor("$ZodCatch", (inst, def) => {
			$ZodType.init(inst, def);
			inst._zod.optin = "optional";
			defineLazy(inst._zod, "optout", () => def.innerType._zod.optout);
			defineLazy(inst._zod, "values", () => def.innerType._zod.values);
			inst._zod.parse = (payload, ctx) => {
				if (ctx.direction === "backward") return def.innerType._zod.run(payload, ctx);
				const result = def.innerType._zod.run(payload, ctx);
				if (result instanceof Promise) return result.then((result) => {
					payload.value = result.value;
					if (result.issues.length) {
						payload.value = def.catchValue({
							...payload,
							error: { issues: result.issues.map((iss) => finalizeIssue(iss, ctx, config())) },
							input: payload.value
						});
						payload.issues = [];
						payload.fallback = true;
					}
					return payload;
				});
				payload.value = result.value;
				if (result.issues.length) {
					payload.value = def.catchValue({
						...payload,
						error: { issues: result.issues.map((iss) => finalizeIssue(iss, ctx, config())) },
						input: payload.value
					});
					payload.issues = [];
					payload.fallback = true;
				}
				return payload;
			};
		});
		const $ZodPipe = /*@__PURE__*/ $constructor("$ZodPipe", (inst, def) => {
			$ZodType.init(inst, def);
			defineLazy(inst._zod, "values", () => def.in._zod.values);
			defineLazy(inst._zod, "optin", () => def.in._zod.optin);
			defineLazy(inst._zod, "optout", () => def.out._zod.optout);
			defineLazy(inst._zod, "propValues", () => def.in._zod.propValues);
			inst._zod.parse = (payload, ctx) => {
				if (ctx.direction === "backward") {
					const right = def.out._zod.run(payload, ctx);
					if (right instanceof Promise) return right.then((right) => handlePipeResult(right, def.in, ctx));
					return handlePipeResult(right, def.in, ctx);
				}
				const left = def.in._zod.run(payload, ctx);
				if (left instanceof Promise) return left.then((left) => handlePipeResult(left, def.out, ctx));
				return handlePipeResult(left, def.out, ctx);
			};
		});
		function handlePipeResult(left, next, ctx) {
			if (left.issues.length) {
				left.aborted = true;
				return left;
			}
			return next._zod.run({
				value: left.value,
				issues: left.issues,
				fallback: left.fallback
			}, ctx);
		}
		const $ZodReadonly = /*@__PURE__*/ $constructor("$ZodReadonly", (inst, def) => {
			$ZodType.init(inst, def);
			defineLazy(inst._zod, "propValues", () => def.innerType._zod.propValues);
			defineLazy(inst._zod, "values", () => def.innerType._zod.values);
			defineLazy(inst._zod, "optin", () => def.innerType?._zod?.optin);
			defineLazy(inst._zod, "optout", () => def.innerType?._zod?.optout);
			inst._zod.parse = (payload, ctx) => {
				if (ctx.direction === "backward") return def.innerType._zod.run(payload, ctx);
				const result = def.innerType._zod.run(payload, ctx);
				if (result instanceof Promise) return result.then(handleReadonlyResult);
				return handleReadonlyResult(result);
			};
		});
		function handleReadonlyResult(payload) {
			payload.value = Object.freeze(payload.value);
			return payload;
		}
		const $ZodCustom = /*@__PURE__*/ $constructor("$ZodCustom", (inst, def) => {
			$ZodCheck.init(inst, def);
			$ZodType.init(inst, def);
			inst._zod.parse = (payload, _) => {
				return payload;
			};
			inst._zod.check = (payload) => {
				const input = payload.value;
				const r = def.fn(input);
				if (r instanceof Promise) return r.then((r) => handleRefineResult(r, payload, input, inst));
				handleRefineResult(r, payload, input, inst);
			};
		});
		function handleRefineResult(result, payload, input, inst) {
			if (!result) {
				const _iss = {
					code: "custom",
					input,
					inst,
					path: [...inst._zod.def.path ?? []],
					continue: !inst._zod.def.abort
				};
				if (inst._zod.def.params) _iss.params = inst._zod.def.params;
				payload.issues.push(issue(_iss));
			}
		}
		// node_modules/zod/v4/core/registries.js
		var _a;
		var $ZodRegistry = class {
			constructor() {
				this._map = /* @__PURE__ */ new WeakMap();
				this._idmap = /* @__PURE__ */ new Map();
			}
			add(schema, ..._meta) {
				const meta = _meta[0];
				this._map.set(schema, meta);
				if (meta && typeof meta === "object" && "id" in meta) this._idmap.set(meta.id, schema);
				return this;
			}
			clear() {
				this._map = /* @__PURE__ */ new WeakMap();
				this._idmap = /* @__PURE__ */ new Map();
				return this;
			}
			remove(schema) {
				const meta = this._map.get(schema);
				if (meta && typeof meta === "object" && "id" in meta) this._idmap.delete(meta.id);
				this._map.delete(schema);
				return this;
			}
			get(schema) {
				const p = schema._zod.parent;
				if (p) {
					const pm = { ...this.get(p) ?? {} };
					delete pm.id;
					const f = {
						...pm,
						...this._map.get(schema)
					};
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
		(_a = globalThis).__zod_globalRegistry ?? (_a.__zod_globalRegistry = registry());
		const globalRegistry = globalThis.__zod_globalRegistry;
		// node_modules/zod/v4/core/api.js
		// @__NO_SIDE_EFFECTS__
		function _string(Class, params) {
			return new Class({
				type: "string",
				...normalizeParams(params)
			});
		}
		// @__NO_SIDE_EFFECTS__
		function _email(Class, params) {
			return new Class({
				type: "string",
				format: "email",
				check: "string_format",
				abort: false,
				...normalizeParams(params)
			});
		}
		// @__NO_SIDE_EFFECTS__
		function _guid(Class, params) {
			return new Class({
				type: "string",
				format: "guid",
				check: "string_format",
				abort: false,
				...normalizeParams(params)
			});
		}
		// @__NO_SIDE_EFFECTS__
		function _uuid(Class, params) {
			return new Class({
				type: "string",
				format: "uuid",
				check: "string_format",
				abort: false,
				...normalizeParams(params)
			});
		}
		// @__NO_SIDE_EFFECTS__
		function _uuidv4(Class, params) {
			return new Class({
				type: "string",
				format: "uuid",
				check: "string_format",
				abort: false,
				version: "v4",
				...normalizeParams(params)
			});
		}
		// @__NO_SIDE_EFFECTS__
		function _uuidv6(Class, params) {
			return new Class({
				type: "string",
				format: "uuid",
				check: "string_format",
				abort: false,
				version: "v6",
				...normalizeParams(params)
			});
		}
		// @__NO_SIDE_EFFECTS__
		function _uuidv7(Class, params) {
			return new Class({
				type: "string",
				format: "uuid",
				check: "string_format",
				abort: false,
				version: "v7",
				...normalizeParams(params)
			});
		}
		// @__NO_SIDE_EFFECTS__
		function _url(Class, params) {
			return new Class({
				type: "string",
				format: "url",
				check: "string_format",
				abort: false,
				...normalizeParams(params)
			});
		}
		// @__NO_SIDE_EFFECTS__
		function _emoji(Class, params) {
			return new Class({
				type: "string",
				format: "emoji",
				check: "string_format",
				abort: false,
				...normalizeParams(params)
			});
		}
		// @__NO_SIDE_EFFECTS__
		function _nanoid(Class, params) {
			return new Class({
				type: "string",
				format: "nanoid",
				check: "string_format",
				abort: false,
				...normalizeParams(params)
			});
		}
		/**
		* @deprecated CUID v1 is deprecated by its authors due to information leakage
		* (timestamps embedded in the id). Use {@link _cuid2} instead.
		* See https://github.com/paralleldrive/cuid.
		*/
		// @__NO_SIDE_EFFECTS__
		function _cuid(Class, params) {
			return new Class({
				type: "string",
				format: "cuid",
				check: "string_format",
				abort: false,
				...normalizeParams(params)
			});
		}
		// @__NO_SIDE_EFFECTS__
		function _cuid2(Class, params) {
			return new Class({
				type: "string",
				format: "cuid2",
				check: "string_format",
				abort: false,
				...normalizeParams(params)
			});
		}
		// @__NO_SIDE_EFFECTS__
		function _ulid(Class, params) {
			return new Class({
				type: "string",
				format: "ulid",
				check: "string_format",
				abort: false,
				...normalizeParams(params)
			});
		}
		// @__NO_SIDE_EFFECTS__
		function _xid(Class, params) {
			return new Class({
				type: "string",
				format: "xid",
				check: "string_format",
				abort: false,
				...normalizeParams(params)
			});
		}
		// @__NO_SIDE_EFFECTS__
		function _ksuid(Class, params) {
			return new Class({
				type: "string",
				format: "ksuid",
				check: "string_format",
				abort: false,
				...normalizeParams(params)
			});
		}
		// @__NO_SIDE_EFFECTS__
		function _ipv4(Class, params) {
			return new Class({
				type: "string",
				format: "ipv4",
				check: "string_format",
				abort: false,
				...normalizeParams(params)
			});
		}
		// @__NO_SIDE_EFFECTS__
		function _ipv6(Class, params) {
			return new Class({
				type: "string",
				format: "ipv6",
				check: "string_format",
				abort: false,
				...normalizeParams(params)
			});
		}
		// @__NO_SIDE_EFFECTS__
		function _cidrv4(Class, params) {
			return new Class({
				type: "string",
				format: "cidrv4",
				check: "string_format",
				abort: false,
				...normalizeParams(params)
			});
		}
		// @__NO_SIDE_EFFECTS__
		function _cidrv6(Class, params) {
			return new Class({
				type: "string",
				format: "cidrv6",
				check: "string_format",
				abort: false,
				...normalizeParams(params)
			});
		}
		// @__NO_SIDE_EFFECTS__
		function _base64(Class, params) {
			return new Class({
				type: "string",
				format: "base64",
				check: "string_format",
				abort: false,
				...normalizeParams(params)
			});
		}
		// @__NO_SIDE_EFFECTS__
		function _base64url(Class, params) {
			return new Class({
				type: "string",
				format: "base64url",
				check: "string_format",
				abort: false,
				...normalizeParams(params)
			});
		}
		// @__NO_SIDE_EFFECTS__
		function _e164(Class, params) {
			return new Class({
				type: "string",
				format: "e164",
				check: "string_format",
				abort: false,
				...normalizeParams(params)
			});
		}
		// @__NO_SIDE_EFFECTS__
		function _jwt(Class, params) {
			return new Class({
				type: "string",
				format: "jwt",
				check: "string_format",
				abort: false,
				...normalizeParams(params)
			});
		}
		// @__NO_SIDE_EFFECTS__
		function _isoDateTime(Class, params) {
			return new Class({
				type: "string",
				format: "datetime",
				check: "string_format",
				offset: false,
				local: false,
				precision: null,
				...normalizeParams(params)
			});
		}
		// @__NO_SIDE_EFFECTS__
		function _isoDate(Class, params) {
			return new Class({
				type: "string",
				format: "date",
				check: "string_format",
				...normalizeParams(params)
			});
		}
		// @__NO_SIDE_EFFECTS__
		function _isoTime(Class, params) {
			return new Class({
				type: "string",
				format: "time",
				check: "string_format",
				precision: null,
				...normalizeParams(params)
			});
		}
		// @__NO_SIDE_EFFECTS__
		function _isoDuration(Class, params) {
			return new Class({
				type: "string",
				format: "duration",
				check: "string_format",
				...normalizeParams(params)
			});
		}
		// @__NO_SIDE_EFFECTS__
		function _number(Class, params) {
			return new Class({
				type: "number",
				checks: [],
				...normalizeParams(params)
			});
		}
		// @__NO_SIDE_EFFECTS__
		function _int(Class, params) {
			return new Class({
				type: "number",
				check: "number_format",
				abort: false,
				format: "safeint",
				...normalizeParams(params)
			});
		}
		// @__NO_SIDE_EFFECTS__
		function _boolean(Class, params) {
			return new Class({
				type: "boolean",
				...normalizeParams(params)
			});
		}
		// @__NO_SIDE_EFFECTS__
		function _unknown(Class) {
			return new Class({ type: "unknown" });
		}
		// @__NO_SIDE_EFFECTS__
		function _never(Class, params) {
			return new Class({
				type: "never",
				...normalizeParams(params)
			});
		}
		// @__NO_SIDE_EFFECTS__
		function _lt(value, params) {
			return new $ZodCheckLessThan({
				check: "less_than",
				...normalizeParams(params),
				value,
				inclusive: false
			});
		}
		// @__NO_SIDE_EFFECTS__
		function _lte(value, params) {
			return new $ZodCheckLessThan({
				check: "less_than",
				...normalizeParams(params),
				value,
				inclusive: true
			});
		}
		// @__NO_SIDE_EFFECTS__
		function _gt(value, params) {
			return new $ZodCheckGreaterThan({
				check: "greater_than",
				...normalizeParams(params),
				value,
				inclusive: false
			});
		}
		// @__NO_SIDE_EFFECTS__
		function _gte(value, params) {
			return new $ZodCheckGreaterThan({
				check: "greater_than",
				...normalizeParams(params),
				value,
				inclusive: true
			});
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
		function _overwrite(tx) {
			return new $ZodCheckOverwrite({
				check: "overwrite",
				tx
			});
		}
		// @__NO_SIDE_EFFECTS__
		function _normalize(form) {
			return /* @__PURE__ */ _overwrite((input) => input.normalize(form));
		}
		// @__NO_SIDE_EFFECTS__
		function _trim() {
			return /* @__PURE__ */ _overwrite((input) => input.trim());
		}
		// @__NO_SIDE_EFFECTS__
		function _toLowerCase() {
			return /* @__PURE__ */ _overwrite((input) => input.toLowerCase());
		}
		// @__NO_SIDE_EFFECTS__
		function _toUpperCase() {
			return /* @__PURE__ */ _overwrite((input) => input.toUpperCase());
		}
		// @__NO_SIDE_EFFECTS__
		function _slugify() {
			return /* @__PURE__ */ _overwrite((input) => slugify(input));
		}
		// @__NO_SIDE_EFFECTS__
		function _array(Class, element, params) {
			return new Class({
				type: "array",
				element,
				...normalizeParams(params)
			});
		}
		// @__NO_SIDE_EFFECTS__
		function _refine(Class, fn, _params) {
			return new Class({
				type: "custom",
				check: "custom",
				fn,
				...normalizeParams(_params)
			});
		}
		// @__NO_SIDE_EFFECTS__
		function _superRefine(fn, params) {
			const ch = /* @__PURE__ */ _check((payload) => {
				payload.addIssue = (issue$2) => {
					if (typeof issue$2 === "string") payload.issues.push(issue(issue$2, payload.value, ch._zod.def));
					else {
						const _issue = issue$2;
						if (_issue.fatal) _issue.continue = false;
						_issue.code ?? (_issue.code = "custom");
						_issue.input ?? (_issue.input = payload.value);
						_issue.inst ?? (_issue.inst = ch);
						_issue.continue ?? (_issue.continue = !ch._zod.def.abort);
						payload.issues.push(issue(_issue));
					}
				};
				return fn(payload.value, payload);
			}, params);
			return ch;
		}
		// @__NO_SIDE_EFFECTS__
		function _check(fn, params) {
			const ch = new $ZodCheck({
				check: "custom",
				...normalizeParams(params)
			});
			ch._zod.check = fn;
			return ch;
		}
		// node_modules/zod/v4/core/to-json-schema.js
		function initializeContext(params) {
			let target = params?.target ?? "draft-2020-12";
			if (target === "draft-4") target = "draft-04";
			if (target === "draft-7") target = "draft-07";
			return {
				processors: params.processors ?? {},
				metadataRegistry: params?.metadata ?? globalRegistry,
				target,
				unrepresentable: params?.unrepresentable ?? "throw",
				override: params?.override ?? (() => {}),
				io: params?.io ?? "output",
				counter: 0,
				seen: /* @__PURE__ */ new Map(),
				cycles: params?.cycles ?? "ref",
				reused: params?.reused ?? "inline",
				external: params?.external ?? void 0
			};
		}
		function process(schema, ctx, _params = {
			path: [],
			schemaPath: []
		}) {
			var _a;
			const def = schema._zod.def;
			const seen = ctx.seen.get(schema);
			if (seen) {
				seen.count++;
				if (_params.schemaPath.includes(schema)) seen.cycle = _params.path;
				return seen.schema;
			}
			const result = {
				schema: {},
				count: 1,
				cycle: void 0,
				path: _params.path
			};
			ctx.seen.set(schema, result);
			const overrideSchema = schema._zod.toJSONSchema?.();
			if (overrideSchema) result.schema = overrideSchema;
			else {
				const params = {
					..._params,
					schemaPath: [..._params.schemaPath, schema],
					path: _params.path
				};
				if (schema._zod.processJSONSchema) schema._zod.processJSONSchema(ctx, result.schema, params);
				else {
					const _json = result.schema;
					const processor = ctx.processors[def.type];
					if (!processor) throw new Error(`[toJSONSchema]: Non-representable type encountered: ${def.type}`);
					processor(schema, ctx, _json, params);
				}
				const parent = schema._zod.parent;
				if (parent) {
					if (!result.ref) result.ref = parent;
					process(parent, ctx, params);
					ctx.seen.get(parent).isParent = true;
				}
			}
			const meta = ctx.metadataRegistry.get(schema);
			if (meta) Object.assign(result.schema, meta);
			if (ctx.io === "input" && isTransforming(schema)) {
				delete result.schema.examples;
				delete result.schema.default;
			}
			if (ctx.io === "input" && "_prefault" in result.schema) (_a = result.schema).default ?? (_a.default = result.schema._prefault);
			delete result.schema._prefault;
			return ctx.seen.get(schema).schema;
		}
		function extractDefs(ctx, schema) {
			const root = ctx.seen.get(schema);
			if (!root) throw new Error("Unprocessed schema. This is a bug in Zod.");
			const idToSchema = /* @__PURE__ */ new Map();
			for (const entry of ctx.seen.entries()) {
				const id = ctx.metadataRegistry.get(entry[0])?.id;
				if (id) {
					const existing = idToSchema.get(id);
					if (existing && existing !== entry[0]) throw new Error(`Duplicate schema id "${id}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
					idToSchema.set(id, entry[0]);
				}
			}
			const makeURI = (entry) => {
				const defsSegment = ctx.target === "draft-2020-12" ? "$defs" : "definitions";
				if (ctx.external) {
					const externalId = ctx.external.registry.get(entry[0])?.id;
					const uriGenerator = ctx.external.uri ?? ((id) => id);
					if (externalId) return { ref: uriGenerator(externalId) };
					const id = entry[1].defId ?? entry[1].schema.id ?? `schema${ctx.counter++}`;
					entry[1].defId = id;
					return {
						defId: id,
						ref: `${uriGenerator("__shared")}#/${defsSegment}/${id}`
					};
				}
				if (entry[1] === root) return { ref: "#" };
				const defUriPrefix = `#/${defsSegment}/`;
				const defId = entry[1].schema.id ?? `__schema${ctx.counter++}`;
				return {
					defId,
					ref: defUriPrefix + defId
				};
			};
			const extractToDef = (entry) => {
				if (entry[1].schema.$ref) return;
				const seen = entry[1];
				const { ref, defId } = makeURI(entry);
				seen.def = { ...seen.schema };
				if (defId) seen.defId = defId;
				const schema = seen.schema;
				for (const key in schema) delete schema[key];
				schema.$ref = ref;
			};
			if (ctx.cycles === "throw") for (const entry of ctx.seen.entries()) {
				const seen = entry[1];
				if (seen.cycle) throw new Error(`Cycle detected: #/${seen.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
			}
			for (const entry of ctx.seen.entries()) {
				const seen = entry[1];
				if (schema === entry[0]) {
					extractToDef(entry);
					continue;
				}
				if (ctx.external) {
					const ext = ctx.external.registry.get(entry[0])?.id;
					if (schema !== entry[0] && ext) {
						extractToDef(entry);
						continue;
					}
				}
				if (ctx.metadataRegistry.get(entry[0])?.id) {
					extractToDef(entry);
					continue;
				}
				if (seen.cycle) {
					extractToDef(entry);
					continue;
				}
				if (seen.count > 1) {
					if (ctx.reused === "ref") {
						extractToDef(entry);
						continue;
					}
				}
			}
		}
		function finalize(ctx, schema) {
			const root = ctx.seen.get(schema);
			if (!root) throw new Error("Unprocessed schema. This is a bug in Zod.");
			const flattenRef = (zodSchema) => {
				const seen = ctx.seen.get(zodSchema);
				if (seen.ref === null) return;
				const schema = seen.def ?? seen.schema;
				const _cached = { ...schema };
				const ref = seen.ref;
				seen.ref = null;
				if (ref) {
					flattenRef(ref);
					const refSeen = ctx.seen.get(ref);
					const refSchema = refSeen.schema;
					if (refSchema.$ref && (ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0")) {
						schema.allOf = schema.allOf ?? [];
						schema.allOf.push(refSchema);
					} else Object.assign(schema, refSchema);
					Object.assign(schema, _cached);
					if (zodSchema._zod.parent === ref) for (const key in schema) {
						if (key === "$ref" || key === "allOf") continue;
						if (!(key in _cached)) delete schema[key];
					}
					if (refSchema.$ref && refSeen.def) for (const key in schema) {
						if (key === "$ref" || key === "allOf") continue;
						if (key in refSeen.def && JSON.stringify(schema[key]) === JSON.stringify(refSeen.def[key])) delete schema[key];
					}
				}
				const parent = zodSchema._zod.parent;
				if (parent && parent !== ref) {
					flattenRef(parent);
					const parentSeen = ctx.seen.get(parent);
					if (parentSeen?.schema.$ref) {
						schema.$ref = parentSeen.schema.$ref;
						if (parentSeen.def) for (const key in schema) {
							if (key === "$ref" || key === "allOf") continue;
							if (key in parentSeen.def && JSON.stringify(schema[key]) === JSON.stringify(parentSeen.def[key])) delete schema[key];
						}
					}
				}
				ctx.override({
					zodSchema,
					jsonSchema: schema,
					path: seen.path ?? []
				});
			};
			for (const entry of [...ctx.seen.entries()].reverse()) flattenRef(entry[0]);
			const result = {};
			if (ctx.target === "draft-2020-12") result.$schema = "https://json-schema.org/draft/2020-12/schema";
			else if (ctx.target === "draft-07") result.$schema = "http://json-schema.org/draft-07/schema#";
			else if (ctx.target === "draft-04") result.$schema = "http://json-schema.org/draft-04/schema#";
			else if (ctx.target === "openapi-3.0") {}
			if (ctx.external?.uri) {
				const id = ctx.external.registry.get(schema)?.id;
				if (!id) throw new Error("Schema is missing an `id` property");
				result.$id = ctx.external.uri(id);
			}
			Object.assign(result, root.def ?? root.schema);
			const rootMetaId = ctx.metadataRegistry.get(schema)?.id;
			if (rootMetaId !== void 0 && result.id === rootMetaId) delete result.id;
			const defs = ctx.external?.defs ?? {};
			for (const entry of ctx.seen.entries()) {
				const seen = entry[1];
				if (seen.def && seen.defId) {
					if (seen.def.id === seen.defId) delete seen.def.id;
					defs[seen.defId] = seen.def;
				}
			}
			if (ctx.external) {} else if (Object.keys(defs).length > 0) {
				if (ctx.target === "draft-2020-12") result.$defs = defs;
				else result.definitions = defs;
			}
			try {
				const finalized = JSON.parse(JSON.stringify(result));
				Object.defineProperty(finalized, "~standard", {
					value: {
						...schema["~standard"],
						jsonSchema: {
							input: createStandardJSONSchemaMethod(schema, "input", ctx.processors),
							output: createStandardJSONSchemaMethod(schema, "output", ctx.processors)
						}
					},
					enumerable: false,
					writable: false
				});
				return finalized;
			} catch (_err) {
				throw new Error("Error converting schema to JSON.");
			}
		}
		function isTransforming(_schema, _ctx) {
			const ctx = _ctx ?? { seen: /* @__PURE__ */ new Set() };
			if (ctx.seen.has(_schema)) return false;
			ctx.seen.add(_schema);
			const def = _schema._zod.def;
			if (def.type === "transform") return true;
			if (def.type === "array") return isTransforming(def.element, ctx);
			if (def.type === "set") return isTransforming(def.valueType, ctx);
			if (def.type === "lazy") return isTransforming(def.getter(), ctx);
			if (def.type === "promise" || def.type === "optional" || def.type === "nonoptional" || def.type === "nullable" || def.type === "readonly" || def.type === "default" || def.type === "prefault") return isTransforming(def.innerType, ctx);
			if (def.type === "intersection") return isTransforming(def.left, ctx) || isTransforming(def.right, ctx);
			if (def.type === "record" || def.type === "map") return isTransforming(def.keyType, ctx) || isTransforming(def.valueType, ctx);
			if (def.type === "pipe") {
				if (_schema._zod.traits.has("$ZodCodec")) return true;
				return isTransforming(def.in, ctx) || isTransforming(def.out, ctx);
			}
			if (def.type === "object") {
				for (const key in def.shape) if (isTransforming(def.shape[key], ctx)) return true;
				return false;
			}
			if (def.type === "union") {
				for (const option of def.options) if (isTransforming(option, ctx)) return true;
				return false;
			}
			if (def.type === "tuple") {
				for (const item of def.items) if (isTransforming(item, ctx)) return true;
				if (def.rest && isTransforming(def.rest, ctx)) return true;
				return false;
			}
			return false;
		}
		/**
		* Creates a toJSONSchema method for a schema instance.
		* This encapsulates the logic of initializing context, processing, extracting defs, and finalizing.
		*/
		const createToJSONSchemaMethod = (schema, processors = {}) => (params) => {
			const ctx = initializeContext({
				...params,
				processors
			});
			process(schema, ctx);
			extractDefs(ctx, schema);
			return finalize(ctx, schema);
		};
		const createStandardJSONSchemaMethod = (schema, io, processors = {}) => (params) => {
			const { libraryOptions, target } = params ?? {};
			const ctx = initializeContext({
				...libraryOptions ?? {},
				target,
				io,
				processors
			});
			process(schema, ctx);
			extractDefs(ctx, schema);
			return finalize(ctx, schema);
		};
		// node_modules/zod/v4/core/json-schema-processors.js
		const formatMap = {
			guid: "uuid",
			url: "uri",
			datetime: "date-time",
			json_string: "json-string",
			regex: ""
		};
		const stringProcessor = (schema, ctx, _json, _params) => {
			const json = _json;
			json.type = "string";
			const { minimum, maximum, format, patterns, contentEncoding } = schema._zod.bag;
			if (typeof minimum === "number") json.minLength = minimum;
			if (typeof maximum === "number") json.maxLength = maximum;
			if (format) {
				json.format = formatMap[format] ?? format;
				if (json.format === "") delete json.format;
				if (format === "time") delete json.format;
			}
			if (contentEncoding) json.contentEncoding = contentEncoding;
			if (patterns && patterns.size > 0) {
				const regexes = [...patterns];
				if (regexes.length === 1) json.pattern = regexes[0].source;
				else if (regexes.length > 1) json.allOf = [...regexes.map((regex) => ({
					...ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0" ? { type: "string" } : {},
					pattern: regex.source
				}))];
			}
		};
		const numberProcessor = (schema, ctx, _json, _params) => {
			const json = _json;
			const { minimum, maximum, format, multipleOf, exclusiveMaximum, exclusiveMinimum } = schema._zod.bag;
			if (typeof format === "string" && format.includes("int")) json.type = "integer";
			else json.type = "number";
			const exMin = typeof exclusiveMinimum === "number" && exclusiveMinimum >= (minimum ?? Number.NEGATIVE_INFINITY);
			const exMax = typeof exclusiveMaximum === "number" && exclusiveMaximum <= (maximum ?? Number.POSITIVE_INFINITY);
			const legacy = ctx.target === "draft-04" || ctx.target === "openapi-3.0";
			if (exMin) {
				if (legacy) {
					json.minimum = exclusiveMinimum;
					json.exclusiveMinimum = true;
				} else json.exclusiveMinimum = exclusiveMinimum;
			} else if (typeof minimum === "number") json.minimum = minimum;
			if (exMax) {
				if (legacy) {
					json.maximum = exclusiveMaximum;
					json.exclusiveMaximum = true;
				} else json.exclusiveMaximum = exclusiveMaximum;
			} else if (typeof maximum === "number") json.maximum = maximum;
			if (typeof multipleOf === "number") json.multipleOf = multipleOf;
		};
		const booleanProcessor = (_schema, _ctx, json, _params) => {
			json.type = "boolean";
		};
		const neverProcessor = (_schema, _ctx, json, _params) => {
			json.not = {};
		};
		const enumProcessor = (schema, _ctx, json, _params) => {
			const def = schema._zod.def;
			const values = getEnumValues(def.entries);
			if (values.every((v) => typeof v === "number")) json.type = "number";
			if (values.every((v) => typeof v === "string")) json.type = "string";
			json.enum = values;
		};
		const literalProcessor = (schema, ctx, json, _params) => {
			const def = schema._zod.def;
			const vals = [];
			for (const val of def.values) if (val === void 0) {
				if (ctx.unrepresentable === "throw") throw new Error("Literal `undefined` cannot be represented in JSON Schema");
			} else if (typeof val === "bigint") {
				if (ctx.unrepresentable === "throw") throw new Error("BigInt literals cannot be represented in JSON Schema");
				else vals.push(Number(val));
			} else vals.push(val);
			if (vals.length === 0) {} else if (vals.length === 1) {
				const val = vals[0];
				json.type = val === null ? "null" : typeof val;
				if (ctx.target === "draft-04" || ctx.target === "openapi-3.0") json.enum = [val];
				else json.const = val;
			} else {
				if (vals.every((v) => typeof v === "number")) json.type = "number";
				if (vals.every((v) => typeof v === "string")) json.type = "string";
				if (vals.every((v) => typeof v === "boolean")) json.type = "boolean";
				if (vals.every((v) => v === null)) json.type = "null";
				json.enum = vals;
			}
		};
		const customProcessor = (_schema, ctx, _json, _params) => {
			if (ctx.unrepresentable === "throw") throw new Error("Custom types cannot be represented in JSON Schema");
		};
		const transformProcessor = (_schema, ctx, _json, _params) => {
			if (ctx.unrepresentable === "throw") throw new Error("Transforms cannot be represented in JSON Schema");
		};
		const arrayProcessor = (schema, ctx, _json, params) => {
			const json = _json;
			const def = schema._zod.def;
			const { minimum, maximum } = schema._zod.bag;
			if (typeof minimum === "number") json.minItems = minimum;
			if (typeof maximum === "number") json.maxItems = maximum;
			json.type = "array";
			json.items = process(def.element, ctx, {
				...params,
				path: [...params.path, "items"]
			});
		};
		const objectProcessor = (schema, ctx, _json, params) => {
			const json = _json;
			const def = schema._zod.def;
			json.type = "object";
			json.properties = {};
			const shape = def.shape;
			for (const key in shape) json.properties[key] = process(shape[key], ctx, {
				...params,
				path: [
					...params.path,
					"properties",
					key
				]
			});
			const allKeys = new Set(Object.keys(shape));
			const requiredKeys = new Set([...allKeys].filter((key) => {
				const v = def.shape[key]._zod;
				if (ctx.io === "input") return v.optin === void 0;
				else return v.optout === void 0;
			}));
			if (requiredKeys.size > 0) json.required = Array.from(requiredKeys);
			if (def.catchall?._zod.def.type === "never") json.additionalProperties = false;
			else if (!def.catchall) {
				if (ctx.io === "output") json.additionalProperties = false;
			} else if (def.catchall) json.additionalProperties = process(def.catchall, ctx, {
				...params,
				path: [...params.path, "additionalProperties"]
			});
		};
		const unionProcessor = (schema, ctx, json, params) => {
			const def = schema._zod.def;
			const isExclusive = def.inclusive === false;
			const options = def.options.map((x, i) => process(x, ctx, {
				...params,
				path: [
					...params.path,
					isExclusive ? "oneOf" : "anyOf",
					i
				]
			}));
			if (isExclusive) json.oneOf = options;
			else json.anyOf = options;
		};
		const intersectionProcessor = (schema, ctx, json, params) => {
			const def = schema._zod.def;
			const a = process(def.left, ctx, {
				...params,
				path: [
					...params.path,
					"allOf",
					0
				]
			});
			const b = process(def.right, ctx, {
				...params,
				path: [
					...params.path,
					"allOf",
					1
				]
			});
			const isSimpleIntersection = (val) => "allOf" in val && Object.keys(val).length === 1;
			json.allOf = [...isSimpleIntersection(a) ? a.allOf : [a], ...isSimpleIntersection(b) ? b.allOf : [b]];
		};
		const recordProcessor = (schema, ctx, _json, params) => {
			const json = _json;
			const def = schema._zod.def;
			json.type = "object";
			const keyType = def.keyType;
			const patterns = keyType._zod.bag?.patterns;
			if (def.mode === "loose" && patterns && patterns.size > 0) {
				const valueSchema = process(def.valueType, ctx, {
					...params,
					path: [
						...params.path,
						"patternProperties",
						"*"
					]
				});
				json.patternProperties = {};
				for (const pattern of patterns) json.patternProperties[pattern.source] = valueSchema;
			} else {
				if (ctx.target === "draft-07" || ctx.target === "draft-2020-12") json.propertyNames = process(def.keyType, ctx, {
					...params,
					path: [...params.path, "propertyNames"]
				});
				json.additionalProperties = process(def.valueType, ctx, {
					...params,
					path: [...params.path, "additionalProperties"]
				});
			}
			const keyValues = keyType._zod.values;
			if (keyValues) {
				const validKeyValues = [...keyValues].filter((v) => typeof v === "string" || typeof v === "number");
				if (validKeyValues.length > 0) json.required = validKeyValues;
			}
		};
		const nullableProcessor = (schema, ctx, json, params) => {
			const def = schema._zod.def;
			const inner = process(def.innerType, ctx, params);
			const seen = ctx.seen.get(schema);
			if (ctx.target === "openapi-3.0") {
				seen.ref = def.innerType;
				json.nullable = true;
			} else json.anyOf = [inner, { type: "null" }];
		};
		const nonoptionalProcessor = (schema, ctx, _json, params) => {
			const def = schema._zod.def;
			process(def.innerType, ctx, params);
			const seen = ctx.seen.get(schema);
			seen.ref = def.innerType;
		};
		const defaultProcessor = (schema, ctx, json, params) => {
			const def = schema._zod.def;
			process(def.innerType, ctx, params);
			const seen = ctx.seen.get(schema);
			seen.ref = def.innerType;
			json.default = JSON.parse(JSON.stringify(def.defaultValue));
		};
		const prefaultProcessor = (schema, ctx, json, params) => {
			const def = schema._zod.def;
			process(def.innerType, ctx, params);
			const seen = ctx.seen.get(schema);
			seen.ref = def.innerType;
			if (ctx.io === "input") json._prefault = JSON.parse(JSON.stringify(def.defaultValue));
		};
		const catchProcessor = (schema, ctx, json, params) => {
			const def = schema._zod.def;
			process(def.innerType, ctx, params);
			const seen = ctx.seen.get(schema);
			seen.ref = def.innerType;
			let catchValue;
			try {
				catchValue = def.catchValue(void 0);
			} catch {
				throw new Error("Dynamic catch values are not supported in JSON Schema");
			}
			json.default = catchValue;
		};
		const pipeProcessor = (schema, ctx, _json, params) => {
			const def = schema._zod.def;
			const inIsTransform = def.in._zod.traits.has("$ZodTransform");
			const innerType = ctx.io === "input" ? inIsTransform ? def.out : def.in : def.out;
			process(innerType, ctx, params);
			const seen = ctx.seen.get(schema);
			seen.ref = innerType;
		};
		const readonlyProcessor = (schema, ctx, json, params) => {
			const def = schema._zod.def;
			process(def.innerType, ctx, params);
			const seen = ctx.seen.get(schema);
			seen.ref = def.innerType;
			json.readOnly = true;
		};
		const optionalProcessor = (schema, ctx, _json, params) => {
			const def = schema._zod.def;
			process(def.innerType, ctx, params);
			const seen = ctx.seen.get(schema);
			seen.ref = def.innerType;
		};
		// node_modules/zod/v4/classic/iso.js
		const ZodISODateTime = /*@__PURE__*/ $constructor("ZodISODateTime", (inst, def) => {
			$ZodISODateTime.init(inst, def);
			ZodStringFormat.init(inst, def);
		});
		function datetime(params) {
			return /* @__PURE__ */ _isoDateTime(ZodISODateTime, params);
		}
		const ZodISODate = /*@__PURE__*/ $constructor("ZodISODate", (inst, def) => {
			$ZodISODate.init(inst, def);
			ZodStringFormat.init(inst, def);
		});
		function date(params) {
			return /* @__PURE__ */ _isoDate(ZodISODate, params);
		}
		const ZodISOTime = /*@__PURE__*/ $constructor("ZodISOTime", (inst, def) => {
			$ZodISOTime.init(inst, def);
			ZodStringFormat.init(inst, def);
		});
		function time(params) {
			return /* @__PURE__ */ _isoTime(ZodISOTime, params);
		}
		const ZodISODuration = /*@__PURE__*/ $constructor("ZodISODuration", (inst, def) => {
			$ZodISODuration.init(inst, def);
			ZodStringFormat.init(inst, def);
		});
		function duration(params) {
			return /* @__PURE__ */ _isoDuration(ZodISODuration, params);
		}
		// node_modules/zod/v4/classic/errors.js
		const initializer = (inst, issues) => {
			$ZodError.init(inst, issues);
			inst.name = "ZodError";
			Object.defineProperties(inst, {
				format: { value: (mapper) => formatError(inst, mapper) },
				flatten: { value: (mapper) => flattenError(inst, mapper) },
				addIssue: { value: (issue) => {
					inst.issues.push(issue);
					inst.message = JSON.stringify(inst.issues, jsonStringifyReplacer, 2);
				} },
				addIssues: { value: (issues) => {
					inst.issues.push(...issues);
					inst.message = JSON.stringify(inst.issues, jsonStringifyReplacer, 2);
				} },
				isEmpty: { get() {
					return inst.issues.length === 0;
				} }
			});
		};
		const ZodRealError = /*@__PURE__*/ $constructor("ZodError", initializer, { Parent: Error });
		// node_modules/zod/v4/classic/parse.js
		const parse = /* @__PURE__ */ _parse(ZodRealError);
		const parseAsync = /* @__PURE__ */ _parseAsync(ZodRealError);
		const safeParse = /* @__PURE__ */ _safeParse(ZodRealError);
		const safeParseAsync = /* @__PURE__ */ _safeParseAsync(ZodRealError);
		const encode = /* @__PURE__ */ _encode(ZodRealError);
		const decode = /* @__PURE__ */ _decode(ZodRealError);
		const encodeAsync = /* @__PURE__ */ _encodeAsync(ZodRealError);
		const decodeAsync = /* @__PURE__ */ _decodeAsync(ZodRealError);
		const safeEncode = /* @__PURE__ */ _safeEncode(ZodRealError);
		const safeDecode = /* @__PURE__ */ _safeDecode(ZodRealError);
		const safeEncodeAsync = /* @__PURE__ */ _safeEncodeAsync(ZodRealError);
		const safeDecodeAsync = /* @__PURE__ */ _safeDecodeAsync(ZodRealError);
		// node_modules/zod/v4/classic/schemas.js
		const _installedGroups = /* @__PURE__ */ new WeakMap();
		function _installLazyMethods(inst, group, methods) {
			const proto = Object.getPrototypeOf(inst);
			let installed = _installedGroups.get(proto);
			if (!installed) {
				installed = /* @__PURE__ */ new Set();
				_installedGroups.set(proto, installed);
			}
			if (installed.has(group)) return;
			installed.add(group);
			for (const key in methods) {
				const fn = methods[key];
				Object.defineProperty(proto, key, {
					configurable: true,
					enumerable: false,
					get() {
						const bound = fn.bind(this);
						Object.defineProperty(this, key, {
							configurable: true,
							writable: true,
							enumerable: true,
							value: bound
						});
						return bound;
					},
					set(v) {
						Object.defineProperty(this, key, {
							configurable: true,
							writable: true,
							enumerable: true,
							value: v
						});
					}
				});
			}
		}
		const ZodType = /*@__PURE__*/ $constructor("ZodType", (inst, def) => {
			$ZodType.init(inst, def);
			Object.assign(inst["~standard"], { jsonSchema: {
				input: createStandardJSONSchemaMethod(inst, "input"),
				output: createStandardJSONSchemaMethod(inst, "output")
			} });
			inst.toJSONSchema = createToJSONSchemaMethod(inst, {});
			inst.def = def;
			inst.type = def.type;
			Object.defineProperty(inst, "_def", { value: def });
			inst.parse = (data, params) => parse(inst, data, params, { callee: inst.parse });
			inst.safeParse = (data, params) => safeParse(inst, data, params);
			inst.parseAsync = async (data, params) => parseAsync(inst, data, params, { callee: inst.parseAsync });
			inst.safeParseAsync = async (data, params) => safeParseAsync(inst, data, params);
			inst.spa = inst.safeParseAsync;
			inst.encode = (data, params) => encode(inst, data, params);
			inst.decode = (data, params) => decode(inst, data, params);
			inst.encodeAsync = async (data, params) => encodeAsync(inst, data, params);
			inst.decodeAsync = async (data, params) => decodeAsync(inst, data, params);
			inst.safeEncode = (data, params) => safeEncode(inst, data, params);
			inst.safeDecode = (data, params) => safeDecode(inst, data, params);
			inst.safeEncodeAsync = async (data, params) => safeEncodeAsync(inst, data, params);
			inst.safeDecodeAsync = async (data, params) => safeDecodeAsync(inst, data, params);
			_installLazyMethods(inst, "ZodType", {
				check(...chks) {
					const def = this.def;
					return this.clone(mergeDefs(def, { checks: [...def.checks ?? [], ...chks.map((ch) => typeof ch === "function" ? { _zod: {
						check: ch,
						def: { check: "custom" },
						onattach: []
					} } : ch)] }), { parent: true });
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
				register(reg, meta) {
					reg.add(this, meta);
					return this;
				},
				refine(check, params) {
					return this.check(refine(check, params));
				},
				superRefine(refinement, params) {
					return this.check(superRefine(refinement, params));
				},
				overwrite(fn) {
					return this.check(/* @__PURE__ */ _overwrite(fn));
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
					return _default(this, d);
				},
				prefault(d) {
					return prefault(this, d);
				},
				catch(params) {
					return _catch(this, params);
				},
				pipe(target) {
					return pipe(this, target);
				},
				readonly() {
					return readonly(this);
				},
				describe(description) {
					const cl = this.clone();
					globalRegistry.add(cl, { description });
					return cl;
				},
				meta(...args) {
					if (args.length === 0) return globalRegistry.get(this);
					const cl = this.clone();
					globalRegistry.add(cl, args[0]);
					return cl;
				},
				isOptional() {
					return this.safeParse(void 0).success;
				},
				isNullable() {
					return this.safeParse(null).success;
				},
				apply(fn) {
					return fn(this);
				}
			});
			Object.defineProperty(inst, "description", {
				get() {
					return globalRegistry.get(inst)?.description;
				},
				configurable: true
			});
			return inst;
		});
		/** @internal */
		const _ZodString = /*@__PURE__*/ $constructor("_ZodString", (inst, def) => {
			$ZodString.init(inst, def);
			ZodType.init(inst, def);
			inst._zod.processJSONSchema = (ctx, json, params) => stringProcessor(inst, ctx, json, params);
			const bag = inst._zod.bag;
			inst.format = bag.format ?? null;
			inst.minLength = bag.minimum ?? null;
			inst.maxLength = bag.maximum ?? null;
			_installLazyMethods(inst, "_ZodString", {
				regex(...args) {
					return this.check(/* @__PURE__ */ _regex(...args));
				},
				includes(...args) {
					return this.check(/* @__PURE__ */ _includes(...args));
				},
				startsWith(...args) {
					return this.check(/* @__PURE__ */ _startsWith(...args));
				},
				endsWith(...args) {
					return this.check(/* @__PURE__ */ _endsWith(...args));
				},
				min(...args) {
					return this.check(/* @__PURE__ */ _minLength(...args));
				},
				max(...args) {
					return this.check(/* @__PURE__ */ _maxLength(...args));
				},
				length(...args) {
					return this.check(/* @__PURE__ */ _length(...args));
				},
				nonempty(...args) {
					return this.check(/* @__PURE__ */ _minLength(1, ...args));
				},
				lowercase(params) {
					return this.check(/* @__PURE__ */ _lowercase(params));
				},
				uppercase(params) {
					return this.check(/* @__PURE__ */ _uppercase(params));
				},
				trim() {
					return this.check(/* @__PURE__ */ _trim());
				},
				normalize(...args) {
					return this.check(/* @__PURE__ */ _normalize(...args));
				},
				toLowerCase() {
					return this.check(/* @__PURE__ */ _toLowerCase());
				},
				toUpperCase() {
					return this.check(/* @__PURE__ */ _toUpperCase());
				},
				slugify() {
					return this.check(/* @__PURE__ */ _slugify());
				}
			});
		});
		const ZodString = /*@__PURE__*/ $constructor("ZodString", (inst, def) => {
			$ZodString.init(inst, def);
			_ZodString.init(inst, def);
			inst.email = (params) => inst.check(/* @__PURE__ */ _email(ZodEmail, params));
			inst.url = (params) => inst.check(/* @__PURE__ */ _url(ZodURL, params));
			inst.jwt = (params) => inst.check(/* @__PURE__ */ _jwt(ZodJWT, params));
			inst.emoji = (params) => inst.check(/* @__PURE__ */ _emoji(ZodEmoji, params));
			inst.guid = (params) => inst.check(/* @__PURE__ */ _guid(ZodGUID, params));
			inst.uuid = (params) => inst.check(/* @__PURE__ */ _uuid(ZodUUID, params));
			inst.uuidv4 = (params) => inst.check(/* @__PURE__ */ _uuidv4(ZodUUID, params));
			inst.uuidv6 = (params) => inst.check(/* @__PURE__ */ _uuidv6(ZodUUID, params));
			inst.uuidv7 = (params) => inst.check(/* @__PURE__ */ _uuidv7(ZodUUID, params));
			inst.nanoid = (params) => inst.check(/* @__PURE__ */ _nanoid(ZodNanoID, params));
			inst.guid = (params) => inst.check(/* @__PURE__ */ _guid(ZodGUID, params));
			inst.cuid = (params) => inst.check(/* @__PURE__ */ _cuid(ZodCUID, params));
			inst.cuid2 = (params) => inst.check(/* @__PURE__ */ _cuid2(ZodCUID2, params));
			inst.ulid = (params) => inst.check(/* @__PURE__ */ _ulid(ZodULID, params));
			inst.base64 = (params) => inst.check(/* @__PURE__ */ _base64(ZodBase64, params));
			inst.base64url = (params) => inst.check(/* @__PURE__ */ _base64url(ZodBase64URL, params));
			inst.xid = (params) => inst.check(/* @__PURE__ */ _xid(ZodXID, params));
			inst.ksuid = (params) => inst.check(/* @__PURE__ */ _ksuid(ZodKSUID, params));
			inst.ipv4 = (params) => inst.check(/* @__PURE__ */ _ipv4(ZodIPv4, params));
			inst.ipv6 = (params) => inst.check(/* @__PURE__ */ _ipv6(ZodIPv6, params));
			inst.cidrv4 = (params) => inst.check(/* @__PURE__ */ _cidrv4(ZodCIDRv4, params));
			inst.cidrv6 = (params) => inst.check(/* @__PURE__ */ _cidrv6(ZodCIDRv6, params));
			inst.e164 = (params) => inst.check(/* @__PURE__ */ _e164(ZodE164, params));
			inst.datetime = (params) => inst.check(datetime(params));
			inst.date = (params) => inst.check(date(params));
			inst.time = (params) => inst.check(time(params));
			inst.duration = (params) => inst.check(duration(params));
		});
		function string(params) {
			return /* @__PURE__ */ _string(ZodString, params);
		}
		const ZodStringFormat = /*@__PURE__*/ $constructor("ZodStringFormat", (inst, def) => {
			$ZodStringFormat.init(inst, def);
			_ZodString.init(inst, def);
		});
		const ZodEmail = /*@__PURE__*/ $constructor("ZodEmail", (inst, def) => {
			$ZodEmail.init(inst, def);
			ZodStringFormat.init(inst, def);
		});
		const ZodGUID = /*@__PURE__*/ $constructor("ZodGUID", (inst, def) => {
			$ZodGUID.init(inst, def);
			ZodStringFormat.init(inst, def);
		});
		const ZodUUID = /*@__PURE__*/ $constructor("ZodUUID", (inst, def) => {
			$ZodUUID.init(inst, def);
			ZodStringFormat.init(inst, def);
		});
		const ZodURL = /*@__PURE__*/ $constructor("ZodURL", (inst, def) => {
			$ZodURL.init(inst, def);
			ZodStringFormat.init(inst, def);
		});
		const ZodEmoji = /*@__PURE__*/ $constructor("ZodEmoji", (inst, def) => {
			$ZodEmoji.init(inst, def);
			ZodStringFormat.init(inst, def);
		});
		const ZodNanoID = /*@__PURE__*/ $constructor("ZodNanoID", (inst, def) => {
			$ZodNanoID.init(inst, def);
			ZodStringFormat.init(inst, def);
		});
		/**
		* @deprecated CUID v1 is deprecated by its authors due to information leakage
		* (timestamps embedded in the id). Use {@link ZodCUID2} instead.
		* See https://github.com/paralleldrive/cuid.
		*/
		const ZodCUID = /*@__PURE__*/ $constructor("ZodCUID", (inst, def) => {
			$ZodCUID.init(inst, def);
			ZodStringFormat.init(inst, def);
		});
		const ZodCUID2 = /*@__PURE__*/ $constructor("ZodCUID2", (inst, def) => {
			$ZodCUID2.init(inst, def);
			ZodStringFormat.init(inst, def);
		});
		const ZodULID = /*@__PURE__*/ $constructor("ZodULID", (inst, def) => {
			$ZodULID.init(inst, def);
			ZodStringFormat.init(inst, def);
		});
		const ZodXID = /*@__PURE__*/ $constructor("ZodXID", (inst, def) => {
			$ZodXID.init(inst, def);
			ZodStringFormat.init(inst, def);
		});
		const ZodKSUID = /*@__PURE__*/ $constructor("ZodKSUID", (inst, def) => {
			$ZodKSUID.init(inst, def);
			ZodStringFormat.init(inst, def);
		});
		const ZodIPv4 = /*@__PURE__*/ $constructor("ZodIPv4", (inst, def) => {
			$ZodIPv4.init(inst, def);
			ZodStringFormat.init(inst, def);
		});
		const ZodIPv6 = /*@__PURE__*/ $constructor("ZodIPv6", (inst, def) => {
			$ZodIPv6.init(inst, def);
			ZodStringFormat.init(inst, def);
		});
		const ZodCIDRv4 = /*@__PURE__*/ $constructor("ZodCIDRv4", (inst, def) => {
			$ZodCIDRv4.init(inst, def);
			ZodStringFormat.init(inst, def);
		});
		const ZodCIDRv6 = /*@__PURE__*/ $constructor("ZodCIDRv6", (inst, def) => {
			$ZodCIDRv6.init(inst, def);
			ZodStringFormat.init(inst, def);
		});
		const ZodBase64 = /*@__PURE__*/ $constructor("ZodBase64", (inst, def) => {
			$ZodBase64.init(inst, def);
			ZodStringFormat.init(inst, def);
		});
		const ZodBase64URL = /*@__PURE__*/ $constructor("ZodBase64URL", (inst, def) => {
			$ZodBase64URL.init(inst, def);
			ZodStringFormat.init(inst, def);
		});
		const ZodE164 = /*@__PURE__*/ $constructor("ZodE164", (inst, def) => {
			$ZodE164.init(inst, def);
			ZodStringFormat.init(inst, def);
		});
		const ZodJWT = /*@__PURE__*/ $constructor("ZodJWT", (inst, def) => {
			$ZodJWT.init(inst, def);
			ZodStringFormat.init(inst, def);
		});
		const ZodNumber = /*@__PURE__*/ $constructor("ZodNumber", (inst, def) => {
			$ZodNumber.init(inst, def);
			ZodType.init(inst, def);
			inst._zod.processJSONSchema = (ctx, json, params) => numberProcessor(inst, ctx, json, params);
			_installLazyMethods(inst, "ZodNumber", {
				gt(value, params) {
					return this.check(/* @__PURE__ */ _gt(value, params));
				},
				gte(value, params) {
					return this.check(/* @__PURE__ */ _gte(value, params));
				},
				min(value, params) {
					return this.check(/* @__PURE__ */ _gte(value, params));
				},
				lt(value, params) {
					return this.check(/* @__PURE__ */ _lt(value, params));
				},
				lte(value, params) {
					return this.check(/* @__PURE__ */ _lte(value, params));
				},
				max(value, params) {
					return this.check(/* @__PURE__ */ _lte(value, params));
				},
				int(params) {
					return this.check(int(params));
				},
				safe(params) {
					return this.check(int(params));
				},
				positive(params) {
					return this.check(/* @__PURE__ */ _gt(0, params));
				},
				nonnegative(params) {
					return this.check(/* @__PURE__ */ _gte(0, params));
				},
				negative(params) {
					return this.check(/* @__PURE__ */ _lt(0, params));
				},
				nonpositive(params) {
					return this.check(/* @__PURE__ */ _lte(0, params));
				},
				multipleOf(value, params) {
					return this.check(/* @__PURE__ */ _multipleOf(value, params));
				},
				step(value, params) {
					return this.check(/* @__PURE__ */ _multipleOf(value, params));
				},
				finite() {
					return this;
				}
			});
			const bag = inst._zod.bag;
			inst.minValue = Math.max(bag.minimum ?? Number.NEGATIVE_INFINITY, bag.exclusiveMinimum ?? Number.NEGATIVE_INFINITY) ?? null;
			inst.maxValue = Math.min(bag.maximum ?? Number.POSITIVE_INFINITY, bag.exclusiveMaximum ?? Number.POSITIVE_INFINITY) ?? null;
			inst.isInt = (bag.format ?? "").includes("int") || Number.isSafeInteger(bag.multipleOf ?? .5);
			inst.isFinite = true;
			inst.format = bag.format ?? null;
		});
		function number(params) {
			return /* @__PURE__ */ _number(ZodNumber, params);
		}
		const ZodNumberFormat = /*@__PURE__*/ $constructor("ZodNumberFormat", (inst, def) => {
			$ZodNumberFormat.init(inst, def);
			ZodNumber.init(inst, def);
		});
		function int(params) {
			return /* @__PURE__ */ _int(ZodNumberFormat, params);
		}
		const ZodBoolean = /*@__PURE__*/ $constructor("ZodBoolean", (inst, def) => {
			$ZodBoolean.init(inst, def);
			ZodType.init(inst, def);
			inst._zod.processJSONSchema = (ctx, json, params) => booleanProcessor(inst, ctx, json, params);
		});
		function boolean(params) {
			return /* @__PURE__ */ _boolean(ZodBoolean, params);
		}
		const ZodUnknown = /*@__PURE__*/ $constructor("ZodUnknown", (inst, def) => {
			$ZodUnknown.init(inst, def);
			ZodType.init(inst, def);
			inst._zod.processJSONSchema = (ctx, json, params) => void 0;
		});
		function unknown() {
			return /* @__PURE__ */ _unknown(ZodUnknown);
		}
		const ZodNever = /*@__PURE__*/ $constructor("ZodNever", (inst, def) => {
			$ZodNever.init(inst, def);
			ZodType.init(inst, def);
			inst._zod.processJSONSchema = (ctx, json, params) => neverProcessor(inst, ctx, json, params);
		});
		function never(params) {
			return /* @__PURE__ */ _never(ZodNever, params);
		}
		const ZodArray = /*@__PURE__*/ $constructor("ZodArray", (inst, def) => {
			$ZodArray.init(inst, def);
			ZodType.init(inst, def);
			inst._zod.processJSONSchema = (ctx, json, params) => arrayProcessor(inst, ctx, json, params);
			inst.element = def.element;
			_installLazyMethods(inst, "ZodArray", {
				min(n, params) {
					return this.check(/* @__PURE__ */ _minLength(n, params));
				},
				nonempty(params) {
					return this.check(/* @__PURE__ */ _minLength(1, params));
				},
				max(n, params) {
					return this.check(/* @__PURE__ */ _maxLength(n, params));
				},
				length(n, params) {
					return this.check(/* @__PURE__ */ _length(n, params));
				},
				unwrap() {
					return this.element;
				}
			});
		});
		function array(element, params) {
			return /* @__PURE__ */ _array(ZodArray, element, params);
		}
		const ZodObject = /*@__PURE__*/ $constructor("ZodObject", (inst, def) => {
			$ZodObjectJIT.init(inst, def);
			ZodType.init(inst, def);
			inst._zod.processJSONSchema = (ctx, json, params) => objectProcessor(inst, ctx, json, params);
			defineLazy(inst, "shape", () => {
				return def.shape;
			});
			_installLazyMethods(inst, "ZodObject", {
				keyof() {
					return _enum(Object.keys(this._zod.def.shape));
				},
				catchall(catchall) {
					return this.clone({
						...this._zod.def,
						catchall
					});
				},
				passthrough() {
					return this.clone({
						...this._zod.def,
						catchall: unknown()
					});
				},
				loose() {
					return this.clone({
						...this._zod.def,
						catchall: unknown()
					});
				},
				strict() {
					return this.clone({
						...this._zod.def,
						catchall: never()
					});
				},
				strip() {
					return this.clone({
						...this._zod.def,
						catchall: void 0
					});
				},
				extend(incoming) {
					return extend(this, incoming);
				},
				safeExtend(incoming) {
					return safeExtend(this, incoming);
				},
				merge(other) {
					return merge(this, other);
				},
				pick(mask) {
					return pick(this, mask);
				},
				omit(mask) {
					return omit(this, mask);
				},
				partial(...args) {
					return partial(ZodOptional, this, args[0]);
				},
				required(...args) {
					return required(ZodNonOptional, this, args[0]);
				}
			});
		});
		function object(shape, params) {
			const def = {
				type: "object",
				shape: shape ?? {},
				...normalizeParams(params)
			};
			return new ZodObject(def);
		}
		const ZodUnion = /*@__PURE__*/ $constructor("ZodUnion", (inst, def) => {
			$ZodUnion.init(inst, def);
			ZodType.init(inst, def);
			inst._zod.processJSONSchema = (ctx, json, params) => unionProcessor(inst, ctx, json, params);
			inst.options = def.options;
		});
		function union(options, params) {
			return new ZodUnion({
				type: "union",
				options,
				...normalizeParams(params)
			});
		}
		const ZodIntersection = /*@__PURE__*/ $constructor("ZodIntersection", (inst, def) => {
			$ZodIntersection.init(inst, def);
			ZodType.init(inst, def);
			inst._zod.processJSONSchema = (ctx, json, params) => intersectionProcessor(inst, ctx, json, params);
		});
		function intersection(left, right) {
			return new ZodIntersection({
				type: "intersection",
				left,
				right
			});
		}
		const ZodRecord = /*@__PURE__*/ $constructor("ZodRecord", (inst, def) => {
			$ZodRecord.init(inst, def);
			ZodType.init(inst, def);
			inst._zod.processJSONSchema = (ctx, json, params) => recordProcessor(inst, ctx, json, params);
			inst.keyType = def.keyType;
			inst.valueType = def.valueType;
		});
		function record(keyType, valueType, params) {
			if (!valueType || !valueType._zod) return new ZodRecord({
				type: "record",
				keyType: string(),
				valueType: keyType,
				...normalizeParams(valueType)
			});
			return new ZodRecord({
				type: "record",
				keyType,
				valueType,
				...normalizeParams(params)
			});
		}
		const ZodEnum = /*@__PURE__*/ $constructor("ZodEnum", (inst, def) => {
			$ZodEnum.init(inst, def);
			ZodType.init(inst, def);
			inst._zod.processJSONSchema = (ctx, json, params) => enumProcessor(inst, ctx, json, params);
			inst.enum = def.entries;
			inst.options = Object.values(def.entries);
			const keys = new Set(Object.keys(def.entries));
			inst.extract = (values, params) => {
				const newEntries = {};
				for (const value of values) if (keys.has(value)) newEntries[value] = def.entries[value];
				else throw new Error(`Key ${value} not found in enum`);
				return new ZodEnum({
					...def,
					checks: [],
					...normalizeParams(params),
					entries: newEntries
				});
			};
			inst.exclude = (values, params) => {
				const newEntries = { ...def.entries };
				for (const value of values) if (keys.has(value)) delete newEntries[value];
				else throw new Error(`Key ${value} not found in enum`);
				return new ZodEnum({
					...def,
					checks: [],
					...normalizeParams(params),
					entries: newEntries
				});
			};
		});
		function _enum(values, params) {
			const entries = Array.isArray(values) ? Object.fromEntries(values.map((v) => [v, v])) : values;
			return new ZodEnum({
				type: "enum",
				entries,
				...normalizeParams(params)
			});
		}
		const ZodLiteral = /*@__PURE__*/ $constructor("ZodLiteral", (inst, def) => {
			$ZodLiteral.init(inst, def);
			ZodType.init(inst, def);
			inst._zod.processJSONSchema = (ctx, json, params) => literalProcessor(inst, ctx, json, params);
			inst.values = new Set(def.values);
			Object.defineProperty(inst, "value", { get() {
				if (def.values.length > 1) throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
				return def.values[0];
			} });
		});
		function literal(value, params) {
			return new ZodLiteral({
				type: "literal",
				values: Array.isArray(value) ? value : [value],
				...normalizeParams(params)
			});
		}
		const ZodTransform = /*@__PURE__*/ $constructor("ZodTransform", (inst, def) => {
			$ZodTransform.init(inst, def);
			ZodType.init(inst, def);
			inst._zod.processJSONSchema = (ctx, json, params) => transformProcessor(inst, ctx, json, params);
			inst._zod.parse = (payload, _ctx) => {
				if (_ctx.direction === "backward") throw new $ZodEncodeError(inst.constructor.name);
				payload.addIssue = (issue$1) => {
					if (typeof issue$1 === "string") payload.issues.push(issue(issue$1, payload.value, def));
					else {
						const _issue = issue$1;
						if (_issue.fatal) _issue.continue = false;
						_issue.code ?? (_issue.code = "custom");
						_issue.input ?? (_issue.input = payload.value);
						_issue.inst ?? (_issue.inst = inst);
						payload.issues.push(issue(_issue));
					}
				};
				const output = def.transform(payload.value, payload);
				if (output instanceof Promise) return output.then((output) => {
					payload.value = output;
					payload.fallback = true;
					return payload;
				});
				payload.value = output;
				payload.fallback = true;
				return payload;
			};
		});
		function transform(fn) {
			return new ZodTransform({
				type: "transform",
				transform: fn
			});
		}
		const ZodOptional = /*@__PURE__*/ $constructor("ZodOptional", (inst, def) => {
			$ZodOptional.init(inst, def);
			ZodType.init(inst, def);
			inst._zod.processJSONSchema = (ctx, json, params) => optionalProcessor(inst, ctx, json, params);
			inst.unwrap = () => inst._zod.def.innerType;
		});
		function optional(innerType) {
			return new ZodOptional({
				type: "optional",
				innerType
			});
		}
		const ZodExactOptional = /*@__PURE__*/ $constructor("ZodExactOptional", (inst, def) => {
			$ZodExactOptional.init(inst, def);
			ZodType.init(inst, def);
			inst._zod.processJSONSchema = (ctx, json, params) => optionalProcessor(inst, ctx, json, params);
			inst.unwrap = () => inst._zod.def.innerType;
		});
		function exactOptional(innerType) {
			return new ZodExactOptional({
				type: "optional",
				innerType
			});
		}
		const ZodNullable = /*@__PURE__*/ $constructor("ZodNullable", (inst, def) => {
			$ZodNullable.init(inst, def);
			ZodType.init(inst, def);
			inst._zod.processJSONSchema = (ctx, json, params) => nullableProcessor(inst, ctx, json, params);
			inst.unwrap = () => inst._zod.def.innerType;
		});
		function nullable(innerType) {
			return new ZodNullable({
				type: "nullable",
				innerType
			});
		}
		const ZodDefault = /*@__PURE__*/ $constructor("ZodDefault", (inst, def) => {
			$ZodDefault.init(inst, def);
			ZodType.init(inst, def);
			inst._zod.processJSONSchema = (ctx, json, params) => defaultProcessor(inst, ctx, json, params);
			inst.unwrap = () => inst._zod.def.innerType;
			inst.removeDefault = inst.unwrap;
		});
		function _default(innerType, defaultValue) {
			return new ZodDefault({
				type: "default",
				innerType,
				get defaultValue() {
					return typeof defaultValue === "function" ? defaultValue() : shallowClone(defaultValue);
				}
			});
		}
		const ZodPrefault = /*@__PURE__*/ $constructor("ZodPrefault", (inst, def) => {
			$ZodPrefault.init(inst, def);
			ZodType.init(inst, def);
			inst._zod.processJSONSchema = (ctx, json, params) => prefaultProcessor(inst, ctx, json, params);
			inst.unwrap = () => inst._zod.def.innerType;
		});
		function prefault(innerType, defaultValue) {
			return new ZodPrefault({
				type: "prefault",
				innerType,
				get defaultValue() {
					return typeof defaultValue === "function" ? defaultValue() : shallowClone(defaultValue);
				}
			});
		}
		const ZodNonOptional = /*@__PURE__*/ $constructor("ZodNonOptional", (inst, def) => {
			$ZodNonOptional.init(inst, def);
			ZodType.init(inst, def);
			inst._zod.processJSONSchema = (ctx, json, params) => nonoptionalProcessor(inst, ctx, json, params);
			inst.unwrap = () => inst._zod.def.innerType;
		});
		function nonoptional(innerType, params) {
			return new ZodNonOptional({
				type: "nonoptional",
				innerType,
				...normalizeParams(params)
			});
		}
		const ZodCatch = /*@__PURE__*/ $constructor("ZodCatch", (inst, def) => {
			$ZodCatch.init(inst, def);
			ZodType.init(inst, def);
			inst._zod.processJSONSchema = (ctx, json, params) => catchProcessor(inst, ctx, json, params);
			inst.unwrap = () => inst._zod.def.innerType;
			inst.removeCatch = inst.unwrap;
		});
		function _catch(innerType, catchValue) {
			return new ZodCatch({
				type: "catch",
				innerType,
				catchValue: typeof catchValue === "function" ? catchValue : () => catchValue
			});
		}
		const ZodPipe = /*@__PURE__*/ $constructor("ZodPipe", (inst, def) => {
			$ZodPipe.init(inst, def);
			ZodType.init(inst, def);
			inst._zod.processJSONSchema = (ctx, json, params) => pipeProcessor(inst, ctx, json, params);
			inst.in = def.in;
			inst.out = def.out;
		});
		function pipe(in_, out) {
			return new ZodPipe({
				type: "pipe",
				in: in_,
				out
			});
		}
		const ZodReadonly = /*@__PURE__*/ $constructor("ZodReadonly", (inst, def) => {
			$ZodReadonly.init(inst, def);
			ZodType.init(inst, def);
			inst._zod.processJSONSchema = (ctx, json, params) => readonlyProcessor(inst, ctx, json, params);
			inst.unwrap = () => inst._zod.def.innerType;
		});
		function readonly(innerType) {
			return new ZodReadonly({
				type: "readonly",
				innerType
			});
		}
		const ZodCustom = /*@__PURE__*/ $constructor("ZodCustom", (inst, def) => {
			$ZodCustom.init(inst, def);
			ZodType.init(inst, def);
			inst._zod.processJSONSchema = (ctx, json, params) => customProcessor(inst, ctx, json, params);
		});
		function refine(fn, _params = {}) {
			return /* @__PURE__ */ _refine(ZodCustom, fn, _params);
		}
		function superRefine(fn, params) {
			return /* @__PURE__ */ _superRefine(fn, params);
		}
		// src/host/model-types.js
		const MODEL_TYPES = Object.freeze([
			"llm",
			"embedding",
			"rerank",
			"image",
			"tts",
			"unknown"
		]);
		// src/host/typert-schemas.js
		const pkg$1 = "@eduwork/dsh-oidc";
		const profileIdSchema = string().min(1).max(64);
		const loginIdSchema = string().regex(/^[A-Za-z0-9_-]{32}$/);
		const reconcileOptionsSchema = object({}).strict();
		const baseURLSchema = string().min(1).max(2048);
		const modelCatalogModeSchema = _enum(["discovery", "manual"]);
		const configurationTargetSchema = _enum(["config", "examples"]);
		const openConfigurationResult = Object.freeze({
			mode: "strict",
			create() {
				return this.schema;
			},
			typeSymbol: `${pkg$1}#OpenConfigurationResult`,
			schema: object({ opened: literal(true) }).strict()
		});
		const enterpriseSelectionResult = Object.freeze({
			mode: "strict",
			create() {
				return this.schema;
			},
			typeSymbol: `${pkg$1}#EnterpriseSelectionResult`,
			schema: object({
				changed: boolean(),
				selection: object({
					provider: string(),
					model: string(),
					reasoningEffort: string().optional()
				}).strict().optional()
			}).strict()
		});
		const enterpriseSelectionOptionsSchema = object({ onlyIfMissing: boolean().optional() }).strict();
		const brandSchema = object({
			productName: string().optional(),
			organizationName: string().optional(),
			mark: string().optional(),
			logoURL: string().optional(),
			primaryColor: string().optional(),
			loginTitle: string().optional(),
			loginDescription: string().optional(),
			loginButtonLabel: string().min(1).max(40).optional(),
			supportURL: string().optional(),
			language: _enum([
				"auto",
				"zh-CN",
				"en"
			]).optional()
		}).strict();
		const publicProfileSchema = object({
			id: string(),
			displayName: string(),
			organization: string(),
			brand: brandSchema,
			credentialRef: string(),
			provider: object({
				id: string(),
				displayName: string(),
				models: array(object({
					id: string(),
					name: string(),
					input: array(_enum(["text", "image"]))
				}).strict())
			}).strict().optional()
		}).strict();
		const accountSchema = object({
			profileID: string(),
			displayName: string(),
			organization: string(),
			state: string(),
			userName: string().optional(),
			affiliation: string().optional(),
			eduCategory: _enum([
				"staff",
				"undergraduate",
				"graduate"
			]).optional(),
			accessExpiresAt: string().optional(),
			credentialRef: string(),
			credentialReady: boolean(),
			credentialState: string().optional(),
			capabilities: array(string()).optional()
		}).strict();
		const runtimeModelSchema = object({
			id: string().min(1).max(256),
			name: string().max(256).optional(),
			upstreamModelID: string().max(256).optional(),
			contextWindow: number().int().positive().optional(),
			maxTokens: number().int().positive().optional(),
			input: array(_enum([
				"text",
				"image",
				"audio",
				"video"
			])).optional(),
			reasoning: boolean().optional(),
			reasoningEfforts: union([literal(false), record(string(), string().nullable())]).optional(),
			defaultReasoningEffort: _enum([
				"off",
				"minimal",
				"low",
				"medium",
				"high",
				"xhigh",
				"max"
			]).optional(),
			compat: record(string(), unknown()).optional()
		}).strict();
		const runtimeModelsSchema = array(runtimeModelSchema).max(128);
		const resourceModelSchema = runtimeModelSchema.extend({ type: _enum(MODEL_TYPES) });
		const resourcesResult = Object.freeze({
			mode: "strict",
			create() {
				return this.schema;
			},
			typeSymbol: `${pkg$1}#Resources`,
			schema: object({
				profileID: string(),
				modelSource: string(),
				models: array(resourceModelSchema).max(128),
				issues: array(string())
			}).strict()
		});
		const managementProfileSchema = object({
			id: string(),
			displayName: string(),
			organization: string(),
			baseURL: string(),
			builtIn: boolean(),
			configured: boolean(),
			enabled: boolean(),
			providerID: string(),
			runtime: object({
				displayName: string(),
				modelSource: string().optional(),
				reasoning: string().optional(),
				defaultContextWindow: number().int().positive().optional(),
				defaultMaxTokens: number().int().positive().optional(),
				compat: record(string(), unknown()).optional(),
				models: runtimeModelsSchema
			}).strict()
		}).strict();
		const configurationResult = Object.freeze({
			mode: "strict",
			create() {
				return this.schema;
			},
			typeSymbol: `${pkg$1}#Configuration`,
			schema: object({
				schemaVersion: literal("dsh-oidc/v1alpha1"),
				uiMode: _enum([
					"standard",
					"models-only",
					"external"
				]),
				profiles: array(publicProfileSchema),
				manageProductBrand: boolean().optional(),
				configFile: object({
					path: string(),
					examplesPath: string(),
					canOpen: boolean()
				}).strict().optional()
			}).strict()
		});
		const managementResult = Object.freeze({
			mode: "strict",
			create() {
				return this.schema;
			},
			typeSymbol: `${pkg$1}#ManagementConfiguration`,
			schema: object({
				schemaVersion: literal("dsh-oidc/management/v1alpha1"),
				mode: _enum(["profile", "native"]),
				activeProfileID: string(),
				restartRequired: boolean(),
				capabilities: object({
					manageProfiles: boolean(),
					manageModels: boolean(),
					restart: boolean()
				}).strict(),
				profiles: array(managementProfileSchema)
			}).strict()
		});
		const restartResult = Object.freeze({
			mode: "strict",
			create() {
				return this.schema;
			},
			typeSymbol: `${pkg$1}#RestartResult`,
			schema: object({ restarting: literal(true) }).strict()
		});
		const accountResult = Object.freeze({
			mode: "strict",
			create() {
				return this.schema;
			},
			typeSymbol: `${pkg$1}#AccountStatus`,
			schema: accountSchema
		});
		const beginResult = Object.freeze({
			mode: "strict",
			create() {
				return this.schema;
			},
			typeSymbol: `${pkg$1}#BeginResult`,
			schema: union([
				object({
					mode: literal("redirect"),
					authorizationURL: string().url()
				}).strict(),
				object({
					mode: literal("completed"),
					status: accountSchema
				}).strict(),
				object({
					mode: literal("external"),
					loginID: loginIdSchema,
					expiresAt: string().datetime()
				}).strict()
			])
		});
		const loginResult = Object.freeze({
			mode: "strict",
			create() {
				return this.schema;
			},
			typeSymbol: `${pkg$1}#LoginResult`,
			schema: object({
				loginID: loginIdSchema,
				profileID: profileIdSchema,
				expiresAt: string().datetime(),
				state: _enum([
					"pending",
					"completed",
					"cancelled",
					"expired",
					"failed"
				]),
				status: accountSchema.optional(),
				errorCode: string().optional()
			}).strict()
		});
		function jsonParameter(name, schema, typeSymbol) {
			return Object.freeze({
				name,
				wire: name,
				source: "json",
				codec: Object.freeze({
					mode: "strict",
					create() {
						return this.schema;
					},
					typeSymbol,
					schema
				})
			});
		}
		// src/host/typert.remote-client.js
		const pkg = "@eduwork/dsh-oidc";
		const source = {
			file: "lib/index.js",
			line: 1,
			column: 1
		};
		const profile = () => jsonParameter("profileID", profileIdSchema, `${pkg}#ProfileID`);
		const login = () => jsonParameter("loginID", loginIdSchema, `${pkg}#LoginID`);
		const options = () => jsonParameter("options", reconcileOptionsSchema, `${pkg}#ReconcileOptions`);
		const baseURL = () => jsonParameter("baseURL", baseURLSchema, `${pkg}#BaseURL`);
		const modelMode = () => jsonParameter("modelMode", modelCatalogModeSchema, `${pkg}#ModelCatalogMode`);
		const models = () => jsonParameter("models", runtimeModelsSchema, `${pkg}#RuntimeModels`);
		const descriptor = (method, parameters, result) => ({
			id: `${pkg}#oidcAccounts/${method}`,
			service: "oidcAccounts",
			namespace: "oidcAccounts",
			method,
			invocation: { kind: "direct" },
			parameters,
			result,
			sourceLocation: source
		});
		const TYPERT_REMOTE = {
			package: pkg,
			descriptors: [
				descriptor("configuration", [], configurationResult),
				descriptor("openConfiguration", [jsonParameter("target", configurationTargetSchema, `${pkg}#ConfigurationTarget`)], openConfigurationResult),
				descriptor("status", [profile()], accountResult),
				descriptor("resources", [profile()], resourcesResult),
				descriptor("begin", [profile()], beginResult),
				descriptor("loginStatus", [login()], loginResult),
				descriptor("cancelLogin", [login()], loginResult),
				descriptor("reconcile", [profile(), options()], accountResult),
				descriptor("selectEnterpriseModel", [profile(), jsonParameter("options", enterpriseSelectionOptionsSchema, `${pkg}#EnterpriseSelectionOptions`)], enterpriseSelectionResult),
				descriptor("logout", [profile()], accountResult),
				descriptor("management", [], managementResult),
				descriptor("activate", [profile()], managementResult),
				descriptor("configure", [profile()], managementResult),
				descriptor("addCustom", [baseURL()], managementResult),
				descriptor("updateCustom", [profile(), baseURL()], managementResult),
				descriptor("removeProfile", [profile()], managementResult),
				descriptor("configureModels", [
					profile(),
					modelMode(),
					models()
				], managementResult),
				descriptor("restart", [], restartResult)
			]
		};
		// src/client/presentation.js
		function cleanText(value) {
			return typeof value === "string" ? value.trim() : "";
		}
		function accountUserName(status) {
			return cleanText(status?.userName);
		}
		function accountOrganization(profile) {
			return cleanText(profile?.brand?.organizationName) || cleanText(profile?.organization);
		}
		function accountAffiliation(status) {
			return cleanText(status?.affiliation);
		}
		function accountEduCategory(status) {
			const category = cleanText(status?.eduCategory);
			return [
				"staff",
				"undergraduate",
				"graduate"
			].includes(category) ? category : "";
		}
		function accountStatusLine(profile, statusLabel, userName = "", affiliation = "", eduCategoryLabel = "") {
			const organization = [cleanText(affiliation) || accountOrganization(profile), cleanText(eduCategoryLabel)].filter(Boolean).join(" · ");
			const label = cleanText(statusLabel);
			return userName && organization ? `${organization} · ${label}` : label;
		}
		const reasoningEffortOrder = Object.freeze([
			"off",
			"minimal",
			"low",
			"medium",
			"high",
			"xhigh",
			"max"
		]);
		function formatModelCapacity(value) {
			if (!Number.isFinite(value) || value <= 0) return "";
			if (value >= 1e6 && value % 1e6 === 0) return `${value / 1e6}M`;
			if (value >= 1024 && value % 1024 === 0) return `${value / 1024}K`;
			return Number(value).toLocaleString();
		}
		function modelCapabilitySummary(model = {}, provider = {}) {
			const input = Array.isArray(model.input) && model.input.length > 0 ? model.input : ["text"];
			const efforts = model.reasoningEfforts && typeof model.reasoningEfforts === "object" ? Object.keys(model.reasoningEfforts).sort((left, right) => {
				const leftRank = reasoningEffortOrder.indexOf(left);
				const rightRank = reasoningEffortOrder.indexOf(right);
				return (leftRank < 0 ? reasoningEffortOrder.length : leftRank) - (rightRank < 0 ? reasoningEffortOrder.length : rightRank) || left.localeCompare(right);
			}) : [];
			return {
				id: cleanText(model.id),
				name: cleanText(model.name) || cleanText(model.id),
				upstreamModelID: cleanText(model.upstreamModelID),
				contextWindow: formatModelCapacity(model.contextWindow || provider.defaultContextWindow),
				maxTokens: formatModelCapacity(model.maxTokens || provider.defaultMaxTokens),
				input,
				reasoningSupported: model.reasoning !== false && model.reasoningEfforts !== false,
				reasoningEfforts: model.reasoning === false || model.reasoningEfforts === false ? [] : efforts,
				defaultReasoningEffort: model.reasoning === false || model.reasoningEfforts === false ? "" : cleanText(model.defaultReasoningEffort),
				multimodal: input.some((value) => value !== "text")
			};
		}
		function runtimeModelDraft(model = {}) {
			const existing = cleanText(model.id) !== "";
			return {
				id: cleanText(model.id),
				name: cleanText(model.name) || cleanText(model.id),
				upstreamModelID: cleanText(model.upstreamModelID),
				contextWindow: model.contextWindow ? String(model.contextWindow) : "",
				maxTokens: model.maxTokens ? String(model.maxTokens) : "",
				input: Array.isArray(model.input) && model.input.length > 0 ? [...model.input] : ["text"],
				compat: model.compat && typeof model.compat === "object" && !Array.isArray(model.compat) ? { ...model.compat } : {},
				reasoningSupported: existing ? model.reasoning !== false && model.reasoningEfforts !== false : false,
				reasoning: model.reasoningEfforts && typeof model.reasoningEfforts === "object" ? Object.keys(model.reasoningEfforts) : [],
				defaultReasoningEffort: cleanText(model.defaultReasoningEffort)
			};
		}
		function serializeRuntimeModelDraft(draft) {
			const id = cleanText(draft?.id);
			if (!id) throw new Error("Model ID is required");
			const positiveInteger = (value, label) => {
				if (cleanText(String(value ?? "")) === "") return void 0;
				const parsed = Number(value);
				if (!Number.isInteger(parsed) || parsed <= 0) throw new Error(`${label} must be a positive integer`);
				return parsed;
			};
			const input = [...new Set((Array.isArray(draft.input) ? draft.input : []).filter((value) => [
				"text",
				"image",
				"audio",
				"video"
			].includes(value)))];
			if (input.length === 0) input.push("text");
			const efforts = [...new Set(Array.isArray(draft.reasoning) ? draft.reasoning : [])].filter((level) => reasoningEffortOrder.includes(level)).sort((left, right) => reasoningEffortOrder.indexOf(left) - reasoningEffortOrder.indexOf(right));
			const reasoningSupported = draft.reasoningSupported !== false;
			const defaultReasoningEffort = cleanText(draft.defaultReasoningEffort);
			if (defaultReasoningEffort && !efforts.includes(defaultReasoningEffort)) throw new Error("Default reasoning effort must be one of the selected reasoning efforts");
			const compat = draft.compat && typeof draft.compat === "object" && !Array.isArray(draft.compat) ? { ...draft.compat } : {};
			if (reasoningSupported) compat.supportsReasoningEffort = efforts.length > 0;
			else delete compat.supportsReasoningEffort;
			const contextWindow = positiveInteger(draft.contextWindow, "Context window");
			const maxTokens = positiveInteger(draft.maxTokens, "Maximum output");
			return {
				id,
				name: cleanText(draft.name) || id,
				...cleanText(draft.upstreamModelID) ? { upstreamModelID: cleanText(draft.upstreamModelID) } : {},
				...contextWindow === void 0 ? {} : { contextWindow },
				...maxTokens === void 0 ? {} : { maxTokens },
				input,
				...!reasoningSupported ? { reasoning: false } : {},
				...reasoningSupported && efforts.length > 0 ? { reasoningEfforts: Object.fromEntries(efforts.map((level) => [level, level])) } : {},
				...reasoningSupported && defaultReasoningEffort ? { defaultReasoningEffort } : {},
				...Object.keys(compat).length === 0 ? {} : { compat }
			};
		}
		// src/client/login-flow.js
		const wait = (ms, signal) => new Promise((resolve) => {
			const stop = () => {
				clearTimeout(timer);
				signal?.removeEventListener("abort", stop);
				resolve();
			};
			const timer = setTimeout(stop, ms);
			signal?.addEventListener("abort", stop, { once: true });
			if (signal?.aborted) stop();
		});
		/**
		* Browser navigation is kept for Web; desktop never navigates its renderer to the IdP.
		* @param {any} service
		* @param {string} profileID
		* @param {{signal?: AbortSignal, onPending?: (pending: boolean) => void, redirect?: (url: string) => void, interval?: number}} options
		*/
		async function signIn(service, profileID, { signal, onPending = (pending = false) => {}, redirect = (url) => window.location.assign(url), interval = 1e3 } = {}) {
			const result = await service.begin(profileID);
			if (result.mode === "redirect") {
				if (!signal?.aborted) redirect(result.authorizationURL);
				return service.status(profileID);
			}
			if (result.mode === "completed") return result.status;
			if (result.mode !== "external") throw new Error("Unsupported organization sign-in response");
			const expires = Math.min(Date.parse(result.expiresAt), Date.now() + 6e5);
			let completed = false;
			onPending(true);
			try {
				while (!signal?.aborted && Number.isFinite(expires) && Date.now() < expires) {
					const next = await service.loginStatus(result.loginID);
					if (next.state === "completed") {
						completed = true;
						return next.status;
					}
					if (next.state === "cancelled") return service.status(profileID);
					if (next.state === "failed") {
						const message = ["gateway_callback_issuer_missing", "gateway_callback_issuer_invalid"].includes(next.errorCode) ? "The authentication response does not match the sign-in configuration. Contact your administrator before trying again." : next.errorCode === "oidc_id_token_time_invalid" ? "The sign-in token failed its time check. Enable automatic date and time in system settings, synchronize your clock, and sign in again. If this continues, contact your administrator." : "Organization sign-in did not complete. Please try again.";
						throw Object.assign(new Error(message), { code: next.errorCode });
					}
					if (next.state === "expired") break;
					await wait(interval, signal);
				}
				if (signal?.aborted) {
					await service.cancelLogin(result.loginID);
					completed = true;
					return service.status(profileID);
				}
				throw Object.assign(/* @__PURE__ */ new Error("Organization sign-in expired. Please try again."), { code: "oidc_login_expired" });
			} finally {
				if (!completed) await service.cancelLogin(result.loginID).catch(() => {});
				onPending(false);
			}
		}
		// src/client/use-sign-in.ts
		function useSignIn(service) {
			const controller = (0, react.useRef)(null);
			const [pending, setPending] = (0, react.useState)(false);
			(0, react.useEffect)(() => () => {
				controller.current?.abort();
			}, []);
			return {
				pending,
				cancel: () => controller.current?.abort(),
				begin: async (profileID) => {
					controller.current?.abort();
					const current = new AbortController();
					controller.current = current;
					return signIn(service, profileID, {
						signal: current.signal,
						onPending: (value) => setPending(Boolean(value))
					});
				}
			};
		}
		// src/client/managed-provider.ts
		const h$2 = react.default.createElement;
		const border$1 = "var(--dsw-alias-border-l2, #e8d9d2)";
		const textPrimary = "var(--dsw-alias-label-primary, #231a17)";
		const textSecondary = "var(--dsw-alias-label-secondary, #75635c)";
		const textTertiary = "var(--dsw-alias-label-tertiary, #8a766f)";
		const background = "var(--dsw-alias-bg-layer-1, #fffdfb)";
		const buttonStyle = Object.freeze({
			border: `1px solid ${border$1}`,
			borderRadius: 9,
			padding: "8px 12px",
			background,
			color: textPrimary,
			cursor: "pointer",
			fontSize: 13
		});
		const panelStyle = Object.freeze({
			position: "fixed",
			inset: 0,
			zIndex: 1e4,
			display: "grid",
			placeItems: "center",
			padding: 20,
			background: "rgba(32, 24, 21, .30)",
			backdropFilter: "blur(4px)",
			boxSizing: "border-box"
		});
		const cardStyle = Object.freeze({
			width: "min(760px, calc(100vw - 40px))",
			maxHeight: "calc(100vh - 48px)",
			overflow: "auto",
			border: `1px solid ${border$1}`,
			borderRadius: 16,
			background,
			color: textPrimary,
			boxShadow: "0 22px 70px rgba(61, 35, 31, .18)",
			padding: 22,
			fontFamily: "system-ui, sans-serif",
			boxSizing: "border-box"
		});
		function ManagedProviderCard({ t, service, configuration }) {
			const sourceLabel = (value) => ({
				preset: t("managed.sourcePreset"),
				discovered: t("managed.sourceDiscovered"),
				discovery: t("managed.sourcePending"),
				manual: t("managed.sourceManual"),
				profile: t("managed.profileManaged")
			})[value] || t("managed.sourceProvider");
			const capabilityLabel = (value) => ({
				off: t("managed.effortOff"),
				minimal: t("managed.effortMinimal"),
				low: t("managed.effortLow"),
				medium: t("managed.effortMedium"),
				high: t("managed.effortHigh"),
				xhigh: t("managed.effortExtraHigh"),
				max: "Max"
			})[value] || value;
			const modalityLabel = (value) => ({
				text: t("managed.modalityText"),
				image: t("managed.modalityImage"),
				audio: t("managed.modalityAudio"),
				video: t("managed.modalityVideo")
			})[value] || value;
			const [management, setManagement] = (0, react.useState)(null);
			const [statuses, setStatuses] = (0, react.useState)({});
			const [busy, setBusy] = (0, react.useState)(false);
			const [error, setError] = (0, react.useState)("");
			const [notice, setNotice] = (0, react.useState)("");
			const [resourceIssues, setResourceIssues] = (0, react.useState)([]);
			const [addOpen, setAddOpen] = (0, react.useState)(false);
			const [baseURL, setBaseURL] = (0, react.useState)("");
			const [detailID, setDetailID] = (0, react.useState)("");
			const [editBaseURL, setEditBaseURL] = (0, react.useState)("");
			const [removeConfirmID, setRemoveConfirmID] = (0, react.useState)("");
			const [editingModels, setEditingModels] = (0, react.useState)(false);
			const [modelDrafts, setModelDrafts] = (0, react.useState)([]);
			const [restartRequired, setRestartRequired] = (0, react.useState)(false);
			const accent = configuration.profiles[0]?.brand?.primaryColor || "var(--dsw-alias-state-business-primary, #9f2636)";
			const primaryStyle = {
				...buttonStyle,
				background: accent,
				borderColor: accent,
				color: "white",
				fontWeight: 650
			};
			const inputStyle = {
				boxSizing: "border-box",
				width: "100%",
				height: 36,
				border: `1px solid ${border$1}`,
				borderRadius: 8,
				padding: "0 10px",
				background,
				color: textPrimary
			};
			const loadStatuses = async (next) => {
				const rows = await Promise.all(next.profiles.filter((profile) => profile.enabled).map(async (profile) => {
					try {
						return [profile.id, await service.status(profile.id)];
					} catch {
						return [profile.id, null];
					}
				}));
				setStatuses(Object.fromEntries(rows.map(([id]) => [id, service.accountSnapshot(id)])));
			};
			const refreshResources = async (id) => {
				if (service.accountSnapshot(id)?.credentialReady) {
					const result = await service.resources(id);
					setResourceIssues(Array.isArray(result?.issues) ? result.issues : []);
				}
			};
			const refresh = async () => {
				const next = await service.management();
				setManagement(next);
				setRestartRequired(next.restartRequired === true);
				await loadStatuses(next);
				for (const profile of next.profiles.filter((row) => row.enabled)) refreshResources(profile.id).then(() => {
					service.management().then(setManagement).catch(() => {});
				}).catch(() => {});
				return next;
			};
			(0, react.useEffect)(() => {
				refresh().catch((cause) => setError(cause?.message || String(cause)));
			}, []);
			(0, react.useEffect)(() => service.subscribeAccounts((id) => {
				const status = service.accountSnapshot(id);
				setStatuses((current) => ({
					...current,
					[id]: status
				}));
				refreshResources(id).catch(() => {});
			}), [service]);
			const run = async (operation, message = "") => {
				setBusy(true);
				setError("");
				setNotice("");
				try {
					const result = await operation();
					if (result?.profiles) {
						setManagement(result);
						setRestartRequired(result.restartRequired === true);
						await loadStatuses(result);
					} else if (result?.profileID) {
						setStatuses((current) => ({
							...current,
							[result.profileID]: service.accountSnapshot(result.profileID)
						}));
						await refreshResources(result.profileID);
						setManagement(await service.management());
					}
					if (message) setNotice(message);
					return result;
				} catch (cause) {
					setError(cause?.message || String(cause));
					return null;
				} finally {
					setBusy(false);
				}
			};
			const login = useSignIn(service);
			const signIn = (profileID) => run(() => login.begin(profileID));
			const connect = (profileID) => signIn(profileID);
			if (!management) return h$2("p", { style: {
				margin: "18px 0",
				color: textSecondary,
				fontSize: 12
			} }, t("managed.loading"));
			const canManageProfiles = !configuration.configFile && management.capabilities.manageProfiles === true;
			const canManageModels = !configuration.configFile && management.capabilities.manageModels === true;
			const noModelsNotice = configuration.configFile ? t("managed.fileModelsHint") : t("managed.noModels");
			const canRestart = management.capabilities.restart === true;
			const detail = management.profiles.find((profile) => profile.id === detailID) ?? null;
			const configured = management.profiles.filter((profile) => profile.configured);
			const available = management.profiles.filter((profile) => !profile.configured && profile.builtIn);
			const openDetail = (profile) => {
				setDetailID(profile.id);
				setEditBaseURL(profile.baseURL);
				setRemoveConfirmID("");
				setEditingModels(false);
				setModelDrafts((profile.runtime?.models ?? []).map(runtimeModelDraft));
			};
			const enable = (id) => run(async () => {
				const result = await service.activate(id);
				if (canRestart) await service.restart();
				return result;
			});
			const disable = () => run(async () => {
				const result = await service.activate("");
				if (canRestart) await service.restart();
				return result;
			});
			const addCustom = async (event) => {
				event.preventDefault();
				if (await run(() => service.addCustom(baseURL))) {
					setBaseURL("");
					setAddOpen(false);
				}
			};
			const updateCustom = async (event) => {
				event.preventDefault();
				if ((await run(() => service.updateCustom(detail.id, editBaseURL)))?.restartRequired) setRestartRequired(true);
			};
			const removeProfile = async (profile) => {
				const result = await run(() => service.removeProfile(profile.id));
				if (!result) return;
				setDetailID("");
				setRemoveConfirmID("");
				if (profile.enabled && result.restartRequired && canRestart) await service.restart();
			};
			const updateDraft = (index, patch) => setModelDrafts((current) => current.map((draft, candidate) => candidate === index ? {
				...draft,
				...patch
			} : draft));
			const toggleDraft = (index, field, value) => setModelDrafts((current) => current.map((draft, candidate) => {
				if (candidate !== index) return draft;
				const values = Array.isArray(draft[field]) ? draft[field] : [];
				return {
					...draft,
					[field]: values.includes(value) ? values.filter((entry) => entry !== value) : [...values, value]
				};
			}));
			const saveModels = async (event) => {
				event.preventDefault();
				if (await run(() => service.configureModels(detail.id, "manual", modelDrafts.map(serializeRuntimeModelDraft)))) setEditingModels(false);
			};
			const useDiscovery = async () => {
				if (await run(() => service.configureModels(detail.id, "discovery", []))) {
					setEditingModels(false);
					setModelDrafts([]);
				}
			};
			const providerCards = configured.length > 0 ? h$2("div", { style: {
				display: "grid",
				gap: 10
			} }, ...configured.map((profile) => {
				const status = statuses[profile.id];
				const connected = profile.enabled && status?.state === "connected";
				const modelBadges = !profile.providerID ? [h$2("span", {
					key: "identity",
					style: {
						color: textSecondary,
						fontSize: 11
					}
				}, t("managed.identityOnly"))] : profile.runtime.models.length > 0 ? profile.runtime.models.map((model) => h$2("code", {
					key: model.id,
					style: {
						borderRadius: 6,
						padding: "3px 7px",
						background: "var(--dsw-alias-bg-layer-2, #f6f1ee)",
						color: textSecondary,
						fontSize: 11
					}
				}, model.id)) : [h$2("span", {
					key: "empty",
					style: {
						color: textTertiary,
						fontSize: 11
					}
				}, noModelsNotice)];
				return h$2("article", {
					key: profile.id,
					style: {
						border: `1px solid ${profile.enabled ? accent : border$1}`,
						borderRadius: 13,
						background,
						padding: 15
					}
				}, h$2("div", { style: {
					display: "flex",
					justifyContent: "space-between",
					alignItems: "flex-start",
					gap: 16
				} }, h$2("div", { style: { minWidth: 0 } }, h$2("div", { style: {
					display: "flex",
					alignItems: "center",
					gap: 7,
					flexWrap: "wrap"
				} }, h$2("strong", { style: { fontSize: 15 } }, profile.displayName), h$2("span", { style: {
					borderRadius: 999,
					padding: "2px 7px",
					background: "var(--dsw-alias-bg-layer-2, #eef1f6)",
					color: textSecondary,
					fontSize: 11
				} }, configuration.configFile ? t("managed.configurationFile") : profile.builtIn ? t("managed.verified") : t("managed.custom")), h$2("span", { style: {
					borderRadius: 999,
					padding: "2px 7px",
					border: `1px solid ${connected ? "var(--dsw-alias-state-success-primary, #357a55)" : border$1}`,
					color: connected ? "var(--dsw-alias-state-success-primary, #357a55)" : profile.enabled ? accent : textTertiary,
					fontSize: 11
				} }, connected ? t("managed.connected") : profile.enabled ? t("managed.enabled") : t("managed.disabled"))), h$2("div", { style: {
					marginTop: 6,
					color: textSecondary,
					fontSize: 11,
					overflowWrap: "anywhere"
				} }, profile.baseURL), h$2("div", { style: {
					display: "flex",
					gap: 6,
					marginTop: 8,
					flexWrap: "wrap"
				} }, ...modelBadges)), h$2("div", { style: {
					display: "flex",
					gap: 7,
					flex: "none",
					flexWrap: "wrap",
					justifyContent: "flex-end"
				} }, h$2("button", {
					type: "button",
					disabled: busy,
					style: buttonStyle,
					onClick: () => openDetail(profile)
				}, canManageProfiles || canManageModels ? t("managed.configure") : t("managed.viewDetails")), canManageProfiles && !profile.enabled && h$2("button", {
					type: "button",
					disabled: busy,
					style: primaryStyle,
					onClick: () => enable(profile.id)
				}, t("managed.enable")), profile.enabled && !restartRequired && !connected && h$2("button", {
					type: "button",
					disabled: busy,
					style: primaryStyle,
					onClick: () => connect(profile.id)
				}, busy ? t("managed.processing") : t("managed.login")), profile.enabled && !restartRequired && connected && h$2("button", {
					type: "button",
					disabled: busy,
					style: buttonStyle,
					onClick: () => run(() => service.reconcile(profile.id, {}))
				}, t("managed.refresh")))));
			})) : h$2("div", { style: {
				padding: 18,
				border: `1px dashed ${border$1}`,
				borderRadius: 13,
				background
			} }, h$2("strong", { style: {
				display: "block",
				fontSize: 14
			} }, t("managed.emptyTitle")), h$2("p", { style: {
				margin: "6px 0 0",
				color: textSecondary,
				fontSize: 12,
				lineHeight: 1.55
			} }, configuration.configFile ? t("managed.fileEmptyHint") : t("managed.emptyHint")));
			const addDialog = addOpen && h$2("div", {
				style: panelStyle,
				onMouseDown: (event) => {
					if (event.target === event.currentTarget && !busy) setAddOpen(false);
				}
			}, h$2("div", {
				role: "dialog",
				"aria-modal": "true",
				"aria-label": t("managed.addTitle"),
				style: {
					...cardStyle,
					width: "min(660px, calc(100vw - 40px))"
				}
			}, h$2("div", { style: {
				display: "flex",
				justifyContent: "space-between",
				gap: 14
			} }, h$2("div", null, h$2("h2", { style: {
				margin: "0 0 4px",
				fontSize: 22
			} }, t("managed.addTitle")), h$2("p", { style: {
				margin: 0,
				color: textSecondary,
				fontSize: 12
			} }, t("managed.addDescription"))), h$2("button", {
				type: "button",
				disabled: busy,
				"aria-label": t("managed.close"),
				onClick: () => setAddOpen(false),
				style: buttonStyle
			}, "×")), available.length > 0 && h$2("div", { style: {
				display: "grid",
				gap: 8,
				marginTop: 18
			} }, ...available.map((profile) => h$2("article", {
				key: profile.id,
				style: {
					display: "flex",
					justifyContent: "space-between",
					gap: 14,
					border: `1px solid ${border$1}`,
					borderRadius: 11,
					padding: 13
				}
			}, h$2("div", null, h$2("strong", null, profile.displayName), h$2("div", { style: {
				marginTop: 4,
				color: textTertiary,
				fontSize: 11
			} }, profile.baseURL)), h$2("button", {
				type: "button",
				disabled: busy,
				style: primaryStyle,
				onClick: () => run(() => service.configure(profile.id)).then(() => setAddOpen(false))
			}, t("managed.addVerified"))))), h$2("form", {
				onSubmit: addCustom,
				style: {
					marginTop: 20,
					paddingTop: 17,
					borderTop: `1px solid ${border$1}`
				}
			}, h$2("strong", { style: {
				display: "block",
				fontSize: 13
			} }, t("managed.compatible")), h$2("p", { style: {
				margin: "5px 0 10px",
				color: textSecondary,
				fontSize: 12
			} }, t("managed.compatibleHint")), h$2("div", { style: {
				display: "flex",
				gap: 8
			} }, h$2("input", {
				type: "url",
				required: true,
				value: baseURL,
				placeholder: "https://ai.example.edu",
				onChange: (event) => setBaseURL(event.currentTarget.value),
				style: inputStyle
			}), h$2("button", {
				type: "submit",
				disabled: busy,
				style: primaryStyle
			}, busy ? t("managed.saving") : t("managed.saveService"))))));
			const modelEditors = modelDrafts.map((draft, index) => h$2("article", {
				key: index,
				style: {
					border: `1px solid ${border$1}`,
					borderRadius: 11,
					padding: 13
				}
			}, h$2("div", { style: {
				display: "flex",
				justifyContent: "space-between",
				marginBottom: 10
			} }, h$2("strong", null, `${t("managed.model")} ${index + 1}`), modelDrafts.length > 1 && h$2("button", {
				type: "button",
				style: buttonStyle,
				onClick: () => setModelDrafts((current) => current.filter((_, candidate) => candidate !== index))
			}, t("managed.remove"))), h$2("div", { style: {
				display: "grid",
				gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
				gap: 9
			} }, ...[
				[t("managed.modelID"), "id"],
				[t("managed.displayName"), "name"],
				[t("managed.baseModelID"), "upstreamModelID"],
				[t("managed.contextWindow"), "contextWindow"],
				[t("managed.maxOutput"), "maxTokens"]
			].map(([label, field]) => h$2("label", {
				key: field,
				style: { fontSize: 11 }
			}, label, h$2("input", {
				required: field === "id",
				value: draft[field],
				onChange: (event) => updateDraft(index, { [field]: event.currentTarget.value }),
				style: {
					...inputStyle,
					marginTop: 5
				}
			})))), h$2("div", { style: {
				marginTop: 10,
				fontSize: 11
			} }, h$2("span", { style: {
				marginRight: 10,
				color: textSecondary
			} }, t("managed.modalities")), ...[
				"text",
				"image",
				"audio",
				"video"
			].map((value) => h$2("label", {
				key: value,
				style: { marginRight: 11 }
			}, h$2("input", {
				type: "checkbox",
				checked: draft.input.includes(value),
				onChange: () => toggleDraft(index, "input", value)
			}), ` ${modalityLabel(value)}`))), h$2("div", { style: {
				marginTop: 8,
				fontSize: 11
			} }, h$2("span", { style: {
				marginRight: 10,
				color: textSecondary
			} }, t("managed.reasoningLevels")), h$2("label", { style: { marginRight: 12 } }, h$2("input", {
				type: "checkbox",
				checked: draft.reasoningSupported,
				onChange: (event) => updateDraft(index, {
					reasoningSupported: event.currentTarget.checked,
					reasoning: event.currentTarget.checked ? draft.reasoning : []
				})
			}), ` ${t("managed.supportsReasoning")}`), ...draft.reasoningSupported ? reasoningEffortOrder.map((value) => h$2("label", {
				key: value,
				style: { marginRight: 11 }
			}, h$2("input", {
				type: "checkbox",
				checked: draft.reasoning.includes(value),
				onChange: () => toggleDraft(index, "reasoning", value)
			}), ` ${capabilityLabel(value)}`)) : []), draft.reasoningSupported && draft.reasoning.length > 0 && h$2("label", { style: {
				display: "block",
				marginTop: 9,
				fontSize: 11
			} }, t("managed.defaultReasoning"), h$2("select", {
				value: draft.reasoning.includes(draft.defaultReasoningEffort) ? draft.defaultReasoningEffort : "",
				onChange: (event) => updateDraft(index, { defaultReasoningEffort: event.currentTarget.value }),
				style: {
					...inputStyle,
					marginTop: 5
				}
			}, h$2("option", { value: "" }, t("managed.decidedByService")), ...draft.reasoning.slice().sort((left, right) => reasoningEffortOrder.indexOf(left) - reasoningEffortOrder.indexOf(right)).map((value) => h$2("option", {
				key: value,
				value
			}, capabilityLabel(value)))))));
			const detailDialog = detail && h$2("div", {
				style: panelStyle,
				onMouseDown: (event) => {
					if (event.target === event.currentTarget && !busy) setDetailID("");
				}
			}, h$2("div", {
				role: "dialog",
				"aria-modal": "true",
				"aria-label": `${detail.displayName} ${t("managed.configure")}`,
				style: cardStyle
			}, h$2("div", { style: {
				display: "flex",
				justifyContent: "space-between",
				gap: 14
			} }, h$2("div", { style: { minWidth: 0 } }, h$2("h2", { style: {
				margin: "0 0 4px",
				fontSize: 22
			} }, detail.displayName), h$2("p", { style: {
				margin: 0,
				color: textSecondary,
				fontSize: 12,
				overflowWrap: "anywhere"
			} }, `${detail.organization} · ${detail.baseURL}`)), h$2("button", {
				type: "button",
				disabled: busy,
				"aria-label": t("managed.close"),
				onClick: () => setDetailID(""),
				style: buttonStyle
			}, "×")), h$2("div", { style: {
				display: "grid",
				gridTemplateColumns: "repeat(auto-fit, minmax(145px, 1fr))",
				gap: 8,
				marginTop: 17
			} }, ...[
				[t("managed.providerID"), detail.providerID],
				[t("managed.modelCatalog"), sourceLabel(detail.runtime.modelSource)],
				[t("managed.defaultContext"), modelCapabilitySummary({}, detail.runtime).contextWindow],
				[t("managed.defaultOutput"), modelCapabilitySummary({}, detail.runtime).maxTokens]
			].map(([label, value]) => h$2("div", {
				key: label,
				style: {
					border: `1px solid ${border$1}`,
					borderRadius: 9,
					padding: 10
				}
			}, h$2("span", { style: {
				display: "block",
				color: textTertiary,
				fontSize: 10
			} }, label), h$2("strong", { style: {
				display: "block",
				marginTop: 4,
				fontSize: 12
			} }, value || t("managed.unspecified"))))), canManageProfiles && !detail.builtIn && h$2("form", {
				onSubmit: updateCustom,
				style: {
					marginTop: 16,
					padding: 12,
					border: `1px solid ${border$1}`,
					borderRadius: 10
				}
			}, h$2("strong", { style: { fontSize: 12 } }, t("managed.editAddress")), h$2("p", { style: {
				margin: "4px 0 9px",
				color: textTertiary,
				fontSize: 11
			} }, t("managed.editAddressHint")), h$2("div", { style: {
				display: "flex",
				gap: 8
			} }, h$2("input", {
				type: "url",
				required: true,
				value: editBaseURL,
				onChange: (event) => setEditBaseURL(event.currentTarget.value),
				style: inputStyle
			}), h$2("button", {
				type: "submit",
				disabled: busy || editBaseURL === detail.baseURL,
				style: buttonStyle
			}, t("managed.save")))), h$2("div", { style: {
				marginTop: 20,
				display: "flex",
				justifyContent: "space-between",
				gap: 12
			} }, h$2("div", null, h$2("strong", { style: { fontSize: 14 } }, t("managed.modelCapability")), h$2("p", { style: {
				margin: "4px 0 0",
				color: textTertiary,
				fontSize: 11
			} }, canManageModels && !detail.builtIn ? t("managed.customModels") : t("managed.readonlyModels"))), canManageModels && !detail.builtIn && h$2("div", { style: {
				display: "flex",
				gap: 7
			} }, h$2("button", {
				type: "button",
				disabled: busy,
				style: buttonStyle,
				onClick: useDiscovery
			}, t("managed.automatic")), h$2("button", {
				type: "button",
				disabled: busy,
				style: editingModels ? primaryStyle : buttonStyle,
				onClick: () => {
					setModelDrafts(detail.runtime.models.map(runtimeModelDraft).concat(detail.runtime.models.length ? [] : [runtimeModelDraft()]));
					setEditingModels(true);
				}
			}, t("managed.manual")))), !editingModels && h$2("div", { style: {
				display: "grid",
				gap: 9,
				marginTop: 11
			} }, ...detail.runtime.models.length > 0 ? detail.runtime.models.map((model) => {
				const summary = modelCapabilitySummary(model, detail.runtime);
				return h$2("article", {
					key: model.id,
					style: {
						border: `1px solid ${border$1}`,
						borderRadius: 11,
						padding: 13
					}
				}, h$2("div", { style: {
					display: "flex",
					gap: 8,
					flexWrap: "wrap"
				} }, h$2("strong", null, summary.name), summary.name !== summary.id && h$2("code", { style: {
					color: textTertiary,
					fontSize: 11
				} }, summary.id), summary.multimodal && h$2("span", { style: {
					color: "var(--dsw-alias-state-business-primary, #355c91)",
					fontSize: 10
				} }, t("managed.multimodal"))), h$2("div", { style: {
					display: "grid",
					gridTemplateColumns: "repeat(auto-fit, minmax(125px, 1fr))",
					gap: 8,
					marginTop: 10,
					color: textSecondary,
					fontSize: 11
				} }, summary.upstreamModelID && h$2("span", null, `${t("managed.baseModel")}：${summary.upstreamModelID}`), h$2("span", null, `${t("managed.context")}：${summary.contextWindow || t("managed.unspecified")}`), h$2("span", null, `${t("managed.output")}：${summary.maxTokens || t("managed.unspecified")}`), h$2("span", null, `${t("managed.input")}：${summary.input.map(modalityLabel).join("、")}`), h$2("span", null, `${t("managed.reasoning")}：${!summary.reasoningSupported ? t("managed.unsupported") : summary.reasoningEfforts.length ? summary.reasoningEfforts.map(capabilityLabel).join("、") : t("managed.decidedByService")}`)));
			}) : [h$2("div", {
				key: "empty",
				style: {
					border: `1px dashed ${border$1}`,
					borderRadius: 11,
					padding: 14,
					color: textTertiary,
					fontSize: 12
				}
			}, noModelsNotice)]), editingModels && h$2("form", {
				onSubmit: saveModels,
				style: { marginTop: 11 }
			}, h$2("div", { style: {
				display: "grid",
				gap: 10
			} }, ...modelEditors), h$2("div", { style: {
				display: "flex",
				justifyContent: "space-between",
				marginTop: 11
			} }, h$2("button", {
				type: "button",
				style: buttonStyle,
				onClick: () => setModelDrafts((current) => [...current, runtimeModelDraft()])
			}, t("managed.addModel")), h$2("div", { style: {
				display: "flex",
				gap: 8
			} }, h$2("button", {
				type: "button",
				style: buttonStyle,
				onClick: () => setEditingModels(false)
			}, t("managed.cancel")), h$2("button", {
				type: "submit",
				disabled: busy,
				style: primaryStyle
			}, t("managed.saveModels"))))), canManageProfiles && h$2("div", { style: {
				display: "flex",
				justifyContent: "space-between",
				gap: 10,
				marginTop: 18,
				paddingTop: 14,
				borderTop: `1px solid ${border$1}`
			} }, h$2("div", null, removeConfirmID === detail.id ? h$2("span", { style: {
				color: "var(--dsw-alias-state-error-primary, #a82332)",
				fontSize: 11
			} }, detail.builtIn ? t("managed.confirmRemove") : t("managed.confirmDelete")) : h$2("button", {
				type: "button",
				disabled: busy,
				style: {
					...buttonStyle,
					color: "var(--dsw-alias-state-error-primary, #a82332)"
				},
				onClick: () => setRemoveConfirmID(detail.id)
			}, detail.builtIn ? t("managed.removeService") : t("managed.deleteService")), removeConfirmID === detail.id && h$2("span", { style: { marginLeft: 8 } }, h$2("button", {
				type: "button",
				style: buttonStyle,
				onClick: () => setRemoveConfirmID("")
			}, t("managed.cancel")), h$2("button", {
				type: "button",
				style: {
					...primaryStyle,
					marginLeft: 6
				},
				onClick: () => removeProfile(detail)
			}, t("managed.confirm")))), detail.enabled ? h$2("button", {
				type: "button",
				disabled: busy,
				style: buttonStyle,
				onClick: disable
			}, t("managed.disable")) : h$2("button", {
				type: "button",
				disabled: busy,
				style: primaryStyle,
				onClick: () => enable(detail.id)
			}, t("managed.enable")))));
			return h$2("section", {
				"data-dsh-oidc-managed-provider": "true",
				style: { margin: "18px 0" }
			}, h$2("div", { style: {
				display: "flex",
				justifyContent: "space-between",
				gap: 16,
				marginBottom: 11
			} }, h$2("div", null, h$2("strong", { style: { fontSize: 14 } }, t("managed.title")), h$2("p", { style: {
				margin: "4px 0 0",
				color: textSecondary,
				fontSize: 12,
				lineHeight: 1.55
			} }, t("managed.description"))), canManageProfiles && h$2("button", {
				type: "button",
				disabled: busy,
				style: primaryStyle,
				onClick: () => {
					setError("");
					setNotice("");
					setAddOpen(true);
				}
			}, t("managed.add"))), configuration.configFile ? h$2("div", {
				"data-eduwork-config-file": true,
				style: {
					margin: "10px 0",
					color: textSecondary,
					fontSize: 12,
					lineHeight: 1.7,
					overflowWrap: "anywhere"
				}
			}, h$2("p", { style: { margin: 0 } }, t("managed.fileHint")), configuration.configFile.canOpen ? h$2("div", { style: {
				display: "flex",
				flexWrap: "wrap",
				gap: 8,
				marginTop: 10
			} }, h$2("button", {
				type: "button",
				style: primaryStyle,
				disabled: busy,
				onClick: () => run(() => service.openConfiguration("config"), t("managed.configOpened"))
			}, t("managed.openConfig")), h$2("button", {
				type: "button",
				style: buttonStyle,
				disabled: busy,
				onClick: () => run(() => service.openConfiguration("examples"), t("managed.examplesOpened"))
			}, t("managed.openExamples"))) : h$2("div", { style: { marginTop: 6 } }, h$2("div", null, t("managed.fileFallback"), h$2("code", null, configuration.configFile.path)), h$2("div", null, t("managed.examplesHint")))) : management.mode === "profile" && h$2("p", { style: {
				margin: "8px 0",
				color: textTertiary,
				fontSize: 11
			} }, t("managed.profileNotice")), login.pending && h$2("p", { role: "status" }, t("managed.waiting"), " ", h$2("button", {
				type: "button",
				style: buttonStyle,
				onClick: login.cancel
			}, t("managed.cancelLogin"))), error && h$2("p", {
				role: "alert",
				style: {
					color: "var(--dsw-alias-state-error-primary, #a82332)",
					fontSize: 12
				}
			}, error), notice && h$2("p", {
				role: "status",
				style: {
					color: "var(--dsw-alias-state-success-primary, #357a55)",
					fontSize: 12
				}
			}, notice), resourceIssues.includes("model_capabilities_conservative") && h$2("p", {
				role: "status",
				"data-dsw-oidc-resource-issue": "model_capabilities_conservative",
				style: {
					color: "var(--dsw-alias-state-warning-primary, #8a5a00)",
					fontSize: 12
				}
			}, t("managed.capabilityFallback")), restartRequired && canRestart && h$2("div", { style: {
				display: "flex",
				justifyContent: "space-between",
				gap: 12,
				margin: "10px 0",
				padding: 11,
				border: `1px solid ${border$1}`,
				borderRadius: 10
			} }, h$2("span", { style: {
				color: textSecondary,
				fontSize: 12
			} }, t("managed.restartNotice")), h$2("button", {
				type: "button",
				disabled: busy,
				style: primaryStyle,
				onClick: () => run(service.restart)
			}, t("managed.restart"))), providerCards, addDialog, detailDialog);
		}
		// src/client/use-account-status.ts
		function useAccountStatus(service, profileID) {
			const subscribe = (0, react.useCallback)((changed) => service.subscribeAccounts((id) => {
				if (id === profileID) changed();
			}), [service, profileID]);
			const snapshot = (0, react.useCallback)(() => service.accountSnapshot(profileID), [service, profileID]);
			const status = (0, react.useSyncExternalStore)(subscribe, snapshot, snapshot);
			(0, react.useEffect)(() => {
				service.status(profileID).catch(() => {});
			}, [service, profileID]);
			return status;
		}
		// src/client/account-state.js
		/** One account snapshot shared by onboarding, settings and sidebar consumers. */
		function createAccountState(base, { connected = async (_profileID) => {} } = {}) {
			const values = /* @__PURE__ */ new Map(), versions = /* @__PURE__ */ new Map(), epochs = /* @__PURE__ */ new Map(), reads = /* @__PURE__ */ new Map(), listeners = /* @__PURE__ */ new Set(), logins = /* @__PURE__ */ new Map();
			let disposed = false;
			const revision = (id) => versions.get(id) ?? 0;
			const invalidate = (id) => {
				versions.set(id, revision(id) + 1);
			};
			const epoch = (id) => epochs.get(id) ?? 0;
			const mutate = (id) => {
				invalidate(id);
				epochs.set(id, epoch(id) + 1);
				return epoch(id);
			};
			const publish = (status) => {
				if (disposed || !status?.profileID) return status;
				invalidate(status.profileID);
				const previous = values.get(status.profileID);
				if (JSON.stringify(previous) === JSON.stringify(status)) return previous;
				values.set(status.profileID, status);
				for (const listener of [...listeners]) listener(status.profileID);
				return status;
			};
			const status = (id) => {
				const version = revision(id), pending = reads.get(id);
				if (pending?.version === version) return pending.promise;
				const promise = base.status(id).then((value) => {
					if (revision(id) === version) publish(value);
					return values.get(id) ?? value;
				}).finally(() => {
					if (reads.get(id)?.promise === promise) reads.delete(id);
				});
				reads.set(id, {
					version,
					promise
				});
				return promise;
			};
			const activate = async (value) => {
				if (value?.state === "connected" && value.credentialReady) await connected(value.profileID);
			};
			const reconcile = async (id, select) => {
				const generation = mutate(id), result = await base.reconcile(id, {});
				if (epoch(id) === generation && !disposed) {
					publish(result);
					if (select) await activate(result);
				}
				return result;
			};
			return {
				service: {
					...base,
					status,
					accountSnapshot: (id) => values.get(id) ?? null,
					subscribeAccounts(listener) {
						listeners.add(listener);
						return () => listeners.delete(listener);
					},
					async begin(id) {
						const generation = mutate(id), result = await base.begin(id);
						if (epoch(id) !== generation || disposed) return result;
						if (result.mode === "external") logins.set(result.loginID, {
							id,
							generation
						});
						if (result.mode === "completed") {
							publish(result.status);
							await activate(result.status);
						}
						return result;
					},
					async loginStatus(loginID) {
						const next = await base.loginStatus(loginID), flow = logins.get(loginID);
						if (!flow || disposed || epoch(flow.id) !== flow.generation) return next;
						if (next.state === "completed" && next.status) {
							if (!flow.completion) {
								publish(next.status);
								flow.completion = activate(next.status);
							}
							await flow.completion;
						}
						return next;
					},
					reconcile: (id) => reconcile(id, false),
					useModels: (id) => reconcile(id, true),
					async logout(id) {
						const generation = mutate(id), result = await base.logout(id);
						if (epoch(id) === generation) publish(result);
						return result;
					},
					async refreshAccounts(ids) {
						for (const id of ids) invalidate(id);
						await Promise.all(ids.map((id) => status(id).catch(() => {})));
					}
				},
				dispose() {
					disposed = true;
					listeners.clear();
					logins.clear();
					reads.clear();
				}
			};
		}
		/** DSH 0.1.5 uses the current Session's ModelDirectory, not a global UI field. */
		async function selectConnectedModel(ctx, service, profileID, onlyIfMissing = false) {
			const { selection, changed } = await service.selectEnterpriseModel(profileID, { onlyIfMissing });
			if (!changed || !selection) return;
			const sessions = ctx.get?.("sessions");
			const current = sessions?.list?.getSnapshot().current;
			if (!current || sessions.subagentAddress(current) !== void 0) return;
			const directories = ctx.get?.("modelDirectories");
			if (!directories) throw new Error("已连接企业模型，但当前对话的模型选择器尚未准备好。请在模型菜单中选择。");
			const directory = directories.directoryFor(current);
			if (onlyIfMissing) {
				const state = await directory.load();
				if (state.current && state.routable !== false) return;
			}
			await directory.select(selection);
		}
		// src/client/account-menu.ts
		const h$1 = react.default.createElement;
		const action = {
			width: "100%",
			textAlign: "left",
			border: 0,
			borderRadius: 7,
			padding: "9px 10px",
			font: "inherit",
			cursor: "pointer",
			background: "var(--dsw-alias-bg-layer-2, #f5f6f8)",
			color: "inherit"
		};
		const secondary = "var(--dsw-alias-label-secondary, #69717f)";
		function AccountMenu({ t, service, profile, children, renderSlot, wide = true }) {
			const status = useAccountStatus(service, profile.id);
			const [open, setOpen] = (0, react.useState)(false);
			const [position, setPosition] = (0, react.useState)({
				left: 12,
				bottom: 60
			});
			const [busy, setBusy] = (0, react.useState)(false);
			const [error, setError] = (0, react.useState)("");
			const trigger = (0, react.useRef)(null), panel = (0, react.useRef)(null);
			const initialFocus = (0, react.useRef)("first");
			const id = (0, react.useId)(), login = useSignIn(service);
			const signedIn = status?.state === "connected" || status?.state === "authenticated";
			const educationCategory = accountEduCategory(status);
			const educationLabel = educationCategory ? t(`account.eduCategory.${educationCategory}`) : "";
			const close = (restore = false) => {
				setOpen(false);
				if (restore) trigger.current?.focus();
			};
			(0, react.useEffect)(() => {
				if (!open) return;
				const place = () => {
					const rect = trigger.current?.getBoundingClientRect();
					if (rect) setPosition({
						left: Math.max(8, Math.min(rect.left, window.innerWidth - 304)),
						bottom: Math.max(8, window.innerHeight - rect.top + 8)
					});
				};
				const inside = (target) => target instanceof Node && (trigger.current?.contains(target) || panel.current?.contains(target));
				const outside = (event) => {
					if (!inside(event.target)) close();
				};
				place();
				const items = panel.current?.querySelectorAll("[role=\"menuitem\"]:not(:disabled)");
				const first = initialFocus.current === "last" ? items?.[items.length - 1] : items?.[0];
				initialFocus.current = "first";
				if (first) first.focus();
				else panel.current?.focus();
				document.addEventListener("pointerdown", outside, true);
				document.addEventListener("focusin", outside, true);
				window.addEventListener("resize", place);
				window.addEventListener("scroll", place, true);
				return () => {
					document.removeEventListener("pointerdown", outside, true);
					document.removeEventListener("focusin", outside, true);
					window.removeEventListener("resize", place);
					window.removeEventListener("scroll", place, true);
				};
			}, [open]);
			const run = async (operation, exit = false) => {
				setBusy(true);
				setError("");
				try {
					await operation();
					if (exit) close(true);
				} catch (cause) {
					setError(cause?.message || String(cause));
				} finally {
					setBusy(false);
				}
			};
			const keydown = (event) => {
				if (event.key === "Escape") {
					event.preventDefault();
					event.stopPropagation();
					close(true);
					return;
				}
				if (![
					"ArrowDown",
					"ArrowUp",
					"Home",
					"End"
				].includes(event.key)) return;
				event.preventDefault();
				const items = Array.from(panel.current?.querySelectorAll("[role=\"menuitem\"]:not(:disabled)") ?? []);
				const index = items.indexOf(document.activeElement);
				items[event.key === "Home" ? 0 : event.key === "End" ? items.length - 1 : (index + (event.key === "ArrowDown" ? 1 : -1) + items.length) % items.length]?.focus();
			};
			const button = (label, onClick) => h$1("button", {
				type: "button",
				role: "menuitem",
				disabled: busy,
				style: action,
				onClick
			}, label);
			const refreshAccount = () => service.reconcile(profile.id, {});
			const defaultContent = signedIn && button(busy ? t("menu.processing") : t("menu.check"), () => void run(refreshAccount));
			const content = open && h$1("div", {
				ref: panel,
				id,
				role: "menu",
				tabIndex: -1,
				"aria-label": t("menu.menu"),
				onKeyDown: keydown,
				style: {
					position: "fixed",
					zIndex: 11e3,
					...position,
					width: "min(296px, calc(100vw - 16px))",
					maxHeight: "min(540px, calc(100vh - 80px))",
					overflowY: "auto",
					boxSizing: "border-box",
					padding: 14,
					border: "1px solid var(--dsw-alias-border-l2, #e1e4eb)",
					borderRadius: 13,
					background: "var(--dsw-alias-bg-layer-1, #fff)",
					color: "var(--dsw-alias-label-primary, #20232c)",
					boxShadow: "0 12px 38px #17264d20",
					fontSize: 12
				}
			}, h$1("div", {
				role: "presentation",
				style: { padding: "2px 3px 12px" }
			}, h$1("strong", null, accountUserName(status) || accountOrganization(profile)), h$1("div", { style: {
				marginTop: 4,
				color: secondary
			} }, [accountAffiliation(status) || accountOrganization(profile), educationLabel].filter(Boolean).join(" · "))), typeof renderSlot === "function" ? renderSlot("oidc.account.menu.details", {
				profile,
				status,
				busy,
				run,
				refreshAccount,
				defaultContent
			}, { fallback: defaultContent }) : defaultContent, h$1("div", { style: {
				display: "grid",
				gap: 6
			} }, !signedIn && button(busy ? t("menu.processing") : profile.brand?.loginButtonLabel || t("menu.login"), () => void run(() => login.begin(profile.id))), signedIn && button(t("menu.logout"), () => void run(() => service.logout(profile.id), true))), login.pending && h$1("p", { role: "status" }, t("menu.waiting"), " ", h$1("button", {
				type: "button",
				role: "menuitem",
				style: action,
				onClick: login.cancel
			}, t("menu.cancel"))), error && h$1("p", {
				role: "alert",
				style: {
					color: "var(--dsw-alias-state-error-primary, #a14d3b)",
					marginBottom: 0
				}
			}, error));
			return h$1(react.default.Fragment, null, h$1("button", {
				ref: trigger,
				type: "button",
				"aria-label": `${accountUserName(status) || accountOrganization(profile)} · ${t("menu.menu")}`,
				"aria-haspopup": "menu",
				"aria-expanded": open,
				"aria-controls": open ? id : void 0,
				title: t("menu.menu"),
				onClick: () => setOpen((value) => !value),
				onKeyDown: (event) => {
					if (event.key === "ArrowDown" || event.key === "ArrowUp") {
						event.preventDefault();
						initialFocus.current = event.key === "ArrowUp" ? "last" : "first";
						setOpen(true);
					} else if (event.key === "Escape") close(true);
				},
				style: {
					display: "block",
					width: wide ? "100%" : 36,
					border: 0,
					borderRadius: 9,
					padding: wide ? "7px 4px" : 4,
					cursor: "pointer",
					background: "transparent",
					color: "inherit",
					textAlign: "left"
				}
			}, children), content && typeof document !== "undefined" ? (0, react_dom.createPortal)(content, document.body) : null);
		}
		// src/client/index.ts
		const inject = [
			"slots",
			"locale",
			"remote",
			"theme"
		];
		const h = react.default.createElement;
		const enterpriseBrandPriority = -100;
		const border = "var(--dsw-alias-border-l2, #e5d4cc)";
		const button = Object.freeze({
			border: `1px solid ${border}`,
			borderRadius: 9,
			padding: "8px 12px",
			cursor: "pointer",
			background: "var(--dsw-alias-bg-layer-1, #fff)",
			color: "var(--dsw-alias-label-primary, #241a18)"
		});
		async function unwrapResult(operation, t) {
			const result = await operation;
			if (result?.ok === true) return result.value;
			throw new Error(result?.error?.message || result?.error?.code || t("account.unavailable"));
		}
		function ProductMark({ profile, size = 24 }) {
			const brand = profile.brand ?? {};
			if (brand.logoURL) return h("img", {
				src: brand.logoURL,
				width: size,
				height: size,
				alt: "",
				referrerPolicy: "no-referrer",
				style: {
					display: "block",
					objectFit: "contain",
					borderRadius: 5
				}
			});
			return h("span", {
				"aria-hidden": "true",
				style: {
					display: "grid",
					placeItems: "center",
					width: size,
					height: size,
					borderRadius: Math.max(5, Math.round(size * .18)),
					background: brand.primaryColor || "var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d6bfe)",
					color: "white",
					fontSize: Math.max(11, Math.round(size * .52)),
					fontWeight: 750
				}
			}, brand.mark || accountOrganization(profile).slice(0, 1));
		}
		function ProductName({ profile }) {
			return h("span", { style: {
				fontWeight: 650,
				fontSize: 15,
				whiteSpace: "nowrap"
			} }, profile.brand?.productName || profile.displayName);
		}
		function installBrand(ctx, profile) {
			const brand = profile.brand ?? {};
			if (Object.keys(brand).length === 0) return () => {};
			const productName = brand.productName || profile.displayName;
			const previousTitle = document.title;
			document.title = productName;
			let clearTokens = () => {};
			if (brand.primaryColor) {
				const pair = (light, dark) => ({
					light,
					dark
				});
				clearTokens = ctx.theme.overrideTokens("dsh-oidc", {
					"--dsw-alias-brand-primary": pair(brand.primaryColor, brand.primaryColor),
					"--dsw-alias-brand-primary-new-colorprimary-new-color": pair(brand.primaryColor, brand.primaryColor),
					"--dsw-alias-button-primary-fill": pair(brand.primaryColor, brand.primaryColor),
					"--dsw-alias-state-business-primary": pair(brand.primaryColor, brand.primaryColor),
					"--dsw-alias-label-primary-bluish": pair(brand.primaryColor, brand.primaryColor)
				});
			}
			const effects = [
				ctx.slots.inject("sidebar.brand.mark", () => ctx.slots.register({
					name: "sidebar.brand.mark",
					priority: enterpriseBrandPriority,
					inject: () => ({ profile })
				}, ProductMark)),
				ctx.slots.inject("sidebar.brand.name", () => ctx.slots.register({
					name: "sidebar.brand.name",
					priority: enterpriseBrandPriority,
					inject: () => ({ profile })
				}, ProductName)),
				ctx.slots.inject("conversation.hero.brand.mark", () => ctx.slots.register({
					name: "conversation.hero.brand.mark",
					priority: enterpriseBrandPriority,
					inject: () => ({ profile })
				}, ProductMark))
			];
			return () => {
				for (const dispose of effects.reverse()) dispose?.();
				clearTokens();
				if (document.title === productName) document.title = previousTitle;
			};
		}
		function useAccount(service, profileID) {
			const status = useAccountStatus(service, profileID);
			const [busy, setBusy] = (0, react.useState)("");
			const [error, setError] = (0, react.useState)("");
			(0, react.useEffect)(() => {
				let active = true;
				service.status(profileID).catch((cause) => {
					if (active) setError(cause?.message || String(cause));
				});
				return () => {
					active = false;
				};
			}, [service, profileID]);
			const run = async (name, operation) => {
				setBusy(name);
				setError("");
				try {
					await operation();
				} catch (cause) {
					setError(cause?.message || String(cause));
				} finally {
					setBusy("");
				}
			};
			return {
				status,
				busy,
				error,
				run
			};
		}
		function EnterpriseAccountCard({ t, service, configuration }) {
			const [profileID, setProfileID] = (0, react.useState)(configuration.profiles[0]?.id || "");
			const profile = configuration.profiles.find((candidate) => candidate.id === profileID) || configuration.profiles[0];
			const account = useAccount(service, profile.id);
			const primary = {
				...button,
				background: profile.brand?.primaryColor || "var(--dsw-alias-state-business-primary, #5157af)",
				color: "white",
				borderColor: "transparent"
			};
			const login = useSignIn(service);
			const begin = () => account.run("login", () => login.begin(profile.id));
			const stateLabel = account.status?.state === "connected" ? t("account.connected") : t("account.disconnected");
			const userName = accountUserName(account.status);
			const educationCategory = accountEduCategory(account.status);
			const educationLabel = educationCategory ? t(`account.eduCategory.${educationCategory}`) : "";
			return h("section", { style: {
				padding: "16px 0",
				borderBottom: `1px solid ${border}`
			} }, h("div", { style: {
				display: "flex",
				justifyContent: "space-between",
				gap: 16,
				alignItems: "flex-start"
			} }, h("div", { style: {
				display: "flex",
				gap: 10,
				minWidth: 0
			} }, h(ProductMark, {
				profile,
				size: 36
			}), h("div", null, h("strong", { style: {
				display: "block",
				fontSize: 14
			} }, userName || profile.displayName), h("span", { style: {
				color: "var(--dsw-alias-label-secondary)",
				fontSize: 12
			} }, accountStatusLine(profile, stateLabel, userName, accountAffiliation(account.status), educationLabel)))), configuration.profiles.length > 1 && h("select", {
				value: profile.id,
				onChange: (event) => setProfileID(event.currentTarget.value),
				style: button
			}, ...configuration.profiles.map((candidate) => h("option", {
				key: candidate.id,
				value: candidate.id
			}, candidate.displayName)))), h("p", { style: {
				margin: "12px 0 0",
				color: "var(--dsw-alias-label-secondary)",
				fontSize: 12,
				lineHeight: 1.6
			} }, profile.brand?.loginDescription || (profile.provider ? t("account.description") : t("account.identityDescription"))), h("div", { style: {
				marginTop: 12,
				display: "flex",
				gap: 8,
				flexWrap: "wrap"
			} }, account.status?.state !== "connected" && h("button", {
				type: "button",
				disabled: Boolean(account.busy),
				style: primary,
				onClick: begin
			}, account.busy ? t("account.connecting") : profile.brand?.loginButtonLabel || t("account.login")), account.status?.state === "connected" && h("button", {
				type: "button",
				disabled: Boolean(account.busy),
				style: button,
				onClick: () => account.run("reconcile", () => service.reconcile(profile.id, {}))
			}, account.busy ? t("account.checking") : t("account.check")), account.status?.state !== "signed_out" && h("button", {
				type: "button",
				disabled: Boolean(account.busy),
				style: button,
				onClick: () => account.run("logout", () => service.logout(profile.id))
			}, t("account.logout")), profile.brand?.supportURL && h("a", {
				href: profile.brand.supportURL,
				target: "_blank",
				rel: "noopener noreferrer",
				style: {
					...button,
					textDecoration: "none"
				}
			}, t("account.help"))), login.pending && h("p", { role: "status" }, t("account.waiting"), " ", h("button", {
				type: "button",
				style: button,
				onClick: login.cancel
			}, t("account.cancelLogin"))), account.error && h("p", {
				role: "alert",
				style: {
					margin: "10px 0 0",
					color: "var(--dsw-alias-state-error-primary, #a82332)",
					fontSize: 12
				}
			}, account.error), h("p", { style: {
				margin: "10px 0 0",
				color: "var(--dsw-alias-label-tertiary)",
				fontSize: 11
			} }, profile.provider ? `${profile.provider.displayName} · ${profile.provider.models.map((model) => model.name).join("、")}` : t("account.other")));
		}
		function EnterpriseOnboarding({ t, service, configuration, complete }) {
			const profile = configuration.profiles[0];
			const account = useAccount(service, profile.id);
			(0, react.useEffect)(() => {
				if (account.status?.state === "connected" && !account.busy && !account.error) complete();
			}, [
				account.status?.state,
				account.busy,
				account.error,
				complete
			]);
			const login = useSignIn(service);
			if (account.status === null || account.status?.state === "connected" && !account.busy && !account.error) return null;
			const primary = {
				...button,
				background: profile.brand?.primaryColor || "var(--dsw-alias-state-business-primary, #5157af)",
				color: "white",
				borderColor: "transparent"
			};
			const begin = () => account.run("login", () => login.begin(profile.id));
			return h("div", { style: {
				position: "fixed",
				inset: 0,
				zIndex: 1e4,
				display: "grid",
				placeItems: "center",
				padding: 24,
				background: "rgba(28, 24, 23, .32)",
				backdropFilter: "blur(4px)",
				boxSizing: "border-box"
			} }, h("section", {
				role: "dialog",
				"aria-modal": "true",
				"aria-label": profile.brand?.loginTitle || t("account.dialog"),
				style: {
					boxSizing: "border-box",
					width: "min(540px, 100%)",
					maxHeight: "calc(100vh - 48px)",
					overflow: "auto",
					border: `1px solid ${border}`,
					borderRadius: 16,
					padding: 26,
					background: "var(--dsw-alias-bg-layer-1, #fff)",
					color: "var(--dsw-alias-label-primary, #241a18)",
					boxShadow: "0 24px 80px rgba(42, 28, 24, .22)"
				}
			}, h("div", { style: {
				display: "flex",
				alignItems: "center",
				gap: 12
			} }, h(ProductMark, {
				profile,
				size: 40
			}), h("div", null, h("h2", { style: {
				margin: 0,
				fontSize: 20,
				fontWeight: 650
			} }, profile.brand?.loginTitle || t("account.dialog")), h("div", { style: {
				marginTop: 3,
				color: "var(--dsw-alias-label-secondary)",
				fontSize: 12
			} }, accountOrganization(profile)))), h("p", { style: {
				margin: "18px 0 0",
				color: "var(--dsw-alias-label-secondary)",
				fontSize: 13,
				lineHeight: 1.7
			} }, profile.brand?.loginDescription || (profile.provider ? t("account.shortDescription") : t("account.identityDescription"))), h("div", { style: {
				marginTop: 20,
				display: "flex",
				gap: 9,
				flexWrap: "wrap"
			} }, h("button", {
				type: "button",
				disabled: Boolean(account.busy),
				style: primary,
				onClick: account.status?.state === "connected" ? () => account.run("select", () => service.useModels(profile.id)) : begin
			}, account.busy ? t("account.connecting") : account.status?.state === "connected" ? t("account.useModels") : profile.brand?.loginButtonLabel || t("account.login")), h("button", {
				type: "button",
				disabled: Boolean(account.busy),
				style: button,
				onClick: complete
			}, t("account.other"))), login.pending && h("p", { role: "status" }, t("account.waiting"), " ", h("button", {
				type: "button",
				style: button,
				onClick: login.cancel
			}, t("account.cancelLogin"))), account.error && h("p", {
				role: "alert",
				style: {
					margin: "12px 0 0",
					color: "var(--dsw-alias-state-error-primary, #a82332)",
					fontSize: 12
				}
			}, account.error), h("p", { style: {
				margin: "16px 0 0",
				color: "var(--dsw-alias-label-tertiary)",
				fontSize: 11,
				lineHeight: 1.55
			} }, profile.provider ? `${t("account.enabled")} ${profile.provider.displayName}: ${profile.provider.models.map((model) => model.name).join("、")}` : t("account.other"))));
		}
		function FooterAccount({ t, service, configuration, renderSlot, wide = true }) {
			const profile = configuration.profiles[0];
			const status = useAccountStatus(service, profile.id);
			const userName = accountUserName(status);
			const educationCategory = accountEduCategory(status);
			const educationLabel = educationCategory ? t(`account.eduCategory.${educationCategory}`) : "";
			const statusLabel = status?.state === "connected" ? profile.provider ? t("account.footerConnected") : t("account.identityConnected") : t("account.footerSetup");
			const account = h(AccountMenu, {
				t,
				service,
				profile,
				renderSlot,
				wide
			}, h("div", { style: {
				display: "flex",
				alignItems: "center",
				gap: 9,
				minWidth: 0
			} }, h(ProductMark, {
				profile,
				size: 28
			}), wide && h("div", { style: { minWidth: 0 } }, h("div", { style: {
				overflow: "hidden",
				textOverflow: "ellipsis",
				whiteSpace: "nowrap",
				fontSize: 13,
				fontWeight: 600
			} }, userName || accountOrganization(profile)), h("div", { style: {
				fontSize: 10,
				color: "var(--dsw-alias-label-tertiary)"
			} }, accountStatusLine(profile, statusLabel, userName, accountAffiliation(status), educationLabel)))));
			return h("div", { style: {
				display: "flex",
				flexDirection: "column",
				width: wide ? "100%" : 36,
				minWidth: 0
			} }, account, typeof renderSlot === "function" ? renderSlot("oidc.account.footer.details", {
				profile,
				status,
				service,
				wide
			}, { fallback: null }) : null);
		}
		async function apply(ctx) {
			ctx.effect(() => ctx.locale.register(NS, dictionaries), "oidc: dictionaries");
			const t = ctx.locale.bind(NS);
			const unwrap = (operation) => unwrapResult(operation, t);
			const disposeRemote = await ctx.remote.$mount(TYPERT_REMOTE);
			ctx.inject(["remote.oidcAccounts"], (surfaceCtx) => {
				let cancelled = false;
				let disposeBrand = () => {};
				const disposers = [];
				const base = {
					configuration: () => unwrap(surfaceCtx.remote.oidcAccounts.configuration()),
					openConfiguration: (target) => unwrap(surfaceCtx.remote.oidcAccounts.openConfiguration(target)),
					status: (profileID) => unwrap(surfaceCtx.remote.oidcAccounts.status(profileID)),
					resources: (profileID) => unwrap(surfaceCtx.remote.oidcAccounts.resources(profileID)),
					begin: (profileID) => unwrap(surfaceCtx.remote.oidcAccounts.begin(profileID)),
					loginStatus: (loginID) => unwrap(surfaceCtx.remote.oidcAccounts.loginStatus(loginID)),
					cancelLogin: (loginID) => unwrap(surfaceCtx.remote.oidcAccounts.cancelLogin(loginID)),
					reconcile: (profileID, options) => unwrap(surfaceCtx.remote.oidcAccounts.reconcile(profileID, options)),
					selectEnterpriseModel: (profileID, options) => unwrap(surfaceCtx.remote.oidcAccounts.selectEnterpriseModel(profileID, options)),
					logout: (profileID) => unwrap(surfaceCtx.remote.oidcAccounts.logout(profileID)),
					management: () => unwrap(surfaceCtx.remote.oidcAccounts.management()),
					activate: (profileID) => unwrap(surfaceCtx.remote.oidcAccounts.activate(profileID)),
					configure: (profileID) => unwrap(surfaceCtx.remote.oidcAccounts.configure(profileID)),
					addCustom: (baseURL) => unwrap(surfaceCtx.remote.oidcAccounts.addCustom(baseURL)),
					updateCustom: (profileID, baseURL) => unwrap(surfaceCtx.remote.oidcAccounts.updateCustom(profileID, baseURL)),
					removeProfile: (profileID) => unwrap(surfaceCtx.remote.oidcAccounts.removeProfile(profileID)),
					configureModels: (profileID, modelMode, models) => unwrap(surfaceCtx.remote.oidcAccounts.configureModels(profileID, modelMode, models)),
					restart: () => unwrap(surfaceCtx.remote.oidcAccounts.restart())
				};
				const accounts = createAccountState(base, { connected: (profileID) => selectConnectedModel(surfaceCtx, base, profileID) });
				const service = accounts.service;
				service.configuration().then((configuration) => {
					if (cancelled || configuration.uiMode === "external") return;
					const ids = configuration.profiles.map((profile) => profile.id);
					const refreshAccounts = () => service.refreshAccounts(ids);
					if (typeof surfaceCtx.remote.$on === "function") disposers.push(surfaceCtx.remote.$on("credentials/reference-updated", refreshAccounts));
					if (typeof surfaceCtx.on === "function") disposers.push(surfaceCtx.on("connection/reset", refreshAccounts));
					refreshAccounts().then(async () => {
						if (cancelled) return;
						const connected = configuration.profiles.find((profile) => profile.provider && service.accountSnapshot(profile.id)?.credentialReady);
						if (connected) await selectConnectedModel(surfaceCtx, base, connected.id, true);
					}).catch(() => {});
					disposers.push(surfaceCtx.slots.inject("settings.models.footer", () => surfaceCtx.slots.register({
						name: "settings.models.footer",
						id: "dsh-oidc-enterprise",
						locale: NS,
						order: -100,
						inject: () => ({
							service,
							configuration
						})
					}, ManagedProviderCard)));
					if (configuration.uiMode === "models-only" || configuration.profiles.length === 0) return;
					if (configuration.manageProductBrand !== false) disposeBrand = installBrand(surfaceCtx, configuration.profiles[0]);
					disposers.push(surfaceCtx.slots.inject("settings.onboarding", () => surfaceCtx.slots.register({
						name: "settings.onboarding",
						id: "dsh-oidc-enterprise",
						locale: NS,
						order: -10,
						inject: () => ({
							service,
							configuration
						})
					}, EnterpriseOnboarding)));
					disposers.push(surfaceCtx.slots.inject("sidebar.footer.action", () => surfaceCtx.slots.register({
						name: "sidebar.footer.action",
						id: "dsh-oidc-account",
						locale: NS,
						order: -90,
						children: {
							"oidc.account.menu.details": {
								kind: "single",
								scope: "root"
							},
							"oidc.account.footer.details": {
								kind: "single",
								scope: "root"
							}
						},
						inject: () => ({
							service,
							configuration
						})
					}, FooterAccount)));
					disposers.push(surfaceCtx.slots.inject("settings.general.item", () => surfaceCtx.slots.register({
						name: "settings.general.item",
						id: "dsh-oidc-account",
						locale: NS,
						order: 10,
						inject: () => ({
							service,
							configuration
						})
					}, EnterpriseAccountCard)));
				}).catch((cause) => {
					console.error("dsh-oidc client initialization failed", cause);
				});
				surfaceCtx.effect(() => () => {
					cancelled = true;
					accounts.dispose();
					for (const dispose of disposers.reverse()) dispose?.();
					disposeBrand();
				}, "dsh-oidc: client surfaces");
			});
			return async () => {
				await disposeRemote();
			};
		}
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});

//# sourceMappingURL=client.js.map