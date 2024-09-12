import { useEffect, useState, useRef, useMemo, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Dispatch, RootState } from "../../store";
import styles from "./index.module.scss";
import * as d3 from "d3";
import useDataProcess from "../../models/useDataProcess";

const DefaultWidth = 200;
const height = 400;
const imgWidth = 50;
const textWidth = 100;
const colorLegend = `linear-gradient(to right, ${[...d3.schemeCategory10].join(
  ","
)});`;

const AttentionView = () => {
  const $container = useRef<any>(null);
  const [width, setWidth] = useState<number>(DefaultWidth);
  const [hoverItem, setHoverItem] = useState<any>();
  const [threshold, setThreshold] = useState<number>(0.5); // Slider state with default value at half (0.5)
  const { selectedImageId } = useSelector((state: RootState) => {
    return state.parameter;
  });
  const dataUtil = useDataProcess();
  const { texts, imgs, ranges = [], data } = dataUtil.getAttentionData(selectedImageId); // Provide a default empty array for ranges

  const y1 = useMemo(
    () =>
      texts && d3.scalePoint().domain(texts).range([0, height]).padding(0.5),
    [texts]
  );

  const y2 = useMemo(
    () =>
      imgs &&
      d3
        .scalePoint()
        .domain(imgs)
        .range([0, height - imgWidth]),
    [imgs]
  );

  const lineWidth = useMemo(
    () =>
      ranges.length > 0 &&
      d3
        .scaleLinear()
        .domain([Math.min(...ranges), Math.max(...ranges)])
        .range([1, 5]),

    [ranges]
  );

  // const colorScale = d3.scaleOrdinal(d3.schemeCategory10);
  const colorScale = d3.scaleOrdinal(["purple"]);

  const onHover = useCallback((item: any) => {
    setHoverItem(item);
  }, []);

  const onHoverOut = useCallback(() => {
    setHoverItem(undefined);
  }, []);

  useEffect(() => {
    const dom = document.querySelector("#attention-view");
    dom?.clientWidth && setWidth(dom?.clientWidth);
  }, []);

  // Slider change handler
  const handleSliderChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setThreshold(Number(event.target.value));
  };

  return (
    <div className={styles["attention-panel"]}>
      <h2>Attention</h2>

      {/* Updated Legend with Slider on Top */}
      <div className={styles["legend-wrap"]} style={{ position: "relative" }}>
        {/* Legend */}
        <div
          className={styles["legend"]}
          style={{
            background: `linear-gradient(to right, ${d3.interpolatePurples(0)}, ${d3.interpolatePurples(1)})`, // Smooth gradient
            height: "20px",
          }}
        ></div>

        {/* Slider positioned on top of legend */}
        <input
          type="range"
          min={ranges.length > 0 ? Math.min(...ranges).toFixed(2) : 0} // Handle undefined or empty ranges
          max={ranges.length > 0 ? Math.max(...ranges).toFixed(2) : 1} // Handle undefined or empty ranges
          step="0.01"
          value={threshold}
          onChange={handleSliderChange}
          style={{
            width: "100%",
            position: "absolute", // Absolute positioning
            top: "0",              // Align with the top of the legend
            left: "0",
            height: "20px",         // Match slider height with legend height
            zIndex: 2,              // Ensure slider is on top of the legend
            pointerEvents: "all",   // Allow interaction with slider
          }}
        />

        {/* Min/Max value labels */}
        {ranges.length > 0 && (
          <div className={styles["legend-label"]} style={{ display: "flex", justifyContent: "space-between", marginTop: "5px" }}>
            <span>{Math.min(...ranges).toFixed(2)}</span>
            <span>{Math.max(...ranges).toFixed(2)}</span>
          </div>
        )}
      </div>
      <div className={styles["result-details"]} id="attention-view">
        {data && (
          <svg
            width={width}
            height={height}
            style={{
              maxWidth: "100%",
              height: "auto",
              overflow: "hidden",
            }}
            ref={$container}
          >
            <g>
              {texts.map((txt: any, index: number) => (
                <text
                  key={index}
                  x="0"
                  y={y1(txt)}
                  dy="0.3em"
                  onMouseOver={() => onHover(txt)}
                  onMouseLeave={() => onHoverOut()}
                >
                  {txt}
                </text>
              ))}
            </g>
            <g>
              {imgs.map((image: any, index: number) => (
                <image
                  key={index}
                  href={image}
                  x={width - imgWidth}
                  y={y2(image) ?? 0}
                  width={imgWidth}
                  height={imgWidth}
                  onMouseOver={() => onHover(image)}
                  onMouseLeave={() => onHoverOut()}
                ></image>
              ))}
            </g>

            <g>
              {data
                .filter((item: any) => item[2] >= threshold) // Filter lines based on slider value
                .map((item: any, index: number) => (
                  <line
                    key={index}
                    x1={textWidth}
                    y1={y1(item[0])}
                    x2={width - imgWidth - 10}
                    y2={(y2(item[1]) ?? 0) + imgWidth * 0.5}
                    stroke={colorScale(item[2])}
                    strokeWidth={4}
                    opacity={
                      (item[0] === hoverItem ||
                      item[1] === hoverItem ||
                      !hoverItem
                        ? item[2]
                        : 0) * 0.7
                    }
                  ></line>
                ))}
            </g>
          </svg>
        )}
      </div>
    </div>
  );
};

export default AttentionView;
