import React, { useCallback } from "react";
import WordCloud from "react-d3-cloud";
import { useDispatch } from "react-redux";
import { Dispatch } from "../../store";

const keywords = [
  {
    text: "cute",
    value: 0.8,
  },
  {
    text: "tiger",
    value: 0.9,
  },
  {
    text: "standing",
    value: 0.6,
  },
  {
    text: "ground",
    value: 0.5,
  },
  {
    text: "lovely",
    value: 0.7,
  },
  {
    text: "howl",
    value: 0.7,
  },
  {
    text: "free model",
    value: 0.8,
  },
  {
    text: "texture",
    value: 0.6,
  },
  {
    text: "Blender",
    value: 0.7,
  },
  {
    text: "fun",
    value: 0.6,
  },
  {
    text: "low poly",
    value: 0.7,
  },
  {
    text: "3D scan",
    value: 0.7,
  },
  {
    text: "PhotoScan",
    value: 0.7,
  },
  {
    text: "cleaned up",
    value: 0.6,
  },
  {
    text: "Sumatran",
    value: 0.8,
  },
  {
    text: "3K Animals Collection",
    value: 0.8,
  },
  {
    text: "forest",
    value: 0.6,
  },
  {
    text: "fish",
    value: 0.5,
  },
  {
    text: "carnivorous",
    value: 0.7,
  },
  {
    text: "mammal",
    value: 0.6,
  },
  {
    text: "cat family",
    value: 0.6,
  },
  {
    text: "3D print",
    value: 0.7,
  },
  {
    text: "wiki",
    value: 0.5,
  },
  {
    text: "PhotoScan",
    value: 0.7,
  },
  {
    text: "cleaned up",
    value: 0.6,
  },
];

const WordCloudPage: React.FC = () => {
  const { appendPrompt } = useDispatch<Dispatch>().parameter;

  const fontSize = useCallback(
    (word: any) => Math.log2(word.value * 100) * 5,
    []
  );
  const rotate = useCallback((word: any) => word.value % 360, []);
  // const fill = useCallback((d, i) => scaleOrdinal(schemeCategory10)(i), []);
  const onWordClick = useCallback((event: any, word: any) => {
    // console.log(`onWordClick: ${word}`);
    console.log(`onWordClick: ${word.text}`, word);
    appendPrompt(word.text);
  }, []);
  const onWordMouseOver = useCallback((event: any, word: any) => {
    // @ts-ignore
    event.target.style.fontSize = word.size * 1.5;
    console.log(`onWordMouseOver: ${word.text}`, word);
  }, []);
  const onWordMouseOut = useCallback((event: any, word: any) => {
    event.target.style.fontSize = Math.log2(word.value * 100) * 5;
    console.log(`onWordMouseOut: ${word}`);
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
