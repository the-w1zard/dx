export class O3 {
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
