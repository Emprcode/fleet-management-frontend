import { useState } from "react";
import { matches } from "../../lib/search";
import { SearchBox } from "../components/search-box";
import type { ReactNode } from "react";
import { CarFront, Plus, LayoutGrid, List } from "lucide-react";
import type { Car, Change } from "../../lib/fleet";
import { CarCard } from "../components/car-card";
const filters = ["All cars", "Available", "Rented"];
export function FleetPage({
  cars: allCars,
  today,
  sampleNotice,
  onAction: open,
}: {
  cars: Car[];
  today: string;
  sampleNotice: ReactNode;
  onAction: (action: Change["action"], car?: Car) => void;
}) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState(0);
  const [list, setList] = useState(false);
  const term = search.trim().toLowerCase();
  const counts = [
    allCars.length,
    allCars.filter((car) => !car.rental).length,
    allCars.filter((car) => car.rental).length,
  ];
  const cars = allCars.filter(
    (car) =>
      (!filter || filter === (car.rental ? 2 : 1)) &&
      matches({ ...car, renter: car.rental?.renter }, term),
  );
  function reset() {
    setFilter(0);
    setSearch("");
  }
  const searchBox = (
    <SearchBox search={search} onChange={setSearch} history={false} />
  );
  return (
    <main className="wrap">
      <div className="title">
        <div>
          <h1>My fleet</h1>
          {sampleNotice}
        </div>
        <button className="primary" onClick={() => open("add")}>
          <Plus size={20} />
          Add car
        </button>
      </div>
      <>
        <div className="tools">
          <div className="filters">
            {filters.map((v, i) => (
              <button
                key={v}
                aria-pressed={filter === i}
                onClick={() => setFilter(i)}
              >
                {v}
                <span>{counts[i]}</span>
              </button>
            ))}
          </div>
          <div className="find">
            {searchBox}
            <div className="views">
              <button
                title="Grid view"
                aria-label="Grid view"
                aria-pressed={!list}
                onClick={() => setList(false)}
              >
                <LayoutGrid />
              </button>
              <button
                title="List view"
                aria-label="List view"
                aria-pressed={list}
                onClick={() => setList(true)}
              >
                <List />
              </button>
            </div>
          </div>
        </div>
        {cars.length ? (
          <div className={"cars " + (list ? "rows" : "tiles")}>
            {cars.map((c) => (
              <CarCard key={c.id} car={c} today={today} onAction={open} />
            ))}
          </div>
        ) : (
          <div className="empty">
            <CarFront />
            <h2>
              {!allCars.length
                ? "Add your first car"
                : term
                  ? "No matching cars"
                  : filter === 1
                    ? "No cars available"
                    : "No cars rented"}
            </h2>
            <p>
              {!allCars.length
                ? "A car name and registration are all you need."
                : term
                  ? "Try a different car name or registration."
                  : "Change the filter to see your full fleet."}
            </p>
            {allCars.length ? (
              <button className="secondary" onClick={reset}>
                Show all cars
              </button>
            ) : (
              <button className="primary" onClick={() => open("add")}>
                <Plus size={18} />
                Add car
              </button>
            )}
          </div>
        )}
      </>
    </main>
  );
}
