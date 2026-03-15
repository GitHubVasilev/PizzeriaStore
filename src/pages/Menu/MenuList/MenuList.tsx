import ProductCard from '../../../components/ProductCard/ProductCard';
import styles from './MenuList.module.css';
import type { MenuListProps } from './MenuLIst.props';
import cn from 'classnames';


export function MenuList({products} : MenuListProps) {
	return <div className={cn(styles.wrapper)}> {products.map(p => (
		<ProductCard id={p.id}
			name={p.name}
			image={p.image} 
			description={p.ingredients.join(', ')}
			price={p.price} 
			rating={p.rating}/>
	))}
	</div>;
}