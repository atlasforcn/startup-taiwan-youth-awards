# 台灣大學創業競賽作品整理系統

這個 repo 是大學/青年創業競賽作品的整理網站。目前收錄教育部青年發展署 U-start 創新創業計畫、U-start 原漾計畫、Young 飛全球行動計畫、數位發展部數位產業署創業歸故里驗證輔導計畫、國科會 FITI 創新創業激勵計畫、教育部大專校院創新創業實戰模擬學習平臺，以及全國大專校院 Healthy x Happy 創新創業競賽近年官方績優/得獎/成功案例團隊，並標記哪些作品適合先做成軟體原型。

## 統一維護入口

主網站與 40 個公開 demo 已整併到這個 repository。往後直接修改 `demos/<原 repo 名稱>/`，提交到 `main` 後由同一個 GitHub Pages 網站發布。

- `index.html`、`assets/`、`data/`：主整理網站。
- `demos/`：40 個公開原型，各自保留 README、來源、程式與示意圖。
- `data/repository-migration.json`：來源 commit、保留分支及新目錄對照。
- 原有 repos 保留歷史並於新站驗證完成後封存；分支上的未合併工作仍留在原 repo，沒有擅自合併。
- 已下架的私人原型維持獨立且不公開，不納入 `demos/`。

本機預覽：在本 repo 執行 `python3 -m http.server 8000`，開啟 `http://localhost:8000/`。

驗證：`python3 scripts/check-monorepo.py`、`node scripts/audit-demos.mjs`。

## 已整理範圍

- 競賽：U-start 創新創業計畫、U-start 原漾計畫、Young 飛全球行動計畫、創業歸故里驗證輔導計畫、FITI 創新創業激勵計畫、大專校院創新創業實戰模擬學習平臺、Healthy x Happy 創新創業競賽
- 主辦：教育部青年發展署、數位發展部數位產業署、國家科學及技術委員會 / 國家實驗研究院科技政策研究與資訊中心、國立臺北護理健康大學育成中心
- 屆次：110、111、112、113、114 年度官方績優/得獎/成功案例團隊
- 收錄：574 筆作品（公開 573 筆，隱藏 1 筆）
- 可軟體實作候選：378 筆公開候選
- 已公開原型：40 筆（集中於本 repo 的 `demos/`）（另 1 筆已隱藏）
- 目前展示 Demo：[`Law 網之魚 — 法律科技分析，微型創業更安心`](https://atlasforcn.github.io/startup-taiwan-youth-awards/demos/startup-lawfish-legaltech/)
- GitHub Pages：https://atlasforcn.github.io/startup-taiwan-youth-awards/

## GitHub 分類命名

- GitHub owner：`atlasforcn`；主網站與 40 個公開 demo 統一由本 repo 的 GitHub Pages 發布。
- 主整理網站 repo：[`startup-taiwan-youth-awards`](https://github.com/atlasforcn/startup-taiwan-youth-awards)
- 主整理網站 Pages：[`https://atlasforcn.github.io/startup-taiwan-youth-awards/`](https://atlasforcn.github.io/startup-taiwan-youth-awards/)
- 原型目錄命名：`demos/startup-xxxxx/`，所有公開作品集中於本 repo。
- 原型 demo Pages：`https://atlasforcn.github.io/startup-taiwan-youth-awards/demos/startup-xxxxx/`
- 建議 GitHub topic：`taiwan-startup-awards`、`startup-prototype`、`youth-startup`，並依來源加上 `ustart`、`youngfly`、`fiti` 等 topic。

## 維護政策與聯絡方式

- 定期維護：主整理站會定期檢查官方連結、年度/屆次、得獎名單與 demo 對應狀態。
- 來源優先序：優先使用主辦或承辦單位官方頁面、官方附件、官方案例頁；若使用新聞稿、團隊網站或使用者補充概念，會明確標示。
- 更正與下架：若資料來源錯誤、描述不準確，或原團隊希望修正 demo 描述，可來信聯絡。
- 聯絡信箱：vandcfuture+github@gmail.com

## 資料來源分類

為避免只依賴單一來源，本整理系統依資料場域分組：

- 大專院校/青年：U-start 創新創業計畫、U-start 原漾計畫、Young 飛全球行動計畫、大專校院創新創業實戰模擬學習平臺、Healthy x Happy 創新創業競賽。
- 學研科技：FITI 創新創業激勵計畫。
- 地方與業界：創業歸故里驗證輔導計畫。
- 使用者補充/待查：使用者提出但尚未連結正式競賽獎項的概念，會保留待查標示；下架項目會從公開清單、統計與匯出中隱藏。

## Demo 免責聲明

本 repo 與各 `startup-*` demo 是公開得獎資料整理與興趣練習。所有 demo 只是我們依公開資訊理解後嘗試打造的範例原型，不是原團隊的實際 demo、正式產品或授權作品，也不代表原得獎團隊、公司、學校或主辦單位立場。demo 不使用原團隊未公開資料；若參考官方案例頁公開介面方向，會在該 demo README 中註明。

## Demo 介面設計原則

- 首屏優先呈現產品本身的核心操作、資料與工作流；導覽列、來源資訊與免責聲明不可比主功能更醒目。
- 側邊導覽、nav bar 與篩選欄預設應採小型化、短標籤、圖示化或可收合設計；只有在使用者需要時才展開完整文字。
- 官方來源、得獎資料與聲明必須保留且可查證，但應使用低調摘要、折疊區塊或頁尾輔助區呈現，避免佔用主要版面。
- 長資訊列表、來源分類與維護說明不放在第一視覺主角位置；若需要放在同頁，預設收合或縮成輔助欄。
- 評審視角補強標準整理在 [`JUDGE_REVIEW.md`](JUDGE_REVIEW.md)，包含市場、驗證、商模、差異化、團隊執行與高風險邊界。
- 8 位專家角色、100 分評分表與完成定義整理在 [`EXPERT_SYSTEM.md`](EXPERT_SYSTEM.md)。
- 既有 30 個正式 demo 的優化批次與新增 10 個作品規劃整理在 [`DEMO_40_ROADMAP.md`](DEMO_40_ROADMAP.md)。
- 40 個正式 demo 的最終驗收結果整理在 [`FINAL_40_AUDIT.md`](FINAL_40_AUDIT.md)：40 / 40 通過、0 個阻斷項目、平均 92 分。

## 比賽來源與官方來源

- U-start 歷年補助名單：https://ustart.yda.gov.tw/p/412-1000-147.php?Lang=zh-tw
- 110 年度第二階段績優團隊：https://ustart.yda.gov.tw/p/405-1000-1783,c147.php?Lang=zh-tw
- 111 年度第二階段績優團隊：https://ustart.yda.gov.tw/p/405-1000-1862,c147.php?Lang=zh-tw
- 112 年度第二階段績優團隊：https://ustart.yda.gov.tw/p/405-1000-1979,c147.php?Lang=zh-tw
- 113 年度第二階段績優團隊：https://ustart.yda.gov.tw/p/405-1000-2078,c147.php?Lang=zh-tw
- 114 年度第二階段績優團隊：https://ustart.yda.gov.tw/p/405-1000-2178,c147.php?Lang=zh-tw
- U-start 原漾歷年補助名單：https://ustart.yda.gov.tw/p/412-1000-144.php?Lang=zh-tw
- U-start 原漾 110 年度第二階段績優團隊：https://ustart.yda.gov.tw/p/405-1000-1784,c147.php?Lang=zh-tw
- U-start 原漾 111 年度第二階段績優團隊：https://ustart.yda.gov.tw/p/405-1000-1861,c147.php?Lang=zh-tw
- U-start 原漾 112 年度第二階段績優團隊：https://ustart.yda.gov.tw/p/405-1000-1980,c147.php?Lang=zh-tw
- U-start 原漾 113 年度第二階段績優團隊：https://ustart.yda.gov.tw/p/405-1000-2079,c147.php?Lang=zh-tw
- U-start 原漾 114 年度第二階段績優團隊：https://ustart.yda.gov.tw/p/405-1000-2177,c147.php?Lang=zh-tw
- Young 飛全球行動計畫最新消息：https://www.yda.gov.tw/planDocList.aspx?c=1&p=1014
- Young 飛 110 年績優團隊徵選得獎團隊：https://www.yda.gov.tw/docDetail.aspx?docid=56625&pid=53&uid=94
- Young 飛 111 年績優團隊徵選審查結果：https://www.yda.gov.tw/docDetail.aspx?docid=57297&pid=53&uid=94
- Young 飛 112 年績優團隊徵選審查結果：https://www.yda.gov.tw/docDetail.aspx?docid=58156&pid=53&uid=94
- Young 飛 113 年績優團隊徵選審查結果：https://www.yda.gov.tw/docDetail.aspx?docid=58696&pid=53&uid=94
- Young 飛 114 年績優團隊徵選審查結果：https://www.yda.gov.tw/docDetail.aspx?docid=59290&pid=53&uid=66
- 創業歸故里晉級與得獎名單：https://sccontest.tca.org.tw/content/display
- 創業歸故里 110 年得獎名單：https://sccontest.tca.org.tw/content/display#sectionE
- 創業歸故里 111 年得獎名單：https://sccontest.tca.org.tw/content/display#sectionD
- 創業歸故里 112 年得獎名單：https://sccontest.tca.org.tw/content/display#sectionC
- 創業歸故里 113 年得獎名單：https://sccontest.tca.org.tw/content/display#sectionB
- 創業歸故里 114 年成果評選分級獎勵名單：https://sccontest.tca.org.tw/content/display#sectionA
- FITI 創新創業激勵計畫最新消息：https://fiti.stpi.niar.org.tw/global/bd6dbdd65147420aa23a7d58fdbc8994
- FITI 110 年第 2 梯次決選暨頒獎典禮：https://fiti.stpi.niar.org.tw/global/2640c6aafd5f4480a0a3cb3681779a4b
- FITI 111 年第 1 梯次決選暨頒獎典禮：https://fiti.stpi.niar.org.tw/global/b0290cb4170942b9acea9ce8816af5b3
- FITI 111 年第 2 梯次決選暨頒獎典禮：https://fiti.stpi.niar.org.tw/global/cddac98913064bd59a0869b857cda14b
- FITI 112 年第 1 梯次決選暨頒獎典禮：https://fiti.stpi.niar.org.tw/global/17a277c2bf944081b748c9c8f5261beb
- FITI 112 年第 2 梯次決選暨頒獎典禮：https://fiti.stpi.niar.org.tw/global/a1e1069ceb2e4aea9975f906df3a3bdc
- FITI 113 年第 1 梯次決選暨頒獎典禮：https://fiti.stpi.niar.org.tw/global/efae7d51944e49cf99782e1a492d8465
- FITI 113 年第 2 梯次創業傑出獎官方新聞：https://www.niar.org.tw/xmdoc/cont?sid=0O334673777269556987&xsmsid=0I148622737263495777
- FITI 114 年第 1 梯次決選暨頒獎典禮：https://fiti.stpi.niar.org.tw/global/54a88ca41f444e4cb62532853a5e4034
- FITI 114 年第 2 梯次決選暨頒獎典禮：https://fiti.stpi.niar.org.tw/global/95928d868d824bcda54e9e695c883524
- 大專校院創新創業實戰模擬學習平臺：https://ssp.moe.gov.tw/
- 實戰模擬平臺成功案例：https://ssp.moe.gov.tw/cases?type=success
- 實戰模擬平臺 111 年成功案例：https://ssp.moe.gov.tw/cases?type=success&year=111
- 實戰模擬平臺 112 年成功案例：https://ssp.moe.gov.tw/cases?type=success&year=112
- 實戰模擬平臺 113 年成功案例：https://ssp.moe.gov.tw/cases?type=success&year=113
- 實戰模擬平臺 114 年成功案例：https://ssp.moe.gov.tw/cases?type=success&year=114
- Healthy x Happy 2021 得獎公告：https://incubation.ntunhs.edu.tw/tab/528/id/1409
- Healthy x Happy 2022 獲獎公告：https://incubation.ntunhs.edu.tw/tab/528/id/1508
- Healthy x Happy 2023 第七屆決賽獲獎名單：https://incubation.ntunhs.edu.tw/tab/528/id/1600
- Healthy x Happy 2024 第八屆決賽獲獎名單：https://incubation.ntunhs.edu.tw/tab/528/id/1728
- Healthy x Happy 2025 第九屆決賽獲獎名單：https://incubation.ntunhs.edu.tw/tab/528/id/1834

## 資料判斷規則

- `明確`：官方作品名稱已直接呈現平台、系統、AI、資訊服務、市集、媒合或 App 類型。
- `推測`：作品名稱與類別顯示可軟體化，但仍需要補查簡報、官網或新聞。
- `待查`：公開名單只足以確認得獎資訊，暫不臆造核心產品。

## 已公開原型

- `startup-lawfish-legaltech`：依 114 年實戰模擬平臺 `Law 網之魚 — 法律科技分析，微型創業更安心` 做出的微型企業法務風險分析 SaaS；目前作為展示 demo。
- `startup-notex-marketplace`：依 114 年 U-start `NoteX 筆記市集` 做出的筆記交易/學習資源市集。
- `startup-internship-match`：依 114 年 U-start `實習通` 做出的實習媒合管理平台。
- `startup-rag-semiconductor-workbench`：依 114 年 U-start `RAGtimAIze 半導體智慧模組串接平台` 做出的 RAG 模組工作台。
- `startup-idjalan-cultural-routes`：依 113 年 U-start 原漾 `I Djalan 在路上` 做出的文化路線與體驗預約平台。
- `startup-boringai-workflow`：依 114 年 U-start `BoringAI` 做出的 AI 工作流平台。
- `startup-alonesafe-companion`：依 114 年 U-start `AloneSafe` 做出的個人安全資訊服務。
- `startup-medical-line-education`：依 114 年 U-start `醫線教育` 做出的醫療教育平台。
- `startup-nexai-farm-market`：依 114 年創業歸故里 `農場到市場 AI：基於 LINE 的農民銷售與行銷助理` 做出的農民銷售 AI 助理。
- `startup-anivance-ai-biochip`：依 112 年 FITI `Anivance AI` 做出的仿生晶片與 AI 生物分析工作台。
- `startup-pawmunity-care`：依 114 年大專校院創新創業實戰模擬學習平臺 `Pawmunity寵物共養社群系統` 做出的寵物共養照護媒合平台。
- `startup-emoto-support-platform`：依 114 年 Healthy x Happy `情緒零時差：Emoto 線上心理支持平台` 做出的情緒支持媒合與追蹤平台。
- `startup-youngfly-carpool`：依 112 年 Young 飛 `作伙來共乘` 做出的青年共享交通與共乘媒合平台。
- `startup-captain-guide-platform`：依 114 年創業歸故里 `船長帶路-智慧平台` 做出的基隆港灣體驗預約與營運中控台。
- `startup-youbuddy-singing-social`：依 114 年實戰模擬平臺 `友伴-銀髮族唱歌交友app` 做出的銀髮友善唱歌社交 App，並參考官方案例頁公開介面方向。
- `startup-clearway-ambulance-alert`：依 114 年實戰模擬平臺 `ClearWay 救護車預警 App` 做出的急救調度與交通預警中控台。
- `startup-parent-medical-consult`：依 114 年創業歸故里 `24小時全方位親子即時醫療專業線上諮詢` 做出的親子醫療分流與線上諮詢平台。
- `startup-hahago-sroi-sports`：依 113 年創業歸故里 `以 SROI 為媒合評估基準之HAHAGO運動做公益平台` 做出的運動公益媒合與影響力評估平台。
- `startup-auramap-navigation`：依 114 年實戰模擬平臺 `AuraMap｜視障者的科技導盲犬` 做出的視障室內導航輔助系統。
- `startup-bassa-food-procurement`：依 112 年實戰模擬平臺 `BASSA一站式商業食材採購平台` 做出的餐飲食材採購與供應商比價系統。
- `startup-cloud-hospital-training`：依 113 年實戰模擬平臺 `完全雲端醫院：結合 AI 的醫學生線上臨床診斷邏輯訓練平台` 做出的 AI 臨床診斷訓練平台。
- `startup-smart-fortune-faith`：依 114 年創業歸故里 `Smart Fortune 智慧信仰系統` 做出的廟務與信仰服務數位工作台。
- `startup-school-lunch-sustainability`：依 114 年創業歸故里 `鏈結食代-打造學校午餐永續服務平台` 做出的學校午餐永續採購與營養管理平台。
- `startup-child-ai-social-coach`：依 114 年創業歸故里 `孩子的AI人工智慧助教-校園及家庭整體社交環境支持幫助` 做出的兒童社交情境 AI 練習與家校協作平台。
- `startup-readii-emotion-learning`：依 114 年實戰模擬平臺 `READii 讀意｜情緒感知與適性引導學習系統` 做出的情緒感知閱讀與適性引導平台。
- `startup-iheadiary-headache`：依 112 年實戰模擬平臺 `iHeaDiary 智能頭痛管理` 做出的頭痛日誌、誘因分析與就醫摘要工具。
- `startup-sign-companion-translator`：依 111 年實戰模擬平臺 `SIGN你身邊` 做出的手語轉語音情境翻譯 App。
- `startup-phoenix-workplace`：依 112 年實戰模擬平臺 `Phoenix女性友善職場平台` 做出的女性友善職場評估、職缺媒合與改善追蹤平台。
- `startup-green-camping-share`：依 112 年實戰模擬平臺 `營享-綠色露營共享平台` 做出的露營用品共享、營地媒合與碳減量估算平台。
- `startup-jumping-note-performer-crm`：依 112 年實戰模擬平臺 `音躍 - 最適合新手表演者的客戶管理系統` 做出的新手表演者演出 CRM。

## 本輪新增公開原型

- `startup-moovo-micromobility`：依 114 年創業歸故里 `MOOVO智慧樁公共自行車系統：以物聯網與AI驅動智慧微交通，推動跨區串聯共榮新願景` 做出的站點需求預測、跨區調度、維運與場域成效工作台。
- `startup-air-nursing-wound-care`：依 114 年創業歸故里 `空中護理站－用 AI 翻轉居家傷口照護` 做出的居家紀錄、風險排序、護理師人工複核與追蹤協作台。
- `startup-ai-pest-deterrence`：依 114 年創業歸故里 `以AI影像辨識搭配雷射驅逐鳥獸蟲害` 做出的事件辨識、人工標籤、安全互鎖、雙人審查與場域成效控制台；原型不連接或控制實體雷射設備。
- `startup-basepara-baseball`：依 111 年創業歸故里 `Basepara智慧棒球運科訓練系統` 做出的動作分期、個人基準、教練判讀、訓練處方與複測履歷工作台。
- `startup-table-tennis-tactics`：依 111 年創業歸故里 `數位桌球技戰術記錄與分析平台` 做出的場邊快速標記、落點熱區、戰術洞察、教練任務與賽後複盤工作台。
- `startup-eatzy-healthy-map`：依 2024 Healthy × Happy `Eatzy健康餐地圖` 做出的健康元素篩選、附近餐點地圖、透明資料比較、客製預訂與餐後回饋平台。
- `startup-carbon-footprint-action`：依 2023 Healthy × Happy 第一名 `碳足跡行動 APP` 做出的透明生活碳排估算、減碳任務、匿名團隊挑戰與企業參與報告平台。
- `startup-doctor-chat-medication`：依 2023 Healthy × Happy `Doctor Chat LINE Bot` 做出的處方排程、語音本人確認、居家血壓紀錄、藥師／護理師人工升級與照護稽核平台。
- `startup-luggage-guardian`：依 111 年實戰模擬平臺 `『無鎖不在』外出行李箱防盜感測器` 做出的旅程綁定、異常事件確認、遺失模式、航空申報參考與資料包平台。
- `startup-circular-clothing-workshop`：依 111 年實戰模擬平臺 `織衣工坊舊衣再生客製改造服務與循環租賃APP` 做出的衣物分流、設計提案、報價排程、循環衣櫥與商品護照平台。

## 已隱藏原型

- `startup-shared-fashion-platform`：依使用者補充概念建立，尚未對應正式創業競賽屆次；2026-06-11 已下架，repo 轉為 private，並從公開清單、統計、匯出與 Demo 連結中隱藏。

## Young 飛資料說明

Young 飛官方附件多半只列團隊名稱、獎項與獎金，未列學校、公司或完整方案內容。本資料庫會先保守收錄官方名單，並只在團隊名稱明顯指向社群、平台、共乘、學院、照護或資訊服務時標為可軟體化候選。

## 創業歸故里資料說明

創業歸故里官方頁面同時列出書審、初賽、複賽、提案遴選與得獎名單。本資料庫只收錄 110-113 年得獎名單，以及 114 年創業驗證組、創新加值組成果評選分級獎勵名單。

## FITI 資料說明

FITI 官方新聞以梯次決選暨頒獎典禮為主。本資料庫先收錄 110-114 年間可由官方文章直接確認的創業傑出獎團隊；部分梯次正文未完整列出團隊產品內容，因此先保守記錄可確認資訊，後續再用團隊官網、新聞稿或簡報補足核心概念。

## 實戰模擬平臺資料說明

大專校院創新創業實戰模擬學習平臺公開頁面以提案總覽與成功案例呈現，欄位包含年度、梯次、領域、學校、團隊、提案內容、教練注資額與民眾注資額。本資料庫先收錄官方成功案例頁目前可篩選的 111-114 年資料；因官方頁面未提供 110 年成功案例篩選選項，110 年暫不收錄。

## Healthy x Happy 資料說明

Healthy x Happy 官方頁面列出 2021-2025 年決賽得獎/獲獎名單，欄位以獎項、團隊名稱與作品名稱為主。本資料庫先保守收錄官方可確認欄位；學校、隊員、完整計畫書與商業模式細節待後續補查。

## 使用方式

用本機靜態伺服器開啟 `index.html`，即可篩選年度、類別、實作信心，也可以匯出目前篩選結果。

- 搜尋：每筆作品都有 10 個 `keywords`，主站會把關鍵字、作品名稱、公司、學校、類別與概念描述一起做模糊搜尋，並依相關度排序。

## 重要聲明

本 repo 是公開得獎資料整理與概念原型練習，不代表原得獎團隊、公司或主辦單位授權，也不使用原團隊商標、素材或未公開資料。
