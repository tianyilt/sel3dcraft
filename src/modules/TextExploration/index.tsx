import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Dispatch, RootState } from "../../store";
import styles from "./index.module.scss";
import WordCloudPage from "./WordCloudPage";

const TextExploration = () => {
  return (
    <div className={styles["image-selection-panel"]}>
      <div className={styles["title"]}>Text Exploration</div>
      <div className={styles["words-examples"]}>
        <WordCloudPage />
      </div>
    </div>
  );
};

export default TextExploration;
