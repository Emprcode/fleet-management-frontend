
import { CarFront, History, CalendarDays } from "lucide-react";
import { format, type Fleet } from "../../lib/fleet";
export function AppHeader({ history, time, navigate }: { history: boolean; time: number; navigate: (history: boolean) => void }) { return (<header>
        <div className="wrap bar">
          <button className="brand" onClick={() => navigate(false)}>
            <img src="/favicon.svg" width="38" height="34" alt="" />
            Fleetlane
          </button>
          <nav>
            {[false, true].map((h) => (
              <button
                key={String(h)}
                className={history === h ? "active" : ""}
                onClick={() => navigate(h)}
                aria-current={history === h ? "page" : undefined}
              >
                {h ? <History /> : <CarFront />}
                {h ? "Rental history" : "Fleet"}
              </button>
            ))}
          </nav>
          <div className="right">
            <span className="date">
              <CalendarDays size={17} />
              {new Intl.DateTimeFormat("en-AU", {
                weekday: "short",
                day: "numeric",
                month: "short",
                year: "numeric",
                timeZone: "Australia/Sydney",
              }).format(time)}
            </span>
            <span className="demoNotice">Demo · Resets on refresh</span>
          </div>
        </div>
      </header>); }
