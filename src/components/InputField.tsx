import React from 'react';

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export function InputField({
  label,
  id,
  error,
  className = '',
  ...props
}: InputFieldProps) {
  const fieldId = id || label.toLowerCase().replace(/\s+/g, '-');
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={fieldId}
        className="text-xs font-medium tracking-wide text-[#29221E]/80"
      >
        {label}
        {props.required && <span className="text-[#A66B43] ml-0.5">*</span>}
      </label>
      <input
        id={fieldId}
        className={`w-full rounded-xl border bg-[#FAF7F1] px-4 py-2.5 text-sm text-[#29221E] placeholder:text-[#29221E]/40 transition-colors focus:bg-white focus:border-[#70452F] focus:outline-none ${
          error ? 'border-red-600/70' : 'border-[#70452F]/20'
        } ${className}`}
        {...props}
      />
      {error && <span className="text-xs text-red-700">{error}</span>}
    </div>
  );
}

interface TextareaFieldProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

export function TextareaField({
  label,
  id,
  error,
  className = '',
  ...props
}: TextareaFieldProps) {
  const fieldId = id || label.toLowerCase().replace(/\s+/g, '-');
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={fieldId}
        className="text-xs font-medium tracking-wide text-[#29221E]/80"
      >
        {label}
        {props.required && <span className="text-[#A66B43] ml-0.5">*</span>}
      </label>
      <textarea
        id={fieldId}
        className={`w-full rounded-xl border bg-[#FAF7F1] px-4 py-3 text-sm text-[#29221E] placeholder:text-[#29221E]/40 transition-colors focus:bg-white focus:border-[#70452F] focus:outline-none resize-y ${
          error ? 'border-red-600/70' : 'border-[#70452F]/20'
        } ${className}`}
        {...props}
      />
      {error && <span className="text-xs text-red-700">{error}</span>}
    </div>
  );
}
