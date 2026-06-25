import { Box, Grid } from "@mui/material";
import ClassicContainer from "../../../layouts/containers/ClassicContainer";
import BarChart from "../../../layouts/charts/BarChart";
import CounterChart from "../../../layouts/charts/CounterChart";
import GanttChart from "../../../layouts/charts/GanttChart";
import PieChart from "../../../layouts/charts/PieChart";
import ReminderNumbers from "../../../layouts/containers/ReminderNumbers";
import ChartContainer from "../../../layouts/containers/ChartContainer";

const DashboardDisplayView = ({ mixedChartData, counterDays, pieData, ganttData }) => {
	return (
		<Box sx={styles.gridContainer}>
			<Grid container columnSpacing={3} rowSpacing={3} sx={styles.gridContainer}>
				<Grid container item columnSpacing={3} rowSpacing={3}>
					<Grid item xs alignItems="center">
						<ClassicContainer variant="classic">
							<ReminderNumbers />
						</ClassicContainer>
					</Grid>
					<Grid item xs={6}>
						<ChartContainer
							title={"Missions réalisées vs objectifs"}
							chart={<BarChart chartData={mixedChartData} />}
							annotation={"* Données fictives"}
						/>
					</Grid>
				</Grid>
				<Grid container item columnSpacing={3} rowSpacing={3}>
					<Grid item xs={3} alignItems="center">
						<ChartContainer title={"Deadline"} chart={<CounterChart chartData={counterDays} textCircle={"+7j"} />} />
					</Grid>
					<Grid item xs={5} alignItems="center">
						<ChartContainer
							title={"Planning de la semaine"}
							chart={<GanttChart chartData={ganttData} />}
							annotation={"* Données fictives"}
						/>
					</Grid>
					<Grid item xs alignItems="center">
						<ChartContainer
							title={"Échanges contrôle qualité"}
							chart={<PieChart chartData={pieData} />}
							annotation={"* Données fictives"}
						/>
					</Grid>
				</Grid>
			</Grid>
		</Box>
	);
};

const styles = {
	gridContainer: {},
};

export default DashboardDisplayView;
