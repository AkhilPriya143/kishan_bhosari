import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import Input from '../utils/Input';
import styles from '../css/login.module.css';

export default function Login() {
  const navigate = useNavigate();

  const [errorEmail, setErrorEmail] = useState('');
  const [errorPassword, setErrorPassword] = useState('');

  function loginHandler(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const payload = {
      email: formData.get('email') as string,
      password: formData.get('password') as string,
    };

    let isValid = true;

    setErrorEmail('');
    setErrorPassword('');

    if (!payload.email) {
      setErrorEmail('This field is mandatory');
      isValid = false;
    }

    if (!payload.password) {
      setErrorPassword('This field is mandatory');
      isValid = false;
    }

    if (!isValid) return;

    navigate('/home');
  }

  function handleFocus() {
    setErrorEmail('');
    setErrorPassword('');
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <h4 className={styles.title}>Login</h4>

        <form onSubmit={loginHandler}>
          <Input
            id="email"
            label="Email"
            type="email"
            name="email"
            onFocus={handleFocus}
            required
          />
          {errorEmail && <div className={styles.error}>{errorEmail}</div>}

          <Input
            id="password"
            label="Password"
            type="password"
            name="password"
            onFocus={handleFocus}
            required
          />
          {errorPassword && <div className={styles.error}>{errorPassword}</div>}

          <button type="submit" className="btn btn-primary w-100 mt-3 py-2">
            Login
          </button>
        </form>
        <br />
        <div>
          <NavLink to="/signup">
            Don’t have an account yet? Sign up now.
          </NavLink>
        </div>
      </div>
    </div>
  );
}
