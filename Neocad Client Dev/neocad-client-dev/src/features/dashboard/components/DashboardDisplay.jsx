import { useEffect, useState } from "react";
import { useCurrentProjectState } from "../../../store/currentProjectStore";
import { getData, getLastMonths, pieData } from "../../../utils/chartData";
import { getNumberDaysUntilTheEnd, getNumberOfDaysFromStart } from "../../../utils/date";
import DashboardDisplayView from "./DashboardDisplay.View";

function DashboardDisplay() {
	const { currentProject } = useCurrentProjectState();
	const lastMonths = getLastMonths().concat(["À faire ce mois"]);
	const [data, setData] = useState(getData());
	const [counterDays, setCounterDays] = useState({
		labels: ["Jours passés", "Jours restants"].map((e) => e),
		datasets: [
			{
				label: "Nombre de jours",
				data: [
					getNumberOfDaysFromStart(currentProject?.start_date),
					getNumberDaysUntilTheEnd(currentProject?.end_date),
				].map((e) => e),
				backgroundColor: ["#19FAF4", "#FFF"],
				borderColor: "lightgrey",
			},
		],
	});
	const [mixedChartData, setMixedChartData] = useState({
		labels: lastMonths.map((e) => e),
		datasets: [
			{
				label: "Nombre de missions",
				data: data.map((e) => e.missionAccomplished),
				backgroundColor: ["#0064C7", "#4A6F94", "#19FAF4", "#CAA1B2", "#FB7958", "#C70C00"],
				borderColor: "#FFFFFF",
				order: 2,
			},
			{
				label: "Objectif",
				data: data.map((e) => e.goal),
				type: "line",
				order: 1,
				backgroundColor: "black",
			},
		],
	});
	const [pieDataChart, setPieDataChart] = useState({
		labels: pieData.map((e) => e.label),
		datasets: [
			{
				label: "Nombre de missions",
				data: pieData.map((e) => e.number),
				backgroundColor: ["#0064C7", "#4A6F94", "#19FAF4", "#CAA1B2", "#FB7958", "#C70C00"],
				borderColor: "#FFFFFF",
			},
		],
	});
	const [ganttData, setGanttData] = useState({
		labels: ["CLO", "CVC", "ESM", "CFF"],
		datasets: [
			{
				label: "durée",
				data: [
					["2022-02-15", "2022-02-17"],
					["2022-02-13", "2022-02-15"],
					["2022-02-14", "2022-02-17"],
					["2022-02-13", "2022-02-17"],
				],
				backgroundColor: ["#4A6F94", "#19FAF4", "#CAA1B2", "#FB7958"],
				borderColor: "#FFFFFF",
				barPercentage: 0.5,
			},
		],
	});

	useEffect(() => {
		setCounterDays({
			labels: ["Jours passés", "Jours restants"].map((e) => e),
			datasets: [
				{
					label: "Nombre de jours",
					data: [
						getNumberOfDaysFromStart(currentProject?.start_date),
						getNumberDaysUntilTheEnd(currentProject?.end_date),
					].map((e) => e),
					backgroundColor: ["#0DFD6D", "#FFF"],
					borderColor: "lightgrey",
				},
			],
		});
		setData(getData());
	}, [currentProject]);

	return (
		<DashboardDisplayView
			counterDays={counterDays}
			mixedChartData={mixedChartData}
			pieData={pieDataChart}
			ganttData={ganttData}
		/>
	);
}

export default DashboardDisplay;
