import styles from './Input.module.css'

const Input = ({
  className,
  type,
  placeholder,
  value,
  onChange,
  error,
  errorMessage,
  children,
  onClear,
}) => {
  return (
    <div className={styles.inputWrapper}>
      <input
        className={`${styles.input} ${className} ${error ? styles.error : ''}`}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
      {value && (
        <button className={styles.clearBtn} onClick={() => onClear(type)}>
          ✕
        </button>
      )}
      <span className={styles.errorText}>{error ? errorMessage : ''}</span>
    </div>
  )
}
export default Input
