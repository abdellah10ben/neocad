import { colors } from "../style/colorsTags";
import { missionColors } from "../style/missionsColors";

// format user.access to create menu with the right modules
export function getModulesFromAccess(access) {
  let res = [];
  access.forEach((element) =>
    res.push({ name: element.name, value: element.name })
  );
  return res;
}

//truncate text to a given length
export function truncate(str, n) {
  return str.length > n ? str.slice(0, n - 1) + " [...]" : str;
}

// get elements that aren't referenced in an object
export function getNonParticipating(
  allParticipantsList,
  projectParticipantList
) {
  let res = [];
  allParticipantsList.forEach((element) => {
    if (projectParticipantList.map((e) => e._id).indexOf(element._id) === -1) {
      res.push(element);
    }
  });
  return res;
}

//give colors attributes to each element
export function getColorsForTags(list) {
  let res = [];
  for (let i = 0; i < list.length; i++) {
    if (!list[i].colors) {
      res.push({ ...list[i], colors: colors[i] });
    } else {
      res.push(list[i]);
    }
  }
  return res;
}

//get events list for scheduler from an array
export function getEvents(list) {
  const res = [];
  let colorIndex = 0;
  for (let i = 0; i < list.length; i++) {
    const obj = {
      event_id: list[i]._id,
      title: list[i].name,
      color: missionColors[colorIndex],
      start: new Date(list[i].start_date),
      end: new Date(list[i].end_date),
    };
    if (colorIndex < 8) {
      colorIndex++;
    } else {
      colorIndex = 0;
    }
    res.push(obj);
  }
  return res;
}

export function getCorrespondingColor(formTypes) {
  switch (formTypes) {
    case "textarea":
      return colors[0];
    case "checkbox":
      return colors[1];
    case "date":
      return colors[2];
    case "file":
      return colors[3];
    case "select":
      return colors[4];
    default:
      return colors[5];
  }
}
