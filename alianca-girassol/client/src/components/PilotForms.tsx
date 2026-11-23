import {
  useId,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
} from "react";

export function Field({
  label,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  const id = useId();
  return (
    <label htmlFor={id} className="ag-field">
      <span>
        {label}
        {props.required ? " *" : ""}
      </span>
      <input id={id} {...props} />
    </label>
  );
}
export function SelectField({
  label,
  options,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  options: string[];
}) {
  const id = useId();
  return (
    <label htmlFor={id} className="ag-field">
      <span>
        {label}
        {props.required ? " *" : ""}
      </span>
      <select id={id} {...props}>
        <option value="">Selecione</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
export function Tags({
  label,
  options,
  values,
  onChange,
}: {
  label: string;
  options: string[];
  values: string[];
  onChange: (values: string[]) => void;
}) {
  return (
    <fieldset className="space-y-3">
      <legend className="text-sm font-semibold text-slate-200">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={values.includes(option)}
            onClick={() =>
              onChange(
                values.includes(option)
                  ? values.filter((value) => value !== option)
                  : [...values, option],
              )
            }
            className={`rounded-xl border px-3 py-2.5 text-sm ${values.includes(option) ? "border-[#FFB020] bg-[#FFB020]/15 text-[#FFD287]" : "border-white/25 text-slate-300"}`}
          >
            {option}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
export function Consent({
  checked,
  onChange,
  children,
  required = false,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  children: ReactNode;
  required?: boolean;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-white/15 bg-white/5 p-4 text-sm leading-6 text-slate-200">
      <input
        type="checkbox"
        className="mt-1 h-5 w-5 shrink-0 accent-[#FFB020]"
        checked={checked}
        required={required}
        onChange={(event) => onChange(event.target.checked)}
      />
      <span>{children}</span>
    </label>
  );
}
export function errorMessage(failure: unknown) {
  return failure instanceof Error
    ? failure.message
    : "Não foi possível concluir. Tente novamente.";
}
