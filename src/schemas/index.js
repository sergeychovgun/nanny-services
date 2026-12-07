import * as yup from 'yup';

const email = yup
  .string()
  .trim()
  .required('Email is required')
  .email('Enter a valid email');

const password = yup
  .string()
  .required('Password is required')
  .min(6, 'Password must be at least 6 characters');

export const loginSchema = yup.object({ email, password });

export const registerSchema = yup.object({
  name: yup
    .string()
    .trim()
    .required('Name is required')
    .min(2, 'Name must be at least 2 characters')
    .max(32, 'Name must be at most 32 characters'),
  email,
  password,
});

export const appointmentSchema = yup.object({
  address: yup.string().trim().required('Address is required'),
  phone: yup
    .string()
    .trim()
    .required('Phone is required')
    .matches(/^\+?[0-9\s()-]{10,16}$/, 'Enter a valid phone number'),
  childAge: yup
    .number()
    .typeError("Child's age is required")
    .required("Child's age is required")
    .integer('Age must be a whole number')
    .min(0, 'Age must be 0 or more')
    .max(17, 'Age must be less than 18'),
  time: yup.string().required('Meeting time is required'),
  email,
  parentName: yup
    .string()
    .trim()
    .required("Parent's name is required")
    .min(2, 'Name must be at least 2 characters'),
  comment: yup
    .string()
    .trim()
    .required('Comment is required')
    .min(5, 'Comment must be at least 5 characters')
    .max(300, 'Comment must be at most 300 characters'),
});
