import styles from "./MockiOSFooter.module.scss";
import stylesProgressCircle from "./MockiOSFooter.progressCircle.scss";
import StaticItem from "../StaticItem";

function randomIntFromInterval(min, max) {
  // min and max included
  return Math.floor(Math.random() * (max - min + 1) + min);
}

const MockiOSFooter = () => {
  const circleOnClick = (e) => {
    let root = document.documentElement;
    
    const circleValue = randomIntFromInterval(0, 180);
    root.style.setProperty(
      "--radial-circle-value",
      `rotate(${circleValue}deg)`
    );
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.tooltip}>
        Want to tell a longer story? Add another Tweet by hitting the plus.
      </div>
      <div className={styles.wrapper_reply}>
        <StaticItem src="./images/footer/globe" className={styles.globe} />
        <div className={styles.reply_copy}>Everyone can reply</div>
      </div>
      <div className={styles.wrapper_actions}>
        <StaticItem src="./images/footer/Icons" className={styles.icons} />
        <div className={styles.wrapper_circle_plus}>
          <div className={styles.wrapper_circle} onClick={circleOnClick}>
            <div className="circle_wrap">
              <div className="circle">
                <div className="mask full">
                  <div className="fill"></div>
                </div>
                <div className="mask half">
                  <div className="fill"></div>
                </div>
                <div className="inside_circle"> -10 </div>
              </div>
            </div>
          </div>
          <div className={styles.horizontal_line}></div>
          <div className={styles.wrapper_plus}>
            <StaticItem src="./images/footer/plus" className={styles.plus} />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default MockiOSFooter;
