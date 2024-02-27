import { useCallback, useEffect, useState } from "react";
import styles from "./index.module.scss";
import { useDispatch, useSelector } from "react-redux";
import { Dispatch, RootState } from "../../store";
import { BASE_URL } from "../../services";

const ThreeDExploration = () => {
  const { userState, selectedImageId } = useSelector((state: RootState) => {
    return state.parameter;
  });
  const { ThreeD_candidates } = userState;
  const [candidate, setCandidate] = useState<any>();

  const getImagePath = useCallback(
    (id: number) => {
      return `${BASE_URL}${candidate.ThreeD_dir}${id}.png`;
    },
    [candidate]
  );

  useEffect(() => {
    const targetItem = ThreeD_candidates.find(
      (item) => item.target_id === selectedImageId
    );
    console.log("targetItem===", targetItem);

    if (targetItem !== -1) setCandidate(targetItem);
  }, [selectedImageId]);

  return (
    <div className={styles["three-panel"]}>
      {candidate && (
        <>
          <div className={styles["three-panel-left"]}>
            {candidate.image_id.views?.map((view: any) => {
              return (
                <img
                  src={getImagePath(view.view_id)}
                  style={{ width: 150, height: 150 }}
                ></img>
              );
            })}
          </div>
          <div className={styles["three-panel-sematic"]}></div>
          <div className={styles["three-panel-reference"]}></div>
        </>
      )}
    </div>
  );
};
export default ThreeDExploration;
