export declare class O3<Z extends string | number | symbol = string, X = A> {
    constructor(entries?: Record<Z, X> | I<readonly [Z, X]>);
    get(key: Z): any;
    set(key: Z, value: X): void;
    delete(key: Z): boolean;
    has(key: Z): boolean;
    clear(): void;
    keys(): IterableIterator<Z>;
    values(): IterableIterator<X>;
    entries(): IterableIterator<[Z, X]>;
    forEach(callback: (value: X, key: Z, map: this) => void, thisArg?: unknown): void;
    get size(): number;
    [Symbol.iterator](): IterableIterator<[Z, X]>;
}
/** constructor(entries?: I<readonly [Z, X]>) {
 this.#reserved = new Set(Reflect.ownKeys(this));
 if (!entries) return;
 for (const [k, v] of entries) (this as A)[k] = v as A;
} */
//# sourceMappingURL=object_three.d.ts.map