import { useEffect, useState, useRef, useMemo, useCallback } from "react";
import styles from "./index.module.scss";
import * as d3 from "d3";
import { useDispatch, useSelector } from "react-redux";
import { Dispatch, RootState } from "../../store";
import { Checkbox, Rate } from "antd";
import type { CheckboxChangeEvent } from "antd/es/checkbox";
import { Spin } from "antd";
import SatelliteChart from "./SatelliteChart";
import cx from "classnames";
import { Image } from "antd";

const DefaultWidth = 800;
const DefaultHeight = 800;
const defaultK = 1.5;
const DEFAULT = d3.zoomIdentity.translate(0, 0).scale(1);

const ImageBrowser = () => {
  const $container = useRef<any>(null);
  const $images = useRef<SVGSVGElement>(null);
  const { updateState } = useDispatch<Dispatch>().parameter;
  const {
    userState,
    isShowOverlay,
    image_candidates,
    hoverWord,
    selectedImageId,
  } = useSelector((state: RootState) => {
    return state.parameter;
  });
  // const { image_candidates } = userState;
  // console.log(hoverWord);

  const [transform, setTransform] = useState<any>(DEFAULT);
  const [width, setWidth] = useState<number>(DefaultWidth);
  const [height, setHeight] = useState<number>(DefaultHeight);
  const [showImageTooltip, setShowImageTooltip] = useState<boolean>(false);
  const [imageTooltipTopPosition, setImageTooltipTopPosition] =
    useState<number>(0);
  const [imageTooltipLeftPosition, setImageTooltipLeftPosition] =
    useState<number>(0);
  const [currentImage, setCurrentImage] = useState<any>(); // hover

  const onMouseOver = useCallback((node: any) => {
    setShowImageTooltip(true);
    setImageTooltipLeftPosition(node.x);
    setImageTooltipTopPosition(node.y);
    setCurrentImage(node);
  }, []);
  const onMouseOut = useCallback(() => {
    setShowImageTooltip(false);
    // setCurrentImage(null);
  }, []);

  const onClick = useCallback((node: any) => {
    console.log("onclick", node);

    updateState({ selectedImageId: node.id });
  }, []);

  const range = useMemo(() => {
    let minX = Number.MAX_VALUE;
    let minY = Number.MAX_VALUE;
    let maxX = Number.MIN_VALUE;
    let maxY = Number.MIN_VALUE;

    image_candidates.forEach((node) => {
      minX = Math.min(minX, node.x);
      minY = Math.min(minY, node.y);
      maxX = Math.max(maxX, node.x);
      maxY = Math.max(maxY, node.y);
    });

    return {
      x: [minX, maxX],
      y: [minY, maxY],
    };
  }, [image_candidates]);

  const xScale = useMemo(() => {
    return transform.rescaleX(
      d3
        .scaleLinear()
        .domain(range.x)
        .range([0, width * defaultK ])
        .nice()
    );
  }, [range.x, transform]);

  const yScale = useMemo(() => {
    return transform.rescaleY(
      d3
        .scaleLinear()
        .domain(range.y)
        .range([0, height * defaultK ])
        .nice()
    );
  }, [range.y, transform]);

  const zoom = d3
    .zoom()
    .scaleExtent([0.1, 10])
    .translateExtent([
      [-width, -height],
      [width * 2, height * 2],
    ])
    .on("zoom", (e) => {
      setTransform(e.transform);
    })
    // .on("start", (e) => {
    //   // 设置缩放中心为鼠标位置
    //   const [ x, y] = d3.pointer(e, $container.current);
    //   zoom.translateTo(d3.select($container.current), x, y);
    // })
    ;

  useEffect(() => {
    //@ts-ignore
    let svg = d3.select($container.current);
    //@ts-ignore
    svg.call(zoom).transition().duration();
  }, [zoom]);

  useEffect(() => {
    const dom = document.querySelector("#image-browser");
    dom?.clientWidth && setWidth(dom?.clientWidth);
    dom?.clientHeight && setHeight(dom?.clientHeight);
    // console.log(dom?.clientWidth);
  }, []);

  return (
    <div className={styles["image-browser-panel"]} id="image-browser">
      {/* loading */}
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
      {/* tooltip */}
      <div
        className={styles["image-detail-info"]}
        style={{
          top: yScale(imageTooltipTopPosition) + 20 + "px",
          left: xScale(imageTooltipLeftPosition) + 20 + "px",
          display: showImageTooltip ? "block" : "none",
        }}
      >
        {currentImage && (
          <div className={styles["details-item"]}>
            <Image width={200} src={currentImage.image} />
            <div className={styles["details-item-prompt"]}>
              <div className={styles["details-item-prompt-title"]}>Prompt</div>
              <div className={styles["details-item-prompt-data"]}>
                {currentImage.prompt}
              </div>
            </div>
            <div className={styles["details-item-prompt"]}>
              <div className={styles["details-item-prompt-title"]}>
                3DF Score
              </div>
              <div className={styles["details-item-prompt-data"]}>
                {currentImage.ThreeD_suitable_score}
              </div>
            </div>
          </div>
        )}
      </div>
      {/* <SatelliteChart
        node={image_candidates[0]}
        x={xScale(image_candidates[0].x)}
        y={yScale(image_candidates[0].y)}
        transform={transform}
      /> */}
      <svg
        width={width}
        height={height}
        style={{
          maxWidth: "100%",
          height: "auto",
          overflow: "hidden",
          opacity: isShowOverlay ? "0" : "100%",
          outline: "none",
        }}
        ref={$container}
        // tabIndex={0}
        // viewBox={`0,0, ${width}, ${height}`}
      >
        {/* <g className="images" ref={$images}> */}
        {image_candidates.slice(0, 100).map((node, index) => {
          return (
            <SatelliteChart
              key={index}
              node={node}
              x={xScale(node.x)}
              y={yScale(node.y)}
              transform={transform}
              onMouseOver={onMouseOver}
              onMouseOut={onMouseOut}
              onClick={onClick}
            />
          );
        })}
        {/* </g> */}
      </svg>
    </div>
  );
};

export default ImageBrowser;
