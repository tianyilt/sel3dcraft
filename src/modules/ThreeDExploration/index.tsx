import { useCallback, useEffect, useMemo, useState } from "react";
import styles from "./index.module.scss";
import { useDispatch, useSelector } from "react-redux";
import { Dispatch, RootState } from "../../store";
import { BASE_URL } from "../../services";
import ReactECharts from "echarts-for-react";

const ThreeDExploration = () => {
  const { userState, selectedImageId } = useSelector((state: RootState) => {
    return state.parameter;
  });
  const { ThreeD_candidates } = userState;
  const [candidate, setCandidate] = useState<any>();

  const lowSemanticOption = useMemo(
    () => ({
      xAxis: {
        type: "category",
        data: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      },
      yAxis: {
        type: "value",
      },
      series: [
        {
          data: [120, 200, 150, 80, 70, 110, 130],
          type: "bar",
        },
      ],
    }),
    []
  );

  const highSemanticOption = useMemo(
    () => ({
      toolbox: {
        show: false,
      },
      series: [
        {
          name: "Nightingale Chart",
          type: "pie",
          radius: [5, 50],
          center: ["50%", "50%"],
          roseType: "area",
          itemStyle: {
            borderRadius: 8,
          },
          data: [
            { value: 40, name: "rose 1" },
            { value: 38, name: "rose 2" },
            { value: 32, name: "rose 3" },
            { value: 30, name: "rose 4" },
            { value: 28, name: "rose 5" },
            { value: 26, name: "rose 6" },
            { value: 22, name: "rose 7" },
            { value: 18, name: "rose 8" },
          ],
        },
      ],
    }),
    []
  );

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
    // console.log("targetItem===", targetItem);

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
                  key={view.view_id}
                  src={getImagePath(view.view_id)}
                  style={{ width: 150, height: 150 }}
                ></img>
              );
            })}
          </div>
          <div className={styles["three-panel-sematic"]}>
            <div className={styles["three-panel-sematic-item"]}>
              <div className={styles.title}>Low Semantics</div>
              <ReactECharts
                option={lowSemanticOption}
                style={{ height: "100px", width: "100%" }}
              />
            </div>
            <div className={styles["three-panel-sematic-item"]}>
              <div className={styles.title}>High Semantics</div>
              <div className={styles["three-panel-sematic-item-chart"]}>
                <ReactECharts
                  option={highSemanticOption}
                  style={{ height: "100px", width: "100%" }}
                />
              </div>
            </div>
          </div>
          <div className={styles["three-panel-reference"]}>
            <div className={styles.title}>Reference Scores</div>
          </div>
        </>
      )}
    </div>
  );
};
export default ThreeDExploration;
