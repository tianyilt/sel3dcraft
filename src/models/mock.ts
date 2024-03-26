import * as VIS2024 from "../assets/mock/VIS2024.json";
import * as tiger from "../assets/mock/tiger.json";
import * as palu from "../assets/mock/palu.json";
import * as case2 from "../assets/mock/case2.json";
import { getUserState, userStateData } from "../services";
import { Dispatch, RootState } from "../store";
import { parameterData } from "./parameter";

const MOCK_DATA = tiger;

export interface storeProps {
  mock_data: userStateData;
}

const initialState: storeProps = {
  mock_data: MOCK_DATA,
};

const mock = {
  state: initialState,

  reducers: {
    updateState(state: storeProps, payload: Partial<storeProps>) {
      return {
        ...state,
        ...payload,
      };
    },
  },
  effects: (dispatch: Dispatch) => ({
    async GetUserState(
      payload: parameterData,
      state: RootState
    ): Promise<void> {
      dispatch.parameter.updateState({
        isShowOverlay: true,
        parameter: payload,
      });

      const res = await getUserState(payload, payload.promptData);
      console.log("getUserState", res);
      // 更新 MOCK_DATA
      dispatch.mock.updateState({
        mock_data: res,
      });
      dispatch.parameter.updateState({
        isShowOverlay: false,
        selectedImageId: res.ThreeD_candidates[0].target_id,
      });
    },
  }),
};

export default mock;
