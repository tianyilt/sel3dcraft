import React from "react";
import ImageBrowser from "./ImageBrowser";
import styles from "./index.module.scss";
import ParameterConfigration from "./ParameterConfigration";
import { UserOutlined } from "@ant-design/icons";
import LocalExploration from "./LocalExploration";
import TextExploration from "./TextExploration";
import ImageBrowser2 from "./ImageBrowser2";
import ThreeDExploration from "./ThreeDExploration";

const MainInterface = () => {
  return (
    <div className={styles["page"]}>
      {/* <div className={styles["header"]}>
        <div className={styles["main-header"]}>PROMPT MAGICIAN</div>
        <div className={styles["header-content"]}>
          <div className={styles["header-content-text"]}>
            Interactive Prompt Engineering for Text-to-image Generation
          </div>

          <div className={styles["header-divider"]}></div>
          <div className={styles["header-content-icon"]}>
            <UserOutlined />
          </div>
        </div>
      </div> */}
      <div className={styles["wrapper"]}>
        <div className={styles["left-column"]}>
          <div className={styles["left-top"]}>
            <ParameterConfigration />
          </div>
          <div className={styles["left-bottom"]}>
            <TextExploration />
          </div>
        </div>
        <div className={styles["center-column"]}>
          <div className={styles["center-column-top"]}>
            {/* <ImageBrowser /> */}
            <ImageBrowser2 />
            <LocalExploration />
          </div>
          <div className={styles["center-column-bottom"]}>
            <ThreeDExploration />
          </div>
        </div>
      </div>
    </div>
  );
};
export default MainInterface;
