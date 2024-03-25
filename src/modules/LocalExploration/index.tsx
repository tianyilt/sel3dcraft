import { Suspense, useEffect, useState, useRef, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Dispatch, RootState } from "../../store";
import styles from "./index.module.scss";
import { Canvas, useLoader } from "@react-three/fiber";
import { Environment, OrbitControls, useGLTF } from "@react-three/drei";
import { GLTF, GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";
import * as THREE from "three";
import ReactECharts from "echarts-for-react";
import { Progress } from "antd";
import * as d3 from "d3";
import useDataProcess from "../../models/useDataProcess";

const colors = d3.schemeTableau10;

function Model({ url = "./2.glb" }) {
  try {
    const result = useLoader(GLTFLoader, url);
    return <primitive object={result.scene} />;
  } catch {
    console.error("fetch gbl file error");
  }
  return null;
}

const LocalExploration = () => {
  const { selectedImageId } = useSelector((state: RootState) => {
    return state.parameter;
  });
  const dataUtil = useDataProcess();
  const url = dataUtil.getMesh(selectedImageId);
  // const url = undefined;
  const option = useMemo(() => {
    return {
      // legend: {
      //   data: ["Allocated Budget", "Actual Spending"],
      // },
      radar: {
        // shape: 'circle',
        indicator: [
          { name: "Sales", max: 6500 },
          { name: "Administration", max: 16000 },
          { name: "Information Technology", max: 30000 },
          { name: "Customer Support", max: 38000 },
          { name: "Development", max: 52000 },
          { name: "Marketing", max: 25000 },
        ],
      },
      series: [
        {
          name: "Budget vs spending",
          type: "radar",
          data: [
            {
              value: [4200, 3000, 20000, 35000, 50000, 18000],
              name: "Allocated Budget",
            },
          ],
        },
      ],
    };
  }, []);

  return (
    <div className={styles["local-exploration-panel"]}>
      <h2>Local Exploration</h2>
      <div className={styles["result-3d"]}>
        <Canvas>
          <Suspense fallback={null}>
            <Model url={url} />
            <OrbitControls />
            <Environment preset="sunset" />
          </Suspense>
        </Canvas>
      </div>
      {/* <div className={styles["result-details"]}> */}
      {/* <ReactECharts
          option={option}
          style={{ height: "100%", width: "100%" }}
        /> */}
      {/* {[30, 40, 50, 20, 10, 90, 80, 40].map((item, index) => {
          return (
            <div className={styles["progress-item"]}>
              <div className={styles["label"]}>{index}</div>
              <Progress
                percent={item}
                // showInfo={false}
                strokeColor={colors[index]}
                size="small"
              />
            </div>
          );
        })} */}
      {/* </div> */}
    </div>
  );
};

export default LocalExploration;
