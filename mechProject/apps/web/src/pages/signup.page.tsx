import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '../utils/Input';
import styles from '../css/login.module.css';

export default function Signup() {
  const navigate = useNavigate();

  const [errors, setErrors] = useState({
    fullName: '',
    email: '',
    mobile: '',
  });

  function signupHandler(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const payload = {
      fullName: formData.get('fullName') as string,
      email: formData.get('email') as string,
      mobile: formData.get('mobile') as string,
    };

    const newErrors = {
      fullName: '',
      email: '',
      mobile: '',
    };

    let isValid = true;

    if (!payload.fullName) {
      newErrors.fullName = 'This field is mandatory';
      isValid = false;
    }

    if (!payload.email) {
      newErrors.email = 'This field is mandatory';
      isValid = false;
    }

    if (!payload.mobile) {
      newErrors.mobile = 'This field is mandatory';
      isValid = false;
    }

    setErrors(newErrors);

    if (!isValid) return;

    // After successful signup
    navigate('/login');
  }

  function handleFocus(field: keyof typeof errors) {
    setErrors((prev) => ({ ...prev, [field]: '' }));
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <h4 className={styles.title}>Sign Up</h4>

        <form onSubmit={signupHandler}>
          <Input
            id="fullName"
            label="Full Name"
            name="fullName"
            onFocus={() => handleFocus('fullName')}
            required
          />
          {errors.fullName && (
            <div className={styles.error}>{errors.fullName}</div>
          )}

          <Input
            id="email"
            label="Email"
            type="email"
            name="email"
            required
            onFocus={() => handleFocus('email')}
          />
          {errors.email && <div className={styles.error}>{errors.email}</div>}

          <Input
            id="mobile"
            label="Mobile Number"
            type="tel"
            name="mobile"
            onFocus={() => handleFocus('mobile')}
            required
          />
          {errors.mobile && <div className={styles.error}>{errors.mobile}</div>}

          <button type="submit" className="btn btn-primary w-100 mt-3 py-2">
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
}
