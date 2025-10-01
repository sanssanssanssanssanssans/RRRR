export class DecimalWrapper {
    constructor(raw) {
        this.raw = raw;
    }
    toString() {
        return this.raw;
    }
    valueOf() {
        const n = Number(this.raw);
        return isNaN(n) ? this.raw : n;
    }
}
