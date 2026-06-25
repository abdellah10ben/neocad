import { useState } from "react";

// function to handle multistep form navigation
export function useMultiStepForm(steps) {
	//hook to store the index of the current step
	const [currentStepIndex, setCurrentStepIndex] = useState(0);

	//function to go to the next step
	function next() {
		setCurrentStepIndex((i) => {
			if (i >= steps.length - 1) return i;
			return i + 1;
		});
	}

	//function to go back to the last step
	function back() {
		setCurrentStepIndex((i) => {
			if (i <= 0) return i;
			return i - 1;
		});
	}

	return {
		currentStepIndex,
		step: steps[currentStepIndex],
		steps,
		isFirstStep: currentStepIndex === 0,
		isLastStep: currentStepIndex === steps.length - 1,
		next,
		back,
	};
}

export function getAllowedTypeOfCompany(companyTypes) {
	return companyTypes.filter((el) => el.name !== "societe-mere");
}
