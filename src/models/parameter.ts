import { USER_STATE_DEFAULT } from "../assets/mock/userState-default";
import { ImageCandidatesData, getUserState, userStateData } from "../services";
import { Dispatch, RootState } from "../store";
import { getImageCandidates,initializeMockData  } from "../utils";

export interface parameterData {
  promptData: string;
  negativePromptData: string;
  guidanceScaleData: [number, number];
  randomSeedData: number;
}

export interface storeProps {
  userState: userStateData;
  image_candidates: any[];
  parameter: parameterData;
  isShowOverlay: boolean;
  showCoordinate: boolean;
  selectedImageId?: number | string;
  hoverWord?: string;
  currentImage?: any;
}

const initialState: storeProps = {
  userState: USER_STATE_DEFAULT,
  image_candidates: getImageCandidates(),
  // userState: {
  //   interface_params: "",
  //   current_prompt: "string",
  //   prompt_candidates: [],
  //   image_candidates: [],
  //   ThreeD_candidates: [],
  // },
  parameter: {
    promptData: "",
    negativePromptData: "",
    guidanceScaleData: [0, 50],
    randomSeedData: 0,
  },
  isShowOverlay: false,
  showCoordinate: true,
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

      const res = await getUserState(payload);
          // 更新 MOCK_DATA
    await initializeMockData("tiger");
      dispatch.parameter.updateState({
        ...payload,
        userState: res,
        isShowOverlay: false,
      });
    },
  }),
};

export default parameter;
