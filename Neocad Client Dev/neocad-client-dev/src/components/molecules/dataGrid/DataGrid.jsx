import { useState, useEffect } from "react";
import {
	DataGrid as DataGridView,
	GridToolbarContainer,
	GridToolbarExport,
	GridToolbarFilterButton,
	GridToolbarQuickFilter,
} from "@mui/x-data-grid";
import { getFormattedRows, getFormattedColumns } from "../../../utils/dataGridUtils";

const CustomToolbar = () => {
	return (
		<GridToolbarContainer>
			<GridToolbarFilterButton />
			<GridToolbarExport />
			<GridToolbarQuickFilter sx={{ marginLeft: "auto" }} inputProps={{ placeholder: "Rechercher..." }} />
		</GridToolbarContainer>
	);
};

const DataGrid = ({ dataList, module }) => {
	const [columnsToDisplay, setColumnsToDisplay] = useState([]);
	const [rowsToDisplay, setRowsToDisplay] = useState([]);

	useEffect(() => {
		setColumnsToDisplay(getFormattedColumns(dataList, module));
		setRowsToDisplay(getFormattedRows(dataList, module));
	}, [dataList, module]);

	return (
		<div style={styles.dataGridContainer}>
			<DataGridView rows={rowsToDisplay} columns={columnsToDisplay} slots={{ toolbar: CustomToolbar }} />
		</div>
	);
};

const styles = {
	dataGridContainer: {
		height: "100%",
		width: "100%",
		display: "flex",
		justifyContent: "center",
		flexDirection: "column",
	},
};

export default DataGrid;
