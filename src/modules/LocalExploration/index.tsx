import { ReactNode, useEffect, useState, useRef, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Dispatch, RootState } from "../../store";
import { message } from "antd";
import { CopyOutlined, HeartOutlined, HeartFilled } from "@ant-design/icons";
import styles from "./index.module.scss";
import { highlightText } from "../../function/highlightText";
import * as d3 from "d3";
import { imageDetailInfo } from "../../models/localExploration";

const LocalExploration = () => {
  return (
    <div className={styles["local-exploration-panel"]}>
      <div className={styles["title"]}>Local Exploration</div>
      <div className={styles["result-details"]}>
        <div className={styles["result-details-title"]}>Result Details</div>
        <div className={styles["result-details-area"]}></div>
      </div>
    </div>
  );
};
export default LocalExploration;
