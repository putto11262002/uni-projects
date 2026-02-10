import React from "react";
import cn from "classnames";
interface TextareaProps {
  label?: string;
  value?: string;
  onChange?: React.ChangeEventHandler<HTMLTextAreaElement>; 
  helpText?: string;
  textareaProps?: React.TextareaHTMLAttributes<HTMLTextAreaElement>;
}

const Textarea: React.FC<TextareaProps> = ({
  label,
  value,
  onChange,
  helpText,
  textareaProps,
}) => {
  return (
    <div className="form-control">
      <label className="label">{label}</label>
      <textarea
        value={value}
        onChange={onChange}
        {...textareaProps}
        className={cn("textarea textarea-bordered", textareaProps?.className)}
      />
      {helpText && <label className="label text-xs">{helpText}</label>}
    </div>
  );
};

export default Textarea;
