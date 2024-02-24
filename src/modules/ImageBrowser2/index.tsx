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

const width = "100%";
const height = "100%";

const ImageBrowser = () => {
  const $container = useRef<SVGSVGElement>(null);

  const { imageArr, textArr, selectedImage, imageLevel, isShowOverlay } =
    useSelector((state: RootState) => {
      return state.imageBrowser;
    });

  return (
    <div className={styles["image-browser-panel"]}>
      <div className={styles["title"]}>
        <div className={styles["title-content"]}>Image Browser</div>
      </div>

      <div className={styles["image-browser-area"]}>
        <div
          className={styles["image-browser-overlay"]}
          style={{ display: isShowOverlay ? "block" : "none" }}
        >
          <Spin
            tip="loading..."
            size="large"
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%,-50%)",
              color: "rgb(119, 119, 119)",
            }}
          />
        </div>

        <svg
          style={{
            width: width,
            height: height,
            opacity: isShowOverlay ? "0" : "100%",
            outline: "none",
          }}
          ref={$container}
          tabIndex={0}
        ></svg>
      </div>
    </div>
  );
};

export default ImageBrowser;
