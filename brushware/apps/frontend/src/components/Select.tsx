import React from 'react';

interface SelectProps {
  label: string;
  helpText?: string;
  selectProp?: React.SelectHTMLAttributes<HTMLSelectElement>;
  options: {value: any, label: string}[]
}

const Select: React.FC<SelectProps> = ({ label, helpText, selectProp, options }) => {
  return (
    <div className="form-control">
      <label className="label mt-0 pt-0">{label}</label>
      <select className="select select-bordered" {...selectProp}>
      
        {
            options?.map(({value, label}, idx) =>  <option key={idx} value={value}>{label}</option>)
        }
      </select>
      {helpText && <label className="label text-xs">{helpText}</label>}
    </div>
  );
};

export default Select