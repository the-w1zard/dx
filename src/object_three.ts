export class O3<Z = A, X = U> implements O3I<Z, X> {
    #reserved: Set<PropertyKey>;
   /** constructor(entries?: I<readonly [Z, X]>) {
    this.#reserved = new Set(Reflect.ownKeys(this));
    if (!entries) return;
    for (const [k, v] of entries) (this as A)[k] = v as A;
} */
    constructor(entries?: I<readonly [Z, X]> | Record<PropertyKey, X>) {
        this.#reserved = new Set(Reflect.ownKeys(this));
        if (!entries) return;
        if (Symbol.iterator in Object(entries)) { for (const [k, v] of entries as I<readonly [Z, X]>) {  (this as A)[k] = v as A; } } 
        else { for (const k of Reflect.ownKeys(entries)) { (this as A)[k] = (entries as A)[k]}}
    }
    get(key: Z) { 
        return (this as A)[key]; 
    }
    set(key: Z, value: X) { 
        (this as A)[key] = value;      
    }
    delete(key: Z) { 
        return delete (this as A)[key]; 
    }
    has(key: Z) { 
        return Object.hasOwn(this, key as PropertyKey); 
    }
    get size() { 
        let size = 0; 
        for (const key of Reflect.ownKeys(this)) if (!this.#reserved.has(key)) size++; return size; 
    }
    clear() { 
        for (const key of Reflect.ownKeys(this)) if (!this.#reserved.has(key)) delete (this as A)[key]; 
    }
    *keys(): IterableIterator<Z> { 
        yield* Reflect.ownKeys(this) as Z[];  
    }
    *values(): IterableIterator<X> { 
        for (const key of Reflect.ownKeys(this)) yield (this as A)[key] as X; 
    }
    *entries(): IterableIterator<[Z, X]> { 
        for (const key of Reflect.ownKeys(this)) yield [key as Z, (this as A)[key] as X]; 
    }
    forEach( callback: (value: X, key: Z, map: this) => void, thisArg?: unknown,  ) {
        for (const key of Reflect.ownKeys(this))  callback.call(thisArg, (this as A)[key] as X, key as Z, this);
    }
    [Symbol.iterator]() { return this.entries(); }
}
