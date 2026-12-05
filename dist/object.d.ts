export declare const rv: <T>(v: UF<T>) => T;
export declare const sameValue: (a: A, b: A) => B;
export declare class O2<K extends PropertyKey = S, T = A> {
    #private;
    data: Record<K, T>;
    f: (fn: (k: K, v: T, map: this) => void) => void;
    constructor(entries?: I<readonly [K, T]>);
    get(k: K): T | UD;
    set(k: K, v: UF<T>): this;
    has(k: K): B;
    delete(k: K): B;
    clear(): V;
    forEach(fn: (k: K, v: T, map: this) => void): void;
    get length(): N;
    static groupBy<T, K extends PropertyKey>(items: I<T>, fn: (item: T, index: N) => K): O2<K, A2<T>>;
    get size(): N;
    [Symbol.iterator](): Generator<[K, T]>;
    on(fn: Sub<K, T>): () => V;
    off(fn: Sub<K, T>): V;
    batch(fn: () => V): this;
    s(k: K, v: UF<T>): this;
    mutate(k: K, fn: (old: T, has: true) => T): T | UD;
    d(k: K): B;
    c(): V;
    dv(k: K, deps: AR<K>, fn: (...vals: AR<T>) => T): this;
    dirty(...keys: AR<K>): this;
    g(k: K): T | UD;
    h(k: K): B;
    $debug(limit?: N): this;
    $strict(): this;
    $history(): M2Event<K, T>[];
    $why(k: K): M2Event<K, T> | UD;
    $diff(other: O2<K, T>): {
        add: AR<[K, T]>;
        del: AR<K>;
        chg: AR<[K, T, T]>;
    };
    entries(): Generator<[K, T]>;
    keys(): Generator<K>;
    values(): Generator<T>;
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
    find(pred: (k: K, v: T) => B): [K, T] | UD;
    findKey(pred: (k: K, v: T) => B): K | UD;
    findValue(pred: (k: K, v: T) => B): T | UD;
    some(pred: (k: K, v: T) => B): B;
    every(pred: (k: K, v: T) => B): B;
    reduce<G>(fn: (acc: G, k: K, v: T) => G, initial: G): G;
    forEachKV(fn: (k: K, v: T, map: this) => void): void;
    invert(): O2<A, K>;
    unique<G extends PropertyKey>(fn?: (k: K, v: T) => G): O2<G, T>;
    pick(keys: Iterable<K>): O2<K, T>;
    omit(keys: Iterable<K>): O2<K, T>;
    merge(other: Iterable<readonly [K, T]>): this;
    clearAndSet(entries: Iterable<readonly [K, T]>): this;
    toObject(): OB<T>;
    toObjectFast(): OB<T>;
    snapshot(): OB<T>;
    toJSON(): OB<T>;
    select<G>(fn: (data: Readonly<Record<K, T>>) => G): G;
    patch(partial: Readonly<Partial<Record<K, T>>>): this;
    toValues(): A2I<T>;
    toKeys(): A2I<K>;
    toArray(): A2I<[K, T]>;
    group<G extends PropertyKey>(fn: (v: T, k: K) => G): O2<G, A2<T>>;
    clone(): this;
    equals(other: O2<K, T>): B;
    static fromObject<X extends OB<A>>(obj: X): O2<S, X[keyof X]>;
    static fromEntries<K extends PropertyKey, T>(entries: I<readonly [K, T]>): O2<K, T>;
    static from<K extends PropertyKey, T>(source: O2<K, T> | Readonly<Record<K, T>>): O2<K, T>;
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
//# sourceMappingURL=object.d.ts.map