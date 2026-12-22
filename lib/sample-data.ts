import type { Fleet } from "./fleet.ts";
import { sydneyDay } from "./fleet.ts";
export const sampleCars: { name: string; plate: string; photo: string; rental?: { renter: string; startedDaysAgo: number; dueInDays: number } }[] = [
  {
    "name": "Toyota Corolla",
    "plate": "EKT 42M",
    "photo": "0"
  },
  {
    "name": "Mazda CX-5",
    "plate": "FBR 18P",
    "photo": "1",
    "rental": {
      "renter": "Alex Chen",
      "startedDaysAgo": 1,
      "dueInDays": 2
    }
  },
  {
    "name": "Hyundai i30",
    "plate": "DJN 75L",
    "photo": "2"
  },
  {
    "name": "Toyota HiLux",
    "plate": "EWL 09K",
    "photo": "3",
    "rental": {
      "renter": "Sam Lee",
      "startedDaysAgo": 3,
      "dueInDays": 4
    }
  },
  {
    "name": "Kia Cerato",
    "plate": "FCA 63N",
    "photo": "4"
  },
  {
    "name": "Toyota RAV4",
    "plate": "DYP 26R",
    "photo": "5"
  }
];
export function createSampleFleet(now = Date.now()): Fleet {
const day=86400000;
return { sample: true, version: "new", history: [], cars: sampleCars.map((car,index) => ({ id: "sample"+index, name: car.name, plate: car.plate, photo: car.photo, rental: car.rental ? { renter: car.rental.renter, start: new Date(now-day*car.rental.startedDaysAgo).toISOString(), due: sydneyDay(now+day*car.rental.dueInDays) } : null })) };
}
