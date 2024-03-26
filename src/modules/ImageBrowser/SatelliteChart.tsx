import { useEffect, useState, useRef, useMemo, useCallback } from "react";
import styles from "./index.module.scss";
import * as d3 from "d3";
import { useDispatch, useSelector } from "react-redux";
import { Dispatch, RootState } from "../../store";
import { Spin, message } from "antd";
import React from "react";
import useDataProcess from "../../models/useDataProcess";

const radiusFactor = 0.8;
const width = 200;
const height = width;
const innerRadius = 30 * radiusFactor;
const margin = 15;
const outerRadius = (width / 2 - margin) * radiusFactor;
const imgWidth = innerRadius * 0.8;
const pImgWidth = imgWidth * 0.5;
const color = d3.schemePaired;

interface SatelliteChartProps {
  node: any;
  x: number;
  y: number;
  transform: any;
  onMouseOver: (node: any) => void;
  onMouseOut: (node: any) => void;
  onClick: (node: any) => void;
}

const SatelliteChart = (props: SatelliteChartProps) => {
  const { node, x, y, transform, onMouseOver, onMouseOut, onClick } = props;
  // 根据 transform.k 和 node.ThreeD_suitable_score 计算卫星图的缩放比例
  const scale = transform.k * (1+(node.ThreeD_suitable_score || 0.0)) * 0.25;
  const $nodeWrapper = useRef<SVGSVGElement>(null);
  const { hoverWord, selectedImageId } = useSelector((state: RootState) => {
    return state.parameter;
  });
  const dataUtil = useDataProcess();
  const { perspectiveImages, maxRadius, minRadius } = useMemo(
    () => dataUtil.getPerspectiveImages(node.id),
    [node, dataUtil]
  );
  const isUnsuitable = useMemo(() => (node.ThreeD_suitable_score || 1.0)< 0.6, [node]);

  const isDisplay = useMemo(() => {
    // return transform.k < 0.9 ? "none" : "block";
    // return "none";
    return "block";
  }, [transform]);
  // console.log(node, x, y, transform);

  const angleScale = useMemo(
    () =>
      d3
        .scaleLinear()
        .domain([0, 360])
        .range([0, 2 * Math.PI]),
    []
  );

  const radiusScale = useMemo(() => {
    return d3
      .scaleRadial()
      .domain([maxRadius, minRadius])
      .range([innerRadius, outerRadius]);
  }, []);

  // const color = useMemo(
  //   () => d3.scaleOrdinal(radiusScale.ticks(5), d3.schemePaired),
  //   []
  // );

  //   useEffect(() => {
  //     //@ts-ignore
  //     let svg = d3.select($container.current);
  //     //@ts-ignore
  //     svg.call(zoom).transition().duration();
  //   }, [zoom]);

  // console.log(hoverWord && node.prompt.search(hoverWord) !== -1);

  return (
    <g
      style={{
        // width: width,
        // height: width,
        maxWidth: "100%",
        font: "10px sans-serif",
      }}
      // transform={`translate(${x + width / 2}, ${y + height / 2}) scale(${
      //   transform.k
      // })`}

      transform={`translate(${x}, ${y}) scale(${
        transform.k * 0.25*(1+(node.ThreeD_suitable_score || 0.0))
      })`}
    >
      {/* circular coordinate */}
      <g className="circular-coor" textAnchor="middle" display={isDisplay}>
        {radiusScale
          .ticks(5)
          // .slice(0, 5)
          .reverse()
          .map((r: any, index: number) => {
            return (
              <React.Fragment key={index}>
                <circle
                  stroke={color[index]}
                  strokeWidth={1}
                  r={radiusScale(r)}
                  fill={isUnsuitable && index == 0 ? "grey" : "none"}
                  opacity={isUnsuitable && index == 0 ? 0.2 : 1}
                ></circle>
                <text
                  dy="0.2em"
                  fill={color[index]}
                  opacity={isUnsuitable ? 0.5 : 1}
                  stroke="white"
                  strokeWidth={1}
                  fontSize={4}
                  paintOrder="stroke"
                  transform={`translate(${d3.pointRadial(
                    angleScale(135),
                    -radiusScale(r)
                  )})`}
                >
                  {r.toFixed(2)}
                </text>
              </React.Fragment>
            );
          })}
      </g>
      {/* angular coordinate */}
      <g className="angluar-coor" display={isDisplay}>
        {[0, 90, 180, 270].map((a: any, index: number) => {
          return (
            <React.Fragment key={index}>
              <path
                stroke="#D8D8D8"
                d={`
                  M${d3.pointRadial(angleScale(a), innerRadius)}
                  L${d3.pointRadial(angleScale(a), outerRadius)}
                `}
              ></path>
              <text
                fontSize={8}
                fill="#D8D8D8"
                transform={`translate(${d3.pointRadial(
                  angleScale(a),
                  outerRadius + 5
                )})`}
              >{`${a}°`}</text>
            </React.Fragment>
          );
        })}
      </g>
      {/* perspective images */}
      <g className="perspective" display={isDisplay}>
        {perspectiveImages.map((item: any, index: number) => {
          return (
            <g
              key={index}
              transform={`translate(${d3.pointRadial(
                angleScale(item.angle),
                radiusScale(item.value)
              )})`}
            >
              <defs>
                <mask id="circle-mask2">
                  <circle r={pImgWidth * 0.8} fill="white" />
                </mask>
              </defs>

              <image
                opacity={isUnsuitable ? 0.5 : 1}
                href={item.image}
                x={-pImgWidth}
                y={-pImgWidth}
                width={pImgWidth * 2}
                height={pImgWidth * 2}
                mask="url(#circle-mask2)"
              ></image>
            </g>
          );
        })}
      </g>
      {/* center image */}
      <g
        className="center-image"
        onMouseOver={() => onMouseOver(node)}
        onMouseOut={onMouseOut}
        onClick={() => {
          if (isUnsuitable) {
            message.info("Not Recommended To Generate 3D Model!");
          }
          onClick(node);
        }}
      >
        <defs>
          <mask id="circle-mask">
            <circle r={imgWidth} fill="white" />
          </mask>
        </defs>
        {/* <rect
          width={imgWidth * 2}
          height={imgWidth * 2}
          transform={`translate(-${imgWidth},-${imgWidth})`}
          style={{
            display:
              (hoverWord && node.prompt.search(hoverWord) !== -1) ||
              (selectedImageId && selectedImageId === node.id)
                ? "block"
                : "none",
            fill: "transparent",
            strokeWidth: "3px",
            stroke:
              selectedImageId && selectedImageId === node.id ? "red" : "orange",
          }}
        ></rect> */}
        <image
          href={node.image}
          x={-imgWidth}
          y={-imgWidth}
          width={imgWidth * 2}
          height={imgWidth * 2}
          mask="url(#circle-mask)"
        ></image>
        <circle
          r={imgWidth}
          fill={
            selectedImageId && selectedImageId === node.id
              ? "red"
              : isUnsuitable
              ? "grey"
              : "blue"
          }
          opacity={0.2}
          style={{
            display:
              (hoverWord && node.prompt.search(hoverWord) !== -1) ||
              (selectedImageId && selectedImageId === node.id) ||
              isUnsuitable
                ? "block"
                : "none",
          }}
        />
      </g>
    </g>
  );
};

export default SatelliteChart;
