export class O3 {
    #reserved;
    /** constructor(entries?: I<readonly [Z, X]>) {
     this.#reserved = new Set(Reflect.ownKeys(this));
     if (!entries) return;
     for (const [k, v] of entries) (this as A)[k] = v as A;
 } */
    constructor(entries) {
        this.#reserved = new Set(Reflect.ownKeys(this));
        if (!entries)
            return;
        if (Symbol.iterator in Object(entries)) {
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
