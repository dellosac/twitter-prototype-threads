import { useState } from "react";
import { MockiOSHeader, ThreadComposer } from "../../components";
import styles from "./TweetComposerLayout.module.scss";

const TweetComposerLayout = () => {
  const [tweetThread, setTweetThread] = useState(["", ""]);

  const onTweetThreadEdit = (tweetIndex, tweetNewValue) => {
    console.log("tweetIndex", tweetIndex);
    console.log("tweetNewValue", tweetNewValue);
    let clonedTweetThread = [...tweetThread];
    clonedTweetThread[tweetIndex] = tweetNewValue;

    setTweetThread(clonedTweetThread)
  };

  return (
    <main className={styles.main}>
      <MockiOSHeader />
      <ThreadComposer
        tweetThread={tweetThread}
        onTweetThreadEdit={onTweetThreadEdit}
      />
      <footer className={styles.footer}>Compose Toolbar</footer>
    </main>
  );
};

export default TweetComposerLayout;
