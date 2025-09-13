

import dayjs from "dayjs";
import { buildStyles, CircularProgressbar } from "react-circular-progressbar";

const defaultStyle = buildStyles({
  pathColor: "#FFFFFF",
  trailColor: "transparent",
});

export function DataAchievementRate() {
  return (
    <div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-row items-baseline gap-2">
          <div className="text-lg text-white">{dayjs().format("MM/DD")}</div>
          <div className="text-[25px] text-white">75%</div>
      </div>
      <div className="w-[180px] h-[180px]"><CircularProgressbar value={75} strokeWidth={2} styles={defaultStyle} className="w-full h-full"/></div>
    </div>
  );
}