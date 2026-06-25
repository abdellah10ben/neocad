import Description from "../../../atoms/typographies/Description";
import ClassicContainer from "../../../../layouts/containers/ClassicContainer";
import ModeIcon from "@mui/icons-material/Mode";
import CardHeader from "../../../../layouts/containers/CardHeader";
import { Box } from "@mui/material";
import DefaultInfoInput from "../../../atoms/formFields/DefaultInfoInput";
import CancelIcon from "../../../atoms/icons/CancelIcon";
import ClassicIconButton from "../../../atoms/buttons/IconButton";
import TextButton from "../../../atoms/buttons/TextButton";

const DescriptionCardView = ({ state, onSubmit, register, handleSubmit, editMode, setEditMode, moreInfo }) => {
	return (
		<ClassicContainer variant="classic">
			<CardHeader
				title={"Description"}
				tools={
					<>
						{editMode ? (
							<TextButton type={"button"} onClick={handleSubmit(onSubmit)}>
								Valider
							</TextButton>
						) : (
							<Box />
						)}
						<ClassicIconButton
							icon={editMode ? <CancelIcon /> : <ModeIcon />}
							size={"medium"}
							type={"button"}
							onClick={() => setEditMode(!editMode)}
							variant={"contained"}
							focus={editMode}
						/>
					</>
				}
			/>
			<br />
			<Box sx={moreInfo ? styles.moreInfo : styles.singleInfo}>
				{editMode ? (
					<DefaultInfoInput
						register={register}
						name={"description"}
						defaultValue={state?.description}
						multiline
						fullwidth
					/>
				) : (
					<Description child={state?.description ? state.description : "Pas de description"} />
				)}
				{moreInfo ? <Description child={`Niveau: ${state.level?.name} - Zone: ${state.zone?.name}`} /> : null}
			</Box>
		</ClassicContainer>
	);
};

const styles = {
	singleInfo: {
		minWidth: "300px",
		minHeight: "150px",
		height: "100%",
		marginTop: "auto",
		display: "flex",
		justifyContent: "flex-start",
		flexDirection: "column",
		width: "100%",
	},
	moreInfo: {
		minWidth: "300px",
		minHeight: "150px",
		height: "100%",
		marginTop: "auto",
		display: "flex",
		justifyContent: "space-between",
		flexDirection: "column",
		width: "100%",
	},
};

export default DescriptionCardView;
