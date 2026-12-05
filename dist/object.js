export const rv = (v) => typeof v === "function" ? v() : v;
export const sameValue = (a, b) => Object.is(a, b) || (a instanceof Date && b instanceof Date && +a === +b);
export class O2 {
    #reserved;
    f = this.forEachKV; //                                                    [FOR EACH]
    #subs;
    #hist;
    #histLimit = 0;
    #strict = false;
    #iterating = 0;
    #batching = 0;
    #pending;
    #derived;
    #dependents;
    constructor(entries) {
        this.#reserved = new Set(Reflect.ownKeys(this));
        if (!entries)
            return;
        for (const [k, v] of entries)
            this[k] = v;
    }
    #rawHas(k) { return Object.hasOwn(this, k); }
    #rawGet(k) { return this[k]; }
    #emit(e) {
        if (this.#batching > 0) {
            const pending = this.#pending[e.k];
            this.#pending[e.k] = pending ? { ...e, prev: pending.prev, batch: true } : { ...e, batch: true };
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
        const deps = this.#dependents?.[k];
        if (!deps)
            return;
        for (const dk of deps) {
            const d = this.#derived?.[dk];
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
            this.#emit({ op: had ? "upd" : "set", k, v: next, prev: prev, has: true });
        }
        return next;
    }
    #assertNotIterating(op) {
        if (this.#strict && this.#iterating > 0) {
            throw new Error(`O2.${op}() during iteration. Use filterKV(), collect keys first, or disable $strict().`);
        }
    }
    // IN ORDER TO MATCH MAPS CALL API FOR INSTANT AND EASY CONVERSIONS
    get(k) {
        const d = this.#derived?.[k];
        if (d) {
            if (d.dirty || !d.has)
                return this.#computeDerived(k, d);
            return d.value;
        }
        //return this.#rawGet(k);
        return this[k]; //?? this.data[k]
    }
    set(k, v) {
        this.#assertNotIterating("s");
        const next = rv(v);
        const has = this.h(k);
        const prev = has ? this.g(k) : undefined;
        // this.data[k] = next;
        this[k] = next;
        this.#invalidate(k);
        this.#emit({ op: "set", k, v: next, prev: prev, has });
        return this;
    } // note: flipped to match Map's (key, value)
    has(k) {
        const d = this.#derived?.[k];
        if (d) {
            if (d.dirty || !d.has)
                this.#computeDerived(k, d);
            return true;
        }
        return Object.hasOwn(this, k) ?? Object.hasOwn(this, k);
    }
    delete(k) {
        this.#assertNotIterating("delete");
        if (!this.h(k))
            return false;
        const prev = this.g(k);
        // delete this.data[k];
        delete this[k];
        this.#invalidate(k);
        this.#emit({ op: "del", k, prev, has: false });
        return true;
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
    forEach(fn) { return this.forEachKV(fn); }
    get length() { return this.size; }
    static groupBy(items, fn) {
        const out = new O2();
        let i = 0;
        for (const item of items)
            out.getOrM(fn(item, i++), () => new A2()).push(item);
        return out;
    }
    get size() {
        let size = 0;
        for (const key of Reflect.ownKeys(this))
            if (!this.#reserved.has(key))
                size++;
        return size;
    }
    [Symbol.iterator]() { return this.entries(); }
    on(fn) {
        (this.#subs ??= new Set()).add(fn);
        return () => this.off(fn);
    }
    off(fn) {
        this.#subs?.delete(fn);
    }
    batch(fn) {
        this.#batching++;
        this.#pending ??= Object.create(null);
        try {
            fn();
        }
        finally {
            this.#batching--;
            if (this.#batching === 0) {
                const pending = this.#pending;
                this.#pending = undefined;
                for (const k of Reflect.ownKeys(pending)) {
                    const e = pending[k];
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
            }
        }
        return this;
    }
    s(k, v) {
        this.#assertNotIterating("s");
        const next = rv(v);
        const has = this.h(k);
        const prev = has ? this.g(k) : undefined;
        this[k] = next;
        this.#invalidate(k);
        this.#emit({ op: "set", k, v: next, prev: prev, has });
        return this;
    }
    mutate(k, fn) {
        this.#assertNotIterating("mutate");
        if (!this.h(k))
            return undefined;
        const old = this.g(k);
        const next = fn(old, true);
        this.s(k, next);
        return next;
    }
    d(k) {
        this.#assertNotIterating("delete");
        if (!this.h(k))
            return false;
        const prev = this.g(k);
        delete this[k];
        this.#invalidate(k);
        this.#emit({ op: "del", k, prev, has: false });
        return true;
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
        (this.#derived ??= Object.create(null))[k] = { deps, fn, dirty: true, has: false };
        for (const dep of deps) {
            const dependents = (this.#dependents ??= Object.create(null));
            (dependents[dep] ??= new Set()).add(k);
        }
        return this;
    }
    dirty(...keys) {
        for (const k of keys) {
            const d = this.#derived?.[k];
            if (d && !d.dirty) {
                d.dirty = true;
                this.#emit({ op: "dirty", k, has: d.has });
            }
        }
        return this;
    }
    g(k) {
        const d = this.#derived?.[k];
        if (d) {
            if (d.dirty || !d.has)
                return this.#computeDerived(k, d);
            return d.value;
        }
        return this.#rawGet(k);
    }
    h(k) {
        const d = this.#derived?.[k];
        if (d) {
            if (d.dirty || !d.has)
                this.#computeDerived(k, d);
            return true;
        }
        return this.#rawHas(k);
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
            if (!other.h(k)) {
                add.push([k, v]);
            }
            else if (!Object.is(other.g(k), v)) {
                chg.push([k, v, other.g(k)]);
            }
        }
        for (const k of other.keys()) {
            if (!this.h(k))
                del.push(k);
        }
        return { add, del, chg };
    }
    *entries() {
        this.#iterating++;
        try {
            for (const k of Reflect.ownKeys(this)) {
                if (!this.#reserved.has(k))
                    yield [k, this[k]];
            }
        }
        finally {
            this.#iterating--;
        }
    }
    *keys() {
        this.#iterating++;
        try {
            for (const k of Reflect.ownKeys(this)) {
                if (!this.#reserved.has(k))
                    yield k;
            }
        }
        finally {
            this.#iterating--;
        }
    }
    *values() {
        this.#iterating++;
        try {
            for (const k of Reflect.ownKeys(this)) {
                if (!this.#reserved.has(k))
                    yield this[k];
            }
        }
        finally {
            this.#iterating--;
        }
    }
    swap(value, key) {
        const next = rv(value);
        const previous = this.h(key) ? this.g(key) : next; //       h()/g() kept derived-aware
        this.s(key, next);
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
    getOrI(k, value) {
        if (this.h(k))
            return this.g(k);
        const next = rv(value);
        this.s(k, next);
        return next;
    }
    getOrM(k, make) {
        if (this.h(k))
            return this.g(k);
        const value = make();
        this.s(k, value);
        return value;
    }
    update(k, fn, initial) {
        const has = this.h(k);
        const old = has
            ? this.g(k)
            : initial === undefined
                ? undefined
                : rv(initial);
        const next = rv(fn(old, has));
        this.s(k, next);
        return next;
    }
    setIfAbsent(k, value) {
        if (this.h(k))
            return false;
        const next = rv(value);
        this.s(k, next);
        return true;
    }
    setIfPresent(k, value) {
        if (!this.h(k))
            return false;
        const next = rv(value);
        this.s(k, next);
        return true;
    }
    replace(k, value) {
        const next = rv(value);
        return this.setIfPresent(k, next);
    }
    inc(key, by = 1) {
        return this.update(key, (old) => ((old ?? 0) + by), 0);
    }
    touch(k) {
        return this.setIfAbsent(k, undefined);
    }
    mapValues(fn) {
        const out = new O2();
        for (const [k, v] of this)
            out.s(k, fn(k, v));
        return out;
    }
    mapKeys(fn) {
        const out = new O2();
        for (const [k, v] of this)
            out.s(fn(k, v), v);
        return out;
    }
    filterKV(pred) {
        for (const [k, v] of this) {
            if (!pred(k, v))
                this.d(k);
        }
        return this;
    }
    filterKeys(pred) {
        return this.filterKV(pred);
    }
    partition(pred) {
        const yes = new O2();
        const no = new O2();
        for (const [k, v] of this) {
            (pred(k, v) ? yes : no).s(k, v);
        }
        return [yes, no];
    }
    find(pred) {
        for (const [k, v] of this) {
            if (pred(k, v))
                return [k, v];
        }
        return undefined;
    }
    findKey(pred) {
        for (const [k, v] of this) {
            if (pred(k, v))
                return k;
        }
        return undefined;
    }
    findValue(pred) {
        for (const [k, v] of this) {
            if (pred(k, v))
                return v;
        }
        return undefined;
    }
    some(pred) {
        for (const [k, v] of this) {
            if (pred(k, v))
                return true;
        }
        return false;
    }
    every(pred) {
        for (const [k, v] of this) {
            if (!pred(k, v))
                return false;
        }
        return true;
    }
    reduce(fn, initial) {
        let acc = initial;
        for (const [k, v] of this)
            acc = fn(acc, k, v);
        return acc;
    }
    forEachKV(fn) {
        for (const [k, v] of this)
            fn(k, v, this);
    }
    invert() {
        const out = new O2();
        for (const [k, v] of this)
            out.s(k, v);
        return out;
    }
    unique(fn) {
        const out = new O2();
        for (const [k, v] of this) {
            const key = (fn ? fn(k, v) : v);
            if (!out.h(key))
                out.s(key, v);
        }
        return out;
    }
    pick(keys) {
        const out = new O2();
        for (const k of keys) {
            if (this.h(k))
                out.s(k, this.g(k));
        }
        return out;
    }
    omit(keys) {
        const omitted = new Set(keys);
        const out = new O2();
        for (const [k, v] of this) {
            if (!omitted.has(k))
                out.s(k, v);
        }
        return out;
    }
    merge(other) {
        for (const [k, v] of other) {
            const n = rv(v);
            this.s(k, n);
        }
        return this;
    }
    clearAndSet(entries) {
        return this.batch(() => {
            this.c(); //                         (M2's version calls the native Map.clear() here
            for (const [k, v] of entries) { //  — silent, no del events; c() is almost
                const n = rv(v); //  certainly what was intended, so I used it)
                this.s(k, n);
            }
        });
    }
    toObject() {
        const out = {};
        for (const [k, v] of this)
            out[k] = v;
        return out;
    }
    toObjectFast() { return { ...this }; } //                            bulk native copy, skips the iterator entirely
    snapshot() { return this.toObjectFast(); } //                                     handy name for hook/selector use
    toJSON() { return this.toObjectFast(); } //                                       JSON.stringify(store) just works
    select(fn) {
        return fn(this);
    }
    patch(partial) {
        return this.batch(() => {
            for (const k of Reflect.ownKeys(partial))
                this.s(k, partial[k]);
        });
    }
    toValues() { return A2.from(this.values()); } //                                 [TOVALUES]
    toKeys() { return A2.from(this.keys()); } //                                     [TOKEYS]
    toArray() { return A2.from(this.entries()); } //                            [TOARRAY]
    group(fn) {
        const out = new O2();
        for (const [k, v] of this)
            out.getOrM(fn(v, k), () => new A2()).push(v);
        return out;
    }
    clone() {
        const out = new O2();
        for (const [k, v] of this.entries()) {
            out.s(k, v);
        }
        return out;
    }
    equals(other) {
        if (other === this)
            return true;
        if (this.size !== other.size)
            return false;
        for (const [k, v] of this) {
            if (!other.h(k) || !sameValue(other.g(k), v))
                return false;
        }
        return true;
    }
    static fromObject(obj) {
        let out = new O2();
        out = { ...obj };
        return out;
    }
    static fromEntries(entries) {
        return new O2(entries);
    }
    static from(source) {
        const out = new O2();
        Object.assign(out, source);
        return out;
    }
}
/**
 *
class O3<Z = A, X = U> {
 constructor(entries?: I<readonly [Z, X]>) {
     if (!entries) return;
     for (const [k, v] of entries) (this as A)[k] = v as A;
 }
 get(key: Z) { return (this as A)[key]; }
 set(key: Z, value: X) { (this as A)[key] = value; }
 delete(key: Z) { delete (this as A)[key];  }
 has(key: S) { return Object.hasOwn(this, key);  }
}

const o3 = new O3<S, A>()
o3['key'] = 'value'
o3.set('key2', 'value2')

const key = o3['key']
console.log('key', key)
const key1 = o3['key2']
console.log('key1', key1)
const key2 = o3.get('key2')
console.log('key2', key2)
const key21 = o3.get('key')
console.log('key21', key21)


*/
class O3 {
    #reserved;
    constructor(entries) {
        this.#reserved = new Set(Reflect.ownKeys(this));
        if (!entries)
            return;
        for (const [k, v] of entries)
            this[k] = v;
    }
    get(key) {
        return this[key];
    }
    set(key, value) {
        this[key] = value;
    }
    delete(key) {
        return delete this[key];
    }
    has(key) {
        return Object.hasOwn(this, key);
    }
    get size() {
        let size = 0;
        for (const key of Reflect.ownKeys(this))
            if (!this.#reserved.has(key))
                size++;
        return size;
    }
    clear() {
        for (const key of Reflect.ownKeys(this))
            if (!this.#reserved.has(key))
                delete this[key];
    }
    *keys() {
        yield* Reflect.ownKeys(this);
    }
    *values() {
        for (const key of Reflect.ownKeys(this))
            yield this[key];
    }
    *entries() {
        for (const key of Reflect.ownKeys(this))
            yield [key, this[key]];
    }
    forEach(callback, thisArg) {
        for (const key of Reflect.ownKeys(this))
            callback.call(thisArg, this[key], key, this);
    }
    [Symbol.iterator]() { return this.entries(); }
}
