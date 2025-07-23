interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  id: string; // necesario para asociar label con input
}

export function Input({ label, id, ...props }: InputProps) {
  return (
    <div className="input-wrapper">
      {label && <label htmlFor={id} className="auth-container__label">{label}</label>}
      <input
        id={id}
        {...props}
        className={`input ${props.className ?? ""}`}
      />
    </div>
  );
}