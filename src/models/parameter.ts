import * as VIS2024 from "../assets/mock/VIS2024.json";
import * as tiger from "../assets/mock/tiger.json";
import * as palu from "../assets/mock/palu.json";
import * as case2 from "../assets/mock/case2.json";
import { ImageCandidatesData, getUserState, userStateData } from "../services";
import { Dispatch, RootState } from "../store";
// import { getImageCandidates, initializeMockData } from "../utils";

const MOCK_DATA = tiger;

export interface parameterData {
  promptData: string;
  negativePromptData: string;
  guidanceScaleData: [number, number];
  randomSeedData: number;
}

export interface storeProps {
  mock_data: userStateData;
  image_candidates: any[];
  parameter: parameterData;
  isShowOverlay: boolean;
  showCoordinate: boolean;
  selectedImageId?: number | string;
  hoverWord?: string;
  currentImage?: any;
}

const initialState: storeProps = {
  mock_data: MOCK_DATA,
  // image_candidates: getImageCandidates(MOCK_DATA),
  image_candidates: [],
  parameter: {
    promptData: "",
    negativePromptData: "",
    guidanceScaleData: [0, 50],
    randomSeedData: 0,
  },
  isShowOverlay: false,
  showCoordinate: true,
  selectedImageId: "",
};

const parameter = {
  state: initialState,

  reducers: {
    updateState(state: storeProps, payload: Partial<storeProps>) {
      return {
        ...state,
        ...payload,
      };
    },

    updateParameterState(state: storeProps, payload: Partial<parameterData>) {
      return {
        ...state,
        parameter: { ...state.parameter, ...payload },
      };
    },

    // 扩展prompt
    appendPrompt(state: storeProps, payload: Partial<string>) {
      return {
        ...state,
        parameter: {
          ...state.parameter,
          promptData: state.parameter.promptData
            ? state.parameter.promptData + `, ${payload}`
            : payload,
        },
      };
    },
  },

  // handle state changes with impure functions.
  // use async/await for async actions
  effects: (dispatch: Dispatch) => ({
    async GetUserState(
      payload: parameterData,
      state: RootState
    ): Promise<void> {
      dispatch.parameter.updateParameterState({
        ...payload,
      });

      const res = await getUserState(payload, payload.promptData);
      // 更新 MOCK_DATA
      dispatch.parameter.updateState({
        mock_data: res,
        isShowOverlay: false,
        selectedImageId: res.ThreeD_candidates[0].target_id,
      });

      // await initializeMockData("tiger");
      //   dispatch.parameter.updateState({
      //     ...payload,
      //     userState: res,
      //     isShowOverlay: false,
      //   });
    },
  }),
};

export default parameter;
