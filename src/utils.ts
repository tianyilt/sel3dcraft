import * as VIS2024 from "./assets/mock/VIS2024.json";
import * as tiger from "./assets/mock/tiger.json";
import * as palu from "./assets/mock/palu.json";
import * as case2 from "./assets/mock/case2.json";
import { INDICATES } from "./assets/mock/constant";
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
      image: `${path}.png`,
      image_abnormal: `${path}_abnormal.png`,
      angle: item.view_id*15,
      // angle: target3d?.image_id.folder_path.search("TripoSR") !== -1
      // ? item.view_degree:item.view_id * 45,
      value: item.threeD_plausibility,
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

export const getReasons = (id?: string | number) => {
  if (!id) return;

  const target3d = MOCK_DATA.ThreeD_candidates.find(
    (item) => item.target_id === id
  );
  return Object.values(target3d?.image_id.views[0].reason ?? {});
};

export const getAttentionData = () => {
  const data = [
    [
      "text1",
      "https://media.sketchfab.com/models/ca123df978a04daa860c0d8e9d3511d1/thumbnails/5f1f37c7252c4617a22f943459986c99/ddb4523f3f0f4796ac96b5a50fb69d51.jpeg",
      0.1,
    ],
    [
      "text1",
      "https://media.sketchfab.com/models/7d8266ae0e764478a03c2477dde6629f/thumbnails/12ab428661064bd8b5666d3b8067c110/c33f646c44f34443a3069add81339b0a.jpeg",
      0.2,
    ],
    [
      "text2",
      "https://media.sketchfab.com/models/8aed3493e0784874ad700cc1cee9c0bd/thumbnails/359adaa69f0b42c88b5b7789dab06474/b778fbffc12e4ef8a91ff907adb96bb8.jpeg",
      0.2,
    ],
    [
      "text2",
      "https://media.sketchfab.com/models/ca123df978a04daa860c0d8e9d3511d1/thumbnails/5f1f37c7252c4617a22f943459986c99/ddb4523f3f0f4796ac96b5a50fb69d51.jpeg",
      0.4,
    ],
    [
      "text3",
      "https://media.sketchfab.com/models/8aed3493e0784874ad700cc1cee9c0bd/thumbnails/359adaa69f0b42c88b5b7789dab06474/b778fbffc12e4ef8a91ff907adb96bb8.jpeg",
      0.5,
    ],
    [
      "text3",
      "https://media.sketchfab.com/models/7d8266ae0e764478a03c2477dde6629f/thumbnails/12ab428661064bd8b5666d3b8067c110/c33f646c44f34443a3069add81339b0a.jpeg",
      0.98,
    ],
    [
      "text4",
      "http://8.210.55.185:49267/data/images/tiger-acutetigerisstandingontheground_lovelyand-db65d47f4e2b41eca07827bc8681c833.png",
      0.6,
    ],
    [
      "text1",
      "http://8.210.55.185:49267/data/images/tiger-acutetigerisstandingontheground_lovelyand-db65d47f4e2b41eca07827bc8681c833.png",
      0.66,
    ],
  ];

  const labels = new Set();
  data.forEach((item) => {
    labels.add(item[0]);
  });

  const images = new Set();
  data.forEach((item) => {
    images.add(item[1]);
  });

  return {
    texts: Array.from(labels) as string[],
    imgs: Array.from(images) as string[],
    ranges: data.map((item) => item[2]) as number[],
    data: data as any,
  };
};
