import { Box, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material";
import { styled } from "@mui/material/styles";
import GridFileLink from "./GridFileLink";

const StyledCell = styled(TableCell)`
	font-size: 12px;
`;

const StyledRow = styled(TableRow)`
	&:nth-of-type(odd) {
		background-color: #fbfbfb;
	}
	&:last-child td,
	&:last-child th {
		border-bottom: 0;
	}
`;

function SubRowTable({ data }) {
	if (data.versions.length < 1) return <Box paddingLeft={2}>Pas d'autres versions</Box>;

	return (
		<TableContainer>
			<Table size="small" stickyHeader>
				<TableHead>
					<TableRow>
						<StyledCell>Indice</StyledCell>
						<StyledCell>Nom du fichier</StyledCell>
						<StyledCell>Ajouté le</StyledCell>
						<StyledCell>Ajouté par</StyledCell>
					</TableRow>
				</TableHead>
				<TableBody>
					{data.versions.map((v) => (
						<StyledRow key={v.id}>
							<StyledCell>{v.indice}</StyledCell>
							<StyledCell>
								<GridFileLink data={v} />
							</StyledCell>
							<StyledCell>{v.createdAt}</StyledCell>
							<StyledCell>{v.upload_by}</StyledCell>
						</StyledRow>
					))}
				</TableBody>
			</Table>
		</TableContainer>
	);
}

export default SubRowTable;
