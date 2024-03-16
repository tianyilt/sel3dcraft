import * as VIS2024 from "./assets/mock/VIS2024.json";
import * as case2 from "./assets/mock/case2.json";
import { INDICATES } from "./assets/mock/constant";
import img0 from "./assets/imgs/0.png";
import img1 from "./assets/imgs/1.png";
import img2 from "./assets/imgs/2.png";
import img3 from "./assets/imgs/3.png";
import img4 from "./assets/imgs/4.png";
import img5 from "./assets/imgs/5.png";
const MOCK_DATA = VIS2024;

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

export const getPerspectiveImages = (id: string | number) => {
  // const target3d = MOCK_DATA.ThreeD_candidates.find(
  //   (item) => item.target_id === id
  // );
  return [
    {
      image: img0,
      angle: 10,
      value: 3,
    },
    {
      image: img1,
      angle: 110,
      value: 4,
    },
    {
      image: img2,
      angle: 45,
      value: 2,
    },
    {
      image: img3,
      angle: 90,
      value: 8,
    },
    {
      image: img4,
      angle: 190,
      value: 2,
    },
    {
      image: img5,
      angle: 280,
      value: 9,
    },
  ];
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

export const getParallelData = () => {
  return dataBJ;
};
