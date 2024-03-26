import { ChangeEvent, useEffect, useState } from "react";
import styles from "./index.module.scss";
import { Input, Slider, Modal } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { Dispatch, RootState } from "../../store";

const { TextArea } = Input;

const ParameterConfigration = () => {
  const { parameter } = useSelector((state: RootState) => {
    return state.parameter;
  });
  const { negativePromptData, promptData, numberOfGeneration } = parameter;
  const { updateState } = useDispatch<Dispatch>().parameter;
  const { GetUserState } = useDispatch<Dispatch>().mock;
  const [userId, setUserId] = useState<string>("");
  const [currentPrompt, setCurrentPrompt] = useState<string>("");
  const [currentNegativePrompt, setCurrentNegativePrompt] =
    useState<string>("");
  const [currentRandomSeed, setCurrentRandomSeed] = useState<number>(10);

  // api
  const generateClick = () => {
    GetUserState({
      user_id: userId,
      promptData: currentPrompt,
      negativePromptData: currentNegativePrompt,
      numberOfGeneration: currentRandomSeed,
    });
  };

  useEffect(() => {
    setCurrentPrompt(promptData);
    setCurrentNegativePrompt(negativePromptData);
    setCurrentRandomSeed(numberOfGeneration);
  }, [promptData, numberOfGeneration, negativePromptData]);

  const promptOnChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setCurrentPrompt(e.target.value);
  };
  const negativePromptOnChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setCurrentNegativePrompt(e.target.value);
  };
  const randomSeedOnChange = (e: ChangeEvent<HTMLInputElement>) => {
    setCurrentRandomSeed(Number(e.target.value));
  };
  const userIdOnChange = (e: ChangeEvent<HTMLInputElement>) => {
    setUserId(e.target.value);
  };

  return (
    <div className={styles["parameter-configration-panel"]}>
      <h2>Model Input</h2>
      <div className={styles["random-seed-title"]}>
        <h4>User Id</h4>
        <Input value={userId} onChange={userIdOnChange} />
      </div>
      <div className={styles["prompt"]}>
        <h4>Prompt</h4>
        <TextArea
          rows={3}
          onChange={promptOnChange}
          value={currentPrompt}
          placeholder="Prompt"
          className={styles["prompt-textarea"]}
        />
        <TextArea
          rows={1}
          onChange={negativePromptOnChange}
          value={currentNegativePrompt}
          placeholder="Negative prompt (optional)"
          className={styles["prompt-textarea"]}
        />
      </div>
      <div className={styles["random-seed"]}>
        <div className={styles["random-seed-title"]}>
          <h4>Total Generation</h4>
          <div className={styles["random-seed-title-hint"]}>
            (About: {Math.ceil(currentRandomSeed / 56) * 20 + 10}s)
          </div>
        </div>
        <div className={styles["random-seed-generation"]}>
          <Input value={currentRandomSeed} onChange={randomSeedOnChange} />
          <button
            className={styles["random-seed-button"]}
            onClick={generateClick}
          >
            Generate
          </button>
        </div>
      </div>
    </div>
  );
};
export default ParameterConfigration;
