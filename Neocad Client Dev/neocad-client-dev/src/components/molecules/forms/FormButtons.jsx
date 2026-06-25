import TextButton from "../../atoms/buttons/TextButton";
import TwoButtonsHolder from "../../../layouts/containers/TwoButtonsHolder";

const FormButtons = ({ onClickReset, onClickSubmit, disabled }) => {
	return (
		<TwoButtonsHolder
			firstChild={
				<TextButton type="button" onClick={onClickReset}>
					Réinitialiser
				</TextButton>
			}
			secondChild={
				<TextButton type="button" onClick={onClickSubmit} disabled={disabled}>
					Valider
				</TextButton>
			}
		/>
	);
};

export default FormButtons;
