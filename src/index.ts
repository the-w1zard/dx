import "@the-w1zard/alias_types";
import { M2RI } from "./map_rows";
import { M2DI } from "./map_dense";
import { M2BINI } from "./map_bin";
import { B2BI } from "./boolean_byte";
import { M2 as  M2I,  M2 } from "./map";
import { M2BI } from "./map_byte";
import { A2I } from './array'
import { D2I,  R2I, R2II } from './date'
import { ER2I } from './error'
import { I2I } from './iterator'
import { N2I } from './number'
import { O2 as O2I } from './object'
import { O3 as O3I } from './object_three'
import { O4 as O4I } from './object_four'
import { P2I } from './promise'
import { escapeRegex, REC2, RECC2 } from './reg_ex'
import { SET2I } from './set'
import { SET2BI } from './set_byte'
import { SOA_CODEC, soa_codeci  } from './soa_codec'
import { S2I } from './string'
import { U82I } from './unit8array'
import { USP2I } from './url_search_params'
import { WM2I } from './weak_map'
import { WS2I } from './weak_set'
import { ALL_MAPS, nestedi } from './nested'
import { wait_and_promise as wait_and_promisei} from './dlc/wait_and_promise'
import { twx as twxi} from './dlc/twx'
import { lwwState as lwwStatei} from './dlc/lww'
import { ignoreArg as ignoreArgi} from './dlc/ignore_arg'
import { barrier as barrieri} from './dlc/barrier'
import { callIf as callIfi} from './dlc/call_if'
import { clamp as clampi} from './dlc/clamp'
import { createLiveScope as createLiveScopei} from './dlc/create_live_scope'
import { deferred as deferredi} from './dlc/deferred'
import { evaluator as evaluatori} from './dlc/evaluator'
import { Finally as Finallyi} from './dlc/finally'
import { gate as gatei} from './dlc/gate'
import { invoke as invokei} from './dlc/invoke'
import { isDefined as isDefinedi} from './dlc/is_defined'
import { isNotDefined as isNotDefinedi} from './dlc/is_not_defined'
import { Lazy as Lazyi} from './dlc/lazy'
import { once as oncei} from './dlc/once'
import { orDefault as orDefaulti} from './dlc/or_default'
import { patchState as patchStatei} from './dlc/patch_state'
import { retryWithBackoff as retryWithBackoffi} from './dlc/retry_with_backoff'
import { runWithRetry as runWithRetryi} from './dlc/run_with_retry'
import { _serialExecutor as _serialExecutori} from './dlc/serial_executor'
import { setKey as setKeyi} from './dlc/set_keys'
import { setPrev as setPrevi} from './dlc/set_prev'
import { sleep as sleepi} from './dlc/sleep'
import { timedPromise as timedPromisei} from './dlc/timed_promise'
import { toPromise as toPromisei} from './dlc/to_promise'
import { tryCatch as tryCatchi} from './dlc/try_catch'
import { unreachable as unreachablei} from './dlc/unreachable'
import { MDisruptor as MDisruptorI } from "./map_disruptor";
import { MTracer as MTracerI } from "./map_tracer";
import { AVROWriter as AVROWriterI, AVROReader as AVROReaderI, BINARY_AVRO as BINARY_AVROI, IAVROReader, IAVROWriter, AVROValue  } from "./avro";
import { CBORI, CBORValue  } from "./cbor";
import { STracer, STracer  as STracerI} from "./set_tracer";
import { OTracer, OTracer  as OTracerI} from "./object_tracer";
import { type MaybePromise, MaybePromise as MaybePromisei } from './maybe_promise'
import { QUAD as QUADI} from './nested_hot_path'
const nestedInstace =  new nestedi()
if (typeof globalThis !== 'undefined') {
globalThis.QUAD = QUADI;
globalThis.MaybePromise = MaybePromisei;
globalThis.CBOR = CBORI;
globalThis.AVRO = BINARY_AVROI;
globalThis.AVROReader = AVROReaderI;
globalThis.AVROWriter = AVROWriterI;
globalThis.MDisruptor = MDisruptorI;
globalThis.MTracer = MTracerI;
globalThis.A2 = A2I;
globalThis.B2B = B2BI;
globalThis.D2 = D2I;
globalThis.R2 = R2I;
globalThis.O3 = O3I;
globalThis.O4 = O4I;
globalThis.R2FN = R2II;
globalThis.ER2 = ER2I 
globalThis.I2 = I2I;
globalThis.M2 = M2I;
globalThis.M2BIN = M2BINI;
globalThis.M2B = M2BI;
globalThis.M2D = M2DI;
globalThis.M2R = M2RI;
globalThis.nested = nestedInstace
globalThis.N2 = N2I;
globalThis.O2 = O2I;
globalThis.P2 = P2I 
globalThis.RE2 = REC2;
globalThis.RES2 = RECC2;
globalThis.SET2 = SET2I;
globalThis.SET2B = SET2BI;
globalThis.soa_codec = soa_codeci 
globalThis.S2 = S2I ;
globalThis.U82 = U82I;
globalThis.USP2 = USP2I 
globalThis.WM2 = WM2I;
globalThis.WS2 = WS2I
globalThis.M2BIN = M2BINI;
globalThis.callIf = callIfi
globalThis.clamp = clampi
globalThis.createLiveScope = createLiveScopei
globalThis.deferred = deferredi
globalThis.evaluator = evaluatori
globalThis.Finally = Finallyi
globalThis.gate = gatei
globalThis.invoke = invokei
globalThis.isDefined = isDefinedi
globalThis.isNotDefined = isNotDefinedi
globalThis.Lazy = Lazyi
globalThis.once = oncei
globalThis.orDefault = orDefaulti
globalThis.patchState = patchStatei
globalThis.retryWithBackoff = retryWithBackoffi
globalThis.runWithRetry = runWithRetryi
globalThis._serialExecutor = _serialExecutori
globalThis.setKey = setKeyi
globalThis.setPrev = setPrevi
globalThis.sleep = sleepi
globalThis.timedPromise = timedPromisei
globalThis.toPromise = toPromisei
globalThis.tryCatch = tryCatchi
globalThis.unreachable = unreachablei
globalThis.wait_and_promise = wait_and_promisei
globalThis.twx = twxi
globalThis.lwwState = lwwStatei
globalThis.ignoreArg = ignoreArgi
globalThis.barrier = barrieri
globalThis.STracer = STracerI
globalThis.OTracer = OTracerI
}

export {
    STracer,
    OTracer, 
    QUADI as QUAD,
    MaybePromisei as MaybePromise,
    AVROWriterI as  AVROWriter,
     AVROReaderI as AVROReader,
     BINARY_AVROI as AVRO,
CBORI as CBOR, 
     MDisruptorI as MDisruptor,
 MTracerI as MTracer,
    M2RI as M2R,
    M2DI as M2D, 
    M2BINI as M2BIN, 
    A2I as A2,
    B2BI as B2B,
    D2I as D2,
    ER2I as ER2,
    I2I as I2,
    M2BI as M2B,
    M2,
    N2I as N2,
    O2I as O2,
    P2I as P2,
    REC2 as RE2,
    RECC2 as RES2,
    SET2I as SET2,
    SET2BI as SET2B,
    SOA_CODEC ,
    soa_codeci as soa_codec,
    S2I as S2,
    U82I as U82,
    USP2I as USP2,
    WM2I as WM2,
    WS2I as WS2,
    R2I as R2,
    R2II as R2I 
}

declare global {
	/*  ==========================================================================================================================
		 The entire goal is to take what is already available and give them the upgrades / updates that they need to improve the 
		 ux/dx. That is it.
		 Not to wildy go off and create 400 fn's to throw on.
		 Create a class, extends the original api and throw it into global this so it is accessible without the need of importing
		 it.
		================================================================================== ⇦✦──⇦✦──✦──✦──← 'pew pew' 🧙 [UX/DX] */
		type MaybePromise<R = any> = R;
		var MaybePromise: typeof MaybePromisei;
		var QUAD: typeof QUADI;
		var B2B: typeof B2BI; // BOOLEAN BINARY
	
		var M2: typeof M2I; // map
		var M2B: typeof M2BI; // byte
		var M2BIN: typeof M2BINI; // binary
		var M2D: typeof M2DI; // dense
		var M2R: typeof M2RI; // rows
		var STracer: typeof STracerI; // rows
		var OTracer: typeof OTracerI; // rows
	
		var SET2: typeof SET2I; // set
		var SET2B: typeof SET2BI; // set
		var nested: nestedi; // nested
	
		var RES2: typeof RECC2; // reg ex static
		var RE2: typeof REC2; // reg ex
		var ER2: typeof ER2I; // error
		var D2: typeof D2I; // Date
		var A2: typeof A2I; // Array
		var O2: typeof O2I; // Object
		var O3: typeof O3I; // Object
		var O4: typeof O4I; // Object
		var WM2: typeof WM2I; // Weakmap
		var WS2: typeof WS2I; // Weakset
		var P2: typeof P2I; // Promise
		var S2: typeof S2I; // String
		var N2: typeof N2I; // Number
		var USP2: typeof USP2I; // URLSearchParams
		var U82: typeof U82I; // Uint8Array
		var I2: typeof I2I; // Iterator
		var R2: typeof R2I;
		var R2FN: typeof R2II;
		var callIf : typeof callIfi
		var clamp : typeof clampi
		var createLiveScope : typeof createLiveScopei
		var deferred : typeof deferredi
		var evaluator : typeof evaluatori
		var Finally : typeof Finallyi
		var gate : typeof gatei
		var invoke : typeof invokei
		var isDefined : typeof isDefinedi
		var isNotDefined : typeof isNotDefinedi
		var Lazy : typeof Lazyi
		var once : typeof oncei
		var orDefault : typeof orDefaulti
		var patchState : typeof patchStatei
		var retryWithBackoff : typeof retryWithBackoffi
		var runWithRetry : typeof runWithRetryi
		var _serialExecutor : typeof _serialExecutori
		var setKey : typeof setKeyi
		var setPrev : typeof setPrevi
		var sleep : typeof sleepi
		var timedPromise : typeof timedPromisei
		var toPromise : typeof toPromisei
		var tryCatch : typeof tryCatchi
		var unreachable : typeof unreachablei
		var wait_and_promise: typeof wait_and_promisei
		var twx: typeof twxi
		var lwwState: typeof lwwStatei
		var ignoreArg: typeof ignoreArgi
		var barrier: typeof barrieri
		var MDisruptor: typeof MDisruptorI
		var MTracer: typeof MTracerI
		var CBOR: typeof CBORI
		var AVROWriter: typeof AVROWriterI
		var AVROReader: typeof AVROReaderI
		var AVRO: typeof BINARY_AVROI
	
	
		var soa_codec: typeof soa_codeci;
		interface soa_codec {
			readonly maxPids: number;
			readonly channelMap: Int32Array;
			readonly subChannelMap: Int32Array;
			readonly tripChannelMap: Int32Array;
			readonly keyMap: Int32Array;
			readonly listeners: Array<((pid: number, val?: number) => void) | undefined>;
			nextPid: number;
		  
			allocatePid(rId: number, mId: number, sId: number, kId: number): number;
		}
		interface soa_codeci extends soa_codec {}
	
		//                                                                                                 [MAP]
		// #region ══════════════════════════════════════════════════════════════════════════════════════════════════════ 
		type M2Op = "set" | "del" | "upd" | "dirty";
		interface M2Event<H = A, T = A> {
			op: M2Op;
			pid?: H;
			k: H;
			v?: T;
			prev?: T;
			has: B;
			batch?: B;
		}
		type Sub<H, T> = (e: M2Event<H, T>) => V;
		interface Derived<H, T> {
			deps: AR<H>;
			fn: (...vals: AR<T>) => T;
			dirty: B;
			value?: T;
			has: B;
		}
		interface M2<H = A, T = A> {
			// ---- Map surface ----
			get(key: H): T | undefined;
			set(key: H, value: T): this;
			delete(key: H): boolean;
			has(key: H): boolean;
			clear(): void;
			forEach(
				callbackfn: (value: T, key: H, map: M2<H, T>) => void,
				thisArg?: any
			): void;
			readonly size: number;
			readonly getSize: number;
			readonly [Symbol.toStringTag]: string;
			[Symbol.iterator](): MapIterator<[H, T]>;
			entries(): MapIterator<[H, T]>;
			keys(): MapIterator<H>;
			values(): MapIterator<T>;
			getOrInsert(key: H, defaultValue: T): T;
			getOrInsertComputed(key: H, callback: (key: H) => T): T;
		
			// ---- aliases ----
			f(
				callbackfn: (value: T, key: H, map: M2<H, T>) => void,
				thisArg?: any
			): void;
		
			// ---- events, batching, derived ----
			on(fn: Sub<H, T>): () => V;
			off(fn: Sub<H, T>): V;
			batch(fn: () => void): this;
			s(v: UF<T>, k: H): this;
			mutate(k: H, fn: (old: T, has: true) => T): T | UD;
			d(k: H): B;
			c(): V;
			dv(k: H, deps: AR<H>, fn: (...vals: AR<T>) => T): this;
			dirty(...keys: AR<H>): this;
			g(k: H): T | UD;
			h(k: H): B;
		
			// ---- debug ----
			$debug(limit?: N): this;
			$strict(): this;
			$history(): AR<M2Event<H, T>>;
			$why(k: H): M2Event<H, T> | UD;
			$diff(other: M2<H, T>): {
				add: AR<[H, T]>;
				del: AR<H>;
				chg: AR<[H, T, T]>;
			};
		
			// ---- helpers ----
			swap(v: UF<T>, k: H): T | UD;
			take(key: H): T | UD;
			peek(key: H): T | false;
			getOrI(v: UF<T>, k: H): T;
			getOrM(make: () => T, key: H): T;
			update(k: H, fn: (old: T, has: B) => T, initial?: UF<T>): T;
			setIfAbsent(v: UF<T>, k: H): B;
			setIfPresent(v: UF<T>, k: H): B;
			replace(v: UF<T>, k: H): B;
			inc(key: H, by?: N): N;
			touch(key: H): B;
			mapValues<G>(fn: (v: T, k: H) => G): M2<H, G>;
			mapKeys<G>(fn: (v: T, k: H) => G): M2<G, T>;
			filterKV(pred: (v: T, k: H) => B): this;
			filterKeys(pred: (v: T, k: H) => B): this;
			partition(pred: (v: T, k: H) => B): [M2<H, T>, M2<H, T>];
			find(pred: (v: T, k: H) => B): [H, T] | UD;
			findKey(pred: (v: T, k: H) => B): H | UD;
			findValue(pred: (v: T, k: H) => B): T | UD;
			some(pred: (v: T, k: H) => B): B;
			every(pred: (v: T, k: H) => B): B;
			reduce<G>(fn: (acc: G, v: T, k: H) => G, initial: G): G;
			forEachKV(fn: (v: T, k: H, map: this) => void): void;
			invert(): M2<T, H>;
			unique<G>(fn?: (v: T, k: H) => G): M2<G, T>;
			pick(keys: Iterable<H>): M2<H, T>;
			omit(keys: Iterable<H>): M2<H, T>;
			merge(other: Iterable<readonly [H, T]>): this;
			clearAndSet(entries: Iterable<readonly [H, T]>): this;
			toArray(): A2I<[H, T]>;
			toKeys(): A2I<H>;
			toValues(): A2I<T>;
			toObject(): OB<T>;
			group<G>(fn: (v: T, k: H) => G): M2<G, A2<T>>;
			clone(): this;
			equals(other: M2<H, T>): B;
		}
		interface M2B<H = A, T = A> extends M2<H, T> {}
		interface M2I<H = A, T = A> extends M2<H, T> {}
		interface M2BI<H = A, T = A> extends M2B<H, T> {}
		interface B2B {
			set(pid: number, value: boolean): void 
			true(pid: number, value: boolean) : boolean
			false(pid: number, value: boolean) : boolean
			get(pid: number): boolean
			toggle(pid: number): boolean
			clear(): void 
		}
		interface B2BI extends B2B {}
	
		interface M2BIN<K, V> extends M2BINI {}
		interface M2D<K, V> extends M2DI<K, V> {}
		interface M2R<K> extends M2RI<K> {}
	
		interface nested<K = A, V = A> {
			r: A;
			m: A;
			s: A;
			CACHE: ALL_MAPS;
			FALLBACK: M2<A, M2<A, M2<K, V>>>;
		
			map<K, V>(s?: A, m?: A, r?: A): Map<A, A>;
			m2<K, V>(s?: A, m?: A, r?: A): M2<A, A>;
			m2b<K, V>(s?: A, m?: A, r?: A): M2B<A, A>;
			m2bin<K, V>(s?: A, m?: A, r?: A): M2BIN<A, A>;
			m2d<K, V>(s?: A, m?: A, r?: A): M2D<A, A>;
			m2r<K>(s?: A, m?: A, r?: A): M2R<A>;
			cache<K, V>(s?: A, m?: A, r?: A): M2<A, A>;
		}
		
		interface nestedi<K = A, V = A> extends nested<K, V> {}
		interface IMDisruptor<K = any, V = any> {
			/** Number of live entries currently addressable via the index. */
			readonly size: number;
		
			/** Retrieve the decoded value for `key`, or `undefined` if absent/tombstoned. */
			get(key: K): V | undefined;
		
			/** Whether `key` currently resolves to a live (non-tombstoned) slot. */
			has(key: K): boolean;
		
			/**
			 * Insert or overwrite `key`.
			 * Values must be plain data (no functions); they are encoded on write.
			 * Returns `this` for chaining.
			 */
			set(key: K, value: V): this;
		
			/** Remove `key` from the index. Returns `true` if it was present. */
			delete(key: K): boolean;
		
			/** Drop every index entry (ring slots are reclaimed lazily). */
			clear(): void;
		
			/** Snapshot of all live `[key, value]` pairs, values decoded. */
			entries(): [K, V][];
		}
		interface MDisruptorI<K = any, V = any> extends IMDisruptor<K, V> {}
		interface IMTracer<K = any, V = any> {
			/**
			 * Number of completed laps around the dial. Increments once each
			 * time the active lane fills and the dial advances. Never resets
			 * (even on `clear()` — see note below).
			 */
			readonly revolution: number;
	
			/**
			 * How full the *active* lane is, in `[0, 1]`. Values approaching 1
			 * mean the dial is about to tick over. This is the queue-depth
			 * signal a producer can use for backpressure.
			 */
			readonly pressure: number;
	
			/** Insert or overwrite `key` in the active lane (encoded on write). */
			set(key: K, value: V): void;
	
			/** Retrieve the decoded value for `key`, or `undefined` if absent/aged out. */
			get(key: K): V | undefined;
	
			/** Whether `key` currently resolves to a live value. */
			has(key: K): boolean;
	
			/** Remove `key` from the index. Returns `true` if it was present. */
			delete(key: K): boolean;
	
			/**
			 * Drop all index entries and reset every lane. `dial` returns to 0.
			 * Does **not** reset `revolution` — the tracer particle keeps ticking.
			 */
			clear(): void;
	
			/** Snapshot of all live `[key, value]` pairs, values decoded. */
			entries(): [K, V][];
		}
		interface MTracerI<K = any, V = any> extends IMTracer<K, V> {}
		interface IBINARY_AVRO {
			encode_msg(msg: AVROValue): Uint8Array;
			decode_msg(raw: unknown): AVROValue | null;
		}
		interface AVROWriterI extends IAVROWriter {}
		interface AVROReaderI extends IAVROReader {}
		
		interface ICBORI {
			/**
			 * Encode `msg` to CBOR bytes.
			 *
			 * - If `msg` is already a `Uint8Array`, it is returned **as-is**
			 *   (assumed pre-encoded; no re-encoding, no validation).
			 * - On encode failure, returns an encoded error frame
			 *   `{ type: "error", error: "Encoding failed", id }`.
			 */
			encode_msg(msg: CBORValue): Uint8Array;
		
			/**
			 * Decode CBOR bytes to a `CBORValue`.
			 *
			 * - Accepts `Uint8Array` or Node `Buffer`.
			 * - Returns `null` on any failure path; never throws.
			 * - Rejects trailing bytes.
			 */
			decode_msg(raw: unknown): CBORValue | null;
		}
		interface CBORI extends ICBORI {}
	
		/**
	 * Public contract for STracer<V>.
	 *
	 * A bounded, rotating set of V with Set-like semantics (SameValueZero
	 * membership, no duplicates). Members are stored by reference in a ring
	 * of "lanes"; the index map records each member's { lane, seq } so
	 * membership can be re-validated against the live ring.
	 */
	interface STracerI<V = any> {
		/** Fraction of the active lane's capacity that has been written (0..1). */
		readonly pressure: number;
	
		/** Number of members currently in the index (may include stale entries not yet purged). */
		readonly size: number;
	
		/** Add a member. No-op if already present. Returns this for chaining. */
		add(value: V): this;
	
		/** Remove a member. Returns true if it was present in the index. */
		delete(value: V): boolean;
	
		/** Remove all members, reset every lane, and reset the dial to 0. */
		clear(): void;
	
		/** Returns true only if the member is indexed AND its lane slot is still live. */
		has(value: V): boolean;
	
		/** Invoke cb for each live member (per has()). */
		forEach(cb: (value: V) => void): void;
	
		/** Iterate live members (per has()). */
		[Symbol.iterator](): Iterator<V>;
	}
	interface STracer<V = any> extends STracerI<V> {}
	/** Shape of a single ring-buffer cell. */
	type Slot<P> = {
		sequence: number;
		key: unknown;
		payload: P | undefined;
		tombstone: boolean;
	};
	
	/** Location of a key within the lane ring. */
	interface IndexEntry {
		lane: number;
		seq: number;
	}
	
	/**
	 * Public contract for OTracer<V>.
	 *
	 * A bounded, rotating key→value store with object-style access via Proxy.
	 * Each key maps to { lane, seq } in an index; reads re-validate the slot
	 * before returning. Writes are deep-cloned unless skipEncode is set.
	 * Dangerous keys (__proto__, constructor, prototype) are blocked.
	 */
	 interface OTracerI<V = any> {
		/** Number of dial wraps so far (increments each time a lane fills). */
		readonly revolution: A;
	
		/** Fraction of the active lane's capacity written (0..1). Not a declared member — exposed via Proxy get. */
		readonly pressure: A;
	
		/**
		 * Proxy-backed access: `tracer.foo = value` writes, `tracer.foo` reads.
		 * Reading a missing/expired key yields `undefined`.
		 */
	
		/**
		 * Non-declared surface exposed by the Proxy handler, for documentation:
		 *  - `key in tracer`        → true iff live value exists
		 *  - `delete tracer[key]`   → removes index entry, returns boolean
		 *  - `Object.keys(tracer)`  → live keys only
		 *  - `Object.getOwnPropertyDescriptor(tracer, key)` → descriptor or undefined
		 */
	}
	interface OTracer<V = any> extends OTracerI<V> {}
	
		// #endregion 
		//                                                                              [R2 — REGEX, THE M2 WAY]
		// #region ══════════════════════════════════════════════════════════════════════════════════════════════════════ 
		type RE2Flag = "g" | "i" | "m" | "s" | "u" | "y" | "d" | "v";
		type RE2Input = S | RegExp | RE2_IF;
		type RE2ReplaceFn = (m: RegExpExecArray, groups: OB<S> | UD, index: N, input: S) => S;
		interface RE2Match {
			match: S;
			index: N;
			lastIndex: N;
			groups: OB<S> | UD;
			raw: RegExpExecArray;
		}
		interface RE2_IF {
			//                                                                            [PASSTHROUGH]
			// ══════════════════════════════════════════════════════════════════════════════════════
			readonly source: S;
			readonly flags: S;
			readonly global: B;
			readonly ignoreCase: B;
			readonly multiline: B;
			readonly sticky: B;
			readonly unicode: B;
			readonly dotAll: B;
			readonly hasIndices: B;
			toRegExp(): RegExp;
		
			//                                                                                  [BASE]
			// ══════════════════════════════════════════════════════════════════════════════════════
			test(str: S): B;
			h(str: S): B;
			exec(str: S): RegExpExecArray | null;
			g(str: S): S | UD;
			at(str: S, n: N): S | UD;
			groups(str: S): OB<S> | UD;
			group(str: S, name: S | N): S | UD;
			index(str: S): N;
			lastIndexOf(str: S): N;
			span(str: S): [N, N] | UD;
		
			//                                                                               [COLLECT]
			// ══════════════════════════════════════════════════════════════════════════════════════
			all(str: S): AR<S>;
			matches(str: S): AR<RE2Match>;
			allGroups(str: S): AR<OB<S>>;
			allSpans(str: S): AR<[N, N]>;
			count(str: S): N;
			positions(str: S): AR<N>;
		
			//                                                                               [REPLACE]
			// ══════════════════════════════════════════════════════════════════════════════════════
			replace(str: S, fn: S | RE2ReplaceFn): S;
			replaceFirst(str: S, fn: S | RE2ReplaceFn): S;
			replaceAt(str: S, n: N, fn: S | RE2ReplaceFn): S;
			remove(str: S): S;
			removeFirst(str: S): S;
			split(str: S, limit?: N): AR<S>;
			splitKeep(str: S): AR<S>;
		
			//                                                                                 [BUILD]
			// ══════════════════════════════════════════════════════════════════════════════════════
			withFlags(flags: S): RE2_IF;
			addFlag(flag: RE2Flag): RE2_IF;
			removeFlag(flag: RE2Flag): RE2_IF;
			toggleFlag(flag: RE2Flag): RE2_IF;
			withSource(src: S): RE2_IF;
			and(...parts: AR<RE2Input>): RE2_IF;
			or(...parts: AR<RE2Input>): RE2_IF;
			cap(expr?: RE2Input): RE2_IF;
			namedGroup(name: S, expr: RE2Input): RE2_IF;
			nonCap(expr: RE2Input): RE2_IF;
			lookahead(expr: RE2Input): RE2_IF;
			notLookahead(expr: RE2Input): RE2_IF;
			lookbehind(expr: RE2Input): RE2_IF;
			notLookbehind(expr: RE2Input): RE2_IF;
			optional(expr?: RE2Input): RE2_IF;
			many(expr?: RE2Input): RE2_IF;
			maybeMany(expr?: RE2Input): RE2_IF;
			repeat(n: N, max?: N, expr?: RE2Input): RE2_IF;
			lazy(): RE2_IF;
		
			//                                                                        [DEBUG/SAFETY]
			// ══════════════════════════════════════════════════════════════════════════════════════
			$trace(str: S): AR<RE2Match>;
			$explain(): AR<S>;
			$risky(): B;
			$bench(str: S, iterations?: N): N;
		
			//                                                                               [CODECS]
			// ══════════════════════════════════════════════════════════════════════════════════════
			toString(): S;
			equals(other: RE2Input): B;
			clone(): RE2_IF;
		}
		interface REC2 extends RE2_IF {}
		interface ExplainNode {
			desc: S;
			children?: AR<ExplainNode>;
		}
		
		interface ExplainSource {
			(source: S): AR<S>;
		}
		
		interface RE2Static {
			(input: RE2Input, flags?: S): RE2_IF;
		
			of(input: RE2Input, flags?: S): RE2_IF;
			escape: typeof escapeRegex;
			literal(str: S): RE2_IF;
			seq(...parts: AR<RE2Input>): RE2_IF;
			alt(...parts: AR<RE2Input>): RE2_IF;
		
			digit: RE2_IF;
			word: RE2_IF;
			space: RE2_IF;
			any: RE2_IF;
			notDigit: RE2_IF;
			notWord: RE2_IF;
			notSpace: RE2_IF;
		
			range(from: S, to: S): RE2_IF;
			oneOf(chars: S): RE2_IF;
			noneOf(chars: S): RE2_IF;
		
			email: RE2_IF;
			url: RE2_IF;
			uuid: RE2_IF;
			ipv4: RE2_IF;
			ipv6: RE2_IF;
			hex: RE2_IF;
			hexColor: RE2_IF;
			slug: RE2_IF;
			alphaNumeric: RE2_IF;
			integer: RE2_IF;
			float: RE2_IF;
			phoneLoose: RE2_IF;
			isoDate: RE2_IF;
			base64: RE2_IF;
			jwt: RE2_IF;
			semver: RE2_IF;
			creditCard: RE2_IF;
			htmlTag: RE2_IF;
			whitespaceOnly: RE2_IF;
		}
		interface RES2 extends RE2Static {}
		// #endregion 
		//                                                                                   [STATICS / PRESETS]
		// #region ══════════════════════════════════════════════════════════════════════════════════════════════════════ 
		interface RE2Static {
			(input: RE2Input, flags?: S): RE2_IF;
			of(input: RE2Input, flags?: S): RE2_IF;
			literal(str: S): RE2_IF;
			seq(...parts: AR<RE2Input>): RE2_IF;
			alt(...parts: AR<RE2Input>): RE2_IF;
		
			digit: RE2_IF; word: RE2_IF; space: RE2_IF; any: RE2_IF;
			notDigit: RE2_IF; notWord: RE2_IF; notSpace: RE2_IF;
			range(from: S, to: S): RE2_IF;
			oneOf(chars: S): RE2_IF;
			noneOf(chars: S): RE2_IF;
		
			email: RE2_IF;
			url: RE2_IF;
			uuid: RE2_IF;
			ipv4: RE2_IF;
			ipv6: RE2_IF;
			hex: RE2_IF;
			hexColor: RE2_IF;
			slug: RE2_IF;
			alphaNumeric: RE2_IF;
			integer: RE2_IF;
			float: RE2_IF;
			phoneLoose: RE2_IF;
			isoDate: RE2_IF;
			base64: RE2_IF;
			jwt: RE2_IF;
			semver: RE2_IF;
			creditCard: RE2_IF;
			htmlTag: RE2_IF;
			whitespaceOnly: RE2_IF;
		}
		interface RE2 extends RE2Static {}
		// #endregion 
		//                                                                                             [WEAKSET]
		// #region ══════════════════════════════════════════════════════════════════════════════════════════════════════ 
		interface WS2<T extends WeakKey = A> extends WeakSet<T> {
			add(value: T): this;
			delete(value: T): boolean;
			has(value: T): boolean;
		
			addIfAbsent(value: T): boolean;
			toggle(value: T): boolean;
			deleteIfPresent(value: T): boolean;
			hasAll(values: Iterable<T>): boolean;
			hasAny(values: Iterable<T>): boolean;
			addAll(values: Iterable<T>): this;
			deleteAll(values: Iterable<T>): N;
			replace(oldValue: T, newValue: T): boolean;
		
			track(value: T): this;
			untrack(value: T): boolean;
			trackedKeys(): T[];
			forEachTracked(callback: (value: T, set: this) => void, thisArg?: A): void;
			clearTracked(): void;
		}
		interface WS2C extends WeakSetConstructor {
			new <T extends WeakKey = A>(values?: readonly T[] | null): WS2I<T>;
			new <T extends WeakKey = A>(values?: Iterable<T> | null): WS2I<T>;
		}
		interface WS2I<T extends WeakKey = A> extends WS2<T> {}
		// #endregion 
		//                                                                                                 [SET]
		// #region ══════════════════════════════════════════════════════════════════════════════════════════════════════ 
		interface SET2B {
			add(pid: number): this
			has(pid: number): boolean
			delete(pid: number): boolean
			clear(): void 
			values(): Generator<N>
			keys(): Generator<N>
			take(pid: N): N | UD
			peek(pid: N): N | false 
			toggle(pid: N): B 
			first(): N | UD
			last(): N | UD 
			union(other: Iterable<N>): SET2BI
			intersection(other: Iterable<N>): SET2BI
			difference(other: Iterable<N>): SET2BI
			symmetricDifference(other: Iterable<N>): SET2BI
			isSubsetOf(other: Iterable<N>): B
			isSupersetOf(other: Iterable<N>): B
			isDisjointFrom(other: Iterable<N>): B
			equals(other: Iterable<N>): B
			filter(fn: (pid: N, set: this) => B): SET2BI
			map(fn: (pid: N, set: this) => N): SET2BI 
			partition(fn: (pid: N, set: this) => B): [SET2BI, SET2BI] 
			differenceBy<G>(other: Iterable<N>, fn: (pid: N) => G): SET2BI 
			uniqueBy<G>(fn: (pid: N) => G): SET2BI 
			find(fn: (pid: N, set: this) => B): N | UD
			every(fn: (pid: N, set: this) => B): B 
			some(fn: (pid: N, set: this) => B): B
			reduce<G>(fn: (acc: G, pid: N, set: this) => G, initial: G): G
			addAll(pids: Iterable<N>): this 
			deleteAll(pids: Iterable<N>): N
			retainAll(pids: Iterable<N>): this
			update(pids: Iterable<N>): this 
			replace(pids: Iterable<N>): this
			swap(a: N, b: N): B 
			clone(): SET2BI 
			toArray(): AR<N>
			toMap<K, T>(fn: (pid: N) => [K, T]): Map<K, T> 
			toObject(fn?: (pid: N) => S): OB<N> 
			toJSON(): AR<N>
			fromArray(pids: AR<N>, maxParticles?: N): SET2BI
			fromObject(obj: Record<S, N>, maxParticles?: N): SET2BI
			fromEntries(entries: I<readonly [A, N]>, maxParticles?: N): SET2BI
			from(pids: Iterable<N>, maxParticles?: N): SET2BI 
		}
		interface SET2BI<T = A> extends SET2B {}
		interface SET2<T = A> extends Set<T> {
			s(value: T): this;
			take(value: T): T | UD;
			peek(value: T): T | false;
			toggle(value: T): B;
			first(): T | UD;
			last(): T | UD;
		
			union(other: Iterable<T>): SET2I<T>;
			intersection(other: Iterable<T>): SET2I<T>;
			difference(other: Iterable<T>): SET2I<T>;
			symmetricDifference(other: Iterable<T>): SET2I<T>;
			isSubsetOf(other: Iterable<T>): B;
			isSupersetOf(other: Iterable<T>): B;
			isDisjointFrom(other: Iterable<T>): B;
			equals(other: Iterable<T>): B;
		
			filter(fn: (v: T, set: this) => B): SET2I<T>;
			map<R>(fn: (v: T, set: this) => R): SET2I<R>;
			partition(fn: (v: T, set: this) => B): [SET2I<T>, SET2I<T>];
			differenceBy<K>(other: Iterable<T>, fn: (v: T) => K): SET2I<T>;
			uniqueBy<K>(fn: (v: T) => K): SET2I<T>;
			find(fn: (v: T, set: this) => B): T | UD;
			every(fn: (v: T, set: this) => B): B;
			some(fn: (v: T, set: this) => B): B;
			reduce<R>(fn: (acc: R, v: T, set: this) => R, initial: R): R;
		
			addAll(values: Iterable<T>): this;
			deleteAll(values: Iterable<T>): N;
			retainAll(values: Iterable<T>): this;
			update(values: Iterable<T>): this;
			replace(values: Iterable<T>): this;
			swap(a: T, b: T): B;
		
			clone(): this;
			toArray(): T[];
			toMap<K, R>(fn: (v: T) => readonly [K, R]): M2I<K, R>;
			toObject(fn?: (v: T) => S): OB<T>;
			toJSON(): T[];
		
		}
		interface SET2I<T = A> extends SET2<T> {}
		// #endregion 
		//                                                                                               [ARRAY]
		// #region ══════════════════════════════════════════════════════════════════════════════════════════════════════ 
		interface A2<T = A> extends Array<T> {
			first(): T | UD;
			last(): T | UD;
			isEmpty(): B;
			isNotEmpty(): B;
		
			clear(): this;
			clone(): A2<T>;
			unique(): A2<T>;
			compact(): A2<NonNullable<T>>;
		
			take(count: N): A2<T>;
			takeLast(count: N): A2<T>;
			drop(count: N): A2<T>;
			dropLast(count: N): A2<T>;
			chunk(size: N): A2<A2<T>>;
			flatten<X>(depth?: N): A2<X>;
			flatMap<U>(callback: (value: T, index: N, array: this) => U | readonly U[]): A2<U>;
		
			distinctBy<K>(callback: (value: T, index: N) => K): A2<T>;
			groupBy<K extends PropertyKey>(callback: (value: T, index: N) => K): Map<K, A2<T>>;
			partition(callback: (value: T, index: N) => B): [A2<T>, A2<T>];
		
			insert(index: N, ...items: T[]): this;
			removeAt(index: N): T | UD;
			remove(value: T): B;
			removeAll(value: T): N;
			replaceAt(index: N, value: T): T | UD;
			move(from: N, to: N): this;
			swap(first: N, second: N): this;
		
			sample(): T | UD;
			shuffle(): this;
			countBy(callback: (value: T, index: N) => B): N;
			sum(callback?: (value: T, index: N) => N): N;
			average(callback?: (value: T, index: N) => N): N;
			min(callback?: (value: T, index: N) => N): T | UD;
			max(callback?: (value: T, index: N) => N): T | UD;
		
			equals(array: readonly T[]): B;
			includesAll(values: readonly T[]): B;
			intersects(values: readonly T[]): B;
		}
		interface A2I<T = A> extends A2<T> {}
		// #endregion 
		//                                                                                                [DATE]
		// #region ══════════════════════════════════════════════════════════════════════════════════════════════════════ 
		interface R2 {
			start: D2;
			end: D2;
			contains(d: D): B;
			overlaps(other: R2): B;
			durationMs(): N;
			days(): N;
			eachDay(fn: (d: D2, i: N) => void): void;
			toArray(): AR<D2>;
		}
		interface D2 extends Date {
			clone(): D2;
			isValid(): B;
			month(): N;
			dateOfWeek(): N;
			dayOfYear(): N;
			quarter(): N;
			unix(): N;
			addMs(ms: N): D2;
			addSeconds(seconds: N): D2;
			addMinutes(minutes: N): D2;
			addHours(hours: N): D2;
			addDays(days: N): D2;
			addWeeks(weeks: N): D2;
			addMonths(months: N): D2;
			addYears(years: N): D2;
			subDays(days: N): D2;
			subMonths(months: N): D2;
			subYears(years: N): D2;
			startOfDay(): D2;
			endOfDay(): D2;
			startOfWeek(): D2;
			endOfWeek(): D2;
			startOfMonth(): D2;
			endOfMonth(): D2;
			startOfQuarter(): D2;
			endOfQuarter(): D2;
			startOfYear(): D2;
			endOfYear(): D2;
			daysInMonth(): N;
			daysInYear(): N;
			isLeapYear(): B;
			isWeekend(): B;
			isWeekday(): B;
			isBefore(date: D): B;
			isAfter(date: D): B;
			isEqual(date: D): B;
			isBetween(start: D, end: D): B;
			diffMs(date: D): N;
			diffSeconds(date: D): N;
			diffMinutes(date: D): N;
			diffHours(date: D): N;
			diffDays(date: D): N;
			sameDay(date: D): B;
			sameMonth(date: D): B;
			sameYear(date: D): B;
			toUnixMs(): N;
			toUnix(): N;
			toD2(): D2;
			toLocalString(format?: A): S;
			subWeeks(weeks: N): D2;
			endOfWeek(weekStartsOn?: N): D2;
			at(hour: N, minute?: N, second?: N, ms?: N): D2;
			atNoon(): D2;
			midnight(): D2;
			next(unit: DAYSD2): D2;
			prev(unit:  Parameters<D2["next"]>[0]): D2;
			nextWeek(): D2;
			prevWeek(): D2;
			nextMonth(): D2;
			prevMonth(): D2;
			nextQuarter(): D2;
			prevQuarter(): D2;
			nextYear(): D2;
			prevYear(): D2;
			ago(): S;
			fromNow(): S;
			from(other: D): S;
			fmt(format: S): S;
			diffHuman(other?: D): S;
			calendarDays(other: D): N;
			businessDays(other: D): N;
			addBusinessDays(n: N): D2;
			nextBusinessDay(): D2;
			prevBusinessDay(): D2;
			withDate(year: N, month: N, day: N): D2;
			sameTimeOn(other: D): D2;
			toInputDate(): S;
			toInputTime(): S;
			toInputTimeWithSeconds(): S;
			toInputDateTime(): S;
			to(other: D): R2;
			isSameOrBefore(other: D): B;
			isSameOrAfter(other: D): B;
			clamp(min: D, max: D): D2;
			isSame(unit: "day" | "week" | "month" | "quarter" | "year", other: D): B;
			isToday(): B;
			isTomorrow(): B;
			isYesterday(): B;
			age(unit?: "years" | "months" | "days"): N;
		}
		type DAYSD2 = "day" | "week" | "month" | "quarter" | "year" | "monday" | "tuesday" | "wednesday" | "thursday" | "friday" | "saturday" | "sunday"
		interface D2I extends D2 {}
		interface R2I extends R2 {}
		// #endregion 
		//                                                                                               [ERROR]
		// #region ══════════════════════════════════════════════════════════════════════════════════════════════════════ 
		interface ER2 extends Error {
			cause?: unknown;
			clone(): ER2I;
			toJSON(): {
				name: string;
				message: string;
				stack?: string;
				cause?: unknown;
			};
			toString(): string;
		}
		interface ER2C extends ErrorConstructor {
			new (message?: string, options?: ErrorOptions): ER2I;
			(message?: string): string;
			readonly prototype: ER2I;
		}
		interface ER2I extends ER2 {}
		// #endregion 
		//                                                                                            [ITERATOR]
		// #region ══════════════════════════════════════════════════════════════════════════════════════════════════════ 
		interface I2<T = A> extends Iterator<T> {
			n: I2<T>["next"];
			r: NonNullable<I2<T>["return"]>;
			f: NonNullable<I2<T>["throw"]>;
		
			toArray(): AR<T>;
			first(): T | UD;
			last(): T | UD;
			at(index: N): T | UD;
			peek(): T | UD;
			nextValue(): T | UD;
			nextOr(value: T): T;
			nextOrM(make: () => T): T;
			nextOrThrow(error?: Error): T;
		
		
			find(pred: (value: T, index: N) => B): T | UD;
			findIndex(pred: (value: T, index: N) => B): N;
			some(pred: (value: T, index: N) => B): B;
			every(pred: (value: T, index: N) => B): B;
			reduce<G>(fn: (acc: G, value: T, index: N) => G, initial: G): G;
			forEach(fn: (value: T, index: N) => void): void;
		
			count(): N;
			sum(fn?: (value: T) => N): N;
			join(separator?: S): S;
			partition(pred: (value: T, index: N) => B): [AR<T>, AR<T>];
			group<G>(fn: (value: T, index: N) => G): Map<G, AR<T>>;
			toSet(): Set<T>;
			toMap<K, V = T>(keyFn: (value: T, index: N) => K, valueFn?: (value: T, index: N) => V): Map<K, V>;
		
			isEmpty(): B;
			exhaust(): void;
		
		
			map<G>(fn: (value: T, index: N) => G): I2I<G>;
		filter<S extends T>(pred: (value: T, index: N) => value is S): I2I<S>;
		filter(pred: (value: T, index: N) => B): I2I<T>;
		flatMap<G>(fn: (value: T, index: N) => Iterable<G> | Iterator<G>): I2I<G>;
		flat<G>(this: I2I<Iterable<G> | Iterator<G>>): I2I<G>;
		take(limit: N): I2I<T>;
		drop(limit: N): I2I<T>;
		unique<G = T>(fn?: (value: T, index: N) => G): I2I<T>;
		chunk(size: N): I2I<AR<T>>;
		zip<G>(other: Iterable<G> | Iterator<G>): I2I<[T, G]>;
		concat(...others: (Iterable<T> | Iterator<T>)[]): I2I<T>;
		enumerate(): I2I<[N, T]>;
		clone(): I2I<T>;
		}
		interface I2I<T = A> extends I2<T> {}
		// #endregion 
		//                                                                                              [NUMBER]
		// #region ══════════════════════════════════════════════════════════════════════════════════════════════════════ 
		interface N2 extends Number {
			toString: typeof Number.prototype.toString;
			toFixed: typeof Number.prototype.toFixed;
			toExponential: typeof Number.prototype.toExponential;
			toPrecision: typeof Number.prototype.toPrecision;
			valueOf: typeof Number.prototype.valueOf;
			toLocaleString: typeof Number.prototype.toLocaleString;
		
			abs(): N2;
			sign(): N2;
			neg(): N2;
			inv(): N2;
		
			clamp(min: N, max: N): N2;
			wrap(min: N, max: N): N2;
			lerp(to: N, t: N): N2;
			map(inMin: N, inMax: N, outMin: N, outMax: N): N2;
			remap(inMin: N, inMax: N, outMin: N, outMax: N): N2;
		
			roundTo(precision?: N): N2;
			floorTo(precision?: N): N2;
			ceilTo(precision?: N): N2;
			truncTo(precision?: N): N2;
		
			isFinite(): B;
			isInteger(): B;
			isSafeInteger(): B;
			isNaN(): B;
			isBetween(min: N, max: N, inclusive?: B): B;
			isPositive(): B;
			isNegative(): B;
			isZero(): B;
			isEven(): B;
			isOdd(): B;
		
			squared(): N2;
			cubed(): N2;
			sqrt(): N2;
			cbrt(): N2;
			pow(exponent: N): N2;
			root(degree: N): N2;
			mod(divisor: N): N2;
			percentOf(total: N): N2;
			percentChange(from: N): N2;
		
			toRadians(): N2;
			toDegrees(): N2;
			toOrdinal(): S;
			toBytes(unit?: N, decimals?: N): S;
			toCompact(locales?: Intl.LocalesArgument): S;
			toCurrency(currency?: S, locales?: Intl.LocalesArgument): S;
			toPercent(decimals?: N, locales?: Intl.LocalesArgument): S;
		
			times(fn: (index: N) => void): this;
			upTo(end: N, step?: N): AR<N>;
			downTo(end: N, step?: N): AR<N>;
		}
		interface N2I extends N2 {}
		// #endregion 
		//                                                                                              [OBJECT]
		// #region ══════════════════════════════════════════════════════════════════════════════════════════════════════ 
		interface DiffResult<K extends PropertyKey, T> {
			add: AR<[K, T]>;
			del: AR<K>;
			chg: AR<[K, T, T]>;
		}
		// ─────────────────────────────────────────────────────────────
		// O2 public interface
		// ─────────────────────────────────────────────────────────────
		interface O2<K extends PropertyKey = S, T = A> extends Iterable<[K, T]> {
			get(k: K): T | UD;
			set(k: K, v: UF<T>): this;
			has(k: K): B;
			delete(k: K): B;
			clear(): V;
			forEach(fn: (k: K, v: T, map: this) => void): void;

			readonly size: N;
			readonly length: N;

			on(fn: Sub<K, T>): () => V;
			off(fn: Sub<K, T>): V;

			batch(fn: () => V): this;

			s(k: K, v: UF<T>): this;
			mutate(k: K, fn: (old: T, has: true) => T): T | UD;
			d(k: K): B;
			c(): V;

			g(k: K): T | UD;
			h(k: K): B;

			dv(k: K, deps: AR<K>, fn: (...vals: AR<T>) => T): this;
			dirty(...keys: AR<K>): this;

			$debug(limit?: N): this;
			$strict(): this;
			$history(): M2Event<K, T>[];
			$why(k: K): M2Event<K, T> | UD;
			$diff(other: O2<K, T>): DiffResult<K, T>;

			entries(): Generator<[K, T]>;
			keys(): Generator<K>;
			values(): Generator<T>;
			[Symbol.iterator](): Generator<[K, T]>;

			f: (fn: (k: K, v: T, map: this) => void) => void;
			forEachKV(fn: (k: K, v: T, map: this) => void): void;

			swap(value: UF<T>, key: K): T | UD;
			take(k: K): T | UD;
			peek(k: K): T | false;
			getOrI(k: K, value: UF<T>): T;
			getOrM(k: K, make: () => T): T;
			update(k: K, fn: (old: T, has: B) => T, initial?: UF<T>): T;
			setIfAbsent(k: K, value: UF<T>): B;
			setIfPresent(k: K, value: UF<T>): B;
			replace(k: K, value: UF<T>): B;
			inc(key: K, by?: N): N;
			touch(k: K): B;

			mapValues<G>(fn: (k: K, v: T) => G): O2<K, G>;
			mapKeys<G extends PropertyKey>(fn: (k: K, v: T) => G): O2<G, T>;
			filterKV(pred: (k: K, v: T) => B): this;
			filterKeys(pred: (k: K, v: T) => B): this;
			partition(pred: (k: K, v: T) => B): [O2<K, T>, O2<K, T>];
			unique<G extends PropertyKey>(fn?: (k: K, v: T) => G): O2<G, T>;
			pick(keys: Iterable<K>): O2<K, T>;
			omit(keys: Iterable<K>): O2<K, T>;
			invert(): O2<A, K>;
			group<G extends PropertyKey>(fn: (v: T, k: K) => G): O2<G, A2<T>>;

			find(pred: (k: K, v: T) => B): [K, T] | UD;
			findKey(pred: (k: K, v: T) => B): K | UD;
			findValue(pred: (k: K, v: T) => B): T | UD;
			some(pred: (k: K, v: T) => B): B;
			every(pred: (k: K, v: T) => B): B;
			reduce<G>(fn: (acc: G, k: K, v: T) => G, initial: G): G;

			merge(other: Iterable<readonly [K, T]>): this;
			clearAndSet(entries: Iterable<readonly [K, T]>): this;
			patch(partial: Readonly<Partial<Record<K, T>>>): this;

			toObject(): OB<T>;
			toObjectFast(): OB<T>;
			snapshot(): OB<T>;
			toJSON(): OB<T>;
			select<G>(fn: (data: Readonly<Record<K, T>>) => G): G;
			toValues(): A2I<T>;
			toKeys(): A2I<K>;
			toArray(): A2I<[K, T]>;

			clone(): this;
			equals(other: O2<K, T>): B;
		}
		// ─────────────────────────────────────────────────────────────
		// Static factory shape (for typing a class reference)
		// ─────────────────────────────────────────────────────────────
		interface IO2Constructor {
			fromObject<X extends OB<A>>(obj: X): O2<S, X[keyof X]>;
			fromEntries<K extends PropertyKey, T>(entries: I<readonly [K, T]>): O2<K, T>;
			from<K extends PropertyKey, T>(
				source: O2<K, T> | Readonly<Record<K, T>>
			): O2<K, T>;
		}
	    interface O3<Z extends string, X = U>  {
			readonly size: number;
			get(key: Z): X | undefined;
			set(key: Z, value: X): void;
			delete(key: Z): boolean;
			has(key: Z): boolean;
			clear(): void;
			keys(): IterableIterator<Z>;
			values(): IterableIterator<X>;
			entries(): IterableIterator<[Z, X]>;
			forEach(
				callback: (value: X, key: Z, map: this) => void,
				thisArg?: unknown,
			): void;
		}
		interface O4<Z extends string, X = U>  {
			readonly size?: number;
			get(key: Z): X | undefined;
			set(key: Z, value: X): void;
			delete(key: Z): boolean;
			has(key: Z): boolean;
			clear(): void;
			forEach(
				callback: (value: X, key: Z, map: this) => void,
				thisArg?: unknown,
			): void;

			keys(): IterableIterator<Z>;
			values(): IterableIterator<X>;
			entries(): IterableIterator<[Z, X]>;
			
		}
		interface O3I<Z extends string, X = U> extends O3<Z, X> {}
		interface O2I<K extends PropertyKey = S, T = A> extends O2<K, T> {}
		interface O4I<K extends string = S, T = A> extends O4<K, T> {}
		// #endregion 
		//                                                                                             [PROMISE]
		// #region ══════════════════════════════════════════════════════════════════════════════════════════════════════ 
		//                                                                            [P2 — PROMISE, THE M2 WAY]
		// #region ══════════════════════════════════════════════════════════════════════════════════════════════════════ 
		
		type P2Status = "pending" | "fulfilled" | "rejected";
		
		interface P2<T = A> extends Promise<T> {
			//                                                                           [CORE OVERRIDES]
			// ══════════════════════════════════════════════════════════════════════════════════════════════════════
			then<TResult1 = T, TResult2 = never>(
				onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | null,
				onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | null,
			): P2<TResult1 | TResult2>;
			catch<TResult = never>(
				onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | null,
			): P2<T | TResult>;
			finally(onfinally?: (() => void) | null): P2<T>;
		
			//                                                                                     [STATUS]
			// ══════════════════════════════════════════════════════════════════════════════════════════════════════
			status(): P2Status;
			isPending(): B;
			isFulfilled(): B;
			isRejected(): B;
			value(): T | UD;
			error(): A | UD;
			elapsed(): N | UD;
		
			//                                                                                   [CONTROL]
			// ══════════════════════════════════════════════════════════════════════════════════════════════════════
			tap(fn: (value: T) => unknown): P2<T>;
			tapError(fn: (error: A) => unknown): P2<T>;
			recover(fn: (error: A) => T | PromiseLike<T>): P2<T>;
			fallback(value: T | PromiseLike<T>): P2<T>;
			timeout(ms: N, error?: A): P2<T>;
			delay(ms: N): P2<T>;
			withDeadline(deadline: N, error?: A): P2<T>;
		
			//                                                                                       [MAP]
			// ══════════════════════════════════════════════════════════════════════════════════════════════════════
			map<G>(fn: (value: T) => G | PromiseLike<G>): P2<Awaited<G>>;
			flatMap<G>(fn: (value: T) => G | PromiseLike<G>): P2<Awaited<G>>;
			or<G>(other: G | PromiseLike<G>): P2<T | Awaited<G>>;
			and<G>(other: G | PromiseLike<G>): P2<[T, Awaited<G>]>;
			zip<G>(other: PromiseLike<G>): P2<[T, Awaited<G>]>;
		
			//                                                                                    [CODECS]
			// ══════════════════════════════════════════════════════════════════════════════════════════════════════
			unwrap(): Promise<T>;
			toResult(): P2<{ ok: true; value: T } | { ok: false; error: A }>;
		
			//                                                                                   [HOOKS]
			// ══════════════════════════════════════════════════════════════════════════════════════════════════════
			onResolve(fn: (value: T) => unknown): P2<T>;
			onReject(fn: (error: A) => unknown): P2<T>;
			finallyDo(fn: () => unknown): P2<T>;
		
			//                                                                                     [DEBUG]
			// ══════════════════════════════════════════════════════════════════════════════════════════════════════
			$label(name: S): this;
			$debug(): this;
		}
		
		// #endregion 
		//                                                                               [STATICS / CONSTRUCTOR]
		// #region ══════════════════════════════════════════════════════════════════════════════════════════════════════ 
		interface P2C {
			new <T>(
				executor: (
					resolve: (value: T | PromiseLike<T>) => void,
					reject: (reason?: A) => void,
				) => void,
			): P2<T>;
		
			readonly prototype: P2<A>;
			readonly [Symbol.species]: PromiseConstructor;
		
			resolve(): P2<void>;
			resolve<T>(value: T | PromiseLike<T>): P2<Awaited<T>>;
		
			reject<T = never>(reason?: A): P2<T>;
		
			all<T extends readonly unknown[] | []>(
				values: T,
			): P2<{ -readonly [P in keyof T]: Awaited<T[P]> }>;
		
			allSettled<T extends readonly unknown[] | []>(
				values: T,
			): P2<{ -readonly [P in keyof T]: PromiseSettledResult<Awaited<T[P]>> }>;
		
			race<T extends readonly unknown[] | []>(values: T): P2<Awaited<T[number]>>;
			any<T extends readonly unknown[] | []>(values: T): P2<Awaited<T[number]>>;
		
			retry<T>(fn: () => T | PromiseLike<T>, times?: N, delay?: N): P2<Awaited<T>>;
		
			deferred<T = A>(): {
				promise: P2<T>;
				resolve: (value: T | PromiseLike<T>) => void;
				reject: (reason?: A) => void;
			};
		
			try<T>(fn: () => T | PromiseLike<T>): P2<Awaited<T>>;
		
			//                                                                                [CONCURRENCY]
			// ══════════════════════════════════════════════════════════════════════════════════════════════════════
			sleep(ms: N): P2<void>;
			fromCallback<T>(fn: (cb: (err: A, value?: T) => void) => void): P2<T>;
			mapLimit<T, G>(items: AR<T>, limit: N, fn: (item: T, index: N) => G | PromiseLike<G>): P2<AR<G>>;
			series<T>(fns: AR<() => T | PromiseLike<T>>): P2<AR<T>>;
		}
		interface P2I<T = A> extends P2<T> {}
		// #endregion 
		//                                                                                              [STRING]
		// #region ══════════════════════════════════════════════════════════════════════════════════════════════════════ 
		interface S2  {
			// Native String API
			readonly length: number;
			[index: number]: string;
		
			at(index: N): string | undefined;
			charAt(index: N): string;
			charCodeAt(index: N): N;
			codePointAt(index: N): N | undefined;
			concat(...strings: string[]): string;
			includes(searchString: string, position?: N): boolean;
			endsWith(searchString: string, endPosition?: N): boolean;
			indexOf(searchString: string, position?: N): N;
			lastIndexOf(searchString: string, position?: N): N;
			localeCompare(
				that: string,
				locales?: Intl.LocalesArgument,
				options?: Intl.CollatorOptions,
			): N;
			match(regexp: RegExp): RegExpMatchArray | null;
			matchAll(regexp: RegExp): RegExpStringIterator<RegExpExecArray>;
			normalize(form?: "NFC" | "NFD" | "NFKC" | "NFKD"): string;
			padEnd(maxLength: N, fillString?: string): string;
			padStart(maxLength: N, fillString?: string): string;
			repeat(count: N): string;
			replace(
				searchValue: { [Symbol.replace](string: string, replaceValue: string): string } | string | RegExp,
				replaceValue: string,
			): string;
			replace(
				searchValue: { [Symbol.replace](string: string, replacer: (substring: string, ...args: A[]) => string): string } | string | RegExp,
				replacer: (substring: string, ...args: A[]) => string,
			): string;
			replaceAll(searchValue: string | RegExp, replaceValue: string): string;
			replaceAll(
				searchValue: string | RegExp,
				replacer: (substring: string, ...args: A[]) => string,
			): string;
			search(regexp: RegExp): N;
			slice(start?: N, end?: N): string;
			split(separator: string | RegExp, limit?: N): string[];
			startsWith(searchString: string, position?: N): boolean;
			substring(start: N, end?: N): string;
			toLocaleLowerCase(locales?: Intl.LocalesArgument): string;
			toLocaleUpperCase(locales?: Intl.LocalesArgument): string;
			toLowerCase(): string;
			toString(): string;
			toUpperCase(): string;
			trim(): string;
			trimStart(): string;
			trimEnd(): string;
			valueOf(): string;
			isWellFormed(): boolean;
			toWellFormed(): string;
		
			// Enhanced helpers
			empty(): boolean;
			notEmpty(): boolean;
			blank(): boolean;
			notBlank(): boolean;
			equals(value: string): boolean;
			equalsIgnoreCase(value: string): boolean;
			contains(value: string): boolean;
			starts(value: string): boolean;
			ends(value: string): boolean;
			first(): string;
			last(): string;
			reverse(): string;
			capitalize(): string;
			uncapitalize(): string;
			titleCase(): string;
			camelCase(): string;
			kebabCase(): string;
			snakeCase(): string;
			pascalCase(): string;
			words(): string[];
			lines(): string[];
			chars(): string[];
			unique(): string;
			escapeRegExp(): string;
			stripHtml(): string;
			stripWhitespace(): string;
			truncate(length: N, suffix?: string): string;
			limit(length: N, suffix?: string): string;
			toNumber(): number;
			toInt(radix?: N): number;
			toFloat(): number;
			toBoolean(): boolean;
			toArray(): string[];
			toJSON(): string;
		}
		interface S2C extends StringConstructor {
			new (value?: A): S2;
			(value?: A): string;
			fromCharCode(...codes: N[]): string;
			fromCodePoint(...codePoints: N[]): string;
			raw(template: TemplateStringsArray, ...substitutions: A[]): string;
		}
		interface S2I extends S2 {}
		// #endregion 
		//                                                                                                  [U8]
		// #region ══════════════════════════════════════════════════════════════════════════════════════════════════════ 
		interface U82<T = A> extends Array<T> {
			// Native Array API
			at(index: N): T | undefined;
			concat(...items: (T | ConcatArray<T>)[]): T[];
			copyWithin(target: N, start: N, end?: N): this;
			fill(value: T, start?: N, end?: N): this;
			find<S extends T>(
				predicate: (value: T, index: N, obj: T[]) => value is S,
				thisArg?: A,
			): S | undefined;
			find(predicate: (value: T, index: N, obj: T[]) => unknown, thisArg?: A): T | undefined;
			findIndex(predicate: (value: T, index: N, obj: T[]) => unknown, thisArg?: A): N;
			findLast<S extends T>(
				predicate: (value: T, index: N, obj: T[]) => value is S,
				thisArg?: A,
			): S | undefined;
			findLast(predicate: (value: T, index: N, obj: T[]) => unknown, thisArg?: A): T | undefined;
			findLastIndex(predicate: (value: T, index: N, obj: T[]) => unknown, thisArg?: A): N;
			flat<A, D extends number = 1>(this: A, depth?: D): FlatArray<A, D>[];
			flatMap<U, This = undefined>(
				callback: (this: This, value: T, index: N, array: T[]) => U | readonly U[],
				thisArg?: This,
			): U[];
			forEach(callback: (value: T, index: N, array: T[]) => void, thisArg?: A): void;
			includes(searchElement: T, fromIndex?: N): boolean;
			indexOf(searchElement: T, fromIndex?: N): N;
			join(separator?: string): string;
			lastIndexOf(searchElement: T, fromIndex?: N): N;
			map<U>(callback: (value: T, index: N, array: T[]) => U, thisArg?: A): U[];
			pop(): T | undefined;
			push(...items: T[]): N;
			reduce(callback: (previousValue: T, currentValue: T, currentIndex: N, array: T[]) => T): T;
			reduce<U>(callback: (previousValue: U, currentValue: T, currentIndex: N, array: T[]) => U, initialValue: U): U;
			reduceRight(callback: (previousValue: T, currentValue: T, currentIndex: N, array: T[]) => T): T;
			reduceRight<U>(
				callback: (previousValue: U, currentValue: T, currentIndex: N, array: T[]) => U,
				initialValue: U,
			): U;
			reverse(): T[];
			shift(): T | undefined;
			slice(start?: N, end?: N): T[];
			some(predicate: (value: T, index: N, array: T[]) => unknown, thisArg?: A): boolean;
			sort(compareFn?: (a: T, b: T) => N): this;
			splice(start: N, deleteCount?: N): T[];
			splice(start: N, deleteCount: N, ...items: T[]): T[];
			toReversed(): T[];
			toSorted(compareFn?: (a: T, b: T) => N): T[];
			toSpliced(start: N, deleteCount: N, ...items: T[]): T[];
			unshift(...items: T[]): N;
			with(index: N, value: T): T[];
			entries(): ArrayIterator<[N, T]>;
			keys(): ArrayIterator<N>;
			values(): ArrayIterator<T>;
			[Symbol.iterator](): ArrayIterator<T>;
			[Symbol.unscopables]: A;
		
			// Enhanced helpers
			first(): T | undefined;
			last(): T | undefined;
			second(): T | undefined;
			third(): T | undefined;
			random(): T | undefined;
			isEmpty(): boolean;
			isNotEmpty(): boolean;
			isNotEmptyAndDefined(): boolean;
			clear(): this;
			shuffle(): this;
			count(predicate?: (value: T, index: N, array: T[]) => unknown): N;
		
			sum(this: U82I<number>): number;
			average(this: U82I<number>): number;
			min(this: U82I<number>): number | undefined;
			max(this: U82I<number>): number | undefined;
		
			groupBy<K extends PropertyKey>(keyFn: (value: T, index: N) => K): Map<K, U82I<T>>;
			keyBy<K extends PropertyKey>(keyFn: (value: T, index: N) => K): Map<K, T>;
			partition(predicate: (value: T, index: N, array: T[]) => unknown): [U82I<T>, U82I<T>];
			difference(other: Iterable<T>): U82I<T>;
			intersection(other: Iterable<T>): U82I<T>;
			union(other: Iterable<T>): U82I<T>;
			symmetricDifference(other: Iterable<T>): U82I<T>;
			take(count: N): U82I<T>;
			takeLast(count: N): U82I<T>;
			drop(count: N): U82I<T>;
			dropLast(count: N): U82I<T>;
			pluck<K extends keyof T>(key: K): U82I<T[K]>;
			flattenDeep(): U82I<A>;
			insert(index: N, ...items: T[]): this;
			removeAt(index: N): T | undefined;
			remove(value: T): boolean;
			removeWhere(predicate: (value: T, index: N, array: T[]) => unknown): this;
			replace(oldValue: T, newValue: T): boolean;
			move(from: N, to: N): this;
			swap(i: N, j: N): this;
			shuffleInPlace(): this;
			pick(count?: N): U82I<T>;
			toSet(): Set<T>;
			toMap<K extends PropertyKey>(keyFn: (value: T, index: N) => K): Map<K, T>;
			equals(other: readonly T[]): boolean;
			startsWith(other: readonly T[]): boolean;
			endsWith(other: readonly T[]): boolean;
			isSorted(compareFn?: (a: T, b: T) => N): boolean;
			frequencies(): Map<T, N>;
		
			clone(): U82I<T>;
			unique(): U82I<T>;
			compact(): U82I<NonNullable<T>>;
			chunk(size: N): U82I<U82I<T>>;
			flatten<D extends N = 1>(depth?: D): U82I<A>;
			sample(count?: N): U82I<T>;
		}
		interface U82I<T = A> extends U82<T> {}
		// #endregion 
		//                                                                                                 [URL]
		// #region ══════════════════════════════════════════════════════════════════════════════════════════════════════ 
		interface USP2 extends URLSearchParams {
			append(name: S, value: S): V;
			delete(name: S, value?: S): V;
			get(name: S): S | NU;
			getAll(name: S): S[];
			has(name: S, value?: S): B;
			set(name: S, value: S): V;
			sort(): V;
			toString(): S;
			forEach(callback: (value: S, key: S, parent: URLSearchParams) => V, thisArg?: A): V;
			entries(): URLSearchParamsIterator<[S, S]>;
			keys(): URLSearchParamsIterator<S>;
			values(): URLSearchParamsIterator<S>;
			[Symbol.iterator](): URLSearchParamsIterator<[S, S]>;
		
			size: N;
		
			getOr(name: S, fallback: S): S;
			getOrNull(name: S): S | null;
			getOrThrow(name: S, error?: A): S;
			getNumber(name: S, fallback?: N): N | UD;
			getInt(name: S, radix?: N): N | UD;
			getFloat(name: S): N | UD;
			getBoolean(name: S, fallback?: B): B;
			getJSON<T = A>(name: S): T | UD;
			getArray(name: S, separator?: S): S[];
			getObject<T extends R<S, A> = R<S, A>>(): T;
			setNumber(name: S, value: N): this;
			setBoolean(name: S, value: B): this;
			setJSON(name: S, value: A): this;
			setArray(name: S, values: I<A>, separator?: S): this;
			setIfAbsent(name: S, value: S): this;
			setIfPresent(name: S, value: S): this;
			appendAll(params: URLSearchParams | R<S, A>): this;
			merge(params: URLSearchParams | R<S, A>, overwrite?: B): this;
			clone(): USP2I;
			clear(): V;
			isEmpty(): B;
			isNotEmpty(): B;
			toObject(): R<S, S | S[]>;
			toJSON(): R<S, S | S[]>;
			toURLSearchParams(): URLSearchParams;
			toURL(url: S | URL): URL;
		}
		interface USP2C  {
			new (init?: S | URLSearchParams | R<S, S> | S[][]): USP2I;
		}
		interface USP2I extends USP2 {}
		// #endregion 
		//                                                                                             [WEAKMAP]
		// #region ══════════════════════════════════════════════════════════════════════════════════════════════════════ 
		interface WM2<H extends WeakKey = A, T = A> extends WeakMap<H, T> {
			g: typeof WeakMap.prototype.get;
			h: typeof WeakMap.prototype.has;
			d: typeof WeakMap.prototype.delete;
			s(k: H, v: T | (() => T)): this;
		
			swap(key: H, value: T): T | UD;
			take(key: H): T | UD;
			getAndDelete(key: H): T | UD;
			peek(key: H): T | false;
		
			getOrI(key: H, value: T): T;
			getOrM(key: H, make: () => T): T;
			getOr<G>(key: H, fallback: G): T | G;
			getOrThrow(key: H, error?: Error): T;
			getOrCreate(key: H, make: () => T): T;
			ensure(key: H, make: () => T): T;
		
			update(key: H, fn: (old: T, has: B) => T, initial: T): T;
			setIfAbsent(key: H, value: T): B;
			setIfPresent(key: H, value: T): B;
			hasOrSet(key: H, value: T): B;
			replace(key: H, value: T): B;
			touch(key: H): B;
		
			/** Registry-backed methods retain strong references to keys and can prevent garbage collection. */
			readonly tracked?: B;
			readonly trackedSize?: N;
			track(key: H): this;
			untrack(key: H): B;
			trackedKeys(): AR<H>;
			trackedValues(): AR<T>;
			trackedEntries(): AR<[H, T]>;
			forEachTracked(fn: (value: T, key: H, map: this) => void): void;
			clearTracked(): void;
		}
		interface WM2I<H extends WeakKey = A, T = A> extends WM2<H,T> {}
		// #endregion 
		
}
	