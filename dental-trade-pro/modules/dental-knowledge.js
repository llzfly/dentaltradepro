// 牙贸通 - 牙科行业知识图谱
// 垂直领域词库，多语种支持，行业专业知识

const DentalKnowledge = {
  // 牙科设备产品类型
  productTypes: {
    dental_lab_bench: {
      name: '牙科技工桌',
      en: 'Dental Lab Bench / Dental Workbench',
      category: 'Dental Laboratory Equipment',
      hsCode: '9018.49',
      keyFeatures: ['不锈钢台面', '吸尘系统', 'LED照明', '多抽屉', '防静电'],
      targetMarkets: ['eu', 'us', 'me', 'sea']
    },
    dental_handpiece: {
      name: '牙钻机/牙科手机',
      en: 'Dental Handpiece / Dental Drill',
      category: 'Dental Handpieces & Instruments',
      hsCode: '9018.41',
      keyFeatures: ['高速/低速', '光纤', '静音', '可灭菌', '扭矩'],
      targetMarkets: ['eu', 'us', 'sea', 'me']
    },
    dental_chair: {
      name: '牙科治疗椅',
      en: 'Dental Chair / Dental Unit',
      category: 'Dental Chairs & Units',
      hsCode: '9018.49',
      keyFeatures: ['电动调节', '记忆位', 'LED手术灯', '痰盂', '助手单元'],
      targetMarkets: ['me', 'sea', 'eu']
    },
    dental_autoclave: {
      name: '灭菌器',
      en: 'Dental Autoclave / Sterilizer',
      category: 'Dental Sterilization Equipment',
      hsCode: '8419.20',
      keyFeatures: ['B级灭菌', '真空干燥', '打印机', '大容量'],
      targetMarkets: ['eu', 'us', 'me']
    },
    dental_xray: {
      name: '牙科X光机',
      en: 'Dental X-Ray Unit',
      category: 'Dental Imaging Equipment',
      hsCode: '9022.14',
      keyFeatures: ['数字传感器', '低辐射', '壁挂/移动'],
      targetMarkets: ['eu', 'us', 'sea']
    },
    dental_implant: {
      name: '种植体',
      en: 'Dental Implant',
      category: 'Dental Implants & Prosthetics',
      hsCode: '9021.29',
      keyFeatures: ['钛合金', '亲水表面', '多种规格'],
      targetMarkets: ['eu', 'us', 'me']
    }
  },

  // 牙科行业专属关键词（英语）
  dentalKeywords: [
    // 设备类
    'dental lab bench', 'dental workbench', 'dental technician table',
    'dental handpiece', 'high speed handpiece', 'low speed handpiece',
    'dental drill', 'dental micromotor', 'electric handpiece',
    'dental autoclave', 'steam sterilizer', 'dental sterilizer',
    'dental chair', 'dental unit', 'dental treatment chair',
    'dental x ray', 'dental imaging', 'dental scanner',
    'dental implant', 'dental implant system', 'titanium implant',
    'dental curing light', 'dental scaler', 'ultrasonic scaler',
    'dental suction unit', 'dental compressor', 'oil free compressor',
    // 材料类
    'dental zirconia', 'dental PMMA', 'dental wax',
    'dental plaster', 'dental stone', 'dental investment',
    // 认证/合规词
    'ce certified dental', 'fda approved dental', 'iso 13485 dental',
    'medical device dental', 'dental clinic equipment',
  ],

  // 多语种关键词映射
  multiLang: {
    es: {
      'dental lab bench': 'mesa de laboratorio dental',
      'dental handpiece': 'pieza de mano dental',
      'dental autoclave': 'autoclave dental',
      'dental chair': 'sillón dental',
      'dental implant': 'implante dental'
    },
    ar: {
      'dental lab bench': 'طاولة مختبر الأسنان',
      'dental handpiece': 'قبضة الأسنان',
      'dental autoclave': 'معقم الأسنان',
      'dental chair': 'كرسي طبيب الأسنان',
      'dental implant': 'زراعة الأسنان'
    },
    pt: {
      'dental lab bench': 'bancada de laboratório dentário',
      'dental handpiece': 'peça de mão odontológica',
      'dental autoclave': 'autoclave odontológica',
      'dental chair': 'cadeira odontológica',
      'dental implant': 'implante dentário'
    },
    fr: {
      'dental lab bench': 'table de laboratoire dentaire',
      'dental handpiece': 'pièce à main dentaire',
      'dental autoclave': 'autoclave dentaire',
      'dental chair': 'fauteuil dentaire',
      'dental implant': 'implant dentaire'
    }
  },

  // 目标市场合规信息
  compliance: {
    us: {
      market: '美国',
      regulator: 'FDA (Food and Drug Administration)',
      class: 'Class I / II Medical Device',
      requirements: [
        'FDA 510(k) 注册或豁免',
        '产品列名 (Device Listing)',
        '企业注册 (Establishment Registration)',
        '符合 FDA 21 CFR Part 820 质量体系',
        'UDI 唯一设备标识',
        '英语标签和说明书'
      ],
      tariff: '牙科设备关税约 0-4.5%',
      leadTime: '注册周期 3-12个月'
    },
    eu: {
      market: '欧盟',
      regulator: 'CE / MDR (Medical Device Regulation 2017/745)',
      class: 'Class I / IIa Medical Device',
      requirements: [
        'CE 标志',
        '符合 MDR 2017/745 法规',
        'ISO 13485 质量管理体系',
        '技术文档 (Technical Documentation)',
        '临床评估报告 (CER)',
        'UDI + EUDAMED 注册',
        '欧代 (EC REP) 指定',
        '多语言 IFU 说明书'
      ],
      tariff: '牙科设备关税 0%',
      leadTime: 'CE认证周期 3-8个月'
    },
    sa: {
      market: '沙特阿拉伯',
      regulator: 'SFDA (Saudi Food and Drug Authority)',
      class: 'Medical Device',
      requirements: [
        'SFDA 医疗器械注册',
        'CE 或 FDA 认证优先接受',
        'ISO 13485 证书',
        '阿拉伯语标签和 IFU',
        '当地授权代表',
        '产品自由销售证明 (CFS)'
      ],
      tariff: '牙科设备关税约 5%',
      leadTime: '注册周期 2-6个月'
    },
    br: {
      market: '巴西',
      regulator: 'ANVISA',
      class: 'Class I / II Medical Device',
      requirements: [
        'ANVISA 注册 (Cadastro/Registro)',
        '巴西注册持有人 (BRH)',
        'INMETRO 认证（如适用）',
        '葡萄牙语标签和说明书',
        'GMP 符合巴西标准'
      ],
      tariff: '牙科设备关税约 14-18%',
      leadTime: '注册周期 6-18个月'
    },
    jp: {
      market: '日本',
      regulator: 'PMDA (Pharmaceuticals and Medical Devices Agency)',
      class: 'Class I / II Medical Device',
      requirements: [
        'PMDA 医疗器械注册',
        'MAH (Marketing Authorization Holder)',
        '日语标签和说明书',
        'JIS 标准合规',
        '质量管理体系 QMS'
      ],
      tariff: '牙科设备关税 0%',
      leadTime: '注册周期 4-12个月'
    },
    au: {
      market: '澳大利亚',
      regulator: 'TGA (Therapeutic Goods Administration)',
      class: 'Class I / IIa Medical Device',
      requirements: [
        'TGA ARTG 注册',
        '赞助商 (Sponsor) 指定',
        '符合澳大利亚医疗器械法规',
        '英语标签和说明书',
        'ISO 13485 证书优先'
      ],
      tariff: '牙科设备关税 0-5%',
      leadTime: '注册周期 2-6个月'
    }
  },

  // 市场洞察数据（模拟）
  marketInsights: {
    us: { demand: '高', growth: '+8%', seasonality: 'Q1/Q3高', competitiveIndex: 72 },
    eu: { demand: '高', growth: '+6%', seasonality: 'Q2/Q4高', competitiveIndex: 68 },
    sea: { demand: '快速增长', growth: '+15%', seasonality: '全年稳定', competitiveIndex: 45 },
    me: { demand: '快速增长', growth: '+12%', seasonality: 'Q1/Q4高', competitiveIndex: 50 },
    sa: { demand: '高', growth: '+10%', seasonality: 'Q1高', competitiveIndex: 55 },
    br: { demand: '中高', growth: '+9%', seasonality: 'Q3高', competitiveIndex: 48 }
  }
};
