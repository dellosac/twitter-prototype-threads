import styles from "./MockiOSHeader.module.scss";

const MockiOSHeader = (props) => {
  return (
    <header className={styles.header}>
      <div className={styles.headerSections}>
        <button className={styles.cancelBtn}>Cancel</button>
      </div>
      <div className={styles.headerSections}>
        <a className={styles.draftsBtn}>Drafts</a>
        <button className={styles.tweetBtn}>
          { props.props === true ? "Tweet all" : "Tweet" }
        </button>
      </div>
    </header>
  );
};

export default MockiOSHeader;
