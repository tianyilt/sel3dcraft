import { useEffect, useState, useRef, useMemo, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Dispatch, RootState } from "../../store";
import styles from "./index.module.scss";
import * as d3 from "d3";
import useDataProcess from "../../models/useDataProcess";

const DefaultWidth = 400;
const height = 500;
const imgWidth = 50;
const textWidth = 100;
const nodeWidth = 8;

const AttentionView = () => {
  const $container = useRef<any>(null);
  const [width, setWidth] = useState<number>(DefaultWidth);
  const [hoverItem, setHoverItem] = useState<any>();
  const [threshold, setThreshold] = useState<number>(0.5);
  const { selectedImageId } = useSelector((state: RootState) => {
    return state.parameter;
  });
  const dataUtil = useDataProcess();
  const { texts, imgs, ranges = [], data } = dataUtil.getAttentionData(selectedImageId);

  useEffect(() => {
    if (ranges && ranges.length > 0) {
      const min = Math.min(...ranges);
      const max = Math.max(...ranges);
      setThreshold((min + max) / 1.6);
    }
  }, [selectedImageId]);

  // Filter data based on threshold
  const filteredData = useMemo(() => 
    data ? data.filter((item: any) => item[2] >= threshold) : [],
    [data, threshold]
  );

  // Calculate node positions and heights for proper sankey layout
  const sankeyLayout = useMemo(() => {
    if (!filteredData || !texts || !imgs) return null;

    // Calculate total weights for each node
    const textTotals: { [key: string]: number } = {};
    const imgTotals: { [key: string]: number } = {};

    texts.forEach((text: string) => {
      textTotals[text] = 0;
    });
    imgs.forEach((img: string) => {
      imgTotals[img] = 0;
    });

    filteredData.forEach((item: any) => {
      textTotals[item[0]] += item[2];
      imgTotals[item[1]] += item[2];
    });

    // Fixed space allocation
    const availableHeight = height - 100; // Leave margin top and bottom
    const nodeSpacing = 15; // Fixed spacing between nodes
    
    // Calculate weights for proportional space allocation
    const maxTextTotal = Math.max(...Object.values(textTotals), 0.001);
    const maxImgTotal = Math.max(...Object.values(imgTotals), 0.001);
    
    // Calculate proportional heights but ensure minimum size
    const minNodeHeight = 200;
    const textHeights: { [key: string]: number } = {};
    const imgHeights: { [key: string]: number } = {};
    
    // Calculate total space needed for proportional allocation
    let totalTextSpace = 0;
    let totalImgSpace = 0;
    
    texts.forEach((text: string) => {
      const proportionalHeight = Math.max(minNodeHeight, (textTotals[text] / maxTextTotal) * 80 + minNodeHeight);
      textHeights[text] = proportionalHeight;
      totalTextSpace += proportionalHeight;
    });
    
    imgs.forEach((img: string) => {
      const proportionalHeight = Math.max(minNodeHeight, (imgTotals[img] / maxImgTotal) * 80 + minNodeHeight);
      imgHeights[img] = proportionalHeight;
      totalImgSpace += proportionalHeight;
    });
    
    // Scale down if total space exceeds available space
    const textAvailableSpace = availableHeight - (texts.length - 1) * nodeSpacing;
    const imgAvailableSpace = availableHeight - (imgs.length - 1) * nodeSpacing;
    
    const textScale = totalTextSpace > textAvailableSpace ? textAvailableSpace / totalTextSpace : 1;
    const imgScale = totalImgSpace > imgAvailableSpace ? imgAvailableSpace / totalImgSpace : 1;
    
    // Apply scaling
    texts.forEach((text: string) => {
      textHeights[text] *= textScale;
    });
    imgs.forEach((img: string) => {
      imgHeights[img] *= imgScale;
    });

    // Calculate positions for text nodes with intelligent space allocation
    const textPositions: { [key: string]: { y: number, height: number, segments: any[] } } = {};
    const imgPositions: { [key: string]: { y: number, height: number, segments: any[] } } = {};

    // Position text nodes with proportional space distribution
    let currentY = 50;
    texts.forEach((text: string) => {
      textPositions[text] = {
        y: currentY,
        height: textHeights[text],
        segments: []
      };
      currentY += textHeights[text] + nodeSpacing;
    });

    // Position image nodes with proportional space distribution
    currentY = 50;
    imgs.forEach((img: string) => {
      imgPositions[img] = {
        y: currentY,
        height: imgHeights[img],
        segments: []
      };
      currentY += imgHeights[img] + nodeSpacing;
    });

    // Calculate segments within each node (proportional to weight within fixed height)
    texts.forEach((text: string) => {
      let segmentY = 0;
      const connections = filteredData.filter((item: any) => item[0] === text);
      const totalWeight = textTotals[text];
      
      connections.forEach((connection: any) => {
        // Each segment takes proportional space within the fixed node height
        const segmentHeight = totalWeight > 0 ? (connection[2] / totalWeight) * textPositions[text].height : 0;
        textPositions[text].segments.push({
          target: connection[1],
          weight: connection[2],
          y: segmentY,
          height: segmentHeight,
          connection: connection
        });
        segmentY += segmentHeight;
      });
    });

    imgs.forEach((img: string) => {
      let segmentY = 0;
      const connections = filteredData.filter((item: any) => item[1] === img);
      const totalWeight = imgTotals[img];
      
      connections.forEach((connection: any) => {
        // Each segment takes proportional space within the fixed node height
        const segmentHeight = totalWeight > 0 ? (connection[2] / totalWeight) * imgPositions[img].height : 0;
        imgPositions[img].segments.push({
          source: connection[0],
          weight: connection[2],
          y: segmentY,
          height: segmentHeight,
          connection: connection
        });
        segmentY += segmentHeight;
      });
    });

    return { textPositions, imgPositions };
  }, [filteredData, texts, imgs]);

  // Enhanced color schemes
  const keywordColorScale = d3.scaleOrdinal()
    .domain(texts || [])
    .range(['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD', '#98D8C8', '#F7DC6F']);

  const connectionColorScale = d3.scaleSequential()
    .domain(ranges.length > 0 ? [Math.min(...ranges), Math.max(...ranges)] : [0, 1])
    .interpolator(d3.interpolateViridis);

  // Create sankey path between segments
  const createSankeyPath = useCallback((x1: number, y1: number, height1: number, x2: number, y2: number, height2: number) => {
    const controlOffset = Math.min(120, (x2 - x1) * 0.7);
    
    return `M ${x1} ${y1}
            L ${x1} ${y1 + height1}
            C ${x1 + controlOffset} ${y1 + height1}, 
              ${x2 - controlOffset} ${y2 + height2}, 
              ${x2} ${y2 + height2}
            L ${x2} ${y2}
            C ${x2 - controlOffset} ${y2}, 
              ${x1 + controlOffset} ${y1}, 
              ${x1} ${y1}
            Z`;
  }, []);

  const onHover = useCallback((item: any) => {
    setHoverItem(item);
  }, []);

  const onHoverOut = useCallback(() => {
    setHoverItem(undefined);
  }, []);

  useEffect(() => {
    const dom = document.querySelector("#attention-view");
    dom?.clientWidth && setWidth(dom?.clientWidth);
  }, []);

  const handleSliderChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setThreshold(Number(event.target.value));
  };

  return (
    <div className={styles["attention-panel"]}>
      <h2>Keyword Contribution</h2>

      {/* Enhanced Legend with Gradient */}
      <div className={styles["legend-wrap"]} style={{ position: "relative" }}>
        <div
          className={styles["legend"]}
          style={{
            // background: `linear-gradient(to right, 
            //   ${d3.interpolateViridis(0)}, 
            //   ${d3.interpolateViridis(0.25)}, 
            //   ${d3.interpolateViridis(0.5)}, 
            //   ${d3.interpolateViridis(0.75)}, 
            //   ${d3.interpolateViridis(1)})`,
            height: "20px",
            borderRadius: "10px",
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
          }}
        ></div>

        <input
          type="range"
          min={ranges.length > 0 ? Math.min(...ranges).toFixed(2) : 0}
          max={ranges.length > 0 ? Math.max(...ranges).toFixed(2) : 1}
          step="0.01"
          value={threshold}
          onChange={handleSliderChange}
          style={{
            width: "100%",
            position: "absolute",
            top: "0",
            left: "0",
            height: "20px",
            zIndex: 2,
            pointerEvents: "all",
            opacity: 0.8
          }}
        />

        {ranges.length > 0 && (
          <div className={styles["legend-label"]} style={{ display: "flex", justifyContent: "space-between", marginTop: "8px" }}>
            <span style={{ fontSize: "12px", color: "#666" }}>{Math.min(...ranges).toFixed(2)}</span>
            <span style={{ fontSize: "12px", color: "#666" }}>Attention Weight</span>
            <span style={{ fontSize: "12px", color: "#666" }}>{Math.max(...ranges).toFixed(2)}</span>
          </div>
        )}
      </div>
      
      <div className={styles["result-details"]} id="attention-view">
        {sankeyLayout && (
          <svg
            width={width}
            height={height}
            style={{
              maxWidth: "100%",
              height: "auto",
              overflow: "hidden",
              // background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)"
            }}
            ref={$container}
          >
            {/* Define gradients for connections */}
            <defs>
              {filteredData.map((item: any, index: number) => (
                <linearGradient key={index} id={`gradient-${index}`} x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor={keywordColorScale(item[0]) as string} stopOpacity="0.8" />
                  <stop offset="100%" stopColor={connectionColorScale(item[2]) as string} stopOpacity="0.8" />
                </linearGradient>
              ))}
            </defs>

            {/* Text nodes (left side) */}
            <g>
              {texts.map((text: string) => {
                const nodeInfo = sankeyLayout.textPositions[text];
                if (!nodeInfo) return null;
                
                return (
                  <g key={text}>
                    {/* Node rectangle */}
                    <rect
                      x={textWidth}
                      y={nodeInfo.y}
                      width={nodeWidth}
                      height={nodeInfo.height}
                      fill={keywordColorScale(text) as string}
                      rx={4}
                      opacity={hoverItem === text ? 1 : 0.8}
                      onMouseOver={() => onHover(text)}
                      onMouseLeave={() => onHoverOut()}
                      style={{ 
                        cursor: "pointer",
                        filter: hoverItem === text ? "drop-shadow(0 2px 4px rgba(0,0,0,0.3))" : "none",
                        transition: "all 0.3s ease"
                      }}
                    />
                    {/* Text label */}
                    <text
                      x={textWidth - 8}
                      y={nodeInfo.y + nodeInfo.height / 2}
                      dy="0.35em"
                      fontSize="13px"
                      fontWeight="500"
                      fill="#2c3e50"
                      textAnchor="end"
                      onMouseOver={() => onHover(text)}
                      onMouseLeave={() => onHoverOut()}
                      style={{ 
                        cursor: "pointer",
                        opacity: hoverItem === text ? 1 : 0.9
                      }}
                    >
                      {text}
                    </text>
                  </g>
                );
              })}
            </g>
            
            {/* Image nodes (right side) */}
            <g>
              {imgs.map((img: string) => {
                const nodeInfo = sankeyLayout.imgPositions[img];
                if (!nodeInfo) return null;
                
                return (
                  <g key={img}>
                    {/* Node rectangle */}
                    <rect
                      x={width - imgWidth - nodeWidth - 15}
                      y={nodeInfo.y}
                      width={nodeWidth}
                      height={nodeInfo.height}
                      fill="#34495e"
                      rx={4}
                      opacity={hoverItem === img ? 1 : 0.7}
                      onMouseOver={() => onHover(img)}
                      onMouseLeave={() => onHoverOut()}
                      style={{ 
                        cursor: "pointer",
                        filter: hoverItem === img ? "drop-shadow(0 2px 4px rgba(0,0,0,0.3))" : "none",
                        transition: "all 0.3s ease"
                      }}
                    />
                    {/* Image */}
                    <image
                      href={img}
                      x={width - imgWidth}
                      y={nodeInfo.y + nodeInfo.height / 2 - imgWidth / 2}
                      width={imgWidth}
                      height={imgWidth}
                      onMouseOver={() => onHover(img)}
                      onMouseLeave={() => onHoverOut()}
                      style={{ 
                        cursor: "pointer",
                        opacity: hoverItem === img ? 1 : 0.9,
                        transition: "opacity 0.3s ease"
                      }}
                    />
                  </g>
                );
              })}
            </g>

            {/* Sankey flow connections */}
            <g>
              {texts.map((text: string) => {
                const textNode = sankeyLayout.textPositions[text];
                if (!textNode) return null;

                return textNode.segments.map((segment: any, segIndex: number) => {
                  const imgNode = sankeyLayout.imgPositions[segment.target];
                  if (!imgNode) return null;

                  // Find corresponding segment in target node
                  const targetSegment = imgNode.segments.find((s: any) => s.source === text);
                  if (!targetSegment) return null;

                  const x1 = textWidth + nodeWidth;
                  const y1 = textNode.y + segment.y;
                  const height1 = segment.height;
                  
                  const x2 = width - imgWidth - nodeWidth - 15;
                  const y2 = imgNode.y + targetSegment.y;
                  const height2 = targetSegment.height;

                  const connectionIndex = filteredData.findIndex((item: any) => 
                    item[0] === text && item[1] === segment.target
                  );

                  return (
                    <path
                      key={`${text}-${segment.target}-${segIndex}`}
                      d={createSankeyPath(x1, y1, height1, x2, y2, height2)}
                      fill={`url(#gradient-${connectionIndex})`}
                      opacity={
                        (text === hoverItem ||
                        segment.target === hoverItem ||
                        !hoverItem
                          ? 0.7
                          : 0.2)
                      }
                      onMouseOver={() => onHover(text)}
                      onMouseLeave={() => onHoverOut()}
                      style={{
                        cursor: "pointer",
                        transition: "opacity 0.3s ease",
                        filter: (text === hoverItem || segment.target === hoverItem) ? 
                          "drop-shadow(0 2px 6px rgba(0,0,0,0.2))" : "none"
                      }}
                    />
                  );
                });
              })}
            </g>
          </svg>
        )}
      </div>
    </div>
  );
};

export default AttentionView;
