import { forwardRef, InputHTMLAttributes, ReactNode } from "react";

interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  icon: ReactNode;
  error?: string;
  rightElement?: ReactNode;
}


export const InputField = forwardRef<HTMLInputElement, InputFieldProps>(
  ({ label, icon, error, rightElement, ...props }, ref) => {
    return (
      <label className="flex flex-col gap-2 group">
        <span className="text-gray-300 text-sm font-medium ml-1">
          {label}
        </span>

        <div className="relative flex items-center">
          <span className="absolute left-3.5 text-gray-400 group-focus-within:text-primary transition-colors">
            {icon}
          </span>

          <input
            ref={ref}
            {...props}
            className={`
              w-full bg-surface text-white border rounded-xl
              px-4 py-3.5 pl-11 pr-11 outline-none
              transition-all placeholder:text-gray-500
              focus:border-primary focus:ring-1 focus:ring-primary
              ${error ? "border-red-500 focus:ring-red-500" : "border-border-color"}
            `}
          />
          {rightElement && (
            <span className="absolute right-3.5 text-gray-400 hover:text-white transition-colors">
              {rightElement}
            </span>
          )}
        </div>
        {error && (
          <span className="text-red-400 text-xs ml-1">
            {error}
          </span>
        )}
      </label>
    );
  }
);

InputField.displayName = "InputField";
