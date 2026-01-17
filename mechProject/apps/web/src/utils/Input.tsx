import { InputHTMLAttributes } from 'react';

type InputProps = {
  id: string;
  label?: string;
  required?: boolean;
  type?: string;
} & InputHTMLAttributes<HTMLInputElement>;

export default function Input({
  id,
  label,
  required,
  type,
  ...args
}: InputProps) {
  return (
    <>
      <div>
        {label && (
          <label htmlFor={id}>
            <b>{label}</b>
            {required && <span style={{ color: 'red' }}> *</span>}
          </label>
        )}
        <input
          type={type}
          className="form-control"
          id={id}
          {...args}
          style={{ width: '100%' }}
        />
      </div>
    </>
  );
}
