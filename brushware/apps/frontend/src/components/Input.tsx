import React from 'react';
import cn from "classnames";

interface InputProps {
  label?: string;
  value?: string;
  onChange?: React.ChangeEventHandler<HTMLInputElement>; 
  helpText?: string;
  inputProps?: React.InputHTMLAttributes<HTMLInputElement>;
}

const Input: React.FC<InputProps> = ({ label, value, 
  onChange, helpText, inputProps,  }) => {
  return (
    <div className="form-control">
      <label className="label mt-0 pt-0">{label}</label>
      <input 
        type="text" 
        value={value}
        onChange={onChange}
        {...inputProps} 
        className={cn("input input-bordered", inputProps?.className)} 
      />
      {helpText && <label className="label text-xs text-error">{helpText}</label>}
    </div>
  );
};

export default Input