import axios from "axios";
import { parameterData } from "../models/parameter";

// export const BASE_URL = "http://8.210.55.185:49267";
export const BASE_URL = "http://192.168.1.124:49267"; //906极速版后端, 需要在ecnuvis906校园网内 用于生产环境
// export const MOCK_URL = "http://127.0.0.1:4523/m1/4019107-0-default/"; //本地mock数据测试版
export const MOCK_URL = "http://192.168.1.124:49267"; //906极速版后端, 需要在ecnuvis906校园网内 用于生产环境
axios.defaults.baseURL = MOCK_URL;

export interface ImageCandidatesData {
  id: number;
  source: string;
  prompt: string;
  x: number;
  y: number;
  image: string;
  external_link: string;
}
export interface PromptCandidatesData {
  text: string;
  value: number;
}

export interface userStateData {
  interface_params: any;
  current_prompt: string;
  prompt_candidates: PromptCandidatesData[] | any[]; // 词云
  image_candidates: ImageCandidatesData[] | any[]; // Image Browser
  ThreeD_candidates: any[]; // bottom
  keyword_scores: any[];
}

export const getUserState = async (
  parameter: parameterData,
  user_id = "VIS2024_0325"
): Promise<userStateData> => {
  return new Promise((resolve, reject) => {
    axios
      // .get(`/user_state/user/${user_id}/state`, {
      .get(`/user_state/user/state`, {
        params: {
          user_id: "VIS2024_0325",
          prompt: parameter.promptData,
          negativePrompt: parameter.negativePromptData,
          numberOfGeneration: parameter.randomSeedData,
        },
      })
      .then((res) => {
        resolve(res.data);
      })
      .catch((err) => {
        reject(err.data);
      });
  });
};
