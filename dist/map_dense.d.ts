export declare class M2DI<Key = A, V = number> {
    #private;
    constructor(capacity?: number);
    get size(): N;
    get capacity(): N;
    /** live backing buffer: value of pid p is buffer[p], valid where live[p] === 1 */
    get buffer(): F64;
    get live(): U8;
    get(k: number): V | UD;
    has(k: number): boolean;
    set(k: number, v: V): this;
    delete(k: number): B;
    clear(): void;
    /**    *keys(): MapIterator<N> {
     const l = this.#live,
         n = l.length;
     for (let k = 0; k < n; k++) if (l[k] === 1) yield k;
     if (this.#odd !== null) yield* this.#odd.keys() as MapIterator<N>;
    }
    *values(): MapIterator<V> {
     const l = this.#live,
         n = this.#size;
     if (this.#odd?.getSize) {
         const odd = [...this.#odd.values()];
         let seen = 0;
         for (let k = 0; k < l.length && seen < n; k++)
             if (l[k] === 1) {
                 seen++;
                 yield this.#vals[k] as V;
             }
         yield* odd;
         return;
     }
     let seen = 0;
     for (let k = 0; k < l.length && seen < n; k++)
         if (l[k] === 1) {
             seen++;
             yield this.#vals[k] as V;
         }
    }
    *entries(): MapIterator<[N, V]> {
     const l = this.#live;
     for (let k = 0; k < l.length; k++) if (l[k] === 1) yield [k, this.#vals[k] as V];
     if (this.#odd !== null) yield* this.#odd.entries() as MapIterator<[N, V]>;
    }    [Symbol.iterator](): MapIterator<[N, V]> {
        return this.entries();
    }*/
    forEach(fn: (v: V, k: N, m: M<N, V>) => V, thisArg?: U): void;
    /** read by pid — no typeof guard: pids are numbers */
    g(pid: N): V | UD;
    /** write by pid */
    s(v: N, pid: N): this;
    getOr(pid: N, dflt?: number): N;
    /** pid += delta, returns the new value */
    add(pid: N, delta: N): N;
    in(pid: N): B;
    /** walk live pids without allocating an iterator */
    forEachRaw(fn: (pid: N, value: N) => V): void;
    /** values for a list of pids, NaN where absent */
    gather(pids: ArrayLike<N>, out?: Float64Array<ArrayBuffer>): Float64Array;
}
export interface M2D<K, V> extends M2DI<K, V> {
}
//# sourceMappingURL=map_dense.d.ts.map