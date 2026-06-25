import { L10n } from "@syncfusion/ej2-base";
import {
	ColumnDirective,
	ColumnsDirective,
	GridComponent,
	Inject,
	Sort,
	Page,
	Selection,
	DetailRow,
	Filter,
	Edit,
	Toolbar,
	ExcelExport,
} from "@syncfusion/ej2-react-grids";
import { styled } from "@mui/material/styles";

import { getFormattedRows } from "../../../utils/dataGridUtils";
import SubRowTable from "./SubRowTable";
import ActionsMenu from "./ActionsMenu";
import GridFileLink from "./GridFileLink";

L10n.load({
	"fr-FR": {
		grid: {
			EmptyRecord: "Aucun fichier à afficher",
			Edit: "Modifier",
			Update: "Confirmer",
			Cancel: "Annuler",
			Delete: "Supprimer",
			Search: "Rechercher",
			EditOperationAlert: "Aucune ligne sélectionnée",
			DeleteOperationAlert: "Aucune ligne sélectionnée",
			FilterButton: "Filtrer",
			ClearButton: "Réinitialiser",
			StartsWith: "Commence par",
			EndsWith: "Finit par",
			Contains: "Contient",
			Equal: "Égal à",
			NotEqual: "Différent de",
			EnterValue: "Entrez une valeur",
		},
		pager: {
			pagerDropDown: "éléments par page",
			currentPageInfo: "pages {0} sur {1}",
			totalItemInfo: "({0} fichier)",
			totalItemsInfo: "({0} fichiers)",
		},
	},
});

const StyledGrid = styled(GridComponent)`
	&.e-grid {
		& .e-altrow {
			background-color: #f9f9f9;
		}
		& .e-headercell,
		& .e-rowcell {
			padding-inline: 8px;
		}
		& .e-gridheader .e-sortfilter .e-headercelldiv {
			padding-right: 0px;
		}
	}
`;

function FilesDataGrid({ dataList, handleRefreshData }) {
	// Grid settings
	let gridInstance;
	const dataSource = getFormattedRows(dataList, "files");
	const selectionSettings = { type: "Multiple", checkboxOnly: true };
	const pageSettings = { pageSize: 20, pageSizes: true };
	const filterSettings = { type: "Menu" };
	const editSettings = { allowEditing: true };
	const toolbarSettings = [
		"Edit",
		"Update",
		"Cancel",
		"Search",
		"CsvExport",
		{ text: "Rafraîchir", tooltipText: "Rafraîchir", prefixIcon: "e-refresh", id: "refresh" },
	];
	const searchSettings = {
		ignoreAccent: true,
		fields: ["name", "category", "level", "zone", "phase", "lot", "createdAt", "upload_by"],
	};

	const subRowTemplate = (data) => <SubRowTable data={data} />;
	const fileNameTemplate = (data) => <GridFileLink data={data} />;
	const actionsTemplate = (data) => <ActionsMenu data={data} />;

	const onToolBarClick = async (args) => {
		if (gridInstance) {
			if (args.item.id === "refresh") {
				return handleRefreshData();
			}
			if (args.item.prefixIcon === "e-csvexport") {
				try {
					gridInstance.showSpinner();
					await gridInstance.csvExport({
						fileName: "ged-files.csv",
						columns: [
							{ field: "id" },
							{ field: "name" },
							{ field: "category" },
							{ field: "level" },
							{ field: "zone" },
							{ field: "phase" },
							{ field: "lot" },
							{ field: "indice" },
							{ field: "emitter" },
							{ field: "createdAt" },
							{ field: "upload_by" },
						],
					});
				} catch (error) {
					console.error(error);
				} finally {
					gridInstance.hideSpinner();
				}
			}
		}
	};

	return (
		<>
			<StyledGrid
				dataSource={dataSource}
				ref={(g) => (gridInstance = g)}
				locale="fr-FR"
				selectionSettings={selectionSettings}
				detailTemplate={subRowTemplate}
				allowFiltering
				filterSettings={filterSettings}
				allowPaging
				pageSettings={pageSettings}
				editSettings={editSettings}
				toolbar={toolbarSettings}
				toolbarClick={onToolBarClick}
				searchSettings={searchSettings}
				allowSorting
				allowExcelExport
				height="100%"
				rowHeight={27}
				gridLines="Both">
				<ColumnsDirective>
					<ColumnDirective type="checkbox" width="35" allowFiltering={false} />
					<ColumnDirective field="id" allowFiltering={false} width="0" isPrimaryKey={true} allowEditing={false} />
					<ColumnDirective field="name" headerText="Nom du fichier" width="300" template={fileNameTemplate} />
					<ColumnDirective
						field="category"
						headerText="Catégorie"
						minWidth="90"
						width="100"
						textAlign="Center"
						headerTextAlign="Left"
					/>
					<ColumnDirective
						field="level"
						headerText="Niveau"
						minWidth="80"
						width="80"
						textAlign="Center"
						headerTextAlign="Left"
					/>
					<ColumnDirective
						field="zone"
						headerText="Zone"
						minWidth="70"
						width="80"
						textAlign="Center"
						headerTextAlign="Left"
					/>
					<ColumnDirective
						field="phase"
						headerText="Phase"
						minWidth="100"
						width="110"
						textAlign="Center"
						headerTextAlign="Left"
					/>
					<ColumnDirective
						field="lot"
						headerText="Lot"
						minWidth="70"
						width="80"
						textAlign="Center"
						headerTextAlign="Left"
					/>
					<ColumnDirective
						field="indice"
						headerText="Indice"
						minWidth="80"
						width="90"
						textAlign="Center"
						headerTextAlign="Left"
					/>
					<ColumnDirective
						field="emitter"
						headerText="Emitter"
						minWidth="90"
						width="100"
						textAlign="Center"
						headerTextAlign="Left"
					/>
					<ColumnDirective field="createdAt" headerText="Ajouté le" minWidth="130" width="130" headerTextAlign="Left" />
					<ColumnDirective
						field="upload_by"
						headerText="Ajouté par"
						minWidth="130"
						width="160"
						headerTextAlign="Left"
					/>
					<ColumnDirective
						field="actions"
						headerText="Actions"
						textAlign="Center"
						minWidth="70"
						width="70"
						template={actionsTemplate}
						allowEditing={false}
						allowFiltering={false}
						allowSorting={false}
					/>
				</ColumnsDirective>
				<Inject services={[Selection, DetailRow, Sort, Page, Filter, Edit, Toolbar, ExcelExport]} />
			</StyledGrid>
		</>
	);
}

export default FilesDataGrid;
