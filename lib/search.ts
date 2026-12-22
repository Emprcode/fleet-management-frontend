import { regoKey } from "./fleet";
export function matches(c: {
    name: string;
    plate: string;
    renter?: string;
}, q: string) {
    return (!q ||
        c.name.toLowerCase().includes(q) ||
        regoKey(c.plate).includes(regoKey(q)) ||
        !!c.renter?.toLowerCase().includes(q));
}
