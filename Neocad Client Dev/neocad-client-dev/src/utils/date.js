import { format } from "date-fns";
import { fr } from "date-fns/locale";

//accept mongoose timestamps type, return a stringify date format dd/mm/yyyy
export function getDateFromTimeStamps(timestamp) {
  if (!timestamp) return null;
  return format(new Date(timestamp), "dd/MM/yyyy HH:mm", { locale: fr });
}

export function getHourFromTimestamp(timestamp) {
  if (!timestamp) return null;
  let splittedDate = timestamp.split("T");
  let hours = splittedDate[1].split(":");
  return hours[0] + "h" + hours[1];
}

//take the starting timestamp and the end timestamp and return true or false comparing to current time
export function isTodayBetweenTwoTimeStamps(start, end) {
  const startInMs = new Date(start);
  const endInMs = new Date(end);
  const todayInMs = Date.now();
  return startInMs < todayInMs && todayInMs < endInMs;
}

//format timestamps to be usable in datepicker
export function formatDateForDatePicker(timestamps) {
  if (!timestamps) return null;
  return timestamps.split("Z")[0];
}

//takes a timestamp and return the number of days between today and then
export function getNumberDaysUntilTheEnd(end) {
  const todayInMs = Date.now();
  const endInMs = new Date(end);
  const msTillThen = endInMs - todayInMs;
  return Math.ceil(msTillThen / 86400000);
}

//takes a timestamp for the start and return the number of days passed since
export function getNumberOfDaysFromStart(start) {
  const todayInMs = Date.now();
  const startInMs = new Date(start);
  const msTillThen = todayInMs - startInMs;
  return Math.floor(msTillThen / 86400000);
}

//return a string for a variant of color over delay, on time or urgent
//if it's in the last fifth of the allowed period it's considered urgent
export function getDelayColorOfTheTask(start, end) {
  const todayInMs = Date.now();
  const startInMs = new Date(start).getTime();
  const endInMs = new Date(end).getTime();
  if (todayInMs > endInMs) {
    return "late";
  }
  const urgentTimeFrame = (endInMs - startInMs) * 0.8;
  const beginningOfTheLastFifthOfTime = endInMs - urgentTimeFrame;
  if (endInMs < todayInMs && todayInMs < beginningOfTheLastFifthOfTime) {
    return "almostTime";
  } else {
    return "onTime";
  }
}

export function getFormattedNewDateForDatePickers(date) {
  const formattedDate = format(date, "yyyy-MM-dd");
  const formattedHour = format(date, "HH:mm");
  return formattedDate + "T" + formattedHour;
}
