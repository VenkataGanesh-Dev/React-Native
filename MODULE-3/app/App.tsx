import PartsOneToFour from "./PART-01-to-04/App";
import PartFive from "./PART-05/App";

// For each new exercise, add an import above and a matching entry here.
const exercises = new Map([
  ["PART-01-to-04", PartsOneToFour],
  ["PART-05", PartFive],
]);

// Keep Part 5 as the default when PowerShell hasn't selected an exercise.
const activePart = process.env.EXPO_PUBLIC_ACTIVE_PART || "PART-05";
const Exercise = exercises.get(activePart);

if (!Exercise) {
  throw new Error(
    `Unknown exercise "${activePart}". Choose one of ${[...exercises.keys()].join(", ")}.`,
  );
}

const ActiveApp = Exercise;
export default ActiveApp;
