import { useDispatch, useSelector } from "react-redux";
import { Dispatch, RootState } from "../store";
import { BASE_URL, userStateData } from "../services";
import { useCallback } from "react";
import React from "react";

const useDataProcess = () => {
  const { mock_data } = useSelector((state: RootState) => {
    return state.mock;
  });
  // console.log("mock_data===");

  const getImageCandidates = useCallback(() => {
    const res = mock_data.image_candidates.map((item) => {
      const url =
        item.source === "T2I" ? `${BASE_URL}/${item.image}` : item.image;

      return {
        ...item,
        image: url,
      };
    });
    // console.log("image_candidates===", res);

    return res;
  }, [mock_data]);

  const getPerspectiveImages = useCallback(
    (id: string | number) => {
      const target3d = mock_data.ThreeD_candidates.find(
        (item) => item.target_id === id
      );

      let minRadius = Number.MAX_VALUE;
      let maxRadius = Number.MIN_VALUE;

      const res = target3d?.image_id.views.map((item: any) => {
        minRadius = Math.min(minRadius, item.threeD_plausibility);
        maxRadius = Math.max(maxRadius, item.threeD_plausibility);

        const path =
          target3d?.image_id.folder_path.search("TripoSR") !== -1
            ? `${BASE_URL}${
                target3d.image_id.folder_path.substring(
                  target3d.image_id.folder_path.indexOf(
                    "/data",
                    target3d.image_id.folder_path.indexOf("/data") + 1
                  )
                )
                // target3d?.image_id.folder_path
              }/${item.view_id}`
            : `${BASE_URL}${
                target3d?.image_id.folder_path.split(".")[1]
              }/render_512/${item.view_id}`;
        return {
          view_id: item.view_id,
          image: `${path}.png`,
          image_abnormal: `${path}_abnormal.png`,
          angle: item.view_id * 15,
          // angle: target3d?.image_id.folder_path.search("TripoSR") !== -1
          // ? item.view_degree:item.view_id * 45,
          value: item.threeD_plausibility,
        };
      });

      const lowers =
        target3d?.image_id.views
          .slice(0)
          .sort(
            (a: any, b: any) => a.threeD_plausibility - b.threeD_plausibility
          )
          ?.slice(0, 3)
          .map((item: any) => item.view_id) ?? [];

      // console.log("getPerspectiveImages===", id, lowers);
      return {
        perspectiveImages: res ?? [],
        maxRadius,
        minRadius,
        lowers,
      };
    },
    [mock_data]
  );

  const getKeyWordData = useCallback(() => {
    const origin = mock_data.keyword_scores;
    const res = [];
    for (let i = 0; i < origin[0].value.length; i++) {
      const tmp = origin.map((item) => {
        return {
          text: item.word,
          value: item.value[i],
        };
      });
      tmp.sort((a, b) => a.value - b.value);
      res.push(tmp);
    }

    return res;
  }, [mock_data]);

  const getParallelData = useCallback(
    (id?: string | number) => {
      // if (!id) return;
      const target3d = mock_data.ThreeD_candidates.find(
        (item) => item.target_id === id
      );
      const res = target3d?.image_id.views.map((item: any) => {
        return [
          Number(item.text_image_alignment?.toPrecision(2)),
          Number(item.threeD_plausibility?.toPrecision(2)),
          Number(item.texture_geometry_coherency?.toPrecision(2)),
          Number(item.low_level_texture?.toPrecision(2)),
          Number(item.clip_similarity?.toPrecision(2)),
          Number(item.clip_I?.toPrecision(2)),
          Number(item.color?.toPrecision(2)),
          Number(item.light?.toPrecision(2)),
        ];
      });

      // console.log("getParallelData===", res);
      return res;
    },
    [mock_data]
  );

  const getMesh = useCallback(
    (id?: string | number) => {
      if (!id) return;

      const target3d = mock_data.ThreeD_candidates.find(
        (item) => item.target_id === id
      );
      // console.log("getMesh===", target3d?.mesh_path);
      if (target3d) {
        let resPath = `${BASE_URL}${target3d.mesh_path}`;
        // 检查路径中是否包含特定字符串，并移除它
        const removePath = "/data/threestudio/pp_server";
        if (target3d.mesh_path?.includes(removePath)) {
          // 直接替换掉需要删除的部分为空字符串，从而移除它
          resPath = `${BASE_URL}${target3d.mesh_path.replace(removePath, "")}`;
          console.log("generate", resPath);
          return resPath;
        }
        resPath = `${BASE_URL}${target3d.mesh_path?.replace("./", "/")}`;
        // console.log("retrievag i t zl", resPath);
        return resPath;
      }
    },
    [mock_data]
  );

  const getReasons = useCallback(
    (id?: string | number): any => {
      if (!id) return;

      const target3d = mock_data.ThreeD_candidates.find(
        (item) => item.target_id === id
      );
      return Object.values(target3d?.image_id.views[0].reason ?? {});
    },
    [mock_data]
  );

  const getAttentionData = (id?: string | number) => {
    if (!id) return {} as any;

    const target3d = mock_data.ThreeD_candidates.find(
      (item) => item.target_id === id
    );
    const data =
      target3d?.image_id?.prompt_view_score?.map((item: any) => [
        item[0],
        item[1].startsWith("/data/threestudio/pp_server")
          ? `${BASE_URL}${item[1].replace("/data/threestudio/pp_server", "")}`
          : `${BASE_URL}${item[1]}`,
        item[2],
      ]) ?? [];

    const labels = new Set();
    data.forEach((item: any) => {
      labels.add(item[0]);
    });

    const images = new Set();
    data.forEach((item: any) => {
      images.add(item[1]);
    });

    return {
      texts: Array.from(labels) as string[],
      imgs: Array.from(images) as string[],
      ranges: data.map((item: any) => item[2]) as number[],
      data: data as any,
    };
  };

  return {
    getAttentionData,
    getReasons,
    getMesh,
    getParallelData,
    getKeyWordData,
    getImageCandidates,
    getPerspectiveImages,
  };
};

export default useDataProcess;
