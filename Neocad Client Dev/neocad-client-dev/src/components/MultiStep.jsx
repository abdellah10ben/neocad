import { useState } from "react";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";

const steps = ["Adding name", "Verification", "Adding modules"];
const stepsContent = ["Adding name", "Verification", "Adding modules"];

function MultiStep() {
	const [activeStep, setActiveStep] = useState(0);
	return (
		<>
			<Stepper activeStep={0}>
				{steps.map((label, index) => {
					return (
						<Step key={label}>
							<StepLabel>{label}</StepLabel>
						</Step>
					);
				})}
			</Stepper>
			<p>{stepsContent[activeStep]}</p>
		</>
	);
}

export default MultiStep;
