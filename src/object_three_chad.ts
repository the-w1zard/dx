export class O3_CHAD<Z=A,X=U> {
    constructor(entries?:Record<PropertyKey,X>){if(!entries)return;for(const k of Reflect.ownKeys(entries)){(this as A)[k]=(entries as A)[k]}}
    get(key:Z){return(this as A)[key]}
    set(key:Z,value:X){(this as A)[key]=value}
    delete(key:Z){delete (this as A)[key]}
    has(key:S){return Object.hasOwn(this, key)}
    clear(){for(const key of Reflect.ownKeys(this)) delete (this as A)[key]}
}

export class O3_GIGA_CHAD<X=U> {
    constructor(entries?:Record<PropertyKey,X>){if(!entries)return;for(const k of Reflect.ownKeys(entries)){(this as A)[k]=(entries as A)[k]}}
    clear(){for(const key of Reflect.ownKeys(this)) delete (this as A)[key]}
}
