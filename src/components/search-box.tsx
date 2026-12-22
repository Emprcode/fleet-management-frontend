import type { SearchBoxProps } from "../types/components";
import { Search, X } from "lucide-react";
export function SearchBox({ search, onChange: setSearch, history }: SearchBoxProps) { return (<div className="search">
      <Search size={18} />
      <input
        aria-label="Search cars"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder={history ? "Search rental history" : "Search cars or rego"}
      />
      {search && (
        <button aria-label="Clear search" onClick={() => setSearch("")}>
          <X size={16} />
        </button>
      )}
    </div>); }
