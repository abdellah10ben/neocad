const monthsOfYear = [
  "Janvier",
  "Février",
  "Mars",
  "Avril",
  "Mai",
  "Juin",
  "Juillet",
  "Août",
  "Septembre",
  "Octobre",
  "Novembre",
  "Décembre",
];

//return a random number between 0 and max
export function getRandomNumber(max) {
  return Math.floor(Math.random() * max);
}

// return the last 5 months in an array based on today's month
export function getLastMonths() {
  const today = new Date();
  const thisMonth = today.getMonth();
  let res = [];
  if (thisMonth === 0) {
    return monthsOfYear.slice(7);
  } else if (thisMonth <= 4) {
    res = monthsOfYear.slice(0, thisMonth);
    let a = monthsOfYear.slice(monthsOfYear.length - 5 + thisMonth);

    return a.concat(res);
  } else {
    return monthsOfYear.slice(thisMonth - 5, thisMonth);
  }
}

//fake data for charts
export function getData() {
  return [
    {
      id: 1,
      missionAccomplished: getRandomNumber(20),
      goal: getRandomNumber(20),
    },
    {
      id: 2,
      missionAccomplished: getRandomNumber(20),
      goal: getRandomNumber(20),
    },
    {
      id: 3,
      missionAccomplished: getRandomNumber(20),
      goal: getRandomNumber(20),
    },
    {
      id: 4,
      missionAccomplished: getRandomNumber(20),
      goal: getRandomNumber(20),
    },
    {
      id: 5,
      missionAccomplished: getRandomNumber(20),
      goal: getRandomNumber(20),
    },
    {
      id: 6,
      missionAccomplished: getRandomNumber(20) + 3,
      goal: getRandomNumber(20),
    },
  ];
}

export const pieData = [
  {
    id: 1,
    number: getRandomNumber(5) + 1,
    label: "VSO",
  },
  {
    id: 2,
    number: getRandomNumber(5) + 1,
    label: "VAO",
  },
  {
    id: 3,
    number: getRandomNumber(5) + 1,
    label: "VAR",
  },
  {
    id: 4,
    number: getRandomNumber(5) + 1,
    label: "REF",
  },
  {
    id: 5,
    number: getRandomNumber(5) + 1,
    label: "à envoyer",
  },
  {
    id: 6,
    number: getRandomNumber(5) + 1,
    label: "en attente de réponse",
  },
];

export const daysOfTheWeek = [
  "Lundi",
  "Mardi",
  "Mercredi",
  "Jeudi",
  "Vendredi",
];
