"use client";

import Image from "next/image";
import styles from "./styles.module.scss";
import ReactECharts from "echarts-for-react";
import { BarSeriesOption, ComposeOption } from "echarts";
import { Divider } from "@mui/material";
import { LineStyle } from "@mui/icons-material";

type ECOption = ComposeOption<BarSeriesOption>;
type portfolioData = any;

const BasicDetailSession = ({ data }: portfolioData) => {
  const skillBarOption: ECOption = {
    grid: {
      left: "0%",
      right: "0%",
      bottom: "0%",
      top: "0%",
      containLabel: true,
    },
    xAxis: {
      min: 0,
      max: 100,
      show: false,
      type: "value",
      axisLine: { show: false },
      axisTick: {
        show: false,
      },
      axisLabel: {
        show: false,
      },
      boundaryGap: true,
      splitLine: {
        show: false,
      },
    },
    yAxis: {
      show: true,
      type: "category",
      data: ["HTML", "CSS", "Bubble.io", "React.js", "JavaScript"],
      alignWithLabel: {
        show: false,
      },
      label: {
        position: "right",
      },
      axisLine: { show: false },
      axisTick: {
        show: false,
      },
      axisLabel: {
        align: "right",
        fontSize: 12,
        fontWeight: "bold",
        color: "#fff",
      },
      splitLine: {
        show: false,
      },
      lineStyle: {
        width: 0,
      },
    },
    series: [
      {
        data: [20, 100, 50, 80, 30],
        stack: "total",
        type: "bar",
        barWidth: 6,
        itemStyle: {
          borderRadius: [0, 5, 5, 0],
          color: "#fff",
        },
        emphasis: {
          focus: "series",
        },
        label: {
          show: true,
          position: "right",
          formatter: "{c}%",
          color: "#fff",
          fontSize: 20,
        },
      },
    ],
  };

  return (
    <div className={styles.basicExperienceSession}>
      <div className={styles.selfDetailSession}>
        <div className={styles.contactHeading}>About</div>
        <Divider
          sx={{ height: "3px", backgroundColor: "#fff", width: "20%" }}
        />
        <div className={styles.selfHeading}>I am a front end developer</div>
        <div className={styles.selfDescription}>{data?.about}</div>
      </div>
      <div className={styles.skill}>
        <div className={styles.selfDetailSession}>
          <div className={styles.contactHeading}>Skill</div>
          <Divider
            sx={{ height: "3px", backgroundColor: "#fff", width: "20%" }}
          />
          <ReactECharts
            option={skillBarOption}
            style={{ height: 172 }}
            notMerge
          />
        </div>
      </div>
    </div>
  );
};
export default BasicDetailSession;
