import { Link, useNavigate } from 'react-router-dom';
import Button from '../../components/Button/Button';
import Input from '../../components/Input/Input';
import Headling from '../../components/Headling/Headling';
import styles from './Login.module.css';
import { useEffect, type SubmitEvent } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispath, RootState } from '../../store/store';
import { login, userActions } from '../../store/user.slice';

export type LoginForm = {
	email: {
		value: string;
	};
	password: {
		value: string;
	};
}

export function Login() {
	const navigate = useNavigate();
	const dispatch = useDispatch<AppDispath>();
	const { jwt, loginErrorMessage: errorMessage }  = useSelector((s:RootState) => s.user);

	useEffect(() => {
		if(jwt) {
			navigate('/');
		}
	}, [jwt, navigate]);

	const submit = async (e: SubmitEvent) => {
		e.preventDefault();
		dispatch(userActions.clearLoginError());
		const target = e.target as typeof e.target & LoginForm;
		const { email, password } = target;
		await sendLogin(email.value, password.value);
	};
	
	const sendLogin = async (email: string, password: string)=> {
		dispatch(login({email, password}));
		//try{
		//	const { data } = await axios.post<LoginResponse>(`${PREFIX}/auth/login`, {
		//		email,
		//		password
		//	});
		//	dispatch(userActions.addJwt(data.access_token));
		//	navigate('/');
		//}catch(e){
		//	if (e instanceof AxiosError){
		//		console.log(e);
		//		setError(e.response?.data.message);
		//	}
		//}
	};

	return <div className={styles.login}>
		<Headling>Вход</Headling>
		{errorMessage && <div className={styles['error']}>{errorMessage}</div>}
		<form className={styles.form} onSubmit={submit}>
			<div className={styles.field}>
				<label htmlFor='email'>Ваш email</label>
				<Input id='email' placeholder='Email'></Input>
			</div>
			<div className={styles.field}>
				<label htmlFor='password'>Ваш пароль</label>
				<Input id='password' name='password' type='password' placeholder='Пароль'></Input>
			</div>
			<Button appearence="big">Вход</Button>
		</form>
		<div className={styles.links}>
			<div>Нет акканута?</div>
			<Link to="/auth/register">Зарегистрироваться</Link>
		</div>
	</div>;
}