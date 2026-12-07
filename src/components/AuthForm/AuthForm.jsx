import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import { getAuthErrorMessage } from '../../firebase/auth';
import { loginSchema, registerSchema } from '../../schemas';
import Field from '../Field/Field';
import { EyeIcon, EyeOffIcon } from '../Icons/Icons';
import css from './AuthForm.module.css';

const CONFIG = {
  login: {
    title: 'Log In',
    text: 'Welcome back! Please enter your credentials to access your account and continue your babysitter search.',
    submit: 'Log In',
    schema: loginSchema,
    defaults: { email: '', password: '' },
  },
  register: {
    title: 'Registration',
    text: 'Thank you for your interest in our platform! In order to register, we need some information. Please provide us with the following information.',
    submit: 'Sign Up',
    schema: registerSchema,
    defaults: { name: '', email: '', password: '' },
  },
};

const AuthForm = ({ mode, onSuccess }) => {
  const { login, register: registerAccount } = useAuth();
  const { title, text, submit, schema, defaults } = CONFIG[mode];
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: yupResolver(schema), defaultValues: defaults });

  const onSubmit = async (values) => {
    try {
      if (mode === 'login') {
        await login(values);
      } else {
        await registerAccount(values);
      }
      onSuccess();
    } catch (error) {
      toast.error(getAuthErrorMessage(error));
    }
  };

  return (
    <div>
      <h2 className={css.title}>{title}</h2>
      <p className={css.text}>{text}</p>
      <form className={css.form} onSubmit={handleSubmit(onSubmit)} noValidate>
        {mode === 'register' && (
          <Field
            label="Name"
            name="name"
            register={register}
            error={errors.name}
            autoComplete="name"
          />
        )}
        <Field
          label="Email"
          name="email"
          type="email"
          register={register}
          error={errors.email}
          autoComplete="email"
        />
        <Field
          label="Password"
          name="password"
          type={isPasswordVisible ? 'text' : 'password'}
          register={register}
          error={errors.password}
          autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
          trailing={
            <button
              type="button"
              className={css.eye}
              onClick={() => setIsPasswordVisible((visible) => !visible)}
              aria-label={isPasswordVisible ? 'Hide password' : 'Show password'}
            >
              {isPasswordVisible ? <EyeIcon /> : <EyeOffIcon />}
            </button>
          }
        />
        <button type="submit" className={css.submit} disabled={isSubmitting}>
          {submit}
        </button>
      </form>
    </div>
  );
};

export default AuthForm;
