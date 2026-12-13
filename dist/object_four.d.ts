interface o4this<T = A> {
    entries?: T | ((self: this) => T);
}
export declare class O4<Z = any, X = A> {
    constructor(entries?: o4this<O4<Z, X>>);
    keys(): IterableIterator<Z>;
    values(): IterableIterator<X>;
    entries(): IterableIterator<[Z, X]>;
}
export {};
/** constructor(entries?: I<readonly [Z, X]>) {
 this.#reserved = new Set(Reflect.ownKeys(this));
 if (!entries) return;
 for (const [k, v] of entries) (this as A)[k] = v as A;
} */
//# sourceMappingURL=object_four.d.ts.map