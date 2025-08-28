import { PersonalityClass } from "../lib/personality-test";

export const personalityClasses: PersonalityClass[] = [
  {
    type: "E",
    description: "Extroverted - 外向型", // 能量来源于外部互动 —— 通过与人交流、参与活动、接触外界环境获得活力；独处时易感到消耗，需通过社交 “充电”。
  },
  {
    type: "I",
    description: "Introverted - 内向型", // 能量来源于内部世界 —— 通过独处、反思、深度思考恢复活力；频繁社交易感到疲惫，需通过独处 “充电”。
  },
  {
    type: "S",
    description: "Sensing - 感觉型", // 通过 “五感（视觉、听觉、触觉等）” 获取信息，聚焦 “当下、具体、可验证的事实”，偏好 “实际存在的细节” 而非 “抽象联想”。
  },
  {
    type: "N",
    description: "Intuitive - 直觉型", // 通过 “联想、洞察、抽象思考” 获取信息，聚焦 “未来、可能性、事物间的关联”，偏好 “隐藏的规律” 而非 “表面细节”。
  },
  {
    type: "T",
    description: "Thinking - 思考型", // 决策时优先依赖 “客观逻辑、规则、公平性”，注重事实依据与理性分析，较少受个人情感或人际关系影响。
  },
  {
    type: "F",
    description: "Feeling - 情感型", // 决策时优先考虑 “个人价值观、他人感受、人际关系和谐”，注重事件对人的影响，而非单纯的逻辑对错。
  },
  {
    type: "P",
    description: "Perceiving - 感知型", // 感知型
  },
  {
    type: "J",
    description: "Judging - 判断型", // 判断型
  },
];
