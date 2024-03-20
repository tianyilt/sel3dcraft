import { useEffect, useState, useRef, useMemo, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Dispatch, RootState } from "../../store";
import styles from "./index.module.scss";
import { getAttentionData, getReasons } from "../../utils";
import * as d3 from "d3";

const DefaultWidth = 200;
const height = 300;
const imgWidth = 50;
const textWidth = 50;

const AttentionView = () => {
  const $container = useRef<any>(null);
  const [width, setWidth] = useState<number>(DefaultWidth);
  const [hoverItem, setHoverItem] = useState<any>();
  const { selectedImageId } = useSelector((state: RootState) => {
    return state.parameter;
  });
  const { texts, imgs, ranges, data } = getAttentionData();

  const y1 = useMemo(
    () => d3.scalePoint().domain(texts).range([0, height]).padding(0.5),
    [texts]
  );

  const y2 = useMemo(
    () =>
      d3
        .scalePoint()
        .domain(imgs)
        .range([0, height - imgWidth]),
    [imgs]
  );

  const lineWidth = useMemo(
    () =>
      d3
        .scaleLinear()
        .domain([Math.min(...ranges), Math.max(...ranges)])
        .range([1, 5]),

    [texts]
  );

  const colorScale = d3.scaleOrdinal(d3.schemeCategory10);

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

  return (
    <div className={styles["attention-panel"]}>
      <h2>Attention</h2>
      <div className={styles["result-details"]} id="attention-view">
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
            {texts.map((txt, index) => (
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
            {imgs.map((image, index) => (
              <image
                key={index}
                href={image}
                x={width - imgWidth}
                y={y2(image) ?? 0}
                width={imgWidth}
                height={imgWidth}
                // mask="url(#circle-mask2)"
                onMouseOver={() => onHover(image)}
                onMouseLeave={() => onHoverOut()}
              ></image>
            ))}
          </g>

          <g>
            {data.map((item: any, index: number) => (
              <line
                key={index}
                x1={textWidth}
                y1={y1(item[0])}
                x2={width - imgWidth - 10}
                y2={(y2(item[1]) ?? 0) + imgWidth * 0.5}
                stroke={colorScale(item[2])}
                strokeWidth={lineWidth(item[2])}
                opacity={
                  item[0] === hoverItem || item[1] === hoverItem || !hoverItem
                    ? 1
                    : 0
                }
              ></line>
            ))}
          </g>
        </svg>
      </div>
    </div>
  );
};

export default AttentionView;
