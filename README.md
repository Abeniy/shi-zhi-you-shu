# 食之有数：轻食店 MVP

一个可以直接双击 `index.html` 运行的原生 HTML 小游戏原型。当前阶段仅包含轻食店。

## 运行方式

直接用浏览器打开 `index.html`。本项目不需要安装依赖，也不需要启动本地服务器。

## 如何替换素材

所有素材路径集中在 `data.js` 顶部的 `ASSETS` 对象。把正式图片放入对应路径即可，例如：

- `assets/bg/light_food_shop.png`
- `assets/characters/customer_01.png`
- `assets/food/brown_rice.png`
- `assets/icons/protein.png`

缺少图片时，界面会自动回退为 emoji 或 CSS 占位样式，不影响游戏运行。

## 如何新增顾客

在 `data.js` 的 `CUSTOMERS` 数组末尾增加一项。每位顾客需要台词、提示，以及五项营养目标区间 `targets` 和重要程度 `weights`。目标区间格式为 `[下限, 上限]`。

## 如何新增食材

在 `data.js` 的 `INGREDIENTS` 数组末尾增加一项，并在 `ASSETS.food` 中增加同名素材路径。每项食材需要填写五项营养值：`calories`、`protein`、`fat`、`carbs`、`fiber`。

如果食材需要先进锅处理，再加入 `process` 配置：

```js
process: { label: "煎鸡胸肉", seconds: 4 }
```

不写 `process` 的食材会直接进入餐盘。需要使用其他设备时，可以加 `station`：

```js
process: { label: "切番茄", seconds: 2, station: "cutting", animation: "chop" }
process: { label: "榨胡萝卜汁", seconds: 3, station: "juicer", animation: "juice" }
```

## 如何调整评分规则

- 修改顾客的 `targets` 可以改变理想营养区间。
- 修改顾客的 `weights` 可以改变各指标的重要程度。
- 修改 `GAME_RULES.scoreGrades` 可以调整 S、A、B、C 的分数线和金币奖励。
- 评分算法位于 `game.js` 的 `calculateScore()`，目前采用“落在区间内得满分，偏离区间逐步扣分”的方式。
