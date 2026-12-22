import { useState } from "react";
import { matches } from "../../lib/search";
import { SearchBox } from "../components/search-box";
import type { ReactNode } from "react";
import { History } from "lucide-react";
import { format, type Entry } from "../../lib/fleet";
import { Plate } from "../components/car-details";
export function HistoryPage({
  entries,
  sampleNotice,
  onViewFleet,
}: {
  entries: Entry[];
  sampleNotice: ReactNode;
  onViewFleet: () => void;
}) {
  const [search, setSearch] = useState("");
  const term = search.trim().toLowerCase();
  const records = entries.filter((entry) => matches(entry, term));
  const searchBox = (
    <SearchBox search={search} onChange={setSearch} history={true} />
  );
  return (
    <main className="wrap">
      <div className="title">
        <div>
          <h1>Rental history</h1>
          {sampleNotice}
        </div>
      </div>
      <>
        <div className="tools">
          <strong>Completed rentals ({entries.length})</strong>
          {searchBox}
        </div>
        {records.length ? (
          <div className="history">
            {records.map((e, i) => (
              <div key={i} className="record">
                <div>
                  <h2>{e.name}</h2>
                  <Plate text={e.plate} />
                </div>
                <div>
                  <small>Renter</small>
                  {e.renter || "Not recorded"}
                </div>
                <div>
                  <small>Rented</small>
                  {format(e.start, true)}
                </div>
                <div>
                  <small>Returned</small>
                  {format(e.end, true)}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty">
            <History />
            <h2>{term ? "No matching rentals" : "No completed rentals yet"}</h2>
            <p>
              {term
                ? "Try a different name or registration."
                : "Rentals appear here when a car is returned."}
            </p>
            <button
              className="secondary"
              onClick={() => (term ? setSearch("") : onViewFleet())}
            >
              {term ? "Clear search" : "View fleet"}
            </button>
          </div>
        )}
      </>
    </main>
  );
}
