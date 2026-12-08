function Button({ onClick, disabled, children, className = "" }) {
  return (
    <button className={`button ${className}`} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}

export default Button;
