import type { SearchRecord } from "../src/types/fleet";
import { regoKey } from "./fleet";
export function matches(c: SearchRecord, q: string) {
    return (!q ||
        c.name.toLowerCase().includes(q) ||
        regoKey(c.plate).includes(regoKey(q)) ||
        !!c.renter?.toLowerCase().includes(q));
}
