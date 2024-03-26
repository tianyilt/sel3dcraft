import styles from "./index.module.scss";
import * as d3 from "d3";
import d3Cloud from "d3-cloud";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useSelector, useDispatch } from "react-redux";
import { Dispatch, RootState } from "../../store";
import useDataProcess from "../../models/useDataProcess";
import { INDICATES } from "../../assets/mock/constant";
const width = 500;
const height = 700;
const sizeArr = [] as any[];
const colorArr = [] as any[];

const TILE = {
  binary: d3.treemapBinary,
  slice: d3.treemapSlice,
};

const TextExploration = () => {
  const { updateState } = useDispatch<Dispatch>().parameter;
  const $container = useRef<SVGSVGElement>(null);

  const dataUtil = useDataProcess();
  const indicates = INDICATES;
  const wordCloudData = useMemo(() => dataUtil.getKeyWordData(), [dataUtil]);
  // console.log("wordCloudData===", wordCloudData);

  const onWordMouseOver = useCallback((word: any) => {
    updateState({ hoverWord: word });
    // console.log(`onWordMouseOver: ${word}`);
  }, []);

  const onWordMouseOut = useCallback(() => {
    updateState({ hoverWord: undefined });
  }, []);

  // Specify the color scale.
  const treeMapColorScale = d3.scaleOrdinal(
    indicates.children.map((d) => d.name),
    d3.schemeTableau10
  );

  const scaleFactors = [1, 1, 1, 1, 1, 1, 1, 1];

  const initWordCloud = useCallback(
    (leaf: any) => {
      let index = 0;

      for (let i of leaf.nodes()) {
        // const leafi = d3.select(i);
        const d = sizeArr[index];

        //  嵌套子图
        d3.select($container.current);
        const g = d3
          .select($container.current)
          .append("svg")
          .attr("viewBox", [0, 0, width, height])
          .attr("x", d.x0)
          .attr("y", d.y0)
          .attr("font-family", "sans-serif")
          .attr("text-anchor", "middle");
        const scaleFactor = scaleFactors[index] || 1; // 如果 index 超出了 scaleFactors 的范围,默认为 1
        const cloud = d3Cloud()
          // .size([d.x1 - d.x0, d.y1 - d.y0])
          .size([(d.x1 - d.x0) * scaleFactor, (d.y1 - d.y0) * scaleFactor])
          .words(wordCloudData[index])
          .fontSize((d, i) => 8 + i) // todo fontScale
          .padding(1)
          .rotate(0)
          .font("sans-serif")
          .on("word", ({ size, x, y, rotate, text }: any) => {
            g.append("text")
              .attr("font-size", size)
              .attr("fill", colorArr[index])
              .attr("transform", `translate(${x},${y}) rotate(${rotate})`)
              .text(text)
              .on("mouseover", function handleMouseOver(d, i) {
                onWordMouseOver(text);
                d3.select(this)
                  .transition(`mouseover-${text}`)
                  .duration(200)
                  .ease(d3.easeLinear)
                  .attr("font-size", size + 2)
                  .attr("font-weight", "bold");
              })
              .on("mouseout", function handleMouseOut(d, i) {
                onWordMouseOut();
                d3.select(this)
                  .interrupt(`mouseover-${text}`)
                  .attr("font-size", size)
                  .attr("font-weight", "regular");
              })
              .on("click", function handleClick(d, i) {
                var e = d3.select(this);
                //displaySelection.text(`selection="${e.text()}"`);
                e.classed("word-selected", !e.classed("word-selected"));
              });
          });

        cloud.start();
        // invalidation.then(() => cloud.stop());

        index++;
      }
    },
    [wordCloudData]
  );

  useEffect(() => {
    // Compute the layout.
    const root = d3
      .treemap()
      .tile(TILE.slice)
      .size([width, height])
      .round(true)(
      d3
        .hierarchy(indicates as any)
        .sum((d) => d.value)
        .sort((a: any, b: any) => b.value - a.value)
    );

    const svg = d3.select($container.current);
    svg.selectAll("*").remove();
    svg
      .attr("viewBox", [0, 0, width, height])
      .attr("width", width)
      // .attr("height", height)
      .attr(
        "style",
        "max-width: 100%; max-height: 100%; font: 10px sans-serif;"
      );

    // Add a cell for each leaf of the hierarchy.
    const leaf = svg
      .selectAll("g")
      .data(root.leaves())
      .join("g")
      .attr("id", (d, index) => `leaf${index}`)
      .attr("transform", (d) => {
        const _size = { ...d };
        sizeArr.push(_size);
        return `translate(${d.x0},${d.y0})`;
      });

    // Append a color rectangle.
    leaf
      .append("rect")
      .attr("fill", (d: any) => {
        while (d.depth > 1) d = d.parent;
        const _color = treeMapColorScale(d.data.name);
        colorArr.push(_color);
        return _color;
      })
      .attr("fill-opacity", 0.2)
      .attr("width", (d) => d.x1 - d.x0)
      .attr("height", (d) => d.y1 - d.y0);

    initWordCloud(leaf);
  }, [wordCloudData]);

  return (
    <div className={styles["image-selection-panel"]}>
      <h2>Text Exploration</h2>
      <div className={styles["legend-wrap"]}>
        {indicates.children?.map((d) => (
          <div className={styles["legend-wrap-item"]} key={d.name}>
            <div
              className={styles["legend"]}
              style={{ backgroundColor: treeMapColorScale(d.name) }}
            ></div>
            <div className={styles["label"]}>{d.label}</div>
          </div>
        ))}
      </div>
      <div className={styles["words-examples"]}>
        {/* <WordCloudPage /> */}
        <svg ref={$container}></svg>
      </div>
    </div>
  );
};

export default TextExploration;
