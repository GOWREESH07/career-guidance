import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'secondary' | 'danger' | 'success' | 'warning' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  className?: string;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', loading, className = '', children, disabled, ...props }, ref) => {
    const v = {
      primary: 'btn btn-primary',
      outline: 'btn btn-outline',
      secondary: 'btn btn-secondary',
      danger: 'btn btn-danger',
      success: 'btn btn-success',
      warning: 'btn btn-warning',
      ghost: 'btn btn-ghost',
    }[variant];

    const s = {
      sm: 'btn-sm',
      md: 'btn-md',
      lg: 'btn-lg',
    }[size];

    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={`${v} ${s} ${className}`}
        {...props}
      >
        {loading && (
          <span className="spinner" aria-hidden="true" />
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
export { Button };
