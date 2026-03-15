import { useDispatch, useSelector } from 'react-redux';
import Headling from '../../components/Headling/Headling';
import type { AppDispath, RootState } from '../../store/store';
import CartItem from '../../components/CartItem/CartItem';
import { useEffect, useState } from 'react';
import type { Product } from '../../interfaces/product.interface';
import axios from 'axios';
import { PREFIX } from '../../helpers/API';
import styles from './Cart.module.css';
import Button from '../../components/Button/Button';
import { useNavigate } from 'react-router-dom';
import { cartActions } from '../../store/cart.slice';

const DELIVERY_FRR = 169;

export function Cart() {
	const [cartProducts, setCartProducts] = useState<Product[]>([]);
	const items = useSelector((s: RootState) => s.cart.items);
	const jwt = useSelector((s: RootState) => s.user.jwt);
	const dispatch = useDispatch<AppDispath>();
	const navigate = useNavigate();

	const total = items.reduce((sum, item) => {
		const product = cartProducts?.find(p => p.id === item.id);
		if (!product) {
			return sum + 0;
		}
		return sum + item.count * product.price;
	}, 0);

	const totalCount = items.reduce((sum, item) => sum + item.count, 0);

	const getItem = async (id: number) => {
		const { data } = await axios.get<Product>(`${PREFIX}/products/${id}`);
		return data;
	};

	const loadAllItems = async () => {
		const res = await Promise.all(items.map(i => getItem(i.id)));
		setCartProducts(res);
	};

	const checkout = async () => {
		const {data} = await axios.post(`${PREFIX}/order`, 
			{
				products: items
			},
			{
				headers: {
					'Authorization': `Bearer ${jwt}` 
				}
			});
		dispatch(cartActions.clean());
		navigate('/success');
	};

	useEffect(() => { loadAllItems(); }, [items]);

	return <>
		<Headling className={styles.headling}>Корзина</Headling>
		{items.map(i => {
			const product = cartProducts?.find(p => p.id === i.id);
			if (product){
				return <CartItem count={i.count} {...product}/>;
			}
		})}
		<div className={styles.line}>
			<div className={styles.text}>Итог</div>
			<div className={styles.price}>{total}&nbsp;<span>₽</span></div>
		</div>
		<hr className={styles.hr}/>
		<div className={styles.line}>
			<div className={styles.text}>Доставка</div>
			<div className={styles.price}>{DELIVERY_FRR}&nbsp;<span>₽</span></div>
		</div>
		<hr className={styles.hr}/>
		<div className={styles.line}>
			<div className={styles['text']}>Итог <span className={styles['total-count']}>({totalCount})</span></div>
			<div className={styles.price}>{total + DELIVERY_FRR}&nbsp;<span>₽</span></div>
		</div>
		<div className={styles.checkout}>
			<Button appearence='big' onClick={checkout}>оформить</Button>
		</div>
	</>;
}