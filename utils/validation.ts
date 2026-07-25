export interface FormData {
  name: string;
  classYear: string;
  phone: string;
  email: string;
}

export interface FormErrors {
  name?: string;
  classYear?: string;
  phone?: string;
  email?: string;
}

export const validateRegistrationForm = (data: FormData): FormErrors => {
  const errors: FormErrors = {};

  // Full Name: Required
  if (!data.name.trim()) {
    errors.name = 'Full Name is required';
  }

  // Class / Year: Required
  if (!data.classYear.trim()) {
    errors.classYear = 'Class / Year is required';
  }

  // Phone Number: Required, exactly 10 digits
  const phoneDigits = data.phone.trim().replace(/[\s-]/g, '');
  if (!phoneDigits) {
    errors.phone = 'Phone number is required';
  } else if (!/^\d{10}$/.test(phoneDigits)) {
    errors.phone = 'Phone number must be exactly 10 digits';
  }

  // College Email: Optional, if entered validate email format
  if (data.email.trim()) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email.trim())) {
      errors.email = 'Please enter a valid email address';
    }
  }

  return errors;
};
