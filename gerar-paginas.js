// Regenera o site a partir de:
//   - dados/softwares.json   (lista base do catálogo — fonte da verdade)
//   - dados/detalhes.json    (informações pesquisadas nas páginas oficiais)
// Saídas: softwares/*.html e dados/catalogo.js (usado pelo index.html no navegador)
// Uso: node gerar-paginas.js
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const DIR = path.join(ROOT, 'softwares');

const catalogo = JSON.parse(fs.readFileSync(path.join(ROOT, 'dados', 'softwares.json'), 'utf8'));
const softwares = catalogo.softwares;
const detalhes = JSON.parse(fs.readFileSync(path.join(ROOT, 'dados', 'detalhes.json'), 'utf8'));

const AREA = {
    'quimica-quantica': 'Química Quântica',
    'dft-solidos': 'DFT e Sólidos',
    'dinamica-molecular': 'Dinâmica Molecular',
    'quimioinformatica': 'Quimioinformática',
    'bioquimica': 'Bioquímica / Proteínas',
    'visualizacao': 'Visualização Molecular',
    'docking': 'Docking e Descoberta de Fármacos',
    'bases-dados': 'Bases de Dados e Portais'
};
const PRICE = {
    free: 'Gratuito / Open Source',
    academic: 'Grátis Acadêmico / Pago Comercial',
    paid: 'Pago / Comercial',
    freemium: 'Freemium'
};
const APP = {
    desktop: 'Desktop',
    hpc: 'HPC / Supercomputadores',
    web: 'Web / Nuvem',
    cli: 'CLI / Linha de Comando',
    python: 'Python / Biblioteca'
};
const LINK_LABELS = {
    site: '🔗 Site Oficial',
    download: '⬇️ Download / Instalação',
    documentacao: '📖 Documentação',
    tutorial: '🎓 Tutoriais',
    suporte: '💬 Suporte / Comunidade',
    codigo: '🧩 Código-fonte',
    publicacao: '📄 Publicação / Citação'
};

const createSlug = (name) => name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const esc = (v) => String(v)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const CSS = `
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Segoe UI', sans-serif; background: #ffffff; color: #1a2a6c; min-height: 100vh; }
        header { background: linear-gradient(135deg, #1a2a6c 0%, #3b5998 100%); color: white; padding: 2rem 0; text-align: center; }
        header h1 { font-size: 2.5rem; margin-bottom: 0.5rem; }
        header h1 a { color: inherit; text-decoration: none; border-bottom: 2px solid transparent; transition: opacity 0.2s, border-color 0.2s; }
        header h1 a:hover { opacity: 0.85; border-bottom-color: rgba(255,255,255,0.7); }
        header h1 a:focus-visible { outline: 3px solid #ffd54f; outline-offset: 4px; border-radius: 4px; }
        header p { font-size: 1.1rem; opacity: 0.9; }
        .container { max-width: 1000px; margin: 0 auto; padding: 2rem; }
        .nav-back { margin-bottom: 2rem; text-align: center; }
        .nav-back a { color: #1a2a6c; text-decoration: none; font-weight: 600; display: inline-flex; align-items: center; gap: 0.5rem; }
        .nav-back a:hover { text-decoration: underline; }
        .software-detail { background: white; border-radius: 12px; box-shadow: 0 4px 15px rgba(0,0,0,0.1); overflow: hidden; }
        .detail-header { padding: 2rem; background: linear-gradient(135deg, #f0f4ff 0%, #e9ecef 100%); border-bottom: 1px solid #eee; }
        .detail-header h2 { font-size: 2rem; color: #1a2a6c; margin-bottom: 0.5rem; }
        .detail-subtitle { color: #666; font-size: 1rem; margin-bottom: 1rem; }
        .detail-meta { display: flex; gap: 0.5rem; flex-wrap: wrap; }
        .badge { padding: 0.35rem 0.85rem; border-radius: 20px; font-size: 0.7rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.3px; }
        .badge-area { background: #e3f2fd; color: #1565c0; border: 1px solid #bbdefb; }
        .badge-applicability { background: #e3f2fd; color: #1565c0; border: 1px solid #bbdefb; }
        .badge-price { background: #e8f5e9; color: #2e7d32; border: 1px solid #c8e6c9; }
        .price-free { background: #bbdefb; color: #0d47a1; border: 1px solid #90caf9; }
        .price-academic { background: #e3f2fd; color: #1565c0; border: 1px solid #bbdefb; }
        .price-paid { background: #bbdefb; color: #1a2a6c; border: 1px solid #90caf9; }
        .price-freemium { background: #bbdefb; color: #0d47a1; border: 1px solid #90caf9; }
        .app-desktop { background: #e3f2fd; color: #1565c0; border: 1px solid #bbdefb; }
        .app-hpc { background: #e3f2fd; color: #1a2a6c; border: 1px solid #bbdefb; }
        .app-web { background: #e3f2fd; color: #1565c0; border: 1px solid #bbdefb; }
        .app-cli { background: #e3f2fd; color: #1565c0; border: 1px solid #bbdefb; }
        .app-python { background: #e3f2fd; color: #1a2a6c; border: 1px solid #bbdefb; }
        .detail-body { padding: 2rem; }
        .info-section { margin-bottom: 2rem; }
        .info-section:last-child { margin-bottom: 0; }
        .info-section h3 { color: #1a2a6c; margin-bottom: 1rem; font-size: 1.2rem; border-bottom: 2px solid #1a2a6c; padding-bottom: 0.3rem; display: inline-block; }
        .info-section p { color: #555; font-size: 1rem; line-height: 1.7; }
        .grid-info { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1rem; margin-bottom: 2rem; }
        .info-card { background: #f0f4ff; padding: 1.25rem; border-radius: 8px; border-left: 4px solid #1a2a6c; }
        .info-card h4 { color: #1a2a6c; font-size: 0.85rem; text-transform: uppercase; margin-bottom: 0.5rem; letter-spacing: 0.5px; }
        .info-card p { color: #555; font-size: 0.95rem; margin: 0; line-height: 1.5; }
        .recursos { list-style: none; display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 0.6rem 1.5rem; }
        .recursos li { color: #555; font-size: 0.95rem; padding-left: 1.4rem; position: relative; line-height: 1.5; }
        .recursos li::before { content: '✓'; position: absolute; left: 0; color: #1a2a6c; font-weight: 700; }
        .tags { display: flex; gap: 0.5rem; flex-wrap: wrap; }
        .tag { font-size: 0.75rem; padding: 0.25rem 0.65rem; background: #e9ecef; border-radius: 6px; color: #555; font-weight: 500; }
        .links-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1rem; }
        .link-card { display: flex; align-items: center; gap: 0.75rem; background: #f0f4ff; border: 1px solid #e9ecef; border-radius: 8px; padding: 1rem; text-decoration: none; color: #1a2a6c; font-weight: 600; font-size: 0.95rem; transition: all 0.2s; }
        .link-card:hover { background: #1a2a6c; color: white; transform: translateY(-2px); box-shadow: 0 4px 12px rgba(26,42,108,0.25); }
        .link-card span.domain { display: block; font-weight: 400; font-size: 0.8rem; opacity: 0.75; }
        .citacao { background: #f0f4ff; border-left: 4px solid #1a2a6c; border-radius: 8px; padding: 1.25rem; }
        .citacao p { font-size: 0.95rem; }
        .citacao a { color: #1a2a6c; font-weight: 600; }
        .aviso { margin-top: 1.5rem; font-size: 0.85rem; color: #777; background: #f0f4ff; border: 1px solid #e1e8ff; border-radius: 8px; padding: 0.9rem 1.1rem; }
        .website-link { display: inline-flex; align-items: center; gap: 0.5rem; background: #1a2a6c; color: white; padding: 0.8rem 1.5rem; border-radius: 6px; text-decoration: none; font-weight: 600; transition: background 0.2s; }
        .website-link:hover { background: #1a2a6c; }
        html[lang="en"] .tr-pt { display: none; }
        html:not([lang="en"]) .tr-en { display: none; }
        @media (max-width: 768px) { .container { padding: 1rem; } header h1 { font-size: 1.8rem; } .detail-body { padding: 1.25rem; } .recursos { grid-template-columns: 1fr; } }
        .site-footer { width: 100%; margin: 0 auto; padding: 0 clamp(1rem, 2.5vw, 3rem) 2.5rem; display: flex; flex-direction: column; align-items: center; gap: 0.5rem; font-size: 0.85rem; color: #1a2a6c; text-align: center; }`;

function domainOf(url) {
    return url.replace(/^https?:\/\//, '').replace(/^www\./, '').split('/')[0];
}

function buildLinks(detalhe, fallbackSite) {
    const links = detalhe ? detalhe.links : null;
    const itens = links
        ? Object.entries(links).filter(([, url]) => url)
        : [['site', fallbackSite]];
    if (links && !links.site) itens.unshift(['site', fallbackSite]);

    const vistos = new Set();
    return itens.filter(([, url]) => {
        const chave = url.replace(/\/$/, '');
        if (vistos.has(chave)) return false;
        vistos.add(chave);
        return true;
    }).map(([tipo, url]) => `
                    <a class="link-card" href="${esc(url)}" target="_blank" rel="noopener noreferrer">
                        <span${LINK_LABELS[tipo] ? ` data-i18n-text="detalhe.link.${tipo}"` : ''}>${esc(LINK_LABELS[tipo] || tipo)}</span>
                        <span class="domain">${esc(domainOf(url))}</span>
                    </a>`).join('');
}

// Emite o par bilíngue de um elemento: sem tradução, um só elemento em português.
// A escolha de idioma é feita por CSS a partir de <html lang>, então o conteúdo
// funciona mesmo sem JavaScript; o i18n.js apenas troca o atributo lang.
function bil(tag, classes, pt, en) {
    const abrir = (extra) => {
        const c = [classes, extra].filter(Boolean).join(' ');
        return `<${tag}${c ? ` class="${c}"` : ''}`;
    };
    if (!en || en === pt) return `${abrir('')}>${pt}</${tag}>`;
    return `${abrir('tr-pt')} lang="pt-BR">${pt}</${tag}>\n                    ${abrir('tr-en')} lang="en">${en}</${tag}>`;
}

// Rótulo do vocabulário: o texto vivo vem do dicionário (i18n.js), o conteúdo do HTML é o padrão em português.
function rotuloElemento(prefixo, chave, mapa, tag, classes) {
    const pt = mapa[chave] || chave;
    const attrs = [classes ? `class="${classes}"` : '', mapa[chave] ? `data-i18n-text="${prefixo}.${chave}"` : '']
        .filter(Boolean).join(' ');
    return `<${tag}${attrs ? ' ' + attrs : ''}>${esc(pt)}</${tag}>`;
}

function page(s, detalhe) {
    const areaBadge = rotuloElemento('area', s.area, AREA, 'span', 'badge badge-area');
    const priceBadge = rotuloElemento('preco', s.price, PRICE, 'span', `badge badge-price price-${s.price}`);
    const appBadges = s.applicability
        .map(a => rotuloElemento('app', a, APP, 'span', `badge badge-applicability app-${a}`)).join('\n                    ');
    const areaTexto = rotuloElemento('area', s.area, AREA, 'p', null);
    const priceTexto = rotuloElemento('preco', s.price, PRICE, 'p', null);

    const plataformas = detalhe && detalhe.plataformas && detalhe.plataformas.length
        ? `<p>${esc(detalhe.plataformas.join(', '))}</p>`
        : `<p data-i18n-text="detalhe.plataformas.nenhum">Não especificado no site oficial</p>`;

    const resumoPt = detalhe ? esc(detalhe.resumo) : esc(s.description);
    const resumoEn = detalhe ? esc(detalhe.resumo_en || '') : esc(s.description_en || '');
    const licencaPt = esc(detalhe && detalhe.licenca ? detalhe.licenca : s.license);
    const licencaEn = esc(detalhe && detalhe.licenca_en ? detalhe.licenca_en : (s.license_en || ''));

    const listaPt = detalhe && detalhe.recursos && detalhe.recursos.length ? detalhe.recursos : s.tags;
    const listaEn = detalhe && detalhe.recursos_en && detalhe.recursos_en.length === listaPt.length ? detalhe.recursos_en : null;
    const recursos = listaPt
        .map((r, i) => bil('li', null, esc(r), listaEn ? esc(listaEn[i]) : null))
        .join('\n                        ');

    const temCitacao = detalhe && detalhe.publicacao;
    const citacao = temCitacao ? `
                <div class="info-section">
                    <h3 data-i18n-text="detalhe.secao.citar">Como Citar</h3>
                    <div class="citacao">
                        <p>${esc(detalhe.publicacao)}${detalhe.doi_url ? ` &nbsp;<a href="${esc(detalhe.doi_url)}" target="_blank" rel="noopener noreferrer">DOI</a>` : ''}</p>
                    </div>
                </div>` : '';

    const tagsHtml = s.tags.map(t => `<span class="tag">${esc(t)}</span>`).join('\n                        ');

    return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="${esc(s.description)}">
    <title>${esc(s.name)} - CompMol</title>
    <style>${CSS}
    </style>
</head>
<body>
    <header>
        <h1><a href="../index.html" data-i18n-aria-label="marca.voltarAria" aria-label="CompMol — voltar à página inicial"><img src="../assets/Designer.png" alt="CompMol" style="height: 2rem; width: auto; vertical-align: middle; margin-right: 0.75rem;"><span data-i18n="marca.nome">CompMol</span></a></h1>
        <p data-i18n="marca.tagline">Portal de Aplicações Computacionais Moleculares</p>
    </header>

    <div class="container">
        <div class="nav-back">
            <a href="../index.html" data-i18n-text="acao.voltar">← Voltar à lista de softwares</a>
        </div>

        <div class="software-detail">
            <div class="detail-header">
                <h2>${esc(s.name)}</h2>
                ${bil('p', 'detail-subtitle', esc(s.description), esc(s.description_en || ''))}
                <div class="detail-meta">
                    ${areaBadge}
                    ${priceBadge}
                    ${appBadges}
                </div>
            </div>

            <div class="detail-body">
                <div class="grid-info">
                    <div class="info-card">
                        <h4 data-i18n-text="detalhe.secao.area">Área de Estudo</h4>
                        ${areaTexto}
                    </div>
                    <div class="info-card">
                        <h4 data-i18n-text="detalhe.secao.licenca">Licença</h4>
                        ${bil('p', null, licencaPt, licencaEn)}
                    </div>
                    <div class="info-card">
                        <h4 data-i18n-text="detalhe.secao.preco">Preço para Uso</h4>
                        ${priceTexto}
                    </div>
                    <div class="info-card">
                        <h4 data-i18n-text="detalhe.secao.plataformas">Plataformas</h4>
                        ${plataformas}
                    </div>
                </div>

                <div class="info-section">
                    <h3 data-i18n-text="detalhe.secao.visao">Visão Geral</h3>
                    ${bil('p', null, resumoPt, resumoEn)}
                </div>

                <div class="info-section">
                    <h3 data-i18n-text="detalhe.secao.recursos">Principais Recursos</h3>
                    <ul class="recursos">
                        ${recursos}
                    </ul>
                </div>

                <div class="info-section">
                    <h3 data-i18n-text="detalhe.secao.tags">Tags</h3>
                    <div class="tags">
                        ${tagsHtml}
                    </div>
                </div>
${citacao}
                <div class="info-section">
                    <h3 data-i18n-text="detalhe.secao.links">Links Úteis</h3>
                    <div class="links-grid">${buildLinks(detalhe, s.website)}
                    </div>
                </div>

                <p class="aviso" data-i18n="detalhe.verificado">Conteúdo e links verificados nas páginas oficiais em novembro de 2026. Licenças e preços podem mudar — confirme no site do desenvolvedor antes de citar ou instalar.</p>
            </div>
        </div>
    </div>
<footer class="site-footer">
                    <span data-i18n="rodape.sugerirSub">Faltou alguma ferramenta? <a href="../sugerir.html">Sugira um software ou base de dados</a> — a proposta passa pela revisão do administrador antes de entrar no catálogo.</span>
                    <div class="footer-credits" style="text-align:center; font-size:0.85rem; color:#1a2a6c; margin-top:0.5rem;"><span data-i18n-text="rodape.credito">Desenvolvido pelo Pople Computational Chemistry Laboratory</span></div>
                </footer>
<script src="../i18n.js"></script>
<script>I18N.init();</script>
</body>
</html>
`;
}

const expected = new Set();
const semDetalhe = [];
const paraNavegador = [];

softwares.forEach(s => {
    const detalhe = detalhes[String(s.id)] || null;
    if (!detalhe) semDetalhe.push(s.name);
    const file = `software-${s.id}-${createSlug(s.name)}.html`;
    expected.add(file);
    fs.writeFileSync(path.join(DIR, file), page(s, detalhe));
    paraNavegador.push({
        ...s,
        arquivo: `softwares/${file}`,
        recursos: detalhe ? detalhe.recursos : s.tags,
        recursos_en: detalhe && detalhe.recursos_en && detalhe.recursos_en.length === (detalhe.recursos || []).length
            ? detalhe.recursos_en : null,
        plataformas: detalhe ? detalhe.plataformas : [],
        links: detalhe ? detalhe.links : { site: s.website }
    });
});

const cabecalho = `// Gerado por gerar-paginas.js — NÃO editar à mão.
// Edite dados/softwares.json e dados/detalhes.json, depois rode: node gerar-paginas.js
const CATALOGO = `;
fs.writeFileSync(
    path.join(ROOT, 'dados', 'catalogo.js'),
    cabecalho + JSON.stringify(paraNavegador, null, 2) + ';\n'
);

const stale = fs.readdirSync(DIR).filter(f => f.endsWith('.html') && !expected.has(f));

console.log(`Geradas ${expected.size} páginas em softwares/ e dados/catalogo.js`);
if (semDetalhe.length) console.log(`Sem dados enriquecidos em dados/detalhes.json: ${semDetalhe.join(', ')}`);
if (stale.length) console.log(`Arquivos soltos (não correspondem a nenhuma entrada do índice): ${stale.join(', ')}`);
