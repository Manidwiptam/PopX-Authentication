import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import InputField from '../components/InputField';
import { useAuth } from '../context/AuthContext';
import styles from './Register.module.css';

const initialData = {
  fullName: '',
  phoneNumber: '',
  email: '',
  password: '',
  companyName: '',
  isAgency: 'yes',
  gender: ''
};

const initialErrors = {
  fullName: '',
  phoneNumber: '',
  email: '',
  password: '',
  companyName: '',
  form: ''
};

function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [formData, setFormData] = useState(initialData);
  const [errors, setErrors] = useState(initialErrors);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '', form: '' }));
  };

  const validate = () => {
    const nextErrors = { ...initialErrors };
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^\+?[0-9\s-]{10,15}$/;

    if (!formData.fullName.trim()) {
      nextErrors.fullName = 'Full name is required.';
    }

    if (!formData.phoneNumber.trim()) {
      nextErrors.phoneNumber = 'Phone number is required.';
    } else if (!phonePattern.test(formData.phoneNumber.trim())) {
      nextErrors.phoneNumber = 'Please enter a valid phone number.';
    }

    if (!formData.email.trim()) {
      nextErrors.email = 'Email address is required.';
    } else if (!emailPattern.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.password.trim()) {
      nextErrors.password = 'Password is required.';
    } else if (formData.password.trim().length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.';
    }

    if (!formData.companyName.trim()) {
      nextErrors.companyName = 'Company name is required.';
    }

    if (!formData.gender) {
      nextErrors.form = 'Please select your gender.';
    }

    setErrors(nextErrors);
    return Object.values(nextErrors).every((value) => value === '');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    try {
      await register({
        fullName: formData.fullName.trim(),
        phoneNumber: formData.phoneNumber.trim(),
        email: formData.email.trim(),
        password: formData.password,
        companyName: formData.companyName.trim(),
          isAgency: formData.isAgency === 'yes',
          gender: formData.gender
      });
      navigate('/account', { replace: true });
    } catch (error) {
      setErrors((prev) => ({ ...prev, form: error.message }));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className={styles.page}>
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <div className={styles.formIntro}>
          <h1 className={styles.title}>Create your PopX account</h1>
        </div>

        <div className={styles.fields}>
          <InputField
            id="fullName"
            name="fullName"
            label="Full Name"
            placeholder="Marry Doe"
            value={formData.fullName}
            onChange={handleChange}
            error={errors.fullName}
            required
            autoComplete="name"
          />
          <InputField
            id="phoneNumber"
            name="phoneNumber"
            label="Phone number"
            placeholder="Marry Doe"
            value={formData.phoneNumber}
            onChange={handleChange}
            error={errors.phoneNumber}
            required
            autoComplete="tel"
          />
          <InputField
            id="email"
            name="email"
            label="Email address"
            placeholder="Marry Doe"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
            required
            autoComplete="email"
          />
          <InputField
            id="password"
            name="password"
            type="password"
            label="Password"
            placeholder="Marry Doe"
            value={formData.password}
            onChange={handleChange}
            error={errors.password}
            required
            autoComplete="new-password"
          />
          <InputField
            id="companyName"
            name="companyName"
            label="Company name"
            placeholder="Marry Doe"
            value={formData.companyName}
            onChange={handleChange}
            error={errors.companyName}
            required
            autoComplete="organization"
          />

          <fieldset className={styles.agencyFieldset}>
            <legend className={styles.legend}>
              Are you an Agency?<span className={styles.required}>*</span>
            </legend>
            <div className={styles.radioGroup}>
              <label className={styles.radioOption}>
                <input
                  type="radio"
                  name="isAgency"
                  value="yes"
                  checked={formData.isAgency === 'yes'}
                  onChange={handleChange}
                />
                <span className={styles.radioMark} />
                <span>Yes</span>
              </label>
              <label className={styles.radioOption}>
                <input
                  type="radio"
                  name="isAgency"
                  value="no"
                  checked={formData.isAgency === 'no'}
                  onChange={handleChange}
                />
                <span className={styles.radioMark} />
                <span>No</span>
              </label>
            </div>
          </fieldset>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="gender">
              Gender
              <span className={styles.required}>*</span>
            </label>
            <select
              id="gender"
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className={styles.select}
            >
              <option value="" disabled>
                Select Gender
              </option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>

          {errors.form ? <p className={styles.formError}>{errors.form}</p> : null}
        </div>

        <div className={styles.footer}>
          <Button type="submit" isLoading={isSubmitting}>
            Create Account
          </Button>
        </div>
      </form>
    </main>
  );
}

export default Register;

