import { useState } from "react";
import { MockiOSHeader, ThreadComposer, MockiOSFooter } from "../../components";
import styles from "./TweetComposerLayout.module.scss";

const TweetComposerLayout = () => {
  const [tweetThread, setTweetThread] = useState(["", ""]);

  const onTweetThreadEdit = (tweetIndex, tweetNewValue) => {
    console.log("tweetIndex", tweetIndex);
    console.log("tweetNewValue", tweetNewValue);
    let clonedTweetThread = [...tweetThread];
    clonedTweetThread[tweetIndex] = tweetNewValue;
    setTweetThread(clonedTweetThread);
  };

  return (
    <main className={styles.main}>
      <MockiOSHeader />
      <ThreadComposer
        tweetThread={tweetThread}
        onTweetThreadEdit={onTweetThreadEdit}
      />
      <MockiOSFooter />
    </main>
  );
};

export default TweetComposerLayout;
