export function filterMissions(missions, filters) {
	return missions.filter((mission) => {
		return (
			(!filters.name || mission.name.toLowerCase() === filters.name.toLowerCase()) &&
			(!filters.mission_category || mission.mission_category === filters.mission_category) &&
			(!filters.level || mission.level._id === filters.level) &&
			(!filters.zone || mission.zone._id === filters.zone)
		);
	});
}
