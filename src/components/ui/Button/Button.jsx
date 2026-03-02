import styles from './Button.module.css'

const Button = ({
  type,
  className,
  children,
  onClick,
  dataBsToggle,
  dataBsTarget,
}) => {
  return (
    <button
      className={`${styles.button} ${className}`}
      type={type}
      onClick={onClick}
      data-bs-toggle={dataBsToggle}
      data-bs-target={dataBsTarget}
    >
      {children}
    </button>
  )
}
export default Button
