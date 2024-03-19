import { useEffect, useState, useRef, useMemo, useCallback } from "react";
import styles from "./index.module.scss";
import * as d3 from "d3";
import { useDispatch, useSelector } from "react-redux";
import { Dispatch, RootState } from "../../store";
import { Checkbox, Rate } from "antd";
import type { CheckboxChangeEvent } from "antd/es/checkbox";
import { imageData } from "../../models/imageBrowser";
import { Spin } from "antd";
import { getImageDetail } from "../../services";

const width = 940;
const height = 500;
const DEFAULT = d3.zoomIdentity.translate(0, 0).scale(1);

const ImageBrowser = () => {
  const $container = useRef<SVGSVGElement>(null);
  const $images = useRef<SVGSVGElement>(null);
  const { updateState } = useDispatch<Dispatch>().parameter;
  const { userState, isShowOverlay, hoverWord, selectedImageId } = useSelector(
    (state: RootState) => {
      return state.parameter;
    }
  );
  const { image_candidates } = userState;

  const [transform, setTransform] = useState<any>(DEFAULT);
  const [showImageTooltip, setShowImageTooltip] = useState<boolean>(false);
  const [imageTooltipTopPosition, setImageTooltipTopPosition] =
    useState<number>(0);
  const [imageTooltipLeftPosition, setImageTooltipLeftPosition] =
    useState<number>(0);
  const [currentImage, setCurrentImage] = useState<any>(); // hover

  const range = useMemo(() => {
    let minX = Number.MAX_VALUE;
    let minY = Number.MAX_VALUE;
    let minLevel = Number.MAX_VALUE;
    let maxX = Number.MIN_VALUE;
    let maxY = Number.MIN_VALUE;
    let maxLevel = Number.MIN_VALUE;

    image_candidates.forEach((node) => {
      minX = Math.min(minX, node.x);
      minY = Math.min(minY, node.y);
      // if (imageLevel[Number(node.id)] !== -1)
      // minLevel = Math.min(minLevel, imageLevel[Number(node.id)]);
      maxX = Math.max(maxX, node.x);
      maxY = Math.max(maxY, node.y);
      // if (imageLevel[Number(node.id)] !== -1)
      //   maxLevel = Math.max(maxLevel, imageLevel[Number(node.id)]);
    });

    return {
      x: [minX, maxX],
      y: [minY, maxY],
      level: [minLevel, maxLevel],
    };
  }, [image_candidates]);

  const xScale = useMemo(() => {
    return transform.rescaleX(
      d3
        .scaleLinear()
        .domain(range.x)
        .range([25, width - 25])
        .nice()
    );
  }, [range.x, transform]);

  const yScale = useMemo(() => {
    return transform.rescaleY(
      d3
        .scaleLinear()
        .domain(range.y)
        .range([25, height - 25])
        .nice()
    );
  }, [range.y, transform]);

  const zoom = d3
    .zoom()
    .scaleExtent([1, 10])
    .translateExtent([
      [0, 0],
      [width, height],
    ])
    .on("zoom", (e) => {
      setTransform(e.transform);
    });

  useEffect(() => {
    //@ts-ignore
    let svg = d3.select($container.current);
    //@ts-ignore
    svg.call(zoom).transition().duration();
  }, [zoom]);

  return (
    <div className={styles["image-browser-panel"]}>
      <div className={styles["title"]}>
        <div className={styles["title-content"]}>Image Browser</div>
      </div>

      <div className={styles["image-browser-area"]}>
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
            top: yScale(imageTooltipTopPosition) + 50 + "px",
            left: xScale(imageTooltipLeftPosition) + 50 + "px",
            display: showImageTooltip ? "block" : "none",
          }}
        >
          {currentImage && (
            <div className={styles["details-item"]}>
              <div className={styles["details-item-prompt"]}>
                <div className={styles["details-item-prompt-title"]}>
                  Prompt
                </div>
                <div className={styles["details-item-prompt-data"]}>
                  {currentImage.prompt}
                </div>
              </div>
              <div className={styles["details-item-prompt"]}>
                <div className={styles["details-item-prompt-title"]}>3DF Score</div>
                <div className={styles["details-item-prompt-data"]}>
                  <Rate disabled value={currentImage.score} />
                </div>
              </div>
            </div>
          )}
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
        >
          <g className="images" ref={$images}>
            {image_candidates.map((node, index) => {
              return (
                <g
                  transform={`translate(${xScale(node.x)}, ${yScale(node.y)})`}
                  key={index}
                  id={node.id}
                  onMouseOver={() => {
                    setShowImageTooltip(true);
                    setImageTooltipLeftPosition(node.x);
                    setImageTooltipTopPosition(node.y);
                    setCurrentImage(node);
                  }}
                  onMouseOut={() => {
                    setShowImageTooltip(false);
                    setCurrentImage(null);
                  }}
                  onClick={() => {
                    updateState({ selectedImageId: node.id });
                  }}
                >
                  <rect
                    width={100}
                    height={100}
                    transform={`translate(-25,-25)`}
                    style={{
                      display:
                        (hoverWord && node.prompt.search(hoverWord) !== -1) ||
                        (selectedImageId && selectedImageId === node.id)
                          ? "block"
                          : "none",
                      fill: "transparent",
                      strokeWidth: "3px",
                      stroke:
                        selectedImageId && selectedImageId === node.id
                          ? "red"
                          : "orange",

                      // fill:
                      //   satisfiedImage.includes(node.id) &&
                      //   selectedImageId.includes(node.id)
                      //     ? "red"
                      //     : imagetypeShow && node.type === "generate"
                      //     ? "blue"
                      //     : imagetypeShow && node.type === "search"
                      //     ? "green"
                      //     : "gray",
                      // fillOpacity:
                      //   satisfiedImage.includes(node.id) &&
                      //   range.level[1] - imageLevel[Number(node.id)] >
                      //     ((transform.k + 5) *
                      //       (range.level[1] - range.level[0])) /
                      //       9 +
                      //       range.level[0] +
                      //       10
                      //     ? 0.08
                      //     : 0,
                      // strokeWidth: textRelatedImages.includes(node.id)
                      //   ? "5px"
                      //   : "0px",
                    }}
                  ></rect>
                  <image
                    // href={"data:image/png;base64," + node.image}
                    href={node.image}
                    width={100}
                    height={100}
                    transform={`translate(-25,-25)`}
                    style={{
                      cursor: "pointer",
                      stroke: "#f00",
                      strokeWidth: 1,
                      // visibility:
                      //   satisfiedImage.includes(node.id) &&
                      //   range.level[1] - imageLevel[Number(node.id)] <=
                      //     ((transform.k + 5) *
                      //       (range.level[1] - range.level[0])) /
                      //       9 +
                      //       range.level[0] +
                      //       10
                      //     ? "visible"
                      //     : "hidden",
                      // filter:
                      //   satisfiedImage.includes(node.id) &&
                      //   selectedImageId.includes(node.id)
                      //     ? "drop-shadow(0px 0px 2px red)"
                      //     : imagetypeShow && node.type === "generate"
                      //     ? "drop-shadow(0px 0px 2px blue)"
                      //     : imagetypeShow && node.type === "search"
                      //     ? "drop-shadow(0px 0px 2px green)"
                      //     : "unset",
                    }}
                  ></image>
                </g>
              );
            })}
          </g>
        </svg>
      </div>
    </div>
  );
};

export default ImageBrowser;
