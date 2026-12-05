export declare class O3<Z = A, X = U> implements O3I<Z, X> {
    #private;
    constructor(entries?: I<readonly [Z, X]>);
    get(key: Z): any;
    set(key: Z, value: X): void;
    delete(key: Z): boolean;
    has(key: Z): boolean;
    get size(): number;
    clear(): void;
    keys(): IterableIterator<Z>;
    values(): IterableIterator<X>;
    entries(): IterableIterator<[Z, X]>;
    forEach(callback: (value: X, key: Z, map: this) => void, thisArg?: unknown): void;
    [Symbol.iterator](): IterableIterator<[Z, X]>;
}
//# sourceMappingURL=object_three.d.ts.map