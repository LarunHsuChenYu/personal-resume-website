window.RESUME_PROJECTS = {
  zh: {
    watch: "觀看作品簡報",
    repo: "GitHub 原始碼",
    site: "作品網站",
    prev: "上一張",
    next: "下一張",
    of: "第 {n} 張，共 {total} 張",
    groupOf: "第 {g} 組，共 {gtotal} 組",
    groups: [
      {
        id: "ezoom",
        title: "宜眾資訊｜2026/06 起",
        items: [
          {
            icon: "fa-user-shield",
            tone: "brand-accent",
            title: "PGM 權限平台",
            meta: "宜眾資訊 · 2026/06 起",
            desc: "PGM 負責帳號、角色與功能授權。.NET 10 Clean Architecture。簡報說明它如何與 DGPM 拆開。",
            tags: [".NET 10", "Clean Architecture", "JWT"],
            video: "media/dgpm-pgm.mp4"
          },
          {
            icon: "fa-diagram-project",
            tone: "brand-primary",
            title: "DGPM 專案系統",
            meta: "宜眾資訊 · 2026/06 起",
            desc: "DGPM 以 JWT 接入 PGM 的帳號與授權。.NET 10 Clean Architecture。簡報說明兩套系統如何拆開。",
            tags: [".NET 10", "Clean Architecture", "JWT"],
            video: "media/dgpm-pgm.mp4"
          }
        ]
      },
      {
        id: "independent",
        title: "個人獨立開發",
        items: [
          {
            icon: "fa-language",
            tone: "brand-primary",
            title: "Soraeru（空耳聯合國）",
            meta: "個人獨立開發",
            desc: "用個人化空耳與助記記單字的學習 App。MAUI Android 用戶端搭配 .NET API，可依詞義、讀音產出 2 至 3 組空耳。",
            tags: ["MAUI", ".NET API"],
            repo: "https://github.com/LarunHsuChenYu/APP-Soraeru",
            video: "media/soraeru-mvp.mp4"
          },
          {
            icon: "fa-object-group",
            tone: "brand-accent",
            title: "NestPCB",
            meta: "個人獨立開發",
            desc: "PCB 工作板合拼排樣評估平台。可在工作台畫布放置零件、設定製程規格，並比對方案與 CAM 座標。前端以 React、Vite 與 shadcn/ui 組成，後端為 ASP.NET Core 10，並可用 Docker 部署到 Railway。",
            tags: ["ASP.NET Core 10", "React", "Vite", "shadcn/ui", "Docker", "Railway"],
            points: ["工作台畫布", "製程規格設定", "方案比對與 CAM 座標"],
            site: "https://smartpcb.ash-ben.com/"
          },
          {
            icon: "fa-file-lines",
            tone: "yellow-500",
            title: "OfficeLegacyConverter",
            meta: "個人獨立開發",
            desc: "Windows 桌面工具：舊版 Word、Excel、PowerPoint 格式升級、Office 轉 PDF、PDF 合併，以及 Office／PDF／Outlook .msg 轉 Markdown。",
            tags: ["C#", "Markdown"],
            repo: "https://github.com/LarunHsuChenYu/OfficeLegacyConverter"
          },
          {
            icon: "fa-scale-balanced",
            tone: "brand-primary",
            title: "Ash & Ben 財務系統",
            meta: "個人獨立開發",
            desc: "財務決策戰情中心。可看銀行帳面存量與現金水位、累計營運花費與營運跑道、股東個人代墊與應退款，以及專案總資金池。支援創辦人 50/50 實質投入對等平衡、實金入帳與平準、多維度花費雷達、SaaS 訂閱與網域，以及企業會計總帳。資金入帳與 50/50 平準操作台專門處理股東入帳、出資落差平準、雙人同步注資；含個人代墊款轉列股東往來入帳（Debt-to-Equity）、銀行活存與正式注資對照、股東未結代墊、創辦人廣義總投入池、出資落差提醒與補齊注資、代墊全轉注資、銀行撥款還清，以及三秒閃電注資面板。多維度花費雷達與閃電記帳可做 COGS/OPEX 結構拆解、供應商燒錢排行、股東雙人簽核審批、待簽核與審核軌跡、職責分離，並可新增花費。SaaS 訂閱與網域到期監控可分開看每月固定雲端成本與變動用量，追蹤 AI Token 消耗，並做網域防斷線預警、網域與規費到期提醒；訂閱明細含計費週期、會計科目、自動續約與到期日。企業會計總帳與試算平衡表採嚴格複式簿記，含借貸自動平衡檢核、全科目分錄流水與期末結算、資產／負債／權益／成本費用分開呈現、會計恆等式檢核、科目試算平衡表，以及傳票分錄流水帳。左側功能含財務總覽、入帳、花費跟進、訂閱、廠商維運、總帳、個人設定。",
            tags: [".NET 10 Blazor", "MudBlazor", "SQL Server", "Dapper"],
            points: ["財務決策戰情中心", "50/50 平準與花費雷達簽核", "總帳、訂閱與網域到期監控"]
          }
        ]
      },
      {
        id: "bellwether",
        title: "貝爾威勒電子｜2025/11–2026/05",
        items: [
          {
            icon: "fa-network-wired",
            tone: "brand-accent",
            title: "MES–SAP WebAPI V2.6",
            meta: "貝爾威勒電子 · 2025/11–2026/05",
            desc: "設計 JWT 認證、JSON 轉 SAP RFC/BAPI、HTTP 202 非同步任務、入站確認、工單 BOM、同步收發料與 5 分鐘冪等性鍵值。結案 79 項 SAP 需求（MM/PP/SD/FI 及越南廠權限，配合 ISO/IPO 稽核）。",
            points: ["WebAPI V2.6 · JWT / RFC/BAPI / HTTP 202", "結案 79 項 SAP 需求（ISO/IPO 稽核）"],
          },
          {
            icon: "fa-boxes-stacked",
            tone: "brand-primary",
            title: "ITAM 資產管理",
            meta: "貝爾威勒電子 · 2025/11–2026/05",
            desc: "管理 8 據點共 438 項 IT 資產。入口頁集中新增與編輯、資產轉移、盤點與稽核日誌，並支援中、英、泰、越四語。",
            points: ["8 據點 · 438 項 IT 資產", "轉移單號可追蹤", "中／英／泰／越四語介面"]
          },
          {
            icon: "fa-heart-pulse",
            tone: "brand-accent",
            title: "電子發票主機監控 Turnkey Monitor",
            meta: "貝爾威勒電子 · 2025/11–2026/05",
            desc: "以 .NET 8 建置電子發票主機監控。服務與觀測網頁分開，每 5 秒同步狀態；異常時寄送 Email 並送出 Webhook。",
            points: ["每 5 秒巡檢主機與服務", "Email 與 Webhook 雙通道警報"],
            tags: [".NET 8", "每 5 秒"]
          },
          {
            icon: "fa-clipboard-check",
            tone: "yellow-500",
            title: "設施巡檢與機房出入",
            meta: "貝爾威勒電子 · 2025/11–2026/05",
            desc: "把形象館巡檢、機房環境檢查與機房出入登記做成電子表單，並可產出月報。巡檢異常時必須填寫說明。",
            points: ["形象館巡檢：感應開關、IoT 螢幕、大電視與機器人", "機房溫度 18–27°C、濕度 30–80%", "出入登記含進出時間、事由與陪同人員"]
          },
          {
            icon: "fa-door-open",
            tone: "yellow-500",
            title: "4 廠區會議室系統",
            meta: "貝爾威勒電子 · 2025/11–2026/05",
            desc: "建置 4 廠區會議室預約系統，提升行政作業效率。",
            points: ["會議室系統提升行政效率 40%"]
          },
          {
            icon: "fa-laptop",
            tone: "brand-accent",
            title: "平鎮電腦採購驗收報告生成器",
            meta: "貝爾威勒電子 · 2025/11–2026/05",
            desc: "平鎮電腦採購驗收報告工具，用來縮短新機交付時間。",
            points: ["新機交付時間 ↓30%"]
          },
          {
            icon: "fa-gears",
            tone: "red-500",
            title: "MM 產線反光標識與 AGV 評估",
            meta: "貝爾威勒電子 · 2025/11–2026/05",
            desc: "調優 MM 產線 Robot 反光標籤識別，並完成 AGV 供應商 SWOT 評估。同時主導致茂 MES 跨系統串接介面與 PDA／網路佈建。",
            points: ["反光標籤識別成功率 >95%", "AGV 供應商 SWOT 評估"]
          }
        ]
      },
      {
        id: "enrich",
        title: "恩泰實業（泰國）｜2024/07–2025/10",
        items: [
          {
            icon: "fa-file-invoice",
            tone: "yellow-500",
            title: "IT WorkPlant 與 Oracle 戰情室",
            meta: "恩泰實業（泰國）· 2024/07–2025/10",
            desc: "自研 IT WorkPlant（含 LINE API 通知）與 Oracle 戰情室，並做船運單自動轉換。",
            points: ["IT 處理時間 ↓40% · 問題可視化 ↑70%", "行政 ↓50% · 紙本 ↓80%", "船運單錯誤 ↓60% · 效率 ↑40%"]
          },
          {
            icon: "fa-server",
            tone: "brand-primary",
            title: "機房整合／IDC 基礎架構升級",
            meta: "恩泰實業（泰國）· 2024/07–2025/10",
            desc: "改造電源與冷卻配置、導入 EPMS 監控與集中防毒，並建置集團共用防火牆策略。",
            points: ["MTTR ↓60% · 事故風險 ↓40% · 異常反應 ↓30%", "迴避約 200 萬泰銖潛在損失"]
          },
          {
            icon: "fa-right-left",
            tone: "brand-primary",
            title: "中國 SAP 與泰國 TIPTOP 串接",
            meta: "恩泰實業（泰國）· 2024/07–2025/10",
            desc: "打通中國 SAP 與泰國 TIPTOP ERP 拋轉，並完成 MES 前期廠商評估與預算規劃。",
            points: ["資料一致性 ↑40%", "人工時間 ↓30%"]
          }
        ]
      },
      {
        id: "chengluh",
        title: "越南清祿鞋業｜2018/01–2018/12",
        items: [
          {
            icon: "fa-robot",
            tone: "red-500",
            title: "Delta 3D Robot 運動學與 3D 模擬",
            meta: "越南清祿鞋業 · 2018/01–2018/12",
            desc: "建置 Delta 3D Robot 單元，完成運動學控制與 3D 模擬。",
            tags: ["C# / OpenGL", "Kinematics"],
            repo: "https://github.com/LarunHsuChenYu/Delta-3D-Robot"
          }
        ]
      }
    ]
  },
  en: {
    watch: "Watch portfolio briefing",
    repo: "GitHub source",
    site: "Project site",
    prev: "Previous",
    next: "Next",
    of: "Card {n} of {total}",
    groupOf: "Group {g} of {gtotal}",
    groups: [
      {
        id: "ezoom",
        title: "宜眾資訊｜2026/06–Present",
        items: [
          {
            icon: "fa-user-shield",
            tone: "brand-accent",
            title: "PGM Permission Platform",
            meta: "宜眾資訊 · 2026/06–Present",
            desc: "PGM owns accounts, roles, and function grants. Built with .NET 10 Clean Architecture. The briefing shows how it is separated from DGPM.",
            tags: [".NET 10", "Clean Architecture", "JWT"],
            video: "media/dgpm-pgm.mp4"
          },
          {
            icon: "fa-diagram-project",
            tone: "brand-primary",
            title: "DGPM Project System",
            meta: "宜眾資訊 · 2026/06–Present",
            desc: "DGPM connects to PGM accounts and grants with JWT. Built with .NET 10 Clean Architecture. The briefing shows how the two systems are separated.",
            tags: [".NET 10", "Clean Architecture", "JWT"],
            video: "media/dgpm-pgm.mp4"
          }
        ]
      },
      {
        id: "independent",
        title: "Independent personal work",
        items: [
          {
            icon: "fa-language",
            tone: "brand-primary",
            title: "Soraeru (Sound-alike Language Notes)",
            meta: "Independent personal work",
            desc: "A vocabulary app that uses personal sound-alike mnemonics. A MAUI Android client talks to a .NET API and returns meaning, reading, and 2 to 3 sound-alike hints.",
            tags: ["MAUI", ".NET API"],
            repo: "https://github.com/LarunHsuChenYu/APP-Soraeru",
            video: "media/soraeru-mvp.mp4"
          },
          {
            icon: "fa-object-group",
            tone: "brand-accent",
            title: "NestPCB",
            meta: "Independent personal work",
            desc: "A PCB working-panel nesting evaluation platform. Place parts on the canvas, set process rules, then compare layouts and CAM coordinates. The UI uses React, Vite, and shadcn/ui; the backend is ASP.NET Core 10, with Docker packaging for Railway.",
            tags: ["ASP.NET Core 10", "React", "Vite", "shadcn/ui", "Docker", "Railway"],
            points: ["Workbench canvas", "Process-rule settings", "Layout comparison and CAM coordinates"],
            site: "https://smartpcb.ash-ben.com/"
          },
          {
            icon: "fa-file-lines",
            tone: "yellow-500",
            title: "OfficeLegacyConverter",
            meta: "Independent personal work",
            desc: "Windows desktop tool for upgrading legacy Word, Excel, and PowerPoint files, converting Office files to PDF, merging PDFs, and turning Office, PDF, or Outlook .msg files into Markdown.",
            tags: ["C#", "Markdown"],
            repo: "https://github.com/LarunHsuChenYu/OfficeLegacyConverter"
          },
          {
            icon: "fa-scale-balanced",
            tone: "brand-primary",
            title: "Ash & Ben Finance System",
            meta: "Independent personal work",
            desc: "A finance decision center. It covers bank book stock and cash level, cumulative operating spend and runway, partner advances and reimbursements, and the project capital pool. It supports 50/50 founder contribution parity, cash posting and leveling, a multi-dimension spend radar, SaaS subscriptions and domains, and the company general ledger. The capital posting and 50/50 leveling desk handles partner deposits, contribution-gap leveling, and paired capital calls. It also covers converting personal advances into shareholder current accounts (Debt-to-Equity), checking demand deposits against formal capital, open partner advances, the founders' combined contribution pool, gap reminders and top-up calls, converting all advances into capital, clearing them with a bank transfer, and a three-second capital panel. The spend radar and quick expense entry cover COGS/OPEX breakdown, vendor burn ranking, two-partner approval, pending items and audit trail, segregation of duties, and adding a new expense. SaaS subscription and domain expiry monitoring separates fixed monthly cloud cost from variable usage, tracks AI token consumption, warns before domain drop, and reminds domain and fee due dates. Subscription details include billing cycle, account, auto-renew, and expiry. The company ledger and trial balance use strict double-entry bookkeeping, with automatic debit-credit balance checks, full account journals and period close, separate asset, liability, equity, and cost-expense views, accounting-equation checks, a trial balance, and voucher journal lines. The left menu includes overview, posting, spend follow-up, subscriptions, vendor operations, ledger, and personal settings.",
            tags: [".NET 10 Blazor", "MudBlazor", "SQL Server", "Dapper"],
            points: ["Finance decision center", "50/50 leveling and spend-radar approval", "Ledger, SaaS, and domain monitoring"]
          }
        ]
      },
      {
        id: "bellwether",
        title: "Bellwether Electronic｜2025/11–2026/05",
        items: [
          {
            icon: "fa-network-wired",
            tone: "brand-accent",
            title: "MES–SAP WebAPI V2.6",
            meta: "Bellwether Electronic · 2025/11–2026/05",
            desc: "Built JWT auth, JSON-to-SAP RFC/BAPI mapping, HTTP 202 async jobs, inbound acknowledgement, work-order BOM, sync goods receipt/issue, and 5-minute idempotency keys. Closed 79 SAP requests covering MM/PP/SD/FI and Vietnam plant permissions for ISO/IPO audits.",
            points: ["WebAPI V2.6 · JWT / RFC/BAPI / HTTP 202", "79 SAP requests closed (ISO/IPO audits)"],
          },
          {
            icon: "fa-boxes-stacked",
            tone: "brand-primary",
            title: "ITAM Asset Management",
            meta: "Bellwether Electronic · 2025/11–2026/05",
            desc: "Managed 438 IT assets across 8 sites. The portal covers create/edit, transfer, inventory, and audit logs, with Chinese, English, Thai, and Vietnamese UI.",
            points: ["8 sites · 438 IT assets", "Transfer tickets can be tracked", "Chinese, English, Thai, and Vietnamese UI"]
          },
          {
            icon: "fa-heart-pulse",
            tone: "brand-accent",
            title: "E-invoice Host Monitor (Turnkey Monitor)",
            meta: "Bellwether Electronic · 2025/11–2026/05",
            desc: "Built a .NET 8 e-invoice host monitor. The Windows service and the watch page stay separate, status syncs every 5 seconds, and alerts go out by email and webhook.",
            points: ["Host and service check every 5 seconds", "Email and webhook alerts"],
            tags: [".NET 8", "Every 5 seconds"]
          },
          {
            icon: "fa-clipboard-check",
            tone: "yellow-500",
            title: "Facility Inspection and Server-room Access",
            meta: "Bellwether Electronic · 2025/11–2026/05",
            desc: "Digitized showroom inspection, server-room environment checks, and server-room access logs, with monthly reports. Abnormal findings require a written note.",
            points: ["Showroom checks for switches, IoT screens, TVs, and robots", "Server room 18–27°C and 30–80% humidity", "Access log records time, reason, and escort"]
          },
          {
            icon: "fa-door-open",
            tone: "yellow-500",
            title: "Four-plant Meeting-room System",
            meta: "Bellwether Electronic · 2025/11–2026/05",
            desc: "Delivered a four-plant meeting-room booking system that raised administrative efficiency.",
            points: ["Meeting-room system raised admin efficiency 40%"]
          },
          {
            icon: "fa-laptop",
            tone: "brand-accent",
            title: "Pingzhen PC Procurement Acceptance Report Generator",
            meta: "Bellwether Electronic · 2025/11–2026/05",
            desc: "Pingzhen PC procurement acceptance report tool used to shorten new-PC delivery.",
            points: ["New-PC delivery time -30%"]
          },
          {
            icon: "fa-gears",
            tone: "red-500",
            title: "MM-line Reflective Labels and AGV Review",
            meta: "Bellwether Electronic · 2025/11–2026/05",
            desc: "Tuned MM-line robot reflective-label recognition and completed an AGV vendor SWOT review. Also led Chroma MES interface design and PDA/network rollout.",
            points: ["Label recognition success >95%", "AGV vendor SWOT evaluation"]
          }
        ]
      },
      {
        id: "enrich",
        title: "Enrich Industrial (Thailand)｜2024/07–2025/10",
        items: [
          {
            icon: "fa-file-invoice",
            tone: "yellow-500",
            title: "IT WorkPlant and Oracle War Room",
            meta: "Enrich Industrial (Thailand) · 2024/07–2025/10",
            desc: "Built IT WorkPlant with LINE API notices and Oracle War Room boards, plus packing-list conversion.",
            points: ["IT handling time -40% · Visibility +70%", "Admin time -50% · Paper -80%", "Packing-list errors -60% · Efficiency +40%"]
          },
          {
            icon: "fa-server",
            tone: "brand-primary",
            title: "Server-room Integration and IDC Upgrade",
            meta: "Enrich Industrial (Thailand) · 2024/07–2025/10",
            desc: "Redesigned power and cooling, added EPMS monitoring and centralized antivirus, and set group-reused firewall rules.",
            points: ["MTTR -60% · Incident risk -40% · Response -30%", "Averted about 2 million THB in potential loss"]
          },
          {
            icon: "fa-right-left",
            tone: "brand-primary",
            title: "China SAP to Thailand TIPTOP Sync",
            meta: "Enrich Industrial (Thailand) · 2024/07–2025/10",
            desc: "Integrated China SAP with Thailand TIPTOP ERP, and completed early-stage MES vendor evaluation and budgeting.",
            points: ["Data consistency +40%", "Manual time -30%"]
          }
        ]
      },
      {
        id: "chengluh",
        title: "Vietnam Ching Luh Shoe｜2018/01–2018/12",
        items: [
          {
            icon: "fa-robot",
            tone: "red-500",
            title: "Delta 3D Robot Kinematics and 3D Simulation",
            meta: "Vietnam Ching Luh Shoe · 2018/01–2018/12",
            desc: "Built a Delta 3D robot cell with kinematics control and 3D simulation.",
            tags: ["C# / OpenGL", "Kinematics"],
            repo: "https://github.com/LarunHsuChenYu/Delta-3D-Robot"
          }
        ]
      }
    ]
  },
  jp: {
    watch: "作品説明を見る",
    repo: "GitHub ソース",
    site: "作品サイト",
    prev: "前へ",
    next: "次へ",
    of: "{total}件中 {n}件目",
    groupOf: "{gtotal}組中 {g}組目",
    groups: [
      {
        id: "ezoom",
        title: "宜眾資訊｜2026/06 起",
        items: [
          {
            icon: "fa-user-shield",
            tone: "brand-accent",
            title: "PGM 権限基盤",
            meta: "宜眾資訊 · 2026/06 起",
            desc: "PGM がアカウント・ロール・機能権限を担う。.NET 10 の Clean Architecture。説明資料は DGPM との分け方を示す。",
            tags: [".NET 10", "Clean Architecture", "JWT"],
            video: "media/dgpm-pgm.mp4"
          },
          {
            icon: "fa-diagram-project",
            tone: "brand-primary",
            title: "DGPM 案件システム",
            meta: "宜眾資訊 · 2026/06 起",
            desc: "DGPM は JWT で PGM のアカウントと権限に接続する。.NET 10 の Clean Architecture。説明資料は二つのシステムをどう分けたかを示す。",
            tags: [".NET 10", "Clean Architecture", "JWT"],
            video: "media/dgpm-pgm.mp4"
          }
        ]
      },
      {
        id: "independent",
        title: "個人独立開発",
        items: [
          {
            icon: "fa-language",
            tone: "brand-primary",
            title: "Soraeru（空耳聯合國）",
            meta: "個人独立開発",
            desc: "個人化した空耳と記憶法で単語を覚える学習アプリ。MAUI Android と .NET API で、語義・読み・空耳を 2〜3 件出す。",
            tags: ["MAUI", ".NET API"],
            repo: "https://github.com/LarunHsuChenYu/APP-Soraeru",
            video: "media/soraeru-mvp.mp4"
          },
          {
            icon: "fa-object-group",
            tone: "brand-accent",
            title: "NestPCB",
            meta: "個人独立開発",
            desc: "PCB 作業パネルの合拼ネスティング評価。作業台キャンバスで部品を置き、工程仕様を設定し、案の比較と CAM 座標を確認する。画面は React、Vite、shadcn/ui、背面は ASP.NET Core 10。Docker で Railway に載せられる。",
            tags: ["ASP.NET Core 10", "React", "Vite", "shadcn/ui", "Docker", "Railway"],
            points: ["作業台キャンバス", "工程仕様の設定", "案の比較と CAM 座標"],
            site: "https://smartpcb.ash-ben.com/"
          },
          {
            icon: "fa-file-lines",
            tone: "yellow-500",
            title: "OfficeLegacyConverter",
            meta: "個人独立開発",
            desc: "旧 Word／Excel／PowerPoint の形式更新、Office の PDF 化、PDF 結合、Office／PDF／Outlook .msg の Markdown 化を行う Windows ツール。",
            tags: ["C#", "Markdown"],
            repo: "https://github.com/LarunHsuChenYu/OfficeLegacyConverter"
          },
          {
            icon: "fa-scale-balanced",
            tone: "brand-primary",
            title: "Ash & Ben 財務システム",
            meta: "個人独立開発",
            desc: "財務意思決定の戦情センター。銀行帳面残高と現金水準、累計運営費用と運営ランウェイ、株主の個人立替と返金、案件の総資金プールを見る。創業者 50/50 の実質拠出均衡、実金入金と平準、多次元の費用レーダー、SaaS 購読とドメイン、企業会計総勘定元帳に対応する。資金入金と 50/50 平準操作台は株主入金、出資差の平準、二人同時の増資を扱う。個人立替の株主往来への振替（Debt-to-Equity）、銀行普通預金と正式増資の対照、株主の未精算立替、創業者の広義総投入プール、出資差の通知と追加入資、立替の全額増資化、銀行振込での精算、三秒の増資パネルも含む。多次元の費用レーダーと即時記帳は COGS/OPEX の分解、仕入先の消費順位、株主二人の承認、未承認と監査軌跡、職務分掌、費用の追加に対応する。SaaS 購読とドメイン期限監視は毎月の固定クラウド費用と変動利用を分けて見られ、AI Token 消費を追い、ドメイン切断予兆とドメイン／手数料の期限を知らせる。購読明細は請求周期、勘定科目、自動更新、期限を含む。企業会計総勘定元帳と試算表は厳密な複式簿記で、貸借の自動均衡確認、全科目の仕訳流水と期末締め、資産・負債・純資産・費用の分けて表示、会計等式の確認、科目試算表、伝票仕訳帳を扱う。左メニューは財務概要、入金、費用フォロー、購読、ベンダー運用、総勘定、個人設定。",
            tags: [".NET 10 Blazor", "MudBlazor", "SQL Server", "Dapper"],
            points: ["財務意思決定センター", "50/50 平準と費用レーダー承認", "総勘定・購読・ドメイン期限監視"]
          }
        ]
      },
      {
        id: "bellwether",
        title: "ベルウェザー電子｜2025/11–2026/05",
        items: [
          {
            icon: "fa-network-wired",
            tone: "brand-accent",
            title: "MES–SAP WebAPI V2.6",
            meta: "ベルウェザー電子 · 2025/11–2026/05",
            desc: "JWT 認証、JSON から SAP RFC/BAPI への変換、HTTP 202 非同期、入庫確認、製造指図 BOM、同期入出庫、5分の冪等キーを設計。MM/PP/SD/FI およびベトナム工場権限を含む SAP 要望 79 件を ISO/IPO 監査に合わせて完了。",
            points: ["WebAPI V2.6 · JWT / RFC/BAPI / HTTP 202", "SAP要望 79件完了（ISO/IPO監査）"],
          },
          {
            icon: "fa-boxes-stacked",
            tone: "brand-primary",
            title: "ITAM 資産管理",
            meta: "ベルウェザー電子 · 2025/11–2026/05",
            desc: "8拠点、438件の IT 資産を管理。入口画面で追加・編集、資産移管、棚卸、監査ログを扱い、中国語・英語・タイ語・ベトナム語に対応。",
            points: ["8拠点 · IT資産 438件", "移管番号で追跡できる", "中国語／英語／タイ語／ベトナム語"]
          },
          {
            icon: "fa-heart-pulse",
            tone: "brand-accent",
            title: "電子インボイス主機監視 Turnkey Monitor",
            meta: "ベルウェザー電子 · 2025/11–2026/05",
            desc: ".NET 8 で電子インボイス主機監視を構築。サービスと監視画面を分け、5秒ごとに状態を同期。異常時はメールと Webhook で通知。",
            points: ["5秒ごとに主機とサービスを点検", "メールと Webhook の二重警報"],
            tags: [".NET 8", "5秒ごと"]
          },
          {
            icon: "fa-clipboard-check",
            tone: "yellow-500",
            title: "設備巡回とサーバルーム入退室",
            meta: "ベルウェザー電子 · 2025/11–2026/05",
            desc: "ショールーム巡回、サーバルーム環境点検、入退室記録を電子化し、月報を出せるようにした。異常時は説明の記入が必須。",
            points: ["ショールーム：センサー、IoT 画面、大型テレビ、ロボット", "室温 18–27°C、湿度 30–80%", "入退室の時刻・事由・同伴者を記録"]
          },
          {
            icon: "fa-door-open",
            tone: "yellow-500",
            title: "4工場の会議室システム",
            meta: "ベルウェザー電子 · 2025/11–2026/05",
            desc: "4工場の会議室予約システムを整備し、事務効率を上げた。",
            points: ["会議室システムで行政効率 40%向上"]
          },
          {
            icon: "fa-laptop",
            tone: "brand-accent",
            title: "平鎮 PC 調達検収レポート生成",
            meta: "ベルウェザー電子 · 2025/11–2026/05",
            desc: "平鎮の PC 調達検収レポートツール。新機納期の短縮に用いた。",
            points: ["新機納期 -30%"]
          },
          {
            icon: "fa-gears",
            tone: "red-500",
            title: "MM ライン反射ラベルと AGV 評価",
            meta: "ベルウェザー電子 · 2025/11–2026/05",
            desc: "MM ライン Robot の反射ラベル認識を調整し、AGV ベンダーの SWOT 評価を完了。致茂 MES の連携仕様と PDA／ネットワーク敷設も主導。",
            points: ["反射ラベル認識成功率 >95%", "AGVベンダー SWOT 評価"]
          }
        ]
      },
      {
        id: "enrich",
        title: "恩泰実業（タイ）｜2024/07–2025/10",
        items: [
          {
            icon: "fa-file-invoice",
            tone: "yellow-500",
            title: "IT WorkPlant と Oracle 戦情室",
            meta: "恩泰実業（タイ）· 2024/07–2025/10",
            desc: "LINE API 通知付きの IT WorkPlant と Oracle 戦情室を自社開発し、船積書類の自動変換も行った。",
            points: ["IT処理時間 -40% · 可視化 +70%", "事務 -50% · 紙 -80%", "船積エラー -60% · 効率 +40%"]
          },
          {
            icon: "fa-server",
            tone: "brand-primary",
            title: "サーバールーム統合／IDC 改修",
            meta: "恩泰実業（タイ）· 2024/07–2025/10",
            desc: "電源・冷却を見直し、EPMS 監視と集中ウイルス対策を導入し、グループ共用のファイアウォール方針を整備した。",
            points: ["MTTR 60%減 · 障害リスク 40%減 · 異常対応 30%減", "約200万バーツの潜在損失を回避"]
          },
          {
            icon: "fa-right-left",
            tone: "brand-primary",
            title: "中国 SAP とタイ TIPTOP 連携",
            meta: "恩泰実業（タイ）· 2024/07–2025/10",
            desc: "中国 SAP とタイ TIPTOP ERP の拋転を通し、MES 前期のベンダー評価と予算計画を実施。",
            points: ["データ整合性 +40%", "人手時間 -30%"]
          }
        ]
      },
      {
        id: "chengluh",
        title: "ベトナム清祿靴業｜2018/01–2018/12",
        items: [
          {
            icon: "fa-robot",
            tone: "red-500",
            title: "Delta 3D Robot の運動学と 3D シミュレーション",
            meta: "ベトナム清祿靴業 · 2018/01–2018/12",
            desc: "Delta 3D Robot セルを構築し、運動学制御と 3D シミュレーションを完成させた。",
            tags: ["C# / OpenGL", "Kinematics"],
            repo: "https://github.com/LarunHsuChenYu/Delta-3D-Robot"
          }
        ]
      }
    ]
  },
  th: {
    watch: "ดูคลิปผลงาน",
    repo: "ซอร์ส GitHub",
    site: "เว็บไซต์ผลงาน",
    prev: "ก่อนหน้า",
    next: "ถัดไป",
    of: "ใบที่ {n} จาก {total}",
    groupOf: "กลุ่มที่ {g} จาก {gtotal}",
    groups: [
      {
        id: "ezoom",
        title: "宜眾資訊｜2026/06 起",
        items: [
          {
            icon: "fa-user-shield",
            tone: "brand-accent",
            title: "แพลตฟอร์มสิทธิ์ PGM",
            meta: "宜眾資訊 · 2026/06 起",
            desc: "PGM ดูแลบัญชี บทบาท และสิทธิ์ ใช้ .NET 10 แบบ Clean Architecture คลิปอธิบายว่าแยกจาก DGPM อย่างไร",
            tags: [".NET 10", "Clean Architecture", "JWT"],
            video: "media/dgpm-pgm.mp4"
          },
          {
            icon: "fa-diagram-project",
            tone: "brand-primary",
            title: "ระบบโครงการ DGPM",
            meta: "宜眾資訊 · 2026/06 起",
            desc: "DGPM เชื่อมบัญชีและสิทธิ์ของ PGM ด้วย JWT ใช้ .NET 10 แบบ Clean Architecture คลิปอธิบายการแยกระบบทั้งสอง",
            tags: [".NET 10", "Clean Architecture", "JWT"],
            video: "media/dgpm-pgm.mp4"
          }
        ]
      },
      {
        id: "independent",
        title: "พัฒนาอิสระส่วนตัว",
        items: [
          {
            icon: "fa-language",
            tone: "brand-primary",
            title: "Soraeru (สมุดศัพท์คำอ่านใกล้เสียง)",
            meta: "พัฒนาอิสระส่วนตัว",
            desc: "แอปท่องศัพท์ด้วยคำอ่านใกล้เสียง ใช้ MAUI Android กับ .NET API และให้ความหมาย คำอ่าน และคำใบ้ 2 ถึง 3 ชุด",
            tags: ["MAUI", ".NET API"],
            repo: "https://github.com/LarunHsuChenYu/APP-Soraeru",
            video: "media/soraeru-mvp.mp4"
          },
          {
            icon: "fa-object-group",
            tone: "brand-accent",
            title: "NestPCB",
            meta: "พัฒนาอิสระส่วนตัว",
            desc: "แพลตฟอร์มประเมินการจัดวางแผงงาน PCB วางชิ้นส่วนบนแคนวาส ตั้งค่าสเปกกระบวนการ แล้วเทียบแบบและพิกัด CAM หน้าจอใช้ React, Vite และ shadcn/ui ส่วนหลังบ้านเป็น ASP.NET Core 10 และแพ็กด้วย Docker เพื่อขึ้น Railway",
            tags: ["ASP.NET Core 10", "React", "Vite", "shadcn/ui", "Docker", "Railway"],
            points: ["แคนวาสโต๊ะทำงาน", "ตั้งค่าสเปกกระบวนการ", "เทียบแบบและพิกัด CAM"],
            site: "https://smartpcb.ash-ben.com/"
          },
          {
            icon: "fa-file-lines",
            tone: "yellow-500",
            title: "OfficeLegacyConverter",
            meta: "พัฒนาอิสระส่วนตัว",
            desc: "เครื่องมือ Windows สำหรับอัปเกรดไฟล์ Word, Excel, PowerPoint รุ่นเก่า แปลง Office เป็น PDF รวม PDF และแปลง Office, PDF หรือ Outlook .msg เป็น Markdown",
            tags: ["C#", "Markdown"],
            repo: "https://github.com/LarunHsuChenYu/OfficeLegacyConverter"
          },
          {
            icon: "fa-scale-balanced",
            tone: "brand-primary",
            title: "ระบบการเงิน Ash & Ben",
            meta: "พัฒนาอิสระส่วนตัว",
            desc: "ศูนย์ตัดสินใจด้านการเงิน ดูยอดบัญชีธนาคารและระดับเงินสด ค่าใช้จ่ายดำเนินงานสะสมและระยะวิ่ง เงินทดรองและเงินคืนของผู้ถือหุ้น และกองทุนโครงการ รองรับสมดุลการลงทุนจริง 50/50 ของผู้ก่อตั้ง การลงบัญชีเงินจริงและการปรับสมดุล เรดาร์ค่าใช้จ่ายหลายมิติ การสมัคร SaaS และโดเมน รวมถึงบัญชีแยกประเภทของกิจการ แท่นลงบัญชีเงินทุนและปรับสมดุล 50/50 จัดการการลงบัญชีผู้ถือหุ้น การปรับช่องว่างการลงทุน และการเพิ่มทุนพร้อมกันสองคน รวมถึงแปลงเงินทดรองส่วนตัวเป็นบัญชีผู้ถือหุ้น (Debt-to-Equity) เทียบเงินฝากกระแสรายวันกับการเพิ่มทุนอย่างเป็นทางการ เงินทดรองค้าง แหล่งเงินทุนรวมของผู้ก่อตั้ง การเตือนช่องว่างและการเติมทุน แปลงเงินทดรองทั้งหมดเป็นทุน ชำระด้วยการโอนธนาคาร และแผงเพิ่มทุนสามวินาที เรดาร์ค่าใช้จ่ายและการบันทึกด่วนแยกโครงสร้าง COGS/OPEX จัดอันดับการใช้จ่ายของผู้ขาย อนุมัติสองผู้ถือหุ้น รายการรออนุมัติและร่องรอยการตรวจ การแยกหน้าที่ และเพิ่มค่าใช้จ่าย การติดตามการสมัคร SaaS และวันหมดอายุโดเมนแยกต้นทุนคลาวด์รายเดือนคงที่กับปริมาณใช้ผันแปร ติดตามการใช้ AI Token เตือนก่อนโดเมนหลุด และเตือนค่าธรรมเนียมโดเมน รายละเอียดการสมัครมีรอบบิล บัญชี ค่าต่ออายุอัตโนมัติ และวันหมดอายุ บัญชีแยกประเภทและงบทดลองใช้บัญชีคู่แบบเข้มงวด มีการตรวจสมดุลเดบิตเครดิตอัตโนมัติ สมุดรายวันทุกบัญชีและการปิดงวด แยกสินทรัพย์ หนี้สิน ส่วนของเจ้าของ และต้นทุนค่าใช้จ่าย ตรวจสมการบัญชี งบทดลองรายบัญชี และสมุดรายวันใบสำคัญ เมนูซ้ายมีภาพรวมการเงิน การลงบัญชี ติดตามค่าใช้จ่าย การสมัคร บำรุงรักษาผู้ขาย บัญชีแยกประเภท และการตั้งค่าส่วนตัว",
            tags: [".NET 10 Blazor", "MudBlazor", "SQL Server", "Dapper"],
            points: ["ศูนย์ตัดสินใจด้านการเงิน", "ปรับสมดุล 50/50 และอนุมัติเรดาร์ค่าใช้จ่าย", "บัญชีแยกประเภท SaaS และวันหมดอายุโดเมน"]
          }
        ]
      },
      {
        id: "bellwether",
        title: "Bellwether Electronic｜2025/11–2026/05",
        items: [
          {
            icon: "fa-network-wired",
            tone: "brand-accent",
            title: "MES–SAP WebAPI V2.6",
            meta: "Bellwether Electronic · 2025/11–2026/05",
            desc: "ออกแบบ JWT, แปลง JSON เป็น SAP RFC/BAPI, งานอะซิงก์ HTTP 202, ยืนยันรับเข้า, BOM ใบสั่งผลิต, รับ-จ่ายของแบบซิงก์ และคีย์กันซ้ำ 5 นาที ปิดคำขอ SAP 79 รายการ ครอบคลุม MM/PP/SD/FI และสิทธิ์โรงงานเวียดนาม ตามการตรวจ ISO/IPO",
            points: ["WebAPI V2.6 · JWT / RFC/BAPI / HTTP 202", "ปิดคำขอ SAP 79 รายการ (ตรวจ ISO/IPO)"],
          },
          {
            icon: "fa-boxes-stacked",
            tone: "brand-primary",
            title: "การจัดการทรัพย์สิน ITAM",
            meta: "Bellwether Electronic · 2025/11–2026/05",
            desc: "ดูแลทรัพย์สิน IT 438 รายการ ใน 8 แห่ง หน้าหลักรวมการเพิ่ม แก้ไข โอน ตรวจนับ และบันทึกตรวจสอบ รองรับจีน อังกฤษ ไทย และเวียดนาม",
            points: ["8 แห่ง · ทรัพย์สิน IT 438 รายการ", "ติดตามใบโอนได้", "หน้าจอจีน อังกฤษ ไทย และเวียดนาม"]
          },
          {
            icon: "fa-heart-pulse",
            tone: "brand-accent",
            title: "ระบบเฝ้าดูเครื่องใบกำกับภาษีอิเล็กทรอนิกส์ Turnkey Monitor",
            meta: "Bellwether Electronic · 2025/11–2026/05",
            desc: "สร้างระบบเฝ้าดูเครื่องใบกำกับภาษีอิเล็กทรอนิกส์ด้วย .NET 8 แยกบริการกับหน้าเฝ้าดู อัปเดตทุก 5 วินาที และแจ้งเตือนด้วยอีเมลกับ Webhook",
            points: ["ตรวจเครื่องและบริการทุก 5 วินาที", "แจ้งเตือนอีเมลและ Webhook"],
            tags: [".NET 8", "ทุก 5 วินาที"]
          },
          {
            icon: "fa-clipboard-check",
            tone: "yellow-500",
            title: "ตรวจสิ่งอำนวยความสะดวกและเข้า-ออกห้องเซิร์ฟเวอร์",
            meta: "Bellwether Electronic · 2025/11–2026/05",
            desc: "แปลงการตรวจโชว์รูม การตรวจสภาพห้องเซิร์ฟเวอร์ และการบันทึกเข้า-ออกเป็นแบบอิเล็กทรอนิกส์ พร้อมรายงานรายเดือน หากผิดปกติต้องเขียนคำอธิบาย",
            points: ["ตรวจโชว์รูม: สวิตช์ หน้าจอ IoT ทีวี และหุ่นยนต์", "อุณหภูมิห้อง 18–27°C ความชื้น 30–80%", "บันทึกเวลา เหตุผล และผู้ติดตาม"]
          },
          {
            icon: "fa-door-open",
            tone: "yellow-500",
            title: "ระบบห้องประชุม 4 โรงงาน",
            meta: "Bellwether Electronic · 2025/11–2026/05",
            desc: "ทำระบบจองห้องประชุม 4 โรงงาน เพื่อเพิ่มประสิทธิภาพงานธุรการ",
            points: ["ระบบห้องประชุมเพิ่มประสิทธิภาพงานธุรการ 40%"]
          },
          {
            icon: "fa-laptop",
            tone: "brand-accent",
            title: "ตัวสร้างรายงานตรวจรับจัดซื้อคอมพิวเตอร์ผิงเจิ้น",
            meta: "Bellwether Electronic · 2025/11–2026/05",
            desc: "เครื่องมือรายงานตรวจรับจัดซื้อคอมพิวเตอร์ที่ผิงเจิ้น ใช้ลดเวลาส่งมอบเครื่องใหม่",
            points: ["เวลาส่งมอบเครื่องใหม่ -30%"]
          },
          {
            icon: "fa-gears",
            tone: "red-500",
            title: "ป้ายสะท้อนแสงไลน์ MM และการประเมิน AGV",
            meta: "Bellwether Electronic · 2025/11–2026/05",
            desc: "ปรับการอ่านป้ายสะท้อนแสงของหุ่นยนต์ไลน์ MM และประเมิน SWOT ผู้ขาย AGV รวมถึงนำการเชื่อมต่อ MES ของ Chroma และการวาง PDA/เครือข่าย",
            points: ["อัตราอ่านป้ายสำเร็จ >95%", "ประเมิน SWOT ผู้ขาย AGV"]
          }
        ]
      },
      {
        id: "enrich",
        title: "Enrich Industrial (ไทย)｜2024/07–2025/10",
        items: [
          {
            icon: "fa-file-invoice",
            tone: "yellow-500",
            title: "IT WorkPlant และห้องสถานการณ์ Oracle",
            meta: "Enrich Industrial (ไทย) · 2024/07–2025/10",
            desc: "สร้าง IT WorkPlant พร้อมแจ้งเตือน LINE API และบอร์ด Oracle War Room รวมถึงแปลงใบขนส่งอัตโนมัติ",
            points: ["เวลาประมวลผล IT -40% · การมองเห็นปัญหา +70%", "งานธุรการ -50% · กระดาษ -80%", "ข้อผิดพลาดใบขนส่ง -60% · ประสิทธิภาพ +40%"]
          },
          {
            icon: "fa-server",
            tone: "brand-primary",
            title: "บูรณาการห้องเซิร์ฟเวอร์และอัปเกรด IDC",
            meta: "Enrich Industrial (ไทย) · 2024/07–2025/10",
            desc: "ปรับปรุงระบบไฟและทำความเย็น ติดตั้ง EPMS และแอนติไวรัสกลาง พร้อมนโยบายไฟร์วอลล์ใช้ร่วมทั้งกลุ่ม",
            points: ["MTTR ลด 60% · ความเสี่ยงเหตุ ลด 40% · การตอบสนอง ลด 30%", "เลี่ยงความเสียหายที่อาจเกิดประมาณ 2 ล้านบาท"]
          },
          {
            icon: "fa-right-left",
            tone: "brand-primary",
            title: "เชื่อม SAP จีน กับ TIPTOP ไทย",
            meta: "Enrich Industrial (ไทย) · 2024/07–2025/10",
            desc: "เชื่อมการส่งข้อมูลระหว่าง SAP จีน กับ TIPTOP ERP ไทย และประเมินผู้ขาย MES ช่วงต้นพร้อมวางงบ",
            points: ["ความสอดคล้องของข้อมูล +40%", "เวลาทำงานมือ -30%"]
          }
        ]
      },
      {
        id: "chengluh",
        title: "Vietnam Ching Luh Shoe｜2018/01–2018/12",
        items: [
          {
            icon: "fa-robot",
            tone: "red-500",
            title: "จลนศาสตร์และจำลอง 3D ของ Delta 3D Robot",
            meta: "Vietnam Ching Luh Shoe · 2018/01–2018/12",
            desc: "สร้างเซลล์ Delta 3D Robot พร้อมควบคุมจลนศาสตร์และจำลอง 3D",
            tags: ["C# / OpenGL", "Kinematics"],
            repo: "https://github.com/LarunHsuChenYu/Delta-3D-Robot"
          }
        ]
      }
    ]
  },
  es: {
    watch: "Ver presentación del portafolio",
    repo: "Código en GitHub",
    site: "Sitio del proyecto",
    prev: "Anterior",
    next: "Siguiente",
    of: "Tarjeta {n} de {total}",
    groupOf: "Grupo {g} de {gtotal}",
    groups: [
      {
        id: "ezoom",
        title: "宜眾資訊｜2026/06–Presente",
        items: [
          {
            icon: "fa-user-shield",
            tone: "brand-accent",
            title: "Plataforma de permisos PGM",
            meta: "宜眾資訊 · 2026/06–Presente",
            desc: "PGM gestiona cuentas, roles y permisos. Usa .NET 10 con Clean Architecture. La presentación muestra cómo se separa de DGPM.",
            tags: [".NET 10", "Clean Architecture", "JWT"],
            video: "media/dgpm-pgm.mp4"
          },
          {
            icon: "fa-diagram-project",
            tone: "brand-primary",
            title: "Sistema de proyectos DGPM",
            meta: "宜眾資訊 · 2026/06–Presente",
            desc: "DGPM entra a las cuentas y permisos de PGM con JWT. Usa .NET 10 con Clean Architecture. La presentación muestra cómo se separan ambos sistemas.",
            tags: [".NET 10", "Clean Architecture", "JWT"],
            video: "media/dgpm-pgm.mp4"
          }
        ]
      },
      {
        id: "independent",
        title: "Desarrollo personal independiente",
        items: [
          {
            icon: "fa-language",
            tone: "brand-primary",
            title: "Soraeru (notas fonéticas de idiomas)",
            meta: "Desarrollo personal independiente",
            desc: "App de vocabulario con mnemotecnia fonética personal. El cliente MAUI Android habla con una API .NET y devuelve significado, lectura y 2 o 3 pistas fonéticas.",
            tags: ["MAUI", ".NET API"],
            repo: "https://github.com/LarunHsuChenYu/APP-Soraeru",
            video: "media/soraeru-mvp.mp4"
          },
          {
            icon: "fa-object-group",
            tone: "brand-accent",
            title: "NestPCB",
            meta: "Desarrollo personal independiente",
            desc: "Plataforma para evaluar el anidado de paneles de trabajo PCB. Coloca piezas en el lienzo, define reglas de proceso y compara propuestas con coordenadas CAM. La interfaz usa React, Vite y shadcn/ui; el backend es ASP.NET Core 10 y se empaqueta con Docker para Railway.",
            tags: ["ASP.NET Core 10", "React", "Vite", "shadcn/ui", "Docker", "Railway"],
            points: ["Lienzo de trabajo", "Ajustes de proceso", "Comparación y coordenadas CAM"],
            site: "https://smartpcb.ash-ben.com/"
          },
          {
            icon: "fa-file-lines",
            tone: "yellow-500",
            title: "OfficeLegacyConverter",
            meta: "Desarrollo personal independiente",
            desc: "Herramienta de Windows para actualizar Word, Excel y PowerPoint antiguos, convertir Office a PDF, unir PDF y pasar Office, PDF u Outlook .msg a Markdown.",
            tags: ["C#", "Markdown"],
            repo: "https://github.com/LarunHsuChenYu/OfficeLegacyConverter"
          },
          {
            icon: "fa-scale-balanced",
            tone: "brand-primary",
            title: "Sistema financiero Ash & Ben",
            meta: "Desarrollo personal independiente",
            desc: "Centro de decisión financiera. Muestra el saldo bancario y el nivel de caja, el gasto operativo acumulado y la pista de caja, los adelantos y reembolsos de socios, y el fondo total del proyecto. Cubre la paridad 50/50 de aportes reales de los fundadores, el asiento y nivelación de caja, el radar multidimensional de gastos, las suscripciones SaaS y dominios, y el libro mayor. El puesto de asiento de capital y nivelación 50/50 trata depósitos de socios, nivelación de brechas de aporte y llamadas de capital en pareja. También cubre pasar adelantos personales a cuentas corrientes de socios (Debt-to-Equity), contrastar depósitos a la vista con capital formal, adelantos abiertos, el fondo combinado de los fundadores, avisos de brecha y aportes de cobertura, convertir todos los adelantos en capital, liquidarlos con transferencia bancaria y un panel de capital de tres segundos. El radar de gastos y el alta rápida cubren el desglose COGS/OPEX, el ranking de consumo por proveedor, la aprobación de dos socios, pendientes y rastro de revisión, segregación de funciones y alta de gasto. El seguimiento de suscripciones SaaS y vencimiento de dominios separa el costo fijo mensual de nube del uso variable, sigue el consumo de tokens de IA, avisa antes de la caída del dominio y recuerda vencimientos de dominio y tasas. El detalle incluye ciclo de cobro, cuenta, renovación automática y vencimiento. El libro mayor y el balance de comprobación usan partida doble estricta, con control automático de debe y haber, diario de todas las cuentas y cierre de periodo, vistas separadas de activo, pasivo, patrimonio y costos, control de la ecuación contable, balance de comprobación por cuenta y diario de comprobantes. El menú izquierdo incluye resumen, asientos, seguimiento de gastos, suscripciones, mantenimiento de proveedores, mayor y ajustes personales.",
            tags: [".NET 10 Blazor", "MudBlazor", "SQL Server", "Dapper"],
            points: ["Centro de decisión financiera", "Nivelación 50/50 y aprobación del radar", "Mayor, SaaS y vencimiento de dominio"]
          }
        ]
      },
      {
        id: "bellwether",
        title: "Bellwether Electronic｜2025/11–2026/05",
        items: [
          {
            icon: "fa-network-wired",
            tone: "brand-accent",
            title: "MES–SAP WebAPI V2.6",
            meta: "Bellwether Electronic · 2025/11–2026/05",
            desc: "Se diseñó autenticación JWT, conversión de JSON a SAP RFC/BAPI, trabajos asíncronos HTTP 202, acuse de entrada, BOM de orden, recepción y salida sincronizadas, y claves de idempotencia de 5 minutos. Se cerraron 79 solicitudes SAP de MM/PP/SD/FI y permisos de la planta de Vietnam para auditorías ISO/IPO.",
            points: ["WebAPI V2.6 · JWT / RFC/BAPI / HTTP 202", "79 solicitudes SAP cerradas (auditorías ISO/IPO)"],
          },
          {
            icon: "fa-boxes-stacked",
            tone: "brand-primary",
            title: "Gestión de activos ITAM",
            meta: "Bellwether Electronic · 2025/11–2026/05",
            desc: "Se gestionaron 438 activos de TI en 8 sedes. El portal cubre alta, transferencia, inventario y auditoría, con interfaz en chino, inglés, tailandés y vietnamita.",
            points: ["8 sedes · 438 activos de TI", "Se puede seguir el ticket de transferencia", "Interfaz en chino, inglés, tailandés y vietnamita"]
          },
          {
            icon: "fa-heart-pulse",
            tone: "brand-accent",
            title: "Monitor de host de factura electrónica Turnkey Monitor",
            meta: "Bellwether Electronic · 2025/11–2026/05",
            desc: "Se construyó un monitor .NET 8 del host de factura electrónica. El servicio y la página de vigilancia van separados, el estado se sincroniza cada 5 segundos y las alertas salen por correo y webhook.",
            points: ["Revisión de host y servicio cada 5 segundos", "Alertas por correo y webhook"],
            tags: [".NET 8", "Cada 5 segundos"]
          },
          {
            icon: "fa-clipboard-check",
            tone: "yellow-500",
            title: "Inspección de instalaciones y acceso a sala de servidores",
            meta: "Bellwether Electronic · 2025/11–2026/05",
            desc: "Se digitalizaron la inspección del showroom, el control ambiental de la sala y el registro de acceso, con informes mensuales. Un hallazgo anormal exige una nota.",
            points: ["Showroom: interruptores, pantallas IoT, televisores y robots", "Sala a 18–27°C y humedad 30–80%", "El acceso registra hora, motivo y acompañante"]
          },
          {
            icon: "fa-door-open",
            tone: "yellow-500",
            title: "Sistema de salas de 4 plantas",
            meta: "Bellwether Electronic · 2025/11–2026/05",
            desc: "Se implantó el sistema de reserva de salas de 4 plantas para subir la eficiencia administrativa.",
            points: ["El sistema de salas elevó la eficiencia administrativa 40%"]
          },
          {
            icon: "fa-laptop",
            tone: "brand-accent",
            title: "Generador de informes de aceptación de compra de PC en Pingzhen",
            meta: "Bellwether Electronic · 2025/11–2026/05",
            desc: "Herramienta de informe de aceptación de compra de PC en Pingzhen, usada para acortar la entrega de equipos nuevos.",
            points: ["Tiempo de entrega de PC nuevos -30%"]
          },
          {
            icon: "fa-gears",
            tone: "red-500",
            title: "Etiquetas reflectantes de línea MM y evaluación AGV",
            meta: "Bellwether Electronic · 2025/11–2026/05",
            desc: "Se ajustó el reconocimiento de etiquetas reflectantes del robot de línea MM y se completó la evaluación SWOT de proveedores AGV. También se lideró la interfaz MES de Chroma y el despliegue de PDA y red.",
            points: ["Éxito de reconocimiento >95%", "Evaluación SWOT de proveedores AGV"]
          }
        ]
      },
      {
        id: "enrich",
        title: "Enrich Industrial (Tailandia)｜2024/07–2025/10",
        items: [
          {
            icon: "fa-file-invoice",
            tone: "yellow-500",
            title: "IT WorkPlant y sala de control Oracle",
            meta: "Enrich Industrial (Tailandia) · 2024/07–2025/10",
            desc: "Se construyó IT WorkPlant con avisos LINE API y tableros Oracle War Room, además de la conversión automática de packing lists.",
            points: ["Tiempo de atención TI -40% · Visibilidad +70%", "Tiempo administrativo -50% · Papel -80%", "Errores de packing list -60% · Eficiencia +40%"]
          },
          {
            icon: "fa-server",
            tone: "brand-primary",
            title: "Integración de sala y actualización IDC",
            meta: "Enrich Industrial (Tailandia) · 2024/07–2025/10",
            desc: "Se rediseñó energía y refrigeración, se añadió monitoreo EPMS y antivirus centralizado, y se definieron reglas de firewall reutilizadas por el grupo.",
            points: ["MTTR -60% · Riesgo de incidente -40% · Respuesta -30%", "Se evitó una pérdida potencial de unos 2 millones de THB"]
          },
          {
            icon: "fa-right-left",
            tone: "brand-primary",
            title: "Sincronización SAP China y TIPTOP Tailandia",
            meta: "Enrich Industrial (Tailandia) · 2024/07–2025/10",
            desc: "Se integró SAP de China con TIPTOP ERP de Tailandia, y se completó la evaluación temprana de proveedores MES y el presupuesto.",
            points: ["Consistencia de datos +40%", "Tiempo manual -30%"]
          }
        ]
      },
      {
        id: "chengluh",
        title: "Vietnam Ching Luh Shoe｜2018/01–2018/12",
        items: [
          {
            icon: "fa-robot",
            tone: "red-500",
            title: "Cinemática y simulación 3D de Delta 3D Robot",
            meta: "Vietnam Ching Luh Shoe · 2018/01–2018/12",
            desc: "Se construyó una celda Delta 3D Robot con control cinemático y simulación 3D.",
            tags: ["C# / OpenGL", "Kinematics"],
            repo: "https://github.com/LarunHsuChenYu/Delta-3D-Robot"
          }
        ]
      }
    ]
  }
};
