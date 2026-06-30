import type React from 'react';
import { cn } from '../../utils/helpers';

const controlBase =
  'w-full rounded-xl border th-input px-4 py-2.5 text-sm transition-all focus:outline-none focus:border-primary-500/40 focus:ring-1 focus:ring-primary-500/20';

interface TextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

/** Labeled text input using the theme-aware `th-input` token. */
export const TextField: React.FC<TextFieldProps> = ({ label, className, id, ...rest }) => {
  const inputId = id ?? rest.name;
  return (
    <div>
      {label && (
        <label htmlFor={inputId} className="th-body mb-1.5 block text-sm font-medium">
          {label}
        </label>
      )}
      <input id={inputId} className={cn(controlBase, className)} {...rest} />
    </div>
  );
};

interface SelectFieldProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
}

/** Labeled select using the theme-aware `th-input` token. */
export const SelectField: React.FC<SelectFieldProps> = ({
  label,
  className,
  id,
  children,
  ...rest
}) => {
  const selectId = id ?? rest.name;
  return (
    <div>
      {label && (
        <label htmlFor={selectId} className="th-body mb-1.5 block text-sm font-medium">
          {label}
        </label>
      )}
      <select id={selectId} className={cn(controlBase, 'cursor-pointer', className)} {...rest}>
        {children}
      </select>
    </div>
  );
};
