export class O4 {
    constructor(entries) {
        this['get'] = (key) => { return this[key]; };
        this['set'] = (key, value) => { this[key] = value; };
        this['delete'] = (key) => { return delete this[key]; };
        this['has'] = (key) => {
            // const v = (this as A)['get'](key)
            return this[key] !== undefined;
            //return Object.hasOwn(this, key as PropertyKey);
        };
        this['clear'] = () => { for (const key of Reflect.ownKeys(this))
            delete this[key]; };
        this['forEach'] = (callback, thisArg) => { for (const key of Reflect.ownKeys(this))
            callback.call(thisArg, this[key], key, this); };
        this['size'] = () => { return Reflect.ownKeys(this).length; };
        this['[Symbol.iterator]'] = () => { return this.entries(); };
        if (!entries)
            return;
        if (Symbol.iterator in O(entries)) {
            for (const [k, v] of entries) {
                this[k] = v;
            }
        }
        else {
            for (const k of Reflect.ownKeys(entries)) {
                this[k] = entries[k];
            }
        }
    }
    *keys() { yield* Reflect.ownKeys(this); }
    *values() { for (const key of Reflect.ownKeys(this))
        yield this[key]; }
    *entries() { for (const key of Reflect.ownKeys(this))
        yield [key, this[key]]; }
}
/** constructor(entries?: I<readonly [Z, X]>) {
 this.#reserved = new Set(Reflect.ownKeys(this));
 if (!entries) return;
 for (const [k, v] of entries) (this as A)[k] = v as A;
} */
