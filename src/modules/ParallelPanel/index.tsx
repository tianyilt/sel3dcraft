import { Suspense, useEffect, useState, useRef, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Dispatch, RootState } from "../../store";
import styles from "./index.module.scss";
import ReactECharts from "echarts-for-react";
import { schema } from "../../utils";
import { Image } from "antd";
import * as d3 from "d3";
import useDataProcess from "../../models/useDataProcess";

const colors = d3.schemeTableau10;
const ParallelPanel = () => {
  const { selectedImageId } = useSelector((state: RootState) => {
    return state.parameter;
  });

  const dataUtil = useDataProcess();
  const { perspectiveImages, lowers } = dataUtil.getPerspectiveImages(
    selectedImageId ?? 0
  );

  const data = dataUtil.getParallelData(selectedImageId);

  const option = useMemo(() => {
    return {
      parallelAxis: schema.map((item, index) => ({
        dim: index,
        name: item.text,
        min: 0,
        max: 1,
      })),
      parallel: {
        left: 10,
        right: 30,
        bottom: 10,
        top: 20,
        parallelAxisDefault: {
          type: "value",
          nameLocation: "end",
          nameGap: 10,
          nameTextStyle: {
            color: "#D3D6DF",
            fontSize: 10,
          },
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
  }, [data]);

  return (
    <div className={styles["parallel-panel"]}>
      <div className={styles["result-details"]}>
        <div className={styles["legend"]}>
          {perspectiveImages.map((item: any, index: number) => {
            return (
              <div className={styles["legend-item"]} key={index}>
                <Image
                  src={item.image_abnormal}
                  width={80}
                  style={{
                    border:
                      lowers.findIndex((l: any) => l === item.view_id) !== -1
                        ? "2px solid red"
                        : "none",
                  }}
                />
                <div
                  className={styles["dot"]}
                  style={{ backgroundColor: colors[index] }}
                ></div>
              </div>
            );
          })}
        </div>
        <div className={styles["abnormal-legend"]}>
          {/* <h4 style={{ marginRight: 4 }}>Abnormal: </h4> */}
          {perspectiveImages.map((item: any, index: number) => {
            return <Image src={item.image} width={40} key={index} />;
          })}
        </div>
      </div>
      <ReactECharts option={option} style={{ height: "100%", width: "100%" }} />
    </div>
  );
};

export default ParallelPanel;
