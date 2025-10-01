export class DecimalWrapper {
    private raw: string;
    constructor(raw: string) {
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