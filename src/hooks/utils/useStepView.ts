import { ReactElement, useState } from 'react';

export function useStepView(steps: ReactElement[]) {
	const [stepIndex, setStepIndex] = useState(0);

	function nextStep() {
		setStepIndex((index) => {
			if (index >= steps.length - 1) {
				return index;
			}
			return index + 1;
		});
	}

	function backStep() {
		setStepIndex((index) => {
			if (index <= 0) {
				return index;
			}
			return index - 1;
		});
	}

	function goToStep(index: number) {
		setStepIndex(index);
	}
	function goToFirs() {
		setStepIndex(0);
	}

	return {
		stepIndex,
		step: steps[stepIndex],
		steps,
		isFirstStep: stepIndex !== 0,
		isLastStep: stepIndex === steps.length - 1,
		goToFirs,
		goToStep,
		nextStep,
		backStep,
	};
}
