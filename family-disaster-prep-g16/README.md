# 第十六組：家庭防災生存小遊戲（雙語・災害場景・結局插畫版）
# Family Disaster Preparedness Simulator (Bilingual & Illustrated)

## 專案特色
- **保留第 16 組核心機制**：50 項防災物資挑選恰好 10 項、初始生命值 `HP = 10`、5 日生存模擬（Day 1 主災難、Day 2–4 隨機災後事件不重複、Day 5 緊急撤離）、家庭成員隱含條件檢查（長者處方藥／假牙清潔錠／成人紙尿褲；學生安撫桌遊或撲克牌）、受困／搜救隊神救援提前脫困、生存手札與缺口警示。
- **新增雙語即時切換（中文 / EN）**：支援中英文即時切換介面、設定、事件、日誌與結局提示。
- **新增災害情境插畫與五款結局插畫**：
  - 9 種災害情境以本地向量插畫呈現，無外部破圖風險。
  - `static/images/endings/` 依序對應：
    1. 死亡結局：`death_ending.jpg`
    2. 一般成年人生還結局（其一）：`adult_ending_1.jpg`
    3. 一般成年人生還結局（其二）：`adult_ending_2.jpg`
    4. 長輩生還結局：`senior_ending.jpg`
    5. 未成年學童生還結局：`student_ending.jpg`

## 本機執行
```bash
pip install -r requirements.txt
python app.py
```
開啟 `http://127.0.0.1:5000` 即可遊玩。

## Codex 上傳 GitHub 與 OnRender 部署
1. 在專案目錄執行：
   ```bash
   git init
   git add .
   git commit -m "feat: integrate bilingual mode, disaster visuals, and ending illustrations"
   git branch -M main
   git remote add origin https://github.com/<你的帳號>/<你的儲存庫>.git
   git push -u origin main
   ```
2. 前往 Render（OnRender）建立 **Web Service** 或 **Blueprint**，連結此 GitHub 儲存庫。
3. 確認 Build Command 為 `pip install -r requirements.txt`、Start Command 為 `gunicorn app:app`、Health Check Path 為 `/healthz`，即可完成部署。
