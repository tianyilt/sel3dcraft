import * as VIS2024 from "./assets/mock/VIS2024.json";
import * as tiger from "./assets/mock/tiger.json";
import * as palu from "./assets/mock/palu.json";
import * as case2 from "./assets/mock/case2.json";
import { INDICATES } from "./assets/mock/constant";
import img0 from "./assets/imgs/0.png";
import img1 from "./assets/imgs/1.png";
import img2 from "./assets/imgs/2.png";
import img3 from "./assets/imgs/3.png";
import img4 from "./assets/imgs/4.png";
import img5 from "./assets/imgs/5.png";
import img6 from "./assets/imgs/6.png";
import img7 from "./assets/imgs/7.png";
import { BASE_URL } from "./services";
const MOCK_DATA = tiger;

export const getImageCandidates = () => {
  const res = MOCK_DATA.image_candidates.map((item) => {
    const url =
      item.source === "T2I" ? `${BASE_URL}/${item.image}` : item.image;

    return {
      ...item,
      image: url,
    };
  });
  console.log("image_candidates===", res);

  return res;
};

export const getPerspectiveImages = (id: string | number) => {
  const target3d = MOCK_DATA.ThreeD_candidates.find(
    (item) => item.target_id === id
  );

  let minRadius = Number.MAX_VALUE;
  let maxRadius = Number.MIN_VALUE;

  const res = target3d?.image_id.views.map((item) => {
    minRadius = Math.min(minRadius, item.clip_I);
    maxRadius = Math.max(maxRadius, item.clip_I);

    const path =
      target3d?.image_id.folder_path.search("TripoSR") !== -1
        ? `${BASE_URL}${
          target3d.image_id.folder_path.substring(target3d.image_id.folder_path.indexOf("/data", target3d.image_id.folder_path.indexOf("/data") + 1))
          // target3d?.image_id.folder_path
        }/${item.view_id}.png`
        : `${BASE_URL}${
            target3d?.image_id.folder_path.split(".")[1]
          }/render_512/${item.view_id}.png`;
    return {
      image: path,
      angle: item.view_degree,
      value: item.clip_I,
    };
  });

  console.log("getPerspectiveImages===", res, minRadius, maxRadius);
  return {
    perspectiveImages: res ?? [],
    maxRadius,
    minRadius,
  };
};

export const getKeyWordIndicates = () => {
  return INDICATES;
};

export const getKeyWordData = () => {
  const origin = MOCK_DATA.keyword_scores;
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
};

export const dataBJ = [
  [1, 55, 9, 56, 0.46, 18, 6, "良"],
  [2, 25, 11, 21, 0.65, 34, 9, "优"],
  [3, 56, 7, 63, 0.3, 14, 5, "良"],
  [4, 33, 7, 29, 0.33, 16, 6, "优"],
  [5, 42, 24, 44, 0.76, 40, 16, "优"],
  [6, 82, 58, 90, 1.77, 68, 33, "良"],
  [7, 74, 49, 77, 1.46, 48, 27, "良"],
  [8, 78, 55, 80, 1.29, 59, 29, "良"],
];

export const schema = [
  { name: "clip_similarity", index: 0, text: "clip_similarity" },
  { name: "clip_I", index: 1, text: "clip_I" },
  { name: "text_image_alignment", index: 2, text: "text_image_alignment" },
  { name: "threeD_plausibility", index: 3, text: "threeD_plausibility" },
  {
    name: "texture_geometry_coherency",
    index: 4,
    text: " texture_geometry_coherency",
  },
  { name: "low_level_texture", index: 5, text: "low_level_texture" },
  { name: "color", index: 6, text: "color" },
  { name: "light", index: 7, text: "light" },
];

export const getParallelData = (id?: string | number) => {
  if (!id) return;
  const target3d = MOCK_DATA.ThreeD_candidates.find(
    (item) => item.target_id === id
  );
  const res = target3d?.image_id.views.map((item) => {
    return [
      item.clip_similarity,
      item.clip_I,
      item.text_image_alignment,
      item.threeD_plausibility,
      item.texture_geometry_coherency,
      item.low_level_texture,
      item.color,
      item.light,
    ];
  });

  console.log("getParallelData===", res);
  return res;
};

export const getMesh = (id?: string | number) => {
  if (!id) return;

  const target3d = MOCK_DATA.ThreeD_candidates.find(
    (item) => item.target_id === id
  );
  console.log("getMesh===", target3d?.mesh_path);
  if (target3d) {
    let resPath = `${BASE_URL}${target3d.mesh_path}`;
    // 检查路径中是否包含特定字符串，并移除它
    const removePath = "/data/threestudio/pp_server";
    if (target3d.mesh_path.includes(removePath)) {
      // 直接替换掉需要删除的部分为空字符串，从而移除它
      resPath = `${BASE_URL}${target3d.mesh_path.replace(removePath, "")}`;
      console.log("generate", resPath);
      return resPath;
    }
    resPath = `${BASE_URL}${target3d.mesh_path.replace("./", "/")}`;
    console.log("retrieval", resPath);
    return resPath;
  }
};
