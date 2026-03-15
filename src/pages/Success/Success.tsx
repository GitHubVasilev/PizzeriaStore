import { useNavigate } from 'react-router-dom';
import Button from '../../components/Button/Button';
import styles from './Success.module.css';

export function Success() {
	const navigate = useNavigate();

	return <div className={styles.success}>
		<img src="/pizza.png" alt="Изображение пиццы" />
		<div className={styles.text}>Ваш заказ оформлен!</div>
		<Button appearence='big' onClick={() => navigate('/')}>Создать новый</Button>
	</div>;
}