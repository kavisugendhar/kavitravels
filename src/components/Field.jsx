// label + control wrapper (.field)
export default function Field({ id, label, req = false, hint = null, children }) {
  return (
    <div className="field">
      {label && (
        <label htmlFor={id}>
          {label}
          {req && <> <span className="req">*</span></>}
        </label>
      )}
      {children}
      {hint && <div className="hint">{hint}</div>}
    </div>
  );
}
