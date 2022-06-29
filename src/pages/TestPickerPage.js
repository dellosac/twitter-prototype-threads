import * as React from "react";

import { TestOptionsList } from "../components";
import { Link } from "react-router-dom";
import TestPickerTransition from "../layouts/TestPickerLayout/TestPickerTransition";

import styles from "./TestPickerPage.module.scss";
import CONFIG from "../config";

const TestPickerPage = ({
  activeCharacterTriggerCount,
  onCharacterTriggerCountCallback,
  activeTriggerUX,
  onTriggerUXCallback
}) => {
  const onCharacterCountOptionSelectCallback = (option) => {
    if (typeof onCharacterTriggerCountCallback === "function") {
      onCharacterTriggerCountCallback(option);
    }
  };

  const onTriggerUXSelectCallback = (option) => {
    if (typeof onTriggerUXCallback === "function") {
      onTriggerUXCallback(option);
    }
  };

  console.log("activeCharacterTriggerCount", activeCharacterTriggerCount);

  const characterCountOptions = Object.keys(CONFIG.CHARACTER_COUNT_TRIGGERS);
  const triggerUXOptions = Object.keys(CONFIG.TRIGGER_UX);

  return (
    <React.Fragment>
      <TestPickerTransition entranceDelay={0.25}>
        <section className={styles.contentContainer}>
          <label className={`title4 ${styles.label}`}>Parameter A</label>
          <TestOptionsList
            actionOption={activeCharacterTriggerCount}
            options={characterCountOptions}
            onOptionSelectCallback={onCharacterCountOptionSelectCallback}
            letterMasks={['a', 'b', 'c']}
          />
        </section>
      </TestPickerTransition>
      <TestPickerTransition entranceDelay={0.4}>
        <section className={styles.contentContainer}>
          <label className={`title4 ${styles.label}`}>Parameter B</label>
          <TestOptionsList
            actionOption={activeTriggerUX}
            options={triggerUXOptions}
            onOptionSelectCallback={onTriggerUXSelectCallback}
            letterMasks={['y', 'z']}
          />
        </section>
      </TestPickerTransition>
      <TestPickerTransition entranceDelay={0.5}>
        <Link className={styles.submitLink} to="/">
          Submit Test Changes
        </Link>
      </TestPickerTransition>
    </React.Fragment>
  );
};

export default TestPickerPage;
