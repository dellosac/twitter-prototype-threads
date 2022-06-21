import styles from "./MockiOSHeader.module.scss";

const MockiOSHeader = () => {
  return (
    <header className={styles.header}>
      <div className={styles.headerSections}>
        <button className={styles.cancelBtn}>Cancel</button>
      </div>
      <div className={styles.headerSections}>
        <a className={styles.draftsBtn}>Drafts</a>
        <button className={styles.tweetBtn}>Tweet</button>
      </div>
    </header>
  );
};

export default MockiOSHeader;
