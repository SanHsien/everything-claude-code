# 上游維護

## Remote

- Fork：`origin` → `https://github.com/SanHsien/everything-claude-code.git`
- 原作者：`upstream` → `https://github.com/affaan-m/ECC.git`
- 追蹤分支：`main`

## 檢查新提交

```powershell
git fetch upstream main
python tools\check_upstream_updates.py --strict
```

工具以 `tools/upstream_baseline.json` 的 `reviewed_through` 為起點，列出所有未審查提交。
有新提交或檢查失敗時，`--strict` 回傳非零；排程 workflow 也會因此明確失敗。

## 審查清冊

每次只做一次批次審查：

1. 讀 commit 主旨與變更檔案。
2. 判斷是否與英文 `README.md` 產品契約、Windows gate、workflow guard 或測試衝突。
3. 可直接同步的提交用 merge；只需要部分修正時 cherry-pick 或最小重做。
4. 跑 `pwsh -NoProfile -File tools\dev_check.ps1`。產品檔有改再跑 `npm test`。
5. 在 `docs/fork/DECISIONS.md` 記錄採用／略過理由。
6. 驗證完成後才把 baseline 推進到已審查的完整 40 字元 SHA。

Baseline 代表「已審查」，不代表「全部已合併」。

README 衝突的解法：接受上游英文產品說明，只保留頂部 fork overlay。不要另存第二份英文、不要把落地頁改寫成繁中維護索引。來源與授權 credit 留在 README overlay 與 `NOTICE.md`。

workflow 變更必須核對官方-repo-only guard 是否仍在。

## 2026-08-27：fork 起點

本 fork 自上游 `main` `d8409a4b0813771235555e32e3d8046a73988bfa`
（`Merge pull request #2824 from affaan-m/agent/tasteforge-multimodal-20260819`）建立。
此 SHA 設為第一個 `reviewed_through`。之後的上游 commit 才需要進入審查清冊。

## 2026-08-28：首次上游同步，水位推進到 `5eddf1a`

`d8409a4`（fork 起點）之後的 56 個上游 commit 以 `git merge upstream/main` 整批取用，
`reviewed_through` 推進到 **`5eddf1a3ffd311423be2d4ba7d26f7209c91b033`**。
選擇合併而不是逐筆 cherry-pick 的可查證理由、三個重疊檔案的實查結果、以及測試狀態
（合併前後同樣失敗，不是本次造成的回歸），逐項寫在 [`FORK.md`](../../FORK.md) 的同日條目。

同一輪首次記錄 PR 與 issue 水位（**#2891** / **#2886**），並定下取用判準：已合併的 PR 隨下次
合併進來、open PR 預設不提前引用（例外要附本 fork 現在就在痛的證據）、issue 只追會改變本 fork
驗證項目的那些。兩筆列入觀察但不提前引用的 PR 連同觸發條件也記在 `FORK.md`。

**這一段當時漏寫**：baseline 推進了、`FORK.md` 寫了，但本檔沒有跟上，`test_baseline_matches_decisions_record`
因此在 main 上紅著沒人處理。2026-08-29 補記。

## 2026-09-01：bounded review

Fork `50b19e47194d`；upstream `005eff40fd4a4ac005da7a70e713459175385516`。`5eddf1a..upstream`
有 129 commits；只檢視 `638456c7`（翻譯）、`627d485f`（isolation docs）、`a0164707`（agent skill reference）。
全範圍同時碰 host mirrors、commands、agents 與 CI，raw merge 會跨 fork overlay，故不採用、不推水位。
下一切片：`a0164707` 後十筆 runtime/CI commit；逐筆 `git show` 後僅採自足修正，驗收
`pwsh -NoProfile -File tools\dev_check.ps1`。

## 2026-09-30：水位推進到 `c70874f`（僅為已審，未合併）

`5eddf1a..c70874f` 共 556 commits、PR #2907–#3278、issue #2909–#3279 已分組判定，全部 adoption pending 或
follow-upstream，未採用任何 commit。`origin/main` 已於 2026-09-27 壓成單一 root commit，與上游無共同祖先，
無法 merge。分組結論與下輪切片見 [`DECISIONS.md`](DECISIONS.md) 同日條目。

## 2026-10-06：整棵採用 `ef648e0`（2.2.3）

`5eddf1a..ef648e01` 共 559 commits 以三方合併算出結果樹（暫時 bridge 只在本機），壓成 `main` 上的單一 commit。
衝突解法、測試對照與環境限制見 [`DECISIONS.md`](DECISIONS.md) 同日條目。PR／issue 軸本輪未推進（仍為 #3278／#3279）。

## 2026-10-25：整棵採用 `90606c8`（2.2.3 之後）

`ef648e01..90606c83` 共 914 commits 以三方合併算出結果樹，壓成 `main` 上的單一 commit；水位推進到 `90606c83`，PR #3711、issue #3722。
衝突解法、掃描結果與觀察中的 open PR 見 [`DECISIONS.md`](DECISIONS.md) 同日條目。

## 2026-10-26：整棵採用 `25278e7`（90606c8 之後）

`90606c83..25278e7d` 共 102 commits 以三方合併算出結果樹，壓成 `main` 上的單一 commit；水位推進到 `25278e7d`，PR #3744、issue #3746。上游的行內解析器含反斜線，原生 Windows 下全部 hook 失效（上游 issue 3746），已在合併後修正並加回歸測試，細節見 [`DECISIONS.md`](DECISIONS.md)。

## 2026-11-02：PR／issue 軸審至 #3841／#3831，commit 軸延後

PR #3771–#3841（55 筆）與 issue #3766–#3831（19 筆）逐筆分流，採用 open PR #3830（Windows 無符號連結權限時測試 skip，修前 12 個測試檔失敗或逾時，修後全過）。commit 軸 `25278e7d..b38be6a7` 共 262 個、12 個衝突檔，未採用，水位不動；整棵採用留待下一輪。逐項見 [`DECISIONS.md`](DECISIONS.md) 同日條目。

## 2026-11-03：整棵採用 `b38be6a7`

`25278e7d..b38be6a7` 共 262 個 commit 以三方合併（base `25278e7d`）算出結果樹，12 個衝突檔的產品內容採上游，保留 fork 維護標頭與 fork 專屬的 `AGENTS.md` 三段；水位推進到 `b38be6a7`，PR #3841、issue #3831 不動，open PR #3830 仍在 `monitored`。
本機 `npm test` 的兩筆失敗不是採用造成（context-profiles 在乾淨 HEAD 同樣逾時、install-state 單檔通過），驗收以 fork CI 為準；逾時原因另列 [`ROADMAP.md`](../../ROADMAP.md) 近期表。逐項見 [`DECISIONS.md`](DECISIONS.md) 同日條目。

## 2026-11-04：PR／issue 軸審至 #3866／#3867，commit 軸無新增

`upstream/main` 仍是 `b38be6a7`（behind 0）。PR #3847–#3866（16 筆）與 issue #3843–#3867（8 筆）逐筆分流，全部 OPEN，未提前引用任何一筆；其中 7 個 PR 釘進 `monitored`，#3842、#3851 為 404 缺號。水位 `reviewed_pr_through` 3866、`reviewed_issue_through` 3867。逐項見 [`DECISIONS.md`](DECISIONS.md) 同日條目與 [`ROADMAP.md`](../../ROADMAP.md) 中期表。

## 2026-11-05：PR／issue 軸審至 #3878／#3877，並重審移動的 monitored

逐筆判定 PR #3868–#3878 與 issue #3875／#3877；#3868 關閉未合併，#3878 作者無說明關閉（Windows codex.cmd shim 缺陷，未合併，釘 closed 監看），其餘新 PR 為 open，沒有提前移植。commit 軸仍是 `b38be6a7`；以唯讀 GitHub main SHA 核對，沒有 fetch／pull。#3859 關閉並由 #3871 取代；更新 #3849、#3858、#3862、#3864 的 head，對相關新案釘 monitored 與重看條件。完整 SHA、上游與 fork 行號、裁決見 [DECISIONS](DECISIONS.md) 同日條目。

## 2026-11-08：採用上游 `d2ef268`（b38be6a7 之後 6 commits），PR／issue 軸審至 #3895／#3896，補審 3fea0a00

`b38be6a7..d2ef2680` 共 6 個 commit（PR #3650：`4062ffbb`、`3b31c2af`、`bac1e475`、`688cefe9`、`6cf1eb55`、`d2ef2680`，動 `.github/PR_MODERATION.md`、`.github/workflows/pr-burst-guard.yml`、`CONTRIBUTING.md`、`scripts/ci/pr-burst-guard.js`、`tests/ci/pr-burst-guard*.test.js`）整批採用，保留 fork 的 `if: github.repository == 'affaan-m/ECC'` 守衛與 CONTRIBUTING overlay；測試 31 項全過。commit 水位推進到 **`d2ef2680594f9a17526a6e1a2e18b3d242c5d17b`**。
PR #3880–#3895（10 筆）與 issue #3879–#3896（8 筆）逐筆分流，未提前引用任何 open PR；重審移動的 6 筆 monitored（pr#3816 closed、pr#3849/3858/3870/3871/3876 更新 head），新釘 7 筆（pr#3880、#3881、#3882 [draft]、#3884、#3885、#3890、#3894）。水位 `reviewed_pr_through` 3895、`reviewed_issue_through` 3896。
補審 3fea0a00：比對 fork commit 與上游 open PR #3830（head fbd14b44，未改版）diff 忠實套用（測試碼僅 1 行 context 差異，語意 100% 吻合）。確認 fd7c834f、db0d5fb6 記載與實際一致。詳見 [`DECISIONS.md`](DECISIONS.md) 同日條目。

## 2026-12-26：整棵採用上游到 `88e768f`

`d2ef2680..88e768f59` 共 1,217 個 commit 以三方合併算出結果樹，26 個衝突檔，壓成 `main` 上的單一 commit；水位推進到 `88e768f`，PR #4538、issue #4536。逐檔裁決與合併時補上的兩個放行漏洞見 [`DECISIONS.md`](DECISIONS.md) 同日條目。

## 2026-12-30：採用上游到 `b5aa19e15`

`88e768f59..b5aa19e15` 以三方套用，壓成 `main` 上的單一 commit；水位推進到 `b5aa19e15c8fd370319ea22f8d1104d42aa0af34`，PR #4622、issue #4610。衝突處理與延後項目見 [`DECISIONS.md`](DECISIONS.md) 同日條目。
