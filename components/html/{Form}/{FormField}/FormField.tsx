"use client";

interface FormFieldProps {
  label: string;
  name: string;
  type?: string;
  value?: string;
  defaultValue?: string;
  required?: boolean;
  options?: string[];
  onChange?: (value: string) => void;
}

export default function FormField({
  label,
  name,
  type = "text",
  value,
  defaultValue,
  required,
  options,
  onChange,
}: FormFieldProps) {
  return (
    <div className="flex flex-col space-y-1 mb-4">
      <label className="text-sm font-medium">
        {label}
      </label>
      {type === "select" ? (
        <select
          name={name}
          value={value}
          defaultValue={defaultValue}
          required={required}
          className="border rounded p-2"
          onChange={(e) => onChange?.(e.target.value)}
        >
          {options?.map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
      ) : (
        <input
          name={name}
          type={type}
          value={value}
          defaultValue={defaultValue}
          required={required}
          autoComplete={"current-password"}
          className="border rounded p-2"
          onChange={(e) => onChange?.(e.target.value)}
        />
      )}
    </div>
  );
}
