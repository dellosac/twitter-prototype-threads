import { useState } from "react";
import { MockiOSHeader, ThreadComposer, MockiOSFooter } from "../../components";
import styles from "./TweetComposerLayout.module.scss";

const TweetComposerLayout = () => {
  const [tweetThread, setTweetThread] = useState(["", ""]);
  const [activeTweetIndex, setActiveTweetIndex] = useState(0);

  const onTweetThreadEdit = (tweetIndex, tweetNewValue) => {
    console.log("tweetIndex", tweetIndex);
    console.log("tweetNewValue", tweetNewValue);
    let clonedTweetThread = [...tweetThread];
    clonedTweetThread[tweetIndex] = tweetNewValue;
    setTweetThread(clonedTweetThread);
  };

  const onTweetFocus = (index) => {
    setActiveTweetIndex(index);
  }

  console.log("active index", activeTweetIndex);

  return (
    <main className={styles.main}>
      <MockiOSHeader />
      <ThreadComposer
        tweetThread={tweetThread}
        onTweetThreadEdit={onTweetThreadEdit}
        onTweetFocus={onTweetFocus}
      />
      <MockiOSFooter activeTweetInThread={tweetThread[activeTweetIndex]} />
    </main>
  );
};

export default TweetComposerLayout;
