import { Suspense, useEffect, useState, useRef, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Dispatch, RootState } from "../../store";
import styles from "./index.module.scss";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Environment, OrbitControls, useGLTF } from "@react-three/drei";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";
import * as THREE from "three";

function Model() {
  const result = useLoader(GLTFLoader, "./2.glb");
  return <primitive object={result.scene} scale={4} />;
}

const LocalExploration = () => {
  return (
    <div className={styles["local-exploration-panel"]}>
      <div className={styles["title"]}>Local Exploration</div>
      <div className={styles["result-details"]}>
        <div className={styles["result-details-title"]}>Result Details</div>
        <div className={styles["result-details-area"]}>
          <Canvas>
            <Suspense fallback={null}>
              <Model />
              <OrbitControls autoRotate />
              <Environment preset="sunset" />
            </Suspense>
          </Canvas>
        </div>
      </div>
    </div>
  );
};

export default LocalExploration;
