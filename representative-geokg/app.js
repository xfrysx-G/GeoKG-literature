(() => {
  'use strict';
  const { resources, references, domains, availability } = window.GEOKG;
  const kinds = ['Research works', 'Data products & platforms'];
  const labels = {
    scope: 'Evidence scope', nodes: 'Entities / nodes', relations: 'Relation instances / edges',
    triples: 'Triples', relationCounts: 'Relation and property counts', studyData: 'Study data and examples',
    entityTypes: 'Entity types', relationTypes: 'Relation types', spatial: 'Spatial coverage',
    temporal: 'Temporal coverage', provenance: 'Data sources and provenance',
    frequency: 'Update frequency', version: 'Version', license: 'License',
    verified: 'Source checked'
  };
  const $ = id => document.getElementById(id);
  let currentKind = 'all';
  let activePreview;

  function element(tag, className, text) {
    const result = document.createElement(tag);
    if (className) result.className = className;
    if (text) result.textContent = text;
    return result;
  }

  function external(label, url) {
    const anchor = element('a', '', label + ' ↗');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    return anchor;
  }

  function checkboxes(id, values, count) {
    $(id).append(...values.map(value => {
      const label = element('label', 'option');
      const input = element('input');
      input.type = 'checkbox';
      input.name = id;
      input.value = value;
      const tally = element('span', 'tally', String(count(value)));
      tally.setAttribute('aria-hidden', 'true');
      label.append(input, element('span', '', value), tally);
      return label;
    }));
  }

  function tags(resource, includeDomains) {
    const list = element('ul', 'tags');
    const modes = resource.access.map(item => item.type);
    const items = [resource.focus, ...(includeDomains ? resource.domains : []),
      ...(modes.length ? modes : ['Availability unconfirmed'])];
    list.append(...items.map(value => element('li', 'tag', value)));
    return list;
  }

  function quickFacts(resource, article) {
    const facts = element('dl', 'quick-facts-list');
    const fields = resource.fields;
    const scale = ['nodes', 'relations', 'triples'].flatMap(key => {
      const value = fields[key];
      return value && !/^not applicable/i.test(value) ? [labels[key] + ': ' + value] : [];
    });
    const entries = [
      ['Spatial coverage', fields.spatial],
      ['Graph scale', scale.join(' · ')],
      ['Entity types', fields.entityTypes],
      ['Data sources', fields.provenance],
      ['Temporal coverage', fields.temporal]
    ];
    for (const [label, value] of entries.filter(([, value]) => value).slice(0, 4)) {
      const row = element('div');
      row.append(element('dt', '', label), element('dd', '', value));
      facts.append(row);
    }

    const panel = element('div', 'quick-facts');
    panel.id = 'quick-facts-' + resource.id;
    panel.hidden = true;
    panel.append(element('p', 'quick-facts-title', resource.name + ' · Quick facts'), facts);

    const toggle = element('button', 'quick-facts-toggle', 'Quick facts');
    toggle.type = 'button';
    toggle.setAttribute('aria-controls', panel.id);
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Quick facts: ' + resource.name);

    let pinned = false;
    const hide = () => {
      pinned = false;
      panel.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
      if (activePreview === hide) activePreview = undefined;
    };
    const show = () => {
      if (activePreview && activePreview !== hide) activePreview();
      panel.hidden = false;
      toggle.setAttribute('aria-expanded', 'true');
      const bounds = article.getBoundingClientRect();
      const spaceBelow = innerHeight - bounds.bottom;
      const spaceAbove = bounds.top;
      panel.classList.toggle('above', spaceBelow < panel.offsetHeight && spaceAbove > spaceBelow);
      activePreview = hide;
    };

    article.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') show();
    });
    article.addEventListener('pointerleave', () => {
      if (!pinned) hide();
    });
    toggle.addEventListener('click', () => {
      if (pinned) hide();
      else {
        pinned = true;
        show();
      }
    });
    return { toggle, panel };
  }

  function card(resource) {
    const article = element('article', 'resource');
    article.id = 'card-' + resource.id;
    const title = element('h3', '', resource.name);
    const open = element('a', 'profile-link', 'View profile →');
    open.href = '#resource-' + resource.id;
    open.setAttribute('aria-label', 'View profile: ' + resource.name);
    const metadata = element('p', 'domains', resource.domains.join(' · '));
    const links = element('div', 'card-links');
    const preview = quickFacts(resource, article);
    links.append(preview.toggle, open, external('Reference', resource.research.url));
    article.append(tags(resource, false), title, element('p', 'team', resource.team),
      element('p', 'description', resource.summary), metadata, links, preview.panel);
    return article;
  }

  function render() {
    if (activePreview) activePreview();
    const data = new FormData($('filters'));
    const selectedDomains = data.getAll('domains');
    const selectedModes = data.getAll('availability');
    const query = $('query').value.trim().toLowerCase();
    const focus = $('focus').value;
    const matches = resources.filter(resource => {
      const searchable = [resource.name, resource.team, resource.summary,
        resource.research.title, resource.graph.topic, resource.evidence.locator,
        ...resource.domains, ...Object.values(resource.fields)].join(' ').toLowerCase();
      return (currentKind === 'all' || resource.kind === currentKind)
        && (!focus || resource.focus === focus)
        && (!selectedDomains.length || selectedDomains.some(domain => resource.domains.includes(domain)))
        && (!selectedModes.length || resource.access.some(item => selectedModes.includes(item.type)))
        && query.split(/\s+/).every(term => searchable.includes(term));
    });

    $('count').textContent = matches.length + (matches.length === 1 ? ' resource' : ' resources');
    const results = $('results');
    results.replaceChildren();
    if (!matches.length) results.append(element('p', 'empty', 'No resources match these filters.'));
    for (const kind of kinds) {
      const group = matches.filter(resource => resource.kind === kind);
      if (!group.length) continue;
      const section = element('section', 'resource-group');
      const grid = element('div', 'grid');
      grid.append(...group.map(card));
      section.append(element('h3', 'group-title', kind), grid);
      results.append(section);
    }
  }

  function diagram(graph, evidence) {
    const figure = element('figure', 'diagram diagram-' + graph.kind);
    figure.append(element('p', 'diagram-topic', graph.topic));
    if (graph.file) {
      const image = element('img');
      image.src = graph.file;
      image.alt = graph.topic + '. Open Diagram as text for the labeled relationships.';
      const large = external('Open full-size diagram', graph.file);
      large.className = 'diagram-fullsize';
      const legend = element('ul', 'diagram-legend');
      const notation = [
        [graph.kind === 'schema' ? 'type' : 'instance', graph.kind === 'schema' ? 'Entity type' : 'Published instance'],
        ['relation', 'Relationship'],
      ];
      if (graph.edges.some(([, , to]) => to.startsWith('@'))) {
        notation.push(['attribute', 'Attribute or value']);
      }
      if (graph.edges.some(([, rel]) => rel === 'rdfs:subClassOf')) {
        notation.push(['subclass', 'Subclass']);
      }
      for (const [kind, label] of notation) {
        legend.append(element('li', 'legend-' + kind, label));
      }
      const viewer = element('div', 'diagram-image');
      viewer.append(image);
      const toolbar = element('div', 'diagram-toolbar');
      toolbar.append(legend, large);
      const text = element('details', 'diagram-text');
      const rows = element('ul');
      for (const [subject, relation, object] of graph.edges) {
        rows.append(element('li', '', subject + ' → ' + relation + ' → ' + object.replace(/^@/, '')));
      }
      text.append(element('summary', '', 'Diagram as text'), rows);
      figure.append(viewer, toolbar, text);
    }
    const caption = element('figcaption');
    if (graph.note) caption.append(element('p', 'diagram-note', graph.note));
    const locator = element('p', 'diagram-source', evidence.locator + ' · ');
    locator.append(external('View source', evidence.url));
    caption.append(locator);
    figure.append(caption);
    if (graph.originalFigure) {
      const original = graph.originalFigure;
      const disclosure = element('details', 'original-figure');
      const image = element('img');
      image.src = original.file;
      image.alt = original.title;
      image.loading = 'lazy';
      const fullSize = element('a', 'figure-link');
      fullSize.href = original.file;
      fullSize.target = '_blank';
      fullSize.rel = 'noopener';
      fullSize.setAttribute('aria-label', 'Open full-size figure: ' + original.title);
      fullSize.append(image);
      const attribution = element('p', 'figure-credit', original.credit + ' Cropped to the figure. ');
      attribution.append(external('Publication', original.publication),
        document.createTextNode(' · '), external(original.license, original.licenseUrl));
      disclosure.append(element('summary', '', 'Original figure · ' + original.title), fullSize, attribution);
      figure.append(disclosure);
    }
    return figure;
  }

  function profile(resource) {
    const content = $('profile-content');
    const details = element('dl', 'fields');
    const unreported = [];
    for (const [key, label] of Object.entries(labels)) {
      const value = resource.fields[key];
      if (!value) {
        if (key !== 'relationCounts' && key !== 'studyData') unreported.push(label);
        continue;
      }
      const wrapper = element('div');
      wrapper.append(element('dt', '', label), element('dd', '', value));
      details.append(wrapper);
    }
    const sources = element('div', 'access-links');
    for (const item of resource.access) {
      if (item.url) sources.append(external(item.label, item.url));
    }
    if (resource.project && !resource.access.some(item => item.url === resource.project)) {
      sources.append(external('Project', resource.project));
    }
    for (const reference of resource.extra_papers) {
      if (!resource.access.some(item => item.url === reference.url)) {
        sources.append(external(reference.title, reference.url));
      }
    }
    if (resource.source && !resource.access.some(item => item.url === resource.source)) {
      sources.append(external('Resource source', resource.source));
    }
    const citation = element('p', 'citation', resource.fields.citation);
    citation.append(document.createTextNode(' '), external('Reference page', resource.research.url));
    content.replaceChildren(tags(resource, true), element('h2', 'profile-title', resource.name),
      element('p', 'team', resource.team), element('p', 'profile-summary', resource.summary),
      element('h3', '', {schema: 'Schema Overview', abstract: 'Graph Abstract',
        unavailable: 'Diagram availability'}[resource.graph.kind]),
      diagram(resource.graph, resource.evidence),
      element('h3', '', 'Resource profile'), details);
    if (unreported.length) {
      const gaps = element('details', 'unreported');
      gaps.append(element('summary', '', 'Fields without a verified value'),
        element('p', '', unreported.join(' · ')));
      content.append(gaps);
    }
    content.append(element('h3', '', 'Citation'), citation,
      element('h3', '', 'Sources and access'), sources);
    content.querySelector('h2').id = 'profile-title';
  }

  const dialog = element('dialog', 'profile-dialog');
  dialog.setAttribute('aria-labelledby', 'profile-title');
  const close = element('button', 'close', 'Close');
  close.type = 'button';
  const profileContent = element('div', 'profile-content');
  profileContent.id = 'profile-content';
  close.addEventListener('click', () => { location.hash = 'catalogue'; });
  dialog.append(close, profileContent);
  document.body.append(dialog);
  dialog.addEventListener('cancel', event => {
    event.preventDefault();
    location.hash = 'catalogue';
  });

  function openFromHash() {
    const id = location.hash.slice(1).replace(/^resource-/, '');
    const resource = resources.find(item => item.id === id);
    if (!resource) {
      if (dialog.open) dialog.close();
      return;
    }
    profile(resource);
    if (activePreview) activePreview();
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
  }

  function setKind(kind) {
    currentKind = kind;
    for (const button of document.querySelectorAll('[data-kind]')) {
      button.setAttribute('aria-pressed', String(button.dataset.kind === kind));
    }
    render();
  }

  checkboxes('domains', domains, value => resources.filter(r => r.domains.includes(value)).length);
  checkboxes('availability', availability, value => resources.filter(r => r.access.some(a => a.type === value)).length);
  for (const [label, count] of [['resources', resources.length],
    ...kinds.map(kind => [kind, resources.filter(resource => resource.kind === kind).length])]) {
    const stat = element('div', 'stat');
    stat.append(element('strong', '', String(count)), element('span', '', label));
    $('stats').append(stat);
  }
  $('reference-count').textContent = '(' + references.length + ')';
  $('reference-list').append(...references.map(reference => {
    const article = element('article', 'reference');
    article.append(element('h3', '', reference.title),
      element('p', '', [reference.authors, reference.year, reference.venue].filter(Boolean).join(' · ')),
      external(reference.link_label, reference.url));
    return article;
  }));
  $('filters').addEventListener('submit', event => event.preventDefault());
  $('filters').addEventListener('input', render);
  $('filters').addEventListener('reset', () => requestAnimationFrame(() => setKind('all')));
  for (const button of document.querySelectorAll('[data-kind]')) {
    button.addEventListener('click', () => setKind(button.dataset.kind));
  }
  window.addEventListener('hashchange', openFromHash);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && activePreview) activePreview();
  });
  render();
  openFromHash();
})();
