import styles from './CartItem.module.css';
import type { CartItemProps } from './CartItem.props';
import { cartActions } from '../../store/cart.slice';
import type { AppDispath } from '../../store/store';
import { useDispatch } from 'react-redux';

function CartItem(props: CartItemProps) {
	const dispatch = useDispatch<AppDispath>();

	const incCount = (e: React.MouseEvent<HTMLButtonElement>) => {
		e.preventDefault();
		dispatch(cartActions.add(props.id));
	}; 

	const deCount = (e: React.MouseEvent<HTMLButtonElement>) => {
		e.preventDefault();
		dispatch(cartActions.remove(props.id));
	}; 

	const removeItem = (e: React.MouseEvent<HTMLButtonElement>) =>{
		e.preventDefault();
		dispatch(cartActions.delete(props.id));
	};

	return (
		<div className={styles.item}>
			<div className={styles.image} style={{ backgroundImage: `url('${props.image}')` }}></div>
			<div className={styles.description}>
				<div className={styles.name}>{props.name}</div>
				<div className={styles.price}>{props.price}&nbsp;₽</div>
			</div>
			<div className={styles.actions}>
				<button className={styles.minus} onClick={deCount}>
					<img src="/minus-icon.svg" alt="Увеличить" />
				</button>
				<div className={styles.number}>{props.count}</div>
				<button className={styles.plus} onClick={incCount}>
					<img src="/plus-icon.svg" alt="Уменьшить" />
				</button>
				<button className={styles.remove} onClick={removeItem}>
					<img src="/delete-icon.svg" alt="Удалить" />
				</button>
			</div>
		</div>

	);
}

export default CartItem;