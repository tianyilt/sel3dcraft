import axios from "axios";
import { parameterData } from "../models/parameter";

export const BASE_URL = "http://8.210.55.185:49267";
export const MOCK_URL = "http://127.0.0.1:4523/m1/4068839-0-default/";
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
  user_id = "default"
): Promise<userStateData> => {
  return new Promise((resolve, reject) => {
    axios
      // .get(`/user_state/user/${user_id}/state`, {
      .get(`/user_state/user/state`, {
        params: {
          // prompt: parameter.promptData,
          // negativePrompt: parameter.negativePromptData,
          // guidanceScale: parameter.guidanceScaleData.join(","),
          // numberOfGeneration: parameter.randomSeedData,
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
