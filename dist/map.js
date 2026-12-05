export const rv = (v) => typeof v === "function" ? v() : v;
export const sameValue = (a, b) => Object.is(a, b) || (a instanceof Date && b instanceof Date && +a === +b);
export class M2 {
    // public g = this.get;
    // public h = this.has;
    // public d = this.delete;
    // public c = this.clear
    #reserved;
    f = this.forEach; //                                                     [FOR EACH]
    constructor(entries) {
        this.#reserved = new Set(Reflect.ownKeys(this));
        if (!entries)
            return;
        for (const [k, v] of entries)
            this[k] = v;
    }
    #subs;
    #hist;
    #histLimit = 0;
    #strict = false;
    #iterating = 0;
    #batching = 0;
    #pending;
    #derived;
    #dependents;
    #emit(e) {
        if (this.#batching > 0) {
            // coalesce: last write per key wins, keep prev from first event
            const pending = this.#pending.get(e.k);
            this.#pending.set(e.k, pending ? { ...e, prev: pending.prev, batch: true } : { ...e, batch: true });
            return;
        }
        this.#record(e);
        this.#subs?.forEach((sub) => {
            try {
                sub(e);
            }
            catch (err) {
                process.emitWarning(err);
            }
        });
    }
    #record(e) {
        if (!this.#hist)
            return;
        this.#hist.push(e);
        if (this.#hist.length > this.#histLimit) {
            this.#hist.splice(0, this.#hist.length - this.#histLimit);
        }
    }
    #invalidate(k) {
        const deps = this.#dependents?.get(k);
        if (!deps)
            return;
        for (const dk of deps) {
            const d = this.#derived?.get(dk);
            if (!d || d.dirty)
                continue;
            d.dirty = true;
            this.#emit({ op: "dirty", k: dk, has: d.has });
        }
    }
    #computeDerived(k, d) {
        const vals = d.deps.map((dep) => this.g(dep));
        const next = d.fn(...vals);
        const had = d.has;
        const prev = d.value;
        d.value = next;
        d.has = true;
        d.dirty = false;
        if (!had || !sameValue(prev, next)) {
            this.#emit({
                op: had ? "upd" : "set",
                k,
                v: next,
                prev: prev,
                has: true,
            });
        }
        return next;
    }
    #assertNotIterating(op) {
        if (this.#strict && this.#iterating > 0) {
            throw new Error(`M2I.${op}() during iteration. Use filterKV(), collect keys first, or disable $strict().`);
        }
    }
    #keys() {
        return Object.keys(this).filter((k) => k !== "f");
    }
    [Symbol.iterator]() { return this.entries(); }
    get(k) { return this[k]; }
    set(k, v) {
        this[k] = v;
        return this;
    }
    delete(k) { return delete this[k]; }
    has(k) { return Object.hasOwn(this, k); }
    on(fn) {
        (this.#subs ??= new Set()).add(fn);
        return () => this.off(fn);
    }
    off(fn) {
        this.#subs?.delete(fn);
    }
    batch(fn) {
        this.#batching++;
        this.#pending ??= new M2();
        try {
            fn();
        }
        finally {
            this.#batching--;
            if (this.#batching === 0) {
                const events = [...this.#pending.values()];
                this.#pending = undefined;
                for (const e of events) {
                    this.#record(e);
                    this.#subs?.forEach(sub => sub(e));
                }
            }
        }
        return this;
    }
    s(v, k) {
        this.#assertNotIterating("s");
        const next = rv(v);
        const has = this.h(k);
        const prev = has ? this.g(k) : undefined;
        this[k] = next;
        this.#invalidate(k);
        this.#emit({ op: "set", k, v: next, prev: prev, has, });
        return this;
    }
    mutate(k, fn) {
        this.#assertNotIterating("mutate");
        if (!this.h(k))
            return undefined;
        const old = this.g(k);
        const next = fn(old, true);
        this.s(next, k);
        return next;
    }
    d(k) {
        this.#assertNotIterating("delete");
        if (!this.h(k))
            return false;
        const prev = this.g(k);
        const out = delete this[k]; //this.delete(k);
        this.#invalidate(k);
        this.#emit({ op: "del", k, prev, has: false, });
        return out;
    }
    c() {
        this.#assertNotIterating("clear");
        const entries = this.toArray();
        for (const key of Reflect.ownKeys(this))
            if (!this.#reserved.has(key))
                delete this[key];
        for (const [k, prev] of entries) {
            this.#invalidate(k);
            this.#emit({ op: "del", k, prev, has: false });
        }
    }
    dv(k, deps, fn) {
        (this.#derived ??= new M2()).set(k, { deps, fn, dirty: true, has: false, });
        for (const dep of deps) {
            (this.#dependents ??= new M2()).getOrM(() => new Set(), dep).add(k);
        }
        return this;
    }
    dirty(...keys) {
        for (const k of keys) {
            const d = this.#derived?.get(k);
            if (d && !d.dirty) {
                d.dirty = true;
                this.#emit({ op: "dirty", k, has: d.has });
            }
        }
        return this;
    }
    g(k) {
        const d = this.#derived?.get(k);
        if (d) {
            if (d.dirty || !d.has)
                return this.#computeDerived(k, d);
            return d.value;
        }
        return this[k]; //this.get(k);
    }
    h(k) {
        const d = this.#derived?.get(k);
        if (d) {
            if (d.dirty || !d.has)
                this.#computeDerived(k, d);
            return true;
        }
        return Object.hasOwn(this, k); // this.has(k);
    }
    $debug(limit = 256) {
        this.#hist ??= [];
        this.#histLimit = limit;
        return this;
    }
    $strict() {
        this.#strict = true;
        return this;
    }
    $history() {
        return this.#hist ? [...this.#hist] : [];
    }
    $why(k) {
        if (!this.#hist)
            return undefined;
        for (let i = this.#hist.length - 1; i >= 0; i--) {
            if (Object.is(this.#hist[i].k, k))
                return this.#hist[i];
        }
        return undefined;
    }
    $diff(other) {
        const add = [];
        const del = [];
        const chg = [];
        for (const [k, v] of this) {
            if (!other.has(k)) {
                add.push([k, v]);
            }
            else if (!Object.is(other.get(k), v)) {
                chg.push([k, v, other.get(k)]);
            }
        }
        for (const k of other.keys()) {
            if (!this.has(k))
                del.push(k);
        }
        return { add, del, chg };
    }
    swap(value, key) {
        const next = rv(value);
        const previous = Object.hasOwn(this, key) ? this[key] : next;
        this.s(next, key);
        return previous;
    }
    take(k) {
        const value = this.g(k);
        this.d(k);
        return value;
    }
    peek(k) {
        return this.h(k) ? this.g(k) : false;
    }
    getOrI(value, k) {
        if (this.h(k))
            return this.g(k);
        const next = rv(value);
        this.s(next, k);
        return next;
    }
    getOrM(make, k) {
        if (this.h(k))
            return this.g(k);
        const value = make();
        this.s(value, k);
        return value;
    }
    update(k, fn, initial) {
        const has = this.h(k);
        const old = has ? this.g(k) : initial === undefined ? undefined : rv(initial);
        const next = rv(fn(old, has));
        this.s(next, k);
        return next;
    }
    setIfAbsent(value, k) {
        if (this.h(k))
            return false;
        const next = rv(value);
        this.s(next, k);
        return true;
    }
    setIfPresent(value, k) {
        if (!this.h(k))
            return false;
        const next = rv(value);
        this.s(next, k);
        return true;
    }
    replace(value, k) {
        const next = rv(value);
        return this.setIfPresent(next, k);
    }
    inc(key, by = 1) {
        return this.update(key, (old) => ((old ?? 0) + by), 0);
    }
    touch(k) {
        return this.setIfAbsent(undefined, k);
    }
    mapValues(fn) {
        const out = new M2();
        for (const [k, v] of this)
            out.s(fn(v, k), k);
        return out;
    }
    mapKeys(fn) {
        const out = new M2();
        for (const [k, v] of this)
            out.s(v, fn(v, k));
        return out;
    }
    filterKV(pred) {
        for (const [k, v] of this) {
            if (!pred(v, k))
                this.d(k);
        }
        return this;
    }
    filterKeys(pred) {
        return this.filterKV(pred);
    }
    partition(pred) {
        const yes = new M2();
        const no = new M2();
        for (const [k, v] of this) {
            (pred(v, k) ? yes : no).s(v, k);
        }
        return [yes, no];
    }
    find(pred) {
        for (const [k, v] of this) {
            if (pred(v, k))
                return [k, v];
        }
        return undefined;
    }
    findKey(pred) {
        for (const [k, v] of this) {
            if (pred(v, k))
                return k;
        }
        return undefined;
    }
    findValue(pred) {
        for (const [k, v] of this) {
            if (pred(v, k))
                return v;
        }
        return undefined;
    }
    some(pred) {
        for (const [k, v] of this) {
            if (pred(v, k))
                return true;
        }
        return false;
    }
    every(pred) {
        for (const [k, v] of this) {
            if (!pred(v, k))
                return false;
        }
        return true;
    }
    reduce(fn, initial) {
        let acc = initial;
        for (const [k, v] of this)
            acc = fn(acc, v, k);
        return acc;
    }
    forEachKV(fn) {
        for (const [k, v] of this)
            fn(v, k, this);
    }
    invert() {
        const out = new M2();
        for (const [k, v] of this)
            out.s(k, v);
        return out;
    }
    unique(fn) {
        const out = new M2();
        for (const [k, v] of this) {
            const key = (fn ? fn(v, k) : v);
            if (!out.h(key))
                out.s(v, key);
        }
        return out;
    }
    pick(keys) {
        const out = new M2();
        for (const k of keys) {
            if (this.h(k))
                out.s(this.g(k), k);
        }
        return out;
    }
    omit(keys) {
        const omitted = new Set(keys);
        const out = new M2();
        for (const [k, v] of this) {
            if (!omitted.has(k))
                out.s(v, k);
        }
        return out;
    }
    merge(other) {
        for (const [k, v] of other) {
            const n = rv(v);
            this.s(n, k);
        }
        return this;
    }
    clearAndSet(entries) {
        return this.batch(() => {
            this.clear();
            for (const [k, v] of entries) {
                const n = rv(v);
                this.s(n, k);
            }
        });
    }
    toObject() {
        const out = {};
        for (const [k, v] of this)
            out[k] = v;
        return out;
    }
    toValues() { return A2.from(this.values()); } //                 [TOVALUES]
    toKeys() { return A2.from(this.keys()); } //                       [TOKEYS]
    toArray() { return A2.from(this.entries()); } //             [TOARRAY]
    group(fn) {
        const out = new M2();
        for (const [k, v] of this)
            out.getOrM(() => new A2(), fn(v, k)).push(v);
        return out;
    }
    clone() {
        return new M2(this);
    }
    equals(other) {
        if (other === this)
            return true;
        if (this.getSize !== other.getSize)
            return false;
        for (const [k, v] of this) {
            if (!other.has(k) || !sameValue(other.get(k), v))
                return false;
        }
        return true;
    }
    static fromObject(obj) {
        return new M2(Object.entries(obj));
    }
    static fromEntries(entries) {
        return new M2(entries);
    }
    static from(map) {
        return new M2(map);
    }
    get size() { return this.#keys().length; }
    get getSize() { return this.size; }
    forEach(callbackfn, thisArg) {
        this.#iterating++;
        try {
            for (const key of this.#keys()) {
                callbackfn.call(thisArg, this[key], key, this);
            }
        }
        finally {
            this.#iterating--;
        }
    }
    clear() {
        this.#assertNotIterating("clear");
        const entries = this.toArray();
        for (const key of Reflect.ownKeys(this))
            if (!this.#reserved.has(key))
                delete this[key];
        for (const [k, prev] of entries) {
            this.#invalidate(k);
            this.#emit({ op: "del", k, prev, has: false });
        }
    }
    *entries() {
        this.#iterating++;
        try {
            for (const k of this.#keys())
                yield [k, this[k]];
        }
        finally {
            this.#iterating--;
        }
    }
    *keys() {
        this.#iterating++;
        try {
            for (const k of this.#keys())
                yield k;
        }
        finally {
            this.#iterating--;
        }
    }
    *values() {
        this.#iterating++;
        try {
            for (const k of this.#keys())
                yield this[k];
        }
        finally {
            this.#iterating--;
        }
    }
    get [Symbol.toStringTag]() { return "M2"; }
    getOrInsert(key, defaultValue) {
        if (this.has(key))
            return this.get(key);
        this.set(key, defaultValue);
        return defaultValue;
    }
    getOrInsertComputed(key, callback) {
        if (this.has(key))
            return this.get(key);
        const value = callback(key);
        this.set(key, value);
        return value;
    }
    static get [Symbol.species]() { return M2; }
    static groupBy(items, callback) {
        const out = new M2();
        let i = 0;
        for (const item of items) {
            const key = callback(item, i++);
            if (out.has(key))
                out.get(key).push(item);
            else
                out.set(key, [item]);
        }
        return out;
    }
}
/*  ====================================================================================================
    
    ============================================================= ⇦✦──⇦✦──✦──✦──← 'pew pew' 🧙 [STORE] */
