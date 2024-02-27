import React, { useCallback, useEffect, useState } from "react";
import WordCloud from "react-d3-cloud";
import { useDispatch, useSelector } from "react-redux";
import { Dispatch, RootState } from "../../store";

const WordCloudPage: React.FC = () => {
  const { appendPrompt, updateState } = useDispatch<Dispatch>().parameter;
  const { userState } = useSelector((state: RootState) => {
    return state.parameter;
  });
  const [keywords, setKeywords] = useState<any[]>([]);

  useEffect(() => {
    setKeywords(userState?.prompt_candidates ?? []);
  }, [userState]);

  const fontSize = useCallback(
    (word: any) => Math.log2(word.value * 100) * 5,
    []
  );
  const rotate = useCallback((word: any) => word.value % 360, []);
  // const fill = useCallback((d, i) => scaleOrdinal(schemeCategory10)(i), []);
  const onWordClick = useCallback((event: any, word: any) => {
    appendPrompt(word.text);
    // console.log(`onWordClick: ${word.text}`, word);
  }, []);
  const onWordMouseOver = useCallback((event: any, word: any) => {
    // @ts-ignore
    event.target.style.fontSize = word.size * 1.5;
    updateState({ hoverWord: word.text });
    console.log(`onWordMouseOver: ${word.text}`, word);
  }, []);
  const onWordMouseOut = useCallback((event: any, word: any) => {
    event.target.style.fontSize = Math.log2(word.value * 100) * 5;
    updateState({ hoverWord: undefined });
    // console.log(`onWordMouseOut: ${word}`);
  }, []);

  return (
    <WordCloud
      data={keywords}
      width={500}
      height={500}
      font="Times"
      fontStyle="italic"
      fontWeight="bold"
      fontSize={fontSize}
      spiral="rectangular"
      rotate={rotate}
      padding={5}
      random={Math.random}
      // fill={(d, i) => schemeCategory10ScaleOrdinal(i)}
      onWordClick={onWordClick}
      onWordMouseOver={onWordMouseOver}
      onWordMouseOut={onWordMouseOut}
    />
  );
};

export default WordCloudPage;
