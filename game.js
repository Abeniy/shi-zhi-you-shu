/*
 * 食之有数 - 轻食店 MVP 逻辑
 * 这是一个无构建步骤的原生 JavaScript 文件，直接打开 index.html 即可运行。
 */

const state = {
  customerIndex: 0,
  selectedIds: [],
  coins: 0,
  served: 0,
  streak: 0,
  patience: 100,
  patienceTimer: null,
  processingId: null,
  processingTimer: null,
  submitted: false,
  hasStarted: false,
  ingredientPage: 0,
  unlockedIngredientIds: [],
  notebookRecords: []
};

const INGREDIENTS_PER_PAGE = 13;
const els = {};

document.addEventListener("DOMContentLoaded", initGame);

function initGame() {
  cacheElements();
  applyConfiguredAssets();
  renderIngredientCards();
  renderNutritionGrid();
  bindEvents();
  renderCustomer();
  updatePlate();
  updateIngredientCards();
  updateNutrition();
  updatePatience();
  updateShopCounters();
}

function applyConfiguredAssets() {
  // 背景图也从 ASSETS 注入，保证正式素材接入时只需修改 data.js。
  document.body.style.setProperty("--shop-background", `url("${ASSETS.background}")`);
}

function cacheElements() {
  [
    "start-screen", "start-button", "coin-count", "served-count", "streak-count", "notebook-button", "notebook-count",
    "shop-button", "shop-unlock-count", "shop-modal", "shop-close", "shop-list", "shop-coin-count",
    "customer-image", "customer-placeholder",
    "customer-name", "customer-role", "customer-dialogue", "customer-hint", "patience-text",
    "patience-bar", "plate-count", "plate", "empty-plate", "ingredient-grid",
    "ingredient-prev", "ingredient-next", "nutrition-grid",
    "pot-station", "pot-emoji", "pan-animation", "pot-title", "pot-status", "pot-progress-bar",
    "juicer-station", "juice-animation", "juicer-title", "juicer-status", "juicer-progress-bar",
    "cutting-station", "cutting-animation", "cutting-title", "cutting-status", "cutting-progress-bar",
    "clear-button", "submit-button", "toast", "result-modal", "result-grade", "result-comment",
    "result-coins", "result-science", "result-details", "next-button", "notebook-modal",
    "notebook-close", "notebook-list"
  ].forEach((id) => {
    els[id] = document.getElementById(id);
  });
}

function bindEvents() {
  els["start-button"].addEventListener("click", startGame);
  els["clear-button"].addEventListener("click", clearPlate);
  els["submit-button"].addEventListener("click", submitMeal);
  els["next-button"].addEventListener("click", nextCustomer);
  els["notebook-button"].addEventListener("click", openNotebook);
  els["notebook-close"].addEventListener("click", closeNotebook);
  els["shop-button"].addEventListener("click", openShop);
  els["shop-close"].addEventListener("click", closeShop);
  els["ingredient-prev"].addEventListener("click", () => changeIngredientPage(-1));
  els["ingredient-next"].addEventListener("click", () => changeIngredientPage(1));
}

function startGame() {
  if (state.hasStarted) return;
  state.hasStarted = true;
  els["start-screen"].classList.add("hidden");
  startRound();
}

function startRound() {
  cancelProcessing();
  state.selectedIds = [];
  state.submitted = false;
  state.patience = 100;
  els["result-modal"].classList.add("hidden");
  renderCustomer();
  updatePlate();
  updateIngredientCards();
  updateNutrition();
  updatePatience();
  startPatienceTimer();
}

function getCurrentCustomer() {
  return CUSTOMERS[state.customerIndex % CUSTOMERS.length];
}

function renderCustomer() {
  const customer = getCurrentCustomer();
  els["customer-name"].textContent = customer.name;
  els["customer-role"].textContent = customer.role;
  els["customer-dialogue"].textContent = `“${customer.dialogue}”`;
  els["customer-hint"].textContent = customer.hint;
  setImageWithFallback(
    els["customer-image"],
    ASSETS.customers[customer.id],
    els["customer-placeholder"],
    customer.emoji
  );
}

function renderIngredientCards() {
  const availableIngredients = getAvailableIngredients();
  const totalPages = getIngredientPageCount();
  state.ingredientPage = Math.min(state.ingredientPage, totalPages - 1);
  const pageStart = state.ingredientPage * INGREDIENTS_PER_PAGE;
  const pageIngredients = availableIngredients.slice(pageStart, pageStart + INGREDIENTS_PER_PAGE);

  els["ingredient-grid"].innerHTML = "";
  pageIngredients.forEach((ingredient) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "ingredient-card";
    card.dataset.id = ingredient.id;
    card.setAttribute("aria-pressed", "false");
    card.innerHTML = `
      <span class="ingredient-basket">
        <img alt="" src="${ASSETS.food[ingredient.id] || ""}">
        <i class="pile-item pile-item-1">${ingredient.emoji}</i>
        <i class="pile-item pile-item-2">${ingredient.emoji}</i>
        <i class="pile-item pile-item-3">${ingredient.emoji}</i>
        <i class="pile-item pile-item-4">${ingredient.emoji}</i>
        <i class="pile-item pile-item-5">${ingredient.emoji}</i>
      </span>
      <span class="ingredient-name">${ingredient.name}</span>
      <span class="ingredient-count-badge" aria-hidden="true"></span>
    `;
    const image = card.querySelector("img");
    image.addEventListener("load", () => card.classList.add("has-image"));
    image.addEventListener("error", () => {
      image.hidden = true;
      card.classList.remove("has-image");
    });
    card.addEventListener("click", () => toggleIngredient(ingredient.id));
    els["ingredient-grid"].appendChild(card);
  });
  updateIngredientPager();
}

function getIngredientPageCount() {
  return Math.max(1, Math.ceil(getAvailableIngredients().length / INGREDIENTS_PER_PAGE));
}

function changeIngredientPage(direction) {
  const totalPages = getIngredientPageCount();
  state.ingredientPage = Math.min(Math.max(state.ingredientPage + direction, 0), totalPages - 1);
  renderIngredientCards();
  updateIngredientCards();
}

function updateIngredientPager() {
  const totalPages = getIngredientPageCount();
  els["ingredient-prev"].disabled = state.ingredientPage === 0;
  els["ingredient-next"].disabled = state.ingredientPage >= totalPages - 1;
}

function renderNutritionGrid() {
  els["nutrition-grid"].innerHTML = NUTRIENTS.map((nutrient) => `
    <article class="nutrition-item">
      <div class="nutrition-icon">
        <img src="${ASSETS.icons[nutrient.key] || ""}" alt="">
        <span>${nutrient.emoji}</span>
      </div>
      <div class="nutrition-content">
        <small>
          <span>${nutrient.label}</span>
          <em>${getDailyReferenceText(nutrient.key)}</em>
        </small>
        <p>
          <span><b id="nutrition-${nutrient.key}">0</b> ${nutrient.unit}</span>
          <strong id="nutrition-${nutrient.key}-percent">0%</strong>
        </p>
        <span class="nutrition-bar" aria-hidden="true">
          <i id="nutrition-${nutrient.key}-bar"></i>
        </span>
      </div>
    </article>
  `).join("");

  els["nutrition-grid"].querySelectorAll("img").forEach((image) => {
    image.addEventListener("load", () => image.parentElement.classList.add("has-image"));
    image.addEventListener("error", () => {
      image.hidden = true;
      image.parentElement.classList.remove("has-image");
    });
  });
}

function getDailyReferenceText(key) {
  const reference = DAILY_REFERENCE_VALUES[key];
  return reference ? `每日 ${reference.value}${reference.unit}` : "未设置";
}

function toggleIngredient(id) {
  if (state.submitted) return;
  const ingredient = getIngredient(id);

  if (state.processingId === id) {
    showToast(`${ingredient.name}正在处理中`);
    return;
  } else if (state.processingId) {
    showToast("锅里已经有食材了，稍等一下");
    return;
  } else if (state.selectedIds.length >= GAME_RULES.maxIngredients) {
    showToast(`餐盘最多放 ${GAME_RULES.maxIngredients} 份食材`);
    return;
  } else if (ingredient.process) {
    startProcessing(ingredient);
    return;
  } else if (state.selectedIds.length < GAME_RULES.maxIngredients) {
    state.selectedIds.push(id);
  }

  updatePlate();
  updateIngredientCards();
  updateNutrition();
}

function updateIngredientCards() {
  document.querySelectorAll(".ingredient-card").forEach((card) => {
    const count = getSelectedCount(card.dataset.id);
    const isSelected = count > 0;
    const isProcessing = state.processingId === card.dataset.id;
    const badge = card.querySelector(".ingredient-count-badge");
    card.classList.toggle("selected", isSelected);
    card.classList.toggle("processing", isProcessing);
    card.setAttribute("aria-pressed", String(isSelected));
    badge.textContent = count > 0 ? `x${count}` : "";
  });
}

function updatePlate() {
  els["plate-count"].textContent = state.selectedIds.length;
  els["plate"].querySelectorAll(".plate-food").forEach((item) => item.remove());
  els["empty-plate"].hidden = state.selectedIds.length > 0;

  state.selectedIds.forEach((id, index) => {
    const ingredient = getIngredient(id);
    const food = document.createElement("button");
    food.type = "button";
    food.className = `plate-food plate-position-${index + 1}`;
    food.title = `移除${ingredient.plateName || ingredient.name}`;
    food.innerHTML = `
      <img alt="" src="${ASSETS.food[id] || ""}">
      <span>${ingredient.plateEmoji || ingredient.emoji}</span>
      <small>${ingredient.plateName || ingredient.name}</small>
    `;
    const image = food.querySelector("img");
    image.addEventListener("load", () => food.classList.add("has-image"));
    image.addEventListener("error", () => {
      image.hidden = true;
      food.classList.remove("has-image");
    });
    food.addEventListener("click", () => removePlateServing(index));
    els["plate"].appendChild(food);
  });
}

function getTotals() {
  return state.selectedIds.reduce((totals, id) => {
    const ingredient = getIngredient(id);
    NUTRIENTS.forEach(({ key }) => {
      totals[key] += ingredient[key];
    });
    return totals;
  }, { calories: 0, protein: 0, fat: 0, carbs: 0, fiber: 0 });
}

function updateNutrition() {
  const totals = getTotals();
  NUTRIENTS.forEach(({ key }) => {
    const rawValue = totals[key];
    const value = key === "calories" ? Math.round(rawValue) : rawValue.toFixed(1);
    const reference = DAILY_REFERENCE_VALUES[key];
    const percent = reference ? Math.round((rawValue / reference.value) * 100) : 0;
    const bar = document.getElementById(`nutrition-${key}-bar`);

    document.getElementById(`nutrition-${key}`).textContent = value;
    document.getElementById(`nutrition-${key}-percent`).textContent = `${percent}%`;

    if (bar) {
      bar.style.width = `${Math.min(percent, 100)}%`;
      bar.classList.toggle("is-over", percent > 100);
    }
  });
}

function clearPlate() {
  if (state.submitted || (state.selectedIds.length === 0 && !state.processingId)) return;
  cancelProcessing();
  state.selectedIds = [];
  updatePlate();
  updateIngredientCards();
  updateNutrition();
}

function getIngredient(id) {
  return getAllIngredients().find((item) => item.id === id);
}

function getAllIngredients() {
  return [...INGREDIENTS, ...SHOP_INGREDIENTS];
}

function getAvailableIngredients() {
  return [
    ...INGREDIENTS,
    ...SHOP_INGREDIENTS.filter((ingredient) => state.unlockedIngredientIds.includes(ingredient.id))
  ];
}

function isShopIngredientUnlocked(id) {
  return state.unlockedIngredientIds.includes(id);
}

function getSelectedCount(id) {
  return state.selectedIds.filter((selectedId) => selectedId === id).length;
}

function removePlateServing(index) {
  if (state.submitted) return;
  state.selectedIds.splice(index, 1);
  updatePlate();
  updateIngredientCards();
  updateNutrition();
}

function startProcessing(ingredient) {
  state.processingId = ingredient.id;
  const station = getProcessStation(ingredient);
  const seconds = ingredient.process.seconds;

  if (station === "juicer") {
    els["juicer-station"].classList.add("is-juicing");
    restartProgress(els["juicer-progress-bar"], seconds);
    renderJuiceAnimation(ingredient);
    els["juicer-title"].textContent = ingredient.process.label;
    els["juicer-status"].textContent = `${ingredient.name}榨汁中...`;
  } else if (station === "cutting") {
    els["cutting-station"].classList.add("is-cutting");
    restartProgress(els["cutting-progress-bar"], seconds);
    renderCuttingAnimation(ingredient);
    els["cutting-title"].textContent = ingredient.process.label;
    els["cutting-status"].textContent = `${ingredient.name}切配中...`;
  } else {
    els["pot-station"].classList.add("is-cooking");
    restartProgress(els["pot-progress-bar"], seconds);
    els["pot-emoji"].textContent = ingredient.emoji;
    renderPanAnimation(ingredient);
    els["pot-title"].textContent = ingredient.process.label;
    els["pot-status"].textContent = `${ingredient.name}处理中...`;
  }

  updateIngredientCards();
  showToast(`${ingredient.name}需要先${ingredient.process.label}`);

  state.processingTimer = window.setTimeout(() => {
    finishProcessing(ingredient.id);
  }, seconds * 1000);
}

function finishProcessing(id) {
  const ingredient = getIngredient(id);
  state.processingId = null;
  state.processingTimer = null;
  resetPot();

  if (state.submitted) return;
  if (state.selectedIds.length >= GAME_RULES.maxIngredients) {
    showToast(`${ingredient.name}处理好了，但餐盘已满`);
  } else {
    state.selectedIds.push(id);
    showToast(`${ingredient.name}处理完成，已加入餐盘`);
  }

  updatePlate();
  updateIngredientCards();
  updateNutrition();
}

function cancelProcessing() {
  if (state.processingTimer) {
    window.clearTimeout(state.processingTimer);
  }
  state.processingId = null;
  state.processingTimer = null;
  resetPot();
}

function resetPot() {
  els["pot-station"].classList.remove("is-cooking");
  els["pot-emoji"].textContent = "🍲";
  els["pan-animation"].className = "pan-animation";
  els["pan-animation"].innerHTML = "";
  els["pot-title"].textContent = "加工锅";
  els["pot-status"].textContent = "可处理熟制食材";
  els["pot-progress-bar"].style.animation = "none";

  els["juicer-station"].classList.remove("is-juicing");
  els["juice-animation"].innerHTML = "";
  els["juicer-title"].textContent = "榨汁机";
  els["juicer-status"].textContent = "可处理蔬果类食材";
  els["juicer-progress-bar"].style.animation = "none";

  els["cutting-station"].classList.remove("is-cutting");
  els["cutting-animation"].innerHTML = "";
  els["cutting-title"].textContent = "切菜板";
  els["cutting-status"].textContent = "可处理冷食食材";
  els["cutting-progress-bar"].style.animation = "none";
}

function renderPanAnimation(ingredient) {
  const animation = ingredient.process.animation || "stir";
  els["pan-animation"].className = `pan-animation is-${animation}`;
  els["pan-animation"].innerHTML = Array.from({ length: 7 }, (_, index) => `
    <span class="pan-bit pan-bit-${index + 1}">${ingredient.emoji}</span>
  `).join("");
}

function renderJuiceAnimation(ingredient) {
  els["juice-animation"].innerHTML = `
    <span class="juice-piece juice-piece-1">${ingredient.emoji}</span>
    <span class="juice-piece juice-piece-2">${ingredient.emoji}</span>
    <span class="juice-piece juice-piece-3">${ingredient.emoji}</span>
    <span class="juice-stream"></span>
    <span class="juice-cup"></span>
  `;
}

function renderCuttingAnimation(ingredient) {
  els["cutting-animation"].innerHTML = `
    <span class="knife">🔪</span>
    <span class="cut-piece cut-piece-1">${ingredient.emoji}</span>
    <span class="cut-piece cut-piece-2">${ingredient.emoji}</span>
    <span class="cut-piece cut-piece-3">${ingredient.emoji}</span>
    <span class="cut-piece cut-piece-4">${ingredient.emoji}</span>
  `;
}

function getProcessStation(ingredient) {
  return ingredient.process.station || "pan";
}

function restartProgress(progressBar, seconds) {
  progressBar.style.animation = "none";
  // 强制刷新一次样式，让连续处理食材时进度条动画能重新开始。
  void progressBar.offsetWidth;
  progressBar.style.animation = `cookProgress ${seconds}s linear forwards`;
}

/*
 * 区间评分：落入目标区间可获得满分，偏离越远扣分越多。
 * 每个顾客有独立目标区间与权重，因此同一餐盘对不同顾客结果不同。
 */
function calculateScore(customer, totals) {
  let earned = 0;
  let weightSum = 0;
  const details = [];

  NUTRIENTS.forEach(({ key, label, unit }) => {
    const [min, max] = customer.targets[key];
    const weight = customer.weights[key] || 1;
    const value = totals[key];
    const spread = Math.max(max - min, 1);
    let ratio = 1;
    let direction = "合适";

    if (value < min) {
      ratio = Math.max(0, 1 - ((min - value) / spread) * 1.35);
      direction = "偏低";
    } else if (value > max) {
      ratio = Math.max(0, 1 - ((value - max) / spread) * 1.35);
      direction = "偏高";
    }

    earned += ratio * weight;
    weightSum += weight;
    details.push({ key, label, unit, value, min, max, direction, ratio, weight });
  });

  // 特殊饮食偏好会独立扣分，例如素食顾客不希望餐盘中出现肉类或鸡蛋。
  const restrictedCount = state.selectedIds.filter((id) => {
    const ingredient = getIngredient(id);
    const disallowedCategory = customer.allowedCategories && !customer.allowedCategories.includes(ingredient.category);
    return disallowedCategory || (customer.restrictedIds || []).includes(id);
  }).length;

  const nutritionScore = (earned / weightSum) * 100;
  const finalScore = Math.max(0, Math.round(nutritionScore - restrictedCount * 28));
  return { score: finalScore, details, restrictedCount };
}

function submitMeal() {
  if (state.submitted) return;
  if (state.processingId) {
    showToast("锅里的食材还没处理好");
    return;
  }
  if (state.selectedIds.length === 0) {
    showToast("餐盘还是空的，先选几样食材吧");
    return;
  }

  state.submitted = true;
  stopPatienceTimer();
  const customer = getCurrentCustomer();
  const totals = getTotals();
  const result = calculateScore(customer, totals);
  const gradeRule = GAME_RULES.scoreGrades.find((rule) => result.score >= rule.min);
  const patienceBonus = state.patience >= 55 ? 3 : 0;
  const coins = gradeRule.coins + patienceBonus;
  const feedback = buildResultFeedback(customer, result, gradeRule.grade);

  state.coins += coins;
  state.served += 1;
  state.streak = GAME_RULES.highScoreGrades.includes(gradeRule.grade) ? state.streak + 1 : 0;
  addNotebookRecord(customer, result, gradeRule.grade, coins, feedback);
  updateTopbar();
  showResult(customer, result, gradeRule.grade, coins, feedback);
}

function showResult(customer, result, grade, coins, feedback) {
  els["result-grade"].textContent = grade;
  els["result-grade"].className = `result-grade grade-${grade.toLowerCase()}`;
  els["result-comment"].textContent = `${customer.name}：${feedback.comment}`;
  els["result-coins"].textContent = `+${coins} 🪙`;
  els["result-science"].textContent = feedback.scienceTip;
  els["result-details"].innerHTML = `<b>匹配度 ${result.score} 分</b><span>${makeDetailText(feedback.weakest)}</span>`;
  els["result-modal"].classList.remove("hidden");
}

function buildResultFeedback(customer, result, grade) {
  const weakest = [...result.details].sort((a, b) => (a.ratio * a.weight) - (b.ratio * b.weight))[0];
  const comments = {
    S: "太懂我了！清爽、均衡，吃完刚刚好。",
    A: "搭配得不错，我会吃得很安心。",
    B: "整体还可以，再调整一点会更适合我。",
    C: "好像和我今天想吃的不太一样，再试试吧。"
  };
  return {
    weakest,
    comment: comments[grade],
    scienceTip: makeScienceTip(weakest, result.restrictedCount)
  };
}

function addNotebookRecord(customer, result, grade, coins, feedback) {
  const isUnlocked = grade === "S";
  const record = {
    id: `${Date.now()}-${state.served}`,
    customerName: customer.name,
    customerRole: customer.role,
    customerEmoji: customer.emoji,
    dialogue: customer.dialogue,
    meal: getMealSummary(),
    grade,
    score: result.score,
    coins,
    comment: feedback.comment,
    noteTitle: isUnlocked ? "S级解锁知识" : "下次配餐提示",
    note: isUnlocked ? makeKnowledgeUnlock(feedback.weakest) : makePairingHint(feedback.weakest, result.restrictedCount)
  };
  state.notebookRecords.unshift(record);
  els["notebook-count"].textContent = state.notebookRecords.length;
}

function getMealSummary() {
  return state.selectedIds.map((id) => {
    const ingredient = getIngredient(id);
    return {
      name: ingredient.plateName || ingredient.name,
      emoji: ingredient.plateEmoji || ingredient.emoji
    };
  });
}

function openNotebook() {
  renderNotebook();
  els["notebook-modal"].classList.remove("hidden");
}

function closeNotebook() {
  els["notebook-modal"].classList.add("hidden");
}

function renderNotebook() {
  if (state.notebookRecords.length === 0) {
    els["notebook-list"].innerHTML = `<div class="notebook-empty">还没有服务记录。完成一次配餐后，这里会自动记录顾客、餐品和评价。</div>`;
    return;
  }

  els["notebook-list"].innerHTML = state.notebookRecords.map((record, index) => `
    <article class="notebook-entry">
      <div class="notebook-customer">
        <span class="notebook-avatar">${record.customerEmoji}</span>
        <div>
          <h3>${record.customerName}</h3>
          <small>${record.customerRole}</small>
        </div>
        <b class="notebook-grade grade-${record.grade.toLowerCase()}">${record.grade}</b>
      </div>
      <p class="notebook-dialogue">“${record.dialogue}”</p>
      <div class="notebook-meal">
        ${record.meal.map((item) => `<span>${item.emoji} ${item.name}</span>`).join("")}
      </div>
      <div class="notebook-result">
        <span>第 ${state.notebookRecords.length - index} 单 · ${record.score} 分 · +${record.coins} 金币</span>
        <p>${record.customerName}：${record.comment}</p>
      </div>
      <div class="notebook-note ${record.grade === "S" ? "is-unlocked" : ""}">
        <strong>${record.noteTitle}</strong>
        <p>${record.note}</p>
      </div>
    </article>
  `).join("");
}

function makeKnowledgeUnlock(weakest) {
  const knowledge = {
    calories: "热量的关键不是越低越好，而是和当下活动量匹配。轻食也需要给学习、工作和运动留出稳定能量。",
    protein: "蛋白质能帮助维持饱腹感，也参与肌肉修复。轻食里常见的优质来源有鸡胸肉、虾仁、鸡蛋和豆腐。",
    fat: "脂肪能提供必需脂肪酸，但坚果、牛油果和鸡蛋叠加时很容易拉高总脂肪，需要控制份量。",
    carbs: "碳水是快速可用的能量来源。糙米、红薯、玉米比纯糖更适合作为轻食主食。",
    fiber: "膳食纤维能延缓饥饿感，也让餐盘更有体积感。蔬菜、红薯、牛油果都能贡献纤维。"
  };
  return knowledge[weakest.key] || "均衡搭配比追求单一营养指标更重要。";
}

function makePairingHint(weakest, restrictedCount) {
  if (restrictedCount > 0) return "先看顾客有没有忌口或偏好，再考虑营养目标。饮食限制不满足会明显拉低评分。";
  if (weakest.direction === "偏低") return `${weakest.label}偏低。下次可以选择更能补充${weakest.label}的食材，让它靠近 ${weakest.min}-${weakest.max}${weakest.unit}。`;
  if (weakest.direction === "偏高") return `${weakest.label}偏高。下次减少容易拉高这一项的食材，让它回到 ${weakest.min}-${weakest.max}${weakest.unit}。`;
  return "这单基础搭配不错，下次可以进一步贴近顾客最重视的营养指标，冲击 S 级。";
}

function makeScienceTip(weakest, restrictedCount) {
  if (restrictedCount > 0) return "留意顾客的饮食偏好。营养搭配之外，适合对方的选择也很重要。";
  if (weakest.key === "calories" && weakest.direction === "偏低") return "热量并非越低越好。合理补充能量，才能维持学习、工作和运动状态。";
  if (weakest.key === "calories" && weakest.direction === "偏高") return "控制总热量时，可以减少高能量配料，把空间留给蔬菜和优质蛋白。";
  if (weakest.key === "protein" && weakest.direction === "偏低") return "蛋白质有助于维持饱腹感和身体修复，可以适量加入鸡胸肉、虾仁、鸡蛋或豆腐。";
  if (weakest.key === "fat" && weakest.direction === "偏高") return "脂肪也是身体需要的营养，但酱料、坚果和牛油果叠加时容易超量。";
  if (weakest.key === "carbs" && weakest.direction === "偏低") return "适量碳水可以提供稳定能量，糙米、红薯和玉米都是轻食中的常见选择。";
  if (weakest.key === "fiber" && weakest.direction === "偏低") return "膳食纤维能增加饱腹感，搭配蔬菜、红薯或牛油果会更均衡。";
  return "饮食搭配不用追求单一指标极致，适合当下需求的营养组合更重要。";
}

function makeDetailText(weakest) {
  if (weakest.direction === "合适") return "关键营养指标与顾客需求比较贴合";
  return `${weakest.label}${weakest.direction}，目标 ${weakest.min} - ${weakest.max}${weakest.unit}`;
}

function nextCustomer() {
  state.customerIndex = (state.customerIndex + 1) % CUSTOMERS.length;
  startRound();
}

function updateTopbar() {
  els["coin-count"].textContent = state.coins;
  els["served-count"].textContent = state.served;
  els["streak-count"].textContent = state.streak;
  updateShopCounters();
}

function openShop() {
  renderShop();
  els["shop-modal"].classList.remove("hidden");
}

function closeShop() {
  els["shop-modal"].classList.add("hidden");
}

function updateShopCounters() {
  els["shop-unlock-count"].textContent = `${state.unlockedIngredientIds.length}/${SHOP_INGREDIENTS.length}`;
  els["shop-coin-count"].textContent = state.coins;
}

function renderShop() {
  updateShopCounters();
  els["shop-list"].innerHTML = SHOP_INGREDIENTS.map((ingredient) => {
    const unlocked = isShopIngredientUnlocked(ingredient.id);
    const affordable = state.coins >= ingredient.price;
    const buttonText = unlocked ? "已解锁" : `${ingredient.price} 金币`;
    return `
      <article class="shop-item ${unlocked ? "is-unlocked" : ""}">
        <div class="shop-food">
          <span>${ingredient.emoji}</span>
          <div>
            <h3>${ingredient.name}</h3>
            <small>${ingredient.category} · ${ingredient.shopNote}</small>
          </div>
        </div>
        <div class="shop-nutrients">
          <span>${Math.round(ingredient.calories)} kcal</span>
          <span>蛋白 ${ingredient.protein}g</span>
          <span>脂肪 ${ingredient.fat}g</span>
          <span>碳水 ${ingredient.carbs}g</span>
          <span>纤维 ${ingredient.fiber}g</span>
        </div>
        <button
          class="shop-buy"
          type="button"
          data-id="${ingredient.id}"
          ${unlocked || !affordable ? "disabled" : ""}
        >${buttonText}</button>
      </article>
    `;
  }).join("");

  els["shop-list"].querySelectorAll(".shop-buy").forEach((button) => {
    button.addEventListener("click", () => buyShopIngredient(button.dataset.id));
  });
}

function buyShopIngredient(id) {
  const ingredient = SHOP_INGREDIENTS.find((item) => item.id === id);
  if (!ingredient || isShopIngredientUnlocked(id)) return;
  if (state.coins < ingredient.price) {
    showToast("金币不够，先多服务几位顾客吧");
    renderShop();
    return;
  }

  state.coins -= ingredient.price;
  state.unlockedIngredientIds.push(id);
  state.ingredientPage = getIngredientPageCount() - 1;
  renderIngredientCards();
  updateIngredientCards();
  updateTopbar();
  renderShop();
  showToast(`${ingredient.name}已解锁，可以在备餐台使用了`);
}

function startPatienceTimer() {
  stopPatienceTimer();
  state.patienceTimer = window.setInterval(() => {
    if (state.submitted) return;
    state.patience = Math.max(20, state.patience - 1);
    updatePatience();
  }, 1500);
}

function stopPatienceTimer() {
  if (state.patienceTimer) {
    window.clearInterval(state.patienceTimer);
    state.patienceTimer = null;
  }
}

function updatePatience() {
  els["patience-text"].textContent = `${state.patience}%`;
  els["patience-bar"].style.width = `${state.patience}%`;
  els["patience-bar"].classList.toggle("is-low", state.patience < 45);
}

function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => els.toast.classList.remove("show"), 1800);
}

// 图片加载失败时隐藏 img，并显示 emoji 占位，避免缺少美术资源导致页面崩溃。
function setImageWithFallback(image, src, placeholder, emoji) {
  placeholder.textContent = emoji;
  placeholder.hidden = false;
  image.hidden = true;
  image.onload = () => {
    image.hidden = false;
    placeholder.hidden = true;
  };
  image.onerror = () => {
    image.hidden = true;
    placeholder.hidden = false;
  };
  image.src = src || "";
}
