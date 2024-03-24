import { useEffect, useState, useRef, useMemo, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Dispatch, RootState } from "../../store";
import styles from "./index.module.scss";
import { getAttentionData, getReasons } from "../../utils";
import * as d3 from "d3";

const DefaultWidth = 200;
const height = 400;
const imgWidth = 50;
const textWidth = 100;
const colorLegend = `linear-gradient(to right, ${[...d3.schemeCategory10].join(
  ","
)});`;
console.log(colorLegend);
const AttentionView = () => {
  const $container = useRef<any>(null);
  const [width, setWidth] = useState<number>(DefaultWidth);
  const [hoverItem, setHoverItem] = useState<any>();
  const { selectedImageId } = useSelector((state: RootState) => {
    return state.parameter;
  });
  const { texts, imgs, ranges, data } = getAttentionData(selectedImageId);
  // const texts = attentionData?.texts;
  // const { texts, imgs, ranges, data } = attentionData;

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
      ranges &&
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
  const getCluster = (colors: string[]) => {
    console.log(`linear-gradient(to right, ${colors.join(",")});`);
    return `linear-gradient(to right, ${[...d3.schemeCategory10].join(",")});`;
  };

  useEffect(() => {
    const dom = document.querySelector("#attention-view");
    dom?.clientWidth && setWidth(dom?.clientWidth);
  }, []);

  return (
    <div className={styles["attention-panel"]}>
      <h2>Attention</h2>
      <div className={styles["legend-wrap"]}>
        <div
          className={styles["legend"]}
          style={{
            background:
              "linear-gradient(to right, #1f77b4,#ff7f0e,#2ca02c,#d62728,#9467bd,#8c564b,#e377c2,#7f7f7f,#bcbd22,#17becf)",
          }}
        ></div>
        {ranges && (
          <div className={styles["legend-label"]}>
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
        )}
      </div>
    </div>
  );
};

export default AttentionView;
