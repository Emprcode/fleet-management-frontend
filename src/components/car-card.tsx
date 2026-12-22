import type { CarCardProps } from "../types/components";
import type { Car, FleetAction } from "../types/fleet";
import { useState, useEffect } from "react";
import { CalendarDays, Ellipsis, Pencil, Trash2, KeyRound, RotateCcw, UserRound, CalendarClock, CircleCheck } from "lucide-react";
import { format } from "../../lib/fleet";
import { Picture, Plate, Status } from "./car-details";
function dueLabel(due: string, today: string) {
  if (!due) return "No due date";
  if (due === today) return "Due today";
  return (
    (due < today ? "Overdue · " : "Due ") +
    format(due, due.slice(0, 4) !== today.slice(0, 4))
  );
}

export function CarCard({ car: c, today, onAction }: CarCardProps) {
const [menu, setMenu] = useState("");
function open(action: FleetAction, car: Car) { setMenu(""); onAction(action, car); }
  useEffect(() => {
    if (!menu) return;
    const click = (e: MouseEvent) => {
      if (!(e.target as Element).closest(".options")) setMenu("");
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenu("");
    };
    document.addEventListener("click", click);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("click", click);
      document.removeEventListener("keydown", key);
    };
  }, [menu]);
return (<article>
                    <div className="top">
                      <Status car={c} />
                      <div className="options">
                        <button
                          className="more"
                          aria-label={"Options for " + c.name + " " + c.plate}
                          aria-expanded={menu === c.id}
                          onClick={() => setMenu(menu === c.id ? "" : c.id)}
                        >
                          <Ellipsis size={21} />
                        </button>
                        {menu === c.id && (
                          <div className="menu">
                            <button onClick={() => open("edit", c)}>
                              <Pencil />
                              Edit car
                            </button>
                            {c.rental ? (
                              <button onClick={() => open("update", c)}>
                                <CalendarClock />
                                Edit rental
                              </button>
                            ) : (
                              <button
                                className="red"
                                onClick={() => open("delete", c)}
                              >
                                <Trash2 />
                                Delete car
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                    <button
                      className={
                        "picture " + (c.photo.length > 1 ? "custom" : "")
                      }
                      aria-label={"Edit " + c.name + " " + c.plate}
                      onClick={() => open("edit", c)}
                    >
                      <Picture photo={c.photo} />
                    </button>
                    <div className="bottom">
                      <div className="identity">
                        <h2>{c.name}</h2>
                        <Plate text={c.plate} />
                      </div>
                      <button
                        className={c.rental ? "return" : "rent"}
                        onClick={() => open(c.rental ? "return" : "rent", c)}
                      >
                        {c.rental ? (
                          <>
                            <RotateCcw />
                            Return
                          </>
                        ) : (
                          <>
                            <KeyRound />
                            Rent out
                          </>
                        )}
                      </button>
                    </div>
                    <div className="foot">
                      {c.rental ? (
                        <button
                          title="View or edit rental"
                          onClick={() => open("update", c)}
                        >
                          <UserRound />
                          <span>{c.rental.renter || "No name"}</span>
                          <span
                            className={
                              "due " +
                              (c.rental.due && c.rental.due < today
                                ? "late"
                                : "")
                            }
                          >
                            <CalendarDays />
                            {dueLabel(c.rental.due, today)}
                          </span>
                        </button>
                      ) : (
                        <span>
                          <CircleCheck />
                          Ready to rent
                        </span>
                      )}
                    </div>
                  </article>);
}
