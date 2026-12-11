(() => {
  'use strict';
  const { resources, references, domains, availability } = window.GEOKG;
  const kinds = ['Research works', 'Data products & platforms'];
  const organizationTypes = ['Fact-oriented', 'Scene-oriented', 'Process-oriented'];
  const figureRoles = { schema: 'Schema', instance: 'Instance graph', conceptual: 'Conceptual diagram',
    'schema-table': 'Schema table' };
  const PILOT_IDS = ['knowwheregraph', 'dde-geoscience-knowledge-graph', 'the-world-avatar',
    'geoconnex', 'ocean-data-information-system', 'km4city-snap4city'];
  const PILOT_FIELDS = [
    ['object', 'Modelling object', 'What the graph is built to represent'],
    ['organization', 'Knowledge organization', 'Fact, scene or process orientation'],
    ['schema', 'Schema backbone', 'Reused and project-specific vocabulary'],
    ['classes', 'Core classes', 'The types a reader should compare first'],
    ['predicates', 'Core predicates', 'The graph’s main relation vocabulary'],
    ['spatial', 'Spatial primitive', 'How geography is represented in the model'],
    ['temporal', 'Temporal model', 'How time is represented or bounded'],
    ['scale', 'Reported scale', 'Value plus its stated basis'],
    ['access', 'Access and reuse', 'Query, download or code route'],
    ['evidence', 'Primary evidence', 'Citation and source figure'],
  ];
  const PILOT_TRIPLES = [
    ['semantic', 'Semantic link', 'Entity → entity'],
    ['attribute', 'Attribute or value', 'Entity → literal or attribute'],
    ['spatial', 'Spatial anchor', 'Entity → geometry or spatial resource'],
  ];
  const PILOT = {
    knowwheregraph: {
      object: 'Environmental and societal features, hazards and observations linked through place.',
      organization: 'Scene-oriented · observation-centred',
      schema: 'KWG Ontology core + SOSA/SSN; GeoSPARQL and QUDT for geometry and units.',
      classes: 'Hazard · Region · S2Cell · FeatureOfInterest · Observation · Result',
      predicates: 'spatialRelations · hasFeatureOfInterest · observedProperty · hasResult',
      spatial: 'S2-cell backbone; RCC-8 spatial relations; GeoSPARQL geometry.',
      temporal: 'Observation resultTime; coverage varies by data layer.',
      scale: '>28 billion RDF triples (ontology-paper snapshot).',
      access: 'SPARQL/API and graph access; source-specific reuse terms.',
      evidence: 'Shimizu et al. (2024) · Fig. 2',
      triples: [
        ['Observation', 'sosa:observedProperty', 'ObservableProperty'],
        ['Observation', 'sosa:resultTime', 'xsd:dateTime'],
        ['FeatureOfInterest', 'spatialRelations', 'S2Cell'],
      ],
      figure: {
        file: 'figures/published/knowwheregraph.webp',
        label: 'Fig. 2',
        title: 'Fig. 2 · KWG core and SOSA/SSN kernel',
        credit: 'Shimizu et al., The KnowWhereGraph Ontology.',
        source: 'https://arxiv.org/pdf/2410.13948#page=6',
        page: 6,
        rights: 'arXiv preprint; reuse terms not confirmed.',
      },
    },
    'dde-geoscience-knowledge-graph': {
      object: 'Geoscience concepts, attributes, instances and discipline-specific knowledge graphs.',
      organization: 'Scene-oriented · ontology-led federation',
      schema: 'BO4KG: Time, Spatial, Morphology and Provenance ontologies.',
      classes: 'Geoscience concept · Concept attribute · Instance node · Spatial object · Time',
      predicates: 'attribute relationship · instance relationship · spatial / temporal / semantic association',
      spatial: 'Spatial Ontology: location, geometry and spatial relations for concepts and instances.',
      temporal: 'Time Ontology: points, intervals and temporal relations; deep-time scope.',
      scale: '73,382 spatial instances; 150M triples in the GeoKG component.',
      access: 'DDE GeoOpenKG downloads and platform services.',
      evidence: 'Zhu et al. (2025) · Fig. 10',
      triples: [
        ['Instance node', 'instance relationship', 'Geoscience concept'],
        ['Geoscience concept', 'attribute relationship', 'Concept attribute'],
        ['Geoscience concept', 'spatial association', 'Spatial object'],
      ],
      figure: {
        file: 'figures/published/dde-geoscience-knowledge-graph.webp',
        label: 'Fig. 10',
        title: 'Fig. 10 · Exemplary ontologies within BO4KG',
        credit: 'Zhu et al. (2025), Journal of Geographical Sciences.',
        source: 'https://doi.org/10.1007/s11442-025-2361-0',
        page: 15,
        rights: 'Journal figure; reuse terms not confirmed.',
      },
    },
    'the-world-avatar': {
      object: 'Dynamic digital-twin graph linking assets, observations, models and autonomous agents.',
      organization: 'Process-oriented · agent-maintained',
      schema: 'OntoBuiltEnv + OntoCityGML + agent ontology, composed from reusable ontologies.',
      classes: 'Building · Property · Flat · Address · AdministrativeDistrict · Agent',
      predicates: 'hasAddress · locatedIn · hasOntoCityGMLRepresentation · hasTotalFloorArea',
      spatial: 'CityGML/OntoCityGML geometry plus address and administrative hierarchy.',
      temporal: 'Current-state world and hypothetical parallel-world scenarios.',
      scale: 'No single whole-graph total; 4 demonstrated use cases.',
      access: 'Open source code; scale and terms are deployment-specific.',
      evidence: 'Hofmeister et al. (2024) · Fig. 8',
      triples: [
        ['Building', 'hasAddress', 'Address'],
        ['Building', 'hasIdentifier', 'xsd:string'],
        ['Building', 'hasOntoCityGMLRepresentation', 'CityGML Building'],
      ],
      figure: {
        file: 'figures/published/the-world-avatar.webp',
        label: 'Fig. 8',
        title: 'Fig. 8 · OntoBuiltEnv property and building ontology',
        credit: 'Hofmeister et al. (2024), Data-Centric Engineering.',
        source: 'https://doi.org/10.1017/dce.2024.11',
        page: 17,
        rights: 'CC BY 4.0.',
        license: 'CC BY 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
      },
    },
    geoconnex: {
      object: 'Linked hydrologic features, datasets and providers organised by location.',
      organization: 'Scene-oriented · linked-data federation',
      schema: 'Schema.org + GeoSPARQL + persistent feature identifiers.',
      classes: 'Place/Location · Dataset · DataDownload · Organization/Provider · Hydrologic feature',
      predicates: 'subjectOf · about · hasGeometry · spatialCoverage · distribution',
      spatial: 'Stable feature URIs and GeoSPARQL geometries expressed as WKT.',
      temporal: 'Observation and dataset coverage defined by each provider.',
      scale: '20 reference feature collections; whole-graph total not published.',
      access: 'JSON-LD API and data dumps; provider-specific terms.',
      evidence: 'Geoconnex Guidance · Figure 1',
      triples: [
        ['Place', 'schema:subjectOf', 'Dataset'],
        ['Place', 'schema:name', 'xsd:string'],
        ['Place', 'gsp:hasGeometry', 'Geometry'],
      ],
      figure: {
        file: 'figures/published/geoconnex-fig1.png',
        label: 'Figure 1',
        title: 'Figure 1 · Basic information model for Geoconnex resources',
        credit: 'Geoconnex Guidance, Internet of Water Coalition.',
        source: 'https://internetofwater.github.io/geoconnex-guidance/#fig-info-model',
        rights: 'Documentation figure; reuse terms not stated.',
      },
    },
    'ocean-data-information-system': {
      object: 'Federated ocean metadata for discovering datasets, services and partner holdings.',
      organization: 'Scene-oriented · metadata discovery graph',
      schema: 'Schema.org / JSON-LD; ODIS harvesting and graph pipeline.',
      classes: 'Dataset · Organization · Place · DataDownload · CreativeWork',
      predicates: 'provider · spatialCoverage · temporalCoverage · distribution · name',
      spatial: 'Per-record schema:spatialCoverage; global partner coverage.',
      temporal: 'Per-record time coverage and publication metadata.',
      scale: '>130,000 searchable metadata records (Ocean InfoHub coverage reference).',
      access: 'SPARQL endpoint, harvesting and partner feeds.',
      evidence: 'WMO WIS2 Guide · Figure 4',
      triples: [
        ['Dataset', 'schema:provider', 'Organization'],
        ['Dataset', 'schema:name', 'xsd:string'],
        ['Dataset', 'schema:spatialCoverage', 'Place'],
      ],
      figure: {
        file: 'figures/published/odis-wis2-fig4.png',
        label: 'Figure 4',
        title: 'Figure 4 · WIS2 and ODIS metadata and catalogue interoperability',
        credit: 'WMO WIS2 Guide.',
        source: 'https://wmo-im.github.io/wis2-guide/guide/wis2-guide-APPROVED.html#_2_8_1_2_ocean_data_and_information_system',
        rights: 'WMO guidance figure; check reuse terms.',
        note: 'The reviewed ODIS guidance has no standalone ontology-schema figure. This official figure is retained as the source model for the metadata exchange.',
      },
    },
    'km4city-snap4city': {
      object: 'Road network, public services and live city data for urban digital services.',
      organization: 'Scene-oriented · city and road ontology',
      schema: 'Km4City ontology; Street-guide built on the OTN road network.',
      classes: 'AdministrativeRoad · RoadElement · Node · EntryRule · Service · Sensor',
      predicates: 'hasRoadElement · startsAtNode · endsAtNode · hasRule · isPartOfRoad',
      spatial: 'Directed road elements between nodes, with latitude/longitude and street topology.',
      temporal: 'Real-time feeds update separately from the municipal base graph.',
      scale: '>81 million triples (initial repository, 2015).',
      access: 'SPARQL/API and Snap4City services; service-specific terms.',
      evidence: 'Bellini et al. (2015) · Fig. 2',
      triples: [
        ['RoadElement', 'hasRule', 'EntryRule'],
        ['Node', 'geo:lat', 'xsd:double'],
        ['RoadElement', 'startsAtNode', 'Node'],
      ],
      figure: {
        file: 'figures/published/km4city-snap4city.webp',
        label: 'Fig. 2',
        title: 'Fig. 2 · Street-guide macro class of the Km4City ontology',
        credit: 'Bellini et al. (2015), Km4City Ontology Building vs Data Harvesting.',
        source: 'https://arxiv.org/pdf/1508.01086#page=4',
        page: 4,
        rights: 'arXiv preprint; figure reuse terms not confirmed.',
      },
    },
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

  function checkboxes(id, values, count, labelFor = value => value) {
    $(id).append(...values.map(value => {
      const label = element('label', 'option');
      const input = element('input');
      input.type = 'checkbox';
      input.name = id;
      input.value = value;
      const tally = element('span', 'tally', String(count(value)));
      tally.setAttribute('aria-hidden', 'true');
      label.append(input, element('span', '', labelFor(value)), tally);
      return label;
    }));
  }

  function tags(resource, includeDomains) {
    const list = element('ul', 'tags');
    const modes = [...new Set(resource.access.map(item => item.type))];
    const items = [resource.focus, ...(includeDomains ? resource.domains : []),
      ...(modes.length ? modes : ['Availability unconfirmed'])];
    list.append(...items.map(value => element('li', 'tag', value)));
    return list;
  }

  function applyPilotProfiles() {
    for (const id of PILOT_IDS) {
      const resource = resources.find(item => item.id === id);
      const pilot = PILOT[id];
      if (!resource || !pilot) continue;
      resource.pilot = pilot;
      resource.graph.kind = 'schema';
      resource.graph.originalFigure = null;
      resource.graph.sourceTable = null;
      resource.graph.publishedFigure = { ...pilot.figure, license: pilot.figure.license,
        licenseUrl: pilot.figure.licenseUrl };
      resource.evidence.locator = pilot.evidence;
      resource.evidence.url = pilot.figure.source;
      resource.graph.figureAudit = [{
        title: pilot.figure.title,
        role: 'schema',
        credit: pilot.figure.credit,
        source: pilot.figure.source,
        rightsSource: pilot.figure.source,
        display: 'embedded',
        rights: pilot.figure.rights,
        licenseUrl: pilot.figure.licenseUrl,
      }];
    }
  }

  function pilotResources() {
    return PILOT_IDS.map(id => resources.find(resource => resource.id === id)).filter(Boolean);
  }

  function comparisonTable(pilotItems) {
    const wrapper = element('div', 'compare-scroll');
    const table = element('table', 'compare-table');
    const head = element('thead');
    const headRow = element('tr');
    headRow.append(element('th', '', 'Shared comparison field'));
    pilotItems.forEach((resource, index) => {
      const cell = element('th');
      cell.scope = 'col';
      const heading = element('span', 'compare-graph-head');
      heading.append(element('span', 'compare-number', String(index + 1).padStart(2, '0')));
      const link = element('a', '', resource.name);
      link.href = '#resource-' + resource.id;
      heading.append(link);
      cell.append(heading, element('span', 'compare-graph-meta',
        resource.focus + ' · ' + resource.kind));
      headRow.append(cell);
    });
    head.append(headRow);
    const body = element('tbody');
    for (const [key, label, note] of PILOT_FIELDS) {
      const row = element('tr');
      const labelCell = element('th');
      labelCell.scope = 'row';
      labelCell.append(element('span', 'compare-field-label', label),
        element('span', 'compare-field-note', note));
      row.append(labelCell);
      for (const resource of pilotItems) {
        row.append(element('td', '', resource.pilot[key]));
      }
      body.append(row);
    }
    table.append(head, body);
    wrapper.append(table);
    return wrapper;
  }

  function tripleTable(pilotItems) {
    const wrapper = element('div', 'compare-scroll');
    const table = element('table', 'triple-table');
    const head = element('thead');
    const headRow = element('tr');
    headRow.append(element('th', '', 'Standardized triple role'));
    pilotItems.forEach(resource => {
      const cell = element('th', '', resource.name);
      cell.scope = 'col';
      headRow.append(cell);
    });
    head.append(headRow);
    const body = element('tbody');
    PILOT_TRIPLES.forEach(([role, label, note], index) => {
      const row = element('tr');
      const roleCell = element('th');
      roleCell.scope = 'row';
      roleCell.append(element('span', 'triple-role', label),
        element('span', 'triple-role-note', note));
      row.append(roleCell);
      for (const resource of pilotItems) {
        const triple = resource.pilot.triples[index];
        const cell = element('td');
        const pattern = element('div', 'triple');
        pattern.append(element('span', 'triple-node', triple[0]),
          element('span', 'triple-predicate', triple[1]),
          element('span', 'triple-node', triple[2]));
        cell.append(pattern);
        row.append(cell);
      }
      body.append(row);
    });
    table.append(head, body);
    wrapper.append(table);
    return wrapper;
  }

  function pilotFigures(pilotItems) {
    const section = element('section', 'pilot-figures');
    const heading = element('div', 'pilot-figures-head');
    heading.append(element('h3', '', 'Original schema figures'),
      element('p', '', 'No redrawn diagrams. Click any figure to inspect it at full size.'));
    const grid = element('div', 'pilot-figure-grid');
    pilotItems.forEach(resource => {
      const pilot = resource.pilot;
      const card = element('article', 'pilot-figure');
      const top = element('div', 'pilot-figure-top');
      top.append(element('h4', 'pilot-figure-name', resource.name),
        element('span', 'pilot-figure-label', pilot.figure.label));
      const button = element('button', 'pilot-figure-button');
      button.type = 'button';
      button.setAttribute('aria-label', 'Open original figure: ' + pilot.figure.title);
      const image = element('img');
      image.alt = pilot.figure.title;
      image.loading = 'lazy';
      button.append(image);
      button.addEventListener('click', () => showFullSize(image, pilot.figure.title));
      const notice = element('p', 'pilot-figure-note', 'Original figure unavailable.');
      notice.hidden = true;
      setDiagramSource(image, pilot.figure.file, () => {
        button.hidden = true;
        notice.hidden = false;
      });
      const caption = element('p', 'pilot-figure-caption');
      caption.append(element('strong', '', pilot.figure.title),
        document.createTextNode(pilot.figure.credit + ' ' + pilot.figure.rights));
      if (pilot.figure.note) {
        caption.append(element('span', 'pilot-figure-note', pilot.figure.note));
      }
      const links = element('div', 'pilot-figure-links');
      links.append(external('Source figure', pilot.figure.source));
      const profileLink = element('a', '', 'Structured profile →');
      profileLink.href = '#resource-' + resource.id;
      links.append(profileLink);
      card.append(top, button, notice, caption, links);
      grid.append(card);
    });
    section.append(heading, grid);
    return section;
  }

  function renderPilot() {
    const host = $('pilot-content');
    if (!host) return;
    const pilotItems = pilotResources();
    const legend = element('p', 'compare-legend');
    legend.append(element('strong', '', 'Normalized comparison'),
      element('span', '', '10 identical fields'),
      element('span', '', '3 identical triple roles'),
      element('span', '', '1 original schema figure per graph'));
    host.replaceChildren(legend, comparisonTable(pilotItems), tripleTable(pilotItems),
      pilotFigures(pilotItems));
  }

  function quickFacts(resource, article) {
    const panel = element('div', 'quick-facts');
    panel.id = 'quick-facts-' + resource.id;
    panel.hidden = true;
    const { graph } = resource;
    const { file, title } = primaryDiagram(graph);
    const caption = element('p', 'quick-facts-title',
      file ? (graph.kind === 'schema' ? 'Schema' : 'Instance graph') : 'No diagram available');
    const heading = element('div', 'quick-facts-heading');
    heading.append(caption);
    const origin = file ? element('span', 'quick-facts-origin',
      graph.publishedFigure ? 'Source figure' : 'Redrawn') : null;
    if (origin) heading.append(origin);
    const header = element('div', 'quick-facts-header');
    header.append(heading);
    if (resource.previewMetrics?.length) {
      const facts = element('dl', 'quick-facts-list');
      for (const [label, value] of resource.previewMetrics) {
        const row = element('div');
        row.append(element('dt', '', label), element('dd', '', value));
        facts.append(row);
      }
      header.append(facts);
    }
    panel.append(header);
    if (resource.previewContext) {
      const context = element('dl', 'quick-facts-context');
      for (const [key, label] of [['coverage', 'Coverage'], ['source', 'Source']]) {
        const row = element('div');
        row.append(element('dt', '', label), element('dd', '', resource.previewContext[key]));
        context.append(row);
      }
      panel.append(context);
    }
    const image = file ? element('img') : null;
    let thumbnail;
    if (image) {
      image.alt = title;
      thumbnail = element('a', 'quick-facts-figure');
      thumbnail.href = '#resource-' + resource.id;
      thumbnail.setAttribute('aria-label', 'View diagram: ' + resource.name);
      thumbnail.append(image);
      panel.append(thumbnail);
    }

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
      if (image && !image.src) {
        setDiagramSource(image, file, () => {
          thumbnail.hidden = true;
          caption.textContent = 'Image unavailable';
          origin.hidden = true;
        });
      }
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
    const selectedFocus = data.getAll('focus');
    const selectedDomains = data.getAll('domains');
    const selectedModes = data.getAll('availability');
    const query = $('query').value.trim().toLowerCase();
    const matches = resources.filter(resource => {
      const searchable = [resource.name, resource.team, resource.summary,
        resource.research.title, resource.graph.topic, resource.evidence.locator,
        ...resource.domains, ...Object.values(resource.fields),
        ...resource.profile.measurements.flatMap(measure => [measure.metric, measure.scope, formatCount.format(measure.value)])
      ].join(' ').toLowerCase();
      return (currentKind === 'all' || resource.kind === currentKind)
        && (!selectedFocus.length || selectedFocus.includes(resource.focus))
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

  function primaryDiagram(graph) {
    return graph.publishedFigure || { file: graph.file, title: graph.topic };
  }

  function setDiagramSource(image, file, onError) {
    const inline = window.GEOKG_DIAGRAMS?.[file];
    let triedFile = !inline;
    image.addEventListener('error', () => {
      if (!triedFile) {
        triedFile = true;
        image.src = file;
        return;
      }
      onError();
    });
    image.src = inline || file;
  }

  function diagram(graph, evidence) {
    const figure = element('figure', 'diagram diagram-' + graph.kind);
    const published = graph.publishedFigure;
    const { file, title } = primaryDiagram(graph);
    figure.append(element('p', 'diagram-topic', title));
    if (file) {
      const image = element('img');
      image.alt = title;
      const large = element('button', 'diagram-fullsize', 'Open full-size diagram');
      large.type = 'button';
      large.disabled = true;
      large.addEventListener('click', () => showFullSize(image, title));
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
      const notice = element('p', 'diagram-error', 'Image unavailable. The relationships are listed below.');
      notice.hidden = true;
      notice.setAttribute('role', 'status');
      const toolbar = element('div', 'diagram-toolbar');
      toolbar.append(published ? element('span', '', 'Original publication figure') : legend, large);
      const text = element('details', 'diagram-text');
      const rows = element('ul');
      for (const [subject, relation, object] of graph.edges) {
        rows.append(element('li', '', subject + ' → ' + relation + ' → ' + object.replace(/^@/, '')));
      }
      text.append(element('summary', '', published ? 'Source-based structure notes' : 'Diagram as text'), rows);
      image.addEventListener('load', () => { large.disabled = false; });
      setDiagramSource(image, file, () => {
        viewer.hidden = true;
        notice.hidden = false;
        large.disabled = true;
        text.open = true;
      });
      figure.append(viewer, notice, toolbar, text);
    }
    const caption = element('figcaption');
    if (published) {
      const locator = element('p', 'diagram-source',
        published.credit + (published.page ? ' PDF p. ' + published.page : '') + ' · ');
      locator.append(external('View original publication', published.source));
      if (published.licenseUrl) locator.append(document.createTextNode(' · '),
        external(published.license || 'Licence', published.licenseUrl));
      const notes = element('p', 'diagram-source', 'Structure notes · ' + evidence.locator + ' · ');
      notes.append(external('View source', evidence.url));
      caption.append(locator, notes);
    } else {
      if (graph.file) caption.append(element('p', 'diagram-source', 'Source-based overview · redrawn'));
      if (graph.note) caption.append(element('p', 'diagram-note', graph.note));
      const locator = element('p', 'diagram-source', evidence.locator + ' · ');
      locator.append(external('View source', evidence.url));
      caption.append(locator);
    }
    figure.append(caption);
    for (const original of [graph.originalFigure, graph.sourceTable].filter(Boolean)) {
      const disclosure = element('details', 'original-figure');
      const image = element('img');
      image.alt = original.title;
      image.loading = 'lazy';
      const fullSize = element('button', 'figure-link');
      fullSize.type = 'button';
      fullSize.disabled = true;
      fullSize.setAttribute('aria-label', 'Open full-size figure: ' + original.title);
      fullSize.append(image);
      fullSize.addEventListener('click', () => showFullSize(image, original.title));
      const attribution = element('p', 'figure-credit', original.credit + ' ');
      attribution.append(external('Publication', original.publication),
        document.createTextNode(' · '), external(original.license, original.licenseUrl));
      const notice = element('p', 'figure-credit', 'Original figure unavailable here. See the publication below.');
      notice.hidden = true;
      image.addEventListener('load', () => { fullSize.disabled = false; });
      setDiagramSource(image, original.file, () => {
        fullSize.hidden = true;
        notice.hidden = false;
      });
      disclosure.append(element('summary', '', figureRoles[original.role] + ' · ' + original.title), fullSize, notice, attribution);
      figure.append(disclosure);
    }
    if (graph.figureAudit?.length) {
      const sources = element('details', 'figure-rights');
      sources.append(element('summary', '', 'Original figures and reuse terms'));
      const entries = element('ul');
      for (const record of graph.figureAudit) {
        const item = element('li');
        item.append(element('span', 'figure-role', figureRoles[record.role]),
          external(record.title, record.source),
          element('span', 'figure-rights-text', record.credit + ' ' + record.rights + ' · '
            + (record.display === 'embedded' ? 'Displayed in atlas' : 'Source link')));
        if (record.licenseUrl) item.append(external('Licence', record.licenseUrl));
        else if (record.rightsSource !== record.source) item.append(external('Rights reference', record.rightsSource));
        entries.append(item);
      }
      sources.append(entries);
      figure.append(sources);
    }
    return figure;
  }

  function profileSection(title, ...children) {
    const section = element('section', 'profile-section');
    section.append(element('h3', '', title), ...children);
    return section;
  }

  function profileFields(rows) {
    const fields = element('dl', 'fields');
    for (const [label, value] of rows) {
      if (!value || (Array.isArray(value) && !value.length)) continue;
      const field = element('div');
      const definition = element('dd');
      if (Array.isArray(value)) {
        const list = element('ul', 'tags profile-values');
        list.append(...value.map(item => element('li', 'tag', item)));
        definition.append(list);
      } else {
        definition.textContent = value;
      }
      field.append(element('dt', '', label), definition);
      fields.append(field);
    }
    return fields;
  }

  const formatCount = new Intl.NumberFormat('en-US');

  function measurementTable(measures) {
    const wrapper = element('div', 'measurement-scroll');
    const table = element('table', 'measurement-table');
    const headings = element('tr');
    for (const heading of ['Metric', 'Value', 'Scope', 'Source']) {
      const cell = element('th', '', heading);
      cell.scope = 'col';
      headings.append(cell);
    }
    const header = element('thead');
    header.append(headings);
    const body = element('tbody');
    for (const measure of measures) {
      const row = element('tr');
      const label = element('th', '', measure.metric);
      label.scope = 'row';
      const value = element('td', 'measurement-value', (measure.qualifier || '') + formatCount.format(measure.value));
      const scope = element('td', '', measure.scope);
      scope.append(element('span', 'measurement-basis', measure.basis));
      const citation = element('td');
      citation.append(external(measure.locator, measure.url));
      row.append(label, value, scope, citation);
      body.append(row);
    }
    table.append(header, body);
    wrapper.append(table);
    return wrapper;
  }

  function pilotProfile(resource) {
    const content = $('profile-content');
    const pilot = resource.pilot;
    const overview = profileSection('Standardized comparison profile',
      profileFields(PILOT_FIELDS.map(([key, label]) => [label, pilot[key]])));
    const patterns = profileSection('Normalized triple pattern',
      profileFields(PILOT_TRIPLES.map(([, label, note], index) => {
        const [subject, predicate, object] = pilot.triples[index];
        return [label + ' · ' + note, subject + '  —' + predicate + '→  ' + object];
      })));
    const structure = profileSection('Original schema figure',
      element('p', 'profile-note', 'Published source: ' + pilot.figure.label
        + '. Displayed as published; no reconstruction.'),
      diagram(resource.graph, resource.evidence));
    const sources = element('div', 'access-links');
    for (const item of resource.access) {
      if (item.url) sources.append(external(item.label, item.url));
    }
    if (resource.project && !resource.access.some(item => item.url === resource.project)) {
      sources.append(external('Project', resource.project));
    }
    const access = profileSection('Access and citation', profileFields([
      ['Access modes', [...new Set(resource.access.map(item => item.type))]],
    ]), sources);
    const citation = element('p', 'citation', resource.fields.citation);
    citation.append(document.createTextNode(' '), external('Reference page', resource.research.url));
    access.append(citation);
    content.replaceChildren(tags(resource, true), element('h2', 'profile-title', resource.name),
      element('p', 'team', resource.team), element('p', 'profile-summary', resource.summary),
      overview, patterns, structure, access);
    content.querySelector('h2').id = 'profile-title';
  }

  function profile(resource) {
    if (resource.pilot) {
      pilotProfile(resource);
      return;
    }
    const content = $('profile-content');
    const record = resource.profile;
    const overview = profileSection('Overview and coverage', profileFields([
      ['Reference edition', record.release], ['Resource category', resource.kind],
      ['Spatial coverage', record.coverage], ['Time coverage', record.temporalCoverage],
      ['Data sources', record.dataSources], ['Update schedule', record.updates], ['Profile reviewed', record.reviewed],
    ]));
    const scale = profileSection('Measurements and comparison references', measurementTable(record.measurements));
    if (!record.measurements.some(measure => measure.basis === 'Graph snapshot')) {
      scale.append(element('p', 'profile-note', 'Whole-graph totals unavailable in the reviewed source.'));
    }
    const structure = profileSection('Knowledge structure',
      element('h4', 'structure-kind', {schema: 'Schema', abstract: 'Instance graph · Graph Abstract',
        unavailable: 'Diagram availability'}[resource.graph.kind]),
      diagram(resource.graph, resource.evidence));
    if (record.classes.length || record.predicates.length) {
      const vocabulary = element('details', 'structure-vocabulary');
      vocabulary.append(element('summary', '', 'Types and relationships shown'), profileFields([
        ['Classes and record types', record.classes], ['Relationships and fields', record.predicates],
      ]));
      structure.append(vocabulary);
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
    const access = profileSection('Access and citation', profileFields([
      ['Access modes', [...new Set(resource.access.map(item => item.type))]],
      ['Data and code terms', record.dataTerms?.labels],
    ]), sources);
    if (record.dataTerms) sources.append(external('Data and code terms', record.dataTerms.url));
    const citation = element('p', 'citation', resource.fields.citation);
    citation.append(document.createTextNode(' '), external('Reference page', resource.research.url));
    access.append(citation);
    content.replaceChildren(tags(resource, true), element('h2', 'profile-title', resource.name),
      element('p', 'team', resource.team), element('p', 'profile-summary', resource.summary),
      overview, scale, structure, access);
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

  const fullSizeDialog = element('dialog', 'figure-dialog');
  fullSizeDialog.setAttribute('aria-labelledby', 'figure-dialog-title');
  const fullSizeTitle = element('h2');
  fullSizeTitle.id = 'figure-dialog-title';
  const sizeToggle = element('button', '', 'Actual size');
  sizeToggle.type = 'button';
  const closeFullSize = element('button', '', 'Close figure');
  closeFullSize.type = 'button';
  const fullSizeImage = element('img');
  const figureViewport = element('div', 'figure-viewport');
  figureViewport.tabIndex = 0;
  figureViewport.setAttribute('aria-label', 'Diagram image');
  figureViewport.append(fullSizeImage);
  const fullSizeOptions = element('div', 'figure-dialog-options');
  fullSizeOptions.append(sizeToggle, closeFullSize);
  const fullSizeHeader = element('div', 'figure-dialog-header');
  fullSizeHeader.append(fullSizeTitle, fullSizeOptions);
  fullSizeDialog.append(fullSizeHeader, figureViewport);
  document.body.append(fullSizeDialog);
  closeFullSize.addEventListener('click', () => fullSizeDialog.close());
  sizeToggle.addEventListener('click', () => {
    setActualSize(sizeToggle.getAttribute('aria-pressed') !== 'true');
  });

  function setActualSize(actual) {
    figureViewport.classList.toggle('actual-size', actual);
    sizeToggle.setAttribute('aria-pressed', String(actual));
    sizeToggle.textContent = actual ? 'Fit to window' : 'Actual size';
    figureViewport.scrollTop = 0;
    figureViewport.scrollLeft = 0;
  }

  function showFullSize(image, title) {
    fullSizeTitle.textContent = title;
    fullSizeImage.alt = title;
    fullSizeImage.src = image.currentSrc || image.src;
    setActualSize(false);
    if (!fullSizeDialog.open) fullSizeDialog.showModal();
  }

  function openFromHash() {
    if (fullSizeDialog.open) fullSizeDialog.close();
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

  applyPilotProfiles();
  renderPilot();
  checkboxes('focus', organizationTypes, value => resources.filter(r => r.focus === value).length,
    value => value + ' GeoKGs');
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
