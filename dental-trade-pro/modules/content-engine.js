// 牙贸通 - AI内容引擎模块
const ContentEngine = {
  init() {
    // 初始化内容生成面板
  },

  async generate(productType, language, contentType, features) {
    const productInfo = DentalKnowledge.productTypes[productType];
    const multiLang = DentalKnowledge.multiLang[language] || {};

    // 模拟AI生成延迟
    await new Promise(resolve => setTimeout(resolve, 800));

    const results = {};

    if (contentType === 'title' || contentType === 'full') {
      results.title = this.generateTitle(productInfo, language, features);
    }
    if (contentType === 'description' || contentType === 'full') {
      results.description = this.generateDescription(productInfo, language, features);
    }
    if (contentType === 'keywords' || contentType === 'full') {
      results.keywords = this.generateKeywords(productInfo, language);
    }

    return results;
  },

  generateTitle(productInfo, lang, features) {
    const en = productInfo?.en || 'Dental Equipment';
    
    if (lang === 'en') {
      const templates = [
        `CE Certified ${en} | Stainless Steel | ${features || 'Dental Clinic Laboratory'}`,
        `High Quality ${en} with ${features || 'Dust Collector & LED Light'} for Dental Lab`,
        `${en} ${features || 'Professional Dental Workbench'} CE FDA Approved Manufacturer`,
        `Factory Direct ${en} | ${features || 'Dental Equipment'} | Competitive Price Free Shipping`
      ];
      return templates[Math.floor(Math.random() * templates.length)];
    }

    // 多语种标题
    const multiLangTitles = {
      es: `Mesa de Laboratorio Dental Certificada CE | ${features || 'Acero Inoxidable'} | Envío Gratis`,
      ar: `طاولة مختبر أسنان معتمدة CE | ${features || 'فولاذ مقاوم للصدأ'} | شحن مجاني`,
      pt: `Bancada de Laboratório Dentário Certificada CE | ${features || 'Aço Inoxidável'} | Frete Grátis`,
      fr: `Table de Laboratoire Dentaire Certifiée CE | ${features || 'Acier Inoxydable'} | Livraison Gratuite`
    };

    return multiLangTitles[lang] || templates[0];
  },

  generateDescription(productInfo, lang, features) {
    const en = productInfo?.en || 'dental equipment';
    const keyFeatures = productInfo?.keyFeatures || ['High quality', 'Durable', 'Professional'];

    if (lang === 'en') {
      return `<p><strong>Professional ${en}</strong> designed for dental laboratories and clinics. ${
        features ? `Featuring ${features}. ` : ''
      }Manufactured with premium materials to ensure durability and reliability.</p>
<p><strong>Key Features:</strong></p>
<ul>
  ${keyFeatures.map(f => `<li>${f}</li>`).join('\n  ')}
</ul>
<p><strong>Certifications:</strong> CE, ISO 13485, FDA Registered</p>
<p><strong>Warranty:</strong> 2 Years | <strong>After-Sales Service:</strong> Online Technical Support</p>
<p>Contact us for wholesale pricing and customization options. We ship worldwide!</p>`;
    }

    // 多语种描述（简化）
    const multiLangDesc = {
      es: `<p><strong>${en} profesional</strong> diseñado para laboratorios y clínicas dentales. Fabricado con materiales de primera calidad. Certificaciones CE, ISO 13485. Garantía de 2 años. Contáctenos para precios al por mayor.</p>`,
      ar: `<p><strong>${en} احترافي</strong> مصمم لمختبرات وعيادات الأسنان. مصنوع من مواد عالية الجودة. شهادات CE و ISO 13485. ضمان لمدة عامين. اتصل بنا للحصول على أسعار الجملة.</p>`,
      pt: `<p><strong>${en} profissional</strong> projetado para laboratórios e clínicas odontológicas. Fabricado com materiais de alta qualidade. Certificações CE, ISO 13485. Garantia de 2 anos. Entre em contato para preços de atacado.</p>`,
      fr: `<p><strong>${en} professionnel</strong> conçu pour les laboratoires et cliniques dentaires. Fabriqué avec des matériaux de qualité supérieure. Certifications CE, ISO 13485. Garantie 2 ans. Contactez-nous pour les prix de gros.</p>`
    };

    return multiLangDesc[lang] || this.generateDescription(productInfo, 'en', features);
  },

  generateKeywords(productInfo, lang) {
    const baseKeywords = DentalKnowledge.dentalKeywords.slice(0, 15);
    const productName = productInfo?.en?.toLowerCase() || '';
    
    const relevant = baseKeywords.filter(k => 
      k.includes(productName.split(' ')[0]) || 
      productName.includes(k.split(' ')[0])
    );

    if (lang !== 'en') {
      const translated = relevant.map(k => {
        const multiLang = DentalKnowledge.multiLang[lang];
        return multiLang?.[k] || k;
      });
      return [...new Set([...relevant, ...translated])];
    }

    return [...new Set(relevant)];
  },

  renderResult(result) {
    const container = document.getElementById('content-result');
    if (!result || Object.keys(result).length === 0) {
      container.innerHTML = '';
      return;
    }

    container.innerHTML = Object.entries(result).map(([key, value]) => `
      <div class="content-card">
        <h4>${key === 'title' ? '产品标题' : key === 'description' ? '产品描述' : '关键词列表'}</h4>
        <div class="generated-text">${key === 'keywords' ? 
          (Array.isArray(value) ? value.join(', ') : value) : value
        }</div>
        <button class="copy-btn" onclick="Utils.copyToClipboard(\`${value.toString().replace(/`/g, '\\`').replace(/\$/g, '\\$')}\`).then(() => app.showToast('已复制', 'success'))">复制内容</button>
      </div>
    `).join('');
  }
};
