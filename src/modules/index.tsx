import React from "react";
import styles from "./index.module.scss";
import ParameterConfigration from "./ParameterConfigration";
import LocalExploration from "./LocalExploration";
import TextExploration from "./TextExploration";
import ImageBrowser from "./ImageBrowser";
import ParallelPanel from "./ParallelPanel";
import Reasons from "./Reasons";
import AttentionView from "./AttentionView";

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
      <div className={styles["left-side"]}>
        <section className={styles["model-input"]}>
          <ParameterConfigration />
        </section>
        <section className={styles["text-exp"]}>
          <TextExploration />
        </section>
      </div>

      <div className={styles["center"]}>
        <div className={styles["header"]}>
          <h2>Image Browser</h2>
          {/* <Switch
            checkedChildren="coordinate"
            unCheckedChildren="coordinate"
            defaultChecked
          /> */}
        </div>

        <div className={styles["wrapper"]}>
          <ImageBrowser />
          <div className={styles["bottom-panel"]}>
            <ParallelPanel />
          </div>
        </div>
      </div>

      <div className={styles["right-side"]}>
        <section className={styles["local-exp"]}>
          <LocalExploration />
        </section>
        <section className={styles["local-exp"]}>
          <Reasons />
        </section>
        <section className={styles["local-exp"]}>
          <AttentionView />
        </section>
      </div>
    </div>
  );
};
export default MainInterface;
