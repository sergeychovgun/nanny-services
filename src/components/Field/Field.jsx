import css from './Field.module.css';

const Field = ({
  label,
  placeholder,
  error,
  as: Tag = 'input',
  register,
  name,
  trailing,
  ...rest
}) => (
  <div className={css.field}>
    <div className={css.wrap}>
      <Tag
        className={`${css.control} ${error ? css.invalid : ''} ${trailing ? css.withTrailing : ''}`}
        aria-label={label}
        aria-invalid={Boolean(error)}
        placeholder={placeholder ?? label}
        {...register(name)}
        {...rest}
      />
      {trailing}
    </div>
    {error && (
      <span className={css.error} role="alert">
        {error.message}
      </span>
    )}
  </div>
);

export default Field;
