import { ClipLoader } from "react-spinners";
import styles from "./Loader.module.css";

const Loader = ({ loading = true }) => {
  return (
    <div className={styles.loader}>
      <ClipLoader color="#36d7b7" loading={loading} size={60} />
    </div>
  );
};

export default Loader;
