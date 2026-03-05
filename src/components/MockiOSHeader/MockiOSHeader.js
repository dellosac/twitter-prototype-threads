import styles from "./MockiOSHeader.module.scss";
import { Link } from "react-router-dom";

const MockiOSHeader = (props) => {
    return (
        <header className={styles.header}>
            <div className={styles.headerSections}>
                <Link className={styles.submitLink} to="/test/picker">
                    <button className={styles.cancelBtn}>Cancel</button>
                </Link>
            </div>
            <div className={styles.headerSections}>
                <a className={styles.draftsBtn}>Drafts</a>
                <button className={styles.tweetBtn}>
                    {props.props === true ? "Post all" : "Post"}
                </button>
            </div>
        </header>
    );
};

export default MockiOSHeader;
