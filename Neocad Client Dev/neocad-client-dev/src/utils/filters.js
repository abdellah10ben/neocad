import moment from "moment/moment";

//take a list and return a new list with the desired date filter (for the day, next seven days, next month or none)
export function getListFilteredByDate(filterDateNumber, list) {
	const today = Date.now();
	let res = [];
	if (filterDateNumber === 1) {
		return list;
	} else if (filterDateNumber === 2) {
		for (let i = 0; i < list.length; i++) {
			let start = new Date(list[i].start_date).setHours(0, 0, 0);
			let end = new Date(list[i].end_date).setHours(23, 59, 59);
			if (start < today && end > today) {
				res.push(list[i]);
			}
		}
		return res;
	} else if (filterDateNumber === 3) {
		function isThisWeek(list) {
			return (
				moment(list.start_date).isBetween(moment(), moment().add(1, "w")) ||
				moment(list.end_date).isBetween(moment(), moment().add(1, "w"))
			);
		}
		return list.filter(isThisWeek);
	} else if (filterDateNumber === 4) {
		function isThisMonth(list) {
			return (
				moment(list.start_date).isBetween(moment(), moment().add(1, "M")) ||
				moment(list.end_date).isBetween(moment(), moment().add(1, "M"))
			);
		}
		return list.filter(isThisMonth);
	} else {
		return [];
	}
}

//compare function to sort list by priority
export function compareNumbers(a, b) {
	if (a.priority_id?.position < b.priority_id?.position) {
		return -1;
	}
	if (a.priority_id?.position > b.priority_id?.position) {
		return 1;
	}
	return 0;
}
