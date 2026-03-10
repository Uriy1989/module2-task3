import { useState } from 'react';
import styles from './App.module.css';

export const ComponentСalculator = () => {
	const [operand1, setOperand1] = useState('0');
	const [operator, setOperator] = useState('');
	const [operand2, setOperand2] = useState('');

	const handleNum = (label) => {
		console.log(label);
		if (operator === '') {
			if (operand1 === '0') {
				setOperand1(label);
			} else {
				setOperand1(operand1 + label);
			}
		} else {
			if (operand2 === '0') {
				setOperand2(label);
			} else {
				setOperand2(operand2 + label);
			}
		}
	};

	const handlePus = () => {
		setOperator('+');
	};

	const handleMinus = () => {
		setOperator('-');
	};
	const handleEqual = () => {
		if (operand2 !== '') {
			switch (operator) {
				case '+': {
					setOperand1(Number(operand1) + Number(operand2));
					break;
				}
				case '-': {
					setOperand1(Number(operand1) - Number(operand2));
					break;
				}
				default:
			}
			setOperator('');
			setOperand2('');
		}
	};

	const handleClear = () => {
		setOperand1('0');
		setOperator('');
		setOperand2('');
	};

	const button = [
		{ label: '1', group: 'num', handler: handleNum },
		{ label: '2', group: 'num', handler: handleNum },
		{ label: '3', group: 'num', handler: handleNum },
		{ label: '4', group: 'num', handler: handleNum },
		{ label: '5', group: 'num', handler: handleNum },
		{ label: '6', group: 'num', handler: handleNum },
		{ label: '7', group: 'num', handler: handleNum },
		{ label: '8', group: 'num', handler: handleNum },
		{ label: '9', group: 'num', handler: handleNum },
		{ label: '0', group: 'num', handler: handleNum },
		{ label: '+', group: 'action', handler: handlePus },
		{ label: '-', group: 'action', handler: handleMinus },
		{ label: '=', group: 'action', handler: handleEqual },
		{ label: 'C', group: 'action', handler: handleClear },
	];

	const onClickNum = () => {
		return button.map(({ label, group, handler }) =>
			group === 'num' ? (
				<button
					key={label}
					className={styles.button}
					onClick={() => handler(label)}
				>
					{label}
				</button>
			) : null,
		);
	};

	const onClickAction = () => {
		return button.map(({ label, group, handler }) =>
			group === 'action' ? (
				<button
					key={label}
					className={styles.button}
					onClick={() => handler(label)}
				>
					{label}
				</button>
			) : null,
		);
	};

	return (
		<>
			<div className={styles['page-heading']}>
				<div className={styles.display}>
					{operand1 + operator + operand2}
				</div>
			</div>

			<div className={styles.buttonsContainer}>
				<div className={styles.buttons}>
					<div className={styles.buttonsGroupNum}>{onClickNum()}</div>
					<div className={styles.buttonsGroupAction}>
						{onClickAction()}
					</div>
				</div>
			</div>
		</>
	);
};
