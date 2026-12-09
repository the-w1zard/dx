export class O3_CHAD {
    constructor(entries) { if (!entries)
        return; for (const k of Reflect.ownKeys(entries)) {
        this[k] = entries[k];
    } }
    get(key) { return this[key]; }
    set(key, value) { this[key] = value; }
    delete(key) { delete this[key]; }
    has(key) { return Object.hasOwn(this, key); }
    clear() { for (const key of Reflect.ownKeys(this))
        delete this[key]; }
}
export class O3_GIGA_CHAD {
    constructor(entries) { if (!entries)
        return; for (const k of Reflect.ownKeys(entries)) {
        this[k] = entries[k];
    } }
    clear() { for (const key of Reflect.ownKeys(this))
        delete this[key]; }
}
