import { useEffect, useState, useRef, useMemo, useCallback } from "react";
import styles from "./index.module.scss";
import * as d3 from "d3";
import { useDispatch, useSelector } from "react-redux";
import { Dispatch, RootState } from "../../store";
import { Checkbox } from "antd";
import type { CheckboxChangeEvent } from "antd/es/checkbox";
import { imageData } from "../../models/imageBrowser";
import { Spin } from "antd";
import { getImageDetail } from "../../services";

const ImageBrowser = () => {
  return (
    <div className={styles["image-browser-panel"]}>
      <div className={styles["title"]}>
        <div className={styles["title-content"]}>Image Browser</div>
      </div>

      <div className={styles["image-browser-area"]}></div>
    </div>
  );
};

export default ImageBrowser;
