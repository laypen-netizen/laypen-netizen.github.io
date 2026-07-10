const phases = [
  {
    week: "WEEK 01",
    days: "DAY 01—07",
    title: "先把位置与范围选对",
    summary: "梳理用户任务链，圈出绝对不能打断的页面，形成第一版广告位清单。",
    output: "广告位清单",
  },
  {
    week: "WEEK 02",
    days: "DAY 08—14",
    title: "把最小接入跑通",
    summary: "完成 SDK、事件、预加载、频控与回滚开关，做出可测试版本。",
    output: "可测试版本",
  },
  {
    week: "WEEK 03",
    days: "DAY 15—21",
    title: "先看数据，再谈策略",
    summary: "用小流量验证请求、填充、展示与收入漏斗，建立第一份日报。",
    output: "灰度数据",
  },
  {
    week: "WEEK 04",
    days: "DAY 22—30",
    title: "只做最值钱的优化",
    summary: "按量、结构、漏斗排查问题，一次只动一个主变量，完成复盘。",
    output: "优化清单",
  },
];

const modules = [
  ["01", "广告位规划", "从用户任务链出发，区分核心任务页、可承接页和容错页。"],
  ["02", "平台与广告源", "拆清聚合平台、广告平台与广告源，第一版避免双主栈并行。"],
  ["03", "SDK 接入", "围绕可加载、可展示、可上报、可回滚四个技术目标推进。"],
  ["04", "灰度上线", "把回滚条件预先写死，盯住上线后的 24 小时、72 小时和 7 天。"],
  ["05", "数据诊断", "先校准口径，再按量、结构、漏斗逐层定位低收入问题。"],
  ["06", "合规边界", "实时监控、告警、回放与云服务链路优先，用户信任不可透支。"],
  ["07", "AI 辅助运营", "把 AI 放进晨检、异常排查、实验排序、复盘与知识库。"],
] as const;

const tools = [
  {
    code: "MAP / 01",
    title: "广告位矩阵",
    image: "/book/iot-placement-matrix.png",
    alt: "IoT 设备 App 广告位矩阵",
    copy: "把高频任务、设备状态、打断风险和收益潜力放到同一张图上判断。",
  },
  {
    code: "FUNNEL / 02",
    title: "收入漏斗诊断",
    image: "/book/ad-funnel-diagnostic.png",
    alt: "广告收入漏斗诊断图",
    copy: "从请求到填充、展示、点击与收入，定位问题到底发生在哪一层。",
  },
  {
    code: "AI OPS / 03",
    title: "AI 运营闭环",
    image: "/book/ai-ops-loop.png",
    alt: "AI 辅助广告运营闭环",
    copy: "让 AI 缩短第一轮排查时间，但不让它直接修改线上配置或替代业务判断。",
  },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        跳到正文
      </a>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="返回顶部">
          <span className="brand-mark">01</span>
          <span className="brand-copy">IoT Revenue Field Manual</span>
        </a>
        <nav className="nav-links" aria-label="主导航">
          <a href="#route">30 天路线</a>
          <a href="#chapters">核心章节</a>
          <a href="#toolkit">实战工具</a>
          <a href="#author">作者</a>
        </nav>
        <div className="header-meta">
          <span>黄西湖 著</span>
          <span className="free-label">免费阅读</span>
        </div>
      </header>

      <main id="main-content">
        <section className="hero section-shell" id="top" aria-labelledby="book-title">
          <div className="hero-copy">
            <p className="eyebrow">Engineering Playbook · 2026 Edition</p>
            <span className="chapter-number" aria-hidden="true">01</span>
            <h1 id="book-title">
              <span className="title-line">IoT 设备 App 广告变现</span>
              <span className="title-line title-accent">从 0 到 1</span>
            </h1>
            <p className="hero-dek">30 天跑通第一版可验证、可回滚、可复盘的广告收入闭环</p>
            <p className="hero-audience">
              <strong>适用对象</strong>
              智能家居、摄像头、门铃、设备控制类 App 的产品、运营、研发和小团队创始人
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#read">
                <span>开始阅读</span><span className="button-arrow" aria-hidden="true">→</span>
              </a>
              <a className="button button-secondary" href="#route">查看 30 天路线</a>
            </div>
            <div className="hero-footnote">
              <span>不是泛广告百科，是一套设备类 App 的起步手册</span>
              <span className="document-code">DOC / IOT-ADS-001 · REV. 02</span>
            </div>
          </div>

          <aside className="hero-route" aria-label="全书执行路线摘要">
            <div className="route-panel-head">
              <div>
                <span className="mono-label">EXECUTION ROUTE</span>
                <h2>30 天实战路线</h2>
              </div>
              <div className="route-code">START / DAY 01<br />REVIEW / DAY 30</div>
            </div>
            <div className="route-metrics" aria-label="电子书内容统计">
              <div><strong>30</strong><span>天首轮</span></div>
              <div><strong>15</strong><span>章正文</span></div>
              <div><strong>12</strong><span>张模板</span></div>
            </div>
            <div className="mini-timeline">
              {phases.map((phase) => (
                <a className="mini-phase" href={`#${phase.week.toLowerCase().replace(" ", "-")}`} key={phase.week}>
                  <span>{phase.days}</span>
                  <strong>{phase.title}</strong>
                  <em>{phase.output}</em>
                </a>
              ))}
            </div>
            <div className="route-tags" aria-label="关键模块">
              {modules.map((module) => <span key={module[0]}>{module[1]}</span>)}
            </div>
          </aside>
        </section>

        <section className="principles section-shell" id="read" aria-labelledby="principles-title">
          <div className="section-index">
            <span>READ / 02</span>
            <span>先说结论</span>
          </div>
          <div className="principles-intro">
            <p className="section-kicker">THE REAL JOB TO BE DONE</p>
            <h2 id="principles-title">你解决的不是“接 SDK”，而是<span>兑现用户价值</span></h2>
            <p>设备类 App 的广告变现，必须先通过三道关：不破坏核心任务、不透支用户信任、能用数据证明收入闭环成立。</p>
          </div>
          <div className="principle-grid">
            <article>
              <span>01 / TASK</span>
              <h3>核心任务不能被打断</h3>
              <p>实时监控、告警处理、设备控制、云回放等关键链路，优先级永远高于一笔广告收入。</p>
            </article>
            <article>
              <span>02 / TRUST</span>
              <h3>用户信任不可透支</h3>
              <p>广告出现的时间、位置、频次和退出方式，要让用户感到可预期、可控制。</p>
            </article>
            <article>
              <span>03 / PROOF</span>
              <h3>先证明，再放量</h3>
              <p>第一版只追求可验证、可回滚、可复盘。没有清楚的停止条件，就不进入下一层流量。</p>
            </article>
          </div>
        </section>

        <section className="roadmap section-shell" id="route" aria-labelledby="roadmap-title">
          <div className="section-index dark-index">
            <span>ROUTE / 03</span>
            <span>30 天路线图</span>
          </div>
          <div className="roadmap-head">
            <div>
              <p className="section-kicker">ONE MONTH, ONE CLOSED LOOP</p>
              <h2 id="roadmap-title">四周，只做四件最重要的事</h2>
            </div>
            <p>顺序比速度重要。每一周都必须有可交付的输出物，避免团队一直停留在“正在接入”。</p>
          </div>
          <div className="phase-list">
            {phases.map((phase, index) => (
              <article className="phase-card" id={phase.week.toLowerCase().replace(" ", "-")} key={phase.week}>
                <div className="phase-top"><span>{phase.week}</span><strong>0{index + 1}</strong></div>
                <p className="phase-days">{phase.days}</p>
                <h3>{phase.title}</h3>
                <p>{phase.summary}</p>
                <div className="phase-output"><span>OUTPUT</span>{phase.output}</div>
              </article>
            ))}
          </div>
          <figure className="roadmap-figure">
            <img src="/book/30-day-roadmap.png" alt="IoT 设备 App 广告变现 30 天路线图" />
            <figcaption><span>FIG. 01</span> 从范围判断到第 30 天复盘的完整执行路线</figcaption>
          </figure>
        </section>

        <section className="chapters section-shell" id="chapters" aria-labelledby="chapters-title">
          <div className="section-index">
            <span>MODULES / 04</span>
            <span>核心章节</span>
          </div>
          <div className="chapters-head">
            <div>
              <p className="section-kicker">FROM DECISION TO OPERATION</p>
              <h2 id="chapters-title">七个模块，把复杂问题压成可执行动作</h2>
            </div>
            <p>覆盖广告位、平台、技术、灰度、数据、合规与 AI 工作法，并补充国内与海外两条实践分支。</p>
          </div>
          <div className="module-list">
            {modules.map((module) => (
              <article className="module-row" key={module[0]}>
                <span className="module-number">{module[0]}</span>
                <h3>{module[1]}</h3>
                <p>{module[2]}</p>
                <span className="module-arrow" aria-hidden="true">↘</span>
              </article>
            ))}
          </div>
        </section>

        <section className="toolkit section-shell" id="toolkit" aria-labelledby="toolkit-title">
          <div className="section-index">
            <span>TOOLS / 05</span>
            <span>实战工具</span>
          </div>
          <div className="toolkit-head">
            <div>
              <p className="section-kicker">READ, FILL, DECIDE</p>
              <h2 id="toolkit-title">不只告诉你是什么，还给出怎么判断</h2>
            </div>
            <p>书中配套 10 个可复用工具、12 张执行模板和 20 项上线前检查，适合边读边填。</p>
          </div>
          <div className="tool-grid">
            {tools.map((tool) => (
              <article className="tool-card" key={tool.code}>
                <div className="tool-image-wrap"><img src={tool.image} alt={tool.alt} /></div>
                <span className="mono-label">{tool.code}</span>
                <h3>{tool.title}</h3>
                <p>{tool.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="audience-section section-shell" aria-labelledby="audience-title">
          <div className="audience-copy">
            <p className="section-kicker">WHO SHOULD READ THIS</p>
            <h2 id="audience-title">如果你的 App 已经有用户，却还没有跑通广告收入</h2>
            <p>这本书适合你。尤其是智能家居、摄像头、门铃、设备管理、告警消息、云回放等产品团队。</p>
          </div>
          <div className="fit-checklist" aria-label="适合阅读的情况">
            <div><span>01</span><p>已经上线，但不知道第一批广告位应该放在哪里</p></div>
            <div><span>02</span><p>SDK 已接入，却无法解释填充、展示和收入为什么对不上</p></div>
            <div><span>03</span><p>担心广告伤害核心体验，需要一套清楚的灰度和回滚规则</p></div>
            <div><span>04</span><p>团队很小，希望用 AI 缩短晨检、排查和复盘时间</p></div>
          </div>
        </section>

        <section className="author section-shell" id="author" aria-labelledby="author-title">
          <div className="book-cover-wrap">
            <div className="cover-shadow" aria-hidden="true"></div>
            <img src="/book/iot-book-cover.png" alt="《IoT 设备 App 广告变现从 0 到 1》电子书封面" />
          </div>
          <div className="author-copy">
            <span className="mono-label">ABOUT THE AUTHOR / 06</span>
            <h2 id="author-title">黄西湖</h2>
            <p className="author-lead">互联网运营与商业化从业者，拥有 20 年以上产品运营、用户增长和商业化增长经验。</p>
            <p>近年主要聚焦移动 App 广告变现与 IoT 设备 App 增值服务增长，工作覆盖广告聚合平台接入、广告位策略、SDK 接入协同、收入监控、账单审核、数据报表建设和商业化复盘。</p>
            <div className="book-facts">
              <div><strong>5.75 万</strong><span>中文汉字</span></div>
              <div><strong>约 2 小时</strong><span>通读时间</span></div>
              <div><strong>免费</strong><span>阅读版本</span></div>
            </div>
            <a className="button button-primary" href="#top"><span>回到开头</span><span className="button-arrow" aria-hidden="true">↑</span></a>
          </div>
        </section>
      </main>

      <footer className="site-footer section-shell">
        <div><span className="brand-mark">01</span><strong>IoT Revenue Field Manual</strong></div>
        <p>《IoT 设备 App 广告变现从 0 到 1》· 黄西湖 著 · 免费阅读版</p>
        <a href="#top">BACK TO TOP ↑</a>
      </footer>
    </>
  );
}
