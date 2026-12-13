/* 全站语言包：中文 / English / Русский / Қазақша / Кыргызча / Тоҷикӣ / Türkmençe / O'zbekcha */
(function () {
  'use strict';

  var LANGS = [
    { code: 'zh', label: '中文', short: 'CN' },
    { code: 'en', label: 'English', short: 'EN' },
    { code: 'ru', label: 'Русский', short: 'RU' },
    { code: 'kk', label: 'Қазақша', short: 'KK' },
    { code: 'ky', label: 'Кыргызча', short: 'KY' },
    { code: 'tg', label: 'Тоҷикӣ', short: 'TG' },
    { code: 'tk', label: 'Türkmençe', short: 'TK' },
    { code: 'uz', label: "O'zbekcha", short: 'UZ' }
  ];

  var DICT = {
    zh: {
      title: '陕西赛骏专用车有限公司官网 | 半挂车定制制造',
      aboutPage: {
        u: { mu: '亩', yiyuan: '亿元', tai: '台+', yi: '亿', liang: '辆', wan: '万', muPlus: '亩+', km: '公里', year: '年', xiang: '项', kuan: '款' },
        title: '走进赛骏 · 企业简介 | 陕西赛骏专用车制造有限公司',
        crumb: '走进赛骏',
        hero: {
          title: '走进赛骏',
          lead: '陕西赛骏专用车制造有限公司始建于 2019 年，是工业和信息化部第 321 批新增车辆企业及准入企业。公司以集装箱运输半挂车、罐式后翻车、粉粒物料运输车、随车起重运输车等为主营方向，集研发、生产、销售、售后服务于一体，业务覆盖国内七省三十余城，并延伸至中亚市场。',
          stats: ['公司始建', '占地面积', '项目总投资', '年生产能力']
        },
        video: { film: '企业形象片', hint: '点击播放' },
        profile: {
          caption: '赛骏专用车制造基地 · 航拍全景',
          title: '企业概况',
          p: [
            '公司始建于 2019 年，占地面积约 400 亩，总投资 10 亿元，是工业和信息化部第 321 批新增车辆企业及准入企业。现已建成 4 座标准化厂房、一栋综合办公楼，建筑面积约 12 万平方米，并建设仓库、设备用房等配套设施。',
            '企业现有员工 200 余人，年可生产各种车型 2000 余台。具备集装箱运输半挂车、罐式后翻车、侧翻式自卸半挂车、粉粒物料运输车、随车起重运输车、自动化洒水清扫车、垃圾清运车等多条生产线，目前业务涵盖国内七个省份 30 多个城市，并成功将业务触角延伸至国外市场。',
            '公司秉承“诚信为本、创新为魂、质量至上、服务第一”的经营理念，以“爱无极限，赛骏相伴”的企业文化，同顾客携手前行，共创美好未来。'
          ],
          facts: [
            '工信部第 321 批新增车辆企业',
            '4 座标准化厂房',
            '建筑面积约 12 万平方米',
            '员工 200 余人',
            '年产能 2000 余台',
            'CCC / ISO9001 认证'
          ]
        },
        scope: {
          caption: '国内七省 · 中亚市场',
          title: '业务范围',
          p: [
            '公司业务网络覆盖海内外，遍及国内新疆、四川、宁夏、甘肃、青海、内蒙、陕西等七省区，并延伸至中亚吉尔吉斯共和国，为海外客户提供可靠耐用的重载运输装备。',
            '从整车定制、批量交付到配件供应与售后支持，赛骏以完整的生产与服务链条，服务区域运输企业与个体车主。'
          ],
          regions: ['陕西', '甘肃', '宁夏', '青海', '新疆', '四川', '内蒙', '吉尔吉斯斯坦']
        },
        growth: {
          title: '企业发展进程',
          sub: '自 2019 年 4 月创立启航，赛骏走过初创、建设、发展、成熟四个阶段，从厂房建设走向规模化生产与国际化布局。',
          phases: [
            { h: '初创期', p: '2019 年 4 月公司成立，位于王益经开区赵家塬、近合凤高速路口，占地 200 余亩，总投资 10 亿元，同年 8 月开工建设。' },
            { h: '建设期', p: '完成厂房、4 条生产线、办公楼及生产设备等软硬件基础设施的建设与购置，公司正式进入投产阶段。' },
            { h: '发展期', p: '引进机器人焊接设备与高端技术人才，持续优化生产体系，实现高效稳定的规模化生产，年产值年均增长 20%。' },
            { h: '成熟期', p: '产品出口吉尔吉斯共和国作为国际化首站，后续将持续深耕国内、拓展国际市场，推动上市进程。' }
          ],
          workshops: [
            { name: 'A 区车间', desc: '1 条罐式粉尘颗粒专用车产线、1 条自备吊车产线，年产各 500 辆。' },
            { name: 'B 区车间', desc: '3 条普通仓栏车、立式翻斗车、侧式翻斗车生产线，年产各类车辆 1000 余辆。' },
            { name: 'C 区车间', desc: '车辆检测维护，年可检测维护 2000 余辆；配备 10 吨行车及铜川市首台 260 吨大梁液压校正仪。' },
            { name: '综合办公楼', desc: '一栋综合办公楼，并建设仓库、设备用房等配套设施。' }
          ]
        },
        bases: {
          title: '智造基地布局',
          sub: '面向新能源专用车的爆发式增长，赛骏以二期智能基地与三期产业园为支点，构建“一核多极”的全省业务网络。',
          cards: [
            {
              tag: '二期 · 智能基地',
              h: '智能基地及生产线项目',
              p: '联合山东正阳集团，通过“以商招商”模式共同投资 4.05 亿元，在铜川王益建设新能源专用车及配件生产线项目。引入顶尖自动化设备与数字化管理系统，突破产能瓶颈，实现智能制造水平跨越式升级。项目已于 2026 年 1 月正式开工，土建工程全面竣工，正推进设备安装。',
              metrics: ['总投资（元）', '项目占地', '规划年产整车', '预计年产值（元）']
            },
            {
              tag: '三期 · 一核多极',
              h: '智慧生态专用车及重卡产业园',
              p: '盘活原铜川市热电厂闲置 30 年的土地，建设综合办公楼、二手车交易中心、新能源汽车展示中心、便民服务中心及清洁能源重卡充电桩等配套，与西安、王益、富平形成“一核多极”业务网络，覆盖周边 500 公里经济圈。',
              metrics: ['项目投资（元）', '总占地', '经济圈覆盖', '闲置土地盘活']
            }
          ]
        },
        achv: {
          title: '主要成就',
          sub: '从产品谱系到产值增长，从发明专利到“陕西工业精品”，赛骏以持续的研发投入与稳定的制造能力支撑每一次交付。',
          stats: ['年产值年均增长（2022—2025）', '2025 年年产值', '发明专利', '实用新型专利', '陕西工业精品车型'],
          products: [
            { name: '集装箱运输半挂车', spec: '20 / 40 / 45 / 48 英尺 · 骨架式 / 鹅颈式' },
            { name: '侧翻式自卸半挂车', spec: '侧卸结构 · 高效卸料' },
            { name: '罐式后翻半挂车', spec: '自重较同类轻约 30%' },
            { name: '粉粒物料运输车', spec: '卸料 ≥1.2 t/min · 残余率 &lt;0.3%' },
            { name: '随车起重运输车', spec: '吊运一体 · 装卸高效' },
            { name: '自卸半挂车', spec: '重载工况 · 稳定可靠' }
          ],
          patents: {
            inventionH: '发明专利',
            invention: [
              '一种用于集装箱的自动化装卸的卸货装置',
              '一种专用车罐体生产用自动化焊接设备',
              '一种用于集装箱的电动起升卸货装置',
              '一种专用车箱体生产用多点位冲压装置',
              '一种新能源挂车电驱动装置',
              '一种自稳定的用于集装箱的电动起升卸货装置'
            ],
            utilityH: '实用新型专利',
            utility: [
              '仓栅式运输半挂车 · 侧卸自卸半挂车 · 后翻自卸车半挂车',
              '起重运输车 · 翻转平台自卸半挂车 · 翼式开启半挂车',
              '集装箱式运输半挂车 · 多功能起重运输车',
              '中密度物料运输车 · 双仓粉粒物料运输车'
            ]
          }
        },
        life: {
          title: '公司风采',
          sub: '从设施环境到节日关怀，从团建聚餐到社会公益，赛骏把“爱无极限，赛骏相伴”写进日常。',
          items: [
            { t: '员工风采', d: '同心同行 · 一起成长' },
            { t: '设施环境', d: '综合办公楼' },
            { t: '女性员工关怀', d: '温情按季 · 体贴常在' },
            { t: '员工团建', d: '围坐分享 · 情谊联结' },
            { t: '社会公益', d: '助农卖瓜 · 金秋助学 · 慰问孤老' },
            { t: '政府视察', d: '省市领导多次到厂调研' }
          ]
        },
        future: {
          title: '未来展望',
          sub: '立足区域、面向国际，以可靠产品与灵活解决方案，建设国内领先的专用车制造集团。',
          cards: [
            { h: '趋势与定位', items: ['行业环境：专用车市场向绿色化、智能化与专业化方向发展。', '自身定位：致力于成为区域市场内，专注于可靠产品与灵活解决方案的供应商。'] },
            { h: '发展愿景', items: ['加速集团化布局：推进多基地协同与全产业链建设，构建集团化运营体系。', '打造行业领军企业：以客户需求为核心，以技术创新为驱动，建设国内领先的专用车制造集团。'] },
            { h: '关键路径', items: ['产品优化：巩固现有产品优势，逐步探索新能源、轻量化等新兴方向。', '市场深耕：服务好现有客户，同时审慎拓展新的细分应用领域。', '运营提升：持续推动生产精益化与质量管控，夯实发展基础。'] },
            { h: '核心支撑', items: ['务实改进：鼓励技术与管理上的持续微创新。', '团队协同：凝聚内部合力，积极构建外部生态合作。'] }
          ]
        },
        cta: {
          h: '爱无极限 · 赛骏相伴',
          p: '想了解产品谱系、交付周期或海外合作，欢迎与我们联系。',
          btn1: '查看产品中心',
          btn2: '联系我们'
        }
      },
      brand: '赛骏汽车',
      nav: { home: '首页', about: '走进赛骏', business: '产品中心', honors: '荣誉资质', experience: '沉浸体验', news: '新闻中心', contact: '联系我们' },
      hero: [
        { en: 'SAIJUN MOTOR', title: '赛骏汽车<br />定制您的每一台挂车', sub: '专注集装箱、粉粒物料、仓栅等各类半挂车的研发与制造，按需定制。', cta: '了解赛骏' },
        { en: 'WIN-WIN COOPERATION', title: '共同发展<br />合作共赢', sub: '从方案设计到整车交付，与合作伙伴共建高效运输体系。', cta: '更多车型' },
        { en: 'INTELLIGENT MANUFACTURING', title: '赛骏智造<br />承载未来', sub: '标准化工艺与全流程质检，让每一台挂车可靠耐用。', cta: '沉浸式体验' }
      ],
      biz: {
        more: '了解更多',
        items: [
          { title: '半挂车', desc: '集装箱、仓栅、粉粒物料等全系半挂车，按需定制' },
          { title: '牵引车头', desc: '4×2 / 6×4 牵引车头，匹配主流动力链与国六排放' },
          { title: '一站式二手车', desc: '评估、检测、过户、置换与金融一站式办理' },
          { title: '维修售后', desc: '维修保养、原厂配件、道路救援与上门服务' }
        ]
      },
      about: {
        en: 'ABOUT US', title: '陕西赛骏专用车制造有限公司',
        lead: '专注半挂车研发与制造 · 9 年制造出口经验',
        main: '主营集装箱运输半挂车、重型自卸半挂车、粒物料运输车、仓栅式半挂车及各类特种专用车。',
        export: '深耕中亚五国与“一带一路”沿线市场，出口车型涵盖重型自卸半挂车（侧翻及后翻）、低平板运输半挂车、侧帘式半挂车、中置轴挂车等，为海外客户提供可靠耐用的重载运输装备。',
        tags: ['定制化设计', '标准化工艺', '出口专项全流程质检', '适配中亚高寒载重路况', '自有生产基地 · 稳定批量交付', '专业设计团队'],
        text: '陕西赛骏专用车制造有限公司专注半挂车研发与制造，产品涵盖集装箱运输半挂车、粉粒物料运输车、仓栅式半挂车及各类特种专用车。公司以定制化设计、标准化工艺与全流程质检，为国内外客户提供可靠耐用的运输装备。',
        cta: '走进赛骏',
        stats: ['制造出口经验（年）', '可选车型', '年产能（台）']
      },
      news: {
        en: 'NEWS', title: '获取最新动态', more: '更多资讯',
        items: ['赛骏汽车新款粉粒物料运输车下线', '公司通过质量管理体系认证复审', '集装箱半挂车批量交付客户', '海外客户代表团到厂考察验收'],
        cards: ['公司新闻', '厂区实景']
      },
      newsPage: {
        title: '新闻中心 | 陕西赛骏专用车有限公司官网',
        crumb: '新闻中心',
        heroTitle: '新闻中心',
        heroSub: '了解赛骏汽车的最新产品动态、交付进展与企业新闻。',
        all: '全部资讯',
        back: '返回新闻列表',
        empty: '未找到该文章，请返回新闻列表查看。',
        contact: '联系我们',
        blueprintTitle: '整车结构 · 三维透视',
        blueprintSub: '透明线稿呈现厢式半挂车的车架、横梁与底盘结构，每一处焊缝都经得起推敲。'
      },
      bizPage: {
        crumbProducts: '产品中心',
        backProducts: '返回产品中心',
        imgPlaceholder: '图片占位 · 待上传',
        videoPlaceholder: '视频占位 · 待上传',
        model3d: '3D 展示',
        modelVideo: '视频',
        gallery: '车辆细节',
        galleryItems: ['外观', '侧视', '结构细节', '应用场景'],
        specs: '技术参数',
        highlights: '核心亮点',
        viewDetail: '查看详情',
        lineup: '全部车型',
        lineupSub: '点击任一车型，查看视频、车辆细节与技术参数。',
        modelNotFound: '未找到该车型，请返回车型列表查看。',
        ctaTitle: '需要详细配置与报价？',
        ctaDesc: '留下工况与需求，赛骏团队将在一个工作日内回复配置建议与报价。',
        ctaBtn: '获取报价',
        trailerTitle: '半挂车',
        trailerEn: 'SEMI-TRAILER SERIES',
        trailerLead: '五大主力车型覆盖集装箱运输、重型自卸、粉粒物料、仓栅与各类特种专用车，支持尺寸、轴数与悬架定制；常规定制 7 天、复杂门中门定制 10 天交付。',
        trailerStats: ['主力车型', '轴数配置', '定制交付周期'],
        trailerPageTitle: '半挂车系列 | 陕西赛骏专用车有限公司官网',
        tractorTitle: '牵引车头',
        tractorEn: 'TRACTOR HEAD SERIES',
        tractorLead: '4×2 / 6×4 全系牵引车头，覆盖干线物流、资源运输与危化品场景，匹配主流动力链与国六排放。',
        tractorStats: ['动力覆盖', '驱动形式', '排放标准'],
        tractorPageTitle: '牵引车头系列 | 陕西赛骏专用车有限公司官网',
        usedTitle: '一站式二手车',
        usedEn: 'ONE-STOP USED VEHICLES',
        usedLead: '从车源评估、68 项检测到过户、金融与质保，赛骏把二手挂车与车头的交易做成标准化服务。',
        usedPageTitle: '一站式二手车 | 陕西赛骏专用车有限公司官网',
        usedSec1Title: '专业二手车主营',
        usedSec1Lead: '每一台在售车辆都经过标准化检测并出具车况报告，价格透明、手续合规、交付即用。',
        usedInspect: ['68 项车况检测', '车况报告与历史记录', '过户、提档、保险代办', '3 个月质保服务'],
        usedGallery: ['牵引车 + 集装箱挂车', '牵引车 + 仓栅挂车', '二手牵引车头 现车'],
        zoom: '点击放大',
        zoomClose: '关闭',
        reportTitle: '车况报告（示例）',
        report: [
          { k: '检测项目', v: '68 项' },
          { k: '车况等级', v: 'A 级（示例）' },
          { k: '手续状态', v: '可正常过户' },
          { k: '质保服务', v: '3 个月' }
        ],
        usedCta1: '预约看车',
        usedCta2: '咨询在售车源',
        tradeTitle: '旧车抵扣新车',
        tradeLead: '旧挂车可按成色溢价回收，也可按 1700 元/吨 抵扣新车款，两种方式择优结算。',
        tradeCard1Title: '按成色溢价回收',
        tradeCard1Desc: '根据车架、厢体、轮胎与手续状况综合评估，车况好的旧车可获得高于吨价的回收价。',
        tradeCard2Title: '1700 元/吨',
        tradeCard2Desc: '按整车过磅重量结算，直接抵扣新车款，流程简单、到账快。',
        tradeNote: '说明：吨价随废钢/铁价行情浮动，最终以现场评估与当日报价为准。',
        tradeSteps: ['在线登记车型与年限', '到厂或上门评估', '确认抵扣方案与报价', '置换新车并办理手续'],
        serviceTitle: '维修售后',
        serviceEn: 'SERVICE & AFTER-SALES',
        serviceLead: '维修保养、事故修复、原厂配件与赛骏车主专属售后政策，覆盖车辆全生命周期。',
        servicePageTitle: '维修售后 | 陕西赛骏专用车有限公司官网',
        repairTitle: '维修服务',
        repairLead: '标准化维修工位与专业设备，覆盖挂车与车头常规保养、事故维修与结构校正。',
        repairItems: ['常规保养', '事故维修', '车架校正', '电路与制动检修'],
        repairCta: '预约维修',
        afterTitle: '售后服务',
        afterLead: '面向赛骏车主的售后政策与全国服务网络，让车辆始终保持高出勤率。',
        afterPolicyTitle: '赛骏车主售后政策',
        afterPolicyPending: '政策细则整理中，正式内容将在此发布。',
        afterPolicySummary: '悦心服务：24 小时响应、12 小时到场（偏远地区 24 小时），保修期限与范围按《质量保修服务手册》执行。',
        afterPolicyLink: '查看完整保修政策',
        afterPromises: ['24 小时服务响应', '原厂配件供应', '上门服务', '道路救援'],
        afterCta: '联系售后',
        serviceChooser: ['维修服务', '售后服务']
      },
      factory: {
        en: 'FACTORY TOUR',
        title: '厂区实景',
        desc: '从厂区大门、总装车间到成品车停放区，实拍记录赛骏专用车的制造与交付现场。',
        items: ['厂区全景', '厂房全景', '总装车间', '新厂房外景', '车间通道']
      },
      contactHome: {
        en: 'CONTACT US',
        lead: '整车选购、售后维修或加入赛骏，欢迎随时联系我们。',
        tel: '电话 / TEL', telNote: '销售与售后咨询',
        wx: '微信 / WeChat', wxNote: '添加时请备注“赛骏官网”',
        wa: 'WhatsApp', waNote: '海外客户在线咨询',
        addrLabel: '工厂地址', addr: '陕西省铜川市王益区王家河工业园区',
        hoursLabel: '接待时间', hours: '周一至周六 08:00–18:00'
      },
      honors: {
        en: 'QUALIFICATIONS',
        title: '荣誉资质',
        lead: '从资质认证到技术研发，赛骏以可核验的证书与专利，支撑每一台挂车的品质与交付。',
        more: '查看全部',
        badges: ['高新技术企业', '专精特新', '3C 认证', '质量体系认证', '省级研发机构', '21 项专利'],
        certsLabel: '企业资质',
        patentsLabel: '专利技术',
        sinceLabel: '公司成立'
      },
      warranty: {
        title: '质量保修服务',
        pageTitle: '质量保修服务 | 陕西赛骏专用车有限公司官网',
        en: 'WARRANTY & SERVICE',
        lead: '陕西赛骏系列产品《质量保修服务手册》（2026-11 版）正式条款：服务承诺、保修原则、保修期限与保养注意事项。',
        versionLabel: '适用版本',
        download: '下载完整手册 PDF',
        toc: '目录',
        contactTitle: '服务咨询',
        months: '个月',
        kmUnit: '万公里',
        noLimit: '—',
        expand: '展开查看',
        collapse: '收起',
        document: '质量保修服务手册',
        partLabel: '保修内容',
        timeLabel: '时间',
        kmLabel: '里程',
        notesLabel: '说明'
      },
      exp: {
        en: 'IMMERSIVE EXPERIENCE', title: '沉浸式产品体验',
        desc: '拖动旋转 3D 模型、按工序拆解挂车结构，从细节认识产品。',
        badge3d: '交互式 3D 拆解', full: '全屏体验',
        videoTitle: '品牌影像', videoSub: '企业宣传片',
        videoNote: '视频素材位：把宣传片放到 assets/video/brand.mp4 即可播放。'
      },
      footer: {
        business: '产品中心', about: '关于我们',
        links: ['公司简介', '新闻中心', '荣誉资质', '加入我们'],
        contact: ['手机号', '微信号（同手机号）', 'WhatsApp号'],
        addr: '陕西省 · 赛骏专用车制造基地',
        qr: '关注赛骏公众号',
        douyin: '官方抖音号',
        copyright: '© 2026 陕西赛骏专用车制造有限公司 版权所有',
        icp: '陕ICP备 XXXXXXXX 号'
      },
      prod: {
        title: '整车板块 | 陕西赛骏专用车有限公司官网',
        crumb: '整车板块',
        heroTitle1: '整车板块',
        heroTitle2: '为每一种运输场景造车',
        heroSub: '半挂车、牵引车头、一站式二手车与维修售后——赛骏围绕运输装备全生命周期，提供可选、可换、可服务的一站式方案。',
        meta: ['业务板块', '在售车型', '服务响应'],
        nav: ['半挂车', '牵引车头', '一站式二手车', '维修售后', '制造工艺'],
        cat1: {
          name: '半挂车',
          desc: '集装箱、仓栅、粉粒物料、低平板等全系半挂车，模块化设计平台支持尺寸、轴数与悬架的按需定制。',
          s0: '箱型可选', s1: '轴数配置', s2: '额定载重', s3: '可选车型', u1: '轴',
          e0t: '按需定制', e0d: '尺寸、轴数、悬架、材质与涂装可选，支持二维/三维结构设计与工况适配。',
          e1t: '主力车型', e1d: '集装箱运输半挂车、仓栅式半挂车、罐式后翻半挂车、粉粒物料运输车。',
          e2t: '出口车型', e2d: '面向中亚五国与俄罗斯，提供加强型车架、低温适应与本地化配置。',
          cta: '获取详细参数'
        },
        cat2: {
          name: '牵引车头',
          desc: '提供 4×2 / 6×4 牵引车头，匹配主流动力链与国六排放，可按线路工况推荐马力、速比与驾驶室配置。',
          s0: '马力区间', s1: '驱动形式', s2: '排放标准', s3: '动力品牌', v2: '国六', u3: '大',
          e0t: '选型匹配', e0d: '按线路工况推荐 4×2 / 6×4 驱动形式、马力段与后桥速比。',
          e1t: '动力配置', e1d: '匹配主流动力链与国六排放，驾驶室、油箱与安全配置可选。',
          e2t: '交付支持', e2d: '新车上牌、保险与金融方案对接，整车交付即可投入运营。',
          cta: '咨询车头配置'
        },
        cat3: {
          name: '一站式二手车',
          desc: '二手挂车与车头评估、检测、过户、置换与金融一站式办理，车况透明、手续合规、交付即用。',
          s0: '车况检测', s1: '过户交付', s2: '金融分期', s3: '质保服务',
          u0: '项', u1: '天', u2: '期', u3: '个月',
          e0t: '车源评估', e0d: '挂车与车头 68 项检测，出具车况报告，车况透明可查。',
          e1t: '手续办理', e1d: '过户、提档、保险一站代办，手续合规、交付即用。',
          e2t: '置换金融', e2d: '支持旧车置换与分期方案，降低车队更新成本。',
          cta: '查看在售车源'
        },
        cat4: {
          name: '维修售后',
          desc: '维修保养、原厂配件、道路救援与上门服务，覆盖挂车与车头全系车型，让车辆保持高出勤率。',
          s0: '服务响应', s1: '原厂配件', s2: '服务网点', s3: '全年无休', u3: '天',
          e0t: '维修保养', e0d: '挂车与车头常规保养、事故维修，按车型制定维修方案。',
          e1t: '原厂配件', e1d: '原厂及品牌配件供应，常用件现货，保证维修时效。',
          e2t: '救援服务', e2d: '24 小时响应，道路救援与上门服务，减少车辆停运损失。',
          cta: '预约维修保养'
        },
        tech: {
          title: '制造工艺',
          lead: '从钢板到整车，五道核心工序，每一道都有可追溯的工艺标准。',
          steps: [
            { t: '数控激光下料', d: '整板数控切割，切口平整无毛刺，配合三维放样，保证每一根纵梁、横梁的装配精度。', k: '切割精度 / mm' },
            { t: '机器人焊接', d: '车架主焊缝采用机器人连续焊接，焊接参数统一固化，减少人为波动，提升结构疲劳寿命。', k: '焊缝一次合格率' },
            { t: '骨架静电喷粉', d: '骨架经前处理、烘干后静电喷粉，195–210℃ 高温固化，焊缝死角均匀包覆，涂层致密，抗石击、耐磨防腐。', k: '涂层厚度' },
            { t: '整车检测', d: '淋雨密封、制动性能、灯光电路与轴荷分配逐台检测，数据留档，确保出厂状态一致可靠。', k: '整车下线检测' },
            { t: '整车下线交付', d: '按客户工况完成配置复核与路试，出具整车合格证与随车资料，支持国内外批量交付。', k: '年产能 / 台' }
          ]
        },
        cta: {
          title: '整车、二手车或售后，都能找到答案',
          desc: '留下车型、工况与需求信息，赛骏团队将在一个工作日内与你联系，给出配置建议与报价。',
          btn: '在线留言'
        },
        contact: {
          telLabel: '电话 / TEL', telNote: '销售与售后咨询',
          wxLabel: '微信 / WeChat', wxNote: '添加时请备注“赛骏官网”',
          waNote: '海外客户在线咨询'
        },
        careers: {
          title: '人才招聘',
          lead: '赛骏专用车持续扩充研发、制造与海外业务团队，欢迎有志于专用车行业的伙伴加入。',
          note: '福利：五险一金、免费工作餐、员工宿舍、节日福利、加班补贴。联系电话：18091975927（许经理），或到厂咨询（铜川市王益区王家河工业园区）。'
        },
        jobs: [
          { t: '二保焊工', d: '6000–12000 元/月 · 持焊工证' },
          { t: '一线操作工', d: '4500–7000 元/月 · 装配/喷砂/锯床/切割' },
          { t: '设备维修工', d: '4000 元/月起 · 2 名' },
          { t: '门卫', d: '2300 元/月 · 上二休一' }
        ],
        fbizTitle: '业务板块',
        fbiz: ['半挂车', '牵引车头', '一站式二手车', '维修售后'],
        faboutTitle: '关于我们',
        fabout: ['集团简介', '新闻中心', '沉浸体验', '制造工艺', '人才招聘']
      }
    },

    en: {
      title: 'Shaanxi Saijun Special Vehicle Manufacturing Co., Ltd. | Semi-trailer Manufacturer',
      aboutPage: {
        u: { mu: 'mu', yiyuan: '×100M CNY', tai: 'units+', yi: '×100M CNY', liang: 'vehicles', wan: '×10K CNY', muPlus: 'mu+', km: 'km', year: 'years', xiang: 'items', kuan: 'model' },
        title: 'About Saijun · Company Profile | Shaanxi Saijun Special Vehicle',
        crumb: 'About Saijun',
        hero: {
          title: 'About Saijun',
          lead: 'Founded in 2019, Shaanxi Saijun Special Vehicle Manufacturing Co., Ltd. is a new vehicle enterprise and licensed manufacturer under the 321st batch approved by the Ministry of Industry and Information Technology. Specializing in container transport semi-trailers, tank-type rear-tipping trailers, bulk material transport vehicles and truck-mounted cranes, we integrate R&D, production, sales and after-sales service, with business covering more than 30 cities across seven provinces in China and extending into the Central Asian market.',
          stats: ['Founded', 'Site Area', 'Total Investment', 'Annual Capacity']
        },
        video: { film: 'Corporate Film', hint: 'Click to Play' },
        profile: {
          caption: 'Saijun Special Vehicle Production Base · Aerial View',
          title: 'Company Profile',
          p: [
            'Founded in 2019, the company covers about 400 mu (approx. 26.7 hectares) with a total investment of 1 billion yuan. It is a new vehicle enterprise and licensed manufacturer under the 321st batch approved by the Ministry of Industry and Information Technology. Four standardized workshops and one office building have been completed, with a total floor area of about 120,000 m², together with warehouses, equipment rooms and other supporting facilities.',
            'The company has over 200 employees and can produce more than 2,000 vehicles of various types annually. It operates production lines for container transport semi-trailers, tank-type rear-tipping trailers, side-tipping dump semi-trailers, bulk material transport vehicles, truck-mounted cranes, automated watering and sweeping vehicles, and refuse collection vehicles. Its business now covers more than 30 cities across seven provinces in China and has successfully expanded into overseas markets.',
            'Guided by the philosophy of "integrity as the foundation, innovation as the soul, quality first and service first", and the corporate culture of "Boundless Love, Saijun Always", we move forward hand in hand with our customers to create a better future.'
          ],
          facts: [
            'New vehicle enterprise under the 321st batch approved by MIIT',
            '4 standardized workshops',
            'Floor area of about 120,000 m²',
            'Over 200 employees',
            'Annual capacity of over 2,000 vehicles',
            'CCC / ISO9001 certified'
          ]
        },
        scope: {
          caption: 'Seven Provinces in China · Central Asian Market',
          title: 'Business Network',
          p: [
            'Our business network covers China and overseas, spanning seven provinces and autonomous regions — Xinjiang, Sichuan, Ningxia, Gansu, Qinghai, Inner Mongolia and Shaanxi — and extends to the Kyrgyz Republic in Central Asia, providing overseas customers with reliable, durable heavy-duty transport equipment.',
            'From custom vehicle design and batch delivery to spare parts supply and after-sales support, Saijun serves regional transport companies and individual vehicle owners with a complete production and service chain.'
          ],
          regions: ['Shaanxi', 'Gansu', 'Ningxia', 'Qinghai', 'Xinjiang', 'Sichuan', 'Inner Mongolia', 'Kyrgyzstan']
        },
        growth: {
          title: 'Development Milestones',
          sub: 'Since its launch in April 2019, Saijun has passed through four stages — start-up, construction, growth and maturity — moving from plant construction to large-scale production and an international footprint.',
          phases: [
            { h: 'Start-up', p: 'Founded in April 2019 in Zhaojia Yuan, Wangyi Economic Development Zone, near the He-Feng Expressway exit, the company occupies over 200 mu with a total investment of 1 billion yuan. Construction began in August of the same year.' },
            { h: 'Construction', p: 'Workshops, four production lines, the office building and production equipment were built and purchased, and the company officially entered the production stage.' },
            { h: 'Growth', p: 'Robotic welding equipment and high-end technical talent were introduced, the production system was continuously optimized, and efficient, stable large-scale production was achieved, with annual output value growing by 20% on average.' },
            { h: 'Maturity', p: 'Products were exported to the Kyrgyz Republic as the first stop in our internationalization, and we will continue to deepen the domestic market, expand internationally and advance toward a public listing.' }
          ],
          workshops: [
            { name: 'Workshop A', desc: 'One production line for tank-type bulk powder special vehicles and one for truck-mounted crane vehicles, each with an annual output of 500 units.' },
            { name: 'Workshop B', desc: 'Three production lines for standard stake trailers, vertical dump trailers and side dump trailers, producing over 1,000 vehicles of various types annually.' },
            { name: 'Workshop C', desc: 'Vehicle inspection and maintenance, with capacity for over 2,000 vehicles per year; equipped with a 10-ton crane and the first 260-ton frame hydraulic straightening machine in Tongchuan.' },
            { name: 'Office Building', desc: 'One office building, together with warehouses, equipment rooms and other supporting facilities.' }
          ]
        },
        bases: {
          title: 'Manufacturing Base Layout',
          sub: 'To meet the explosive growth of new-energy special vehicles, Saijun is building a province-wide "one core, multiple poles" business network anchored by the Phase II intelligent base and the Phase III industrial park.',
          cards: [
            {
              tag: 'Phase II · Intelligent Base',
              h: 'Intelligent Base and Production Line Project',
              p: 'Together with Shandong Zhengyang Group and through a business-attracting-business model, Saijun has jointly invested 405 million yuan to build a new-energy special vehicle and parts production line project in Wangyi, Tongchuan. Top-tier automation equipment and digital management systems have been introduced to break through capacity bottlenecks and achieve a leap in intelligent manufacturing. The project officially broke ground in January 2026; civil engineering is fully completed and equipment installation is underway.',
              metrics: ['Total investment (yuan)', 'Project site', 'Planned annual vehicle output', 'Estimated annual output value (yuan)']
            },
            {
              tag: 'Phase III · One Core, Multiple Poles',
              h: 'Smart Eco Special Vehicle and Heavy Truck Industrial Park',
              p: "Revitalizing land idle for 30 years at the former Tongchuan Thermal Power Plant, the park will include an office building, a used-vehicle trading center, a new-energy vehicle exhibition center, a public service center and clean-energy heavy truck charging stations. Together with Xi'an, Wangyi and Fuping, it forms a \"one core, multiple poles\" business network covering a 500-km economic circle.",
              metrics: ['Project investment (yuan)', 'Total site area', 'Economic circle coverage', 'Idle land revitalized']
            }
          ]
        },
        achv: {
          title: 'Achievements',
          sub: 'From product portfolio to output growth, from invention patents to a "Shaanxi Industrial Premium Product" award, Saijun supports every delivery with sustained R&D investment and stable manufacturing capability.',
          stats: ['Average annual output growth (2022–2025)', 'Output value in 2025', 'Invention patents', 'Utility model patents', 'Shaanxi Industrial Premium models'],
          products: [
            { name: 'Container Transport Semi-trailer', spec: '20 / 40 / 45 / 48 ft · Skeleton / Gooseneck' },
            { name: 'Side-tipping Dump Semi-trailer', spec: 'Side-discharge structure · Efficient unloading' },
            { name: 'Tank-type Rear-tipping Semi-trailer', spec: 'About 30% lighter than comparable models' },
            { name: 'Bulk Material Transport Vehicle', spec: 'Discharge ≥1.2 t/min · Residual rate &lt;0.3%' },
            { name: 'Truck-mounted Crane Transport Vehicle', spec: 'Lifting and hauling in one · Efficient loading' },
            { name: 'Dump Semi-trailer', spec: 'Heavy-duty conditions · Stable and reliable' }
          ],
          patents: {
            inventionH: 'Invention Patents',
            invention: [
              'A discharge device for automated container loading and unloading',
              'Automated welding equipment for special vehicle tank production',
              'An electric lifting discharge device for containers',
              'A multi-point stamping device for special vehicle body production',
              'An electric drive device for new-energy trailers',
              'A self-stabilizing electric lifting discharge device for containers'
            ],
            utilityH: 'Utility Model Patents',
            utility: [
              'Stake transport semi-trailer · Side-discharge dump semi-trailer · Rear-tipping dump semi-trailer',
              'Crane transport vehicle · Tilting-platform dump semi-trailer · Wing-opening semi-trailer',
              'Container transport semi-trailer · Multi-function crane transport vehicle',
              'Medium-density material transport vehicle · Dual-bin bulk material transport vehicle'
            ]
          }
        },
        life: {
          title: 'Company Life',
          sub: 'From facilities and holiday care to team gatherings and public welfare, Saijun lives out "Boundless Love, Saijun Always" every day.',
          items: [
            { t: 'Our People', d: 'Moving forward together · Growing together' },
            { t: 'Facilities', d: 'Office building' },
            { t: 'Care for Women Employees', d: 'Seasonal warmth · Thoughtful care' },
            { t: 'Team Building', d: 'Sharing together · Stronger bonds' },
            { t: 'Public Welfare', d: 'Helping farmers sell melons · Autumn education support · Caring for the elderly' },
            { t: 'Government Visits', d: 'Provincial and municipal leaders have visited the plant for research on multiple occasions' }
          ]
        },
        future: {
          title: 'Future Outlook',
          sub: 'Rooted in the region and looking to the world, we are building a leading domestic special vehicle manufacturing group with reliable products and flexible solutions.',
          cards: [
            { h: 'Trends and Positioning', items: ['Industry: the special vehicle market is moving toward green, intelligent and specialized development.', 'Positioning: to become a regional supplier focused on reliable products and flexible solutions.'] },
            { h: 'Vision', items: ['Accelerate group development: advance multi-base coordination and full-industry-chain construction to build a group-level operating system.', 'Build an industry leader: with customer needs at the core and technological innovation as the driver, build a leading domestic special vehicle manufacturing group.'] },
            { h: 'Key Paths', items: ['Product optimization: consolidate existing advantages and gradually explore new-energy and lightweight directions.', 'Market deepening: serve existing customers well while prudently expanding into new niche applications.', 'Operational improvement: continue advancing lean production and quality control to strengthen our foundation.'] },
            { h: 'Core Support', items: ['Pragmatic improvement: encourage continuous micro-innovation in technology and management.', 'Team synergy: unite internal strength and actively build external ecosystem partnerships.'] }
          ]
        },
        cta: {
          h: 'Boundless Love · Saijun Always',
          p: 'To learn about our product range, delivery lead times or overseas cooperation, please contact us.',
          btn1: 'View Products',
          btn2: 'Contact Us'
        }
      },
      brand: 'SAIJUN MOTOR',
      nav: { home: 'Home', about: 'About Us', business: 'Products', honors: 'Honors', experience: 'Experience', news: 'News', contact: 'Contact' },
      hero: [
        { en: 'SAIJUN MOTOR', title: 'Custom-built<br />for Every Haul', sub: 'Specialized in container, bulk powder and stake semi-trailers, engineered and built to your requirements.', cta: 'About Us' },
        { en: 'WIN-WIN COOPERATION', title: 'Growing Together<br />Through Partnership', sub: 'From design to delivery, we build efficient transport solutions with our partners.', cta: 'More Models' },
        { en: 'INTELLIGENT MANUFACTURING', title: 'Built to Carry<br />the Future', sub: 'Standardized processes and full quality control make every trailer reliable and durable.', cta: 'Immersive Experience' }
      ],
      biz: {
        more: 'Learn More',
        items: [
          { title: 'Semi-Trailer', desc: 'Container, stake and bulk powder trailers built to order' },
          { title: 'Tractor Head', desc: '4×2 / 6×4 tractor units with China VI powertrains' },
          { title: 'One-Stop Used Vehicles', desc: 'Inspection, transfer, trade-in and finance in one place' },
          { title: 'Repair & After-sales', desc: 'Maintenance, genuine parts, roadside assistance and on-site service' }
        ]
      },
      about: {
        en: 'ABOUT US', title: 'Shaanxi Saijun Special Vehicle Manufacturing Co., Ltd.',
        lead: 'Semi-trailer R&D and manufacturing · 9 years of export experience',
        main: 'Container semi-trailers, heavy-duty dump semi-trailers, bulk powder tankers, stake semi-trailers and other special-purpose vehicles.',
        export: 'Deeply rooted in the five Central Asian countries and Belt & Road markets. Export models include heavy dump semi-trailers (side and rear tipping), lowbed semi-trailers, curtain-side semi-trailers and centre-axle trailers — reliable heavy-haul equipment for overseas customers.',
        tags: ['Custom design', 'Standardized processes', 'Export-specific full-process QC', 'Built for Central Asian cold and heavy-load roads', 'Own production base · stable batch delivery', 'In-house design team'],
        text: 'Shaanxi Saijun Special Vehicle Manufacturing Co., Ltd. specializes in the R&D and manufacturing of semi-trailers, covering container semi-trailers, bulk powder tankers, stake semi-trailers and special-purpose vehicles. With customized design, standardized processes and full quality control, we provide reliable and durable transport equipment for customers at home and abroad.',
        cta: 'About Saijun',
        stats: ['Years of export experience', 'Available models', 'Annual capacity (units)']
      },
      news: {
        en: 'NEWS', title: 'Latest Updates', more: 'More News',
        items: ['New bulk powder tanker model rolls off the line', 'Company passes quality management system audit', 'Batch of container semi-trailers delivered', 'Overseas delegation visits the plant'],
        cards: ['Company News', 'Factory Tour']
      },
      newsPage: {
        title: 'News | Shaanxi Saijun Special Vehicle Manufacturing Co., Ltd.',
        crumb: 'News',
        heroTitle: 'News Center',
        heroSub: 'Product launches, deliveries and company updates from Saijun.',
        all: 'All News',
        back: 'Back to News',
        empty: 'Article not found. Please return to the news list.',
        contact: 'Contact Us',
        blueprintTitle: 'Vehicle Structure · 3D Perspective',
        blueprintSub: 'A transparent line-art reveals the frame, crossbeams and chassis of the box semi-trailer — every weld built to last.'
      },
      bizPage: {
        crumbProducts: 'Products',
        backProducts: 'Back to Products',
        imgPlaceholder: 'Image placeholder · To be uploaded',
        videoPlaceholder: 'Video placeholder · To be uploaded',
        model3d: '3D View',
        modelVideo: 'Video',
        gallery: 'Vehicle Details',
        galleryItems: ['Exterior', 'Side view', 'Structure', 'Application'],
        specs: 'Specifications',
        highlights: 'Highlights',
        viewDetail: 'View Details',
        lineup: 'All Models',
        lineupSub: 'Open any model for video, vehicle details and specifications.',
        modelNotFound: 'Model not found. Please return to the model list.',
        ctaTitle: 'Need full specs and a quotation?',
        ctaDesc: 'Leave your application and requirements; Saijun will reply with configuration advice and a quotation within one working day.',
        ctaBtn: 'Request a Quote',
        trailerTitle: 'Semi-Trailers',
        trailerEn: 'SEMI-TRAILER SERIES',
        trailerLead: 'Five core models: container transport, heavy dump, bulk powder, stake and special-purpose vehicles, with custom dimensions, axles and suspension. Standard builds ship in 7 days; complex double-door builds in 10 days.',
        trailerStats: ['Core models', 'Axle options', 'Custom lead time'],
        trailerPageTitle: 'Semi-Trailer Series | Shaanxi Saijun Special Vehicle Manufacturing Co., Ltd.',
        tractorTitle: 'Tractor Heads',
        tractorEn: 'TRACTOR HEAD SERIES',
        tractorLead: '4×2 / 6×4 tractor heads for trunk logistics, resource transport and hazmat applications, with mainstream powertrains and China VI emissions.',
        tractorStats: ['Power range', 'Drive types', 'Emission'],
        tractorPageTitle: 'Tractor Head Series | Shaanxi Saijun Special Vehicle Manufacturing Co., Ltd.',
        usedTitle: 'One-Stop Used Vehicles',
        usedEn: 'ONE-STOP USED VEHICLES',
        usedLead: 'From appraisal and 68-point inspection to transfer, finance and warranty, Saijun standardizes the used trailer and tractor business.',
        usedPageTitle: 'One-Stop Used Vehicles | Shaanxi Saijun Special Vehicle Manufacturing Co., Ltd.',
        usedSec1Title: 'Professional Used Vehicles',
        usedSec1Lead: 'Every vehicle for sale is inspected to a standard and comes with a condition report — transparent pricing, compliant paperwork, ready to use.',
        usedInspect: ['68-point condition inspection', 'Condition report and history', 'Transfer, file transfer and insurance', '3-month warranty'],
        usedGallery: ['Tractor + container trailer', 'Tractor + stake trailer', 'Used tractor units'],
        zoom: 'Tap to enlarge',
        zoomClose: 'Close',
        reportTitle: 'Condition Report (Sample)',
        report: [
          { k: 'Inspection items', v: '68 points' },
          { k: 'Condition grade', v: 'Grade A (sample)' },
          { k: 'Paperwork', v: 'Transferable' },
          { k: 'Warranty', v: '3 months' }
        ],
        usedCta1: 'Book a Viewing',
        usedCta2: 'Ask About Stock',
        tradeTitle: 'Trade In Your Old Trailer',
        tradeLead: 'Old trailers can be bought back at a condition premium or deducted at 1,700 CNY per tonne — whichever is better for you.',
        tradeCard1Title: 'Condition Premium Buyback',
        tradeCard1Desc: 'Appraised on frame, body, tyres and paperwork; well-kept units can earn more than the per-tonne price.',
        tradeCard2Title: '1,700 CNY / tonne',
        tradeCard2Desc: 'Settled by weighed vehicle weight and deducted directly from the new vehicle price — simple and fast.',
        tradeNote: 'Note: the per-tonne price floats with scrap steel prices; the on-site appraisal and daily quote prevail.',
        tradeSteps: ['Register model and age online', 'Appraisal at plant or on site', 'Confirm deduction and quote', 'Trade in and complete paperwork'],
        serviceTitle: 'Service & After-Sales',
        serviceEn: 'SERVICE & AFTER-SALES',
        serviceLead: 'Maintenance, accident repair, genuine parts and an owner-specific after-sales policy covering the full vehicle lifecycle.',
        servicePageTitle: 'Service & After-Sales | Shaanxi Saijun Special Vehicle Manufacturing Co., Ltd.',
        repairTitle: 'Repair Service',
        repairLead: 'Standardized bays and professional equipment for routine maintenance, accident repair and structural alignment of trailers and tractor heads.',
        repairItems: ['Routine maintenance', 'Accident repair', 'Frame alignment', 'Electrical and brake service'],
        repairCta: 'Book Repair',
        afterTitle: 'After-Sales',
        afterLead: 'An after-sales policy and national service network for Saijun owners, keeping every vehicle on the road.',
        afterPolicyTitle: 'Saijun Owner After-Sales Policy',
        afterPolicyPending: 'Policy details are being prepared and will be published here.',
        afterPolicySummary: 'Yuexin service: 24-hour response, on-site within 12 hours (24 hours in remote areas); warranty periods and coverage follow the Quality Warranty Service Manual.',
        afterPolicyLink: 'View Full Warranty Policy',
        afterPromises: ['24-hour response', 'Genuine parts supply', 'On-site service', 'Roadside assistance'],
        afterCta: 'Contact After-Sales',
        serviceChooser: ['Repair Service', 'After-Sales']
      },
      factory: {
        en: 'FACTORY TOUR',
        title: 'Factory Tour',
        desc: 'From the gate and assembly workshops to the finished-vehicle yard, real photos of where Saijun trailers are built and delivered.',
        items: ['Factory Overview', 'Plant Panorama', 'Assembly Workshop', 'New Plant Exterior', 'Workshop Access']
      },
      contactHome: {
        en: 'CONTACT US',
        lead: 'For vehicle purchase, after-sales service or careers, contact us anytime.',
        tel: 'Tel', telNote: 'Sales and service',
        wx: 'WeChat', wxNote: 'Please note "Saijun website" when adding',
        wa: 'WhatsApp', waNote: 'Overseas online service',
        addrLabel: 'Factory Address', addr: 'Wangjiahe Industrial Park, Wangyi District, Tongchuan, Shaanxi, China',
        hoursLabel: 'Opening Hours', hours: 'Mon–Sat 08:00–18:00'
      },
      honors: {
        en: 'QUALIFICATIONS',
        title: 'Honors & Qualifications',
        lead: 'From certifications to R&D, verifiable certificates and patents underpin the quality and delivery of every Saijun trailer.',
        more: 'View All',
        badges: ['High-Tech Enterprise', 'Specialized SME', 'CCC Certified', 'ISO Quality System', 'Provincial R&D Institute', '21 Patents'],
        certsLabel: 'Certifications',
        patentsLabel: 'Patents',
        sinceLabel: 'Founded'
      },
      warranty: {
        title: 'Warranty & Service',
        pageTitle: 'Warranty & Service | Shaanxi Saijun Special Vehicle Manufacturing Co., Ltd.',
        en: 'WARRANTY & SERVICE',
        lead: 'Official terms from the Saijun Quality Warranty Service Manual (Edition 2026-11): commitments, principles, periods and maintenance notes.',
        versionLabel: 'Edition',
        download: 'Download Full Manual (PDF)',
        toc: 'Contents',
        contactTitle: 'Service Contact',
        months: 'months',
        kmUnit: '×10,000 km',
        noLimit: '—',
        expand: 'Show details',
        collapse: 'Hide',
        document: 'Warranty Service Manual',
        partLabel: 'Covered item',
        timeLabel: 'Time',
        kmLabel: 'Mileage',
        notesLabel: 'Notes'
      },
      exp: {
        en: 'IMMERSIVE EXPERIENCE', title: 'Immersive Product Experience',
        desc: 'Drag to rotate the 3D model and disassemble the trailer stage by stage to explore every detail.',
        badge3d: 'Interactive 3D Teardown', full: 'Fullscreen',
        videoTitle: 'Brand Film', videoSub: 'Corporate video',
        videoNote: 'Video slot: place your film at assets/video/brand.mp4 to play.'
      },
      footer: {
        business: 'Products', about: 'About',
        links: ['Company Profile', 'News', 'Honors', 'Careers'],
        contact: ['Mobile', 'WeChat (same number)', 'WhatsApp'],
        addr: 'Saijun Special Vehicle Manufacturing Base, Shaanxi, China',
        qr: 'Follow Saijun on WeChat',
        douyin: 'Official Douyin',
        copyright: '© 2026 Shaanxi Saijun Special Vehicle Manufacturing Co., Ltd. All rights reserved.',
        icp: 'ICP License: XXXXXXXX'
      },
      prod: {
        title: 'Products | Shaanxi Saijun Special Vehicle Manufacturing Co., Ltd.',
        crumb: 'Products',
        heroTitle1: 'Product Lines',
        heroTitle2: 'Built for Every Transport Scenario',
        heroSub: 'Semi-trailers, tractor heads, one-stop used vehicles and after-sales service — Saijun covers the full lifecycle of transport equipment with selectable, swappable and serviceable solutions.',
        meta: ['Business lines', 'Models on sale', 'Service response'],
        nav: ['Semi-Trailer', 'Tractor Head', 'One-Stop Used', 'Repair & Service', 'Manufacturing'],
        cat1: {
          name: 'Semi-Trailer',
          desc: 'Container, stake, bulk powder and low-bed semi-trailers. The modular platform supports custom dimensions, axle counts and suspensions.',
          s0: 'Box sizes', s1: 'Axle configs', s2: 'Rated payload', s3: 'Models available', u1: 'axles',
          e0t: 'Built to Order', e0d: 'Dimensions, axles, suspension, materials and paint are optional, with 2D/3D structural design and application matching.',
          e1t: 'Main Models', e1d: 'Container semi-trailer, stake semi-trailer, rear-tipping tank semi-trailer and bulk powder tanker.',
          e2t: 'Export Models', e2d: 'For Central Asia and Russia: reinforced frame, low-temperature package and localized configuration.',
          cta: 'Get Detailed Specs'
        },
        cat2: {
          name: 'Tractor Head',
          desc: '4×2 / 6×4 tractor heads with mainstream powertrains and China VI emissions. Horsepower, ratio and cab configuration are recommended for each route.',
          s0: 'Power range', s1: 'Drive type', s2: 'Emission', s3: 'Powertrain brands', v2: 'China VI', u3: 'brands',
          e0t: 'Selection Matching', e0d: 'Recommended 4×2 / 6×4 drive, power range and rear-axle ratio for each route.',
          e1t: 'Powertrain', e1d: 'Mainstream powertrains and China VI emissions; cab, fuel tank and safety options.',
          e2t: 'Delivery Support', e2d: 'Registration, insurance and finance arranged; ready to operate on delivery.',
          cta: 'Ask About Configs'
        },
        cat3: {
          name: 'One-Stop Used Vehicles',
          desc: 'Appraisal, inspection, transfer, trade-in and finance for used trailers and tractor heads — transparent condition, compliant paperwork, ready to use.',
          s0: 'Condition checks', s1: 'Transfer & delivery', s2: 'Finance terms', s3: 'Warranty',
          u0: 'items', u1: 'days', u2: 'months', u3: 'months',
          e0t: 'Vehicle Appraisal', e0d: '68-point inspection on trailers and tractor heads with a condition report.',
          e1t: 'Paperwork', e1d: 'Transfer, file transfer and insurance handled in one place.',
          e2t: 'Trade-in & Finance', e2d: 'Trade-in and installment plans reduce fleet renewal cost.',
          cta: 'View Stock'
        },
        cat4: {
          name: 'Repair & After-sales',
          desc: 'Maintenance, genuine parts, roadside assistance and on-site service for the full range of trailers and tractor heads, keeping fleets on the road.',
          s0: 'Service response', s1: 'Genuine parts', s2: 'Service points', s3: 'All year round', u3: 'days',
          e0t: 'Maintenance', e0d: 'Routine maintenance and accident repair with model-specific plans.',
          e1t: 'Genuine Parts', e1d: 'Genuine and branded parts, fast-moving items in stock.',
          e2t: 'Rescue Service', e2d: '24-hour response, roadside assistance and on-site service.',
          cta: 'Book Service'
        },
        tech: {
          title: 'Manufacturing Technology',
          lead: 'From steel plate to finished trailer, five core processes with traceable standards at every step.',
          steps: [
            { t: 'CNC Laser Cutting', d: 'Full-plate CNC cutting with clean burr-free edges and 3D lofting ensures assembly accuracy for every longitudinal and cross beam.', k: 'Cutting accuracy / mm' },
            { t: 'Robotic Welding', d: 'Main chassis welds are continuous robotic welds with fixed parameters, reducing variation and improving fatigue life.', k: 'First-pass weld pass rate' },
            { t: 'Electrostatic Powder Coating', d: 'Frames are pre-treated and dried, then powder-coated and cured at 195–210 °C for uniform coverage in weld corners, dense films and strong chip and corrosion resistance.', k: 'Coating thickness' },
            { t: 'Full Vehicle Inspection', d: 'Rain sealing, braking, lighting circuits and axle load distribution are checked unit by unit, with data on file.', k: 'End-of-line inspection' },
            { t: 'Delivery', d: 'Configuration review and road test for each customer application; certificate and documents issued for domestic and export batches.', k: 'Annual capacity / units' }
          ]
        },
        cta: {
          title: 'Trailer, used vehicle or service — we have the answer',
          desc: 'Leave your model, application and requirements; the Saijun team will reply within one working day with configuration advice and a quotation.',
          btn: 'Send Inquiry'
        },
        contact: {
          telLabel: 'Tel', telNote: 'Sales and service',
          wxLabel: 'WeChat', wxNote: 'Please note "Saijun website" when adding',
          waNote: 'Overseas online service'
        },
        careers: {
          title: 'Careers',
          lead: 'Saijun is expanding its R&D, manufacturing and overseas teams. Join us if you are passionate about special vehicles.',
          note: 'Benefits: social insurance and housing fund, free meals, dormitory, holiday benefits and overtime allowance. Call 18091975927 (Mr. Xu) or visit us (Wangjiahe Industrial Park, Wangyi District, Tongchuan).'
        },
        jobs: [
          { t: 'MIG Welder', d: 'RMB 6,000–12,000/month · welding certificate' },
          { t: 'Production Operator', d: 'RMB 4,500–7,000/month · assembly / sandblasting / sawing / cutting' },
          { t: 'Equipment Maintenance', d: 'From RMB 4,000/month · 2 positions' },
          { t: 'Gatekeeper', d: 'RMB 2,300/month · 2 days on, 1 day off' }
        ],
        fbizTitle: 'Business Lines',
        fbiz: ['Semi-Trailer', 'Tractor Head', 'One-Stop Used', 'Repair & Service'],
        faboutTitle: 'About',
        fabout: ['Company Profile', 'News', 'Experience', 'Manufacturing', 'Careers']
      }
    },

    ru: {
      title: 'Shaanxi Saijun Special Vehicle Manufacturing Co., Ltd. | Производство полуприцепов',
      aboutPage: {
        u: { mu: 'му', yiyuan: '×100 млн юаней', tai: 'ед.+', yi: '×100 млн юаней', liang: 'ед.', wan: '×10 тыс. юаней', muPlus: 'му+', km: 'км', year: 'лет', xiang: 'шт.', kuan: 'модель' },
        title: 'О компании Saijun · Профиль предприятия | Shaanxi Saijun',
        crumb: 'О компании',
        hero: {
          title: 'О компании Saijun',
          lead: 'Компания Shaanxi Saijun Special Vehicle Manufacturing Co., Ltd. основана в 2019 году и входит в 321-й список новых предприятий, утверждённый Министерством промышленности и информатизации КНР. Основные направления — контейнерные полуприцепы, полуприцепы-самосвалы с задней разгрузкой, машины для перевозки сыпучих грузов и автокраны. Компания объединяет разработку, производство, продажи и сервис; её деятельность охватывает более 30 городов в семи провинциях Китая и выходит на рынок Центральной Азии.',
          stats: ['Основана', 'Площадь участка', 'Общий объём инвестиций', 'Годовая мощность']
        },
        video: { film: 'Корпоративный фильм', hint: 'Нажмите для просмотра' },
        profile: {
          caption: 'Производственная база Saijun · Вид с воздуха',
          title: 'Профиль предприятия',
          p: [
            'Компания основана в 2019 году, занимает около 400 му (≈26,7 га), общий объём инвестиций — 1 млрд юаней. Она входит в 321-й список новых предприятий, утверждённый Министерством промышленности и информатизации КНР. Построены 4 стандартных цеха и административный корпус общей площадью около 120 000 м², а также склады, помещения для оборудования и другие объекты инфраструктуры.',
            'На предприятии работают более 200 человек, годовой выпуск — более 2000 машин различных моделей. Действуют линии по производству контейнерных полуприцепов, полуприцепов-самосвалов с задней разгрузкой, самосвальных полуприцепов с боковой разгрузкой, машин для перевозки сыпучих грузов, автокранов, автоматических поливомоечных машин и мусоровозов. Сегодня бизнес охватывает более 30 городов в семи провинциях Китая и успешно выходит на зарубежные рынки.',
            'Компания придерживается принципов «честность — основа, инновации — душа, качество превыше всего, сервис — первый» и корпоративной культуры «Любовь без границ, Saijun рядом», вместе с клиентами двигаясь к общему светлому будущему.'
          ],
          facts: [
            'Новое предприятие 321-го списка Минпромторга КНР',
            '4 стандартных цеха',
            'Площадь застройки около 120 000 м²',
            'Более 200 сотрудников',
            'Годовая мощность более 2000 машин',
            'Сертификаты CCC / ISO9001'
          ]
        },
        scope: {
          caption: 'Семь провинций Китая · Рынок Центральной Азии',
          title: 'География бизнеса',
          p: [
            'Сеть компании охватывает Китай и зарубежные рынки: Синьцзян, Сычуань, Нинся, Ганьсу, Цинхай, Внутреннюю Монголию и Шэньси — семь провинций и автономных районов, а также Кыргызскую Республику в Центральной Азии, где мы поставляем надёжную и долговечную технику для тяжёлых перевозок.',
            'От индивидуального проектирования и серийных поставок до обеспечения запчастями и сервисной поддержки — Saijun обслуживает региональные транспортные компании и частных владельцев, предлагая полный производственно-сервисный цикл.'
          ],
          regions: ['Шэньси', 'Ганьсу', 'Нинся', 'Цинхай', 'Синьцзян', 'Сычуань', 'Внутренняя Монголия', 'Кыргызстан']
        },
        growth: {
          title: 'Этапы развития',
          sub: 'С момента основания в апреле 2019 года Saijun прошла четыре этапа — становление, строительство, развитие и зрелость — от строительства цехов до масштабного производства и выхода на международный рынок.',
          phases: [
            { h: 'Становление', p: 'Компания основана в апреле 2019 года в районе Чжаоцзюань, зона экономического развития Ванъи, рядом с выездом на скоростную дорогу Хэфэн. Площадь участка — более 200 му, общий объём инвестиций — 1 млрд юаней. В августе того же года началось строительство.' },
            { h: 'Строительство', p: 'Построены и оснащены цеха, 4 производственные линии, административный корпус и оборудование — компания официально вышла на этап серийного производства.' },
            { h: 'Развитие', p: 'Внедрены роботизированные сварочные комплексы и привлечены высококлассные специалисты, производственная система постоянно оптимизируется, обеспечено эффективное и стабильное масштабное производство; среднегодовой рост выручки — 20%.' },
            { h: 'Зрелость', p: 'Продукция экспортируется в Кыргызскую Республику — первую точку интернационализации. В дальнейшем компания продолжит развивать внутренний рынок, расширять международное присутствие и готовиться к выходу на биржу.' }
          ],
          workshops: [
            { name: 'Цех A', desc: 'Одна линия для специализированных машин-цистерн для сыпучих грузов и одна линия для машин с краном-манипулятором, по 500 единиц в год каждая.' },
            { name: 'Цех B', desc: 'Три линии для стандартных бортовых, вертикальных и боковых самосвальных прицепов, более 1000 единиц техники в год.' },
            { name: 'Цех C', desc: 'Техосмотр и обслуживание автомобилей — более 2000 единиц в год; установлен 10-тонный кран и первый в Тунчуане 260-тонный гидравлический правильный стенд для рам.' },
            { name: 'Административный корпус', desc: 'Один административный корпус, а также склады, помещения для оборудования и другие объекты инфраструктуры.' }
          ]
        },
        bases: {
          title: 'Размещение производственных баз',
          sub: 'В ответ на стремительный рост рынка специализированных машин на новых источниках энергии Saijun создаёт провинциальную сеть «одно ядро — несколько полюсов» с опорой на умную базу второй очереди и индустриальный парк третьей очереди.',
          cards: [
            {
              tag: 'Вторая очередь · Умная база',
              h: 'Проект умной базы и производственных линий',
              p: 'Совместно с Shandong Zhengyang Group по модели «привлечение инвестиций через бизнес» компания инвестировала 405 млн юаней в создание производства специализированных машин на новых источниках энергии и комплектующих в Ванъи (Тунчуань). Внедрены передовое автоматизированное оборудование и цифровые системы управления, что позволило преодолеть ограничения по мощности и вывести интеллектуальное производство на новый уровень. Проект официально стартовал в январе 2026 года; строительные работы полностью завершены, идёт монтаж оборудования.',
              metrics: ['Общий объём инвестиций (юани)', 'Площадь участка', 'Плановая годовая мощность', 'Ожидаемая годовая выручка (юани)']
            },
            {
              tag: 'Третья очередь · Одно ядро, несколько полюсов',
              h: 'Индустриальный парк умных экологичных спецмашин и тяжёлых грузовиков',
              p: 'Компания вовлекает в оборот землю бывшей Тунчуаньской ТЭЦ, простаивавшую 30 лет, и создаёт административный корпус, центр торговли подержанными автомобилями, выставочный центр автомобилей на новых источниках энергии, центр бытовых услуг и зарядные станции для тяжёлых грузовиков на чистой энергии. Вместе с Сианем, Ванъи и Фупином они образуют сеть «одно ядро — несколько полюсов», охватывающую экономический пояс радиусом 500 км.',
              metrics: ['Инвестиции в проект (юани)', 'Общая площадь', 'Охват экономического пояса', 'Вовлечённая простаивающая земля']
            }
          ]
        },
        achv: {
          title: 'Ключевые достижения',
          sub: 'От продуктовой линейки до роста выручки, от патентов на изобретения до звания «Промышленная элита Шэньси» — каждую поставку Saijun обеспечивает постоянными инвестициями в НИОКР и стабильными производственными возможностями.',
          stats: ['Среднегодовой рост выручки (2022—2025)', 'Выручка за 2025 год', 'Патенты на изобретения', 'Полезные модели', 'Модели — «Промышленная элита Шэньси»'],
          products: [
            { name: 'Контейнерный полуприцеп', spec: '20 / 40 / 45 / 48 футов · Скелетная / гусиная шея' },
            { name: 'Самосвальный полуприцеп с боковой разгрузкой', spec: 'Боковая разгрузка · Высокая эффективность' },
            { name: 'Полуприцеп-цистерна с задней разгрузкой', spec: 'Примерно на 30% легче аналогов' },
            { name: 'Машина для перевозки сыпучих грузов', spec: 'Разгрузка ≥1,2 т/мин · Остаток &lt;0,3%' },
            { name: 'Автокран-транспортёр', spec: 'Подъём и перевозка в одном · Эффективная погрузка' },
            { name: 'Самосвальный полуприцеп', spec: 'Тяжёлые условия · Стабильность и надёжность' }
          ],
          patents: {
            inventionH: 'Патенты на изобретения',
            invention: [
              'Разгрузочное устройство для автоматизированной погрузки и разгрузки контейнеров',
              'Автоматизированное сварочное оборудование для производства цистерн спецтехники',
              'Электрическое подъёмное разгрузочное устройство для контейнеров',
              'Многоточечное штамповочное устройство для производства кузовов спецтехники',
              'Электропривод для полуприцепов на новых источниках энергии',
              'Самостабилизирующееся электрическое подъёмное разгрузочное устройство для контейнеров'
            ],
            utilityH: 'Полезные модели',
            utility: [
              'Бортовой транспортный полуприцеп · Самосвальный полуприцеп с боковой разгрузкой · Самосвальный полуприцеп с задней разгрузкой',
              'Автокран-транспортёр · Самосвальный полуприцеп с откидной платформой · Полуприцеп с раскрывающимися бортами',
              'Контейнерный полуприцеп · Многофункциональный автокран-транспортёр',
              'Машина для перевозки материалов средней плотности · Двухбункерная машина для сыпучих грузов'
            ]
          }
        },
        life: {
          title: 'Корпоративная жизнь',
          sub: 'От условий труда и праздничной заботы до командных встреч и социальной помощи — Saijun каждый день воплощает девиз «Любовь без границ, Saijun рядом».',
          items: [
            { t: 'Наши люди', d: 'Вместе в одном направлении · Растём вместе' },
            { t: 'Условия и среда', d: 'Административный корпус' },
            { t: 'Забота о женщинах-сотрудницах', d: 'Тепло в каждом сезоне · Забота всегда рядом' },
            { t: 'Командные мероприятия', d: 'Общение за столом · Крепкие связи' },
            { t: 'Социальная помощь', d: 'Помощь фермерам в продаже урожая · Поддержка образования · Забота о пожилых' },
            { t: 'Визиты руководства', d: 'Руководители провинции и города неоднократно посещали завод' }
          ]
        },
        future: {
          title: 'Взгляд в будущее',
          sub: 'Опираясь на регион и работая на международном уровне, мы создаём ведущую в Китае группу по производству спецтехники, предлагая надёжную продукцию и гибкие решения.',
          cards: [
            { h: 'Тренды и позиционирование', items: ['Отрасль: рынок спецтехники движется к экологичности, интеллектуализации и специализации.', 'Позиционирование: стать региональным поставщиком надёжной продукции и гибких решений.'] },
            { h: 'Видение развития', items: ['Ускорение группового развития: координация нескольких баз и полной производственной цепочки, построение групповой модели управления.', 'Стать лидером отрасли: во главе угла — потребности клиентов, движущая сила — технологические инновации; создание ведущей в Китае группы по производству спецтехники.'] },
            { h: 'Ключевые направления', items: ['Оптимизация продукции: закрепление существующих преимуществ и постепенное освоение новых направлений — новых источников энергии и облегчённых конструкций.', 'Углубление рынка: качественное обслуживание текущих клиентов и осторожное расширение в новые ниши.', 'Повышение эффективности: постоянное внедрение бережливого производства и контроль качества для укрепления базы.'] },
            { h: 'Ключевая опора', items: ['Практические улучшения: поощрение постоянных микровнедрений в технике и управлении.', 'Синергия команды: объединение внутренних сил и активное развитие внешних партнёрств.'] }
          ]
        },
        cta: {
          h: 'Любовь без границ · Saijun рядом',
          p: 'Хотите узнать о модельном ряде, сроках поставки или зарубежном сотрудничестве — свяжитесь с нами.',
          btn1: 'Смотреть продукцию',
          btn2: 'Связаться с нами'
        }
      },
      brand: 'SAIJUN MOTOR',
      nav: { home: 'Главная', about: 'О компании', business: 'Продукция', honors: 'Награды', experience: '3D-просмотр', news: 'Новости', contact: 'Контакты' },
      hero: [
        { en: 'SAIJUN MOTOR', title: 'Индивидуальные<br />полуприцепы', sub: 'Разработка и производство полуприцепов для контейнеров, сыпучих грузов и бортовых перевозок — по вашим требованиям.', cta: 'О компании' },
        { en: 'ВЗАИМОВЫГОДНОЕ СОТРУДНИЧЕСТВО', title: 'Растём вместе<br />с партнёрами', sub: 'От проекта до поставки — вместе с партнёрами создаём эффективные транспортные решения.', cta: 'Больше моделей' },
        { en: 'УМНОЕ ПРОИЗВОДСТВО', title: 'Сделано, чтобы<br />везти будущее', sub: 'Стандартизированные процессы и полный контроль качества — каждый полуприцеп надёжен и долговечен.', cta: 'Погружение в продукт' }
      ],
      biz: {
        more: 'Подробнее',
        items: [
          { title: 'Полуприцеп', desc: 'Контейнерные, бортовые и сыпучие полуприцепы под заказ' },
          { title: 'Тягач', desc: 'Тягачи 4×2 / 6×4 с двигателями стандарта China VI' },
          { title: 'Б/у техника «под ключ»', desc: 'Оценка, диагностика, оформление, trade-in и финансирование' },
          { title: 'Ремонт и сервис', desc: 'ТО, оригинальные запчасти, помощь на дороге и выездной сервис' }
        ]
      },
      about: {
        en: 'О НАС', title: 'Shaanxi Saijun Special Vehicle Manufacturing Co., Ltd.',
        lead: 'Разработка и производство полуприцепов · 9 лет экспортного опыта',
        main: 'Контейнерные полуприцепы, тяжёлые самосвальные полуприцепы, полуприцепы-цистерны для сыпучих грузов, бортовые полуприцепы и специальная техника.',
        export: 'Работаем с пятью странами Центральной Азии и рынками «Одного пояса и одного пути». Экспортные модели: тяжёлые самосвальные полуприцепы (боковая и задняя разгрузка), низкорамные полуприцепы, полуприцепы со шторным боком, прицепы с центральной осью — надёжная техника для тяжёлых перевозок.',
        tags: ['Индивидуальный дизайн', 'Стандартизированные процессы', 'Полный контроль качества для экспорта', 'Для морозных и тяжёлых дорог ЦА', 'Собственное производство · стабильные партии', 'Собственная команда проектирования'],
        text: 'Компания Shaanxi Saijun Special Vehicle Manufacturing Co., Ltd. специализируется на разработке и производстве полуприцепов: контейнерных, полуприцепов-цистерн для сыпучих грузов, бортовых и специальных. Индивидуальный дизайн, стандартизированные процессы и полный контроль качества обеспечивают надёжную технику для клиентов в Китае и за рубежом.',
        cta: 'О Saijun',
        stats: ['Лет экспортного опыта', 'Моделей в линейке', 'Годовая мощность (шт.)']
      },
      news: {
        en: 'НОВОСТИ', title: 'Последние новости', more: 'Все новости',
        items: ['Новая модель полуприцепа-цистерны сошла с конвейера', 'Компания прошла аудит системы менеджмента качества', 'Поставлена партия контейнерных полуприцепов', 'Зарубежная делегация посетила завод'],
        cards: ['Новости компании', 'Фотографии завода']
      },
      newsPage: {
        title: 'Новости | Shaanxi Saijun Special Vehicle Manufacturing Co., Ltd.',
        crumb: 'Новости',
        heroTitle: 'Центр новостей',
        heroSub: 'Новые модели, поставки и корпоративные новости Saijun.',
        all: 'Все новости',
        back: 'К списку новостей',
        empty: 'Статья не найдена. Вернитесь к списку новостей.',
        contact: 'Связаться с нами',
        blueprintTitle: 'Конструкция · 3D-перспектива',
        blueprintSub: 'Прозрачный линейный чертёж показывает раму, балки и шасси полуприцепа-фургона — каждый шов надёжен.'
      },
      bizPage: {
        crumbProducts: 'Продукция',
        backProducts: 'К продукции',
        imgPlaceholder: 'Изображение · будет добавлено',
        videoPlaceholder: 'Видео · будет добавлено',
        model3d: '3D-просмотр',
        modelVideo: 'Видео',
        gallery: 'Детали техники',
        galleryItems: ['Экстерьер', 'Вид сбоку', 'Конструкция', 'Применение'],
        specs: 'Технические характеристики',
        highlights: 'Ключевые преимущества',
        viewDetail: 'Подробнее',
        lineup: 'Все модели',
        lineupSub: 'Откройте модель: видео, детали и технические характеристики.',
        modelNotFound: 'Модель не найдена. Вернитесь к списку моделей.',
        ctaTitle: 'Нужны характеристики и цена?',
        ctaDesc: 'Оставьте условия и требования — Saijun ответит с рекомендациями и предложением в течение рабочего дня.',
        ctaBtn: 'Запросить цену',
        trailerTitle: 'Полуприцепы',
        trailerEn: 'SEMI-TRAILER SERIES',
        trailerLead: 'Пять основных моделей: контейнерные, самосвальные, сыпучие, бортовые и специальные — размеры, оси и подвеска под заказ. Обычная комплектация — 7 дней, сложные двери «дверь в двери» — 10 дней.',
        trailerStats: ['Основных моделей', 'Варианты осей', 'Срок изготовления'],
        trailerPageTitle: 'Полуприцепы | Shaanxi Saijun Special Vehicle Manufacturing Co., Ltd.',
        tractorTitle: 'Тягачи',
        tractorEn: 'TRACTOR HEAD SERIES',
        tractorLead: 'Тягачи 4×2 / 6×4 для магистралей, ресурсных перевозок и опасных грузов; современные силовые цепочки и China VI.',
        tractorStats: ['Диапазон мощности', 'Типы привода', 'Экостандарт'],
        tractorPageTitle: 'Тягачи | Shaanxi Saijun Special Vehicle Manufacturing Co., Ltd.',
        usedTitle: 'Б/у техника «под ключ»',
        usedEn: 'ONE-STOP USED VEHICLES',
        usedLead: 'От оценки и 68 пунктов проверки до оформления, финансирования и гарантии — Saijun стандартизирует рынок б/у прицепов и тягачей.',
        usedPageTitle: 'Б/у техника «под ключ» | Shaanxi Saijun Special Vehicle Manufacturing Co., Ltd.',
        usedSec1Title: 'Профессиональная б/у техника',
        usedSec1Lead: 'Каждая машина проходит стандартную проверку и получает отчёт о состоянии: прозрачная цена, легальные документы, готово к работе.',
        usedInspect: ['68 пунктов проверки', 'Отчёт и история', 'Оформление и страхование', 'Гарантия 3 месяца'],
        usedGallery: ['Тягач + контейнерный полуприцеп', 'Тягач + бортовой полуприцеп', 'Тягачи в наличии'],
        zoom: 'Нажмите для увеличения',
        zoomClose: 'Закрыть',
        reportTitle: 'Отчёт о состоянии (пример)',
        report: [
          { k: 'Пунктов проверки', v: '68' },
          { k: 'Класс состояния', v: 'A (пример)' },
          { k: 'Документы', v: 'К переоформлению' },
          { k: 'Гарантия', v: '3 месяца' }
        ],
        usedCta1: 'Записаться на осмотр',
        usedCta2: 'Узнать о наличии',
        tradeTitle: 'Обмен старого прицепа',
        tradeLead: 'Старый прицеп можно сдать с надбавкой за состояние или зачесть по 1700 юаней/тонна — выбираем выгодный вариант.',
        tradeCard1Title: 'Выкуп с надбавкой',
        tradeCard1Desc: 'Оценка рамы, кузова, шин и документов: ухоженная техника может стоить выше тоннажной цены.',
        tradeCard2Title: '1700 юаней / тонна',
        tradeCard2Desc: 'Расчёт по весу и прямой вычет из стоимости новой техники — просто и быстро.',
        tradeNote: 'Примечание: тоннажная цена зависит от цен на металлолом; окончательная — по оценке и котировке дня.',
        tradeSteps: ['Регистрация модели и года', 'Оценка на заводе или выездная', 'Подтверждение схемы и цены', 'Обмен и оформление'],
        serviceTitle: 'Ремонт и сервис',
        serviceEn: 'SERVICE & AFTER-SALES',
        serviceLead: 'ТО, ремонт после ДТП, оригинальные запчасти и фирменная сервисная политика для владельцев Saijun.',
        servicePageTitle: 'Ремонт и сервис | Shaanxi Saijun Special Vehicle Manufacturing Co., Ltd.',
        repairTitle: 'Ремонт',
        repairLead: 'Стандартные посты и оборудование: плановое ТО, ремонт после ДТП и правка конструкции прицепов и тягачей.',
        repairItems: ['Плановое ТО', 'Ремонт после ДТП', 'Правка рамы', 'Электрика и тормоза'],
        repairCta: 'Записаться на ремонт',
        afterTitle: 'Сервис',
        afterLead: 'Сервисная политика и сеть обслуживания для владельцев Saijun — техника всегда в работе.',
        afterPolicyTitle: 'Сервисная политика владельца Saijun',
        afterPolicyPending: 'Условия готовятся и будут опубликованы здесь.',
        afterPolicySummary: 'Сервис «Yuexin»: отклик 24 часа, выезд в течение 12 часов (в отдалённые районы — 24 часа); сроки и объём гарантии — по руководству.',
        afterPolicyLink: 'Полная гарантийная политика',
        afterPromises: ['Отклик 24 часа', 'Оригинальные запчасти', 'Выездной сервис', 'Помощь на дороге'],
        afterCta: 'Связаться с сервисом',
        serviceChooser: ['Ремонт', 'Сервис']
      },
      factory: {
        en: 'FACTORY TOUR',
        title: 'Территория завода',
        desc: 'От ворот и сборочных цехов до площадки готовой техники — реальные фото производства и отгрузки Saijun.',
        items: ['Обзор завода', 'Панорама завода', 'Сборочный цех', 'Новый корпус', 'Проезд к цехам']
      },
      contactHome: {
        en: 'CONTACT US',
        lead: 'Покупка техники, сервис или трудоустройство — свяжитесь с нами.',
        tel: 'Тел.', telNote: 'Продажи и сервис',
        wx: 'WeChat', wxNote: 'При добавлении укажите "сайт Saijun"',
        wa: 'WhatsApp', waNote: 'Онлайн-сервис для зарубежных клиентов',
        addrLabel: 'Адрес завода', addr: 'Промпарк Ванцзяхэ, район Ванъи, Тунчуань, Шэньси, Китай',
        hoursLabel: 'Часы приёма', hours: 'Пн–Сб 08:00–18:00'
      },
      honors: {
        en: 'QUALIFICATIONS',
        title: 'Награды и квалификация',
        lead: 'От сертификатов до разработок: подтверждённые документы и патенты обеспечивают качество и поставку каждого полуприцепа Saijun.',
        more: 'Смотреть все',
        badges: ['Высокотехнологичное предприятие', 'Специализированное МСП', 'Сертификат CCC', 'Система качества ISO', 'НИИ провинции', '21 патент'],
        certsLabel: 'Сертификаты',
        patentsLabel: 'Патенты',
        sinceLabel: 'Год основания'
      },
      warranty: {
        title: 'Гарантия и сервис',
        pageTitle: 'Гарантия и сервис | Shaanxi Saijun Special Vehicle Manufacturing Co., Ltd.',
        en: 'WARRANTY & SERVICE',
        lead: 'Официальные условия из руководства Saijun (редакция 2026-11): обязательства, принципы, сроки и рекомендации по обслуживанию.',
        versionLabel: 'Редакция',
        download: 'Скачать полное руководство (PDF)',
        toc: 'Содержание',
        contactTitle: 'Сервис',
        months: 'мес.',
        kmUnit: '×10 тыс. км',
        noLimit: '—',
        expand: 'Показать',
        collapse: 'Скрыть',
        document: 'Гарантийное руководство',
        partLabel: 'Элемент',
        timeLabel: 'Срок',
        kmLabel: 'Пробег',
        notesLabel: 'Примечания'
      },
      exp: {
        en: 'ИММЕРСИВНЫЙ ОПЫТ', title: 'Иммерсивный просмотр продукта',
        desc: 'Вращайте 3D-модель и разбирайте прицеп по этапам сборки, чтобы рассмотреть каждую деталь.',
        badge3d: 'Интерактивная 3D-разборка', full: 'На весь экран',
        videoTitle: 'Имиджевый ролик', videoSub: 'Корпоративное видео',
        videoNote: 'Место для видео: поместите ролик в assets/video/brand.mp4.'
      },
      footer: {
        business: 'Продукция', about: 'О нас',
        links: ['О компании', 'Новости', 'Награды', 'Карьера'],
        contact: ['Мобильный', 'WeChat (тот же номер)', 'WhatsApp'],
        addr: 'Производственная база Saijun, провинция Шэньси, Китай',
        qr: 'Подписывайтесь на Saijun в WeChat',
        douyin: 'Официальный Douyin',
        copyright: '© 2026 Shaanxi Saijun Special Vehicle Manufacturing Co., Ltd. Все права защищены.',
        icp: 'Лицензия ICP: XXXXXXXX'
      },
      prod: {
        title: 'Продукция | Shaanxi Saijun Special Vehicle Manufacturing Co., Ltd.',
        crumb: 'Продукция',
        heroTitle1: 'Линейка продукции',
        heroTitle2: 'Техника для любых перевозок',
        heroSub: 'Полуприцепы, тягачи, б/у техника «под ключ» и сервис — Saijun закрывает весь жизненный цикл транспортной техники.',
        meta: ['Направления', 'Моделей в продаже', 'Отклик сервиса'],
        nav: ['Полуприцеп', 'Тягач', 'Б/у «под ключ»', 'Ремонт и сервис', 'Производство'],
        cat1: {
          name: 'Полуприцеп',
          desc: 'Контейнерные, бортовые, сыпучие и низкорамные полуприцепы. Модульная платформа позволяет заказать размеры, число осей и подвеску.',
          s0: 'Типы кузова', s1: 'Конфигурация осей', s2: 'Грузоподъемность', s3: 'Доступные модели', u1: 'оси',
          e0t: 'Под заказ', e0d: 'Размеры, оси, подвеска, материалы и окраска — на выбор; 2D/3D-проектирование под условия эксплуатации.',
          e1t: 'Основные модели', e1d: 'Контейнерный полуприцеп, бортовой, полуприцеп-цистерна с задним опрокидыванием и полуприцеп-цистерна для сыпучих грузов.',
          e2t: 'Экспортные модели', e2d: 'Для стран Центральной Азии и России: усиленная рама, зимний пакет и локальная комплектация.',
          cta: 'Получить параметры'
        },
        cat2: {
          name: 'Тягач',
          desc: 'Тягачи 4×2 / 6×4 с современными силовыми агрегатами и экологическим стандартом China VI. Мощность, передаточное число и кабина подбираются под маршрут.',
          s0: 'Диапазон мощности', s1: 'Тип привода', s2: 'Экостандарт', s3: 'Бренды двигателей', v2: 'China VI', u3: 'бренда',
          e0t: 'Подбор', e0d: 'Рекомендации по приводу 4×2 / 6×4, мощности и передаточному числу моста под маршрут.',
          e1t: 'Силовой агрегат', e1d: 'Современные силовые цепочки и China VI; кабина, бак и системы безопасности — опционально.',
          e2t: 'Поддержка поставки', e2d: 'Регистрация, страхование и финансирование — техника готова к работе.',
          cta: 'Запросить комплектацию'
        },
        cat3: {
          name: 'Б/у техника «под ключ»',
          desc: 'Оценка, диагностика, оформление, trade-in и финансирование б/у прицепов и тягачей — прозрачное состояние, легальные документы, готово к работе.',
          s0: 'Проверка состояния', s1: 'Оформление', s2: 'Финансирование', s3: 'Гарантия',
          u0: 'пунктов', u1: 'дней', u2: 'мес.', u3: 'мес.',
          e0t: 'Оценка техники', e0d: '68 пунктов проверки прицепов и тягачей с отчетом о состоянии.',
          e1t: 'Документы', e1d: 'Переоформление, снятие с учета и страхование в одном месте.',
          e2t: 'Trade-in и рассрочка', e2d: 'Обмен старой техники и рассрочка снижают стоимость обновления парка.',
          cta: 'Смотреть в наличии'
        },
        cat4: {
          name: 'Ремонт и сервис',
          desc: 'ТО, оригинальные запчасти, помощь на дороге и выездной сервис для всех прицепов и тягачей — техника остается в работе.',
          s0: 'Отклик сервиса', s1: 'Оригинальные запчасти', s2: 'Сервисных точек', s3: 'Круглый год', u3: 'дней',
          e0t: 'ТО и ремонт', e0d: 'Плановое ТО и ремонт после ДТП по программе для каждой модели.',
          e1t: 'Оригинальные запчасти', e1d: 'Оригинальные и брендовые запчасти, ходовые позиции в наличии.',
          e2t: 'Помощь на дороге', e2d: 'Круглосуточный отклик, эвакуация и выездной сервис.',
          cta: 'Записаться на сервис'
        },
        tech: {
          title: 'Технология производства',
          lead: 'От стального листа до готового полуприцепа — пять ключевых операций с прослеживаемыми стандартами.',
          steps: [
            { t: 'Лазерная резка с ЧПУ', d: 'Резка целого листа на ЧПУ с чистой кромкой без заусенцев и 3D-разметкой обеспечивает точность сборки балок.', k: 'Точность резки / мм' },
            { t: 'Роботизированная сварка', d: 'Основные швы рамы варятся роботом непрерывно с фиксированными параметрами — меньше разброса, выше усталостная прочность.', k: 'Выход с первого прохода' },
            { t: 'Электростатическое порошковое напыление', d: 'Рама проходит подготовку и сушку, затем порошковое напыление с отверждением при 195–210 °C: равномерное покрытие сварных швов, высокая стойкость к ударам и коррозии.', k: 'Толщина покрытия' },
            { t: 'Полная проверка', d: 'Герметичность, тормоза, электрика и распределение нагрузки проверяются поштучно с фиксацией данных.', k: 'Проверка на выходе' },
            { t: 'Передача техники', d: 'Проверка комплектации и дорожные испытания под клиента; сертификат и документы для внутренних и экспортных партий.', k: 'Годовая мощность / шт.' }
          ]
        },
        cta: {
          title: 'Прицеп, б/у техника или сервис — найдем решение',
          desc: 'Оставьте модель, условия и требования — команда Saijun ответит в течение рабочего дня с рекомендациями и ценой.',
          btn: 'Написать нам'
        },
        contact: {
          telLabel: 'Тел.', telNote: 'Продажи и сервис',
          wxLabel: 'WeChat', wxNote: 'При добавлении укажите "сайт Saijun"',
          waNote: 'Онлайн-сервис для зарубежных клиентов'
        },
        careers: {
          title: 'Карьера',
          lead: 'Saijun расширяет команды разработки, производства и экспорта. Присоединяйтесь, если вам интересна спецтехника.',
          note: 'Льготы: социальное страхование и жилищный фонд, бесплатное питание, общежитие, праздничные выплаты и доплата за переработку. Тел.: 18091975927 (г-н Сюй) или приезжайте (промпарк Ванцзяхэ, район Ванъи, Тунчуань).'
        },
        jobs: [
          { t: 'Сварщик MIG', d: '6 000–12 000 юаней/мес · удостоверение сварщика' },
          { t: 'Оператор производства', d: '4 500–7 000 юаней/мес · сборка / пескоструй / пила / резка' },
          { t: 'Ремонт оборудования', d: 'От 4 000 юаней/мес · 2 места' },
          { t: 'Вахтёр', d: '2 300 юаней/мес · 2 через 1' }
        ],
        fbizTitle: 'Направления',
        fbiz: ['Полуприцеп', 'Тягач', 'Б/у «под ключ»', 'Ремонт и сервис'],
        faboutTitle: 'О нас',
        fabout: ['О компании', 'Новости', '3D-просмотр', 'Производство', 'Карьера']
      }
    },

    kk: {
      title: 'Shaanxi Saijun Special Vehicle Manufacturing Co., Ltd. | Жартылай тіркеме өндірісі',
      aboutPage: { title: 'Saijun туралы · Кәсіпорын профилі | Shaanxi Saijun' },
      brand: 'SAIJUN MOTOR',
      nav: { home: 'Басты бет', about: 'Компания туралы', business: 'Өнімдер', honors: 'Марапаттар', experience: '3D шолу', news: 'Жаңалықтар', contact: 'Байланыс' },
      hero: [
        { en: 'SAIJUN MOTOR', title: 'Әр тасымалға<br />арналған тіркеме', sub: 'Контейнер, сусымалы жүк және борттық жартылай тіркемелерді тапсырыс бойынша әзірлеп, шығарамыз.', cta: 'Компания туралы' },
        { en: 'ӨЗАРА ТИІМДІ ЫНТЫМАҚТАСТЫҚ', title: 'Бірге дамып,<br />бірге жеңеміз', sub: 'Жобалаудан жеткізуге дейін серіктестермен тиімді тасымал шешімдерін құрамыз.', cta: 'Көбірек модельдер' },
        { en: 'АҚЫЛДЫ ӨНДІРІС', title: 'Болашақты<br />көтеретін техника', sub: 'Стандартты технология мен толық сапа бақылауы әр тіркемені сенімді етеді.', cta: 'Иммерсивті тәжірибе' }
      ],
      biz: {
        more: 'Толығырақ',
        items: [
          { title: 'Жартылай тіркеме', desc: 'Контейнерлік, бортты және сусымалы жартылай тіркемелер, тапсырыспен' },
          { title: 'Тартқыш', desc: '4×2 / 6×4 тартқыштар, China VI қозғалтқыштарымен' },
          { title: 'Пайдаланылған техника', desc: 'Бағалау, диагностика, қайта тіркеу, айырбас және несие' },
          { title: 'Жөндеу және сервис', desc: 'ТҚ, түпнұсқа бөлшектер, жолдағы көмек және көшпелі сервис' }
        ]
      },
      about: {
        en: 'БІЗ ТУРАЛЫ', title: 'Shaanxi Saijun Special Vehicle Manufacturing Co., Ltd.',
        text: 'Shaanxi Saijun Special Vehicle Manufacturing Co., Ltd. жартылай тіркемелерді әзірлеу мен өндіруге маманданған: контейнерлік, сусымалы жүк цистерналары, бортты және арнайы көліктер. Тапсырыс бойынша жобалау, стандартты технология және толық сапа бақылауы арқылы ішкі және сыртқы нарыққа сенімді техника ұсынамыз.',
        cta: 'Saijun туралы',
        stats: ['Тіркеме өндірісіндегі жыл', 'Қолжетімді модель', 'Жылдық қуат (дана)']
      },
      news: {
        en: 'ЖАҢАЛЫҚТАР', title: 'Соңғы жаңалықтар', more: 'Барлық жаңалықтар',
        items: ['Жаңа сусымалы жүк цистернасы өндірістен шықты', 'Компания сапа менеджменті жүйесінің аудитінен өтті', 'Контейнерлік жартылай тіркемелер партиясы жеткізілді', 'Шетелдік делегация зауытқа келді'],
        cards: ['Компания жаңалықтары', 'Зауыт көрінісі']
      },
      exp: {
        en: 'ИНТЕРАКТИВТІ ТӘЖІРИБЕ', title: 'Өнімді интерактивті шолу',
        desc: '3D модельді айналдырыңыз және тіркемені құрастыру кезеңдері бойынша бөлшектеп, әр детальді қараңыз.',
        badge3d: 'Интерактивті 3D бөлшектеу', full: 'Толық экран',
        videoTitle: 'Бренд бейнесі', videoSub: 'Корпоративтік бейне',
        videoNote: 'Бейне орны: роликті assets/video/brand.mp4 ішіне қойыңыз.'
      },
      footer: {
        business: 'Өнімдер', about: 'Біз туралы',
        links: ['Компания туралы', 'Жаңалықтар', 'Корпоративтік мәдениет', 'Жұмыс'],
        contact: ['Ұялы телефон', 'WeChat (сол нөмір)', 'WhatsApp'],
        addr: 'Saijun өндірістік базасы, Шэньси провинциясы, Қытай',
        copyright: '© 2026 Shaanxi Saijun Special Vehicle Manufacturing Co., Ltd. Барлық құқықтар қорғалған.',
        icp: 'ICP лицензиясы: XXXXXXXX'
      }
    },

    ky: {
      title: 'Shaanxi Saijun Special Vehicle Manufacturing Co., Ltd. | Жарым чиркегич өндүрүү',
      aboutPage: { title: 'Saijun жөнүндө · Ишкана профили | Shaanxi Saijun' },
      brand: 'SAIJUN MOTOR',
      nav: { home: 'Башкы бет', about: 'Компания жөнүндө', business: 'Продукциялар', honors: 'Сыйлыктар', experience: '3D көрүү', news: 'Жаңылыктар', contact: 'Байланыш' },
      hero: [
        { en: 'SAIJUN MOTOR', title: 'Ар бир ташууга<br />ылайыкталган чиркегич', sub: 'Контейнер, сусымалуу жүк жана борттук жарым чиркегичтерди буйрутма боюнча иштеп чыгабыз.', cta: 'Компания жөнүндө' },
        { en: 'ӨЗ АРА ТИРИМДҮҮ КЫЗМАТТАШТЫК', title: 'Чогуу өнүгүп,<br />чогуу ийгиликке', sub: 'Долбоордон жеткирүүгө чейин өнөктөштөр менен эффективдүү ташуу чечимдерин түзөбүз.', cta: 'Көбүрөөк моделдер' },
        { en: 'АКЫЛДУУ ӨНДҮРҮШ', title: 'Келечекти<br />көтөргөн техника', sub: 'Стандарттык технология жана толук сапат көзөмөлү ар бир чиркегичти ишенимдүү кылат.', cta: 'Иммерсивдик тажрыйба' }
      ],
      biz: {
        more: 'Кененирээк',
        items: [
          { title: 'Жарым чиркегич', desc: 'Контейнердик, борттук жана сусымалуу чиркегичтер, буйрутма менен' },
          { title: 'Тарткыч', desc: '4×2 / 6×4 тарткычтар, China VI кыймылдаткычы менен' },
          { title: 'Колдонуулган унаалар', desc: 'Баалоо, текшерүү, каттоо, алмаштыруу жана насыя' },
          { title: 'Оңдоо жана тейлөө', desc: 'Тейлөө, оригиналдуу тетиктер, жолдо жардам жана көчмө сервис' }
        ]
      },
      about: {
        en: 'БИЗ ЖӨНҮНДӨ', title: 'Shaanxi Saijun Special Vehicle Manufacturing Co., Ltd.',
        text: 'Shaanxi Saijun Special Vehicle Manufacturing Co., Ltd. жарым чиркегичтерди иштеп чыгуу жана өндүрүү боюнча адистешкен: контейнердик, сусымалуу жүк цистерналары, борттук жана атайын унаалар. Буйрутма долбоорлоо, стандарттык технология жана толук сапат көзөмөлү менен ички жана тышкы рынокко ишенимдүү техника сунуштайбыз.',
        cta: 'Saijun жөнүндө',
        stats: ['Чиркегич өндүрүүдөгү жыл', 'Моделдер', 'Жылдык кубаттуулук (даана)']
      },
      news: {
        en: 'ЖАҢЫЛЫКТАР', title: 'Акыркы жаңылыктар', more: 'Бардык жаңылыктар',
        items: ['Жаңы сусымалуу жүк цистернасы өндүрүштөн чыкты', 'Компания сапа менеджмент системасынын аудитинен өттү', 'Контейнердик жарым чиркегичтер партиясы жеткирилди', 'Чет өлкөлүк делегация заводго келди'],
        cards: ['Компания жаңылыктары', 'Завод көрүнүшү']
      },
      exp: {
        en: 'ИНТЕРАКТИВДҮҮ ТАЖРЫЙБА', title: 'Продуктту интерактивдүү көрүү',
        desc: '3D моделди айландырыңыз жана чиркегичти чогултуу этаптары боюнча ажыратып, ар бир деталды караңыз.',
        badge3d: 'Интерактивдүү 3D ажыратуу', full: 'Толук экран',
        videoTitle: 'Бренд тасмасы', videoSub: 'Корпоративдик видео',
        videoNote: 'Видео орду: тасманы assets/video/brand.mp4 ичине салыңыз.'
      },
      footer: {
        business: 'Продукциялар', about: 'Биз жөнүндө',
        links: ['Компания жөнүндө', 'Жаңылыктар', 'Корпоративдик маданият', 'Вакансиялар'],
        contact: ['Уюлдук телефон', 'WeChat (ошол номер)', 'WhatsApp'],
        addr: 'Saijun өндүрүш базасы, Шэньси провинциясы, Кытай',
        copyright: '© 2026 Shaanxi Saijun Special Vehicle Manufacturing Co., Ltd. Бардык укуктар корголгон.',
        icp: 'ICP лицензиясы: XXXXXXXX'
      }
    },

    tg: {
      title: 'Shaanxi Saijun Special Vehicle Manufacturing Co., Ltd. | Истеҳсоли ярмязгир',
      aboutPage: { title: 'Дар бораи Saijun · Профили корхона | Shaanxi Saijun' },
      brand: 'SAIJUN MOTOR',
      nav: { home: 'Асосӣ', about: 'Дар бораи ширкат', business: 'Маҳсулот', honors: 'Ифтихоротҳо', experience: '3D тамошо', news: 'Хабарҳо', contact: 'Тамос' },
      hero: [
        { en: 'SAIJUN MOTOR', title: 'Ярмязгири<br />ба фармоиш', sub: 'Истеҳсоли ярмязгирҳо барои контейнер, борҳои пуфакӣ ва бортик — мувофиқи талаботи шумо.', cta: 'Дар бораи ширкат' },
        { en: 'ҲАМКОРИИ СУДМАНД', title: 'Якҷоя рушд,<br />якҷоя муваффақият', sub: 'Аз лоиҳа то расонидан ҳамроҳи шарикон ҳалли самараноки нақлиётро месозем.', cta: 'Моделҳои бештар' },
        { en: 'ИСТЕҲСОЛИ ЗИРАКОНА', title: 'Ояндаро<br />мебардорем', sub: 'Технологияи стандартӣ ва назорати пурраи сифат ҳар ярмязгирро боэътимод месозад.', cta: 'Таҷрибаи ғарқшуда' }
      ],
      biz: {
        more: 'Бештар',
        items: [
          { title: 'Ярмязгири тӯлонӣ', desc: 'Ярмязгирҳои контейнерӣ, бортик ва борҳои пуфакӣ, ба фармоиш' },
          { title: 'Тартқич', desc: 'Тартқичҳои 4×2 / 6×4 бо муҳаррикҳои China VI' },
          { title: 'Техникаи истифодашуда', desc: 'Баҳо, ташхис, бақайдгирӣ, иваз ва қарз дар як ҷо' },
          { title: 'Таъмир ва хизмат', desc: 'Хизматрасонӣ, қисмҳои аслӣ, кӯмак дар роҳ ва хизмати сайёр' }
        ]
      },
      about: {
        en: 'ДАР БОРАИ МО', title: 'Shaanxi Saijun Special Vehicle Manufacturing Co., Ltd.',
        text: 'Ширкати Shaanxi Saijun Special Vehicle Manufacturing Co., Ltd. ба истеҳсоли ярмязгирҳо тахассус дорад: контейнерӣ, систернаҳои борҳои пуфакӣ, бортик ва махсус. Тарҳрезии фармоишӣ, технологияи стандартӣ ва назорати пурраи сифат техникаи боэътимодро барои бозорҳои дохилӣ ва хориҷӣ таъмин мекунад.',
        cta: 'Дар бораи Saijun',
        stats: ['Сол дар истеҳсоли ярмязгир', 'Моделҳо', 'Қувваи солона (адад)']
      },
      news: {
        en: 'ХАБАРҲО', title: 'Хабарҳои охирин', more: 'Ҳамаи хабарҳо',
        items: ['Модели нави систернаи борҳои пуфакӣ ба истеҳсол баромад', 'Ширкат аудити низоми идоракунии сифатро гузашт', 'Партияи ярмязгирҳои контейнерӣ расонида шуд', 'Ҳайати хориҷӣ ба корхона омад'],
        cards: ['Хабарҳои ширкат', 'Манзараи корхона']
      },
      exp: {
        en: 'ТАҶРИБАИ ИНТЕРАКТИВӢ', title: 'Тамошои интерактивии маҳсулот',
        desc: 'Модели 3D-ро чарх занед ва ярмязгирро аз рӯи марҳилаҳои васл ҷудо карда, ҳар як ҷузъро бинед.',
        badge3d: 'Ҷудокунии интерактивии 3D', full: 'Тамоми экран',
        videoTitle: 'Филми бренд', videoSub: 'Видеои корпоративӣ',
        videoNote: 'Ҷойи видео: филмро ба assets/video/brand.mp4 гузоред.'
      },
      footer: {
        business: 'Маҳсулот', about: 'Дар бораи мо',
        links: ['Дар бораи ширкат', 'Хабарҳо', 'Фарҳанг', 'Кор'],
        contact: ['Мобилӣ', 'WeChat (ҳамон рақам)', 'WhatsApp'],
        addr: 'Пойгоҳи истеҳсолии Saijun, вилояти Шэньси, Чин',
        copyright: '© 2026 Shaanxi Saijun Special Vehicle Manufacturing Co., Ltd. Ҳамаи ҳуқуқҳо ҳифз шудаанд.',
        icp: 'Литсензияи ICP: XXXXXXXX'
      }
    },

    tk: {
      title: 'Shaanxi Saijun Special Vehicle Manufacturing Co., Ltd. | Ýarym tirkeg önümçiligi',
      aboutPage: { title: 'Saijun barada · Kärhana profili | Shaanxi Saijun' },
      brand: 'SAIJUN MOTOR',
      nav: { home: 'Baş sahypa', about: 'Kompaniýa barada', business: 'Önümler', honors: 'Hormatlar', experience: '3D görnüş', news: 'Täzelikler', contact: 'Habarlaşmak' },
      hero: [
        { en: 'SAIJUN MOTOR', title: 'Her ýol üçin<br />ýörite tirkeg', sub: 'Konteýner, poroşok ýük we bordýer ýarym tirkeglerini sargyt boýunça işläp öndürýäris.', cta: 'Kompaniýa barada' },
        { en: 'ÖZARA PEÝDALY HYŽMATDAŞLYK', title: 'Bile ösüp,<br />bile üstün çykýarys', sub: 'Taslamadan eltip bermäge çenli hyzmatdaşlar bilen netijeli ulag çözgütlerini döredýäris.', cta: 'Has köp modeller' },
        { en: 'AKYLLY ÖNÜMÇILIK', title: 'Geljeği<br />göterýän tehnika', sub: 'Standart tehnologiýa we doly hilli gözegçilik her tirkegi ygtybarly edýär.', cta: 'Immersiv tejribe' }
      ],
      biz: {
        more: 'Giňişleýin',
        items: [
          { title: 'Ýarym tirkeme', desc: 'Konteýner, bordýer we poroşok ýarym tirkegeleri, sargyt boýunça' },
          { title: 'Trok', desc: '4×2 / 6×4 troklar, China VI hereketlendirijileri bilen' },
          { title: 'Ulanylan ulaglar', desc: 'Bahalandyryş, barlag, hasaba almak, çalyşmak we maliýeleşdirmek' },
          { title: 'Bejeriş we hyzmat', desc: 'Tehniki hyzmat, özboluşly ätiýaçlyk şaýlar, ýolda kömek we göçme hyzmat' }
        ]
      },
      about: {
        en: 'BIZ BARADA', title: 'Shaanxi Saijun Special Vehicle Manufacturing Co., Ltd.',
        text: 'Shaanxi Saijun Special Vehicle Manufacturing Co., Ltd. ýarym tirkegleri işläp öndürmäge ýöriteleşýär: konteýner, poroşok ýük sisternalary, bordýer we ýörite ulaglar. Sargyt boýunça taslama, standart tehnologiýa we doly hilli gözegçilik bilen içerki we daşarky bazarlara ygtybarly tehnika hödürleýäris.',
        cta: 'Saijun barada',
        stats: ['Tirkeg önümçiliginde ýyl', 'Modeller', 'Ýyllyk kuwwat (sany)']
      },
      news: {
        en: 'TÄZELIKLER', title: 'Iň soňky täzelikler', more: 'Ähli täzelikler',
        items: ['Täze poroşok ýük sisternasy önümçilikden çykdy', 'Kompaniýa hil dolandyryş ulgamynyň auditinden geçdi', 'Konteýner ýarym tirkegleriniň topary tabsyryldy', 'Daşary ýurt wekiliýeti zawoda geldi'],
        cards: ['Kompaniýa täzelikleri', 'Zawod görnüşi']
      },
      exp: {
        en: 'INTERAKTIW TEJRIBE', title: 'Önümi interaktiw görüş',
        desc: '3D modeli aýlaň we tirkegi ýygnama basgançaklary boýunça bölüp, her bir bölegi görüň.',
        badge3d: 'Interaktiw 3D bölme', full: 'Doly ekran',
        videoTitle: 'Brend filmi', videoSub: 'Korporatiw wideo',
        videoNote: 'Wideo ýeri: filmi assets/video/brand.mp4 içine goýuň.'
      },
      footer: {
        business: 'Önümler', about: 'Biz barada',
        links: ['Kompaniýa barada', 'Täzelikler', 'Korporatiw medeniýet', 'Işe arz'],
        contact: ['Jübi telefon', 'WeChat (şol belgi)', 'WhatsApp'],
        addr: 'Saijun önümçilik bazasy, Şenýsi welaýaty, Hytaý',
        copyright: '© 2026 Shaanxi Saijun Special Vehicle Manufacturing Co., Ltd. Ähli hukuklar goralan.',
        icp: 'ICP yglanlygy: XXXXXXXX'
      }
    },

    uz: {
      title: 'Shaanxi Saijun Special Vehicle Manufacturing Co., Ltd. | Yarim tirkama ishlab chiqarish',
      aboutPage: { title: 'Saijun haqida · Korxona profili | Shaanxi Saijun' },
      brand: 'SAIJUN MOTOR',
      nav: { home: 'Bosh sahifa', about: 'Kompaniya haqida', business: 'Mahsulotlar', honors: 'Mukofotlar', experience: "3D ko'rish", news: 'Yangiliklar', contact: 'Aloqa' },
      hero: [
        { en: 'SAIJUN MOTOR', title: "Har bir yo'l uchun<br />tirkama", sub: 'Konteyner, kukunli yuk va bort tirkamalarini buyurtma asosida ishlab chiqaramiz.', cta: 'Kompaniya haqida' },
        { en: 'OZARO MANFAATLI HAMKORLIK', title: 'Birga rivojlanib,<br />birga yutamiz', sub: 'Loyihadan yetkazib berishgacha hamkorlar bilan samarali transport yechimlarini yaratamiz.', cta: "Ko'proq modellar" },
        { en: 'AQLLI ISHLAB CHIQARISH', title: 'Kelajakni<br />kotargan texnika', sub: "Standart texnologiya va to'liq sifat nazorati har bir tirkamani ishonchli qiladi.", cta: 'Immersiv tajriba' }
      ],
      biz: {
        more: 'Batafsil',
        items: [
          { title: 'Yarim tirkama', desc: "Konteyner, bort va kukunli yuk tirkamalari, buyurtma asosida" },
          { title: 'Tortqich', desc: '4×2 / 6×4 tortqichlar, China VI dvigatellari bilan' },
          { title: 'Ishlatilgan transport', desc: "Baholash, tekshiruv, rasmiylashtirish, almashtirish va moliyalashtirish" },
          { title: "Ta'mirlash va servis", desc: "Texnik xizmat, original ehtiyot qismlar, yo'lda yordam va sayyor xizmat" }
        ]
      },
      about: {
        en: 'BIZ HAQIMIZDA', title: 'Shaanxi Saijun Special Vehicle Manufacturing Co., Ltd.',
        text: "Shaanxi Saijun Special Vehicle Manufacturing Co., Ltd. yarim tirkamalar ishlab chiqish va ishlab chiqarishga ixtisoslashgan: konteyner, kukunli yuk sisternalari, bort va maxsus avtomobillar. Buyurtma asosidagi loyiha, standart texnologiya va to'liq sifat nazorati bilan ichki va tashqi bozorlarga ishonchli texnika yetkazib beramiz.",
        cta: 'Saijun haqida',
        stats: ['Tirkama ishlab chiqarishdagi yil', 'Modellar', "Yillik quvvat (dona)"]
      },
      news: {
        en: 'YANGILIKLAR', title: "So'nggi yangiliklar", more: 'Barcha yangiliklar',
        items: ['Yangi kukunli yuk sisternasi ishlab chiqarishdan chiqdi', "Kompaniya sifat menejmenti tizimi auditidan o'tdi", 'Konteyner tirkamalari partiyasi yetkazib berildi', 'Xorijiy delegatsiya zavodga tashrif buyurdi'],
        cards: ['Kompaniya yangiliklari', 'Zavod manzarasi']
      },
      exp: {
        en: 'INTERAKTIV TAJRIBA', title: "Mahsulotni interaktiv ko'rish",
        desc: "3D modelni aylantiring va tirkamani yig'ish bosqichlari bo'yicha ajratib, har bir detalni ko'ring.",
        badge3d: 'Interaktiv 3D ajratish', full: "To'liq ekran",
        videoTitle: 'Brend filmi', videoSub: 'Korporativ video',
        videoNote: 'Video joyi: filmni assets/video/brand.mp4 ichiga joylashtiring.'
      },
      footer: {
        business: 'Mahsulotlar', about: 'Biz haqimizda',
        links: ['Kompaniya haqida', 'Yangiliklar', 'Korporativ madaniyat', 'Ish'],
        contact: ['Mobil telefon', 'WeChat (shu raqam)', 'WhatsApp'],
        addr: "Saijun ishlab chiqarish bazasi, Shensi provinsiyasi, Xitoy",
        copyright: '© 2026 Shaanxi Saijun Special Vehicle Manufacturing Co., Ltd. Barcha huquqlar himoyalangan.',
        icp: 'ICP litsenziyasi: XXXXXXXX'
      }
    }
  };

  var STORAGE_KEY = 'qf_lang';

  function resolve(obj, path) {
    var parts = path.split('.');
    var cur = obj;
    for (var i = 0; i < parts.length; i++) {
      if (cur == null) return undefined;
      cur = cur[parts[i]];
    }
    return cur;
  }

  // 兜底链：请求语种 → ru → en → zh，保证小语种不出现中文残留
  function resolveIn(code, path) {
    var chain = [code];
    if (code !== 'ru') chain.push('ru');
    if (code !== 'en') chain.push('en');
    chain.push('zh');
    for (var i = 0; i < chain.length; i++) {
      var val = resolve(DICT[chain[i]] || {}, path);
      if (val !== undefined && val !== null && val !== '') return val;
    }
    return undefined;
  }

  var currentLang = 'zh';

  function broadcast(code) {
    var frames = document.querySelectorAll('iframe');
    Array.prototype.forEach.call(frames, function (f) {
      try { f.contentWindow.postMessage({ type: 'qf:lang', lang: code }, '*'); } catch (e) {}
    });
  }

  function detectLang() {
    var fromUrl = new URLSearchParams(location.search).get('lang');
    var candidates = [fromUrl, localStorage.getItem(STORAGE_KEY), (navigator.language || '').slice(0, 2)];
    for (var i = 0; i < candidates.length; i++) {
      var c = candidates[i];
      if (c && DICT[c]) return c;
    }
    return 'zh';
  }

  function apply(code) {
    currentLang = DICT[code] ? code : 'zh';
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var val = resolveIn(currentLang, el.getAttribute('data-i18n'));
      if (typeof val === 'string') el.innerHTML = val;
    });

    var titleKey = document.documentElement.getAttribute('data-i18n-title') || 'title';
    var titleVal = resolveIn(currentLang, titleKey);
    if (typeof titleVal === 'string') document.title = titleVal;
    document.documentElement.lang = currentLang === 'zh' ? 'zh-CN' : currentLang;

    var label = document.getElementById('langLabel');
    if (label) {
      var item = LANGS.filter(function (l) { return l.code === currentLang; })[0];
      label.textContent = item ? item.label : currentLang.toUpperCase();
    }
    document.querySelectorAll('#langMenu [data-lang]').forEach(function (a) {
      a.classList.toggle('cur', a.getAttribute('data-lang') === currentLang);
    });

    localStorage.setItem(STORAGE_KEY, currentLang);
    broadcast(currentLang);
    document.dispatchEvent(new CustomEvent('qf:lang', { detail: currentLang }));
  }

  function buildMenu() {
    var menu = document.getElementById('langMenu');
    if (!menu || menu.childElementCount) return;
    LANGS.forEach(function (l) {
      var a = document.createElement('a');
      a.href = 'javascript:;';
      a.setAttribute('data-lang', l.code);
      a.setAttribute('role', 'option');
      a.innerHTML = '<span>' + l.label + '</span><em>' + l.short + '</em>';
      a.addEventListener('click', function () {
        apply(l.code);
        document.getElementById('langBox').classList.remove('open');
      });
      menu.appendChild(a);
    });
  }

  var current = detectLang();
  buildMenu();
  apply(current);

  var box = document.getElementById('langBox');
  var btn = document.getElementById('langBtn');
  if (btn) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = box.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('click', function (e) {
      if (!box.contains(e.target)) {
        box.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  window.addEventListener('load', function () { broadcast(currentLang); });
  window.addEventListener('message', function (e) {
    if (e.data && e.data.type === 'qf:getLang') {
      try { e.source.postMessage({ type: 'qf:lang', lang: currentLang }, '*'); } catch (err) {}
    }
  });

  window.QF_setLang = apply;
  window.QF_t = function (key) { return resolveIn(currentLang, key); };
})();
