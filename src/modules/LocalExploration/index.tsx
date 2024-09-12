import { Suspense, useEffect, useState, useRef, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Dispatch, RootState } from "../../store";
import styles from "./index.module.scss";
import { Canvas, useLoader,useThree } from "@react-three/fiber";
import { Environment, OrbitControls, useGLTF } from "@react-three/drei";
import { GLTF, GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";
import * as THREE from "three";
import ReactECharts from "echarts-for-react";
import { Progress } from "antd";
import * as d3 from "d3";
import useDataProcess from "../../models/useDataProcess";


const colors = d3.schemeTableau10;

function Model({ url = "./2.glb" }) {
  const { camera, gl } = useThree();


  try {
    const result = useLoader(GLTFLoader, url);
    const model = result.scene;

    // 创建包围盒辅助对象
    const box = new THREE.Box3().setFromObject(model);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());

    // 根据包围盒调整相机
    const perspectiveCamera = camera as THREE.PerspectiveCamera;
    const maxSize = Math.max(size.x, size.y, size.z);
    const fitHeightDistance = maxSize / (2 * Math.atan((Math.PI * perspectiveCamera.fov) / 360));
    const fitWidthDistance = fitHeightDistance / perspectiveCamera.aspect;
    const distance = 1.2 * Math.max(fitHeightDistance, fitWidthDistance);

    const direction = center.clone().sub(camera.position).normalize().multiplyScalar(distance);
    camera.position.copy(center).add(direction);

    // 调整相机的 near 和 far 裁剪平面
    perspectiveCamera.near = distance / 100;
    perspectiveCamera.far = distance * 100;
    perspectiveCamera.updateProjectionMatrix();

    model.rotation.x = -Math.PI / 2; // 绕 x 轴旋转 90 度

    return <primitive object={model} />;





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
      <h2>3D Viewer</h2>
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
