import { Suspense, useEffect, useState, useRef, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Dispatch, RootState } from "../../store";
import styles from "./index.module.scss";
import ReactECharts from "echarts-for-react";
import { getParallelData, getPerspectiveImages } from "../../utils";
import { Image } from "antd";
import * as d3 from "d3";

const schema = [
  { name: "date", index: 0, text: "日期" },
  { name: "AQIindex", index: 1, text: "AQI" },
  { name: "PM25", index: 2, text: "PM2.5" },
  { name: "PM10", index: 3, text: "PM10" },
  { name: "CO", index: 4, text: " CO" },
  { name: "NO2", index: 5, text: "NO2" },
  { name: "SO2", index: 6, text: "SO2" },
  { name: "等级", index: 7, text: "等级" },
];
const colors = d3.schemeTableau10;
const ParallelPanel = () => {
  const perspectiveImages = getPerspectiveImages("sss");
  const data = getParallelData();

  const option = useMemo(() => {
    return {
      parallelAxis: [
        {
          dim: 0,
          name: schema[0].text,
          inverse: true,
          max: 31,
          nameLocation: "start",
        },
        { dim: 1, name: schema[1].text },
        { dim: 2, name: schema[2].text },
        { dim: 3, name: schema[3].text },
        { dim: 4, name: schema[4].text },
        { dim: 5, name: schema[5].text },
        { dim: 6, name: schema[6].text },
        {
          dim: 7,
          name: schema[7].text,
          type: "category",
          data: ["优", "良", "轻度污染", "中度污染", "重度污染", "严重污染"],
        },
      ],
      parallel: {
        left: 10,
        right: 20,
        bottom: 10,
        top: 10,
        parallelAxisDefault: {
          axisLine: {
            lineStyle: {
              color: "#D3D6DF",
            },
          },
          axisTick: {
            lineStyle: {
              color: "#D3D6DF",
            },
          },
          splitLine: {
            show: false,
          },
          axisLabel: {
            color: "#D3D6DF",
          },
        },
      },
      series: [
        {
          name: "Beijing",
          type: "parallel",
          lineStyle: {
            width: 2,
            opacity: 1,
            color: (params: any) => colors[params.dataIndex],
          },
          data: data,
        },
      ],
    };
  }, []);

  return (
    <div className={styles["parallel-panel"]}>
      <div className={styles["result-details"]}>
        <div className={styles["legend"]}>
          {perspectiveImages.map((item, index) => {
            return (
              <div className={styles["legend-item"]}>
                <Image src={item.image} width={80} />
                <div
                  className={styles["dot"]}
                  style={{ backgroundColor: colors[index] }}
                ></div>
              </div>
            );
          })}
        </div>
        <div className={styles["abnormal-legend"]}>
          <h4 style={{ marginRight: 4 }}>Abnormal: </h4>
          {perspectiveImages.map((item) => {
            return <Image src={item.image} width={40} />;
          })}
        </div>
      </div>
      <ReactECharts option={option} style={{ height: "100%", width: "100%" }} />
    </div>
  );
};

export default ParallelPanel;
