import { useState, useRef, useLayoutEffect } from "react";
import { StaticItem } from "../../components";

import styles from "./ThreadComposer.module.scss";
const MIN_TEXTAREA_HEIGHT = 52;

const TweetComposer = ({
  tweetText,
  threadIndex,
  onTweetThreadEdit,
  onTweetFocus,
  isActive = false,
  lastTweet = false,
}) => {
  const tweetTextRef = useRef(null);
  const [tweetHeight, setTweetHeight] = useState(MIN_TEXTAREA_HEIGHT);

  // events
  const onTweetChange = (event) =>
    onTweetThreadEdit(threadIndex, event.target.value);

  const onTextAreaFocus = (e) => {
    onTweetFocus(threadIndex);
  };

  // effects
  useLayoutEffect(() => {
    // Reset height - important to shrink on delete
    tweetTextRef.current.style.height = "inherit";
    // Set height
    tweetTextRef.current.style.height = `${Math.max(
      tweetTextRef.current.scrollHeight,
      MIN_TEXTAREA_HEIGHT
    )}px`;
    setTweetHeight(tweetTextRef.current.scrollHeight);
  }, [tweetText]);

  // dynamic css classes
  let tweetWrapperClasses = [styles.tweetAvatarWrapper];

  if (lastTweet) {
    tweetWrapperClasses.push(styles.lastTweet);
  }

  if (tweetText.length) {
    tweetWrapperClasses.push(styles.hasCharacters);
  }

  let rootClasses = [styles.tweetComposer];

  if (isActive) {
    rootClasses.push(styles.isActive);
  }

  return (
    <section className={rootClasses.join(" ")}>
      <div className={tweetWrapperClasses.join(" ")}>
        <StaticItem
          className={styles.avatar}
          src={"./images/thread-composer/UserAvatar"}
        />
      </div>
      <textarea
        className={styles.tweetInput}
        onChange={onTweetChange}
        ref={tweetTextRef}
        style={{
          minHeight: MIN_TEXTAREA_HEIGHT,
          resize: "none",
        }}
        onFocus={onTextAreaFocus}
        value={tweetText}
        placeholder={"What's happening?"}
      />
    </section>
  );
};

const ThreadComposer = ({
  tweetThread,
  onTweetThreadEdit,
  onTweetFocus,
  activeTweetIndex,
}) => {
  const handleSubmit = (event) => {
    alert("tweet was submitted");
    event.preventDefault();
  };

  return (
    <form className={styles.contentWrapper} onSubmit={handleSubmit}>
      {tweetThread.map((tweetText, index) => {
        return (
          <TweetComposer
            key={`tweet-composer-${index}`}
            tweetText={tweetText}
            threadIndex={index}
            onTweetThreadEdit={onTweetThreadEdit}
            onTweetFocus={onTweetFocus}
            isActive={activeTweetIndex === index}
            lastTweet={index === tweetThread.length - 1}
          />
        );
      })}
    </form>
  );
};

export default ThreadComposer;
