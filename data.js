/*
 * 食之有数 - 游戏数据
 * 后续新增食材、顾客或替换图片时，优先修改本文件。
 * 所有路径集中放在 ASSETS 中，避免图片路径散落在业务逻辑里。
 */

const ASSETS = {
  background: "assets/bg/light_food_shop.png",
  ui: {
    panel: "assets/ui/panel.png",
    button: "assets/ui/button.png"
  },
  icons: {
    calories: "assets/icons/calories.png",
    protein: "assets/icons/protein.png",
    fat: "assets/icons/fat.png",
    carbs: "assets/icons/carbs.png",
    fiber: "assets/icons/fiber.png"
  },
  customers: {
    customer_01: "assets/characters/customer_01.png",
    customer_02: "assets/characters/customer_02.png",
    customer_03: "assets/characters/customer_03.png",
    customer_04: "assets/characters/customer_04.png",
    customer_05: "assets/characters/customer_05.png",
    customer_06: "assets/characters/customer_06.png",
    customer_07: "assets/characters/customer_07.png",
    customer_08: "assets/characters/customer_08.png",
    customer_09: "assets/characters/customer_09.png",
    customer_10: "assets/characters/customer_10.png",
    customer_11: "assets/characters/customer_11.png",
    customer_12: "assets/characters/customer_12.png",
    customer_13: "assets/characters/customer_13.png",
    customer_14: "assets/characters/customer_14.png",
    customer_15: "assets/characters/customer_15.png",
    customer_16: "assets/characters/customer_16.png",
    customer_17: "assets/characters/customer_17.png",
    customer_18: "assets/characters/customer_18.png",
    customer_19: "assets/characters/customer_19.png",
    customer_20: "assets/characters/customer_20.png"
  },
  food: {
    brown_rice: "assets/food/brown_rice.png",
    sweet_potato: "assets/food/sweet_potato.png",
    corn: "assets/food/corn.png",
    chicken_breast: "assets/food/chicken_breast.png",
    egg: "assets/food/egg.png",
    shrimp: "assets/food/shrimp.png",
    tofu: "assets/food/tofu.png",
    lettuce: "assets/food/lettuce.png",
    tomato: "assets/food/tomato.png",
    broccoli: "assets/food/broccoli.png",
    carrot: "assets/food/carrot.png",
    avocado: "assets/food/avocado.png",
    nuts: "assets/food/nuts.png",
    cucumber: "assets/food/cucumber.png",
    quinoa: "assets/food/quinoa.png",
    salmon: "assets/food/salmon.png",
    greek_yogurt: "assets/food/greek_yogurt.png"
  }
};

const NUTRIENTS = [
  { key: "calories", label: "热量", unit: "kcal", emoji: "⚡" },
  { key: "protein", label: "蛋白质", unit: "g", emoji: "💪" },
  { key: "fat", label: "脂肪", unit: "g", emoji: "🥑" },
  { key: "carbs", label: "碳水", unit: "g", emoji: "🌾" },
  { key: "fiber", label: "膳食纤维", unit: "g", emoji: "🥬" }
];

// 营养监测表的每日参考值。
// 这里先使用 FDA Nutrition Facts 标签的成人/4岁以上 Daily Value，便于做课堂展示。
// 后续如果要改成中国居民膳食参考摄入量，只需要替换 value，不需要改游戏逻辑。
const DAILY_REFERENCE_VALUES = {
  calories: { value: 2000, unit: "kcal", source: "FDA Daily Value" },
  protein: { value: 50, unit: "g", source: "FDA Daily Value" },
  fat: { value: 78, unit: "g", source: "FDA Daily Value" },
  carbs: { value: 275, unit: "g", source: "FDA Daily Value" },
  fiber: { value: 28, unit: "g", source: "FDA Daily Value" }
};

// 每一项营养值均按一份食材计算。同一种食材可以重复加入多份。
// process 表示该食材需要先进入设备处理，完成后才会进入餐盘。
// station 不写时默认使用煎锅；"juicer" 使用榨汁机；"cutting" 使用切菜板。
const INGREDIENTS = [
  { id: "brown_rice", name: "糙米", emoji: "🍚", category: "主食", calories: 123, protein: 2.7, fat: 1.0, carbs: 25.6, fiber: 1.8, process: { label: "蒸糙米", seconds: 1.5, animation: "steam" } },
  { id: "sweet_potato", name: "红薯", emoji: "🍠", category: "主食", calories: 90, protein: 2.0, fat: 0.2, carbs: 20.7, fiber: 3.3, process: { label: "烤红薯", seconds: 1.5, animation: "roast" } },
  { id: "corn", name: "玉米", emoji: "🌽", category: "主食", calories: 96, protein: 3.4, fat: 1.5, carbs: 21, fiber: 2.4, process: { label: "煮玉米", seconds: 1, animation: "boil" } },
  { id: "chicken_breast", name: "鸡胸肉", emoji: "🍗", category: "蛋白", calories: 165, protein: 31, fat: 3.6, carbs: 0, fiber: 0, process: { label: "煎鸡胸肉", seconds: 2, animation: "stir" } },
  { id: "egg", name: "鸡蛋", emoji: "🥚", category: "蛋白", calories: 155, protein: 12.6, fat: 10.6, carbs: 1.1, fiber: 0, process: { label: "煮鸡蛋", seconds: 1, animation: "boil" } },
  { id: "shrimp", name: "虾仁", emoji: "🍤", category: "蛋白", calories: 99, protein: 24, fat: 0.3, carbs: 0.2, fiber: 0, process: { label: "汆虾仁", seconds: 1.5, animation: "blanch" } },
  { id: "tofu", name: "豆腐", emoji: "⬜", category: "蛋白", calories: 76, protein: 8.1, fat: 4.8, carbs: 1.9, fiber: 0.3, process: { label: "煎豆腐", seconds: 1.5, animation: "stir" } },
  { id: "lettuce", name: "生菜", emoji: "🥬", category: "蔬菜", calories: 15, protein: 1.4, fat: 0.2, carbs: 2.9, fiber: 1.3, process: { label: "切生菜", seconds: 1, station: "cutting", animation: "chop" } },
  { id: "tomato", name: "番茄", emoji: "🍅", category: "蔬菜", calories: 18, protein: 0.9, fat: 0.2, carbs: 3.9, fiber: 1.2, process: { label: "切番茄", seconds: 1, station: "cutting", animation: "chop" } },
  { id: "broccoli", name: "西兰花", emoji: "🥦", category: "蔬菜", calories: 34, protein: 2.8, fat: 0.4, carbs: 6.6, fiber: 2.6, process: { label: "焯西兰花", seconds: 1, animation: "blanch" } },
  { id: "carrot", name: "胡萝卜", emoji: "🥕", plateName: "胡萝卜汁", plateEmoji: "🍹", category: "蔬菜", calories: 41, protein: 0.9, fat: 0.2, carbs: 9.6, fiber: 2.8, process: { label: "榨胡萝卜汁", seconds: 1.5, station: "juicer", animation: "juice" } },
  { id: "avocado", name: "牛油果", emoji: "🥑", category: "配料", calories: 160, protein: 2, fat: 14.7, carbs: 8.5, fiber: 6.7, process: { label: "切牛油果", seconds: 1, station: "cutting", animation: "chop" } },
  { id: "nuts", name: "坚果", emoji: "🥜", category: "配料", calories: 579, protein: 21.2, fat: 49.9, carbs: 21.6, fiber: 12.5 }
];

// 商店食材：初始不会出现在食材栏，玩家用金币购买后才会解锁。
// 结构与 INGREDIENTS 保持一致，因此解锁后可直接参与加工、营养统计和评分。
const SHOP_INGREDIENTS = [
  {
    id: "cucumber",
    name: "黄瓜",
    emoji: "🥒",
    category: "蔬菜",
    price: 42,
    shopNote: "低热量、清爽补水，适合轻卡和高纤维需求。",
    calories: 16,
    protein: 0.7,
    fat: 0.1,
    carbs: 3.6,
    fiber: 0.5,
    process: { label: "切黄瓜", seconds: 1, station: "cutting", animation: "chop" }
  },
  {
    id: "quinoa",
    name: "藜麦",
    emoji: "🌾",
    category: "主食",
    price: 68,
    shopNote: "主食升级款，能提供碳水、蛋白质和膳食纤维。",
    calories: 120,
    protein: 4.4,
    fat: 1.9,
    carbs: 21.3,
    fiber: 2.8,
    process: { label: "煮藜麦", seconds: 1.5, animation: "boil" }
  },
  {
    id: "salmon",
    name: "三文鱼",
    emoji: "🐟",
    category: "蛋白",
    price: 96,
    shopNote: "优质蛋白和脂肪来源，适合高蛋白但要注意总脂肪。",
    calories: 208,
    protein: 20,
    fat: 13,
    carbs: 0,
    fiber: 0,
    process: { label: "煎三文鱼", seconds: 2, animation: "stir" }
  },
  {
    id: "greek_yogurt",
    name: "希腊酸奶",
    emoji: "🥛",
    category: "蛋白",
    price: 58,
    shopNote: "无需加工的蛋白补充，适合低油脂配餐。",
    calories: 97,
    protein: 10,
    fat: 0.4,
    carbs: 3.6,
    fiber: 0
  }
];

/*
 * 顾客评分规则：
 * targets 中每个字段是 [理想下限, 理想上限]。
 * weights 控制该营养指标对当前顾客的重要程度。
 * 科普反馈会优先指出偏离目标最明显的一项。
 */
const CUSTOMERS = [
  {
    id: "customer_01", name: "小雨", role: "下午有课的学生", emoji: "👩🏻‍🎓",
    dialogue: "我想瘦一点，但下午还要上课，不想饿得太快。",
    hint: "清爽耐饿，蛋白质和膳食纤维都要照顾到。",
    targets: { calories: [270, 390], protein: [24, 42], fat: [3, 15], carbs: [20, 48], fiber: [5, 12] },
    weights: { calories: 1.2, protein: 1.35, fat: 0.9, carbs: 0.8, fiber: 1.35 }
  },
  {
    id: "customer_02", name: "阿拓", role: "健身爱好者", emoji: "🏋🏻",
    dialogue: "我刚健身完，有没有适合恢复的？",
    hint: "训练后需要优质蛋白，也别忘了补充适量碳水。",
    targets: { calories: [300, 460], protein: [32, 55], fat: [2, 14], carbs: [22, 55], fiber: [3, 10] },
    weights: { calories: 0.8, protein: 1.55, fat: 1.2, carbs: 1.2, fiber: 0.65 }
  },
  {
    id: "customer_03", name: "林姐", role: "轻卡挑战者", emoji: "👩🏻",
    dialogue: "我只想要一份最瘦的，越低卡越好。",
    hint: "低卡不等于挨饿，至少保留蛋白质和饱腹感。",
    targets: { calories: [170, 290], protein: [20, 38], fat: [1, 11], carbs: [8, 32], fiber: [4, 11] },
    weights: { calories: 1.55, protein: 1.25, fat: 1.15, carbs: 0.65, fiber: 1.1 }
  },
  {
    id: "customer_04", name: "老周", role: "办公室职员", emoji: "👨🏻‍💻",
    dialogue: "我最近总是下午饿，想吃得健康一点。",
    hint: "搭配纤维丰富的蔬菜和适中的主食，更扛饿。",
    targets: { calories: [310, 470], protein: [18, 38], fat: [4, 18], carbs: [32, 64], fiber: [7, 16] },
    weights: { calories: 0.8, protein: 0.95, fat: 0.7, carbs: 1.05, fiber: 1.55 }
  },
  {
    id: "customer_05", name: "果果", role: "加班设计师", emoji: "👩🏻‍💻",
    dialogue: "今晚还要赶方案，想吃饱一点，但别太腻。",
    hint: "兼顾主食、蛋白质和蔬菜，脂肪不要堆太高。",
    targets: { calories: [360, 520], protein: [24, 44], fat: [4, 17], carbs: [36, 68], fiber: [5, 14] },
    weights: { calories: 1, protein: 1, fat: 1.25, carbs: 1.1, fiber: 0.8 }
  },
  {
    id: "customer_06", name: "陈叔", role: "饭后散步常客", emoji: "👨🏻",
    dialogue: "最近吃得有点油，今天帮我配清淡些。",
    hint: "控制脂肪和酱料，食材本身的鲜味也很好。",
    targets: { calories: [220, 390], protein: [18, 38], fat: [1, 9], carbs: [15, 48], fiber: [4, 12] },
    weights: { calories: 0.9, protein: 0.85, fat: 1.65, carbs: 0.65, fiber: 1.05 }
  },
  {
    id: "customer_07", name: "安安", role: "素食新手", emoji: "🧑🏻",
    dialogue: "今天不想吃肉，也想来一份有营养的。",
    hint: "植物蛋白与蔬菜搭配，也能做出扎实的一餐。",
    targets: { calories: [250, 430], protein: [14, 30], fat: [5, 18], carbs: [20, 52], fiber: [6, 15] },
    weights: { calories: 0.7, protein: 1.25, fat: 0.7, carbs: 0.75, fiber: 1.35 },
    allowedCategories: ["主食", "蔬菜", "配料"],
    restrictedIds: ["egg"]
  },
  {
    id: "customer_08", name: "晨晨", role: "跑步社成员", emoji: "🏃🏻",
    dialogue: "我一会儿要去跑步，想补点能量又不撑肚子。",
    hint: "跑步前选择适量碳水，搭配别太油腻。",
    targets: { calories: [240, 390], protein: [12, 30], fat: [1, 11], carbs: [36, 64], fiber: [3, 9] },
    weights: { calories: 0.9, protein: 0.65, fat: 1.15, carbs: 1.55, fiber: 0.65 }
  },
  {
    id: "customer_09", name: "米娅", role: "备考高中生", emoji: "👩🏻‍🏫",
    dialogue: "下午要连着刷题，想吃得清爽但脑子有能量。",
    hint: "适量主食搭配蛋白质，别让脂肪拖慢状态。",
    targets: { calories: [300, 450], protein: [18, 36], fat: [3, 14], carbs: [35, 70], fiber: [4, 12] },
    weights: { calories: 0.9, protein: 1.05, fat: 0.85, carbs: 1.35, fiber: 0.9 }
  },
  {
    id: "customer_10", name: "涛哥", role: "增肌新手", emoji: "💪🏻",
    dialogue: "我想增点肌肉，今天这顿蛋白质能不能扎实一点？",
    hint: "优先保证蛋白质，热量可以稍高，但脂肪别爆表。",
    targets: { calories: [380, 620], protein: [40, 72], fat: [5, 20], carbs: [20, 60], fiber: [2, 10] },
    weights: { calories: 0.75, protein: 1.8, fat: 1.05, carbs: 0.75, fiber: 0.55 }
  },
  {
    id: "customer_11", name: "小贝", role: "久坐剪辑师", emoji: "🧑🏻‍💻",
    dialogue: "我坐了一上午，想吃轻一点，但不要只有菜叶子。",
    hint: "控制热量和脂肪，同时留一点蛋白质维持饱腹感。",
    targets: { calories: [220, 360], protein: [18, 36], fat: [1, 10], carbs: [12, 42], fiber: [5, 13] },
    weights: { calories: 1.25, protein: 1.15, fat: 1.25, carbs: 0.75, fiber: 1.05 }
  },
  {
    id: "customer_12", name: "娜娜", role: "瑜伽老师", emoji: "🧘🏻‍♀️",
    dialogue: "课后想吃点植物感强的，清爽、有纤维就好。",
    hint: "蔬菜和植物蛋白更适合她，脂肪保持适中。",
    targets: { calories: [240, 410], protein: [12, 30], fat: [3, 16], carbs: [18, 52], fiber: [7, 16] },
    weights: { calories: 0.75, protein: 0.9, fat: 0.85, carbs: 0.8, fiber: 1.75 },
    allowedCategories: ["主食", "蔬菜", "配料"],
    restrictedIds: ["chicken_breast", "shrimp", "egg"]
  },
  {
    id: "customer_13", name: "阿杰", role: "夜跑达人", emoji: "🏃🏻‍♂️",
    dialogue: "晚上要跑十公里，想先吃点顶用的，不要太油。",
    hint: "跑前以碳水为主，蛋白质适中，脂肪尽量低。",
    targets: { calories: [330, 520], protein: [14, 34], fat: [1, 12], carbs: [50, 86], fiber: [3, 10] },
    weights: { calories: 0.85, protein: 0.7, fat: 1.15, carbs: 1.75, fiber: 0.55 }
  },
  {
    id: "customer_14", name: "梁姨", role: "控油常客", emoji: "👩🏻‍🦱",
    dialogue: "最近体检说要少油，帮我做一份不腻的吧。",
    hint: "脂肪是重点控制项，蛋白质和纤维也要保留。",
    targets: { calories: [230, 390], protein: [18, 38], fat: [1, 8], carbs: [16, 50], fiber: [5, 13] },
    weights: { calories: 0.95, protein: 1.0, fat: 1.85, carbs: 0.65, fiber: 1.05 }
  },
  {
    id: "customer_15", name: "可可", role: "轻食打卡博主", emoji: "📷",
    dialogue: "想要一份颜色好看、健康感强的轻食，拍照也要上镜。",
    hint: "多一点蔬果和纤维，营养均衡比单一低卡更重要。",
    targets: { calories: [260, 430], protein: [14, 34], fat: [3, 16], carbs: [20, 58], fiber: [8, 18] },
    weights: { calories: 0.75, protein: 0.85, fat: 0.8, carbs: 0.85, fiber: 1.75 }
  },
  {
    id: "customer_16", name: "石头", role: "篮球队员", emoji: "⛹🏻",
    dialogue: "训练前没吃饭，现在想要一份能量足一点的。",
    hint: "热量、碳水和蛋白质都要够，脂肪别过高。",
    targets: { calories: [420, 660], protein: [30, 60], fat: [5, 22], carbs: [45, 90], fiber: [3, 12] },
    weights: { calories: 1.1, protein: 1.35, fat: 0.8, carbs: 1.3, fiber: 0.55 }
  },
  {
    id: "customer_17", name: "小满", role: "早餐吃少了的上班族", emoji: "🙋🏻‍♀️",
    dialogue: "早上就喝了咖啡，现在有点饿，但不想吃太撑。",
    hint: "适中热量加高纤维，搭一点蛋白质更稳。",
    targets: { calories: [280, 440], protein: [16, 36], fat: [3, 15], carbs: [28, 60], fiber: [7, 16] },
    weights: { calories: 0.9, protein: 1.0, fat: 0.8, carbs: 0.95, fiber: 1.45 }
  },
  {
    id: "customer_18", name: "南风", role: "低碳尝试者", emoji: "🧑🏻‍🔬",
    dialogue: "我今天想少吃点主食，但蛋白质不能太低。",
    hint: "碳水控制在较低区间，蛋白质和纤维要补上。",
    targets: { calories: [260, 430], protein: [26, 50], fat: [3, 18], carbs: [5, 28], fiber: [4, 13] },
    weights: { calories: 0.8, protein: 1.45, fat: 0.8, carbs: 1.65, fiber: 1.0 }
  },
  {
    id: "customer_19", name: "朵朵", role: "不爱吃肉的学生", emoji: "👧🏻",
    dialogue: "今天不想吃肉，想要清爽一点，但还是要有点饱。",
    hint: "避开肉类，用豆腐、主食和蔬菜搭配饱腹感。",
    targets: { calories: [240, 420], protein: [12, 30], fat: [3, 17], carbs: [24, 60], fiber: [6, 15] },
    weights: { calories: 0.8, protein: 1.0, fat: 0.75, carbs: 1.0, fiber: 1.35 },
    allowedCategories: ["主食", "蔬菜", "配料"],
    restrictedIds: ["chicken_breast", "shrimp"]
  },
  {
    id: "customer_20", name: "周燃", role: "午休前赶时间", emoji: "🧑🏻‍💼",
    dialogue: "我马上开会，想要一份简单、不犯困的午餐。",
    hint: "别过高热量，蛋白质适中，碳水和脂肪都要稳。",
    targets: { calories: [250, 410], protein: [18, 40], fat: [2, 13], carbs: [18, 50], fiber: [4, 12] },
    weights: { calories: 1.15, protein: 1.05, fat: 1.15, carbs: 0.9, fiber: 0.85 }
  }
];

const GAME_RULES = {
  maxIngredients: 4,
  scoreGrades: [
    { min: 90, grade: "S", coins: 30 },
    { min: 76, grade: "A", coins: 20 },
    { min: 58, grade: "B", coins: 12 },
    { min: 0, grade: "C", coins: 6 }
  ],
  highScoreGrades: ["S", "A"]
};
