import * as VIS2024 from "./assets/mock/VIS2024.json";
import * as case2 from "./assets/mock/case2.json";
import { INDICATES } from "./assets/mock/constant";
import { BASE_URL } from "./services";
const MOCK_DATA = VIS2024;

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
  [0.15, 1, 0, 0, 0],
  [0.38, 0.22, 0, 0, 0],
  [0.13, 0.96, 0, 0, 0],
  [0.24, 0.27, 0, 0.1, 0.1],
  [0.15, 0.9, 0, 0, 0],
  [0.34, 0.2, 0, 0, 0],
  [0.15, 0.87, 0, 0, 0],
  [0.19, 0.32, 0, 0, 0],
];

export const schema = [
  { name: "clip_similarity", index: 0, text: "clip_similarity" },
  { name: "clip_I", index: 1, text: "clip_I" },
  { name: "text_image_alignment", index: 2, text: "text_image_alignment" },
  { name: "threeD_plausibility", index: 3, text: "threeD_plausibility" },
  {
    name: "texture_geometry_coherency",
    index: 4,
    text: "texture_geometry_coherency",
  },
  { name: "low_level_texture", index: 5, text: "low_level_texture" },
  { name: "color", index: 6, text: "color" },
  { name: "light", index: 7, text: "light" },
];

export const getParallelData = (id?: string | number) => {
  // if (!id) return;
  const target3d = MOCK_DATA.ThreeD_candidates.find(
    (item) => item.target_id === id
  );
  const res = target3d?.image_id.views.map((item) => {
    return [
      Number(item.clip_similarity.toPrecision(2)),
      Number(item.clip_I.toPrecision(2)),
      Number(item.text_image_alignment.toPrecision(2)),
      Number(item.threeD_plausibility.toPrecision(2)),
      Number(item.texture_geometry_coherency.toPrecision(2)),
      Number(item.low_level_texture.toPrecision(2)),
      Number(item.color.toPrecision(2)),
      Number(item.light.toPrecision(2)),
    ];
  });

  console.log("getParallelData===", res, dataBJ);
  return res;
  // return dataBJ;
};

export const getMesh = (id?: string | number) => {
  if (!id) return;
  // console.log("getMesh", id);

  const target3d = MOCK_DATA.ThreeD_candidates.find(
    (item) => item.target_id === id
  );
  // console.log("getMesh===", target3d?.mesh_path.search("TripoSR"));
  if (target3d?.mesh_path.search("TripoSR") !== -1) {
    return `${BASE_URL}${target3d?.mesh_path}`;
  }
  const secondDataIndex = target3d.mesh_path.indexOf("/data", target3d.mesh_path.indexOf("/data") + 1);
  if (secondDataIndex !== -1) {
            const newPath = target3d.mesh_path.substring(secondDataIndex);
            return `${BASE_URL}${newPath}`;
  }
};
