window.RESUME_PROJECTS = {
  zh: {
    watch: "觀看作品簡報",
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
            icon: "fa-diagram-project",
            tone: "brand-primary",
            title: "DGPM 經銷管理系統",
            meta: "宜眾資訊 · 2026/06 起",
            desc: "問題：經銷作業需要獨立的管理系統。作法：建置 DGPM 經銷管理系統，人員權限沿用同公司的 PGM 模組。成果：經銷流程與帳號授權分開維護。以 .NET 10 Clean Architecture 開發。",
            tags: [".NET 10", "Clean Architecture", "JWT"],
            video: "media/dgpm-pgm.mp4"
          },
          {
            icon: "fa-user-shield",
            tone: "brand-accent",
            title: "PGM 人員權限模組",
            meta: "宜眾資訊 · 2026/06 起",
            desc: "問題：多個專案需要一致的帳號、角色與功能授權。作法：建置可掛到其他專案的 PGM 人員權限模組。成果：DGPM 使用這套權限。以 .NET 10 Clean Architecture 開發。",
            tags: [".NET 10", "Clean Architecture", "JWT"],
            video: "media/dgpm-pgm.mp4"
          },
          {
            icon: "fa-screwdriver-wrench",
            tone: "yellow-500",
            title: "MES MA 維護",
            meta: "宜眾資訊 · 2026/06 起",
            desc: "問題：帆宣 M7 廠購買 CPC 中國生產力開發的 MES 後，需要後續維護。作法：接手維護、排查與修正。成果：持續處理現場系統異常。"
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
            desc: "問題：MES 與 SAP 需要穩定的跨系統介面。作法：設計 JWT 認證、JSON 轉 SAP RFC/BAPI、HTTP 202 非同步任務、入站確認、工單 BOM、同步收發料與 5 分鐘冪等性鍵值。成果：結案 79 項 SAP 需求（MM/PP/SD/FI 及越南廠權限，配合 ISO/IPO 稽核）。",
            points: ["WebAPI V2.6 · JWT / RFC/BAPI / HTTP 202", "結案 79 項 SAP 需求（ISO/IPO 稽核）"]
          },
          {
            icon: "fa-boxes-stacked",
            tone: "brand-primary",
            title: "ITAM 資產管理",
            meta: "貝爾威勒電子 · 2025/11–2026/05",
            desc: "問題：多據點 IT 資產需要集中管理。作法：建置入口頁，處理新增、編輯、轉移、盤點與稽核日誌。成果：管理 8 據點共 438 項 IT 資產，並支援中、英、泰、越四語。",
            points: ["8 據點 · 438 項 IT 資產", "轉移單號可追蹤", "中／英／泰／越四語介面"]
          },
          {
            icon: "fa-heart-pulse",
            tone: "brand-accent",
            title: "電子發票主機監控 Turnkey Monitor",
            meta: "貝爾威勒電子 · 2025/11–2026/05",
            desc: "問題：電子發票主機狀態需要持續掌握。作法：以 .NET 8 建置監控，服務與觀測網頁分開，每 5 秒同步狀態。成果：異常時寄送 Email 並送出 Webhook。",
            points: ["每 5 秒巡檢主機與服務", "Email 與 Webhook 雙通道警報"],
            tags: [".NET 8", "每 5 秒"]
          },
          {
            icon: "fa-clipboard-check",
            tone: "yellow-500",
            title: "設施巡檢與機房出入",
            meta: "貝爾威勒電子 · 2025/11–2026/05",
            desc: "問題：巡檢與出入登記原本不易彙整。作法：把形象館巡檢、機房環境檢查與機房出入登記做成電子表單。成果：可產出月報，巡檢異常時必須填寫說明。",
            points: ["形象館巡檢：感應開關、IoT 螢幕、大電視與機器人", "機房溫度 18–27°C、濕度 30–80%", "出入登記含進出時間、事由與陪同人員"]
          },
          {
            icon: "fa-door-open",
            tone: "yellow-500",
            title: "4 廠區會議室系統",
            meta: "貝爾威勒電子 · 2025/11–2026/05",
            desc: "問題：多廠區會議室預約需要統一入口。作法：建置 4 廠區會議室預約系統。成果：會議室預約改由系統處理。",
            points: ["4 廠區會議室預約系統"]
          },
          {
            icon: "fa-laptop",
            tone: "brand-accent",
            title: "平鎮電腦採購驗收報告生成器",
            meta: "貝爾威勒電子 · 2025/11–2026/05",
            desc: "問題：新機驗收報告需要重複整理。作法：建置平鎮電腦採購驗收報告工具。成果：驗收報告改由工具產出。",
            points: ["平鎮電腦採購驗收報告工具"]
          },
          {
            icon: "fa-gears",
            tone: "red-500",
            title: "MM 產線反光標識與 AGV 評估",
            meta: "貝爾威勒電子 · 2025/11–2026/05",
            desc: "問題：產線反光標籤識別與搬運方案需要評估。作法：調優 MM 產線 Robot 反光標籤識別，並完成 AGV 供應商 SWOT 評估。成果：完成識別調優與供應商評估；另主導致茂 MES 跨系統串接介面與 PDA／網路佈建。",
            points: ["調優反光標籤識別", "AGV 供應商 SWOT 評估"]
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
            title: "IT WorkPlant 與 Oracle 營運看板",
            meta: "恩泰實業（泰國）· 2024/07–2025/10",
            desc: "問題：IT 案件與現場資訊需要集中處理。作法：自研 IT WorkPlant（含 LINE API 通知）與 Oracle 營運看板，並做船運單自動轉換。成果：案件、看板與船運單轉換改由系統處理。",
            points: ["IT WorkPlant 與 LINE API 通知", "Oracle 營運看板", "船運單自動轉換"]
          },
          {
            icon: "fa-server",
            tone: "brand-primary",
            title: "機房整合／IDC 基礎架構升級",
            meta: "恩泰實業（泰國）· 2024/07–2025/10",
            desc: "問題：機房電源、冷卻與監控需要重整。作法：改造電源與冷卻配置、導入 EPMS 監控與集中防毒，並建置集團共用防火牆策略。成果：機房監控、防毒與防火牆策略完成上線。",
            points: ["電源與冷卻配置改造", "EPMS 監控與集中防毒", "集團共用防火牆策略"]
          },
          {
            icon: "fa-right-left",
            tone: "brand-primary",
            title: "中國 SAP 與泰國 TIPTOP 串接",
            meta: "恩泰實業（泰國）· 2024/07–2025/10",
            desc: "問題：中國 SAP 與泰國 TIPTOP 需要互通。作法：打通兩套 ERP 的資料拋轉，並完成 MES 前期廠商評估與預算規劃。成果：跨國 ERP 資料可以拋轉，MES 前期評估完成。",
            points: ["SAP 與 TIPTOP 資料拋轉", "MES 前期廠商評估與預算規劃"]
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
            desc: "問題：產線需要可驗證的機器人單元。作法：建置 Delta 3D Robot 單元，完成運動學控制與 3D 模擬。成果：機器人單元可做運動控制與模擬回放。",
            tags: ["C# / OpenGL", "Kinematics"]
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
            desc: "問題：單字難記。作法：MAUI Android 搭配 .NET API，由 Gemini 依詞義與讀音產出個人化空耳；Prompt 與結果格式由自己設計並檢查。成果：每次回傳詞義、讀音與 2 至 3 組空耳。仍在評估上線。",
            tags: ["MAUI", ".NET API", "Gemini"],
            video: "media/soraeru-mvp.mp4"
          },
          {
            icon: "fa-object-group",
            tone: "brand-accent",
            title: "NestPCB",
            meta: "個人獨立開發",
            desc: "問題：PCB 工作板合拼需要先評估排樣。作法：在畫布放置零件、設定製程規格，並比對方案與 CAM 座標。成果：可在公開作品網站操作評估流程。",
            tags: ["ASP.NET Core 10", "React", "Vite"],
            points: ["工作台畫布", "製程規格設定", "方案比對與 CAM 座標"],
            site: "https://smartpcb.ash-ben.com/"
          },
          {
            icon: "fa-file-lines",
            tone: "yellow-500",
            title: "OfficeLegacyConverter",
            meta: "個人獨立開發",
            desc: "問題：舊版 Office 檔案不易沿用。作法：做成 Windows 桌面工具。成果：可升級舊版 Word、Excel、PowerPoint，並支援 Office 轉 PDF、PDF 合併，以及轉成 Markdown。",
            tags: ["C#", "Markdown"]
          },
          {
            icon: "fa-scale-balanced",
            tone: "brand-primary",
            title: "Ash & Ben 財務系統",
            meta: "個人獨立開發",
            desc: "個人財務工具，用來查看財務總覽、處理入帳，並監控訂閱狀態。",
            tags: [".NET 10 Blazor", "MudBlazor", "SQL Server"],
            points: ["財務總覽", "入帳", "訂閱監控"]
          }
        ]
      }
    ]
  },
  en: {
    watch: "Watch portfolio briefing",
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
            icon: "fa-diagram-project",
            tone: "brand-primary",
            title: "DGPM Dealer Management System",
            meta: "宜眾資訊 · 2026/06–Present",
            desc: "Problem: dealer operations needed a dedicated management system. Approach: built the DGPM dealer management system and reused the in-house PGM permission module. Result: dealer workflows and account grants are maintained separately. Built with .NET 10 Clean Architecture.",
            tags: [".NET 10", "Clean Architecture", "JWT"],
            video: "media/dgpm-pgm.mp4"
          },
          {
            icon: "fa-user-shield",
            tone: "brand-accent",
            title: "PGM Personnel Permission Module",
            meta: "宜眾資訊 · 2026/06–Present",
            desc: "Problem: several projects needed consistent accounts, roles, and function grants. Approach: built the PGM personnel permission module so it can later attach to other projects. Result: DGPM uses this permission set. Built with .NET 10 Clean Architecture.",
            tags: [".NET 10", "Clean Architecture", "JWT"],
            video: "media/dgpm-pgm.mp4"
          },
          {
            icon: "fa-screwdriver-wrench",
            tone: "yellow-500",
            title: "MES MA Maintenance",
            meta: "宜眾資訊 · 2026/06–Present",
            desc: "Problem: after the Marketech M7 plant purchased the MES developed by CPC China Productivity, the system needed ongoing care. Approach: took over maintenance, troubleshooting, and fixes. Result: plant issues continue to be handled."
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
            desc: "Problem: MES and SAP needed a stable cross-system interface. Approach: built JWT auth, JSON-to-SAP RFC/BAPI mapping, HTTP 202 async jobs, inbound acknowledgement, work-order BOM, sync goods receipt/issue, and 5-minute idempotency keys. Result: closed 79 SAP requests covering MM/PP/SD/FI and Vietnam plant permissions for ISO/IPO audits.",
            points: ["WebAPI V2.6 · JWT / RFC/BAPI / HTTP 202", "79 SAP requests closed (ISO/IPO audits)"]
          },
          {
            icon: "fa-boxes-stacked",
            tone: "brand-primary",
            title: "ITAM Asset Management",
            meta: "Bellwether Electronic · 2025/11–2026/05",
            desc: "Problem: IT assets across sites needed one place to manage. Approach: built a portal for create/edit, transfer, inventory, and audit logs. Result: managed 438 IT assets across 8 sites, with Chinese, English, Thai, and Vietnamese UI.",
            points: ["8 sites · 438 IT assets", "Transfer tickets can be tracked", "Chinese, English, Thai, and Vietnamese UI"]
          },
          {
            icon: "fa-heart-pulse",
            tone: "brand-accent",
            title: "E-invoice Host Monitor (Turnkey Monitor)",
            meta: "Bellwether Electronic · 2025/11–2026/05",
            desc: "Problem: e-invoice host status needed continuous watch. Approach: built a .NET 8 monitor with a separate Windows service and watch page, syncing every 5 seconds. Result: alerts go out by email and webhook.",
            points: ["Host and service check every 5 seconds", "Email and webhook alerts"],
            tags: [".NET 8", "Every 5 seconds"]
          },
          {
            icon: "fa-clipboard-check",
            tone: "yellow-500",
            title: "Facility Inspection and Server-room Access",
            meta: "Bellwether Electronic · 2025/11–2026/05",
            desc: "Problem: inspection and access records were hard to consolidate. Approach: digitized showroom inspection, server-room environment checks, and access logs. Result: monthly reports are available, and abnormal findings require a written note.",
            points: ["Showroom checks for switches, IoT screens, TVs, and robots", "Server room 18–27°C and 30–80% humidity", "Access log records time, reason, and escort"]
          },
          {
            icon: "fa-door-open",
            tone: "yellow-500",
            title: "Four-plant Meeting-room System",
            meta: "Bellwether Electronic · 2025/11–2026/05",
            desc: "Problem: meeting rooms across plants needed one booking path. Approach: delivered a four-plant meeting-room booking system. Result: room booking is handled in the system.",
            points: ["Four-plant meeting-room booking"]
          },
          {
            icon: "fa-laptop",
            tone: "brand-accent",
            title: "Pingzhen PC Procurement Acceptance Report Generator",
            meta: "Bellwether Electronic · 2025/11–2026/05",
            desc: "Problem: new-PC acceptance reports had to be assembled by hand. Approach: built a Pingzhen PC procurement acceptance report tool. Result: acceptance reports are generated by the tool.",
            points: ["Pingzhen PC acceptance report tool"]
          },
          {
            icon: "fa-gears",
            tone: "red-500",
            title: "MM-line Reflective Labels and AGV Review",
            meta: "Bellwether Electronic · 2025/11–2026/05",
            desc: "Problem: line label recognition and transport options needed review. Approach: tuned MM-line robot reflective-label recognition and completed an AGV vendor SWOT review. Result: recognition tuning and vendor review were completed; also led Chroma MES interface design and PDA/network rollout.",
            points: ["Tuned reflective-label recognition", "AGV vendor SWOT evaluation"]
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
            title: "IT WorkPlant and Oracle Operations Board",
            meta: "Enrich Industrial (Thailand) · 2024/07–2025/10",
            desc: "Problem: IT cases and plant information needed a shared place. Approach: built IT WorkPlant with LINE API notices, Oracle operations boards, and packing-list conversion. Result: tickets, boards, and packing-list conversion run in the system.",
            points: ["IT WorkPlant with LINE API notices", "Oracle operations board", "Packing-list conversion"]
          },
          {
            icon: "fa-server",
            tone: "brand-primary",
            title: "Server-room Integration and IDC Upgrade",
            meta: "Enrich Industrial (Thailand) · 2024/07–2025/10",
            desc: "Problem: server-room power, cooling, and monitoring needed a rebuild. Approach: redesigned power and cooling, added EPMS monitoring and centralized antivirus, and set group-reused firewall rules. Result: monitoring, antivirus, and firewall rules were put in place.",
            points: ["Power and cooling redesign", "EPMS monitoring and centralized antivirus", "Group-reused firewall rules"]
          },
          {
            icon: "fa-right-left",
            tone: "brand-primary",
            title: "China SAP to Thailand TIPTOP Sync",
            meta: "Enrich Industrial (Thailand) · 2024/07–2025/10",
            desc: "Problem: China SAP and Thailand TIPTOP needed to exchange data. Approach: integrated the two ERP systems and completed early-stage MES vendor evaluation and budgeting. Result: ERP data can be transferred, and the early MES review is complete.",
            points: ["SAP and TIPTOP data transfer", "Early MES vendor evaluation and budgeting"]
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
            desc: "Problem: the line needed a robot cell that could be verified. Approach: built a Delta 3D robot cell with kinematics control and 3D simulation. Result: the cell supports motion control and simulation playback.",
            tags: ["C# / OpenGL", "Kinematics"]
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
            desc: "Problem: vocabulary is hard to retain. Approach: a MAUI Android client calls a .NET API, and Gemini returns personal sound-alike mnemonics. Prompt and output format are designed and checked by hand. Result: each request returns meaning, reading, and 2 to 3 sound-alike hints. Still evaluating launch.",
            tags: ["MAUI", ".NET API", "Gemini"],
            video: "media/soraeru-mvp.mp4"
          },
          {
            icon: "fa-object-group",
            tone: "brand-accent",
            title: "NestPCB",
            meta: "Independent personal work",
            desc: "Problem: PCB working-panel nesting needs an evaluation step. Approach: place parts on the canvas, set process rules, then compare layouts and CAM coordinates. Result: the evaluation flow is available on the public project site.",
            tags: ["ASP.NET Core 10", "React", "Vite"],
            points: ["Workbench canvas", "Process-rule settings", "Layout comparison and CAM coordinates"],
            site: "https://smartpcb.ash-ben.com/"
          },
          {
            icon: "fa-file-lines",
            tone: "yellow-500",
            title: "OfficeLegacyConverter",
            meta: "Independent personal work",
            desc: "Problem: legacy Office files are hard to reuse. Approach: built a Windows desktop tool. Result: it upgrades legacy Word, Excel, and PowerPoint files, converts Office files to PDF, merges PDFs, and turns files into Markdown.",
            tags: ["C#", "Markdown"]
          },
          {
            icon: "fa-scale-balanced",
            tone: "brand-primary",
            title: "Ash & Ben Finance System",
            meta: "Independent personal work",
            desc: "A personal finance tool for viewing the financial overview, recording postings, and monitoring subscriptions.",
            tags: [".NET 10 Blazor", "MudBlazor", "SQL Server"],
            points: ["Financial overview", "Posting", "Subscription monitoring"]
          }
        ]
      }
    ]
  },
  jp: {
    watch: "作品説明を見る",
    site: "作品サイト",
    prev: "前へ",
    next: "次へ",
    of: "{total}件中 {n}件目",
    groupOf: "{gtotal}組中 {g}組目",
    groups: [
      {
        id: "ezoom",
        title: "宜衆資訊｜2026/06〜現在",
        items: [
          {
            icon: "fa-diagram-project",
            tone: "brand-primary",
            title: "DGPM ディーラー管理システム",
            meta: "宜衆資訊 · 2026/06〜現在",
            desc: "課題：ディーラー業務には専用の管理システムが必要だった。対応：DGPM ディーラー管理システムを構築し、人員権限は同じ会社の PGM モジュールを使う。成果：ディーラー業務とアカウント権限を分けて保守できる。.NET 10 の Clean Architecture。",
            tags: [".NET 10", "Clean Architecture", "JWT"],
            video: "media/dgpm-pgm.mp4"
          },
          {
            icon: "fa-user-shield",
            tone: "brand-accent",
            title: "PGM 人員権限モジュール",
            meta: "宜衆資訊 · 2026/06〜現在",
            desc: "課題：複数案件でアカウント、ロール、機能権限を揃える必要があった。対応：後から他案件にも載せられる PGM 人員権限モジュールを構築した。成果：DGPM はこの権限を使う。.NET 10 の Clean Architecture。",
            tags: [".NET 10", "Clean Architecture", "JWT"],
            video: "media/dgpm-pgm.mp4"
          },
          {
            icon: "fa-screwdriver-wrench",
            tone: "yellow-500",
            title: "MES MA 保守",
            meta: "宜衆資訊 · 2026/06〜現在",
            desc: "課題：帆宣 M7 工場が CPC 中国生産力の開発した MES を購入した後、継続保守が必要だった。対応：保守、原因調査、修正を引き継いだ。成果：現場のシステム異常への対応を続けている。"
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
            desc: "課題：MES と SAP の間に安定した連携が必要だった。対応：JWT 認証、JSON から SAP RFC/BAPI への変換、HTTP 202 非同期、入庫確認、製造指図 BOM、同期入出庫、5分の冪等キーを設計した。成果：MM/PP/SD/FI およびベトナム工場権限を含む SAP 要望 79 件を ISO/IPO 監査に合わせて完了。",
            points: ["WebAPI V2.6 · JWT / RFC/BAPI / HTTP 202", "SAP要望 79件完了（ISO/IPO監査）"]
          },
          {
            icon: "fa-boxes-stacked",
            tone: "brand-primary",
            title: "ITAM 資産管理",
            meta: "ベルウェザー電子 · 2025/11–2026/05",
            desc: "課題：複数拠点の IT 資産を一か所で管理する必要があった。対応：追加・編集、資産移管、棚卸、監査ログを扱う入口画面を構築した。成果：8拠点、438件の IT 資産を管理し、中国語・英語・タイ語・ベトナム語に対応。",
            points: ["8拠点 · IT資産 438件", "移管番号で追跡できる", "中国語／英語／タイ語／ベトナム語"]
          },
          {
            icon: "fa-heart-pulse",
            tone: "brand-accent",
            title: "電子インボイス主機監視 Turnkey Monitor",
            meta: "ベルウェザー電子 · 2025/11–2026/05",
            desc: "課題：電子インボイス主機の状態を継続して把握する必要があった。対応：.NET 8 で監視を構築し、サービスと監視画面を分け、5秒ごとに状態を同期した。成果：異常時はメールと Webhook で通知する。",
            points: ["5秒ごとに主機とサービスを点検", "メールと Webhook の二重警報"],
            tags: [".NET 8", "5秒ごと"]
          },
          {
            icon: "fa-clipboard-check",
            tone: "yellow-500",
            title: "設備巡回とサーバルーム入退室",
            meta: "ベルウェザー電子 · 2025/11–2026/05",
            desc: "課題：巡回と入退室の記録をまとめにくかった。対応：ショールーム巡回、サーバルーム環境点検、入退室記録を電子化した。成果：月報を出せるようにし、異常時は説明の記入を必須にした。",
            points: ["ショールーム：センサー、IoT 画面、大型テレビ、ロボット", "室温 18–27°C、湿度 30–80%", "入退室の時刻・事由・同伴者を記録"]
          },
          {
            icon: "fa-door-open",
            tone: "yellow-500",
            title: "4工場の会議室システム",
            meta: "ベルウェザー電子 · 2025/11–2026/05",
            desc: "課題：複数工場の会議室予約を一つの入口で扱う必要があった。対応：4工場の会議室予約システムを整備した。成果：会議室予約をシステムで処理する。",
            points: ["4工場の会議室予約システム"]
          },
          {
            icon: "fa-laptop",
            tone: "brand-accent",
            title: "平鎮 PC 調達検収レポート生成",
            meta: "ベルウェザー電子 · 2025/11–2026/05",
            desc: "課題：新機の検収レポートを手作業でまとめていた。対応：平鎮の PC 調達検収レポートツールを構築した。成果：検収レポートをツールで出力する。",
            points: ["平鎮 PC 調達検収レポートツール"]
          },
          {
            icon: "fa-gears",
            tone: "red-500",
            title: "MM ライン反射ラベルと AGV 評価",
            meta: "ベルウェザー電子 · 2025/11–2026/05",
            desc: "課題：ラインの反射ラベル認識と搬送案の評価が必要だった。対応：MM ライン Robot の反射ラベル認識を調整し、AGV ベンダーの SWOT 評価を完了した。成果：認識調整とベンダー評価を完了。致茂 MES の連携仕様と PDA／ネットワーク敷設も主導。",
            points: ["反射ラベル認識を調整", "AGVベンダー SWOT 評価"]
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
            title: "IT WorkPlant と Oracle 運用ボード",
            meta: "恩泰実業（タイ）· 2024/07–2025/10",
            desc: "課題：IT 案件と現場情報をまとめて扱う必要があった。対応：LINE API 通知付きの IT WorkPlant と Oracle 運用ボードを自社開発し、船積書類の自動変換も行った。成果：案件、ボード、船積書類の変換をシステムで処理する。",
            points: ["IT WorkPlant と LINE API 通知", "Oracle 運用ボード", "船積書類の自動変換"]
          },
          {
            icon: "fa-server",
            tone: "brand-primary",
            title: "サーバールーム統合／IDC 改修",
            meta: "恩泰実業（タイ）· 2024/07–2025/10",
            desc: "課題：サーバールームの電源、冷却、監視を見直す必要があった。対応：電源・冷却を見直し、EPMS 監視と集中ウイルス対策を導入し、グループ共用のファイアウォール方針を整備した。成果：監視、ウイルス対策、ファイアウォール方針を稼働させた。",
            points: ["電源と冷却の見直し", "EPMS 監視と集中ウイルス対策", "グループ共用ファイアウォール方針"]
          },
          {
            icon: "fa-right-left",
            tone: "brand-primary",
            title: "中国 SAP とタイ TIPTOP 連携",
            meta: "恩泰実業（タイ）· 2024/07–2025/10",
            desc: "課題：中国 SAP とタイ TIPTOP のデータをつなぐ必要があった。対応：両 ERP のデータ連携を通し、MES 前期のベンダー評価と予算計画を実施した。成果：ERP データを連携でき、MES 前期評価を完了した。",
            points: ["SAP と TIPTOP のデータ連携", "MES 前期のベンダー評価と予算計画"]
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
            desc: "課題：検証できるロボットセルが必要だった。対応：Delta 3D Robot セルを構築し、運動学制御と 3D シミュレーションを完成させた。成果：運動制御とシミュレーション再生ができる。",
            tags: ["C# / OpenGL", "Kinematics"]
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
            title: "Soraeru（語呂合わせ単語帳）",
            meta: "個人独立開発",
            desc: "課題：単語が覚えにくい。対応：MAUI Android と .NET API を使い、Gemini が語義と読みに沿った個人化語呂を返す。Prompt と出力形式は自分で設計し確認する。成果：語義・読み・語呂を 2〜3 件返す。公開はまだ検討中。",
            tags: ["MAUI", ".NET API", "Gemini"],
            video: "media/soraeru-mvp.mp4"
          },
          {
            icon: "fa-object-group",
            tone: "brand-accent",
            title: "NestPCB",
            meta: "個人独立開発",
            desc: "課題：PCB 作業パネルの面付けは事前評価が必要。対応：作業台キャンバスで部品を置き、工程仕様を設定し、案の比較と CAM 座標を確認する。成果：公開サイトで評価の流れを操作できる。",
            tags: ["ASP.NET Core 10", "React", "Vite"],
            points: ["作業台キャンバス", "工程仕様の設定", "案の比較と CAM 座標"],
            site: "https://smartpcb.ash-ben.com/"
          },
          {
            icon: "fa-file-lines",
            tone: "yellow-500",
            title: "OfficeLegacyConverter",
            meta: "個人独立開発",
            desc: "課題：旧 Office ファイルを再利用しにくい。対応：Windows デスクトップツールにした。成果：旧 Word／Excel／PowerPoint の形式更新、Office の PDF 化、PDF 結合、Markdown 化ができる。",
            tags: ["C#", "Markdown"]
          },
          {
            icon: "fa-scale-balanced",
            tone: "brand-primary",
            title: "Ash & Ben 財務システム",
            meta: "個人独立開発",
            desc: "財務概要の確認、入金処理、購読状況の監視を行う個人向け財務ツール。",
            tags: [".NET 10 Blazor", "MudBlazor", "SQL Server"],
            points: ["財務概要", "入金", "購読監視"]
          }
        ]
      }
    ]
  },
  th: {
    watch: "ดูคลิปผลงาน",
    site: "เว็บไซต์ผลงาน",
    prev: "ก่อนหน้า",
    next: "ถัดไป",
    of: "ใบที่ {n} จาก {total}",
    groupOf: "กลุ่มที่ {g} จาก {gtotal}",
    groups: [
      {
        id: "ezoom",
        title: "อีซูม อินฟอร์เมชัน｜ตั้งแต่ 2026/06",
        items: [
          {
            icon: "fa-diagram-project",
            tone: "brand-primary",
            title: "ระบบจัดการตัวแทนจำหน่าย DGPM",
            meta: "อีซูม อินฟอร์เมชัน · ตั้งแต่ 2026/06",
            desc: "ปัญหา: งานตัวแทนจำหน่ายต้องการระบบจัดการของตัวเอง วิธีทำ: สร้างระบบจัดการตัวแทนจำหน่าย DGPM และใช้สิทธิ์จากโมดูล PGM ของบริษัทเดียวกัน ผลลัพธ์: แยกงานตัวแทนจำหน่ายออกจากสิทธิ์บัญชีได้ ใช้ .NET 10 แบบ Clean Architecture",
            tags: [".NET 10", "Clean Architecture", "JWT"],
            video: "media/dgpm-pgm.mp4"
          },
          {
            icon: "fa-user-shield",
            tone: "brand-accent",
            title: "โมดูลสิทธิ์บุคลากร PGM",
            meta: "อีซูม อินฟอร์เมชัน · ตั้งแต่ 2026/06",
            desc: "ปัญหา: หลายโครงการต้องการบัญชี บทบาท และสิทธิ์ที่สอดคล้องกัน วิธีทำ: สร้างโมดูลสิทธิ์บุคลากร PGM ที่ต่อยอดไปโครงการอื่นได้ ผลลัพธ์: DGPM ใช้สิทธิ์ชุดนี้ ใช้ .NET 10 แบบ Clean Architecture",
            tags: [".NET 10", "Clean Architecture", "JWT"],
            video: "media/dgpm-pgm.mp4"
          },
          {
            icon: "fa-screwdriver-wrench",
            tone: "yellow-500",
            title: "การบำรุงรักษา MES MA",
            meta: "อีซูม อินฟอร์เมชัน · ตั้งแต่ 2026/06",
            desc: "ปัญหา: หลังโรงงาน Marketech M7 ซื้อ MES ที่ CPC จีนผลิตภาพพัฒนา ระบบต้องการการดูแลต่อ วิธีทำ: รับช่วงบำรุงรักษา ตรวจสอบสาเหตุ และแก้ไข ผลลัพธ์: ยังดูแลความผิดปกติของระบบหน้างานต่อเนื่อง"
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
            desc: "ปัญหา: MES กับ SAP ต้องการส่วนเชื่อมที่เสถียร วิธีทำ: ออกแบบ JWT, แปลง JSON เป็น SAP RFC/BAPI, งานอะซิงก์ HTTP 202, ยืนยันรับเข้า, BOM ใบสั่งผลิต, รับ-จ่ายของแบบซิงก์ และคีย์กันซ้ำ 5 นาที ผลลัพธ์: ปิดคำขอ SAP 79 รายการ ครอบคลุม MM/PP/SD/FI และสิทธิ์โรงงานเวียดนาม ตามการตรวจ ISO/IPO",
            points: ["WebAPI V2.6 · JWT / RFC/BAPI / HTTP 202", "ปิดคำขอ SAP 79 รายการ (ตรวจ ISO/IPO)"]
          },
          {
            icon: "fa-boxes-stacked",
            tone: "brand-primary",
            title: "การจัดการทรัพย์สิน ITAM",
            meta: "Bellwether Electronic · 2025/11–2026/05",
            desc: "ปัญหา: ทรัพย์สิน IT หลายแห่งต้องมีที่จัดการร่วม วิธีทำ: สร้างหน้าหลักสำหรับเพิ่ม แก้ไข โอน ตรวจนับ และบันทึกตรวจสอบ ผลลัพธ์: ดูแลทรัพย์สิน IT 438 รายการ ใน 8 แห่ง และรองรับจีน อังกฤษ ไทย และเวียดนาม",
            points: ["8 แห่ง · ทรัพย์สิน IT 438 รายการ", "ติดตามใบโอนได้", "หน้าจอจีน อังกฤษ ไทย และเวียดนาม"]
          },
          {
            icon: "fa-heart-pulse",
            tone: "brand-accent",
            title: "ระบบเฝ้าดูเครื่องใบกำกับภาษีอิเล็กทรอนิกส์ Turnkey Monitor",
            meta: "Bellwether Electronic · 2025/11–2026/05",
            desc: "ปัญหา: ต้องติดตามสถานะเครื่องใบกำกับภาษีอิเล็กทรอนิกส์ต่อเนื่อง วิธีทำ: สร้างระบบเฝ้าดูด้วย .NET 8 แยกบริการกับหน้าเฝ้าดู และอัปเดตทุก 5 วินาที ผลลัพธ์: แจ้งเตือนด้วยอีเมลกับ Webhook เมื่อผิดปกติ",
            points: ["ตรวจเครื่องและบริการทุก 5 วินาที", "แจ้งเตือนอีเมลและ Webhook"],
            tags: [".NET 8", "ทุก 5 วินาที"]
          },
          {
            icon: "fa-clipboard-check",
            tone: "yellow-500",
            title: "ตรวจสิ่งอำนวยความสะดวกและเข้า-ออกห้องเซิร์ฟเวอร์",
            meta: "Bellwether Electronic · 2025/11–2026/05",
            desc: "ปัญหา: บันทึกการตรวจและการเข้า-ออกสรุปได้ยาก วิธีทำ: แปลงการตรวจโชว์รูม การตรวจสภาพห้องเซิร์ฟเวอร์ และการบันทึกเข้า-ออกเป็นแบบอิเล็กทรอนิกส์ ผลลัพธ์: ออกรายงานรายเดือนได้ และหากผิดปกติต้องเขียนคำอธิบาย",
            points: ["ตรวจโชว์รูม: สวิตช์ หน้าจอ IoT ทีวี และหุ่นยนต์", "อุณหภูมิห้อง 18–27°C ความชื้น 30–80%", "บันทึกเวลา เหตุผล และผู้ติดตาม"]
          },
          {
            icon: "fa-door-open",
            tone: "yellow-500",
            title: "ระบบห้องประชุม 4 โรงงาน",
            meta: "Bellwether Electronic · 2025/11–2026/05",
            desc: "ปัญหา: การจองห้องประชุมหลายโรงงานต้องการทางเข้าเดียว วิธีทำ: ทำระบบจองห้องประชุม 4 โรงงาน ผลลัพธ์: การจองห้องประชุมทำในระบบ",
            points: ["ระบบจองห้องประชุม 4 โรงงาน"]
          },
          {
            icon: "fa-laptop",
            tone: "brand-accent",
            title: "ตัวสร้างรายงานตรวจรับจัดซื้อคอมพิวเตอร์ผิงเจิ้น",
            meta: "Bellwether Electronic · 2025/11–2026/05",
            desc: "ปัญหา: รายงานตรวจรับเครื่องใหม่ต้องรวบรวมด้วยมือ วิธีทำ: สร้างเครื่องมือรายงานตรวจรับจัดซื้อคอมพิวเตอร์ที่ผิงเจิ้น ผลลัพธ์: รายงานตรวจรับออกจากเครื่องมือ",
            points: ["เครื่องมือรายงานตรวจรับคอมพิวเตอร์ที่ผิงเจิ้น"]
          },
          {
            icon: "fa-gears",
            tone: "red-500",
            title: "ป้ายสะท้อนแสงไลน์ MM และการประเมิน AGV",
            meta: "Bellwether Electronic · 2025/11–2026/05",
            desc: "ปัญหา: ต้องปรับการอ่านป้ายและประเมินทางเลือกการขนย้าย วิธีทำ: ปรับการอ่านป้ายสะท้อนแสงของหุ่นยนต์ไลน์ MM และประเมิน SWOT ผู้ขาย AGV ผลลัพธ์: ปรับการอ่านป้ายและประเมินผู้ขายเสร็จ รวมถึงนำการเชื่อมต่อ MES ของ Chroma และการวาง PDA/เครือข่าย",
            points: ["ปรับการอ่านป้ายสะท้อนแสง", "ประเมิน SWOT ผู้ขาย AGV"]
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
            title: "IT WorkPlant และบอร์ดปฏิบัติการ Oracle",
            meta: "Enrich Industrial (ไทย) · 2024/07–2025/10",
            desc: "ปัญหา: งาน IT และข้อมูลหน้างานต้องมีที่รวม วิธีทำ: สร้าง IT WorkPlant พร้อมแจ้งเตือน LINE API และบอร์ดปฏิบัติการ Oracle รวมถึงแปลงใบขนส่งอัตโนมัติ ผลลัพธ์: งาน บอร์ด และการแปลงใบขนส่งทำในระบบ",
            points: ["IT WorkPlant และแจ้งเตือน LINE API", "บอร์ดปฏิบัติการ Oracle", "แปลงใบขนส่งอัตโนมัติ"]
          },
          {
            icon: "fa-server",
            tone: "brand-primary",
            title: "บูรณาการห้องเซิร์ฟเวอร์และอัปเกรด IDC",
            meta: "Enrich Industrial (ไทย) · 2024/07–2025/10",
            desc: "ปัญหา: ระบบไฟ การทำความเย็น และการเฝ้าดูห้องเซิร์ฟเวอร์ต้องจัดใหม่ วิธีทำ: ปรับระบบไฟและทำความเย็น เพิ่ม EPMS แอนติไวรัสกลาง และนโยบายไฟร์วอลล์ใช้ร่วมทั้งกลุ่ม ผลลัพธ์: ระบบเฝ้าดู แอนติไวรัส และนโยบายไฟร์วอลล์ใช้งานได้",
            points: ["ปรับระบบไฟและทำความเย็น", "EPMS และแอนติไวรัสกลาง", "นโยบายไฟร์วอลล์ใช้ร่วมทั้งกลุ่ม"]
          },
          {
            icon: "fa-right-left",
            tone: "brand-primary",
            title: "เชื่อม SAP จีน กับ TIPTOP ไทย",
            meta: "Enrich Industrial (ไทย) · 2024/07–2025/10",
            desc: "ปัญหา: SAP จีน กับ TIPTOP ไทย ต้องส่งข้อมูลถึงกัน วิธีทำ: เชื่อมการส่งข้อมูลระหว่างสองระบบ และประเมินผู้ขาย MES ช่วงต้นพร้อมวางงบ ผลลัพธ์: ส่งข้อมูล ERP ได้ และการประเมิน MES ช่วงต้นเสร็จ",
            points: ["ส่งข้อมูล SAP กับ TIPTOP", "ประเมินผู้ขาย MES ช่วงต้นและวางงบ"]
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
            desc: "ปัญหา: สายผลิตต้องการเซลล์หุ่นยนต์ที่ตรวจสอบได้ วิธีทำ: สร้างเซลล์ Delta 3D Robot พร้อมควบคุมจลนศาสตร์และจำลอง 3D ผลลัพธ์: ควบคุมการเคลื่อนที่และเล่นภาพจำลองได้",
            tags: ["C# / OpenGL", "Kinematics"]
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
            desc: "ปัญหา: คำศัพท์จำยาก วิธีทำ: MAUI Android เรียก .NET API แล้วให้ Gemini คืนคำอ่านใกล้เสียงตามความหมายและคำอ่าน โดยออกแบบ Prompt และตรวจรูปแบบผลลัพธ์เอง ผลลัพธ์: คืนความหมาย คำอ่าน และคำใบ้ 2 ถึง 3 ชุด ยังอยู่ระหว่างประเมินการเปิดใช้",
            tags: ["MAUI", ".NET API", "Gemini"],
            video: "media/soraeru-mvp.mp4"
          },
          {
            icon: "fa-object-group",
            tone: "brand-accent",
            title: "NestPCB",
            meta: "พัฒนาอิสระส่วนตัว",
            desc: "ปัญหา: การจัดวางแผงงาน PCB ต้องประเมินก่อน วิธีทำ: วางชิ้นส่วนบนแคนวาส ตั้งค่าสเปกกระบวนการ แล้วเทียบแบบและพิกัด CAM ผลลัพธ์: ใช้ขั้นตอนประเมินได้บนเว็บไซต์ผลงานสาธารณะ",
            tags: ["ASP.NET Core 10", "React", "Vite"],
            points: ["แคนวาสโต๊ะทำงาน", "ตั้งค่าสเปกกระบวนการ", "เทียบแบบและพิกัด CAM"],
            site: "https://smartpcb.ash-ben.com/"
          },
          {
            icon: "fa-file-lines",
            tone: "yellow-500",
            title: "OfficeLegacyConverter",
            meta: "พัฒนาอิสระส่วนตัว",
            desc: "ปัญหา: ไฟล์ Office รุ่นเก่านำกลับมาใช้ยาก วิธีทำ: ทำเป็นเครื่องมือ Windows ผลลัพธ์: อัปเกรดไฟล์ Word, Excel, PowerPoint รุ่นเก่า แปลง Office เป็น PDF รวม PDF และแปลงเป็น Markdown ได้",
            tags: ["C#", "Markdown"]
          },
          {
            icon: "fa-scale-balanced",
            tone: "brand-primary",
            title: "ระบบการเงิน Ash & Ben",
            meta: "พัฒนาอิสระส่วนตัว",
            desc: "เครื่องมือการเงินส่วนตัว สำหรับดูภาพรวมการเงิน ลงบัญชี และติดตามการสมัครสมาชิก",
            tags: [".NET 10 Blazor", "MudBlazor", "SQL Server"],
            points: ["ภาพรวมการเงิน", "การลงบัญชี", "ติดตามการสมัครสมาชิก"]
          }
        ]
      }
    ]
  },
  es: {
    watch: "Ver presentación del portafolio",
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
            icon: "fa-diagram-project",
            tone: "brand-primary",
            title: "Sistema de gestión de distribuidores DGPM",
            meta: "宜眾資訊 · 2026/06–Presente",
            desc: "Problema: las operaciones de distribuidores necesitaban un sistema propio. Enfoque: se construyó el sistema de gestión de distribuidores DGPM y se reutilizó el módulo de permisos PGM de la misma empresa. Resultado: el flujo de distribuidores y los permisos de cuenta se mantienen por separado. Usa .NET 10 con Clean Architecture.",
            tags: [".NET 10", "Clean Architecture", "JWT"],
            video: "media/dgpm-pgm.mp4"
          },
          {
            icon: "fa-user-shield",
            tone: "brand-accent",
            title: "Módulo de permisos de personal PGM",
            meta: "宜眾資訊 · 2026/06–Presente",
            desc: "Problema: varios proyectos necesitaban cuentas, roles y permisos consistentes. Enfoque: se construyó el módulo de permisos de personal PGM para poder acoplarlo después a otros proyectos. Resultado: DGPM usa este conjunto de permisos. Usa .NET 10 con Clean Architecture.",
            tags: [".NET 10", "Clean Architecture", "JWT"],
            video: "media/dgpm-pgm.mp4"
          },
          {
            icon: "fa-screwdriver-wrench",
            tone: "yellow-500",
            title: "Mantenimiento MES MA",
            meta: "宜眾資訊 · 2026/06–Presente",
            desc: "Problema: después de que la planta Marketech M7 compró el MES desarrollado por CPC Productividad de China, el sistema necesitaba cuidado continuo. Enfoque: se asumió el mantenimiento, el diagnóstico y la corrección. Resultado: se siguen atendiendo las incidencias de planta."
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
            desc: "Problema: MES y SAP necesitaban una interfaz estable. Enfoque: se diseñó autenticación JWT, conversión de JSON a SAP RFC/BAPI, trabajos asíncronos HTTP 202, acuse de entrada, BOM de orden, recepción y salida sincronizadas, y claves de idempotencia de 5 minutos. Resultado: se cerraron 79 solicitudes SAP de MM/PP/SD/FI y permisos de la planta de Vietnam para auditorías ISO/IPO.",
            points: ["WebAPI V2.6 · JWT / RFC/BAPI / HTTP 202", "79 solicitudes SAP cerradas (auditorías ISO/IPO)"]
          },
          {
            icon: "fa-boxes-stacked",
            tone: "brand-primary",
            title: "Gestión de activos ITAM",
            meta: "Bellwether Electronic · 2025/11–2026/05",
            desc: "Problema: los activos de TI de varias sedes necesitaban un solo lugar. Enfoque: se construyó un portal de alta, transferencia, inventario y auditoría. Resultado: se gestionaron 438 activos de TI en 8 sedes, con interfaz en chino, inglés, tailandés y vietnamita.",
            points: ["8 sedes · 438 activos de TI", "Se puede seguir el ticket de transferencia", "Interfaz en chino, inglés, tailandés y vietnamita"]
          },
          {
            icon: "fa-heart-pulse",
            tone: "brand-accent",
            title: "Monitor de host de factura electrónica Turnkey Monitor",
            meta: "Bellwether Electronic · 2025/11–2026/05",
            desc: "Problema: el estado del host de factura electrónica necesitaba vigilancia continua. Enfoque: se construyó un monitor .NET 8 con servicio y página separados, sincronizando cada 5 segundos. Resultado: las alertas salen por correo y webhook.",
            points: ["Revisión de host y servicio cada 5 segundos", "Alertas por correo y webhook"],
            tags: [".NET 8", "Cada 5 segundos"]
          },
          {
            icon: "fa-clipboard-check",
            tone: "yellow-500",
            title: "Inspección de instalaciones y acceso a sala de servidores",
            meta: "Bellwether Electronic · 2025/11–2026/05",
            desc: "Problema: las inspecciones y los accesos eran difíciles de consolidar. Enfoque: se digitalizaron la inspección del showroom, el control ambiental de la sala y el registro de acceso. Resultado: hay informes mensuales y un hallazgo anormal exige una nota.",
            points: ["Showroom: interruptores, pantallas IoT, televisores y robots", "Sala a 18–27°C y humedad 30–80%", "El acceso registra hora, motivo y acompañante"]
          },
          {
            icon: "fa-door-open",
            tone: "yellow-500",
            title: "Sistema de salas de 4 plantas",
            meta: "Bellwether Electronic · 2025/11–2026/05",
            desc: "Problema: las salas de varias plantas necesitaban una sola vía de reserva. Enfoque: se implantó el sistema de reserva de salas de 4 plantas. Resultado: la reserva de salas se hace en el sistema.",
            points: ["Reserva de salas de 4 plantas"]
          },
          {
            icon: "fa-laptop",
            tone: "brand-accent",
            title: "Generador de informes de aceptación de compra de PC en Pingzhen",
            meta: "Bellwether Electronic · 2025/11–2026/05",
            desc: "Problema: los informes de aceptación de equipos nuevos se armaban a mano. Enfoque: se construyó la herramienta de informe de aceptación de compra de PC en Pingzhen. Resultado: el informe de aceptación sale de la herramienta.",
            points: ["Herramienta de informe de aceptación de PC en Pingzhen"]
          },
          {
            icon: "fa-gears",
            tone: "red-500",
            title: "Etiquetas reflectantes de línea MM y evaluación AGV",
            meta: "Bellwether Electronic · 2025/11–2026/05",
            desc: "Problema: había que ajustar el reconocimiento de etiquetas y evaluar el transporte. Enfoque: se ajustó el reconocimiento de etiquetas reflectantes del robot de línea MM y se completó la evaluación SWOT de proveedores AGV. Resultado: el ajuste y la evaluación quedaron hechos; también se lideró la interfaz MES de Chroma y el despliegue de PDA y red.",
            points: ["Ajuste del reconocimiento de etiquetas", "Evaluación SWOT de proveedores AGV"]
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
            title: "IT WorkPlant y tablero operativo Oracle",
            meta: "Enrich Industrial (Tailandia) · 2024/07–2025/10",
            desc: "Problema: los casos de TI y la información de planta necesitaban un lugar común. Enfoque: se construyó IT WorkPlant con avisos LINE API, tableros operativos Oracle y conversión automática de packing lists. Resultado: tickets, tableros y conversión de packing lists corren en el sistema.",
            points: ["IT WorkPlant con avisos LINE API", "Tablero operativo Oracle", "Conversión automática de packing lists"]
          },
          {
            icon: "fa-server",
            tone: "brand-primary",
            title: "Integración de sala y actualización IDC",
            meta: "Enrich Industrial (Tailandia) · 2024/07–2025/10",
            desc: "Problema: energía, refrigeración y monitoreo de la sala necesitaban un rediseño. Enfoque: se rediseñó energía y refrigeración, se añadió monitoreo EPMS y antivirus centralizado, y se definieron reglas de firewall reutilizadas por el grupo. Resultado: monitoreo, antivirus y reglas de firewall quedaron en operación.",
            points: ["Rediseño de energía y refrigeración", "Monitoreo EPMS y antivirus centralizado", "Reglas de firewall reutilizadas por el grupo"]
          },
          {
            icon: "fa-right-left",
            tone: "brand-primary",
            title: "Sincronización SAP China y TIPTOP Tailandia",
            meta: "Enrich Industrial (Tailandia) · 2024/07–2025/10",
            desc: "Problema: SAP de China y TIPTOP de Tailandia necesitaban intercambiar datos. Enfoque: se integraron ambos ERP y se completó la evaluación temprana de proveedores MES y el presupuesto. Resultado: los datos ERP se pueden transferir y la revisión temprana de MES quedó cerrada.",
            points: ["Transferencia de datos SAP y TIPTOP", "Evaluación temprana de proveedores MES y presupuesto"]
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
            desc: "Problema: la línea necesitaba una celda de robot verificable. Enfoque: se construyó una celda Delta 3D Robot con control cinemático y simulación 3D. Resultado: la celda permite control de movimiento y reproducción de la simulación.",
            tags: ["C# / OpenGL", "Kinematics"]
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
            desc: "Problema: el vocabulario cuesta retener. Enfoque: un cliente MAUI Android llama a una API .NET, y Gemini devuelve mnemotecnia fonética personal. El prompt y el formato de salida se diseñan y revisan a mano. Resultado: cada consulta devuelve significado, lectura y 2 o 3 pistas fonéticas. Sigue en evaluación de lanzamiento.",
            tags: ["MAUI", ".NET API", "Gemini"],
            video: "media/soraeru-mvp.mp4"
          },
          {
            icon: "fa-object-group",
            tone: "brand-accent",
            title: "NestPCB",
            meta: "Desarrollo personal independiente",
            desc: "Problema: el anidado de paneles PCB necesita una evaluación previa. Enfoque: coloca piezas en el lienzo, define reglas de proceso y compara propuestas con coordenadas CAM. Resultado: el flujo de evaluación está en el sitio público del proyecto.",
            tags: ["ASP.NET Core 10", "React", "Vite"],
            points: ["Lienzo de trabajo", "Ajustes de proceso", "Comparación y coordenadas CAM"],
            site: "https://smartpcb.ash-ben.com/"
          },
          {
            icon: "fa-file-lines",
            tone: "yellow-500",
            title: "OfficeLegacyConverter",
            meta: "Desarrollo personal independiente",
            desc: "Problema: los archivos antiguos de Office cuestan reutilizar. Enfoque: se hizo una herramienta de escritorio para Windows. Resultado: actualiza Word, Excel y PowerPoint antiguos, convierte Office a PDF, une PDF y pasa archivos a Markdown.",
            tags: ["C#", "Markdown"]
          },
          {
            icon: "fa-scale-balanced",
            tone: "brand-primary",
            title: "Sistema financiero Ash & Ben",
            meta: "Desarrollo personal independiente",
            desc: "Herramienta financiera personal para ver el resumen financiero, registrar asientos y vigilar las suscripciones.",
            tags: [".NET 10 Blazor", "MudBlazor", "SQL Server"],
            points: ["Resumen financiero", "Asientos", "Vigilancia de suscripciones"]
          }
        ]
      }
    ]
  }
};
