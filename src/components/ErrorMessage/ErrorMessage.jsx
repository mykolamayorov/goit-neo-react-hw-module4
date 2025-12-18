import styles from "./ErrorMessage.module.css";

const ErrorMessage = ({ message }) => {
  return (
    <div className={styles.error}>
      {message || "Something went wrong. Please try again."}
    </div>
  );
};

export default ErrorMessage;
