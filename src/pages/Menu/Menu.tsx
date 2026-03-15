import Headling from '../../components/Headling/Headling';
import Search from '../../components/Search/Search';

import styles from './Menu.module.css';
import type { Product } from '../../interfaces/product.interface';
import { useEffect, useState, type ChangeEvent } from 'react';
import axios, { AxiosError } from 'axios';
import cn from 'classnames';
import {PREFIX} from '../../helpers/API';
import { MenuList } from './MenuList/MenuList';

export function Menu() {
	const [products, setProducts] = useState<Product[]>([]);
	const [isLoading, setIsLoading] = useState<boolean>(false);
	const [error, setError] = useState<string | undefined>();
	const [searchInfo, setSearchInfo] = useState<string | undefined>();

	const getMenu = async (name: string) => {
		try{
			setIsLoading(true);
			const {data} = await axios.get<Product[]>(`${PREFIX}/products`, {
				params: {
					name
				}
			});
			setProducts(data);
			setIsLoading(false);
		}catch(e){
			console.error(e);
			setIsLoading(false);
			if (e instanceof AxiosError){
				setError(e.message);
			}
		    return;
		}
	};

	useEffect(() => { getMenu(searchInfo); }, [searchInfo]);

	const updateMenu = (e: ChangeEvent<HTMLInputElement>) => setSearchInfo(e.target.value);

	return <>
		<div className={cn(styles.head)}>
			<Headling>Меню</Headling>
			<Search placeholder='Введите блюдо или состав' onChange={updateMenu}/>
		</div>
		<div>
			{error && <>{error}</>}
			{!isLoading && products.length > 0 && <MenuList products={products}/>}
			{isLoading && <>Загружаем продукты...</>}
			{!isLoading && products.length === 0 && <>Не найдено блюд по запросу</>}
		</div>
	</>;
	
}

export default Menu;