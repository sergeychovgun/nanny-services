import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import toast from 'react-hot-toast';
import { appointmentSchema } from '../../schemas';
import Field from '../Field/Field';
import TimePicker from '../TimePicker/TimePicker';
import css from './AppointmentForm.module.css';

const AppointmentForm = ({ nanny, onSuccess }) => {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(appointmentSchema),
    defaultValues: {
      address: '',
      phone: '',
      childAge: '',
      time: '',
      email: '',
      parentName: '',
      comment: '',
    },
  });

  const onSubmit = async () => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    toast.success(`Your request to ${nanny.name} has been sent`);
    onSuccess();
  };

  return (
    <div>
      <h2 className={css.title}>Make an appointment with a babysitter</h2>
      <p className={css.text}>
        Arranging a meeting with a caregiver for your child is the first step to
        creating a safe and comfortable environment. Fill out the form below so
        we can match you with the perfect care partner.
      </p>
      <div className={css.nanny}>
        <img
          className={css.avatar}
          src={nanny.avatar_url}
          alt=""
          width="44"
          height="44"
        />
        <div>
          <p className={css.caption}>Your nanny</p>
          <p className={css.name}>{nanny.name}</p>
        </div>
      </div>
      <form className={css.form} onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className={css.row}>
          <Field
            label="Address"
            name="address"
            register={register}
            error={errors.address}
            autoComplete="street-address"
          />
          <Field
            label="Phone"
            name="phone"
            type="tel"
            placeholder="+380"
            register={register}
            error={errors.phone}
            autoComplete="tel"
          />
        </div>
        <div className={css.row}>
          <Field
            label="Child's age"
            name="childAge"
            type="number"
            min="0"
            max="17"
            register={register}
            error={errors.childAge}
          />
          <Controller
            name="time"
            control={control}
            render={({ field }) => (
              <TimePicker
                value={field.value}
                onChange={field.onChange}
                error={errors.time}
              />
            )}
          />
        </div>
        <Field
          label="Email"
          name="email"
          type="email"
          register={register}
          error={errors.email}
          autoComplete="email"
        />
        <Field
          label="Father's or mother's name"
          name="parentName"
          register={register}
          error={errors.parentName}
          autoComplete="name"
        />
        <Field
          label="Comment"
          name="comment"
          as="textarea"
          register={register}
          error={errors.comment}
        />
        <button type="submit" className={css.submit} disabled={isSubmitting}>
          Send
        </button>
      </form>
    </div>
  );
};

export default AppointmentForm;
