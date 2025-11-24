import { ModuleType, ModuleData, QuizQuestion, Course, LearningDay } from './types';

export const MODULES: ModuleData[] = [
  {
    id: ModuleType.POLITICS,
    name: "政治理论",
    desc: "党政方针与时事热点",
    iconName: "Scale",
    examData: "国考新增重点，约10-15题",
    topics: [
      {
        title: "新时代思想",
        points: [
          {
            id: "p1",
            title: "核心思想体系",
            content: "涵盖经济、政治、文化、社会、生态文明五位一体总体布局。",
            exampleQuestion: "【例题】五位一体总体布局不包括以下哪项？",
            exampleAnswer: "D",
            exampleAnalysis: "五位一体包括经济、政治、文化、社会、生态文明。D选项军事建设属于国防。",
            commonMistakes: ["混淆“五位一体”与“四个全面”"],
          }
        ]
      }
    ]
  },
  {
    id: ModuleType.COMMON,
    name: "常识判断",
    desc: "百科知识积累",
    iconName: "BookOpen",
    examData: "覆盖面广，约20题",
    topics: [
      {
        title: "法律常识",
        points: [
          {
            id: "c1",
            title: "行政处罚法",
            content: "掌握行政处罚的种类、设定和程序。",
            exampleQuestion: "【例题】下列属于行政处罚的是？",
            exampleAnswer: "B",
            exampleAnalysis: "A是行政强制，B罚款是行政处罚，C是行政处分。",
            commonMistakes: ["混淆行政处罚与行政强制措施"],
          }
        ]
      }
    ]
  },
  {
    id: ModuleType.SPEECH,
    name: "言语理解",
    desc: "逻辑填空与片段阅读",
    iconName: "MessageSquare",
    examData: "题量最大，约40题",
    topics: [
      {
        title: "逻辑填空",
        points: [
          {
            id: "s1",
            title: "转折关系识别",
            content: "关注'但是'、'然而'、'却'等关联词，前后语义相反。",
            exampleQuestion: "【例题】虽然他很有才华，___ 却很谦虚。",
            exampleAnswer: "A",
            exampleAnalysis: "前后转折，需要填入表示转折的词。",
            commonMistakes: ["忽略语境轻重程度", "未识别隐性转折"],
          }
        ]
      }
    ]
  },
  {
    id: ModuleType.QUANTITY,
    name: "数量关系",
    desc: "数学运算技巧",
    iconName: "Calculator",
    examData: "难度最高，约10-15题",
    topics: [
      {
        title: "基础运算",
        points: [
          {
            id: "q1",
            title: "工程问题",
            content: "核心公式：工作总量 = 工作效率 × 工作时间。",
            exampleQuestion: "【例题】甲乙合作6天完成，甲单独做10天，乙单独做几天？",
            exampleAnswer: "C",
            exampleAnalysis: "设总量为30，效率及计算...",
            commonMistakes: ["未统一单位", "效率设错"],
          }
        ]
      }
    ]
  },
  {
    id: ModuleType.LOGIC,
    name: "判断推理",
    desc: "图形与逻辑推演",
    iconName: "Brain",
    examData: "技巧性强，约40题",
    topics: [
      {
        title: "图形推理",
        points: [
          {
            id: "l1",
            title: "一笔画问题",
            content: "奇点数为0或2的连通图可以一笔画。",
            exampleQuestion: "【例题】下列图形中，不能一笔画成的是？",
            exampleAnswer: "B",
            exampleAnalysis: "B选项有4个奇点，最少两笔。",
            commonMistakes: ["数错奇点", "忽略连通性"],
          }
        ]
      }
    ]
  },
  {
    id: ModuleType.DATA,
    name: "资料分析",
    desc: "数据统计与计算",
    iconName: "PieChart",
    examData: "拿分关键，约20题",
    topics: [
      {
        title: "增长率计算",
        points: [
          {
            id: "d1",
            title: "基期量计算",
            content: "基期 = 现期 / (1 + 增长率)。",
            exampleQuestion: "【例题】2023年产值120亿，增长20%，2022年是多少？",
            exampleAnswer: "A",
            exampleAnalysis: "120 / 1.2 = 100亿。",
            commonMistakes: ["混淆同比与环比", "计算精度不够"],
          }
        ]
      }
    ]
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    moduleId: ModuleType.LOGIC,
    stem: "【判断推理】“只有努力，才能成功” 是一个什么命题？",
    options: ["充分条件", "必要条件", "充要条件", "排中律"],
    correctIndex: 1,
    analysis: "“只有...才...”是必要条件假言命题，后推前。"
  },
  {
    id: 2,
    moduleId: ModuleType.QUANTITY,
    stem: "【数量关系】某商品打八折后售价80元，原价是多少？",
    options: ["90元", "100元", "110元", "120元"],
    correctIndex: 1,
    analysis: "原价 = 80 / 0.8 = 100元。"
  },
  {
    id: 3,
    moduleId: ModuleType.SPEECH,
    stem: "【言语理解】“南辕北辙”用来比喻？",
    options: ["行动和目的相反", "路途遥远", "方向错误", "车速太快"],
    correctIndex: 0,
    analysis: "典故义：心里想往南去，车子却往北走。比喻行动和目的相反。"
  },
  {
    id: 4,
    moduleId: ModuleType.DATA,
    stem: "【资料分析】如果增长量不变，随着基数的增大，增长率会？",
    options: ["变大", "变小", "不变", "无法判断"],
    correctIndex: 1,
    analysis: "增长率 = 增长量 / 基期。分子不变，分母变大，分数值变小。"
  },
  {
    id: 5,
    moduleId: ModuleType.COMMON,
    stem: "【常识判断】中国古代“科举制”始于哪个朝代？",
    options: ["秦汉", "隋唐", "宋元", "明清"],
    correctIndex: 1,
    analysis: "科举制诞生于隋朝，完善于唐朝。"
  }
];

export const COURSES: Course[] = [
  {
    id: "c_skill",
    name: "行测高分技巧突击课",
    price: 9.9,
    desc: "3小时掌握6大模块核心秒杀技",
    tags: ["新人特惠", "短期提分"],
    link: "#course-skill",
    recommendedFor: [ModuleType.LOGIC, ModuleType.DATA]
  },
  {
    id: "c_drill",
    name: "行测专项刷题营",
    price: 39,
    desc: "1000题精讲 + 错题本服务",
    tags: ["题海战术", "薄弱攻坚"],
    link: "#course-drill",
    recommendedFor: [ModuleType.QUANTITY, ModuleType.SPEECH]
  },
  {
    id: "c_all",
    name: "公务员全科通关班",
    price: 99,
    desc: "行测+申论+面试全流程指导",
    tags: ["系统学习", "小白首选"],
    link: "#course-all",
    recommendedFor: [ModuleType.POLITICS, ModuleType.COMMON]
  }
];

export const LEARNING_PATHS: Record<string, LearningDay[]> = {
  "30days": [
    { day: 1, moduleName: "常识判断", task: "法律常识核心考点背诵" },
    { day: 2, moduleName: "言语理解", task: "逻辑填空高频成语积累" },
    { day: 3, moduleName: "判断推理", task: "图形推理规律总结" },
  ],
  "60days": [
    { day: 1, moduleName: "行测导学", task: "了解考情与题型分布" },
    { day: 2, moduleName: "言语基础", task: "主旨概括题精讲" },
    { day: 3, moduleName: "数量基础", task: "方程法与代入排除法" },
  ]
};