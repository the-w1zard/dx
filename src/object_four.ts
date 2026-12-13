interface o4this<T = A>  {
    entries?: T | ((self: this) => T)
}
export class O4<Z = any, X = A> {
    constructor(entries?: o4this<O4<Z, X>>) {
        (this as A)['get'] = (key: Z) => { return (this as A)[key]; }
        (this as A)['set'] = (key: Z, value: X) => {(this as A)[key] = value; }
        (this as A)['delete'] = (key: Z) => {return delete (this as A)[key];}
        (this as A)['has'] = (key: Z) => { 
           // const v = (this as A)['get'](key)
            return (this as A)[key] !== undefined
            //return Object.hasOwn(this, key as PropertyKey);
         }
        (this as A)['clear'] = () => { for (const key of Reflect.ownKeys(this)) delete (this as A)[key]; }
        (this as A)['forEach'] = (callback: (value: X, key: Z, map: this) => V, thisArg?: U, ) => { for (const key of Reflect.ownKeys(this))  callback.call(thisArg, (this as A)[key] as X, key as Z, this); }
        (this as A)['size'] = (): N => { return Reflect.ownKeys(this).length; }
        (this as A)['[Symbol.iterator]'] = () => { return this.entries() }

        if (!entries) return;
        if (Symbol.iterator in O(entries)) { for (const [k, v] of entries as I<readonly [Z, X]>) {  (this as A)[k] = v as A; } } 
        else { for (const k of Reflect.ownKeys(entries)) { (this as A)[k] = (entries as A)[k]}}
    }
    *keys(): IterableIterator<Z> { yield* Reflect.ownKeys(this) as Z[]; }
    *values(): IterableIterator<X> {for (const key of Reflect.ownKeys(this)) yield (this as A)[key] as X; }
    *entries(): IterableIterator<[Z, X]> { for (const key of Reflect.ownKeys(this)) yield [key as Z, (this as A)[key] as X]; }
}

















/** constructor(entries?: I<readonly [Z, X]>) {
 this.#reserved = new Set(Reflect.ownKeys(this));
 if (!entries) return;
 for (const [k, v] of entries) (this as A)[k] = v as A;
} */
