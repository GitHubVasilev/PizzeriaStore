import { forwardRef } from 'react';
import styles from './Input.module.css';
import type {InputProps} from './Input.props';
import cn from 'classnames';

const Input = forwardRef<HTMLInputElement, InputProps>(function Input({ className, isValid = true, ...props }, ref) {

	return (
		<input ref={ref} {...props} className={cn(className, styles.input, {
			[styles.invalid] : isValid
		})}/>
	);
});

export default Input;