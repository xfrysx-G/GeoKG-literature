window.GEOKG = {
  "resources": [
    {
      "id": "knowwheregraph",
      "name": "KnowWhereGraph",
      "kind": "Data products & platforms",
      "focus": "Scene-oriented",
      "team": "UCSB and collaborators; Janowicz, Hitzler, Schildhauer, Zhu et al.",
      "summary": "Connects environmental and societal datasets through shared spatial references for interdisciplinary discovery and geo-enrichment.",
      "research": {
        "title": "The KnowWhereGraph: A Large-Scale Geo-Knowledge Graph for Interdisciplinary Knowledge Discovery and Geo-Enrichment (2026)",
        "url": "https://doi.org/10.1111/tgis.70184"
      },
      "chapter2": true,
      "extra_papers": [
        {
          "title": "Know, Know Where, KnowWhereGraph (2022)",
          "url": "https://doi.org/10.1002/aaai.12043"
        },
        {
          "title": "Overview paper PDF",
          "url": "https://arxiv.org/pdf/2502.13874"
        },
        {
          "title": "Ontology paper PDF",
          "url": "https://arxiv.org/pdf/2410.13948"
        }
      ],
      "project": "https://knowwheregraph.org/",
      "domains": [
        "Ecology and Environment",
        "Disaster and Emergency",
        "Hydrology and Geoscience",
        "Socioeconomic and Geopolitical"
      ],
      "source": "https://www.knowwheregraph.org/graph/",
      "access": [
        {
          "type": "Queryable API / SPARQL",
          "url": "https://www.knowwheregraph.org/graph/",
          "label": "SPARQL and graph access"
        }
      ],
      "graph": {
        "kind": "schema",
        "topic": "The SOSA observation kernel and spatial indexing",
        "edges": [
          [
            "sosa:Observation",
            "sosa:hasFeatureOfInterest",
            "sosa:FeatureOfInterest"
          ],
          [
            "sosa:Observation",
            "sosa:observedProperty",
            "sosa:ObservableProperty"
          ],
          [
            "sosa:Observation",
            "sosa:madeBySensor",
            "sosa:Sensor"
          ],
          [
            "sosa:Observation",
            "sosa:resultTime",
            "@Observation time"
          ],
          [
            "sosa:FeatureOfInterest",
            "spatial relation",
            "kwg-ont:S2Cell"
          ]
        ],
        "note": "Selected structure redrawn from the source. Unprefixed relation labels describe the source model in plain language.",
        "file": "figures/overview/knowwheregraph.png"
      },
      "fields": {
        "scope": "Cross-domain RDF knowledge graph and reusable ontology kernel.",
        "nodes": "",
        "relations": "",
        "triples": "Over 28 billion in the ontology preprint snapshot; older releases report different totals.",
        "relationCounts": "",
        "studyData": "",
        "entityTypes": "Geospatial feature, region, spatial reference cell, observation, observable property, result.",
        "relationTypes": "Topological spatial relations; SOSA observation, property and result relations.",
        "spatial": "Layer-specific coverage; includes U.S. environmental and societal datasets.",
        "temporal": "",
        "provenance": "Hazards, weather, soils, land use and other layers aligned to a shared spatial framework.",
        "frequency": "",
        "version": "Ontology described in arXiv:2410.13948v1.",
        "license": "",
        "citation": "Zhu et al. (2026). The KnowWhereGraph: A Large-Scale Geo-Knowledge Graph for Interdisciplinary Knowledge Discovery and Geo-Enrichment. Transactions in GIS.",
        "verified": "2 December 2026"
      },
      "evidence": {
        "locator": "Shimizu et al., The KnowWhereGraph Ontology, §4, Fig. 2; abstract",
        "url": "https://arxiv.org/pdf/2410.13948#page=6"
      }
    },
    {
      "id": "dde-geoscience-knowledge-graph",
      "name": "DDE Geoscience Knowledge Graph",
      "kind": "Data products & platforms",
      "focus": "Scene-oriented",
      "team": "IUGS Deep-time Digital Earth programme",
      "summary": "Organises geoscience concepts and disciplinary knowledge within the Deep-time Digital Earth programme.",
      "research": {
        "title": "Methodology, progress and challenges of geoscience knowledge graph in International Big Science Program of Deep-Time Digital Earth",
        "url": "https://www.geogsci.com/EN/abstract/article/1009-637X/73547"
      },
      "chapter2": false,
      "extra_papers": [
        {
          "title": "DDE KG Editor data access",
          "url": "https://doi.org/10.1002/gdj3.245"
        }
      ],
      "project": "https://www.ddeworld.org/",
      "domains": [
        "Hydrology and Geoscience",
        "Ecology and Environment"
      ],
      "source": "https://www.geogsci.com/EN/abstract/article/1009-637X/73547",
      "access": [
        {
          "type": "Downloadable",
          "label": "DDE GeoOpenKG · selected geoscience graphs",
          "url": "https://www.ddeworld.org/products/ddeinaction/detail/30"
        }
      ],
      "graph": {
        "kind": "schema",
        "topic": "Geoscience concepts and their attributes",
        "edges": [
          [
            "Geoscience concept",
            "attribute relationship",
            "@Concept attribute"
          ],
          [
            "Geoscience concept",
            "semantic, temporal or spatial association",
            "Geoscience concept"
          ],
          [
            "Instance node",
            "instance relationship",
            "Geoscience concept"
          ],
          [
            "Instance node",
            "attribute relationship",
            "@Instance property"
          ]
        ],
        "note": "Conceptual metamodel. Instance node is a category in the metamodel; no named resource instance is shown.",
        "file": "figures/overview/dde-geoscience-knowledge-graph.png"
      },
      "fields": {
        "scope": "DDE includes foundational, discipline-specific and application graphs. GeoOpenKG offers downloads for selected graphs.",
        "nodes": "73,382 instances in the Spatial Ontology component (§4.2, Zhu et al. 2025).",
        "relations": "",
        "triples": "",
        "relationCounts": "Spatial Ontology: 38 concepts and 51 relationships. Time Ontology: 41 concepts, 42 object properties and 44 data properties (§4.2).",
        "studyData": "",
        "entityTypes": "Concept nodes, attribute nodes, instance nodes, instance properties.",
        "relationTypes": "Concept and instance relations, attribute links and ontology-to-instance links.",
        "spatial": "Discipline- and application-dependent, e.g. stratigraphic or geological collections.",
        "temporal": "Deep-time scope; temporal detail depends on the discipline and source.",
        "provenance": "DDE domain experts and curated data. The chronology subgraph draws on 60 geological time scales published from 1893 to 2022.",
        "frequency": "",
        "version": "Zhu et al. (2025), §4.2 component snapshots.",
        "license": "",
        "citation": "Zhu et al. (2025). Methodology, progress and challenges of geoscience knowledge graph in International Big Science Program of Deep-Time Digital Earth. Journal of Geographical Sciences, 35(5), 1132–1156.",
        "verified": "3 December 2026"
      },
      "evidence": {
        "locator": "Zhu et al. (2025), §2.2 and Fig. 1",
        "url": "https://www.geogsci.com/EN/abstract/article/1009-637X/73547"
      }
    },
    {
      "id": "the-world-avatar",
      "name": "The World Avatar",
      "kind": "Data products & platforms",
      "focus": "Process-oriented",
      "team": "University of Cambridge, CARES and collaborators; Markus Kraft et al.",
      "summary": "A dynamic knowledge graph and software-agent ecosystem linking physical assets, observations and computational models in digital twins.",
      "research": {
        "title": "Universal Digital Twin: A Dynamic Knowledge Graph (2021)",
        "url": "https://doi.org/10.1017/dce.2021.10"
      },
      "chapter2": false,
      "extra_papers": [
        {
          "title": "The World Avatar book chapter, author PDF",
          "url": "https://como.ceb.cam.ac.uk/media/preprints/c4e-preprint-277.pdf"
        },
        {
          "title": "The World Avatar book chapter, publisher",
          "url": "https://doi.org/10.1007/978-3-030-86215-2_4"
        }
      ],
      "project": "https://github.com/cambridge-cares/TheWorldAvatar",
      "domains": [
        "Urban and Built Environment",
        "Ecology and Environment",
        "Disaster and Emergency"
      ],
      "source": "https://como.ceb.cam.ac.uk/research/twa/",
      "access": [
        {
          "type": "Code Available",
          "url": "https://github.com/cambridge-cares/TheWorldAvatar",
          "label": "Platform source code"
        }
      ],
      "graph": {
        "kind": "schema",
        "topic": "The World Avatar building and location ontology module",
        "edges": [
          [
            "dabgeo:Building",
            "rdfs:subClassOf",
            "Property"
          ],
          [
            "Flat",
            "rdfs:subClassOf",
            "Property"
          ],
          [
            "dabgeo:Building",
            "hasOntoCityGMLRepresentation",
            "OntoCityGML building"
          ],
          [
            "Property",
            "has address",
            "icontact:Address"
          ],
          [
            "dabgeo:Building",
            "hasIdentifier",
            "@Building identifier"
          ]
        ],
        "note": "One published domain module of The World Avatar. The platform links multiple domain ontologies.",
        "file": "figures/overview/the-world-avatar.png",
        "originalFigure": {
          "file": "figures/world-avatar-2021-fig1.png",
          "title": "Fig. 1 · Dynamic knowledge graph components",
          "credit": "Akroyd et al. (2021), Data-Centric Engineering.",
          "publication": "https://doi.org/10.1017/dce.2021.10",
          "license": "CC BY 4.0",
          "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
        }
      },
      "fields": {
        "scope": "Distributed digital-twin architecture; the graph is built by deployment.",
        "nodes": "",
        "relations": "",
        "triples": "",
        "relationCounts": "",
        "studyData": "",
        "entityTypes": "Ontological concepts, real-world instances, agents and scenario-specific instances.",
        "relationTypes": "Concept/instance links and agent operations; domain predicates vary.",
        "spatial": "Demonstrations include urban systems and shipping emissions in Singapore and UK energy infrastructure.",
        "temporal": "Current-state base world and hypothetical parallel worlds, with time-dependent data where available.",
        "provenance": "Domain ontologies, operational data and agent-generated model outputs.",
        "frequency": "Depends on the data source and agent in each deployment.",
        "version": "",
        "license": "",
        "citation": "Akroyd, Mosbach, Bhave and Kraft (2021). Universal Digital Twin: A Dynamic Knowledge Graph. Data-Centric Engineering, 2, e14.",
        "verified": "2 December 2026"
      },
      "evidence": {
        "locator": "Hofmeister et al. (2024), §3.2.4 and Figs. 8–9",
        "url": "https://doi.org/10.1017/dce.2024.11"
      }
    },
    {
      "id": "geoconnex",
      "name": "Geoconnex",
      "kind": "Data products & platforms",
      "focus": "Scene-oriented",
      "team": "Internet of Water Coalition, USGS and partners",
      "summary": "Connects hydrologic features with distributed water data using persistent identifiers and linked-data knowledge graphs.",
      "research": {
        "title": "Geoconnex knowledge graph access documentation",
        "url": "https://docs.geoconnex.us/access/overview/"
      },
      "chapter2": false,
      "extra_papers": [],
      "project": "https://geoconnex.us/",
      "domains": [
        "Hydrology and Geoscience",
        "Ecology and Environment"
      ],
      "source": "https://docs.geoconnex.us/access/overview/",
      "access": [
        {
          "type": "Downloadable",
          "url": "https://docs.geoconnex.us/access/overview/",
          "label": "Graph data dumps"
        },
        {
          "type": "Queryable API / SPARQL",
          "url": "https://docs.geoconnex.us/access/examples/datasets/",
          "label": "Documented query services"
        }
      ],
      "graph": {
        "kind": "schema",
        "topic": "Hydrologic feature, geometry and dataset",
        "edges": [
          [
            "schema:Place",
            "schema:subjectOf",
            "schema:Dataset"
          ],
          [
            "schema:Dataset",
            "schema:about",
            "schema:Place"
          ],
          [
            "schema:Place",
            "gsp:hasGeometry",
            "Geometry"
          ],
          [
            "Geometry",
            "gsp:asWKT",
            "@gsp:wktLiteral"
          ],
          [
            "schema:Place",
            "schema:name",
            "@Name"
          ]
        ],
        "note": "Selected structure redrawn from the source. Unprefixed relation labels describe the source model in plain language.",
        "file": "figures/overview/geoconnex.png"
      },
      "fields": {
        "scope": "Linked metadata graph and reference-feature service.",
        "nodes": "",
        "relations": "",
        "triples": "",
        "relationCounts": "",
        "studyData": "",
        "entityTypes": "schema:Place, schema:Dataset, hydrologic reference features and providers.",
        "relationTypes": "schema:about, schema:subjectOf, plus hydrologic relations where published.",
        "spatial": "North America; the documented U.S. reference system covers waterways and monitoring features.",
        "temporal": "Observations and datasets have provider-defined time coverage.",
        "provenance": "Harvester indexes contributor JSON-LD; stable feature URIs let multiple providers refer to the same feature.",
        "frequency": "",
        "version": "",
        "license": "Provider-specific terms apply to the underlying data.",
        "citation": "Internet of Water Coalition, USGS and partners. Geoconnex knowledge graph access documentation.",
        "verified": "2 December 2026"
      },
      "evidence": {
        "locator": "Geoconnex JSON-LD primer, Features and Datasets",
        "url": "https://docs.geoconnex.us/reference/data-formats/jsonld/primer/feature/"
      }
    },
    {
      "id": "ocean-data-information-system",
      "name": "Ocean Data Information System",
      "kind": "Data products & platforms",
      "focus": "Scene-oriented",
      "team": "UNESCO-IOC International Oceanographic Data and Information Exchange",
      "summary": "Federates ocean information systems through interoperable metadata and a shared discovery knowledge graph.",
      "research": {
        "title": "ODIS architecture and implementation",
        "url": "https://github.com/iodepo/odis-arch"
      },
      "chapter2": false,
      "extra_papers": [],
      "project": "https://odis.org/overview/",
      "domains": [
        "Hydrology and Geoscience",
        "Ecology and Environment",
        "Transportation and Maritime"
      ],
      "source": "https://github.com/iodepo/odis-arch",
      "access": [
        {
          "type": "Queryable API / SPARQL",
          "url": "https://book.odis.org/gettingStarted.html",
          "label": "ODIS SPARQL endpoint documentation"
        }
      ],
      "graph": {
        "kind": "schema",
        "topic": "ODIS dataset metadata",
        "edges": [
          [
            "schema:Dataset",
            "schema:provider",
            "schema:Organization"
          ],
          [
            "schema:Dataset",
            "schema:spatialCoverage",
            "schema:Place"
          ],
          [
            "schema:Dataset",
            "schema:distribution",
            "schema:DataDownload"
          ],
          [
            "schema:Dataset",
            "schema:name",
            "@Dataset title"
          ],
          [
            "schema:Dataset",
            "schema:temporalCoverage",
            "@Coverage period"
          ]
        ],
        "note": "Selected structure redrawn from the source. Unprefixed relation labels describe the source model in plain language.",
        "file": "figures/overview/ocean-data-information-system.png"
      },
      "fields": {
        "scope": "Federation-wide discovery graph; partner systems retain their records.",
        "nodes": "",
        "relations": "",
        "triples": "",
        "relationCounts": "",
        "studyData": "",
        "entityTypes": "Datasets and other ocean resources, organizations, places and distribution links.",
        "relationTypes": "Metadata links such as schema:publisher, schema:spatialCoverage and schema:distribution.",
        "spatial": "International federation, with spatial coverage set by each partner record.",
        "temporal": "Record-specific metadata and data time spans.",
        "provenance": "Schema.org JSON-LD embedded by partner providers and harvested by ODIS.",
        "frequency": "Partner-defined publication and harvest schedules.",
        "version": "",
        "license": "",
        "citation": "UNESCO-IOC International Oceanographic Data and Information Exchange. ODIS architecture and implementation.",
        "verified": "2 December 2026"
      },
      "evidence": {
        "locator": "ODIS Core 2b: Datasets, schema.org JSON-LD pattern",
        "url": "https://book.odis.org/thematics/dataset/index.html"
      }
    },
    {
      "id": "km4city-snap4city",
      "name": "Km4City / Snap4City",
      "kind": "Data products & platforms",
      "focus": "Scene-oriented",
      "team": "DISIT Lab, University of Florence; Paolo Nesi and collaborators",
      "summary": "An RDF city knowledge model and smart-city platform connecting transport, services, sensors and urban resources.",
      "research": {
        "title": "Km4City Ontology Building vs Data Harvesting and Cleaning for Smart-city Services",
        "url": "https://arxiv.org/abs/1508.01086"
      },
      "chapter2": false,
      "extra_papers": [
        {
          "title": "Snap4City ontology release and documentation",
          "url": "https://www.snap4city.org/drupal/node/19"
        }
      ],
      "project": "https://www.snap4city.org/",
      "domains": [
        "Urban and Built Environment",
        "Transportation and Maritime",
        "Ecology and Environment"
      ],
      "source": "https://arxiv.org/abs/1508.01086",
      "access": [
        {
          "type": "Queryable API / SPARQL",
          "url": "https://www.snap4city.org/drupal/node/737",
          "label": "ServiceMap API documentation"
        }
      ],
      "graph": {
        "kind": "schema",
        "topic": "Administrative roads and road-network connectivity",
        "edges": [
          [
            "AdministrativeRoad",
            "hasRoadElement",
            "RoadElement"
          ],
          [
            "AdministrativeRoad",
            "coincideWith",
            "Road"
          ],
          [
            "RoadElement",
            "formAdminRoad",
            "AdministrativeRoad"
          ],
          [
            "RoadElement",
            "startsAtNode",
            "Node"
          ],
          [
            "RoadElement",
            "endsAtNode",
            "Node"
          ],
          [
            "Node",
            "geo:lat",
            "@Latitude"
          ],
          [
            "Node",
            "geo:long",
            "@Longitude"
          ]
        ],
        "note": "Selected structure redrawn from the source. Unprefixed relation labels describe the source model in plain language.",
        "file": "figures/overview/km4city-snap4city.png"
      },
      "fields": {
        "scope": "Km4City ontology and its original municipal RDF integration; Snap4City deployments vary.",
        "nodes": "",
        "relations": "",
        "triples": "More than 81 million in the initial repository described in the 2015 paper.",
        "relationCounts": "",
        "studyData": "",
        "entityTypes": "Road, AdministrativeRoad, RoadElement, Node, Junction, public services and sensor observations.",
        "relationTypes": "hasRoadElement, formAdminRoad, coincideWith, startsAtNode and endsAtNode.",
        "spatial": "Original deployment in Florence and Tuscany, Italy.",
        "temporal": "",
        "provenance": "Road, administrative, service and transit data plus real-time feeds such as parking and mobility.",
        "frequency": "Operational sensors update separately from the base municipal graph.",
        "version": "Km4City ontology documentation v1.6.6. Triple count refers to the 2015 research repository.",
        "license": "",
        "citation": "Bellini, Benigni, Billero, Nesi and Rauch (2015). Km4City Ontology Building vs Data Harvesting and Cleaning for Smart-city Services. arXiv:1508.01086.",
        "verified": "3 December 2026"
      },
      "evidence": {
        "locator": "Bellini et al. (2015), §II Street Guide and Fig. 2",
        "url": "https://arxiv.org/pdf/1508.01086#page=4"
      }
    },
    {
      "id": "yago2geo",
      "name": "YAGO2geo",
      "kind": "Data products & platforms",
      "focus": "Fact-oriented",
      "team": "University of Athens; Nikos Karalis, Georgios Mandilaras, Manolis Koubarakis",
      "summary": "Extends YAGO2 with detailed geographic geometries and spatial relations for geometry-aware queries.",
      "research": {
        "title": "Extending the YAGO2 knowledge graph with precise geospatial knowledge (2019)",
        "url": "https://cgi.di.uoa.gr/~koubarak/publications/2019/yago2geo_iswc2019.pdf"
      },
      "chapter2": true,
      "extra_papers": [],
      "project": "https://yago2geo.di.uoa.gr/",
      "domains": [
        "General Geographic Knowledge",
        "Urban and Built Environment",
        "Hydrology and Geoscience"
      ],
      "source": "https://yago2geo.di.uoa.gr/",
      "access": [
        {
          "type": "Downloadable",
          "url": "https://yago2geo.di.uoa.gr/",
          "label": "YAGO2geo releases"
        }
      ],
      "graph": {
        "kind": "schema",
        "topic": "Geographic classes and geometric representations",
        "edges": [
          [
            "Geographic entity",
            "rdfs:label",
            "@Place name"
          ],
          [
            "Geographic entity",
            "hasLatitude",
            "@Latitude"
          ],
          [
            "Geographic entity",
            "hasLongitude",
            "@Longitude"
          ],
          [
            "Geographic entity",
            "geo:hasGeometry",
            "geo:Geometry"
          ],
          [
            "geo:Geometry",
            "geo:asWKT",
            "@WKT literal"
          ],
          [
            "Geographic entity",
            "isLocatedIn",
            "Administrative unit"
          ]
        ],
        "note": "Selected structure redrawn from the source. Unprefixed relation labels describe the source model in plain language.",
        "file": "figures/overview/yago2geo.png"
      },
      "fields": {
        "scope": "Extension of YAGO2 integrating precise geometry with existing geographic entities.",
        "nodes": "",
        "relations": "",
        "triples": "",
        "relationCounts": "",
        "studyData": "",
        "entityTypes": "Administrative units, other geographic features and geometries.",
        "relationTypes": "Labels, coordinates, containment, geometry and source alignment.",
        "spatial": "Global administrative geographies with additional national datasets and selected OSM features.",
        "temporal": "",
        "provenance": "YAGO2, GADM, Greek, Irish and UK administrative data, and selected OpenStreetMap data.",
        "frequency": "",
        "version": "ISWC 2019 description.",
        "license": "The project page declares CC BY 4.0. Consult the upstream terms for GADM, OpenStreetMap and national datasets.",
        "citation": "University of Athens; Nikos Karalis, Georgios Mandilaras, Manolis Koubarakis. Extending the YAGO2 knowledge graph with precise geospatial knowledge (2019).",
        "verified": "3 December 2026"
      },
      "evidence": {
        "locator": "Karalis et al. (2019), Fig. 2 and the Lamia triples, §§4–6",
        "url": "https://cgi.di.uoa.gr/~koubarak/publications/2019/yago2geo_iswc2019.pdf#page=14"
      }
    },
    {
      "id": "worldkg",
      "name": "WorldKG",
      "kind": "Data products & platforms",
      "focus": "Fact-oriented",
      "team": "Dsouza, Tempelmeier, Yu, Gottschalk and Demidova",
      "summary": "Builds a geographic knowledge graph from OpenStreetMap, with an ontology that makes heterogeneous tags and entity types easier to query.",
      "research": {
        "title": "WorldKG: A World-Scale Geographic Knowledge Graph (2021)",
        "url": "https://arxiv.org/abs/2109.10036"
      },
      "chapter2": true,
      "extra_papers": [],
      "project": "https://www.dsis.uni-bonn.de/worldkg/de",
      "domains": [
        "General Geographic Knowledge",
        "Urban and Built Environment",
        "Transportation and Maritime"
      ],
      "source": "https://zenodo.org/records/4953986",
      "access": [
        {
          "type": "Downloadable",
          "url": "https://zenodo.org/records/4953986",
          "label": "RDF and ontology downloads"
        }
      ],
      "graph": {
        "kind": "schema",
        "topic": "WorldKG feature hierarchy, geometry and OSM links",
        "edges": [
          [
            "wkgs:Restaurant",
            "rdfs:subClassOf",
            "wkgs:WKGObject"
          ],
          [
            "wkgs:WKGObject",
            "wkgs:spatialObject",
            "geo:SpatialObject"
          ],
          [
            "sf:Point",
            "rdfs:subClassOf",
            "geo:SpatialObject"
          ],
          [
            "geo:SpatialObject",
            "geo:asWKT",
            "@geo:wktLiteral"
          ],
          [
            "wkgs:WKGObject",
            "wkgs:osmLink",
            "OpenStreetMap object"
          ],
          [
            "wkgs:WKGObject",
            "rdfs:label",
            "@Feature name"
          ]
        ],
        "note": "Selected structure redrawn from the source. Unprefixed relation labels describe the source model in plain language.",
        "file": "figures/overview/worldkg.png"
      },
      "fields": {
        "scope": "Global geographic RDF graph generated from an OpenStreetMap snapshot.",
        "nodes": "113,444,975 entities in WorldKG V1.0.",
        "relations": "",
        "triples": "828,550,751 triples in WorldKG V1.0.",
        "relationCounts": "33 top-level classes, 1,143 subclasses and 1,820 unique properties; 40 Wikidata and 21 DBpedia class links.",
        "studyData": "",
        "entityTypes": "WorldKG spatial objects, tag-derived feature classes and GeoSPARQL geometries.",
        "relationTypes": "RDF type and subclass, feature geometry, OSM source and external class alignment.",
        "spatial": "188 countries in the June 2021 release described in the paper.",
        "temporal": "",
        "provenance": "OpenStreetMap entities and tags, with alignments to Wikidata and DBpedia.",
        "frequency": "",
        "version": "WorldKG V1.0, June 2021.",
        "license": "OpenStreetMap attribution and Open Database License (ODbL 1.0) apply to this derived database. Individual database contents are under DbCL 1.0, as stated in the v1.0 archive.",
        "citation": "Dsouza, Tempelmeier, Yu, Gottschalk and Demidova. WorldKG: A World-Scale Geographic Knowledge Graph (2021).",
        "verified": "3 December 2026"
      },
      "evidence": {
        "locator": "Dsouza et al. (2021), Fig. 1 and §4.3, Listing 1",
        "url": "https://arxiv.org/pdf/2109.10036#page=4"
      }
    },
    {
      "id": "strakg",
      "name": "Stratigraphic Knowledge Graph (StraKG)",
      "kind": "Research works",
      "focus": "Fact-oriented",
      "team": "China University of Geosciences and University of Idaho; Wenjia Li and colleagues",
      "summary": "Connects Chinese lithostratigraphic units with rock types, geologic time and provincial distribution to support stratigraphic correlation.",
      "research": {
        "title": "A hybrid knowledge graph for efficient exploration of lithostratigraphic information in open text data (2024)",
        "url": "https://www.sciencedirect.com/science/article/pii/S2590197424000119"
      },
      "chapter2": false,
      "extra_papers": [],
      "project": "https://github.com/IGCCP/StraKG",
      "domains": [
        "Hydrology and Geoscience"
      ],
      "source": "https://github.com/IGCCP/StraKG",
      "access": [
        {
          "type": "Downloadable",
          "url": "https://github.com/IGCCP/StraKG/blob/main/Instances.csv",
          "label": "Stratigraphic instance data (CSV)"
        },
        {
          "type": "Downloadable",
          "url": "https://github.com/IGCCP/StraKG/blob/main/instance.ttl",
          "label": "Stratigraphic instance records (Turtle)"
        },
        {
          "type": "Downloadable",
          "url": "https://zenodo.org/records/7570272",
          "label": "Archived StraKG research files (Zenodo)"
        }
      ],
      "fields": {
        "scope": "Domain-specific research graph with a geological schema layer and lithostratigraphic instances.",
        "nodes": "",
        "relations": "",
        "triples": "",
        "relationCounts": "",
        "studyData": "The paper evaluates stratigraphic correlation, the distribution of ophiolite in China, and the spatiotemporal coverage of the source data.",
        "entityTypes": "Lithostratigraphic units (including formations, groups and members), rock types, geologic time and provinces.",
        "relationTypes": "contain connects strata to rocks, hasGeotime connects strata to a geologic-time node, and islocated connects strata to a province.",
        "spatial": "China. The published implementation links strata to provincial administrative units.",
        "temporal": "Units are linked to geologic time through the authors’ geotime codes.",
        "provenance": "Geological dictionaries for community terminology and Chinese Baidu Encyclopedia text for instances.",
        "frequency": "Archived January 2023 research files; the journal article appeared in 2024.",
        "version": "2024 journal study; research files archived at Zenodo (10.5281/zenodo.7570272).",
        "license": "MIT license for the authors’ GitHub repository. Consult the applicable terms for upstream encyclopedia material.",
        "citation": "Li, W., Ma, X., Wang, X., Wu, L., Salati, S., & Xie, Z. (2024). A hybrid knowledge graph for efficient exploration of lithostratigraphic information in open text data. Applied Computing and Geosciences, 22, 100164. doi:10.1016/j.acags.2024.100164.",
        "verified": "3 December 2026"
      },
      "graph": {
        "kind": "schema",
        "topic": "Lithostratigraphic units, rock types, geologic time and location",
        "edges": [
          [
            "Strata",
            "contain",
            "Rock"
          ],
          [
            "Strata",
            "hasGeotime",
            "Geotime"
          ],
          [
            "Strata",
            "islocated",
            "Province"
          ],
          [
            "Strata",
            "cn",
            "@Chinese name"
          ],
          [
            "Strata",
            "yn",
            "@English name"
          ],
          [
            "Strata",
            "code",
            "@Unit code"
          ]
        ],
        "note": "Selected property-graph node labels, relationship types and attributes from the authors’ published implementation.",
        "file": "figures/overview/strakg.png"
      },
      "evidence": {
        "locator": "Li et al. (2024); authors’ StraKG implementation, main.py lines 100–137",
        "url": "https://github.com/IGCCP/StraKG/blob/main/main.py#L100-L137"
      }
    },
    {
      "id": "linkedgeodata",
      "name": "LinkedGeoData",
      "kind": "Data products & platforms",
      "focus": "Fact-oriented",
      "team": "Leipzig AKSW; Stadler, Lehmann, Höffner and Auer",
      "summary": "Publishes OpenStreetMap features as RDF linked data and connects spatial entities to external knowledge bases.",
      "research": {
        "title": "LinkedGeoData: A Core for a Web of Spatial Open Data (2012)",
        "url": "https://doi.org/10.3233/SW-2011-0052"
      },
      "chapter2": true,
      "extra_papers": [
        {
          "title": "LinkedGeoData conversion code",
          "url": "https://github.com/GeoKnow/LinkedGeoData"
        }
      ],
      "project": "https://linkedgeodata.org/",
      "domains": [
        "General Geographic Knowledge",
        "Urban and Built Environment",
        "Transportation and Maritime"
      ],
      "source": "https://doi.org/10.3233/SW-2011-0052",
      "access": [
        {
          "type": "Downloadable",
          "label": "LinkedGeoData RDF archives and license",
          "url": "https://linkedgeodata.org/docs/downloads.html"
        },
        {
          "type": "Queryable API / SPARQL",
          "label": "LinkedGeoData regional SPARQL access information",
          "url": "https://linkedgeodata.org/docs/online-access.html"
        }
      ],
      "graph": {
        "kind": "schema",
        "topic": "OpenStreetMap way types, members and geometry",
        "edges": [
          [
            "lgdo:Way",
            "lgdo:directType",
            "LinkedGeoData class"
          ],
          [
            "lgdo:Way",
            "lgdo:hasNodes",
            "rdf:Seq"
          ],
          [
            "lgdo:Way",
            "georss:linestring (open way)",
            "@Coordinate sequence"
          ],
          [
            "lgdo:Way",
            "georss:polygon (closed way)",
            "@Polygon coordinates"
          ],
          [
            "rdf:Seq",
            "ordered member",
            "OSM node"
          ],
          [
            "OSM node",
            "geo:geometry",
            "@Point geometry"
          ]
        ],
        "note": "Selected structure redrawn from the source. Unprefixed relation labels describe the source model in plain language.",
        "file": "figures/overview/linkedgeodata.png"
      },
      "fields": {
        "scope": "Historical OpenStreetMap-derived RDF releases and documented regional services.",
        "nodes": "",
        "relations": "",
        "triples": "",
        "relationCounts": "",
        "studyData": "",
        "entityTypes": "OSM nodes and ways, tag-derived classes and external geographic resources.",
        "relationTypes": "rdf:type, lgdo:directType, GeoRSS geometry and cross-graph identity links.",
        "spatial": "Global OpenStreetMap coverage at the snapshot used by the study.",
        "temporal": "",
        "provenance": "OpenStreetMap elements, tags and geometry, aligned with sources including DBpedia and GeoNames.",
        "frequency": "Archived releases. The project no longer publishes new full-planet datasets.",
        "version": "2012 paper; service access and release contents vary.",
        "license": "ODbL for the OSM-derived data. The project lists map icons used by the SPARQL services separately under CC0.",
        "citation": "Leipzig AKSW; Stadler, Lehmann, Höffner and Auer. LinkedGeoData: A Core for a Web of Spatial Open Data (2012).",
        "verified": "3 December 2026"
      },
      "evidence": {
        "locator": "Stadler et al. (2012), §5.1 and Listing 3",
        "url": "https://www.semantic-web-journal.net/sites/default/files/swj173_0.pdf#page=7"
      }
    },
    {
      "id": "wikidata-geographic-knowledge",
      "name": "Wikidata geographic knowledge",
      "kind": "Data products & platforms",
      "focus": "Fact-oriented",
      "team": "Wikimedia community; Denny Vrandečić and Markus Krötzsch",
      "summary": "The geographic part of a general-purpose collaborative knowledge graph, including places, coordinates and administrative relationships.",
      "research": {
        "title": "Wikidata: A Free Collaborative Knowledgebase (2014)",
        "url": "https://doi.org/10.1145/2629489"
      },
      "chapter2": false,
      "extra_papers": [
        {
          "title": "Wikidata paper PDF",
          "url": "https://iccl.inf.tu-dresden.de/w/images/8/89/Wikidata-CACM-2014.pdf"
        }
      ],
      "project": "https://query.wikidata.org/",
      "domains": [
        "General Geographic Knowledge",
        "Urban and Built Environment",
        "Socioeconomic and Geopolitical"
      ],
      "source": "https://www.wikidata.org/wiki/Wikidata:Data_access",
      "access": [
        {
          "type": "Downloadable",
          "url": "https://www.wikidata.org/wiki/Wikidata:Database_download",
          "label": "Wikidata dumps"
        },
        {
          "type": "Queryable API / SPARQL",
          "url": "https://query.wikidata.org/",
          "label": "Wikidata Query Service"
        }
      ],
      "graph": {
        "kind": "schema",
        "topic": "Geographic item statements",
        "edges": [
          [
            "Place item",
            "P31 · instance of",
            "Place class"
          ],
          [
            "Place item",
            "P131 · administrative location",
            "Administrative area item"
          ],
          [
            "Place item",
            "P625 · coordinate location",
            "@Globe coordinate"
          ]
        ],
        "note": "Selected structure redrawn from the source. Unprefixed relation labels describe the source model in plain language.",
        "file": "figures/overview/wikidata-geographic-knowledge.png"
      },
      "fields": {
        "scope": "Geographic subset of a general-purpose continuously edited knowledge base.",
        "nodes": "",
        "relations": "",
        "triples": "",
        "relationCounts": "",
        "studyData": "",
        "entityTypes": "Place items, administrative-area items, class items, statements, qualifiers and references.",
        "relationTypes": "P31 (instance of), P131 (located in administrative entity), P625 (coordinate location).",
        "spatial": "Global, with uneven contributor and import coverage.",
        "temporal": "Historical and present-day features; values may carry time qualifiers.",
        "provenance": "Community editing and imports, with statement-level sourcing supported by the model.",
        "frequency": "Continuously edited; data releases and query service freshness differ.",
        "version": "",
        "license": "CC0 for Wikidata structured data.",
        "citation": "Wikimedia community; Denny Vrandečić and Markus Krötzsch. Wikidata: A Free Collaborative Knowledgebase (2014).",
        "verified": "2 December 2026"
      },
      "evidence": {
        "locator": "Wikidata Data Model and geographic properties P31, P131 and P625",
        "url": "https://www.wikidata.org/wiki/Wikidata:Data_model"
      }
    },
    {
      "id": "dbpedia-geographic-knowledge",
      "name": "DBpedia geographic knowledge",
      "kind": "Data products & platforms",
      "focus": "Fact-oriented",
      "team": "DBpedia community; Lehmann, Auer, Bizer and collaborators",
      "summary": "The geographic part of a multilingual general knowledge graph extracted from Wikipedia, supporting place linking and cross-domain queries.",
      "research": {
        "title": "DBpedia: A Large-Scale, Multilingual Knowledge Base Extracted from Wikipedia (2015)",
        "url": "https://doi.org/10.3233/SW-140134"
      },
      "chapter2": false,
      "extra_papers": [
        {
          "title": "DBpedia paper PDF",
          "url": "https://journals.sagepub.com/doi/pdf/10.3233/SW-140134"
        },
        {
          "title": "Latest Core release documentation",
          "url": "https://www.dbpedia.org/resources/latest-core/"
        }
      ],
      "project": "https://www.dbpedia.org/",
      "domains": [
        "General Geographic Knowledge",
        "Urban and Built Environment",
        "Socioeconomic and Geopolitical"
      ],
      "source": "https://www.dbpedia.org/resources/",
      "access": [
        {
          "type": "Downloadable",
          "url": "https://www.dbpedia.org/resources/",
          "label": "DBpedia downloads"
        },
        {
          "type": "Queryable API / SPARQL",
          "url": "https://dbpedia.org/sparql",
          "label": "DBpedia SPARQL endpoint"
        }
      ],
      "graph": {
        "kind": "schema",
        "topic": "Populated places and countries in DBpedia",
        "edges": [
          [
            "dbo:PopulatedPlace",
            "rdfs:subClassOf",
            "dbo:Place"
          ],
          [
            "dbo:Country",
            "rdfs:subClassOf",
            "dbo:PopulatedPlace"
          ],
          [
            "dbo:PopulatedPlace",
            "dbo:country",
            "dbo:Country"
          ],
          [
            "dbo:Place",
            "geo:lat",
            "@Latitude"
          ],
          [
            "dbo:Place",
            "geo:long",
            "@Longitude"
          ]
        ],
        "note": "Selected structure redrawn from the source. Unprefixed relation labels describe the source model in plain language.",
        "file": "figures/overview/dbpedia-geographic-knowledge.png"
      },
      "fields": {
        "scope": "Place-related portion of the general DBpedia graph; size depends on release and language.",
        "nodes": "",
        "relations": "",
        "triples": "",
        "relationCounts": "",
        "studyData": "",
        "entityTypes": "dbo:Place, dbo:PopulatedPlace, dbo:Country and other mapped geographic classes.",
        "relationTypes": "Place-type hierarchy, country links and geographic coordinate properties.",
        "spatial": "Global and multilingual, with coverage inherited from Wikipedia and mappings.",
        "temporal": "",
        "provenance": "Wikipedia infobox mappings and other structured extraction; linked external RDF resources.",
        "frequency": "Latest Core extraction is normally run monthly according to the DBpedia release documentation.",
        "version": "Latest Core release series. Use the date-stamped Databus release for a reproducible snapshot.",
        "license": "Use the data license stated for the chosen DBpedia release.",
        "citation": "DBpedia community; Lehmann, Auer, Bizer and collaborators. DBpedia: A Large-Scale, Multilingual Knowledge Base Extracted from Wikipedia (2015).",
        "verified": "3 December 2026"
      },
      "evidence": {
        "locator": "DBpedia Ontology: Place and Country; Lehmann et al. (2015)",
        "url": "https://dbpedia.org/ontology/Place"
      }
    },
    {
      "id": "geonames-linked-data",
      "name": "GeoNames Linked Data",
      "kind": "Data products & platforms",
      "focus": "Fact-oriented",
      "team": "GeoNames project",
      "summary": "Provides geographic names, feature types and administrative relationships through stable entity identifiers and RDF representations.",
      "research": {
        "title": "GeoNames Ontology and Semantic Web documentation",
        "url": "https://www.geonames.org/ontology/documentation.html"
      },
      "chapter2": true,
      "extra_papers": [],
      "project": "https://www.geonames.org/ontology/documentation.html",
      "domains": [
        "General Geographic Knowledge",
        "Urban and Built Environment",
        "Hydrology and Geoscience"
      ],
      "source": "https://www.geonames.org/ontology/documentation.html",
      "access": [
        {
          "type": "Downloadable",
          "url": "https://download.geonames.org/export/dump/",
          "label": "Gazetteer data exports"
        },
        {
          "type": "Queryable API / SPARQL",
          "url": "https://www.geonames.org/export/web-services.html",
          "label": "GeoNames web services"
        }
      ],
      "graph": {
        "kind": "schema",
        "topic": "The GeoNames feature record",
        "edges": [
          [
            "gn:Feature",
            "gn:featureClass",
            "gn:Class"
          ],
          [
            "gn:Feature",
            "gn:featureCode",
            "gn:Code"
          ],
          [
            "gn:Feature",
            "gn:parentFeature",
            "gn:Feature"
          ],
          [
            "gn:Feature",
            "gn:name",
            "@Place name"
          ],
          [
            "gn:Feature",
            "wgs84_pos:lat",
            "@Latitude"
          ],
          [
            "gn:Feature",
            "wgs84_pos:long",
            "@Longitude"
          ]
        ],
        "note": "Selected structure redrawn from the source. Unprefixed relation labels describe the source model in plain language.",
        "file": "figures/overview/geonames-linked-data.png"
      },
      "fields": {
        "scope": "Global gazetteer available as linked data, with individual feature records.",
        "nodes": "More than 11 million geographic names/features are described on the ontology page.",
        "relations": "",
        "triples": "",
        "relationCounts": "",
        "studyData": "",
        "entityTypes": "gn:Feature, gn:Class, gn:Code, administrative areas and coordinates.",
        "relationTypes": "gn:featureClass, gn:featureCode, gn:parentFeature, wgs84_pos:lat and wgs84_pos:long.",
        "spatial": "Worldwide.",
        "temporal": "",
        "provenance": "Sources integrated by GeoNames with community corrections and extensions.",
        "frequency": "GeoNames offers a daily worldwide extract.",
        "version": "",
        "license": "Creative Commons Attribution 4.0 for the GeoNames data export.",
        "citation": "GeoNames project. GeoNames Ontology and Semantic Web documentation.",
        "verified": "2 December 2026"
      },
      "evidence": {
        "locator": "GeoNames Ontology, Feature class and object/data properties",
        "url": "https://www.geonames.org/ontology/documentation.html"
      }
    },
    {
      "id": "tourism-kg-for-interpretable-recommendation",
      "name": "Tourism-KG for interpretable recommendation",
      "kind": "Research works",
      "focus": "Scene-oriented",
      "team": "Jialiang Gao, Peng Peng, Feng Lu, Christophe Claramunt and Yang Xu",
      "summary": "Uses tourism knowledge graphs to represent destination attributes and disentangle tourist decision-making for interpretable travel recommendations.",
      "research": {
        "title": "Towards travel recommendation interpretability: Disentangling tourist decision-making process via knowledge graph (2023)",
        "url": "https://doi.org/10.1016/j.ipm.2023.103369"
      },
      "chapter2": true,
      "extra_papers": [
        {
          "title": "Tourism-KG companion visualization cited in the paper",
          "url": "https://gaojialianglreis.github.io/KG_demo_2023/"
        }
      ],
      "domains": [
        "Tourism and Human Mobility",
        "Socioeconomic and Geopolitical"
      ],
      "source": "https://www.sciencedirect.com/science/article/abs/pii/S0306457323001061",
      "access": [
        {
          "type": "Paper Only",
          "url": "",
          "label": ""
        }
      ],
      "graph": {
        "kind": "schema",
        "topic": "Tourism geography and attraction functions",
        "edges": [
          [
            "Attraction",
            "located_in",
            "City"
          ],
          [
            "Attraction",
            "near_by, cooperate, compete",
            "Attraction"
          ],
          [
            "City",
            "adjoint",
            "City"
          ],
          [
            "Attraction",
            "Activity_supported",
            "Activity category"
          ],
          [
            "Attraction",
            "Amenity_type",
            "Amenity type"
          ]
        ],
        "note": "Activities and amenity types are categorical attributes encoded as graph nodes. Spatial context is expressed by relative relations.",
        "file": "figures/overview/tourism-kg-for-interpretable-recommendation.png"
      },
      "fields": {
        "scope": "Research graph used to disentangle geographic and functional signals in travel recommendations.",
        "nodes": "",
        "relations": "1,114,345 graph triples reported in Table 6, across 37 geographic and semantic relation types.",
        "triples": "",
        "relationCounts": "23 entity types and 37 geographic or semantic relation types.",
        "studyData": "",
        "entityTypes": "23 entity types, including attractions, cities and functional attribute categories.",
        "relationTypes": "Spatial, topological and network relations in the geographic subgraph; functional semantic links in the complementary subgraph.",
        "spatial": "20,952 attractions across 340 Chinese prefecture-level and larger cities in the study.",
        "temporal": "",
        "provenance": "Multimodal travel data and MaFengWo historical user–attraction ratings.",
        "frequency": "",
        "version": "Research snapshot accompanying the 2023 evaluation.",
        "license": "",
        "citation": "Jialiang Gao, Peng Peng, Feng Lu, Christophe Claramunt and Yang Xu. Towards travel recommendation interpretability: Disentangling tourist decision-making process via knowledge graph (2023).",
        "verified": "3 December 2026"
      },
      "evidence": {
        "locator": "Gao et al. (2023), §3.2, Fig. 3 and Table 6",
        "url": "https://doi.org/10.1016/j.ipm.2023.103369"
      }
    },
    {
      "id": "tourism-spatial-competitive-intelligence",
      "name": "Tourism spatial competitive intelligence",
      "kind": "Research works",
      "focus": "Scene-oriented",
      "team": "Jialiang Gao, Peng Peng, Feng Lu, Shu Wang, Xiaogang Xie and Christophe Claramunt",
      "summary": "Applies tourism knowledge graphs to analyse relationships between destination characteristics and spatial competition.",
      "research": {
        "title": "Knowledge-driven spatial competitive intelligence for tourism (2024)",
        "url": "https://doi.org/10.1111/tgis.13145"
      },
      "chapter2": true,
      "extra_papers": [],
      "domains": [
        "Tourism and Human Mobility",
        "Socioeconomic and Geopolitical"
      ],
      "source": "https://onlinelibrary.wiley.com/doi/abs/10.1111/tgis.13145",
      "access": [
        {
          "type": "Paper Only",
          "url": "",
          "label": ""
        }
      ],
      "graph": {
        "kind": "schema",
        "topic": "Tourist behavior, spatial context and attraction semantics",
        "edges": [
          [
            "Attraction",
            "relB · tourist visitation intensity",
            "Attraction"
          ],
          [
            "Attraction",
            "relG · spatial context",
            "@Tourist density by sector"
          ],
          [
            "Attraction",
            "relG · spatial context",
            "@Attraction density by sector"
          ],
          [
            "Attraction",
            "described by",
            "Functional characteristic"
          ],
          [
            "Functional characteristic",
            "relS · hypernym–hyponym",
            "Functional characteristic"
          ]
        ],
        "note": "Selected structure redrawn from the source. Unprefixed relation labels describe the source model in plain language.",
        "file": "figures/overview/tourism-spatial-competitive-intelligence.png"
      },
      "fields": {
        "scope": "Tourism-KG and task-specific contextual subgraphs for identifying attraction competition.",
        "nodes": "",
        "relations": "",
        "triples": "",
        "relationCounts": "",
        "studyData": "832 Beijing attractions, 496 Shanghai attractions and 16,000 candidate pairs in the evaluation.",
        "entityTypes": "Attractions, destination geography, functional tourism features and tourist interactions.",
        "relationTypes": "Geographic context, tourist interaction and competition candidate relations.",
        "spatial": "Beijing and Shanghai, China.",
        "temporal": "MaFengWo behavioral data from January 2013 to April 2019.",
        "provenance": "Tourism attraction information, spatial features and MaFengWo digital footprints.",
        "frequency": "",
        "version": "Transactions in GIS 28(3), 2024.",
        "license": "",
        "citation": "Jialiang Gao, Peng Peng, Feng Lu, Shu Wang, Xiaogang Xie and Christophe Claramunt. Knowledge-driven spatial competitive intelligence for tourism (2024).",
        "verified": "2 December 2026"
      },
      "evidence": {
        "locator": "Gao et al. (2024), §3.3 and Fig. 2",
        "url": "https://doi.org/10.1111/tgis.13145"
      }
    },
    {
      "id": "uukg",
      "name": "UUKG",
      "kind": "Data products & platforms",
      "focus": "Scene-oriented",
      "team": "HKUST (Guangzhou), HKUST and Alibaba Cloud; Yansong Ning, Hao Liu, Hao Wang, Zhenyu Zeng and Hui Xiong",
      "summary": "Public urban knowledge graphs for New York and Chicago, linking urban entities and supporting taxi, bike, crowd, crime and service-demand prediction.",
      "research": {
        "title": "UUKG: Unified Urban Knowledge Graph Dataset for Urban Spatiotemporal Prediction (2023)",
        "url": "https://arxiv.org/abs/2306.11443"
      },
      "chapter2": true,
      "extra_papers": [],
      "project": "https://github.com/usail-hkust/UUKG",
      "domains": [
        "Urban and Built Environment",
        "Transportation and Maritime",
        "Tourism and Human Mobility",
        "Socioeconomic and Geopolitical"
      ],
      "source": "https://github.com/usail-hkust/UUKG",
      "access": [
        {
          "type": "Downloadable",
          "url": "https://github.com/usail-hkust/UUKG#3-dataset",
          "label": "Dataset and download instructions"
        }
      ],
      "graph": {
        "kind": "schema",
        "topic": "UrbanKG links and geospatial record attributes",
        "edges": [
          [
            "POI",
            "POI Locates at Area",
            "Area"
          ],
          [
            "POI",
            "POI Belongs to Borough",
            "Borough"
          ],
          [
            "POI",
            "POI Has POI Category",
            "POI category"
          ],
          [
            "Road",
            "Road Locates at Area",
            "Area"
          ],
          [
            "Area",
            "Area Nearby Area",
            "Area"
          ],
          [
            "POI",
            "name (source record)",
            "@POI name"
          ],
          [
            "POI",
            "coordinates (Geo data)",
            "@Coordinate pair"
          ]
        ],
        "note": "The graph links are from the UrbanKG relation table. Name and coordinates are attributes of its geospatial source records.",
        "file": "figures/overview/uukg.png"
      },
      "fields": {
        "scope": "Two multi-relational UrbanKG benchmarks with associated prediction datasets. The public repository provides examples, processing code and dataset instructions.",
        "nodes": "NYC 236,287; Chicago 140,602.",
        "relations": "930,240 graph triples for New York City and 564,400 for Chicago (Table 3).",
        "triples": "Not applicable to the published UrbanKG benchmark format.",
        "relationCounts": "8 entity types and 13 relation types (§2.2 and Tables 2–3).",
        "studyData": "",
        "entityTypes": "Borough, area, POI, road segment and junction, with POI, road and junction categories.",
        "relationTypes": "Inclusion, geographic adjacency and semantic belonging; Table 2 supplies named relations.",
        "spatial": "New York City and Chicago, United States.",
        "temporal": "Prediction datasets have modality-specific time coverage; the two UrbanKGs are research snapshots.",
        "provenance": "3 source providers for the graph: NYC Government, Chicago Government and OpenStreetMap. Associated forecasting datasets have separate sources.",
        "frequency": "Static research release, 2023.",
        "version": "NeurIPS 2023 Datasets and Benchmarks.",
        "license": "",
        "citation": "HKUST (Guangzhou), HKUST and Alibaba Cloud; Yansong Ning, Hao Liu, Hao Wang, Zhenyu Zeng and Hui Xiong. UUKG: Unified Urban Knowledge Graph Dataset for Urban Spatiotemporal Prediction (2023).",
        "verified": "3 December 2026"
      },
      "evidence": {
        "locator": "Ning et al. (2023), §§2.1–2.2, Fig. 2 and Tables 1–2",
        "url": "https://proceedings.neurips.cc/paper_files/paper/2023/file/c4a30a4dd840cfeff30ba4d2661ff097-Paper-Datasets_and_Benchmarks.pdf#page=4"
      }
    },
    {
      "id": "maritime-element-knowledge-graph",
      "name": "Maritime element knowledge graph",
      "kind": "Research works",
      "focus": "Scene-oriented",
      "team": "Y. Li, X. Liu, Z. Wang, Q. Mei, W. Xie, Y. Yang and P. Wang",
      "summary": "Builds a maritime semantic schema and knowledge graph connecting vessels, navigation infrastructure and activity information for automated decision-making.",
      "research": {
        "title": "Construction of a large-scale maritime element semantic schema based on knowledge graph models for unmanned automated decision-making (2024)",
        "url": "https://doi.org/10.3389/fmars.2024.1390931"
      },
      "chapter2": true,
      "extra_papers": [],
      "domains": [
        "Transportation and Maritime",
        "Hydrology and Geoscience"
      ],
      "source": "https://www.frontiersin.org/journals/marine-science/articles/10.3389/fmars.2024.1390931/full",
      "access": [
        {
          "type": "Paper Only",
          "url": "",
          "label": ""
        }
      ],
      "graph": {
        "kind": "schema",
        "topic": "Vessel movements and berth relations",
        "edges": [
          [
            "Vessel",
            "Moor at",
            "Berth"
          ],
          [
            "Vessel",
            "Anchor at",
            "Anchorage"
          ],
          [
            "Vessel",
            "Sail",
            "Channel"
          ],
          [
            "Vessel",
            "identified by",
            "@MMSI"
          ],
          [
            "Berth",
            "Port_Subjection",
            "Port"
          ],
          [
            "Berth",
            "Usage",
            "Berth usage"
          ],
          [
            "Berth",
            "Berthed",
            "Ship type"
          ]
        ],
        "note": "Typed triple patterns from Table 3 with the MMSI identifier described in Table 2. Fig. 7 provides instantiated examples.",
        "file": "figures/overview/maritime-element-knowledge-graph.png",
        "originalFigure": {
          "file": "figures/maritime-element-2024-fig7.png",
          "title": "Fig. 7 · Examples of maritime graph instances",
          "credit": "Li et al. (2024), Frontiers in Marine Science.",
          "publication": "https://doi.org/10.3389/fmars.2024.1390931",
          "license": "CC BY 4.0",
          "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
        }
      },
      "fields": {
        "scope": "Maritime semantic schemas demonstrated on distinct application-specific graphs.",
        "nodes": "",
        "relations": "",
        "triples": "",
        "relationCounts": "",
        "studyData": "",
        "entityTypes": "Vessels and vessel types, voyages or trajectory records, port areas and berths.",
        "relationTypes": "Ship activity in port, vessel–berth interactions and vessel descriptors.",
        "spatial": "Tianjin Port is the reference area for the vessel entry, departure and berth experiments.",
        "temporal": "",
        "provenance": "AIS trajectories and vessel information, port entry/exit observations and berth statistics.",
        "frequency": "",
        "version": "Frontiers in Marine Science 11, article 1390931.",
        "license": "",
        "citation": "Y. Li, X. Liu, Z. Wang, Q. Mei, W. Xie, Y. Yang and P. Wang. Construction of a large-scale maritime element semantic schema based on knowledge graph models for unmanned automated decision-making (2024).",
        "verified": "2 December 2026"
      },
      "evidence": {
        "locator": "Li et al. (2024), §3.3 and Tables 2–3",
        "url": "https://www.frontiersin.org/journals/marine-science/articles/10.3389/fmars.2024.1390931/full"
      }
    },
    {
      "id": "ship-collision-accident-knowledge-graph",
      "name": "Ship-collision accident knowledge graph",
      "kind": "Research works",
      "focus": "Scene-oriented",
      "team": "Langxiong Gan, Beiyan Ye, Zhiqiu Huang, Yi Xu, Qiaohong Chen and Yaqing Shu",
      "summary": "Extracts structured accident knowledge from ship-collision reports and supports case retrieval for maritime safety investigation.",
      "research": {
        "title": "Knowledge graph construction based on ship collision accident reports to improve maritime traffic safety (2023)",
        "url": "https://doi.org/10.1016/j.ocecoaman.2023.106660"
      },
      "chapter2": true,
      "extra_papers": [],
      "domains": [
        "Transportation and Maritime",
        "Disaster and Emergency"
      ],
      "source": "https://www.sciencedirect.com/science/article/pii/S0964569123001850",
      "access": [
        {
          "type": "Paper Only",
          "url": "",
          "label": ""
        }
      ],
      "graph": {
        "kind": "unavailable",
        "topic": "Schema and instance diagram unverified",
        "note": "The publisher preview describes an accident ontology and two retrieval cases. The ontology diagram and the instantiated graph are not visible in the accessible material."
      },
      "fields": {
        "scope": "Publisher abstract and preview; the study graph is reported, with the detailed schema unavailable in the reviewed materials.",
        "nodes": "910 nodes reported for the Ship Collision Accident Knowledge Graph.",
        "relations": "1,920 relationships reported for the study graph.",
        "triples": "",
        "relationCounts": "",
        "studyData": "",
        "entityTypes": "Ship collision cases and accident-causing factors discussed by the study.",
        "relationTypes": "",
        "spatial": "Cases reported by the China Maritime Safety Administration.",
        "temporal": "Accident investigation reports from 2018–2021.",
        "provenance": "241 ship-collision investigation reports.",
        "frequency": "",
        "version": "",
        "license": "",
        "citation": "Langxiong Gan, Beiyan Ye, Zhiqiu Huang, Yi Xu, Qiaohong Chen and Yaqing Shu. Knowledge graph construction based on ship collision accident reports to improve maritime traffic safety (2023).",
        "verified": "3 December 2026"
      },
      "evidence": {
        "locator": "Gan et al. (2023), publisher abstract and article preview",
        "url": "https://www.sciencedirect.com/science/article/pii/S0964569123001850"
      }
    },
    {
      "id": "scenekg",
      "name": "SceneKG",
      "kind": "Research works",
      "focus": "Scene-oriented",
      "team": "Yufeng He, Yi Huang, Yehua Sheng and collaborators",
      "summary": "Represents geographic scenes as contextualised spatiotemporal knowledge, incorporating geographic processes and their interactions.",
      "research": {
        "title": "SceneKG: A Geo-Scene Based Spatiotemporal Knowledge Representation Framework Considering Geo-Processes",
        "url": "https://doi.org/10.1111/tgis.13270"
      },
      "chapter2": true,
      "extra_papers": [],
      "domains": [
        "Ecology and Environment",
        "Hydrology and Geoscience",
        "Disaster and Emergency"
      ],
      "source": "https://onlinelibrary.wiley.com/doi/10.1111/tgis.13270",
      "access": [
        {
          "type": "Paper Only",
          "url": "",
          "label": ""
        }
      ],
      "graph": {
        "kind": "schema",
        "topic": "Scene composition and the hierarchy of geographic change",
        "edges": [
          [
            "Geo-scene",
            "contains sub-scene",
            "Geo-scene"
          ],
          [
            "Geo-scene",
            "contains",
            "Geographic event"
          ],
          [
            "Geo-scene",
            "contains",
            "Geographic process"
          ],
          [
            "Geo-scene",
            "scene type",
            "@Type label"
          ],
          [
            "Geographic event",
            "is detailed by",
            "Geographic process"
          ],
          [
            "Geographic process",
            "contains a sequence of",
            "State"
          ],
          [
            "State",
            "associated with",
            "Geographic entity"
          ]
        ],
        "note": "Selected structure redrawn from the source. Unprefixed relation labels describe the source model in plain language.",
        "file": "figures/overview/scenekg.png"
      },
      "fields": {
        "scope": "Scene-based spatiotemporal representation and a rainstorm disaster case study.",
        "nodes": "",
        "relations": "",
        "triples": "",
        "relationCounts": "",
        "studyData": "",
        "entityTypes": "Scene, field, scene element, state, geographic process and significant event.",
        "relationTypes": "Scene composition, state evolution, process segmentation and relationships between scenes.",
        "spatial": "Beijing, China, with district-level examples including Mentougou.",
        "temporal": "July 2023 Beijing rainstorm and associated changes in the disaster demonstration.",
        "provenance": "Ground meteorological stations, scene descriptions and event or impact information used in the case study.",
        "frequency": "",
        "version": "Transactions in GIS 29(1), e13270; online publication in 2024.",
        "license": "",
        "citation": "He et al. (2025). SceneKG: A Geo-Scene Based Spatiotemporal Knowledge Representation Framework Considering Geo-Processes. Transactions in GIS, 29(1), e13270.",
        "verified": "2 December 2026"
      },
      "evidence": {
        "locator": "He et al. (2025), §§3.1–3.3, Figs. 5–8 and Eqs. 11–17",
        "url": "https://doi.org/10.1111/tgis.13270"
      }
    },
    {
      "id": "cascading-disaster-causal-knowledge-graph",
      "name": "Cascading-disaster causal knowledge graph",
      "kind": "Research works",
      "focus": "Process-oriented",
      "team": "Yuanyuan Tian and Wenwen Li",
      "summary": "Extracts causal links between disaster events using semantic rules, spatiotemporal co-occurrence and event descriptions.",
      "research": {
        "title": "GeoAI for Knowledge Graph Construction: Identifying Causality Between Cascading Events to Support Environmental Resilience Research (2022)",
        "url": "https://arxiv.org/abs/2211.06011"
      },
      "chapter2": true,
      "extra_papers": [],
      "domains": [
        "Disaster and Emergency",
        "Ecology and Environment"
      ],
      "source": "https://arxiv.org/abs/2211.06011",
      "access": [
        {
          "type": "Paper Only",
          "url": "",
          "label": ""
        }
      ],
      "graph": {
        "kind": "abstract",
        "topic": "Hurricane Sandy: linked heavy-rain and flood events",
        "edges": [
          [
            "Heavy rain · event 2",
            "caused (flood narrative)",
            "Flood · event 1"
          ],
          [
            "Flood · event 1",
            "occurred in",
            "Carroll"
          ],
          [
            "Flood · event 1",
            "start time",
            "@2012-10-30 04:26 EST"
          ],
          [
            "Flood · event 1",
            "end time",
            "@2012-10-30 19:52 EST"
          ]
        ],
        "note": "Published result from Fig. 1 and §3. The paper describes the ontology construction, but does not provide a class-level ontology diagram or a defined set of ontology predicates for this result.",
        "file": "figures/overview/cascading-disaster-causal-knowledge-graph.png"
      },
      "fields": {
        "scope": "A rule-based GeoAI method and an illustrative event pair.",
        "nodes": "",
        "relations": "",
        "triples": "",
        "relationCounts": "",
        "studyData": "",
        "entityTypes": "Storm events, narratives, episode identifiers, event times, and locations.",
        "relationTypes": "A causal link between reported heavy rain and flooding is illustrated in Fig. 1. Thematic eligibility and spatiotemporal co-occurrence constrain candidate event links.",
        "spatial": "U.S. National Weather Service disaster-event reporting.",
        "temporal": "Time overlap is evaluated within each selected disaster episode.",
        "provenance": "U.S. storm event narratives and spatiotemporal metadata, with domain rules for event linking.",
        "frequency": "",
        "version": "arXiv:2211.06011v1.",
        "license": "",
        "citation": "Tian, Y., & Li, W. (2022). GeoAI for Knowledge Graph Construction: Identifying Causality Between Cascading Events to Support Environmental Resilience Research. arXiv:2211.06011 (preprint).",
        "verified": "2 December 2026"
      },
      "evidence": {
        "locator": "Tian and Li (2022), §§2.2–2.4 and Fig. 1",
        "url": "https://arxiv.org/pdf/2211.06011#page=3"
      }
    },
    {
      "id": "landslide-susceptibility-knowledge-graph",
      "name": "Landslide susceptibility knowledge graph",
      "kind": "Research works",
      "focus": "Process-oriented",
      "team": "Xuexi Yang, Qian Xu, Qinghao Liu, Xin Hu and collaborators",
      "summary": "Combines domain knowledge extraction, graph construction and rule mining to support interpretable landslide susceptibility evaluation.",
      "research": {
        "title": "Towards Intelligent Landslide Susceptibility Evaluation: Knowledge Extraction and Rule Mining (2025)",
        "url": "https://doi.org/10.1016/j.knosys.2025.114656"
      },
      "chapter2": true,
      "extra_papers": [],
      "domains": [
        "Disaster and Emergency",
        "Hydrology and Geoscience"
      ],
      "source": "https://www.sciencedirect.com/science/article/pii/S0950705125016958",
      "access": [
        {
          "type": "Paper Only",
          "url": "",
          "label": ""
        }
      ],
      "graph": {
        "kind": "unavailable",
        "topic": "Schema and instance diagram unverified",
        "note": "The publisher preview identifies three ontology categories and the Yunnan case study. Its accessible material does not show the typed relationships or an instantiated graph."
      },
      "fields": {
        "scope": "Article preview; graph-wide counts and the full schema are unverified.",
        "nodes": "",
        "relations": "",
        "triples": "",
        "relationCounts": "",
        "studyData": "",
        "entityTypes": "Disaster-causing factors, disaster-prone environments and attributes of disaster-bearing bodies.",
        "relationTypes": "",
        "spatial": "The paper reports evaluation on a Yunnan Province, China, landslide case.",
        "temporal": "",
        "provenance": "Scientific literature and multi-source spatiotemporal data; ERNIE-CasRel supports triple extraction.",
        "frequency": "",
        "version": "Knowledge-Based Systems, article 114656.",
        "license": "",
        "citation": "Xuexi Yang, Qian Xu, Qinghao Liu, Xin Hu and collaborators. Towards Intelligent Landslide Susceptibility Evaluation: Knowledge Extraction and Rule Mining (2025).",
        "verified": "3 December 2026"
      },
      "evidence": {
        "locator": "Yang et al. (2025), publisher abstract and article preview",
        "url": "https://www.sciencedirect.com/science/article/pii/S0950705125016958"
      }
    },
    {
      "id": "disaster-chain-observation-event-logic-graph",
      "name": "Disaster-chain observation event logic graph",
      "kind": "Research works",
      "focus": "Process-oriented",
      "team": "Yunbo Zhang, Wenjie Chen, Bingshu Huang and collaborators",
      "summary": "Uses an observation-event logic ontology and instantiated graph knowledge to plan geographic observations across disaster-chain stages.",
      "research": {
        "title": "An event logic graph for geographic environment observation planning in disaster chain monitoring (2024)",
        "url": "https://doi.org/10.1016/j.jag.2024.104220"
      },
      "chapter2": true,
      "extra_papers": [],
      "domains": [
        "Disaster and Emergency",
        "Hydrology and Geoscience"
      ],
      "source": "https://www.sciencedirect.com/science/article/pii/S1569843224005764",
      "access": [
        {
          "type": "Paper Only",
          "url": "",
          "label": ""
        }
      ],
      "graph": {
        "kind": "schema",
        "topic": "Disaster events and sensor observation responses",
        "edges": [
          [
            "DisasterEvent",
            "CauseRelation",
            "DisasterEvent"
          ],
          [
            "DisasterEvent",
            "TriggerRelation",
            "ObservationEvent"
          ],
          [
            "DisasterEvent",
            "disasterType",
            "Disaster type"
          ],
          [
            "ObservationEvent",
            "observationFOI",
            "Feature of interest"
          ],
          [
            "ObservationEvent",
            "observer",
            "Sensor"
          ],
          [
            "ObservationEvent",
            "observationProperty",
            "Observable property"
          ],
          [
            "ObservationEvent",
            "priority",
            "@Priority level"
          ]
        ],
        "note": "Selected structure redrawn from the source. Unprefixed relation labels describe the source model in plain language.",
        "file": "figures/overview/disaster-chain-observation-event-logic-graph.png"
      },
      "fields": {
        "scope": "Abstract event logic is instantiated for a disaster at a particular time and location.",
        "nodes": "One Fangshan snapshot at 00:00 on 30 July 2023: 30 disaster, 125 observation and 27 sensor nodes.",
        "relations": "",
        "triples": "",
        "relationCounts": "",
        "studyData": "",
        "entityTypes": "Disaster event, observation event, sensor, feature of interest and event logic relation.",
        "relationTypes": "Disaster triggers, disaster–response links, event-to-observed-feature links and sensor assignment.",
        "spatial": "Two Chinese disaster-chain case studies, including Fangshan District, Beijing.",
        "temporal": "July 2023 Beijing rainstorm and the July 2021 flood-chain experiment; results are snapshot-specific.",
        "provenance": "Disaster-domain logic, geographic context, observable properties and sensor coverage/capability data.",
        "frequency": "Experiments instantiate new snapshots as disaster extent and sensor availability change.",
        "version": "",
        "license": "",
        "citation": "Yunbo Zhang, Wenjie Chen, Bingshu Huang and collaborators. An event logic graph for geographic environment observation planning in disaster chain monitoring (2024).",
        "verified": "2 December 2026"
      },
      "evidence": {
        "locator": "Zhang et al. (2024), §3.2 and Fig. 2",
        "url": "https://doi.org/10.1016/j.jag.2024.104220"
      }
    },
    {
      "id": "ecolink",
      "name": "EcoLink",
      "kind": "Research works",
      "focus": "Process-oriented",
      "team": "Tim Alamenciak, C. A. Arnillas, H. Caufield and collaborators",
      "summary": "Develops a LinkML-based knowledge graph schema for environmental variables, ecological processes and their relationships in complex environmental systems.",
      "research": {
        "title": "EcoLink: Towards a Knowledge Graph Schema for Complex Environmental Systems (2025)",
        "url": "https://doi.org/10.1007/978-3-032-06136-2_33"
      },
      "chapter2": true,
      "extra_papers": [],
      "domains": [
        "Ecology and Environment",
        "Hydrology and Geoscience"
      ],
      "source": "https://tim-a.ca/pdf/AlamenciakEtAl_2025b.pdf",
      "access": [
        {
          "type": "Downloadable",
          "url": "https://zenodo.org/records/19501993",
          "label": "Companion Ecolink graph dataset"
        }
      ],
      "graph": {
        "kind": "schema",
        "topic": "Ecological association and its qualifier slots",
        "edges": [
          [
            "Association",
            "subject",
            "Environmental variable or process"
          ],
          [
            "Association",
            "object",
            "Environmental variable or process"
          ],
          [
            "Association",
            "predicate",
            "Ecological relationship"
          ],
          [
            "Association",
            "statement context",
            "Ecosystem or process context"
          ],
          [
            "Association",
            "subject direction qualifier",
            "Direction of change"
          ],
          [
            "Association",
            "provenance",
            "Evidence source"
          ]
        ],
        "note": "The direction qualifier describes change to the subject, for example an increase or a decrease. Context and provenance are shown as semantic slots.",
        "file": "figures/overview/ecolink.png"
      },
      "fields": {
        "scope": "LinkML schema named the Ecolink Model (ELM); the paper describes a schema and examples.",
        "nodes": "",
        "relations": "",
        "triples": "",
        "relationCounts": "",
        "studyData": "",
        "entityTypes": "Association, subject, object, environmental variable, environmental process, qualifiers and provenance.",
        "relationTypes": "A predicate in the core triple, qualifiers for the subject/object or whole association, and provenance metadata.",
        "spatial": "Reusable schema; place and scale are dependent on the evidence source.",
        "temporal": "",
        "provenance": "Environmental publications and encoded evidence; the model reuses the Biolink association pattern.",
        "frequency": "Zenodo dataset v1 snapshot published on 10 April 2026.",
        "version": "2025 ELM schema chapter; Ecolink node and edge CSV archive v1 (10 April 2026).",
        "license": "",
        "citation": "Tim Alamenciak, C. A. Arnillas, H. Caufield and collaborators. EcoLink: Towards a Knowledge Graph Schema for Complex Environmental Systems (2025).",
        "verified": "3 December 2026"
      },
      "evidence": {
        "locator": "Alamenciak et al. (2025), §§2 and 4.1, Figs. 1–2",
        "url": "https://tim-a.ca/pdf/AlamenciakEtAl_2025b.pdf#page=5"
      }
    },
    {
      "id": "glean-dynamic-event-knowledge-graphs",
      "name": "GLEAN dynamic event knowledge graphs",
      "kind": "Research works",
      "focus": "Process-oriented",
      "team": "Songgaojun Deng, Huzefa Rangwala and Yue Ning",
      "summary": "Constructs dynamic event-actor graphs and combines relational and textual contexts to forecast multiple event types and participants.",
      "research": {
        "title": "Dynamic Knowledge Graph Based Multi-Event Forecasting (2020)",
        "url": "https://yue-ning.github.io/docs/KDD20-glean.pdf"
      },
      "chapter2": true,
      "extra_papers": [
        {
          "title": "Source code and experimental data instructions",
          "url": "https://github.com/amy-deng/glean"
        },
        {
          "title": "ICEWS source event data",
          "url": "https://doi.org/10.7910/DVN/28075"
        }
      ],
      "domains": [
        "Socioeconomic and Geopolitical"
      ],
      "source": "https://github.com/amy-deng/glean",
      "access": [
        {
          "type": "Downloadable",
          "label": "GLEAN · partial ICEWS examples and data instructions",
          "url": "https://github.com/amy-deng/glean#data"
        }
      ],
      "graph": {
        "kind": "schema",
        "topic": "A time-indexed event in the GLEAN graph",
        "edges": [
          [
            "Coded event",
            "subject (s)",
            "Actor"
          ],
          [
            "Coded event",
            "object (o)",
            "Actor"
          ],
          [
            "Coded event",
            "relation (r)",
            "Event type"
          ],
          [
            "Coded event",
            "timestamp (t)",
            "@Time slice"
          ],
          [
            "Coded event",
            "associated summary",
            "@Event text"
          ]
        ],
        "note": "Logical view of the documented (s, r, o, t) edge and its attached text. The event node represents the tuple for display.",
        "file": "figures/overview/glean-dynamic-event-knowledge-graphs.png"
      },
      "fields": {
        "scope": "The authors release model code and partial country-level ICEWS examples. Repository data links are labeled as samples.",
        "nodes": "",
        "relations": "",
        "triples": "Not applicable to the published event quadruples.",
        "relationCounts": "",
        "studyData": "Five ICEWS country datasets. The India split contains 6,298 entities, 234 event types and 479,649 coded events.",
        "entityTypes": "Source actor, target actor, event type, timestamp and associated event summary.",
        "relationTypes": "Directed coded actor interactions; text enriches both actors and event types.",
        "spatial": "India, Russia, Nigeria, Afghanistan and Iran in the evaluation.",
        "temporal": "Historical event graphs are indexed at daily resolution.",
        "provenance": "Integrated Conflict Early Warning System coded events and associated text.",
        "frequency": "KDD 2020 study and companion example release.",
        "version": "KDD 2020 research release.",
        "license": "",
        "citation": "Deng, S., Rangwala, H., & Ning, Y. (2020). Dynamic knowledge graph based multi-event forecasting. Proceedings of KDD 2020, 1585–1595. doi:10.1145/3394486.3403209.",
        "verified": "3 December 2026"
      },
      "evidence": {
        "locator": "Deng et al. (2020), §3 and Fig. 1",
        "url": "https://yue-ning.github.io/docs/KDD20-glean.pdf#page=3"
      }
    },
    {
      "id": "llm4geopolitics",
      "name": "LLM4Geopolitics",
      "kind": "Research works",
      "focus": "Process-oriented",
      "team": "Amira Mouakher, Nuno Morgado and Farah Ftouhi",
      "summary": "Combines event knowledge graph representations and large language models for contextual geopolitical event forecasting.",
      "research": {
        "title": "LLM4Geopolitics: A Framework Leveraging Large Language Models for Predicting Geopolitical Events (2026)",
        "url": "https://doi.org/10.1111/exsy.70258"
      },
      "chapter2": true,
      "extra_papers": [],
      "domains": [
        "Socioeconomic and Geopolitical"
      ],
      "source": "https://onlinelibrary.wiley.com/doi/10.1111/exsy.70258",
      "access": [
        {
          "type": "Paper Only",
          "url": "",
          "label": ""
        }
      ],
      "graph": {
        "kind": "schema",
        "topic": "Country indicators and their year of measurement",
        "edges": [
          [
            "Country",
            "hasGDP",
            "GDP"
          ],
          [
            "Country",
            "hasGPI",
            "GPI"
          ],
          [
            "GDP",
            "rdfs:subClassOf",
            "Indicator"
          ],
          [
            "GPI",
            "rdfs:subClassOf",
            "Indicator"
          ],
          [
            "Indicator",
            "measuredInYear",
            "Year"
          ],
          [
            "Indicator",
            "scalar value",
            "@Numeric value"
          ],
          [
            "Country",
            "borders",
            "Country"
          ],
          [
            "Country",
            "ISO code",
            "@Country code"
          ]
        ],
        "note": "OWL class and property excerpt. Scalar value is the corresponding property-graph node attribute described in the paper.",
        "file": "figures/overview/llm4geopolitics.png"
      },
      "fields": {
        "scope": "Knowledge graph used for retrieval in a geopolitical event forecasting framework.",
        "nodes": "",
        "relations": "",
        "triples": "",
        "relationCounts": "",
        "studyData": "",
        "entityTypes": "Country–year records, country indicators, geopolitical neighbours and event observations.",
        "relationTypes": "Temporal context, economic and peace indicators, geographic context and country links.",
        "spatial": "Country-level geopolitical data; Fig. 2 illustrates the United States.",
        "temporal": "Country-by-year indexing; 2020 and 2021 appear in the figure example.",
        "provenance": "GDELT events supplemented with economic and Global Peace Index indicators.",
        "frequency": "",
        "version": "Expert Systems 43(5), e70258.",
        "license": "",
        "citation": "Amira Mouakher, Nuno Morgado and Farah Ftouhi. LLM4Geopolitics: A Framework Leveraging Large Language Models for Predicting Geopolitical Events (2026).",
        "verified": "2 December 2026"
      },
      "evidence": {
        "locator": "Mouakher et al. (2026), §§3.1.2–3.1.3; Fig. 2 shows the United States example",
        "url": "https://doi.org/10.1111/exsy.70258"
      }
    },
    {
      "id": "formal-geographic-knowledge-graph-model",
      "name": "Formal geographic knowledge graph model",
      "kind": "Research works",
      "focus": "Fact-oriented",
      "team": "Shu Wang, Xueying Zhang, Peng Ye, Mi Du, Yanxu Lu and Haonan Xue",
      "summary": "Formalises geographic knowledge representation through geographic objects, concepts and relationships, including states and changes.",
      "research": {
        "title": "Geographic Knowledge Graph (GeoKG): A Formalized Geographic Knowledge Representation (2019)",
        "url": "https://doi.org/10.3390/ijgi8040184"
      },
      "chapter2": true,
      "extra_papers": [],
      "domains": [
        "General Geographic Knowledge",
        "Urban and Built Environment",
        "Hydrology and Geoscience"
      ],
      "source": "https://www.mdpi.com/2220-9964/8/4/184",
      "access": [
        {
          "type": "Paper Only",
          "url": "",
          "label": ""
        }
      ],
      "graph": {
        "kind": "schema",
        "topic": "Geographic states, changes and attributes",
        "edges": [
          [
            "Geographic object",
            "is represented by",
            "State"
          ],
          [
            "State",
            "has location",
            "Location"
          ],
          [
            "State",
            "has time",
            "@Time"
          ],
          [
            "State",
            "has attribute",
            "Attribute"
          ],
          [
            "Change",
            "connects successive",
            "State"
          ],
          [
            "Relation",
            "links geographic objects",
            "Geographic object"
          ]
        ],
        "note": "Selected structure redrawn from the source. Unprefixed relation labels describe the source model in plain language.",
        "file": "figures/overview/formal-geographic-knowledge-graph-model.png",
        "originalFigure": {
          "file": "figures/formal-geokg-2019-fig3.png",
          "title": "Fig. 3 · Geographic knowledge representation model",
          "credit": "Wang et al. (2019), ISPRS International Journal of Geo-Information.",
          "publication": "https://doi.org/10.3390/ijgi8040184",
          "license": "CC BY 4.0",
          "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
        }
      },
      "fields": {
        "scope": "Formal representation model with description-logic semantics and a geographic example.",
        "nodes": "",
        "relations": "",
        "triples": "",
        "relationCounts": "",
        "studyData": "",
        "entityTypes": "Geographic object, location, time, attribute, state, change and relation.",
        "relationTypes": "State composition, transitions between states, and spatial, temporal or attribute relations.",
        "spatial": "Nanjing, China, is the illustrated historical administrative-division case.",
        "temporal": "The case covers administrative divisions in 1368, 1949 and 2018.",
        "provenance": "Formal model and case material on Nanjing administrative-division evolution.",
        "frequency": "",
        "version": "ISPRS International Journal of Geo-Information 8(4), article 184.",
        "license": "",
        "citation": "Shu Wang, Xueying Zhang, Peng Ye, Mi Du, Yanxu Lu and Haonan Xue. Geographic Knowledge Graph (GeoKG): A Formalized Geographic Knowledge Representation (2019).",
        "verified": "2 December 2026"
      },
      "evidence": {
        "locator": "Wang et al. (2019), §3.1 and Figs. 2–3; §4",
        "url": "https://www.mdpi.com/2220-9964/8/4/184"
      }
    },
    {
      "id": "geographic-evolutionary-knowledge-graph",
      "name": "Geographic evolutionary knowledge graph",
      "kind": "Research works",
      "focus": "Process-oriented",
      "team": "Kun Zheng, Ming Hui Xie, Jin Biao Zhang, Juan Xie and Shu Hao Xia",
      "summary": "Models geographic entities, events and evolution to represent changing geographic processes and support spatiotemporal reasoning.",
      "research": {
        "title": "A knowledge representation model based on the geographic spatiotemporal process (2022)",
        "url": "https://doi.org/10.1080/13658816.2021.1962527"
      },
      "chapter2": true,
      "extra_papers": [
        {
          "title": "Associated research data",
          "url": "https://doi.org/10.6084/m9.figshare.13078061"
        }
      ],
      "domains": [
        "Hydrology and Geoscience",
        "Disaster and Emergency"
      ],
      "source": "https://www.tandfonline.com/doi/abs/10.1080/13658816.2021.1962527",
      "access": [
        {
          "type": "Downloadable",
          "url": "https://doi.org/10.6084/m9.figshare.13078061",
          "label": "Supporting research data"
        }
      ],
      "graph": {
        "kind": "schema",
        "topic": "Entities, geo-events and temporal evolution",
        "edges": [
          [
            "Geo-event",
            "subject or object participates",
            "Geo-entity"
          ],
          [
            "Geo-event",
            "has activity",
            "Activity"
          ],
          [
            "Geo-event",
            "occurs during",
            "Time period"
          ],
          [
            "Geo-entity",
            "exists during",
            "Time period"
          ],
          [
            "Geo-entity",
            "includes spatial or other",
            "Property"
          ],
          [
            "Property",
            "example spatial value",
            "@Area"
          ],
          [
            "Geo-entity",
            "evolves into",
            "Geo-entity"
          ],
          [
            "Geo-event",
            "logical or causal relation",
            "Geo-event"
          ]
        ],
        "note": "Selected structure redrawn from the source. Unprefixed relation labels describe the source model in plain language.",
        "file": "figures/overview/geographic-evolutionary-knowledge-graph.png"
      },
      "fields": {
        "scope": "GEKG process representation and a research database instantiated in Neo4j.",
        "nodes": "More than 60,000 events and 140,000 entities in the reported database.",
        "relations": "More than 210,000 relations reported; the database also contains more than 160,000 attributes.",
        "triples": "",
        "relationCounts": "",
        "studyData": "",
        "entityTypes": "Geo-entity, geo-event, property, time layer and inter-layer connection.",
        "relationTypes": "Associations within a period, event relations and links expressing change across periods.",
        "spatial": "Examples include monsoon regions of Asia, Africa and Australia and the evolution of the Indian subcontinent.",
        "temporal": "Variable time layers reflecting different stages of the geographic process.",
        "provenance": "Extracted and manually corrected geographic process knowledge, with associated research data.",
        "frequency": "",
        "version": "International Journal of Geographical Information Science 36(4), 674–691.",
        "license": "",
        "citation": "Kun Zheng, Ming Hui Xie, Jin Biao Zhang, Juan Xie and Shu Hao Xia. A knowledge representation model based on the geographic spatiotemporal process (2022).",
        "verified": "3 December 2026"
      },
      "evidence": {
        "locator": "Zheng et al. (2022), §§3.1.1–3.2, Eqs. 2–5 and Fig. 1",
        "url": "https://doi.org/10.1080/13658816.2021.1962527"
      }
    },
    {
      "id": "eventkg",
      "name": "EventKG",
      "kind": "Data products & platforms",
      "focus": "Scene-oriented",
      "team": "L3S Research Center; Simon Gottschalk and Elena Demidova",
      "summary": "A multilingual event-centric temporal knowledge graph connecting events with entities, time and locations.",
      "research": {
        "title": "EventKG: A Multilingual Event-Centric Temporal Knowledge Graph (2018)",
        "url": "https://arxiv.org/abs/1804.04526"
      },
      "chapter2": false,
      "extra_papers": [],
      "project": "https://eventkg.l3s.uni-hannover.de/data.html",
      "domains": [
        "Socioeconomic and Geopolitical",
        "General Geographic Knowledge"
      ],
      "source": "https://eventkg.l3s.uni-hannover.de/data.html",
      "access": [
        {
          "type": "Downloadable",
          "url": "https://eventkg.l3s.uni-hannover.de/data.html",
          "label": "EventKG RDF and schema files"
        }
      ],
      "graph": {
        "kind": "schema",
        "topic": "Events, places and time-scoped relationships",
        "edges": [
          [
            "sem:Event",
            "rdfs:subClassOf",
            "sem:Core"
          ],
          [
            "sem:Event",
            "sem:hasPlace",
            "sem:Place"
          ],
          [
            "sem:Core",
            "sem:hasBeginTimeStamp",
            "@Start time"
          ],
          [
            "sem:Event",
            "so:hasSubEvent",
            "sem:Event"
          ],
          [
            "eventKG-s:Relation",
            "subject or object",
            "sem:Core"
          ],
          [
            "eventKG-s:Relation",
            "records temporal validity",
            "@Time interval"
          ]
        ],
        "note": "Selected structure redrawn from the source. Unprefixed relation labels describe the source model in plain language.",
        "file": "figures/overview/eventkg.png"
      },
      "fields": {
        "scope": "Multilingual event-centric RDF graph extending the Simple Event Model.",
        "nodes": "690,247 events in V1.1, combining 322,669 KG-derived and 367,578 semi-structured source events.",
        "relations": "88,473,111 relations in V1.1, of which 2,331,370 have known time (Table 4).",
        "triples": "",
        "relationCounts": "",
        "studyData": "",
        "entityTypes": "sem:Event, sem:Core, place and reified eventKG-s:Relation.",
        "relationTypes": "Event location, time, sub-events, and temporally qualified entity or event relations.",
        "spatial": "Global multilingual sources; many event locations are absent in source data.",
        "temporal": "Historical and contemporary events; date specificity varies by source.",
        "provenance": "Wikidata, DBpedia, YAGO and Wikipedia-derived event lists and narratives.",
        "frequency": "",
        "version": "Statistics refer to V1.1 in the 2018 paper; newer data are available from the project.",
        "license": "",
        "citation": "L3S Research Center; Simon Gottschalk and Elena Demidova. EventKG: A Multilingual Event-Centric Temporal Knowledge Graph (2018).",
        "verified": "2 December 2026"
      },
      "evidence": {
        "locator": "Gottschalk and Demidova (2018), §4 and Figs. 1–2",
        "url": "https://arxiv.org/pdf/1804.04526#page=6"
      }
    },
    {
      "id": "geolink",
      "name": "GeoLink",
      "kind": "Data products & platforms",
      "focus": "Scene-oriented",
      "team": "EarthCube GeoLink consortium; geoscience repositories and semantic-web researchers",
      "summary": "Connects geoscience datasets, expeditions, samples, publications, researchers and funding through an RDF knowledge graph.",
      "research": {
        "title": "The GeoLink Knowledge Graph (2018)",
        "url": "https://doi.org/10.1080/20964471.2018.1469291"
      },
      "chapter2": false,
      "extra_papers": [],
      "project": "https://www.geolink.org/",
      "domains": [
        "Hydrology and Geoscience",
        "Ecology and Environment",
        "Transportation and Maritime"
      ],
      "source": "https://www.geolink.org/",
      "access": [
        {
          "type": "Queryable API / SPARQL",
          "label": "GeoLink project and services",
          "url": "https://www.geolink.org/"
        },
        {
          "type": "Downloadable",
          "label": "Published GeoLink snapshot DOI",
          "url": "https://doi.org/10.1575/1912/9524"
        }
      ],
      "graph": {
        "kind": "schema",
        "topic": "GeoLink Base Ontology excerpt for research cruises",
        "edges": [
          [
            "Dataset",
            "gbo:hasCruise",
            "Cruise"
          ],
          [
            "Cruise",
            "gbo:hasProgram",
            "Program"
          ],
          [
            "Program",
            "gbo:hasTitle",
            "@Program title"
          ],
          [
            "Program",
            "gbo:hasAbstract",
            "@Program description"
          ],
          [
            "Program",
            "gbo:hasAcronym",
            "@Acronym"
          ]
        ],
        "note": "Selected cruise and programme links and data properties from the GeoLink Base Ontology.",
        "file": "figures/overview/geolink.png"
      },
      "fields": {
        "scope": "EarthCube federated geoscience RDF graph and GeoLink modular ontology.",
        "nodes": "",
        "relations": "",
        "triples": "More than 45 million RDF triples according to the abstract; approximately 48 million in the 2017 snapshot reported in the text.",
        "relationCounts": "",
        "studyData": "",
        "entityTypes": "Cruise, platform, sample, dataset, publication, person, organization, funding award and agent role.",
        "relationTypes": "Cruise and sampling relations, resource provenance and reified role relations.",
        "spatial": "Partner geoscience repositories, including global expedition and marine sample metadata.",
        "temporal": "",
        "provenance": "9 data providers listed in §2 of the 2018 article: R2R, BCO-DMO, IODP, MBLWHOI Library, SESAR, DataONE, AGU–NSF, NGDB and USAP.",
        "frequency": "The article describes a 2017 archived graph snapshot. Refer to the snapshot DOI for the archived distribution.",
        "version": "2018 data article and its cited graph snapshot.",
        "license": "The data article identifies the archived snapshot as Creative Commons–licensed. Refer to the archive for the terms.",
        "citation": "EarthCube GeoLink consortium; geoscience repositories and semantic-web researchers. The GeoLink Knowledge Graph (2018).",
        "verified": "3 December 2026"
      },
      "evidence": {
        "locator": "GeoLink Cruises, GBO schema in Fig. 1 and example RDF statements",
        "url": "https://people.cs.ksu.edu/~hitzler/pub2/2020-CIKM-GeoLink.pdf#page=5"
      }
    },
    {
      "id": "geospatial-data-retrieval-knowledge-graph",
      "name": "Geospatial data retrieval knowledge graph",
      "kind": "Research works",
      "focus": "Scene-oriented",
      "team": "Hao Li, Peng Yue, Haoru Wu, Baoxin Teng, Yongkun Zhao and Changfeng Liu",
      "summary": "Connects geospatial dataset knowledge with large language models to interpret natural-language questions and retrieve relevant geographic data.",
      "research": {
        "title": "A Question-Answering Framework for Geospatial Data Retrieval Enhanced by a Knowledge Graph and Large Language Models (2025)",
        "url": "https://doi.org/10.1080/17538947.2025.2510566"
      },
      "chapter2": true,
      "extra_papers": [],
      "domains": [
        "General Geographic Knowledge",
        "Hydrology and Geoscience"
      ],
      "source": "https://www.tandfonline.com/doi/full/10.1080/17538947.2025.2510566",
      "access": [
        {
          "type": "Downloadable",
          "url": "https://github.com/openrsgis/GDQA",
          "label": "GDQA data and source code"
        }
      ],
      "graph": {
        "kind": "schema",
        "topic": "GDKG dataset discovery ontology",
        "edges": [
          [
            "Data",
            "relates_to",
            "Theme"
          ],
          [
            "Data",
            "contains",
            "Variable"
          ],
          [
            "Data",
            "has_spatial_coverage",
            "Spatial coverage"
          ],
          [
            "Data",
            "applies_to",
            "Application"
          ],
          [
            "Data",
            "collected_by",
            "Sensor"
          ],
          [
            "Data",
            "published_by",
            "Organization"
          ],
          [
            "Paper",
            "describes",
            "Data"
          ],
          [
            "Data",
            "dataset name",
            "@Title"
          ],
          [
            "Data",
            "time range",
            "@Temporal coverage"
          ]
        ],
        "note": "Core relations from Fig. 3, with selected dataset metadata fields described in the paper.",
        "file": "figures/overview/geospatial-data-retrieval-knowledge-graph.png",
        "originalFigure": {
          "file": "figures/gdkg-2025-fig3.png",
          "title": "Fig. 3 · GDKG ontology",
          "credit": "Li et al. (2025), International Journal of Digital Earth.",
          "publication": "https://doi.org/10.1080/17538947.2025.2510566",
          "license": "CC BY 4.0",
          "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
        }
      },
      "fields": {
        "scope": "Geospatial Data Knowledge Graph (GDKG) used for question answering and data retrieval.",
        "nodes": "14,830 nodes in the reported GDKG snapshot.",
        "relations": "20,998 relationships in the reported GDKG snapshot.",
        "triples": "",
        "relationCounts": "",
        "studyData": "",
        "entityTypes": "Dataset, theme, variable, spatial coverage and application, among other ontology classes.",
        "relationTypes": "Semantic links between datasets, themes, variables, geographic coverage and application.",
        "spatial": "Coverage depends on each dataset's metadata.",
        "temporal": "Source-text snapshot includes ESSD abstracts available by 31 July 2023.",
        "provenance": "Structured online dataset metadata and unstructured descriptions, including an Earth Science Data Corpus and Earth System Science Data abstracts.",
        "frequency": "",
        "version": "2025 article, graph stored in Neo4j.",
        "license": "",
        "citation": "Hao Li, Peng Yue, Haoru Wu, Baoxin Teng, Yongkun Zhao and Changfeng Liu. A Question-Answering Framework for Geospatial Data Retrieval Enhanced by a Knowledge Graph and Large Language Models (2025).",
        "verified": "2 December 2026"
      },
      "evidence": {
        "locator": "Li et al. (2025), §§3.2.1–3.2.2 and Figs. 3–4",
        "url": "https://www.tandfonline.com/doi/full/10.1080/17538947.2025.2510566"
      }
    },
    {
      "id": "getty-tgn",
      "name": "Getty Thesaurus of Geographic Names",
      "kind": "Data products & platforms",
      "focus": "Fact-oriented",
      "team": "Getty Research Institute",
      "summary": "A linked vocabulary of historical and current places, geographic names and place types.",
      "research": {
        "title": "Getty TGN documentation",
        "url": "https://www.getty.edu/research/tools/vocabularies/tgn/"
      },
      "extra_papers": [
        {
          "title": "TGN overview PDF",
          "url": "https://www.getty.edu/research/tools/vocabularies/vocab_tgn_flier.pdf"
        }
      ],
      "chapter2": false,
      "domains": [
        "General Geographic Knowledge",
        "Socioeconomic and Geopolitical"
      ],
      "source": "https://www.getty.edu/research-conservation/tools-databases/vocabularies/data-services/",
      "access": [
        {
          "type": "Downloadable",
          "url": "https://www.getty.edu/research-conservation/tools-databases/vocabularies/data-services/",
          "label": "Getty linked data downloads"
        },
        {
          "type": "Queryable API / SPARQL",
          "url": "https://www.getty.edu/research-conservation/tools-databases/vocabularies/data-services/",
          "label": "Getty SPARQL access"
        }
      ],
      "graph": {
        "kind": "schema",
        "topic": "Places described by names, hierarchical context and place types",
        "edges": [
          [
            "Place record",
            "preferred or variant name",
            "@Place name"
          ],
          [
            "Place record",
            "broader place",
            "Parent place record"
          ],
          [
            "Place record",
            "place type",
            "Place type"
          ],
          [
            "Place record",
            "has coordinates when known",
            "@Coordinates"
          ]
        ],
        "note": "Selected structure redrawn from the source. Unprefixed relation labels describe the source model in plain language.",
        "file": "figures/overview/getty-tgn.png"
      },
      "fields": {
        "scope": "Curated linked thesaurus of current and historical geographic names.",
        "nodes": "",
        "relations": "",
        "triples": "",
        "relationCounts": "",
        "studyData": "The August 2016 leaflet reports 2,517,700 records and 4,063,290 names; counts are historical.",
        "entityTypes": "Place records, preferred and variant names, parent places, place types and coordinates.",
        "relationTypes": "Preferred or variant label, hierarchical parent and place type.",
        "spatial": "Current and historical geographic features worldwide.",
        "temporal": "Historical contexts and names coexist with current forms.",
        "provenance": "Getty Vocabulary Program editorial work and institutional contributors.",
        "frequency": "",
        "version": "",
        "license": "Open Data Commons Attribution License for Getty linked open vocabularies.",
        "citation": "Getty Research Institute (2023). Getty Vocabularies and Linked Open Data.",
        "verified": "2 December 2026"
      },
      "evidence": {
        "locator": "Getty, TGN leaflet and Getty Vocabularies and Linked Open Data",
        "url": "https://www.getty.edu/research/tools/vocabularies/Linked_Data_Getty_Vocabularies.pdf"
      }
    },
    {
      "id": "seavox",
      "name": "SeaVoX Water Body Gazetteer",
      "kind": "Data products & platforms",
      "focus": "Fact-oriented",
      "team": "British Oceanographic Data Centre and SeaVoX",
      "summary": "A linked geographic vocabulary of marine and freshwater regions, including hierarchy and geographic extents.",
      "research": {
        "title": "SeaVoX Gazetteer documentation",
        "url": "https://www.bodc.ac.uk/resources/vocabularies/seavox/"
      },
      "extra_papers": [],
      "chapter2": false,
      "domains": [
        "Hydrology and Geoscience",
        "Transportation and Maritime",
        "Ecology and Environment"
      ],
      "source": "https://www.bodc.ac.uk/resources/vocabularies/seavox/",
      "access": [
        {
          "type": "Queryable API / SPARQL",
          "label": "NERC C19 linked vocabulary",
          "url": "https://vocab.nerc.ac.uk/collection/C19/current/"
        }
      ],
      "graph": {
        "kind": "schema",
        "topic": "SKOS waterbody terms and geographic hierarchy",
        "edges": [
          [
            "skos:Collection",
            "skos:member",
            "skos:Concept"
          ],
          [
            "skos:Concept",
            "skos:prefLabel",
            "@Waterbody name"
          ],
          [
            "skos:Concept",
            "skos:broader",
            "skos:Concept"
          ]
        ],
        "note": "SKOS schema excerpt for the C19 collection. skos:broader is used where a broader waterbody is recorded.",
        "file": "figures/overview/seavox.png"
      },
      "fields": {
        "scope": "Standardized waterbody terms with stable identifiers and hierarchy.",
        "nodes": "Over 220 named water regions are described in the BODC documentation.",
        "relations": "",
        "triples": "",
        "relationCounts": "",
        "studyData": "",
        "entityTypes": "SKOS collection, waterbody concept, label and broader concept.",
        "relationTypes": "skos:member, skos:prefLabel and skos:broader where provided.",
        "spatial": "Named saltwater and freshwater water bodies worldwide.",
        "temporal": "",
        "provenance": "SeaVoX governance and BODC-maintained vocabulary published through NERC Vocabulary Server.",
        "frequency": "",
        "version": "NVS collection C19, current terms.",
        "license": "",
        "citation": "British Oceanographic Data Centre and SeaVoX. SeaVoX Gazetteer documentation.",
        "verified": "3 December 2026"
      },
      "evidence": {
        "locator": "BODC SeaVoX and NERC Vocabulary Server C19 SKOS collection",
        "url": "https://vocab.nerc.ac.uk/collection/C19/current/"
      }
    },
    {
      "id": "world-historical-gazetteer",
      "name": "World Historical Gazetteer",
      "kind": "Data products & platforms",
      "focus": "Fact-oriented",
      "team": "World History Center, University of Pittsburgh",
      "summary": "A linked data index that reconciles attestations of places across historical datasets, languages and time periods.",
      "research": {
        "title": "World Historical Gazetteer documentation",
        "url": "https://docs.whgazetteer.org/"
      },
      "extra_papers": [],
      "chapter2": false,
      "domains": [
        "General Geographic Knowledge",
        "Socioeconomic and Geopolitical"
      ],
      "source": "https://docs.whgazetteer.org/content/technical/apis.html",
      "access": [
        {
          "type": "Queryable API / SPARQL",
          "url": "https://docs.whgazetteer.org/content/technical/apis.html",
          "label": "Entity and reconciliation APIs"
        },
        {
          "type": "Downloadable",
          "url": "https://docs.whgazetteer.org/content/v4/user-guide/troubleshooting/faq.html",
          "label": "Export options for individual collections"
        }
      ],
      "graph": {
        "kind": "schema",
        "topic": "Historical place attestations and their qualified descriptions",
        "edges": [
          [
            "Place attestation",
            "has name",
            "Toponym"
          ],
          [
            "Place attestation",
            "has geometry",
            "Geometry"
          ],
          [
            "Place attestation",
            "links to",
            "External gazetteer record"
          ],
          [
            "Toponym",
            "qualified by",
            "When object"
          ],
          [
            "Geometry",
            "qualified by",
            "When object"
          ],
          [
            "Toponym",
            "toponym",
            "@Name text"
          ],
          [
            "Geometry",
            "coordinates",
            "@Coordinate array"
          ]
        ],
        "note": "Selected structure redrawn from the source. Unprefixed relation labels describe the source model in plain language.",
        "file": "figures/overview/world-historical-gazetteer.png"
      },
      "fields": {
        "scope": "Federated historical gazetteer with a documented Linked Places interchange structure.",
        "nodes": "",
        "relations": "",
        "triples": "",
        "relationCounts": "",
        "studyData": "",
        "entityTypes": "Place attestation, name, type, geometry, temporal extent and source record.",
        "relationTypes": "Place-name/geometry association, temporal qualifiers, external reconciliation and provenance.",
        "spatial": "Worldwide, varying by contributing collection.",
        "temporal": "Individual attestations and their names or geometries can have time ranges.",
        "provenance": "Contributed datasets and reconciled gazetteer records, retained with source attribution.",
        "frequency": "",
        "version": "",
        "license": "See the license of each contributed dataset.",
        "citation": "World History Center, University of Pittsburgh. World Historical Gazetteer documentation.",
        "verified": "3 December 2026"
      },
      "evidence": {
        "locator": "Grossner and Mostern (2021), Figs. 1–2; WHG Entity API, Linked Places format",
        "url": "https://docs.whgazetteer.org/content/technical/apis.html"
      }
    },
    {
      "id": "pleiades",
      "name": "Pleiades Ancient Places Gazetteer",
      "kind": "Data products & platforms",
      "focus": "Fact-oriented",
      "team": "Ancient World Mapping Center and NYU Institute for the Study of the Ancient World",
      "summary": "An RDF gazetteer that links ancient places with names, locations, historical periods and references.",
      "research": {
        "title": "Pleiades data and citation guide",
        "url": "https://pleiades.stoa.org/help/using-pleiades-data"
      },
      "extra_papers": [
        {
          "title": "Digital Geography and Classics PDF",
          "url": "https://dhq-static.digitalhumanities.org/pdf/000031.pdf"
        },
        {
          "title": "Pleiades name and language editorial guidelines",
          "url": "https://pleiades.stoa.org/help/editorial-guidelines"
        }
      ],
      "chapter2": false,
      "domains": [
        "General Geographic Knowledge",
        "Socioeconomic and Geopolitical"
      ],
      "source": "https://pleiades.stoa.org/downloads",
      "access": [
        {
          "type": "Downloadable",
          "label": "Pleiades daily exports and archived releases",
          "url": "https://pleiades.stoa.org/downloads"
        },
        {
          "type": "Downloadable",
          "label": "Pleiades Datasets 4.1 · archived release",
          "url": "https://zenodo.org/records/15540082"
        }
      ],
      "graph": {
        "kind": "schema",
        "topic": "Place, name, location and temporal attestation",
        "edges": [
          [
            "Place",
            "contains",
            "Name"
          ],
          [
            "Place",
            "contains",
            "Location"
          ],
          [
            "Name",
            "has attestation",
            "Temporal attestation"
          ],
          [
            "Location",
            "has attestation",
            "Temporal attestation"
          ],
          [
            "Name",
            "attested name",
            "@Original-script name"
          ],
          [
            "Name",
            "language and writing system",
            "@Language–script code"
          ],
          [
            "Location",
            "has accuracy assessment",
            "Positional accuracy assessment"
          ],
          [
            "Place",
            "has reference",
            "Reference citation"
          ]
        ],
        "note": "Selected structure redrawn from the source. Unprefixed relation labels describe the source model in plain language.",
        "file": "figures/overview/pleiades.png"
      },
      "fields": {
        "scope": "Editorial historical gazetteer with distinct place, name and location records.",
        "nodes": "",
        "relations": "",
        "triples": "",
        "relationCounts": "",
        "studyData": "",
        "entityTypes": "7 model classes: Place, Name, Location, Connection, Reference Citation, Temporal Attestation and Positional Accuracy Assessment.",
        "relationTypes": "Place–name and place–location links, period associations and supporting references.",
        "spatial": "Ancient world, with extensive Mediterranean and Near Eastern coverage.",
        "temporal": "Historical periods and temporal associations depend on the individual entry.",
        "provenance": "The Barrington Atlas, published scholarship, and community and editorial contributions.",
        "frequency": "Daily single-format snapshots and quarterly numbered archival releases, as documented by the project.",
        "version": "Numbered archive 4.1, dated 28 May 2025.",
        "license": "CC BY. The project’s download documentation specifies Creative Commons Attribution 3.0.",
        "citation": "Pleiades Contributors (2025). Pleiades Datasets 4.1. Zenodo. doi:10.5281/zenodo.15540082. Cite the individual place record and access date when using live data.",
        "verified": "3 December 2026"
      },
      "evidence": {
        "locator": "Pleiades Data Model and editorial guidelines for name resources",
        "url": "https://pleiades.stoa.org/help/pleiades-data-model"
      }
    },
    {
      "id": "gdelt-gkg",
      "name": "GDELT Global Knowledge Graph",
      "kind": "Data products & platforms",
      "focus": "Scene-oriented",
      "team": "The GDELT Project",
      "summary": "A geocoded graph extracted from news that links documents to places, people, organisations and themes.",
      "research": {
        "title": "GDELT Global Knowledge Graph Codebook v2.1",
        "url": "https://data.gdeltproject.org/documentation/GDELT-Global_Knowledge_Graph_Codebook-V2.1.pdf"
      },
      "extra_papers": [
        {
          "title": "GDELT dataset terms of use",
          "url": "https://www.gdeltproject.org/about.html#termsofuse"
        }
      ],
      "chapter2": false,
      "domains": [
        "Socioeconomic and Geopolitical",
        "General Geographic Knowledge"
      ],
      "source": "https://data.gdeltproject.org/documentation/GDELT-Global_Knowledge_Graph_Codebook-V2.1.pdf",
      "access": [
        {
          "type": "Downloadable",
          "url": "https://www.gdeltproject.org/data.html",
          "label": "GDELT data files"
        }
      ],
      "graph": {
        "kind": "unavailable",
        "topic": "Published tabular field specification",
        "note": "The v2.1 codebook documents the GKG tabular records and fields. A typed node-link schema or instantiated graph was not identified in the reviewed codebook."
      },
      "fields": {
        "scope": "The distributed GKG 2.1 data are tabular news records documented in the version 2.1 codebook.",
        "nodes": "",
        "relations": "",
        "triples": "Not applicable to the distributed tabular records.",
        "relationCounts": "",
        "studyData": "",
        "entityTypes": "Document, theme, person, organisation and geocoded mention in the distributed records.",
        "relationTypes": "Field-level associations with a news record, including mention offsets in enhanced fields.",
        "spatial": "Global media monitoring; coverage follows the available source corpus.",
        "temporal": "GKG 2.x codebook and feed from February 2015 onward.",
        "provenance": "GDELT media ingestion and automated extraction of names, themes and geographic mentions.",
        "frequency": "Updates on a 15-minute schedule for the GDELT 2.0 feed.",
        "version": "Global Knowledge Graph format 2.1.",
        "license": "GDELT Terms of Use permit reuse and redistribution with citation and a link to the project.",
        "citation": "The GDELT Project. GDELT Global Knowledge Graph Codebook v2.1.",
        "verified": "3 December 2026"
      },
      "evidence": {
        "locator": "GDELT Global Knowledge Graph Data Format Codebook v2.1",
        "url": "https://data.gdeltproject.org/documentation/GDELT-Global_Knowledge_Graph_Codebook-V2.1.pdf"
      }
    },
    {
      "id": "europeana-places",
      "name": "Europeana Linked Data: Places",
      "kind": "Data products & platforms",
      "focus": "Scene-oriented",
      "team": "Europeana Foundation and cultural heritage institutions",
      "summary": "Geographic entities in the Europeana linked data collection connect heritage objects to places and external gazetteers.",
      "research": {
        "title": "Europeana Data Model specification",
        "url": "https://pro.europeana.eu/page/edm-documentation"
      },
      "extra_papers": [
        {
          "title": "Europeana Data Model Definition and mapping guidelines",
          "url": "https://pro.europeana.eu/page/edm-documentation"
        }
      ],
      "chapter2": false,
      "domains": [
        "General Geographic Knowledge",
        "Socioeconomic and Geopolitical"
      ],
      "source": "https://api.europeana.eu/console/sparql/",
      "access": [
        {
          "type": "Queryable API / SPARQL",
          "url": "https://api.europeana.eu/console/sparql/",
          "label": "Europeana SPARQL console"
        }
      ],
      "graph": {
        "kind": "schema",
        "topic": "Cultural heritage records and contextual places",
        "edges": [
          [
            "ore:Proxy",
            "ore:proxyFor",
            "edm:ProvidedCHO"
          ],
          [
            "ore:Proxy",
            "dcterms:spatial",
            "edm:Place"
          ],
          [
            "ore:Aggregation",
            "edm:aggregatedCHO",
            "edm:ProvidedCHO"
          ],
          [
            "edm:Place",
            "owl:sameAs",
            "External place identifier"
          ],
          [
            "edm:Place",
            "skos:prefLabel",
            "@Preferred place name"
          ],
          [
            "edm:Place",
            "wgs84_pos:lat",
            "@Latitude"
          ],
          [
            "edm:Place",
            "wgs84_pos:long",
            "@Longitude"
          ]
        ],
        "note": "Selected structure redrawn from the source. Unprefixed relation labels describe the source model in plain language.",
        "file": "figures/overview/europeana-places.png"
      },
      "fields": {
        "scope": "The place-related part of Europeana's RDF metadata model.",
        "nodes": "",
        "relations": "",
        "triples": "",
        "relationCounts": "",
        "studyData": "",
        "entityTypes": "Provided cultural heritage object, aggregation, web resource, proxy, contextual place and time span.",
        "relationTypes": "ore:proxyFor, contextual dcterms:spatial, and links to external authorities where available.",
        "spatial": "European heritage contributions can describe locations worldwide.",
        "temporal": "Object and metadata dates are specific to the institution and record.",
        "provenance": "Metadata mappings from partner libraries, archives, museums and cultural institutions.",
        "frequency": "",
        "version": "EDM Definition v5.2.8; version applies to the schema.",
        "license": "Europeana metadata are made available under CC0; digital-object rights are provided separately.",
        "citation": "Europeana Foundation and cultural heritage institutions. Europeana Data Model specification.",
        "verified": "3 December 2026"
      },
      "evidence": {
        "locator": "EDM Primer, §§4–5; Europeana Entity API, Place properties",
        "url": "https://europeana.atlassian.net/wiki/spaces/EF/pages/2324561923/Entity%20API%20Documentation"
      }
    },
    {
      "id": "linkedearth",
      "name": "LinkedEarth LiPDverse",
      "kind": "Data products & platforms",
      "focus": "Scene-oriented",
      "team": "LinkedEarth community and NSF-supported collaborators",
      "summary": "A graph of paleoclimate datasets, records, sample locations and proxy measurements built on the LinkedEarth ontology.",
      "research": {
        "title": "LinkedEarth Ontology",
        "url": "https://wiki.linked.earth/LinkedEarth_Ontology"
      },
      "extra_papers": [
        {
          "title": "Ontology paper PDF",
          "url": "https://dgarijo.com/papers/linkedEarth-iswc2017.pdf"
        }
      ],
      "chapter2": false,
      "domains": [
        "Hydrology and Geoscience",
        "Ecology and Environment"
      ],
      "source": "https://linked.earth/data/",
      "access": [
        {
          "type": "Downloadable",
          "label": "LiPDverse files and collections",
          "url": "https://lipdverse.org/"
        },
        {
          "type": "Queryable API / SPARQL",
          "label": "LiPD Graph SPARQL query interface",
          "url": "https://www.linkedpaleodata.org/query"
        }
      ],
      "graph": {
        "kind": "schema",
        "topic": "Linked paleoclimate datasets, locations and measurements",
        "edges": [
          [
            "Dataset",
            "has paleo data",
            "PaleoData"
          ],
          [
            "PaleoData",
            "has measurement table",
            "Measurement table"
          ],
          [
            "Measurement table",
            "has variable",
            "Variable"
          ],
          [
            "Dataset",
            "has location",
            "Location"
          ],
          [
            "Dataset",
            "le:name",
            "@Dataset name"
          ],
          [
            "Location",
            "latitude",
            "@Latitude"
          ],
          [
            "Location",
            "longitude",
            "@Longitude"
          ]
        ],
        "note": "Selected structure redrawn from the source. Unprefixed relation labels describe the source model in plain language.",
        "file": "figures/overview/linkedearth.png"
      },
      "fields": {
        "scope": "LinkedEarth ontology and its reuse in the LiPDverse graph.",
        "nodes": "",
        "relations": "",
        "triples": "",
        "relationCounts": "",
        "studyData": "The 2017 LinkedEarth study reported 692 datasets in the early wiki; modern LiPDverse is a later collection.",
        "entityTypes": "Dataset, archive, paleo/chronology data, measurement table, variable, location and publication.",
        "relationTypes": "Dataset-to-measurement structure, variable descriptions, sampling geography and provenance.",
        "spatial": "Global contributed paleoclimate data and site records.",
        "temporal": "Proxy records span different paleoclimate periods; each series has its own chronology.",
        "provenance": "Community-curated LiPD records, including PAGES compilations and their research metadata.",
        "frequency": "",
        "version": "",
        "license": "Use the license specified by the corresponding contributing collection.",
        "citation": "Gil et al. (2017). A Controlled Crowdsourcing Approach for Practical Ontology Extensions and Metadata Annotations. International Semantic Web Conference.",
        "verified": "3 December 2026"
      },
      "evidence": {
        "locator": "LinkedEarth PyLiPD tutorials, Dataset, Location and measurement tables",
        "url": "https://linked.earth/pylipdTutorials/notebooks/L3_a_dataset_class.html"
      }
    },
    {
      "id": "ign-geofla",
      "name": "IGN GEOFLA Linked Administrative Data",
      "kind": "Data products & platforms",
      "focus": "Fact-oriented",
      "team": "Institut national de l’information géographique et forestière (IGN)",
      "summary": "An RDF representation of French administrative geography with named divisions, codes and parent areas.",
      "research": {
        "title": "Ontology of IGN administrative units (2019)",
        "url": "https://data.ign.fr/def/geofla/20190212.en.htm"
      },
      "extra_papers": [],
      "chapter2": false,
      "domains": [
        "General Geographic Knowledge",
        "Urban and Built Environment",
        "Socioeconomic and Geopolitical"
      ],
      "source": "https://data.ign.fr/def/geofla/20190212.en.htm",
      "access": [
        {
          "type": "Queryable API / SPARQL",
          "label": "IGN linked-data endpoint documentation",
          "url": "https://data.ign.fr/endpoint.html"
        }
      ],
      "graph": {
        "kind": "schema",
        "topic": "French administrative units and the commune identifier",
        "edges": [
          [
            "Commune",
            "is within",
            "Département"
          ],
          [
            "Département",
            "is within",
            "Région"
          ],
          [
            "Commune",
            "geofla:numInsee",
            "@INSEE commune code"
          ]
        ],
        "note": "Selected structure redrawn from the source. Unprefixed relation labels describe the source model in plain language.",
        "file": "figures/overview/ign-geofla.png"
      },
      "fields": {
        "scope": "IGN OWL model behind the GEOFLA administrative-area linked data.",
        "nodes": "",
        "relations": "",
        "triples": "",
        "relationCounts": "",
        "studyData": "",
        "entityTypes": "Municipality, administrative department, administrative region and related geographic units.",
        "relationTypes": "Hierarchical geographic membership, administrative identifiers and geometry where represented.",
        "spatial": "Metropolitan France and the overseas units described by the IGN ontology.",
        "temporal": "",
        "provenance": "IGN administrative geography (GEOFLA); identifiers connect to other French administrative references.",
        "frequency": "",
        "version": "Source documentation dated 12 February 2019.",
        "license": "",
        "citation": "Institut national de l’information géographique et forestière (IGN). Ontology of IGN administrative units.",
        "verified": "3 December 2026"
      },
      "evidence": {
        "locator": "IGN, Ontology of administrative units, 12 February 2019 documentation",
        "url": "https://data.ign.fr/def/geofla/20190212.en.htm"
      }
    },
    {
      "id": "loc-geographic-authorities",
      "name": "Library of Congress Geographic Name Authorities",
      "kind": "Data products & platforms",
      "focus": "Fact-oriented",
      "team": "Library of Congress",
      "summary": "Linked authority records identify geographic names and connect authorized headings to variants and related records.",
      "research": {
        "title": "LC Linked Data Service",
        "url": "https://id.loc.gov/"
      },
      "extra_papers": [
        {
          "title": "Library of Congress Linked Data Service update guidance",
          "url": "https://www.loc.gov/catworkshop/bibframe/Training/Bf2.0/2019/bf-2019-3.html"
        }
      ],
      "chapter2": false,
      "domains": [
        "General Geographic Knowledge",
        "Socioeconomic and Geopolitical"
      ],
      "source": "https://www.loc.gov/apis/additional-apis/linked-data-service/",
      "access": [
        {
          "type": "Downloadable",
          "url": "https://id.loc.gov/download/",
          "label": "Library of Congress authority data downloads"
        },
        {
          "type": "Queryable API / SPARQL",
          "url": "https://id.loc.gov/",
          "label": "Linked Data Service and record APIs"
        }
      ],
      "graph": {
        "kind": "schema",
        "topic": "Geographic name authorities and hierarchical components",
        "edges": [
          [
            "madsrdf:HierarchicalGeographic",
            "madsrdf:componentList",
            "rdf:List"
          ],
          [
            "rdf:List",
            "contains",
            "madsrdf:Geographic"
          ],
          [
            "madsrdf:Geographic",
            "madsrdf:authoritativeLabel",
            "@Authorized geographic name"
          ],
          [
            "madsrdf:Geographic",
            "madsrdf:hasVariant",
            "madsrdf:Variant"
          ]
        ],
        "note": "Selected structure redrawn from the source. Unprefixed relation labels describe the source model in plain language.",
        "file": "figures/overview/loc-geographic-authorities.png"
      },
      "fields": {
        "scope": "Geographic entries within Library of Congress name and subject authority vocabularies.",
        "nodes": "",
        "relations": "",
        "triples": "",
        "relationCounts": "",
        "studyData": "",
        "entityTypes": "madsrdf:Geographic, madsrdf:HierarchicalGeographic, madsrdf:Variant and label values.",
        "relationTypes": "Authoritative label, variant link and hierarchical geographic components.",
        "spatial": "Geographic names worldwide within the authority files.",
        "temporal": "",
        "provenance": "Library of Congress and contributions to the cooperative name authority workflow.",
        "frequency": "Library of Congress documents weekly updates for LCSH in its Linked Data Service. Other authority vocabularies have their own schedules.",
        "version": "Library of Congress MADS/RDF vocabulary and documentation.",
        "license": "",
        "citation": "Library of Congress. LC Linked Data Service.",
        "verified": "3 December 2026"
      },
      "evidence": {
        "locator": "Library of Congress MADS/RDF Primer, §2.2.2, HierarchicalGeographic",
        "url": "https://www.loc.gov/standards/mads/rdf/"
      }
    },
    {
      "id": "world-avatar-flood-assessment",
      "name": "Semantic Agent Graph for Flood Assessment",
      "kind": "Research works",
      "focus": "Process-oriented",
      "team": "The World Avatar research team, University of Cambridge and collaborators",
      "summary": "A flood assessment case study that instantiates flood warnings, buildings and computational agents in a dynamic knowledge graph.",
      "research": {
        "title": "Semantic agent framework for automated flood assessment using dynamic knowledge graphs (2024)",
        "url": "https://doi.org/10.1017/dce.2024.11"
      },
      "extra_papers": [],
      "chapter2": false,
      "domains": [
        "Disaster and Emergency",
        "Urban and Built Environment",
        "Hydrology and Geoscience"
      ],
      "source": "https://www.cambridge.org/core/journals/data-centric-engineering/article/semantic-agent-framework-for-automated-flood-assessment-using-dynamic-knowledge-graphs/EADB36A4E444380428F12C3F06D365D9",
      "access": [
        {
          "type": "Code Available",
          "url": "https://github.com/cambridge-cares/TheWorldAvatar/tree/main/Agents/FloodWarningAgent",
          "label": "Flood Warning Agent source"
        }
      ],
      "graph": {
        "kind": "schema",
        "topic": "OntoFlood alerts, events and impacts",
        "edges": [
          [
            "rt:FloodAlertOrWarning",
            "warnsAbout",
            "envo:flood"
          ],
          [
            "rt:FloodAlertOrWarning",
            "hasSeverity",
            "Severity"
          ],
          [
            "rt:FloodArea",
            "rt:currentWarning",
            "rt:FloodAlertOrWarning"
          ],
          [
            "envo:flood",
            "rdfs:subClassOf",
            "soph:Event"
          ],
          [
            "envo:flood",
            "affects",
            "Infrastructure component"
          ],
          [
            "envo:flood",
            "affects",
            "Population"
          ],
          [
            "soph:Event",
            "resultsIn",
            "Impact"
          ],
          [
            "rt:FloodAlertOrWarning",
            "rt:timeRaised",
            "@xsd:dateTime"
          ],
          [
            "Severity",
            "hasSeverityLevel",
            "@xsd:integer"
          ]
        ],
        "note": "Selected structure redrawn from the source. Unprefixed relation labels describe the source model in plain language.",
        "file": "figures/overview/world-avatar-flood-assessment.png",
        "originalFigure": {
          "file": "figures/ontoflood-2024-fig7.png",
          "title": "Fig. 7 · OntoFlood ontology extract",
          "credit": "Hofmeister et al. (2024), Data-Centric Engineering.",
          "publication": "https://doi.org/10.1017/dce.2024.11",
          "license": "CC BY 4.0",
          "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
        }
      },
      "fields": {
        "scope": "OntoFlood and the instantiated World Avatar flood-assessment demonstration.",
        "nodes": "",
        "relations": "",
        "triples": "Approximately 10.5 million in the demonstration's combined instantiated dataset.",
        "relationCounts": "",
        "studyData": "Around 13,000 time-series tables and 12,000 spatial entities in the demonstration; these are storage counts.",
        "entityTypes": "Flood event, FloodAlertOrWarning, FloodArea, severity, forecast, building and population.",
        "relationTypes": "warnsAbout, affects, resultIn and links to flood area and severity.",
        "spatial": "England; the assessment integrates Environment Agency and building/geospatial records.",
        "temporal": "Flood warnings record issue/update times, and the model stores history and forecasts.",
        "provenance": "Environment Agency Real Time flood-monitoring API, property and building records, population data and derived impact outputs.",
        "frequency": "Input-driven updates in the flood alert and warning agent workflow.",
        "version": "Data-Centric Engineering 5, e14 (2024).",
        "license": "",
        "citation": "Hofmeister et al. (2024). Semantic agent framework for automated flood assessment using dynamic knowledge graphs. Data-Centric Engineering, 5, e14.",
        "verified": "3 December 2026"
      },
      "evidence": {
        "locator": "Hofmeister et al. (2024), §3.2.3 and Fig. 7",
        "url": "https://www.cambridge.org/core/services/aop-cambridge-core/content/view/EADB36A4E444380428F12C3F06D365D9/S263267362400011Xa.pdf/semantic-agent-framework-for-automated-flood-assessment-using-dynamic-knowledge-graphs.pdf#page=16"
      }
    }
  ],
  "references": [
    {
      "title": "Geographic knowledge graph (GeoKG): A formalized geographic knowledge representation",
      "authors": "Wang, Shu; Zhang, Xueying; Ye, Peng; Du, Mi; Lu, Yanxu; Xue, Haonan",
      "year": "2019",
      "venue": "ISPRS International Journal of Geo-Information",
      "url": "https://doi.org/10.3390/ijgi8040184",
      "link_label": "Publication"
    },
    {
      "title": "Review, framework, and future perspectives of Geographic Knowledge Graph (GeoKG) quality assessment",
      "authors": "Wang, Shu; Qiu, Peiyuan; Zhu, Yunqiang; Yang, Jie; Peng, Peng; Bai, Yan; Li, Gengze; Dai, Xiaoliang; Qi, Yanmin",
      "year": "2025",
      "venue": "Geo-spatial Information Science",
      "url": "https://scholar.google.com/scholar?q=Review%2C+framework%2C+and+future+perspectives+of+Geographic+Knowledge+Graph+%28GeoKG%29+quality+assessment",
      "link_label": "Find publication"
    },
    {
      "title": "GeoNames",
      "authors": "GeoNames",
      "year": "",
      "venue": "",
      "url": "https://www.geonames.org/ontology/documentation.html",
      "link_label": "Publication"
    },
    {
      "title": "Linkedgeodata: A core for a web of spatial open data",
      "authors": "Stadler, Claus; Lehmann, Jens; Höffner, Konrad; Auer, Sören",
      "year": "2012",
      "venue": "Semantic Web",
      "url": "https://doi.org/10.3233/SW-2011-0052",
      "link_label": "Publication"
    },
    {
      "title": "Worldkg: A world-scale geographic knowledge graph",
      "authors": "Dsouza, Alishiba; Tempelmeier, Nicolas; Yu, Ran; Gottschalk, Simon; Demidova, Elena",
      "year": "2021",
      "venue": "Proceedings of the 30th ACM international conference on information & knowledge management",
      "url": "https://arxiv.org/abs/2109.10036",
      "link_label": "Publication"
    },
    {
      "title": "Extending the YAGO2 knowledge graph with precise geospatial knowledge",
      "authors": "Karalis, Nikolaos; Mandilaras, Georgios; Koubarakis, Manolis",
      "year": "2019",
      "venue": "International Semantic Web Conference",
      "url": "https://cgi.di.uoa.gr/~koubarak/publications/2019/yago2geo_iswc2019.pdf",
      "link_label": "Publication"
    },
    {
      "title": "SceneKG: A Geo-Scene Based Spatiotemporal Knowledge Representation Framework Considering Geo-Processes",
      "authors": "Yi Huang; Yufeng He; Yehua Sheng; Xianben Su; Songshan Zhou; Shaohua Lei; Xin Wang; Yongqi Xia; Yixiang Chen; Zhenhong Shen; Lizhi Tao; Weihao Li; Huaqi Gu; Hui Lin",
      "year": "2024",
      "venue": "Transactions in GIS",
      "url": "https://doi.org/10.1111/tgis.13270",
      "link_label": "Publication"
    },
    {
      "title": "Towards travel recommendation interpretability: Disentangling tourist decision-making process via knowledge graph",
      "authors": "Gao, Jialiang; Peng, Peng; Lu, Feng; Claramunt, Christophe; Xu, Yang",
      "year": "2023",
      "venue": "Information Processing Management",
      "url": "https://doi.org/10.1016/j.ipm.2023.103369",
      "link_label": "Publication"
    },
    {
      "title": "Knowledge‐driven spatial competitive intelligence for tourism",
      "authors": "Gao, Jialiang; Peng, Peng; Lu, Feng; Wang, Shu; Xie, Xiaowei; Claramunt, Christophe",
      "year": "2024",
      "venue": "Transactions in GIS",
      "url": "https://doi.org/10.1111/tgis.13145",
      "link_label": "Publication"
    },
    {
      "title": "UUKG: unified urban knowledge graph dataset for urban spatiotemporal prediction",
      "authors": "Ning, Yansong; Liu, Hao; Wang, Hao; Zeng, Zhenyu; Xiong, Hui",
      "year": "2023",
      "venue": "Advances in neural information processing systems",
      "url": "https://arxiv.org/abs/2306.11443",
      "link_label": "Publication"
    },
    {
      "title": "Construction of a large-scale maritime element semantic schema based on knowledge graph models for unmanned automated decision-making",
      "authors": "Li, Yong; Liu, Xiaotong; Wang, Zhishan; Mei, Qiang; Xie, Wenxin; Yang, Yang; Wang, Peng",
      "year": "2024",
      "venue": "Frontiers in Marine Science",
      "url": "https://doi.org/10.3389/fmars.2024.1390931",
      "link_label": "Publication"
    },
    {
      "title": "Knowledge graph construction based on ship collision accident reports to improve maritime traffic safety",
      "authors": "Gan, Langxiong; Ye, Beiyan; Huang, Zhiqiu; Xu, Yi; Chen, Qiaohong; Shu, Yaqing",
      "year": "2023",
      "venue": "Ocean Coastal Management",
      "url": "https://doi.org/10.1016/j.ocecoaman.2023.106660",
      "link_label": "Publication"
    },
    {
      "title": "A knowledge representation model based on the geographic spatiotemporal process",
      "authors": "Zheng, Kun; Xie, Ming Hui; Zhang, Jin Biao; Xie, Juan; Xia, Shu Hao",
      "year": "2022",
      "venue": "International Journal of Geographical Information Science",
      "url": "https://doi.org/10.1080/13658816.2021.1962527",
      "link_label": "Publication"
    },
    {
      "title": "Ecolink: Towards a Knowledge Graph Schema for Complex Environmental Systems",
      "authors": "Alamenciak, Tim; Arnillas, Carlos Alberto; Caufield, Harry; Compton, Katherine; Drew, Kian; Frühstückl, Robert; Heger, Tina; König-Ries, Birgitta; Mungall, Chris; Moxon, Sierra",
      "year": "2025",
      "venue": "International Conference on Theory and Practice of Digital Libraries",
      "url": "https://escholarship.org/uc/item/7gr7x0gx",
      "link_label": "Publication"
    },
    {
      "title": "LLM4Geopolitics: A Framework Leveraging Large Language Models for Predicting Geopolitical Events",
      "authors": "Mouakher, Amira; Morgado, Nuno; Ftouhi, Farah",
      "year": "2026",
      "venue": "Expert Systems",
      "url": "https://doi.org/10.1111/exsy.70258",
      "link_label": "Publication"
    },
    {
      "title": "Dynamic Knowledge Graph Based Multi-Event Forecasting",
      "authors": "Songgaojun Deng; Huzefa Rangwala; Yue Ning",
      "year": "2020",
      "venue": "KDD '20 PROCEEDINGS OF THE 26TH ACM SIGKDD INTERNATIONAL CONFERENCE ON KNOWLEDGE DISCOVERY\rDATA MINING",
      "url": "https://www.kdd.org/kdd2020/accepted-papers/view/dynamic-knowledge-graph-based-multi-event-forecasting.html",
      "link_label": "Publication"
    },
    {
      "title": "Distortions in judged spatial relations in large language models",
      "authors": "Fulman, Nir; Memduhoğlu, Abdulkadir; Zipf, Alexander",
      "year": "2024",
      "venue": "The Professional Geographer",
      "url": "https://scholar.google.com/scholar?q=Distortions+in+judged+spatial+relations+in+large+language+models",
      "link_label": "Find publication"
    },
    {
      "title": "Foundation Models for Geospatial Reasoning: Assessing the Capabilities of Large Language Models in Understanding Geometries and Topological Spatial Relations",
      "authors": "Yuhan Ji; Song Gao; Ying Nie; Ivan Majic; Krzysztof Janowicz",
      "year": "2025",
      "venue": "International Journal of Geographical Information Science",
      "url": "https://doi.org/10.1080/13658816.2025.2511227",
      "link_label": "Publication"
    },
    {
      "title": "Geo-hallucination in urban analytics: What it is and why it matters",
      "authors": "Huang, Xiao",
      "year": "2025",
      "venue": "Environment Planning B: Urban Analytics City Science",
      "url": "https://scholar.google.com/scholar?q=Geo-hallucination+in+urban+analytics%3A+What+it+is+and+why+it+matters",
      "link_label": "Find publication"
    },
    {
      "title": "Opportunities and Challenges of Integrating Geographic Information Science and Large Language Models",
      "authors": "Nico van de Weghe; Lars De Sloover; Anthony G. Cohn; Haosheng Huang; Simon Scheider; Renee Sieber; Sabine Timpf; Christophe Claramunt",
      "year": "2025",
      "venue": "Journal of Spatial Information Science",
      "url": "https://doi.org/10.5311/josis.2025.30.389",
      "link_label": "Publication"
    },
    {
      "title": "GeoCode-GPT: A Large Language Model for Geospatial Code Generation",
      "authors": "Shuyang Hou; Zhangxiao Shen; Anqi Zhao; Jianyuan Liang; Zhipeng Gui; Xuefeng Guan; Rui Li; Huayi Wu",
      "year": "2025",
      "venue": "International Journal of Applied Earth Observation Geoinformation",
      "url": "https://doi.org/10.1016/j.jag.2025.104456",
      "link_label": "Publication"
    },
    {
      "title": "A Question-Answering Framework for Geospatial Data Retrieval Enhanced by a Knowledge Graph and Large Language Models",
      "authors": "Hao Li; Peng Yue; Haoru Wu; Baoxin Teng; Yongkun Zhao; Changfeng Liu",
      "year": "2025",
      "venue": "International Journal of Digital Earth",
      "url": "https://doi.org/10.1080/17538947.2025.2510566",
      "link_label": "Publication"
    },
    {
      "title": "GIS copilot: Towards an autonomous GIS agent for spatial analysis",
      "authors": "Akinboyewa, Temitope; Li, Zhenlong; Ning, Huan; Lessani, M Naser",
      "year": "2025",
      "venue": "International Journal of Digital Earth",
      "url": "https://scholar.google.com/scholar?q=GIS+copilot%3A+Towards+an+autonomous+GIS+agent+for+spatial+analysis",
      "link_label": "Find publication"
    },
    {
      "title": "GeoAI: spatially explicit artificial intelligence techniques for geographic knowledge discovery and beyond",
      "authors": "Janowicz, Krzysztof; Gao, Song; McKenzie, Grant; Hu, Yingjie; Bhaduri, Budhendra",
      "year": "2020",
      "venue": "International Journal of Geographical Information Science",
      "url": "https://scholar.google.com/scholar?q=GeoAI%3A+spatially+explicit+artificial+intelligence+techniques+for+geographic+knowledge+discovery+and+beyond",
      "link_label": "Find publication"
    },
    {
      "title": "GeoAI for Knowledge Graph Construction: Identifying Causality Between Cascading Events to Support Environmental Resilience Research",
      "authors": "Yuanyuan Tian; Wenwen Li",
      "year": "2022",
      "venue": "arXiv",
      "url": "https://arxiv.org/abs/2211.06011",
      "link_label": "Publication"
    },
    {
      "title": "Towards Intelligent Landslide Susceptibility Evaluation: Knowledge Extraction and Rule Mining",
      "authors": "Xuexi Yang et al.",
      "year": "2025",
      "venue": "Knowledge-Based Systems",
      "url": "https://doi.org/10.1016/j.knosys.2025.114656",
      "link_label": "Publication"
    },
    {
      "title": "An event logic graph for geographic environment observation planning in disaster chain monitoring",
      "authors": "Yunbo Zhang et al.",
      "year": "2024",
      "venue": "International Journal of Applied Earth Observation and Geoinformation",
      "url": "https://doi.org/10.1016/j.jag.2024.104220",
      "link_label": "Publication"
    },
    {
      "title": "Know, Know Where, KnowWhereGraph: A densely connected, cross-domain knowledge graph and geo-enrichment service stack for applications in environmental intelligence",
      "authors": "Krzysztof Janowicz et al.",
      "year": "2022",
      "venue": "AI Magazine",
      "url": "https://doi.org/10.1002/aaai.12043",
      "link_label": "Publication"
    },
    {
      "title": "The KnowWhereGraph: A Large-Scale Geo-Knowledge Graph for Interdisciplinary Knowledge Discovery and Geo-Enrichment",
      "authors": "Rui Zhu et al.",
      "year": "2026",
      "venue": "Transactions in GIS",
      "url": "https://doi.org/10.1111/tgis.70184",
      "link_label": "Publication"
    }
  ],
  "domains": [
    "General Geographic Knowledge",
    "Urban and Built Environment",
    "Tourism and Human Mobility",
    "Transportation and Maritime",
    "Disaster and Emergency",
    "Ecology and Environment",
    "Hydrology and Geoscience",
    "Socioeconomic and Geopolitical"
  ],
  "availability": [
    "Downloadable",
    "Queryable API / SPARQL",
    "Code Available",
    "Paper Only"
  ]
};
window.GEOKG_DIAGRAMS = {
  "figures/overview/knowwheregraph.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSI2MTAiCiB2aWV3Qm94PSIwLjAwIDAuMDAgNzU0LjAwIDIzNi4wMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CjxnIGlkPSJncmFwaDAiIGNsYXNzPSJncmFwaCIgdHJhbnNmb3JtPSJzY2FsZSgxIDEpIHJvdGF0ZSgwKSB0cmFuc2xhdGUoMTQuNCAyMjIpIj4KPHRpdGxlPk92ZXJ2aWV3PC90aXRsZT4KPHBvbHlnb24gZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBwb2ludHM9Ii0xNC40LDE0LjQgLTE0LjQsLTIyMiA3MzkuMzUsLTIyMiA3MzkuMzUsMTQuNCAtMTQuNCwxNC40Ii8+CjwhLS0gbjAmIzQ1OyZndDtuMSAtLT4KPGcgaWQ9ImVkZ2UxIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24xPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0zMTguNzEsLTE4My44OEMyNTUsLTE3OC44MyAxNjguNTgsLTE2OS4zNCAxMzcuOSwtMTUzLjYgMTI2LjY0LC0xNDcuODIgMTE2LjYyLC0xMzguMTkgMTA4LjgsLTEyOSIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIxMTAuOTIsLTEyNy41NiAxMDQuMzYsLTEyMy40OCAxMDYuOTQsLTEzMC43NyAxMTAuOTIsLTEyNy41NiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjEzNy45IiB5PSItMTQyLjEiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoHNvc2E6aGFzRmVhdHVyZU9mSW50ZXJlc3TCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAmIzQ1OyZndDtuMiAtLT4KPGcgaWQ9ImVkZ2UyIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24yPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0zMjkuNjMsLTE3MS4xOEMzMjEuOTEsLTE2Ni42MSAzMTQuOTUsLTE2MC44NSAzMDkuNzksLTE1My42IDMwNS4yLC0xNDcuMTMgMzAzLjUzLC0xMzguODkgMzAzLjI3LC0xMzEuMDIiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMzA1LjgyLC0xMzEuMTggMzAzLjQ3LC0xMjMuODIgMzAwLjcxLC0xMzEuMDQgMzA1LjgyLC0xMzEuMTgiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIzMDkuNzkiIHk9Ii0xNDIuMSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgc29zYTpvYnNlcnZlZFByb3BlcnR5wqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjMgLS0+CjxnIGlkPSJlZGdlMyIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMzwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNNDMwLjM5LC0xNzEuMThDNDM4LjkxLC0xNjYuMjMgNDQ3LjUzLC0xNjAuMzIgNDU0LjYxLC0xNTMuNiA0NjEuNzgsLTE0Ni43OSA0NjguMDMsLTEzOCA0NzIuOTksLTEyOS43NSIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSI0NzUuMSwtMTMxLjIxIDQ3Ni41LC0xMjMuNiA0NzAuNjYsLTEyOC42OCA0NzUuMSwtMTMxLjIxIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNDY1Ljk0IiB5PSItMTQyLjEiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoHNvc2E6bWFkZUJ5U2Vuc29ywqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjQgLS0+CjxnIGlkPSJlZGdlNCIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuNDwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBzdHJva2UtZGFzaGFycmF5PSI1LDIiIGQ9Ik00NjYuNDUsLTE4MS45MkM1MTcuNDEsLTE3Ni4yNyA1NzkuOSwtMTY2LjkzIDYwMi42MSwtMTUzLjYgNjEyLjU1LC0xNDcuNzcgNjIwLjk2LC0xMzguMzcgNjI3LjM5LC0xMjkuMzciLz4KPHBvbHlnb24gZmlsbD0iIzY5NzQ4MCIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iNjI5LjQzLC0xMzAuOTIgNjMxLjM2LC0xMjMuNDMgNjI1LjE4LC0xMjguMDggNjI5LjQzLC0xMzAuOTIiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI2MTguMjMiIHk9Ii0xNDIuMSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjM2U0OTU0Ij7CoMKgc29zYTpyZXN1bHRUaW1lwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4xJiM0NTsmZ3Q7bjUgLS0+CjxnIGlkPSJlZGdlNSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjEmIzQ1OyZndDtuNTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNOTEuNjEsLTg1LjQ0QzkxLjYxLC03My44NiA5MS42MSwtNTguNDMgOTEuNjEsLTQ1LjM2Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9Ijk0LjE3LC00NS4zNyA5MS42MSwtMzguMDcgODkuMDYsLTQ1LjM3IDk0LjE3LC00NS4zNyIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjkxLjYxIiB5PSItNTYuMyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgc3BhdGlhbCByZWxhdGlvbsKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCAtLT4KPGcgaWQ9Im5vZGUxIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMDwvdGl0bGU+CjxwYXRoIGZpbGw9IiNjYmUzZTkiIHN0cm9rZT0iIzMxNWE2OCIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik00NTQuMDksLTIwNy42QzQ1NC4wOSwtMjA3LjYgMzMxLjEzLC0yMDcuNiAzMzEuMTMsLTIwNy42IDMyNS4xMywtMjA3LjYgMzE5LjEzLC0yMDEuNiAzMTkuMTMsLTE5NS42IDMxOS4xMywtMTk1LjYgMzE5LjEzLC0xODMuNiAzMTkuMTMsLTE4My42IDMxOS4xMywtMTc3LjYgMzI1LjEzLC0xNzEuNiAzMzEuMTMsLTE3MS42IDMzMS4xMywtMTcxLjYgNDU0LjA5LC0xNzEuNiA0NTQuMDksLTE3MS42IDQ2MC4wOSwtMTcxLjYgNDY2LjA5LC0xNzcuNiA0NjYuMDksLTE4My42IDQ2Ni4wOSwtMTgzLjYgNDY2LjA5LC0xOTUuNiA0NjYuMDksLTE5NS42IDQ2Ni4wOSwtMjAxLjYgNDYwLjA5LC0yMDcuNiA0NTQuMDksLTIwNy42Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMzMxLjM3IiB5PSItMTg2LjI1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTYzYzQ4Ij5zb3NhOk9ic2VydmF0aW9uPC90ZXh0Pgo8L2c+CjwhLS0gbjEgLS0+CjxnIGlkPSJub2RlMiIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjE8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMTcxLjIyLC0xMjEuOEMxNzEuMjIsLTEyMS44IDEyLC0xMjEuOCAxMiwtMTIxLjggNiwtMTIxLjggMCwtMTE1LjggMCwtMTA5LjggMCwtMTA5LjggMCwtOTcuOCAwLC05Ny44IDAsLTkxLjggNiwtODUuOCAxMiwtODUuOCAxMiwtODUuOCAxNzEuMjIsLTg1LjggMTcxLjIyLC04NS44IDE3Ny4yMiwtODUuOCAxODMuMjIsLTkxLjggMTgzLjIyLC05Ny44IDE4My4yMiwtOTcuOCAxODMuMjIsLTEwOS44IDE4My4yMiwtMTA5LjggMTgzLjIyLC0xMTUuOCAxNzcuMjIsLTEyMS44IDE3MS4yMiwtMTIxLjgiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMi4yNCIgeT0iLTEwMC40NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+c29zYTpGZWF0dXJlT2ZJbnRlcmVzdDwvdGV4dD4KPC9nPgo8IS0tIG4yIC0tPgo8ZyBpZD0ibm9kZTMiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4yPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTM5NS4xLC0xMjEuOEMzOTUuMSwtMTIxLjggMjE4LjEzLC0xMjEuOCAyMTguMTMsLTEyMS44IDIxMi4xMywtMTIxLjggMjA2LjEzLC0xMTUuOCAyMDYuMTMsLTEwOS44IDIwNi4xMywtMTA5LjggMjA2LjEzLC05Ny44IDIwNi4xMywtOTcuOCAyMDYuMTMsLTkxLjggMjEyLjEzLC04NS44IDIxOC4xMywtODUuOCAyMTguMTMsLTg1LjggMzk1LjEsLTg1LjggMzk1LjEsLTg1LjggNDAxLjEsLTg1LjggNDA3LjEsLTkxLjggNDA3LjEsLTk3LjggNDA3LjEsLTk3LjggNDA3LjEsLTEwOS44IDQwNy4xLC0xMDkuOCA0MDcuMSwtMTE1LjggNDAxLjEsLTEyMS44IDM5NS4xLC0xMjEuOCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjIxOC4zNyIgeT0iLTEwMC40NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+c29zYTpPYnNlcnZhYmxlUHJvcGVydHk8L3RleHQ+CjwvZz4KPCEtLSBuMyAtLT4KPGcgaWQ9Im5vZGU0IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMzwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik01MjkuMzcsLTEyMS44QzUyOS4zNywtMTIxLjggNDQxLjg1LC0xMjEuOCA0NDEuODUsLTEyMS44IDQzNS44NSwtMTIxLjggNDI5Ljg1LC0xMTUuOCA0MjkuODUsLTEwOS44IDQyOS44NSwtMTA5LjggNDI5Ljg1LC05Ny44IDQyOS44NSwtOTcuOCA0MjkuODUsLTkxLjggNDM1Ljg1LC04NS44IDQ0MS44NSwtODUuOCA0NDEuODUsLTg1LjggNTI5LjM3LC04NS44IDUyOS4zNywtODUuOCA1MzUuMzcsLTg1LjggNTQxLjM3LC05MS44IDU0MS4zNywtOTcuOCA1NDEuMzcsLTk3LjggNTQxLjM3LC0xMDkuOCA1NDEuMzcsLTEwOS44IDU0MS4zNywtMTE1LjggNTM1LjM3LC0xMjEuOCA1MjkuMzcsLTEyMS44Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNDQyLjA5IiB5PSItMTAwLjQ1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5zb3NhOlNlbnNvcjwvdGV4dD4KPC9nPgo8IS0tIG40IC0tPgo8ZyBpZD0ibm9kZTUiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm40PC90aXRsZT4KPHBhdGggZmlsbD0iI2YwZjFmMyIgc3Ryb2tlPSIjNzc4MjhjIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTcwMS4wOCwtMTIxLjhDNzAxLjA4LC0xMjEuOCA1ODIuMTUsLTEyMS44IDU4Mi4xNSwtMTIxLjggNTc2LjE1LC0xMjEuOCA1NzAuMTUsLTExNS44IDU3MC4xNSwtMTA5LjggNTcwLjE1LC0xMDkuOCA1NzAuMTUsLTk3LjggNTcwLjE1LC05Ny44IDU3MC4xNSwtOTEuOCA1NzYuMTUsLTg1LjggNTgyLjE1LC04NS44IDU4Mi4xNSwtODUuOCA3MDEuMDgsLTg1LjggNzAxLjA4LC04NS44IDcwNy4wOCwtODUuOCA3MTMuMDgsLTkxLjggNzEzLjA4LC05Ny44IDcxMy4wOCwtOTcuOCA3MTMuMDgsLTEwOS44IDcxMy4wOCwtMTA5LjggNzEzLjA4LC0xMTUuOCA3MDcuMDgsLTEyMS44IDcwMS4wOCwtMTIxLjgiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI1ODIuMzkiIHk9Ii0xMDAuNDUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMzMjNmNGIiPk9ic2VydmF0aW9uIHRpbWU8L3RleHQ+CjwvZz4KPCEtLSBuNSAtLT4KPGcgaWQ9Im5vZGU2IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uNTwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0xNDQuMjIsLTM2QzE0NC4yMiwtMzYgMzkuMDEsLTM2IDM5LjAxLC0zNiAzMy4wMSwtMzYgMjcuMDEsLTMwIDI3LjAxLC0yNCAyNy4wMSwtMjQgMjcuMDEsLTEyIDI3LjAxLC0xMiAyNy4wMSwtNiAzMy4wMSwwIDM5LjAxLDAgMzkuMDEsMCAxNDQuMjIsMCAxNDQuMjIsMCAxNTAuMjIsMCAxNTYuMjIsLTYgMTU2LjIyLC0xMiAxNTYuMjIsLTEyIDE1Ni4yMiwtMjQgMTU2LjIyLC0yNCAxNTYuMjIsLTMwIDE1MC4yMiwtMzYgMTQ0LjIyLC0zNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjM5LjI1IiB5PSItMTQuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPmt3ZyYjNDU7b250OlMyQ2VsbDwvdGV4dD4KPC9nPgo8L2c+Cjwvc3ZnPgo=",
  "figures/overview/dde-geoscience-knowledge-graph.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSI4ODgiCiB2aWV3Qm94PSIwLjAwIDAuMDAgNTE4LjAwIDIzNi4wMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CjxnIGlkPSJncmFwaDAiIGNsYXNzPSJncmFwaCIgdHJhbnNmb3JtPSJzY2FsZSgxIDEpIHJvdGF0ZSgwKSB0cmFuc2xhdGUoMTQuNCAyMjIpIj4KPHRpdGxlPk92ZXJ2aWV3PC90aXRsZT4KPHBvbHlnb24gZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBwb2ludHM9Ii0xNC40LDE0LjQgLTE0LjQsLTIyMiA1MDMuMjMsLTIyMiA1MDMuMjMsMTQuNCAtMTQuNCwxNC40Ii8+CjwhLS0gbjAmIzQ1OyZndDtuMCAtLT4KPGcgaWQ9ImVkZ2UyIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24wPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0xNjYuMSwtMTExLjIxQzE3OS40LC0xMTAuMTIgMTg4LjUxLC0xMDcuNjUgMTg4LjUxLC0xMDMuOCAxODguNTEsLTEwMC44OCAxODMuMjgsLTk4Ljc1IDE3NC45NiwtOTcuNDIiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMTc1LjM2LC05NC45IDE2Ny44MSwtOTYuNTkgMTc0Ljc3LC05OS45NyAxNzUuMzYsLTk0LjkiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxODguNTEiIHk9Ii0xMDYuMSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgc2VtYW50aWMsIHRlbXBvcmFsIG9ywqDCoDwvdGV4dD4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxOTYuODEiIHk9Ii05Mi4zIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBzcGF0aWFsIGFzc29jaWF0aW9uwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjEgLS0+CjxnIGlkPSJlZGdlMSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBzdHJva2UtZGFzaGFycmF5PSI1LDIiIGQ9Ik04Mi43NSwtODUuNDRDODIuNzUsLTczLjg2IDgyLjc1LC01OC40MyA4Mi43NSwtNDUuMzYiLz4KPHBvbHlnb24gZmlsbD0iIzY5NzQ4MCIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iODUuMzEsLTQ1LjM3IDgyLjc1LC0zOC4wNyA4MC4yLC00NS4zNyA4NS4zMSwtNDUuMzciLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI4Mi43NSIgeT0iLTU2LjMiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzNlNDk1NCI+wqDCoGF0dHJpYnV0ZSByZWxhdGlvbnNoaXDCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjImIzQ1OyZndDtuMCAtLT4KPGcgaWQ9ImVkZ2UzIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMiYjNDU7Jmd0O24wPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0yMTQuNzUsLTE3MS4wM0MxODguOCwtMTU4LjAyIDE1My4zMSwtMTQwLjIgMTI1LjY2LC0xMjYuMzMiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMTI2LjkzLC0xMjQuMTEgMTE5LjI2LC0xMjMuMTIgMTI0LjY0LC0xMjguNjggMTI2LjkzLC0xMjQuMTEiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxNzYuMjUiIHk9Ii0xNDIuMSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgaW5zdGFuY2UgcmVsYXRpb25zaGlwwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4yJiM0NTsmZ3Q7bjMgLS0+CjxnIGlkPSJlZGdlNCIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjImIzQ1OyZndDtuMzwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBzdHJva2UtZGFzaGFycmF5PSI1LDIiIGQ9Ik0yODQuNTUsLTE3MS4wM0MzMTAuMzQsLTE1OC4wMiAzNDUuNjIsLTE0MC4yIDM3My4xMSwtMTI2LjMzIi8+Cjxwb2x5Z29uIGZpbGw9IiM2OTc0ODAiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjM3NC4xLC0xMjguNjkgMzc5LjQ2LC0xMjMuMTIgMzcxLjc5LC0xMjQuMTMgMzc0LjEsLTEyOC42OSIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjM0Mi42OSIgeT0iLTE0Mi4xIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMzZTQ5NTQiPsKgwqBhdHRyaWJ1dGUgcmVsYXRpb25zaGlwwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wIC0tPgo8ZyBpZD0ibm9kZTEiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4wPC90aXRsZT4KPHBhdGggZmlsbD0iI2NiZTNlOSIgc3Ryb2tlPSIjMzE1YTY4IiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTE1My41MSwtMTIxLjhDMTUzLjUxLC0xMjEuOCAxMiwtMTIxLjggMTIsLTEyMS44IDYsLTEyMS44IDAsLTExNS44IDAsLTEwOS44IDAsLTEwOS44IDAsLTk3LjggMCwtOTcuOCAwLC05MS44IDYsLTg1LjggMTIsLTg1LjggMTIsLTg1LjggMTUzLjUxLC04NS44IDE1My41MSwtODUuOCAxNTkuNTEsLTg1LjggMTY1LjUxLC05MS44IDE2NS41MSwtOTcuOCAxNjUuNTEsLTk3LjggMTY1LjUxLC0xMDkuOCAxNjUuNTEsLTEwOS44IDE2NS41MSwtMTE1LjggMTU5LjUxLC0xMjEuOCAxNTMuNTEsLTEyMS44Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTIuMjQiIHk9Ii0xMDAuNDUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNjNjNDgiPkdlb3NjaWVuY2UgY29uY2VwdDwvdGV4dD4KPC9nPgo8IS0tIG4xIC0tPgo8ZyBpZD0ibm9kZTIiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4xPC90aXRsZT4KPHBhdGggZmlsbD0iI2YwZjFmMyIgc3Ryb2tlPSIjNzc4MjhjIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTE0My4wMSwtMzZDMTQzLjAxLC0zNiAyMi41LC0zNiAyMi41LC0zNiAxNi41LC0zNiAxMC41LC0zMCAxMC41LC0yNCAxMC41LC0yNCAxMC41LC0xMiAxMC41LC0xMiAxMC41LC02IDE2LjUsMCAyMi41LDAgMjIuNSwwIDE0My4wMSwwIDE0My4wMSwwIDE0OS4wMSwwIDE1NS4wMSwtNiAxNTUuMDEsLTEyIDE1NS4wMSwtMTIgMTU1LjAxLC0yNCAxNTUuMDEsLTI0IDE1NS4wMSwtMzAgMTQ5LjAxLC0zNiAxNDMuMDEsLTM2Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjIuNzQiIHk9Ii0xNC42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzMyM2Y0YiI+Q29uY2VwdCBhdHRyaWJ1dGU8L3RleHQ+CjwvZz4KPCEtLSBuMiAtLT4KPGcgaWQ9Im5vZGUzIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMjwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0yOTguNzQsLTIwNy42QzI5OC43NCwtMjA3LjYgMjAwLjc3LC0yMDcuNiAyMDAuNzcsLTIwNy42IDE5NC43NywtMjA3LjYgMTg4Ljc3LC0yMDEuNiAxODguNzcsLTE5NS42IDE4OC43NywtMTk1LjYgMTg4Ljc3LC0xODMuNiAxODguNzcsLTE4My42IDE4OC43NywtMTc3LjYgMTk0Ljc3LC0xNzEuNiAyMDAuNzcsLTE3MS42IDIwMC43NywtMTcxLjYgMjk4Ljc0LC0xNzEuNiAyOTguNzQsLTE3MS42IDMwNC43NCwtMTcxLjYgMzEwLjc0LC0xNzcuNiAzMTAuNzQsLTE4My42IDMxMC43NCwtMTgzLjYgMzEwLjc0LC0xOTUuNiAzMTAuNzQsLTE5NS42IDMxMC43NCwtMjAxLjYgMzA0Ljc0LC0yMDcuNiAyOTguNzQsLTIwNy42Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjAxLjAxIiB5PSItMTg2LjI1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5JbnN0YW5jZSBub2RlPC90ZXh0Pgo8L2c+CjwhLS0gbjMgLS0+CjxnIGlkPSJub2RlNCIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZjBmMWYzIiBzdHJva2U9IiM3NzgyOGMiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNNDc2LjgzLC0xMjEuOEM0NzYuODMsLTEyMS44IDM1NC42OCwtMTIxLjggMzU0LjY4LC0xMjEuOCAzNDguNjgsLTEyMS44IDM0Mi42OCwtMTE1LjggMzQyLjY4LC0xMDkuOCAzNDIuNjgsLTEwOS44IDM0Mi42OCwtOTcuOCAzNDIuNjgsLTk3LjggMzQyLjY4LC05MS44IDM0OC42OCwtODUuOCAzNTQuNjgsLTg1LjggMzU0LjY4LC04NS44IDQ3Ni44MywtODUuOCA0NzYuODMsLTg1LjggNDgyLjgzLC04NS44IDQ4OC44MywtOTEuOCA0ODguODMsLTk3LjggNDg4LjgzLC05Ny44IDQ4OC44MywtMTA5LjggNDg4LjgzLC0xMDkuOCA0ODguODMsLTExNS44IDQ4Mi44MywtMTIxLjggNDc2LjgzLC0xMjEuOCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjM1NC45MiIgeT0iLTEwMC40NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzMyM2Y0YiI+SW5zdGFuY2UgcHJvcGVydHk8L3RleHQ+CjwvZz4KPC9nPgo8L3N2Zz4K",
  "figures/overview/the-world-avatar.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSI2ODAiCiB2aWV3Qm94PSIwLjAwIDAuMDAgNjc3LjAwIDIzNi4wMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CjxnIGlkPSJncmFwaDAiIGNsYXNzPSJncmFwaCIgdHJhbnNmb3JtPSJzY2FsZSgxIDEpIHJvdGF0ZSgwKSB0cmFuc2xhdGUoMTQuNCAyMjIpIj4KPHRpdGxlPk92ZXJ2aWV3PC90aXRsZT4KPHBvbHlnb24gZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBwb2ludHM9Ii0xNC40LDE0LjQgLTE0LjQsLTIyMiA2NjMuMDksLTIyMiA2NjMuMDksMTQuNCAtMTQuNCwxNC40Ii8+CjwhLS0gbjAmIzQ1OyZndDtuMSAtLT4KPGcgaWQ9ImVkZ2UxIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24xPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjM2Y1ZTY5IiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0zNTguMzIsLTE3MS4wMkMzNzEuNDYsLTE2NS44NSAzODUuNTIsLTE1OS44OCAzOTguMTUsLTE1My42IDQwOC43MSwtMTQ4LjM2IDQxMC4zLC0xNDUuMTYgNDIwLjc5LC0xMzkuOCA0MzEuMTUsLTEzNC41MSA0NDIuNSwtMTI5LjM0IDQ1My4zOSwtMTI0LjY4Ii8+Cjxwb2x5Z29uIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzNmNWU2OSIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjQ1NC4yOSwtMTI3LjA4IDQ2MC4wMiwtMTIxLjg5IDQ1Mi4zLC0xMjIuMzcgNDU0LjI5LC0xMjcuMDgiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI0MjAuNzkiIHk9Ii0xNDIuMSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgcmRmczpzdWJDbGFzc09mwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjMgLS0+CjxnIGlkPSJlZGdlMyIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMzwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMjM5LjI3LC0xODIuOTJDMTkxLC0xNzcuNzYgMTMyLjEsLTE2OC42MSAxMTIuNCwtMTUzLjYgMTA0LjksLTE0Ny44OCA5OS43LC0xMzkuMTMgOTYuMTYsLTEzMC42MiIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSI5OC42MiwtMTI5LjkxIDkzLjczLC0xMjMuOTEgOTMuODIsLTEzMS42NSA5OC42MiwtMTI5LjkxIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTEyLjQiIHk9Ii0xNDIuMSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgaGFzT250b0NpdHlHTUxSZXByZXNlbnRhdGlvbsKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O241IC0tPgo8ZyBpZD0iZWRnZTUiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjU8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgc3Ryb2tlLWRhc2hhcnJheT0iNSwyIiBkPSJNMzA5LjAzLC0xNzEuMTVDMzA4Ljk5LC0xNjUuNTUgMzA4Ljk2LC0xNTkuMzEgMzA4Ljk0LC0xNTMuNiAzMDguOTIsLTE0Ni4yMSAzMDguOTQsLTEzOC4yIDMwOC45NywtMTMwLjg0Ii8+Cjxwb2x5Z29uIGZpbGw9IiM2OTc0ODAiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjMxMS41MywtMTMxIDMwOS4wMSwtMTIzLjY5IDMwNi40MiwtMTMwLjk4IDMxMS41MywtMTMxIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMzA4Ljk0IiB5PSItMTQyLjEiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzNlNDk1NCI+wqDCoGhhc0lkZW50aWZpZXLCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjEmIzQ1OyZndDtuNCAtLT4KPGcgaWQ9ImVkZ2U0IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMSYjNDU7Jmd0O240PC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik01MDQuMTUsLTg1LjQ0QzUwNC4xNSwtNzMuODYgNTA0LjE1LC01OC40MyA1MDQuMTUsLTQ1LjM2Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjUwNi43MSwtNDUuMzcgNTA0LjE1LC0zOC4wNyA1MDEuNiwtNDUuMzcgNTA2LjcxLC00NS4zNyIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjUwNC4xNSIgeT0iLTU2LjMiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoGhhcyBhZGRyZXNzwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4yJiM0NTsmZ3Q7bjEgLS0+CjxnIGlkPSJlZGdlMiIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjImIzQ1OyZndDtuMTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzNmNWU2OSIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNNTUxLjY2LC0xNzEuNDNDNTQ2LjY4LC0xNjEuODYgNTQwLjAzLC0xNDkuODggNTMzLjE1LC0xMzkuOCA1MzAuNzMsLTEzNi4yNCA1MjguMDEsLTEzMi42IDUyNS4yNSwtMTI5LjA5Ii8+Cjxwb2x5Z29uIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzNmNWU2OSIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjUyNy4yNSwtMTI3LjUgNTIwLjY2LC0xMjMuNDQgNTIzLjI4LC0xMzAuNzIgNTI3LjI1LC0xMjcuNSIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjU0MS4zMyIgeT0iLTE0Mi4xIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqByZGZzOnN1YkNsYXNzT2bCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAgLS0+CjxnIGlkPSJub2RlMSIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjA8L3RpdGxlPgo8cGF0aCBmaWxsPSIjY2JlM2U5IiBzdHJva2U9IiMzMTVhNjgiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMzY2LjU4LC0yMDcuNkMzNjYuNTgsLTIwNy42IDI1MS43MywtMjA3LjYgMjUxLjczLC0yMDcuNiAyNDUuNzMsLTIwNy42IDIzOS43MywtMjAxLjYgMjM5LjczLC0xOTUuNiAyMzkuNzMsLTE5NS42IDIzOS43MywtMTgzLjYgMjM5LjczLC0xODMuNiAyMzkuNzMsLTE3Ny42IDI0NS43MywtMTcxLjYgMjUxLjczLC0xNzEuNiAyNTEuNzMsLTE3MS42IDM2Ni41OCwtMTcxLjYgMzY2LjU4LC0xNzEuNiAzNzIuNTgsLTE3MS42IDM3OC41OCwtMTc3LjYgMzc4LjU4LC0xODMuNiAzNzguNTgsLTE4My42IDM3OC41OCwtMTk1LjYgMzc4LjU4LC0xOTUuNiAzNzguNTgsLTIwMS42IDM3Mi41OCwtMjA3LjYgMzY2LjU4LC0yMDcuNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjI1MS45NyIgeT0iLTE4Ni4yNSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE2M2M0OCI+ZGFiZ2VvOkJ1aWxkaW5nPC90ZXh0Pgo8L2c+CjwhLS0gbjEgLS0+CjxnIGlkPSJub2RlMiIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjE8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNNTM0LjIxLC0xMjEuOEM1MzQuMjEsLTEyMS44IDQ3NC4xLC0xMjEuOCA0NzQuMSwtMTIxLjggNDY4LjEsLTEyMS44IDQ2Mi4xLC0xMTUuOCA0NjIuMSwtMTA5LjggNDYyLjEsLTEwOS44IDQ2Mi4xLC05Ny44IDQ2Mi4xLC05Ny44IDQ2Mi4xLC05MS44IDQ2OC4xLC04NS44IDQ3NC4xLC04NS44IDQ3NC4xLC04NS44IDUzNC4yMSwtODUuOCA1MzQuMjEsLTg1LjggNTQwLjIxLC04NS44IDU0Ni4yMSwtOTEuOCA1NDYuMjEsLTk3LjggNTQ2LjIxLC05Ny44IDU0Ni4yMSwtMTA5LjggNTQ2LjIxLC0xMDkuOCA1NDYuMjEsLTExNS44IDU0MC4yMSwtMTIxLjggNTM0LjIxLC0xMjEuOCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjQ3NC4zNCIgeT0iLTEwMC40NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+UHJvcGVydHk8L3RleHQ+CjwvZz4KPCEtLSBuMiAtLT4KPGcgaWQ9Im5vZGUzIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMjwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik01NzUuMTUsLTIwNy42QzU3NS4xNSwtMjA3LjYgNTQ1LjE1LC0yMDcuNiA1NDUuMTUsLTIwNy42IDUzOS4xNSwtMjA3LjYgNTMzLjE1LC0yMDEuNiA1MzMuMTUsLTE5NS42IDUzMy4xNSwtMTk1LjYgNTMzLjE1LC0xODMuNiA1MzMuMTUsLTE4My42IDUzMy4xNSwtMTc3LjYgNTM5LjE1LC0xNzEuNiA1NDUuMTUsLTE3MS42IDU0NS4xNSwtMTcxLjYgNTc1LjE1LC0xNzEuNiA1NzUuMTUsLTE3MS42IDU4MS4xNSwtMTcxLjYgNTg3LjE1LC0xNzcuNiA1ODcuMTUsLTE4My42IDU4Ny4xNSwtMTgzLjYgNTg3LjE1LC0xOTUuNiA1ODcuMTUsLTE5NS42IDU4Ny4xNSwtMjAxLjYgNTgxLjE1LC0yMDcuNiA1NzUuMTUsLTIwNy42Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNTQ3LjI3IiB5PSItMTg2LjI1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5GbGF0PC90ZXh0Pgo8L2c+CjwhLS0gbjMgLS0+CjxnIGlkPSJub2RlNCIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMTY2LjMxLC0xMjEuOEMxNjYuMzEsLTEyMS44IDEyLC0xMjEuOCAxMiwtMTIxLjggNiwtMTIxLjggMCwtMTE1LjggMCwtMTA5LjggMCwtMTA5LjggMCwtOTcuOCAwLC05Ny44IDAsLTkxLjggNiwtODUuOCAxMiwtODUuOCAxMiwtODUuOCAxNjYuMzEsLTg1LjggMTY2LjMxLC04NS44IDE3Mi4zMSwtODUuOCAxNzguMzEsLTkxLjggMTc4LjMxLC05Ny44IDE3OC4zMSwtOTcuOCAxNzguMzEsLTEwOS44IDE3OC4zMSwtMTA5LjggMTc4LjMxLC0xMTUuOCAxNzIuMzEsLTEyMS44IDE2Ni4zMSwtMTIxLjgiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMi4yNCIgeT0iLTEwMC40NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+T250b0NpdHlHTUwgYnVpbGRpbmc8L3RleHQ+CjwvZz4KPCEtLSBuNCAtLT4KPGcgaWQ9Im5vZGU1IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uNDwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik01NjMuNjIsLTM2QzU2My42MiwtMzYgNDQ0LjY5LC0zNiA0NDQuNjksLTM2IDQzOC42OSwtMzYgNDMyLjY5LC0zMCA0MzIuNjksLTI0IDQzMi42OSwtMjQgNDMyLjY5LC0xMiA0MzIuNjksLTEyIDQzMi42OSwtNiA0MzguNjksMCA0NDQuNjksMCA0NDQuNjksMCA1NjMuNjIsMCA1NjMuNjIsMCA1NjkuNjIsMCA1NzUuNjIsLTYgNTc1LjYyLC0xMiA1NzUuNjIsLTEyIDU3NS42MiwtMjQgNTc1LjYyLC0yNCA1NzUuNjIsLTMwIDU2OS42MiwtMzYgNTYzLjYyLC0zNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjQ0NC45MyIgeT0iLTE0LjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5pY29udGFjdDpBZGRyZXNzPC90ZXh0Pgo8L2c+CjwhLS0gbjUgLS0+CjxnIGlkPSJub2RlNiIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjU8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZjBmMWYzIiBzdHJva2U9IiM3NzgyOGMiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMzcxLjAyLC0xMjEuOEMzNzEuMDIsLTEyMS44IDI0Ny4yOSwtMTIxLjggMjQ3LjI5LC0xMjEuOCAyNDEuMjksLTEyMS44IDIzNS4yOSwtMTE1LjggMjM1LjI5LC0xMDkuOCAyMzUuMjksLTEwOS44IDIzNS4yOSwtOTcuOCAyMzUuMjksLTk3LjggMjM1LjI5LC05MS44IDI0MS4yOSwtODUuOCAyNDcuMjksLTg1LjggMjQ3LjI5LC04NS44IDM3MS4wMiwtODUuOCAzNzEuMDIsLTg1LjggMzc3LjAyLC04NS44IDM4My4wMiwtOTEuOCAzODMuMDIsLTk3LjggMzgzLjAyLC05Ny44IDM4My4wMiwtMTA5LjggMzgzLjAyLC0xMDkuOCAzODMuMDIsLTExNS44IDM3Ny4wMiwtMTIxLjggMzcxLjAyLC0xMjEuOCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjI0Ny41MyIgeT0iLTEwMC40NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzMyM2Y0YiI+QnVpbGRpbmcgaWRlbnRpZmllcjwvdGV4dD4KPC9nPgo8L2c+Cjwvc3ZnPgo=",
  "figures/overview/geoconnex.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSI4ODMiCiB2aWV3Qm94PSIwLjAwIDAuMDAgNTIxLjAwIDIzNi4wMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CjxnIGlkPSJncmFwaDAiIGNsYXNzPSJncmFwaCIgdHJhbnNmb3JtPSJzY2FsZSgxIDEpIHJvdGF0ZSgwKSB0cmFuc2xhdGUoMTQuNCAyMjIpIj4KPHRpdGxlPk92ZXJ2aWV3PC90aXRsZT4KPHBvbHlnb24gZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBwb2ludHM9Ii0xNC40LDE0LjQgLTE0LjQsLTIyMiA1MDcuMDksLTIyMiA1MDcuMDksMTQuNCAtMTQuNCwxNC40Ii8+CjwhLS0gbjAmIzQ1OyZndDtuMSAtLT4KPGcgaWQ9ImVkZ2UxIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24xPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0xNTEuNzQsLTE4Ni44MkM5Ny4xLC0xODMuNzggMjIuODYsLTE3NS42MSA0LjI0LC0xNTMuNiAtNC4zNSwtMTQzLjQ0IDEuOTQsLTEzNC4yOSAxMy41NCwtMTI2LjczIi8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjE0LjgxLC0xMjguOTQgMTkuODYsLTEyMy4wOSAxMi4yNiwtMTI0LjUxIDE0LjgxLC0xMjguOTQiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI0LjI0IiB5PSItMTQyLjEiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoHNjaGVtYTpzdWJqZWN0T2bCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAmIzQ1OyZndDtuMiAtLT4KPGcgaWQ9ImVkZ2UzIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24yPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0yMzIuOTksLTE3MS4wNEMyMzguNDgsLTE2NS43NCAyNDQuMTgsLTE1OS43IDI0OC44NCwtMTUzLjYgMjU0LjQsLTE0Ni4zMyAyNTkuNTMsLTEzNy43OCAyNjMuOCwtMTI5Ljg4Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjI2NS44NSwtMTMxLjQ2IDI2Ni45NiwtMTIzLjggMjYxLjMyLC0xMjkuMSAyNjUuODUsLTEzMS40NiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjI1Ny40MyIgeT0iLTE0Mi4xIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBnc3A6aGFzR2VvbWV0cnnCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAmIzQ1OyZndDtuNCAtLT4KPGcgaWQ9ImVkZ2U1IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O240PC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHN0cm9rZS1kYXNoYXJyYXk9IjUsMiIgZD0iTTI3My45NSwtMTg1LjM1QzMwNi45NCwtMTgxLjMxIDM0Ny4yNiwtMTcyLjUzIDM3OC44NCwtMTUzLjYgMzg4Ljc4LC0xNDcuNjQgMzk3LjQ0LC0xMzguNCA0MDQuMjIsLTEyOS41NSIvPgo8cG9seWdvbiBmaWxsPSIjNjk3NDgwIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSI0MDYuMjQsLTEzMS4xMSA0MDguNDQsLTEyMy42OSA0MDIuMSwtMTI4LjEyIDQwNi4yNCwtMTMxLjExIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMzk0LjkiIHk9Ii0xNDIuMSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjM2U0OTU0Ij7CoMKgc2NoZW1hOm5hbWXCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjEmIzQ1OyZndDtuMCAtLT4KPGcgaWQ9ImVkZ2UyIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMSYjNDU7Jmd0O24wPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik05Ny4yLC0xMjIuMzhDMTExLjM1LC0xMzEuOTYgMTI5LjQzLC0xNDMuODIgMTQ2LjA0LC0xNTMuNiAxNTMuNjYsLTE1OC4wOCAxNjEuOSwtMTYyLjY0IDE2OS45MSwtMTY2LjkxIi8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjE2OC42NCwtMTY5LjEzIDE3Ni4yOSwtMTcwLjI3IDE3MS4wMiwtMTY0LjYxIDE2OC42NCwtMTY5LjEzIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTQ2LjA0IiB5PSItMTQyLjEiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoHNjaGVtYTphYm91dMKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMiYjNDU7Jmd0O24zIC0tPgo8ZyBpZD0iZWRnZTQiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4yJiM0NTsmZ3Q7bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgc3Ryb2tlLWRhc2hhcnJheT0iNSwyIiBkPSJNMjc1Ljg0LC04NS40NEMyNzUuODQsLTczLjg2IDI3NS44NCwtNTguNDMgMjc1Ljg0LC00NS4zNiIvPgo8cG9seWdvbiBmaWxsPSIjNjk3NDgwIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIyNzguNCwtNDUuMzcgMjc1Ljg0LC0zOC4wNyAyNzMuMjksLTQ1LjM3IDI3OC40LC00NS4zNyIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjI3NS44NCIgeT0iLTU2LjMiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzNlNDk1NCI+wqDCoGdzcDphc1dLVMKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCAtLT4KPGcgaWQ9Im5vZGUxIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMDwvdGl0bGU+CjxwYXRoIGZpbGw9IiNjYmUzZTkiIHN0cm9rZT0iIzMxNWE2OCIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0yNjEuNDUsLTIwNy42QzI2MS40NSwtMjA3LjYgMTY0LjI0LC0yMDcuNiAxNjQuMjQsLTIwNy42IDE1OC4yNCwtMjA3LjYgMTUyLjI0LC0yMDEuNiAxNTIuMjQsLTE5NS42IDE1Mi4yNCwtMTk1LjYgMTUyLjI0LC0xODMuNiAxNTIuMjQsLTE4My42IDE1Mi4yNCwtMTc3LjYgMTU4LjI0LC0xNzEuNiAxNjQuMjQsLTE3MS42IDE2NC4yNCwtMTcxLjYgMjYxLjQ1LC0xNzEuNiAyNjEuNDUsLTE3MS42IDI2Ny40NSwtMTcxLjYgMjczLjQ1LC0xNzcuNiAyNzMuNDUsLTE4My42IDI3My40NSwtMTgzLjYgMjczLjQ1LC0xOTUuNiAyNzMuNDUsLTE5NS42IDI3My40NSwtMjAxLjYgMjY3LjQ1LC0yMDcuNiAyNjEuNDUsLTIwNy42Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTY0LjQ4IiB5PSItMTg2LjI1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTYzYzQ4Ij5zY2hlbWE6UGxhY2U8L3RleHQ+CjwvZz4KPCEtLSBuMSAtLT4KPGcgaWQ9Im5vZGUyIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMTwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0xMjcuNjksLTEyMS44QzEyNy42OSwtMTIxLjggMTUuOTksLTEyMS44IDE1Ljk5LC0xMjEuOCA5Ljk5LC0xMjEuOCAzLjk5LC0xMTUuOCAzLjk5LC0xMDkuOCAzLjk5LC0xMDkuOCAzLjk5LC05Ny44IDMuOTksLTk3LjggMy45OSwtOTEuOCA5Ljk5LC04NS44IDE1Ljk5LC04NS44IDE1Ljk5LC04NS44IDEyNy42OSwtODUuOCAxMjcuNjksLTg1LjggMTMzLjY5LC04NS44IDEzOS42OSwtOTEuOCAxMzkuNjksLTk3LjggMTM5LjY5LC05Ny44IDEzOS42OSwtMTA5LjggMTM5LjY5LC0xMDkuOCAxMzkuNjksLTExNS44IDEzMy42OSwtMTIxLjggMTI3LjY5LC0xMjEuOCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjE2LjIzIiB5PSItMTAwLjQ1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5zY2hlbWE6RGF0YXNldDwvdGV4dD4KPC9nPgo8IS0tIG4yIC0tPgo8ZyBpZD0ibm9kZTMiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4yPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTMwOS45MywtMTIxLjhDMzA5LjkzLC0xMjEuOCAyNDEuNzYsLTEyMS44IDI0MS43NiwtMTIxLjggMjM1Ljc2LC0xMjEuOCAyMjkuNzYsLTExNS44IDIyOS43NiwtMTA5LjggMjI5Ljc2LC0xMDkuOCAyMjkuNzYsLTk3LjggMjI5Ljc2LC05Ny44IDIyOS43NiwtOTEuOCAyMzUuNzYsLTg1LjggMjQxLjc2LC04NS44IDI0MS43NiwtODUuOCAzMDkuOTMsLTg1LjggMzA5LjkzLC04NS44IDMxNS45MywtODUuOCAzMjEuOTMsLTkxLjggMzIxLjkzLC05Ny44IDMyMS45MywtOTcuOCAzMjEuOTMsLTEwOS44IDMyMS45MywtMTA5LjggMzIxLjkzLC0xMTUuOCAzMTUuOTMsLTEyMS44IDMwOS45MywtMTIxLjgiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyNDIiIHk9Ii0xMDAuNDUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPkdlb21ldHJ5PC90ZXh0Pgo8L2c+CjwhLS0gbjMgLS0+CjxnIGlkPSJub2RlNCIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZjBmMWYzIiBzdHJva2U9IiM3NzgyOGMiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMzI1LjIzLC0zNkMzMjUuMjMsLTM2IDIyNi40NiwtMzYgMjI2LjQ2LC0zNiAyMjAuNDYsLTM2IDIxNC40NiwtMzAgMjE0LjQ2LC0yNCAyMTQuNDYsLTI0IDIxNC40NiwtMTIgMjE0LjQ2LC0xMiAyMTQuNDYsLTYgMjIwLjQ2LDAgMjI2LjQ2LDAgMjI2LjQ2LDAgMzI1LjIzLDAgMzI1LjIzLDAgMzMxLjIzLDAgMzM3LjIzLC02IDMzNy4yMywtMTIgMzM3LjIzLC0xMiAzMzcuMjMsLTI0IDMzNy4yMywtMjQgMzM3LjIzLC0zMCAzMzEuMjMsLTM2IDMyNS4yMywtMzYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyMjYuNyIgeT0iLTE0LjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMzIzZjRiIj5nc3A6d2t0TGl0ZXJhbDwvdGV4dD4KPC9nPgo8IS0tIG40IC0tPgo8ZyBpZD0ibm9kZTUiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm40PC90aXRsZT4KPHBhdGggZmlsbD0iI2YwZjFmMyIgc3Ryb2tlPSIjNzc4MjhjIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTQzOS44MywtMTIxLjhDNDM5LjgzLC0xMjEuOCAzOTkuODYsLTEyMS44IDM5OS44NiwtMTIxLjggMzkzLjg2LC0xMjEuOCAzODcuODYsLTExNS44IDM4Ny44NiwtMTA5LjggMzg3Ljg2LC0xMDkuOCAzODcuODYsLTk3LjggMzg3Ljg2LC05Ny44IDM4Ny44NiwtOTEuOCAzOTMuODYsLTg1LjggMzk5Ljg2LC04NS44IDM5OS44NiwtODUuOCA0MzkuODMsLTg1LjggNDM5LjgzLC04NS44IDQ0NS44MywtODUuOCA0NTEuODMsLTkxLjggNDUxLjgzLC05Ny44IDQ1MS44MywtOTcuOCA0NTEuODMsLTEwOS44IDQ1MS44MywtMTA5LjggNDUxLjgzLC0xMTUuOCA0NDUuODMsLTEyMS44IDQzOS44MywtMTIxLjgiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI0MDAuMSIgeT0iLTEwMC40NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzMyM2Y0YiI+TmFtZTwvdGV4dD4KPC9nPgo8L2c+Cjwvc3ZnPgo=",
  "figures/overview/ocean-data-information-system.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSIxMDcxIgogdmlld0JveD0iMC4wMCAwLjAwIDU0OC4wMCAzMDEuMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgo8ZyBpZD0iZ3JhcGgwIiBjbGFzcz0iZ3JhcGgiIHRyYW5zZm9ybT0ic2NhbGUoMSAxKSByb3RhdGUoMCkgdHJhbnNsYXRlKDE0LjQgMjg2LjQpIj4KPHRpdGxlPk92ZXJ2aWV3PC90aXRsZT4KPHBvbHlnb24gZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBwb2ludHM9Ii0xNC40LDE0LjQgLTE0LjQsLTI4Ni40IDUzMy43NCwtMjg2LjQgNTMzLjc0LDE0LjQgLTE0LjQsMTQuNCIvPgo8IS0tIG4wJiM0NTsmZ3Q7bjEgLS0+CjxnIGlkPSJlZGdlMSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNODguNSwtMTU0LjU3QzEwNC43NCwtMTY4Ljg5IDEyOS4wNiwtMTg4LjAzIDE1My43LC0xOTkgMjEwLjAxLC0yMjQuMDcgMjc3Ljk0LC0yMzcuODEgMzMxLjkxLC0yNDUuMjkiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMzMxLjUxLC0yNDcuODEgMzM5LjA4LC0yNDYuMjUgMzMyLjE5LC0yNDIuNzUgMzMxLjUxLC0yNDcuODEiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxODAuMjMiIHk9Ii0yNDQuNjkiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoHNjaGVtYTpwcm92aWRlcsKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O24yIC0tPgo8ZyBpZD0iZWRnZTIiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjI8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTEzNS45MSwtMTUxLjVDMTQxLjkyLC0xNTIuNzQgMTQ3LjkxLC0xNTMuOTMgMTUzLjcsLTE1NSAyMjIuOCwtMTY3Ljc5IDMwMi4zNiwtMTc5LjA3IDM1Ny42MywtMTg2LjM2Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjM1Ny4wMSwtMTg4Ljg2IDM2NC41OCwtMTg3LjI4IDM1Ny42NywtMTgzLjc5IDM1Ny4wMSwtMTg4Ljg2Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTU5LjQ1IiB5PSItMTgyLjk0IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBzY2hlbWE6c3BhdGlhbENvdmVyYWdlwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjMgLS0+CjxnIGlkPSJlZGdlMyIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMzwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMTM2LjA5LC0xMzZDMTg5LjU5LC0xMzYgMjY1LjI3LC0xMzYgMzI1Ljk0LC0xMzYiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMzI1Ljc1LC0xMzguNTYgMzMzLjA1LC0xMzYgMzI1Ljc1LC0xMzMuNDUgMzI1Ljc1LC0xMzguNTYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxNzMuMiIgeT0iLTEzOC4zIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBzY2hlbWE6ZGlzdHJpYnV0aW9uwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjQgLS0+CjxnIGlkPSJlZGdlNCIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuNDwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBzdHJva2UtZGFzaGFycmF5PSI1LDIiIGQ9Ik0xMzUuOTIsLTEyMC42N0MxNDEuOTIsLTExOS40NCAxNDcuOTEsLTExOC4yNyAxNTMuNywtMTE3LjIgMjI1Ljk0LC0xMDMuODkgMzA5LjYsLTkyLjA4IDM2NC45OSwtODQuNzciLz4KPHBvbHlnb24gZmlsbD0iIzY5NzQ4MCIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMzY1LjAyLC04Ny4zNCAzNzEuOTIsLTgzLjg2IDM2NC4zNSwtODIuMjcgMzY1LjAyLC04Ny4zNCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjE4Ni42MiIgeT0iLTExOS41IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMzZTQ5NTQiPsKgwqBzY2hlbWE6bmFtZcKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O241IC0tPgo8ZyBpZD0iZWRnZTUiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjU8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgc3Ryb2tlLWRhc2hhcnJheT0iNSwyIiBkPSJNODguNTEsLTExNy40OUMxMDQuNzYsLTEwMy4yMyAxMjkuMDksLTg0LjE1IDE1My43LC03My4yIDIxNi4wMSwtNDUuNDkgMjkyLjUyLC0zMS41NiAzNDguNjEsLTI0LjYzIi8+Cjxwb2x5Z29uIGZpbGw9IiM2OTc0ODAiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjM0OC43OCwtMjcuMTggMzU1LjcyLC0yMy43OCAzNDguMTcsLTIyLjExIDM0OC43OCwtMjcuMTgiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxNTMuNyIgeT0iLTc1LjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzNlNDk1NCI+wqDCoHNjaGVtYTp0ZW1wb3JhbENvdmVyYWdlwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wIC0tPgo8ZyBpZD0ibm9kZTEiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4wPC90aXRsZT4KPHBhdGggZmlsbD0iI2NiZTNlOSIgc3Ryb2tlPSIjMzE1YTY4IiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTEyMy43LC0xNTRDMTIzLjcsLTE1NCAxMiwtMTU0IDEyLC0xNTQgNiwtMTU0IDAsLTE0OCAwLC0xNDIgMCwtMTQyIDAsLTEzMCAwLC0xMzAgMCwtMTI0IDYsLTExOCAxMiwtMTE4IDEyLC0xMTggMTIzLjcsLTExOCAxMjMuNywtMTE4IDEyOS43LC0xMTggMTM1LjcsLTEyNCAxMzUuNywtMTMwIDEzNS43LC0xMzAgMTM1LjcsLTE0MiAxMzUuNywtMTQyIDEzNS43LC0xNDggMTI5LjcsLTE1NCAxMjMuNywtMTU0Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTIuMjQiIHk9Ii0xMzIuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNjNjNDgiPnNjaGVtYTpEYXRhc2V0PC90ZXh0Pgo8L2c+CjwhLS0gbjEgLS0+CjxnIGlkPSJub2RlMiIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjE8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNNTAxLjMsLTI3MkM1MDEuMywtMjcyIDM1My4zNywtMjcyIDM1My4zNywtMjcyIDM0Ny4zNywtMjcyIDM0MS4zNywtMjY2IDM0MS4zNywtMjYwIDM0MS4zNywtMjYwIDM0MS4zNywtMjQ4IDM0MS4zNywtMjQ4IDM0MS4zNywtMjQyIDM0Ny4zNywtMjM2IDM1My4zNywtMjM2IDM1My4zNywtMjM2IDUwMS4zLC0yMzYgNTAxLjMsLTIzNiA1MDcuMywtMjM2IDUxMy4zLC0yNDIgNTEzLjMsLTI0OCA1MTMuMywtMjQ4IDUxMy4zLC0yNjAgNTEzLjMsLTI2MCA1MTMuMywtMjY2IDUwNy4zLC0yNzIgNTAxLjMsLTI3MiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjM1My42MSIgeT0iLTI1MC42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+c2NoZW1hOk9yZ2FuaXphdGlvbjwvdGV4dD4KPC9nPgo8IS0tIG4yIC0tPgo8ZyBpZD0ibm9kZTMiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4yPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTQ3NS45NCwtMjEzQzQ3NS45NCwtMjEzIDM3OC43MywtMjEzIDM3OC43MywtMjEzIDM3Mi43MywtMjEzIDM2Ni43MywtMjA3IDM2Ni43MywtMjAxIDM2Ni43MywtMjAxIDM2Ni43MywtMTg5IDM2Ni43MywtMTg5IDM2Ni43MywtMTgzIDM3Mi43MywtMTc3IDM3OC43MywtMTc3IDM3OC43MywtMTc3IDQ3NS45NCwtMTc3IDQ3NS45NCwtMTc3IDQ4MS45NCwtMTc3IDQ4Ny45NCwtMTgzIDQ4Ny45NCwtMTg5IDQ4Ny45NCwtMTg5IDQ4Ny45NCwtMjAxIDQ4Ny45NCwtMjAxIDQ4Ny45NCwtMjA3IDQ4MS45NCwtMjEzIDQ3NS45NCwtMjEzIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMzc4Ljk3IiB5PSItMTkxLjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5zY2hlbWE6UGxhY2U8L3RleHQ+CjwvZz4KPCEtLSBuMyAtLT4KPGcgaWQ9Im5vZGU0IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMzwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik01MDcuMzQsLTE1NEM1MDcuMzQsLTE1NCAzNDcuMzMsLTE1NCAzNDcuMzMsLTE1NCAzNDEuMzMsLTE1NCAzMzUuMzMsLTE0OCAzMzUuMzMsLTE0MiAzMzUuMzMsLTE0MiAzMzUuMzMsLTEzMCAzMzUuMzMsLTEzMCAzMzUuMzMsLTEyNCAzNDEuMzMsLTExOCAzNDcuMzMsLTExOCAzNDcuMzMsLTExOCA1MDcuMzQsLTExOCA1MDcuMzQsLTExOCA1MTMuMzQsLTExOCA1MTkuMzQsLTEyNCA1MTkuMzQsLTEzMCA1MTkuMzQsLTEzMCA1MTkuMzQsLTE0MiA1MTkuMzQsLTE0MiA1MTkuMzQsLTE0OCA1MTMuMzQsLTE1NCA1MDcuMzQsLTE1NCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjM0Ny41NyIgeT0iLTEzMi42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+c2NoZW1hOkRhdGFEb3dubG9hZDwvdGV4dD4KPC9nPgo8IS0tIG40IC0tPgo8ZyBpZD0ibm9kZTUiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm40PC90aXRsZT4KPHBhdGggZmlsbD0iI2YwZjFmMyIgc3Ryb2tlPSIjNzc4MjhjIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTQ2OC42NywtOTVDNDY4LjY3LC05NSAzODYsLTk1IDM4NiwtOTUgMzgwLC05NSAzNzQsLTg5IDM3NCwtODMgMzc0LC04MyAzNzQsLTcxIDM3NCwtNzEgMzc0LC02NSAzODAsLTU5IDM4NiwtNTkgMzg2LC01OSA0NjguNjcsLTU5IDQ2OC42NywtNTkgNDc0LjY3LC01OSA0ODAuNjcsLTY1IDQ4MC42NywtNzEgNDgwLjY3LC03MSA0ODAuNjcsLTgzIDQ4MC42NywtODMgNDgwLjY3LC04OSA0NzQuNjcsLTk1IDQ2OC42NywtOTUiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIzODYuMjQiIHk9Ii03My42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzMyM2Y0YiI+RGF0YXNldCB0aXRsZTwvdGV4dD4KPC9nPgo8IS0tIG41IC0tPgo8ZyBpZD0ibm9kZTYiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm41PC90aXRsZT4KPHBhdGggZmlsbD0iI2YwZjFmMyIgc3Ryb2tlPSIjNzc4MjhjIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTQ4NC43OSwtMzZDNDg0Ljc5LC0zNiAzNjkuODksLTM2IDM2OS44OSwtMzYgMzYzLjg5LC0zNiAzNTcuODksLTMwIDM1Ny44OSwtMjQgMzU3Ljg5LC0yNCAzNTcuODksLTEyIDM1Ny44OSwtMTIgMzU3Ljg5LC02IDM2My44OSwwIDM2OS44OSwwIDM2OS44OSwwIDQ4NC43OSwwIDQ4NC43OSwwIDQ5MC43OSwwIDQ5Ni43OSwtNiA0OTYuNzksLTEyIDQ5Ni43OSwtMTIgNDk2Ljc5LC0yNCA0OTYuNzksLTI0IDQ5Ni43OSwtMzAgNDkwLjc5LC0zNiA0ODQuNzksLTM2Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMzcwLjEzIiB5PSItMTQuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMzMjNmNGIiPkNvdmVyYWdlIHBlcmlvZDwvdGV4dD4KPC9nPgo8L2c+Cjwvc3ZnPgo=",
  "figures/overview/km4city-snap4city.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSIxNTg2Igogdmlld0JveD0iMC4wMCAwLjAwIDM5Ni4wMCAzMjIuMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgo8ZyBpZD0iZ3JhcGgwIiBjbGFzcz0iZ3JhcGgiIHRyYW5zZm9ybT0ic2NhbGUoMSAxKSByb3RhdGUoMCkgdHJhbnNsYXRlKDE0LjQgMzA3LjgpIj4KPHRpdGxlPk92ZXJ2aWV3PC90aXRsZT4KPHBvbHlnb24gZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBwb2ludHM9Ii0xNC40LDE0LjQgLTE0LjQsLTMwNy44IDM4MS45OCwtMzA3LjggMzgxLjk4LDE0LjQgLTE0LjQsMTQuNCIvPgo8IS0tIG4wJiM0NTsmZ3Q7bjEgLS0+CjxnIGlkPSJlZGdlMSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNODUuMjEsLTI2My4xN0M1OC4xOCwtMjU3LjY1IDMyLjg2LC0yNDkuODggMjQuNjUsLTIzOS40IDE2LjUsLTIyOC45OSAyMi40NywtMjE5Ljk0IDMzLjc2LC0yMTIuNTUiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMzQuODQsLTIxNC44OCAzOS45MSwtMjA5LjAzIDMyLjMsLTIxMC40NCAzNC44NCwtMjE0Ljg4Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjQuNjUiIHk9Ii0yMjcuOSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgaGFzUm9hZEVsZW1lbnTCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAmIzQ1OyZndDtuMiAtLT4KPGcgaWQ9ImVkZ2UyIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24yPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0yMjkuMjIsLTI1Ni45QzI0MC44MSwtMjUyLjIgMjUyLjQxLC0yNDYuNDIgMjYyLjQzLC0yMzkuNCAyNzEuNzgsLTIzMi44NiAyODAuMjUsLTIyMy42NiAyODcuMDMsLTIxNS4wMiIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIyODguOTUsLTIxNi43MiAyOTEuMjgsLTIwOS4zNCAyODQuODYsLTIxMy42NiAyODguOTUsLTIxNi43MiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjI3Ni44MyIgeT0iLTIyNy45IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBjb2luY2lkZVdpdGjCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjEmIzQ1OyZndDtuMCAtLT4KPGcgaWQ9ImVkZ2UzIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMSYjNDU7Jmd0O24wPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0xMjAuNywtMjA3LjkzQzEyNy4yNywtMjEzLjE0IDEzNC4wMSwtMjE5LjE5IDEzOS40MywtMjI1LjYgMTQ1LjM3LC0yMzIuNjIgMTUwLjYyLC0yNDEuMTUgMTU0Ljg4LC0yNDkuMTEiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMTUyLjU3LC0yNTAuMjEgMTU4LjE1LC0yNTUuNTYgMTU3LjEzLC0yNDcuODkgMTUyLjU3LC0yNTAuMjEiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxNDkuMjEiIHk9Ii0yMjcuOSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgZm9ybUFkbWluUm9hZMKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMSYjNDU7Jmd0O24zIC0tPgo8ZyBpZD0iZWRnZTQiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4xJiM0NTsmZ3Q7bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTUyLjQ3LC0xNzEuMjFDNDUuNjQsLTE2Ni41MiAzOS40OSwtMTYwLjcxIDM1LjQsLTE1My42IDI3LjIzLC0xMzkuMzkgNDAuNDksLTEyNy42NCA1Ni42MSwtMTE5LjIzIi8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjU3LjYzLC0xMjEuNTcgNjMuMTEsLTExNi4xMiA1NS40MiwtMTE2Ljk2IDU3LjYzLC0xMjEuNTciLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIzNS40IiB5PSItMTQyLjEiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoHN0YXJ0c0F0Tm9kZcKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMSYjNDU7Jmd0O24zIC0tPgo8ZyBpZD0iZWRnZTUiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4xJiM0NTsmZ3Q7bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTExNi42LC0xNzEuMjZDMTIxLjQsLTE2Ni4xMyAxMjUuODQsLTE2MC4xMiAxMjguNDMsLTE1My42IDEzMS44NCwtMTQ1LjAxIDEyOC43NCwtMTM2LjQxIDEyMy4yOSwtMTI4Ljg3Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjEyNS41MSwtMTI3LjU0IDExOC44NiwtMTIzLjYgMTIxLjYsLTEzMC44MyAxMjUuNTEsLTEyNy41NCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjEyOS44NiIgeT0iLTE0Mi4xIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBlbmRzQXROb2RlwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4zJiM0NTsmZ3Q7bjQgLS0+CjxnIGlkPSJlZGdlNiIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjMmIzQ1OyZndDtuNDwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBzdHJva2UtZGFzaGFycmF5PSI1LDIiIGQ9Ik03Ny42NiwtODUuNTFDNzIuNjcsLTgwLjEyIDY3LjQ4LC03My45NiA2My4zNCwtNjcuOCA1OC41MiwtNjAuNjEgNTQuMTksLTUyLjI0IDUwLjYzLC00NC40OCIvPgo8cG9seWdvbiBmaWxsPSIjNjk3NDgwIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSI1My4wNSwtNDMuNjMgNDcuNzcsLTM3Ljk3IDQ4LjM3LC00NS42OCA1My4wNSwtNDMuNjMiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI2My4zNCIgeT0iLTU2LjMiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzNlNDk1NCI+wqDCoGdlbzpsYXTCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjMmIzQ1OyZndDtuNSAtLT4KPGcgaWQ9ImVkZ2U3IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMyYjNDU7Jmd0O241PC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHN0cm9rZS1kYXNoYXJyYXk9IjUsMiIgZD0iTTExMC44NSwtODUuNUMxMTUuNDUsLTgwIDEyMC4zNCwtNzMuOCAxMjQuNDMsLTY3LjggMTI5LjU5LC02MC4yNCAxMzQuNjIsLTUxLjYxIDEzOC45MSwtNDMuNzQiLz4KPHBvbHlnb24gZmlsbD0iIzY5NzQ4MCIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMTQwLjk1LC00NS4zNCAxNDIuMTIsLTM3LjcgMTM2LjQ0LC00Mi45NCAxNDAuOTUsLTQ1LjM0Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTMyLjYiIHk9Ii01Ni4zIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMzZTQ5NTQiPsKgwqBnZW86bG9uZ8KgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCAtLT4KPGcgaWQ9Im5vZGUxIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMDwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0yMzUuMTYsLTI5My40QzIzNS4xNiwtMjkzLjQgOTcuNzEsLTI5My40IDk3LjcxLC0yOTMuNCA5MS43MSwtMjkzLjQgODUuNzEsLTI4Ny40IDg1LjcxLC0yODEuNCA4NS43MSwtMjgxLjQgODUuNzEsLTI2OS40IDg1LjcxLC0yNjkuNCA4NS43MSwtMjYzLjQgOTEuNzEsLTI1Ny40IDk3LjcxLC0yNTcuNCA5Ny43MSwtMjU3LjQgMjM1LjE2LC0yNTcuNCAyMzUuMTYsLTI1Ny40IDI0MS4xNiwtMjU3LjQgMjQ3LjE2LC0yNjMuNCAyNDcuMTYsLTI2OS40IDI0Ny4xNiwtMjY5LjQgMjQ3LjE2LC0yODEuNCAyNDcuMTYsLTI4MS40IDI0Ny4xNiwtMjg3LjQgMjQxLjE2LC0yOTMuNCAyMzUuMTYsLTI5My40Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iOTcuOTUiIHk9Ii0yNzIuMDUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPkFkbWluaXN0cmF0aXZlUm9hZDwvdGV4dD4KPC9nPgo8IS0tIG4xIC0tPgo8ZyBpZD0ibm9kZTIiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4xPC90aXRsZT4KPHBhdGggZmlsbD0iI2NiZTNlOSIgc3Ryb2tlPSIjMzE1YTY4IiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTE0MiwtMjA3LjZDMTQyLC0yMDcuNiA0OC44NiwtMjA3LjYgNDguODYsLTIwNy42IDQyLjg2LC0yMDcuNiAzNi44NiwtMjAxLjYgMzYuODYsLTE5NS42IDM2Ljg2LC0xOTUuNiAzNi44NiwtMTgzLjYgMzYuODYsLTE4My42IDM2Ljg2LC0xNzcuNiA0Mi44NiwtMTcxLjYgNDguODYsLTE3MS42IDQ4Ljg2LC0xNzEuNiAxNDIsLTE3MS42IDE0MiwtMTcxLjYgMTQ4LC0xNzEuNiAxNTQsLTE3Ny42IDE1NCwtMTgzLjYgMTU0LC0xODMuNiAxNTQsLTE5NS42IDE1NCwtMTk1LjYgMTU0LC0yMDEuNiAxNDgsLTIwNy42IDE0MiwtMjA3LjYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI0OS4xIiB5PSItMTg2LjI1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTYzYzQ4Ij5Sb2FkRWxlbWVudDwvdGV4dD4KPC9nPgo8IS0tIG4yIC0tPgo8ZyBpZD0ibm9kZTMiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4yPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTMyMS44LC0yMDcuNkMzMjEuOCwtMjA3LjYgMjg1LjA3LC0yMDcuNiAyODUuMDcsLTIwNy42IDI3OS4wNywtMjA3LjYgMjczLjA3LC0yMDEuNiAyNzMuMDcsLTE5NS42IDI3My4wNywtMTk1LjYgMjczLjA3LC0xODMuNiAyNzMuMDcsLTE4My42IDI3My4wNywtMTc3LjYgMjc5LjA3LC0xNzEuNiAyODUuMDcsLTE3MS42IDI4NS4wNywtMTcxLjYgMzIxLjgsLTE3MS42IDMyMS44LC0xNzEuNiAzMjcuOCwtMTcxLjYgMzMzLjgsLTE3Ny42IDMzMy44LC0xODMuNiAzMzMuOCwtMTgzLjYgMzMzLjgsLTE5NS42IDMzMy44LC0xOTUuNiAzMzMuOCwtMjAxLjYgMzI3LjgsLTIwNy42IDMyMS44LC0yMDcuNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjI4NS4zMSIgeT0iLTE4Ni4yNSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+Um9hZDwvdGV4dD4KPC9nPgo8IS0tIG4zIC0tPgo8ZyBpZD0ibm9kZTQiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4zPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTExMy44LC0xMjEuOEMxMTMuOCwtMTIxLjggNzcuMDcsLTEyMS44IDc3LjA3LC0xMjEuOCA3MS4wNywtMTIxLjggNjUuMDcsLTExNS44IDY1LjA3LC0xMDkuOCA2NS4wNywtMTA5LjggNjUuMDcsLTk3LjggNjUuMDcsLTk3LjggNjUuMDcsLTkxLjggNzEuMDcsLTg1LjggNzcuMDcsLTg1LjggNzcuMDcsLTg1LjggMTEzLjgsLTg1LjggMTEzLjgsLTg1LjggMTE5LjgsLTg1LjggMTI1LjgsLTkxLjggMTI1LjgsLTk3LjggMTI1LjgsLTk3LjggMTI1LjgsLTEwOS44IDEyNS44LC0xMDkuOCAxMjUuOCwtMTE1LjggMTE5LjgsLTEyMS44IDExMy44LC0xMjEuOCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9Ijc3LjMxIiB5PSItMTAwLjQ1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5Ob2RlPC90ZXh0Pgo8L2c+CjwhLS0gbjQgLS0+CjxnIGlkPSJub2RlNSIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjQ8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZjBmMWYzIiBzdHJva2U9IiM3NzgyOGMiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNNjguODcsLTM2QzY4Ljg3LC0zNiAxMiwtMzYgMTIsLTM2IDYsLTM2IDAsLTMwIDAsLTI0IDAsLTI0IDAsLTEyIDAsLTEyIDAsLTYgNiwwIDEyLDAgMTIsMCA2OC44NywwIDY4Ljg3LDAgNzQuODcsMCA4MC44NywtNiA4MC44NywtMTIgODAuODcsLTEyIDgwLjg3LC0yNCA4MC44NywtMjQgODAuODcsLTMwIDc0Ljg3LC0zNiA2OC44NywtMzYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMi4yNCIgeT0iLTE0LjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMzIzZjRiIj5MYXRpdHVkZTwvdGV4dD4KPC9nPgo8IS0tIG41IC0tPgo8ZyBpZD0ibm9kZTYiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm41PC90aXRsZT4KPHBhdGggZmlsbD0iI2YwZjFmMyIgc3Ryb2tlPSIjNzc4MjhjIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTE4Ni43MSwtMzZDMTg2LjcxLC0zNiAxMTYuMTYsLTM2IDExNi4xNiwtMzYgMTEwLjE2LC0zNiAxMDQuMTYsLTMwIDEwNC4xNiwtMjQgMTA0LjE2LC0yNCAxMDQuMTYsLTEyIDEwNC4xNiwtMTIgMTA0LjE2LC02IDExMC4xNiwwIDExNi4xNiwwIDExNi4xNiwwIDE4Ni43MSwwIDE4Ni43MSwwIDE5Mi43MSwwIDE5OC43MSwtNiAxOTguNzEsLTEyIDE5OC43MSwtMTIgMTk4LjcxLC0yNCAxOTguNzEsLTI0IDE5OC43MSwtMzAgMTkyLjcxLC0zNiAxODYuNzEsLTM2Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTE2LjQiIHk9Ii0xNC42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzMyM2Y0YiI+TG9uZ2l0dWRlPC90ZXh0Pgo8L2c+CjwvZz4KPC9zdmc+Cg==",
  "figures/overview/yago2geo.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSI4MzAiCiB2aWV3Qm94PSIwLjAwIDAuMDAgNzA3LjAwIDMwMS4wMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CjxnIGlkPSJncmFwaDAiIGNsYXNzPSJncmFwaCIgdHJhbnNmb3JtPSJzY2FsZSgxIDEpIHJvdGF0ZSgwKSB0cmFuc2xhdGUoMTQuNCAyODYuNCkiPgo8dGl0bGU+T3ZlcnZpZXc8L3RpdGxlPgo8cG9seWdvbiBmaWxsPSIjZmZmZmZmIiBzdHJva2U9Im5vbmUiIHBvaW50cz0iLTE0LjQsMTQuNCAtMTQuNCwtMjg2LjQgNjkyLjc3LC0yODYuNCA2OTIuNzcsMTQuNCAtMTQuNCwxNC40Ii8+CjwhLS0gbjAmIzQ1OyZndDtuMSAtLT4KPGcgaWQ9ImVkZ2UxIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24xPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHN0cm9rZS1kYXNoYXJyYXk9IjUsMiIgZD0iTTk4LjM0LC0xNTQuNTFDMTE2LjAxLC0xNjcuNjcgMTQxLjMsLTE4NC45MiAxNjUuNzUsLTE5NiAyMTQuNjYsLTIxOC4xNiAyNzMuODYsLTIzMy40OSAzMTcuMjQsLTI0Mi44Ii8+Cjxwb2x5Z29uIGZpbGw9IiM2OTc0ODAiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjMxNi42MSwtMjQ1LjI4IDMyNC4yOCwtMjQ0LjI4IDMxNy42NiwtMjQwLjI4IDMxNi42MSwtMjQ1LjI4Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTg4LjEzIiB5PSItMjM2LjEyIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMzZTQ5NTQiPsKgwqByZGZzOmxhYmVswqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjIgLS0+CjxnIGlkPSJlZGdlMiIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMjwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBzdHJva2UtZGFzaGFycmF5PSI1LDIiIGQ9Ik0xNDguMjYsLTE1MS40N0MxNTQuMTcsLTE1Mi42OCAxNjAuMDYsLTE1My44NyAxNjUuNzUsLTE1NSAyMjEuNjIsLTE2Ni4xMSAyODUuOTMsLTE3OC4xNSAzMjguOTEsLTE4Ni4wOCIvPgo8cG9seWdvbiBmaWxsPSIjNjk3NDgwIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIzMjguNDEsLTE4OC41OSAzMzYuMDUsLTE4Ny40IDMyOS4zMywtMTgzLjU2IDMyOC40MSwtMTg4LjU5Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTgxLjcyIiB5PSItMTc5LjQ2IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMzZTQ5NTQiPsKgwqBoYXNMYXRpdHVkZcKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O24zIC0tPgo8ZyBpZD0iZWRnZTMiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgc3Ryb2tlLWRhc2hhcnJheT0iNSwyIiBkPSJNMTQ4LjE2LC0xMzZDMjAxLjcsLTEzNiAyNzMuMTksLTEzNiAzMjIuMDYsLTEzNiIvPgo8cG9seWdvbiBmaWxsPSIjNjk3NDgwIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIzMjEuODksLTEzOC41NiAzMjkuMTksLTEzNiAzMjEuODksLTEzMy40NSAzMjEuODksLTEzOC41NiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjE3Ni45MyIgeT0iLTEzOC4zIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMzZTQ5NTQiPsKgwqBoYXNMb25naXR1ZGXCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAmIzQ1OyZndDtuNCAtLT4KPGcgaWQ9ImVkZ2U0IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O240PC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0xNDguMjYsLTEyMC43MUMxNTQuMTgsLTExOS41MSAxNjAuMDYsLTExOC4zMyAxNjUuNzUsLTExNy4yIDIxMy4yNCwtMTA3Ljc4IDI2Ni44MSwtOTcuNjIgMzA4LjIsLTg5Ljg3Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjMwOC40NCwtOTIuNDMgMzE1LjE0LC04OC41OCAzMDcuNSwtODcuNDEgMzA4LjQ0LC05Mi40MyIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjE2NS43NSIgeT0iLTExOS41IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBnZW86aGFzR2VvbWV0cnnCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAmIzQ1OyZndDtuNiAtLT4KPGcgaWQ9ImVkZ2U2IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O242PC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik05OC4zNSwtMTE3LjU3QzExNi4wMywtMTA0LjQ1IDE0MS4zMiwtODcuMjYgMTY1Ljc1LC03Ni4yIDIwNS44MiwtNTguMDYgMjUyLjc3LC00NC40NiAyOTIuMjgsLTM0Ljk4Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjI5Mi40LC0zNy41OCAyOTguOTIsLTMzLjQyIDI5MS4yMiwtMzIuNjEgMjkyLjQsLTM3LjU4Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTgyLjA1IiB5PSItNzguNSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgaXNMb2NhdGVkSW7CoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjQmIzQ1OyZndDtuNSAtLT4KPGcgaWQ9ImVkZ2U1IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uNCYjNDU7Jmd0O241PC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHN0cm9rZS1kYXNoYXJyYXk9IjUsMiIgZD0iTTQ0MC41MiwtNzdDNDc5LjgsLTc3IDUzMC41OCwtNzcgNTY5LjI3LC03NyIvPgo8cG9seWdvbiBmaWxsPSIjNjk3NDgwIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSI1NjguODEsLTc5LjU2IDU3Ni4xMSwtNzcgNTY4LjgxLC03NC40NSA1NjguODEsLTc5LjU2Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNDc0LjUyIiB5PSItNzkuMyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjM2U0OTU0Ij7CoMKgZ2VvOmFzV0tUwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wIC0tPgo8ZyBpZD0ibm9kZTEiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4wPC90aXRsZT4KPHBhdGggZmlsbD0iI2NiZTNlOSIgc3Ryb2tlPSIjMzE1YTY4IiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTEzNS43NSwtMTU0QzEzNS43NSwtMTU0IDEyLC0xNTQgMTIsLTE1NCA2LC0xNTQgMCwtMTQ4IDAsLTE0MiAwLC0xNDIgMCwtMTMwIDAsLTEzMCAwLC0xMjQgNiwtMTE4IDEyLC0xMTggMTIsLTExOCAxMzUuNzUsLTExOCAxMzUuNzUsLTExOCAxNDEuNzUsLTExOCAxNDcuNzUsLTEyNCAxNDcuNzUsLTEzMCAxNDcuNzUsLTEzMCAxNDcuNzUsLTE0MiAxNDcuNzUsLTE0MiAxNDcuNzUsLTE0OCAxNDEuNzUsLTE1NCAxMzUuNzUsLTE1NCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjEyLjI0IiB5PSItMTMyLjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTYzYzQ4Ij5HZW9ncmFwaGljIGVudGl0eTwvdGV4dD4KPC9nPgo8IS0tIG4xIC0tPgo8ZyBpZD0ibm9kZTIiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4xPC90aXRsZT4KPHBhdGggZmlsbD0iI2YwZjFmMyIgc3Ryb2tlPSIjNzc4MjhjIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTQxOC43NiwtMjcyQzQxOC43NiwtMjcyIDMzOC40OCwtMjcyIDMzOC40OCwtMjcyIDMzMi40OCwtMjcyIDMyNi40OCwtMjY2IDMyNi40OCwtMjYwIDMyNi40OCwtMjYwIDMyNi40OCwtMjQ4IDMyNi40OCwtMjQ4IDMyNi40OCwtMjQyIDMzMi40OCwtMjM2IDMzOC40OCwtMjM2IDMzOC40OCwtMjM2IDQxOC43NiwtMjM2IDQxOC43NiwtMjM2IDQyNC43NiwtMjM2IDQzMC43NiwtMjQyIDQzMC43NiwtMjQ4IDQzMC43NiwtMjQ4IDQzMC43NiwtMjYwIDQzMC43NiwtMjYwIDQzMC43NiwtMjY2IDQyNC43NiwtMjcyIDQxOC43NiwtMjcyIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMzM4LjcyIiB5PSItMjUwLjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMzIzZjRiIj5QbGFjZSBuYW1lPC90ZXh0Pgo8L2c+CjwhLS0gbjIgLS0+CjxnIGlkPSJub2RlMyIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjI8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZjBmMWYzIiBzdHJva2U9IiM3NzgyOGMiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNNDA3LjA2LC0yMTNDNDA3LjA2LC0yMTMgMzUwLjE5LC0yMTMgMzUwLjE5LC0yMTMgMzQ0LjE5LC0yMTMgMzM4LjE5LC0yMDcgMzM4LjE5LC0yMDEgMzM4LjE5LC0yMDEgMzM4LjE5LC0xODkgMzM4LjE5LC0xODkgMzM4LjE5LC0xODMgMzQ0LjE5LC0xNzcgMzUwLjE5LC0xNzcgMzUwLjE5LC0xNzcgNDA3LjA2LC0xNzcgNDA3LjA2LC0xNzcgNDEzLjA2LC0xNzcgNDE5LjA2LC0xODMgNDE5LjA2LC0xODkgNDE5LjA2LC0xODkgNDE5LjA2LC0yMDEgNDE5LjA2LC0yMDEgNDE5LjA2LC0yMDcgNDEzLjA2LC0yMTMgNDA3LjA2LC0yMTMiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIzNTAuNDMiIHk9Ii0xOTEuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMzMjNmNGIiPkxhdGl0dWRlPC90ZXh0Pgo8L2c+CjwhLS0gbjMgLS0+CjxnIGlkPSJub2RlNCIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZjBmMWYzIiBzdHJva2U9IiM3NzgyOGMiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNNDEzLjksLTE1NEM0MTMuOSwtMTU0IDM0My4zNSwtMTU0IDM0My4zNSwtMTU0IDMzNy4zNSwtMTU0IDMzMS4zNSwtMTQ4IDMzMS4zNSwtMTQyIDMzMS4zNSwtMTQyIDMzMS4zNSwtMTMwIDMzMS4zNSwtMTMwIDMzMS4zNSwtMTI0IDMzNy4zNSwtMTE4IDM0My4zNSwtMTE4IDM0My4zNSwtMTE4IDQxMy45LC0xMTggNDEzLjksLTExOCA0MTkuOSwtMTE4IDQyNS45LC0xMjQgNDI1LjksLTEzMCA0MjUuOSwtMTMwIDQyNS45LC0xNDIgNDI1LjksLTE0MiA0MjUuOSwtMTQ4IDQxOS45LC0xNTQgNDEzLjksLTE1NCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjM0My41OSIgeT0iLTEzMi42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzMyM2Y0YiI+TG9uZ2l0dWRlPC90ZXh0Pgo8L2c+CjwhLS0gbjQgLS0+CjxnIGlkPSJub2RlNSIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjQ8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNNDI4LjAxLC05NUM0MjguMDEsLTk1IDMyOS4yMywtOTUgMzI5LjIzLC05NSAzMjMuMjMsLTk1IDMxNy4yMywtODkgMzE3LjIzLC04MyAzMTcuMjMsLTgzIDMxNy4yMywtNzEgMzE3LjIzLC03MSAzMTcuMjMsLTY1IDMyMy4yMywtNTkgMzI5LjIzLC01OSAzMjkuMjMsLTU5IDQyOC4wMSwtNTkgNDI4LjAxLC01OSA0MzQuMDEsLTU5IDQ0MC4wMSwtNjUgNDQwLjAxLC03MSA0NDAuMDEsLTcxIDQ0MC4wMSwtODMgNDQwLjAxLC04MyA0NDAuMDEsLTg5IDQzNC4wMSwtOTUgNDI4LjAxLC05NSIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjMyOS40NyIgeT0iLTczLjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5nZW86R2VvbWV0cnk8L3RleHQ+CjwvZz4KPCEtLSBuNSAtLT4KPGcgaWQ9Im5vZGU2IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uNTwvdGl0bGU+CjxwYXRoIGZpbGw9IiNmMGYxZjMiIHN0cm9rZT0iIzc3ODI4YyIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik02NjYuMzcsLTk1QzY2Ni4zNywtOTUgNTkwLjE2LC05NSA1OTAuMTYsLTk1IDU4NC4xNiwtOTUgNTc4LjE2LC04OSA1NzguMTYsLTgzIDU3OC4xNiwtODMgNTc4LjE2LC03MSA1NzguMTYsLTcxIDU3OC4xNiwtNjUgNTg0LjE2LC01OSA1OTAuMTYsLTU5IDU5MC4xNiwtNTkgNjY2LjM3LC01OSA2NjYuMzcsLTU5IDY3Mi4zNywtNTkgNjc4LjM3LC02NSA2NzguMzcsLTcxIDY3OC4zNywtNzEgNjc4LjM3LC04MyA2NzguMzcsLTgzIDY3OC4zNywtODkgNjcyLjM3LC05NSA2NjYuMzcsLTk1Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNTkwLjQiIHk9Ii03My42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzMyM2Y0YiI+V0tUIGxpdGVyYWw8L3RleHQ+CjwvZz4KPCEtLSBuNiAtLT4KPGcgaWQ9Im5vZGU3IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uNjwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik00NDQuNTIsLTM2QzQ0NC41MiwtMzYgMzEyLjcyLC0zNiAzMTIuNzIsLTM2IDMwNi43MiwtMzYgMzAwLjcyLC0zMCAzMDAuNzIsLTI0IDMwMC43MiwtMjQgMzAwLjcyLC0xMiAzMDAuNzIsLTEyIDMwMC43MiwtNiAzMDYuNzIsMCAzMTIuNzIsMCAzMTIuNzIsMCA0NDQuNTIsMCA0NDQuNTIsMCA0NTAuNTIsMCA0NTYuNTIsLTYgNDU2LjUyLC0xMiA0NTYuNTIsLTEyIDQ1Ni41MiwtMjQgNDU2LjUyLC0yNCA0NTYuNTIsLTMwIDQ1MC41MiwtMzYgNDQ0LjUyLC0zNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjMxMi45NiIgeT0iLTE0LjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5BZG1pbmlzdHJhdGl2ZSB1bml0PC90ZXh0Pgo8L2c+CjwvZz4KPC9zdmc+Cg==",
  "figures/overview/worldkg.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSIxMDAxIgogdmlld0JveD0iMC4wMCAwLjAwIDYyNy4wMCAzMjIuMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgo8ZyBpZD0iZ3JhcGgwIiBjbGFzcz0iZ3JhcGgiIHRyYW5zZm9ybT0ic2NhbGUoMSAxKSByb3RhdGUoMCkgdHJhbnNsYXRlKDE0LjQgMzA3LjgpIj4KPHRpdGxlPk92ZXJ2aWV3PC90aXRsZT4KPHBvbHlnb24gZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBwb2ludHM9Ii0xNC40LDE0LjQgLTE0LjQsLTMwNy44IDYxMi40MiwtMzA3LjggNjEyLjQyLDE0LjQgLTE0LjQsMTQuNCIvPgo8IS0tIG4wJiM0NTsmZ3Q7bjEgLS0+CjxnIGlkPSJlZGdlMSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzNmNWU2OSIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMjYxLjE4LC0yNTcuMDRDMjYxLjE4LC0yNDUuNDYgMjYxLjE4LC0yMzAuMDMgMjYxLjE4LC0yMTYuOTYiLz4KPHBvbHlnb24gZmlsbD0ibm9uZSIgc3Ryb2tlPSIjM2Y1ZTY5IiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMjYzLjc0LC0yMTYuOTcgMjYxLjE4LC0yMDkuNjcgMjU4LjYzLC0yMTYuOTcgMjYzLjc0LC0yMTYuOTciLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyNjEuMTgiIHk9Ii0yMjcuOSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgcmRmczpzdWJDbGFzc09mwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4xJiM0NTsmZ3Q7bjIgLS0+CjxnIGlkPSJlZGdlMiIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjEmIzQ1OyZndDtuMjwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMjk5LjQ0LC0xNzEuMTZDMzEwLjc1LC0xNjUuNzYgMzIzLjA3LC0xNTkuNjQgMzM0LjE4LC0xNTMuNiAzNDQuNTEsLTE0Ny45OCAzNDYuMDgsLTE0NC43NCAzNTYuNzUsLTEzOS44IDM2OC4yOSwtMTM0LjQ2IDM4MC44OSwtMTI5LjU2IDM5My4yNCwtMTI1LjIzIi8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjM5NC4wMywtMTI3LjY2IDQwMC4xMSwtMTIyLjg4IDM5Mi4zNywtMTIyLjgzIDM5NC4wMywtMTI3LjY2Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMzU2Ljc1IiB5PSItMTQyLjEiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoHdrZ3M6c3BhdGlhbE9iamVjdMKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMSYjNDU7Jmd0O241IC0tPgo8ZyBpZD0iZWRnZTUiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4xJiM0NTsmZ3Q7bjU8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTIwMC4yMiwtMTcxLjA1QzE4Ni4xNiwtMTY2LjEzIDE3MS41MSwtMTYwLjI3IDE1OC40LC0xNTMuNiAxNDQuMywtMTQ2LjQxIDEyOS44MiwtMTM2LjY0IDExNy43NywtMTI3LjczIi8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjExOS4zNSwtMTI1LjcyIDExMS45OCwtMTIzLjM2IDExNi4yNywtMTI5LjggMTE5LjM1LC0xMjUuNzIiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxNTguNCIgeT0iLTE0Mi4xIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqB3a2dzOm9zbUxpbmvCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjEmIzQ1OyZndDtuNiAtLT4KPGcgaWQ9ImVkZ2U2IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMSYjNDU7Jmd0O242PC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHN0cm9rZS1kYXNoYXJyYXk9IjUsMiIgZD0iTTI2MS4wNCwtMTcxLjQ0QzI2MC45OCwtMTYyLjA4IDI2MC45MywtMTUwLjMxIDI2MC45NiwtMTM5LjggMjYwLjk3LC0xMzcuMDMgMjYwLjk4LC0xMzQuMTQgMjYxLC0xMzEuMjYiLz4KPHBvbHlnb24gZmlsbD0iIzY5NzQ4MCIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMjYzLjU1LC0xMzEuMjkgMjYxLjA0LC0xMjMuOTcgMjU4LjQ0LC0xMzEuMjYgMjYzLjU1LC0xMzEuMjkiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyNjAuOTYiIHk9Ii0xNDIuMSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjM2U0OTU0Ij7CoMKgcmRmczpsYWJlbMKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMiYjNDU7Jmd0O240IC0tPgo8ZyBpZD0iZWRnZTQiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4yJiM0NTsmZ3Q7bjQ8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgc3Ryb2tlLWRhc2hhcnJheT0iNSwyIiBkPSJNNDYzLjE4LC04NS40NEM0NjMuMTgsLTczLjg2IDQ2My4xOCwtNTguNDMgNDYzLjE4LC00NS4zNiIvPgo8cG9seWdvbiBmaWxsPSIjNjk3NDgwIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSI0NjUuNzQsLTQ1LjM3IDQ2My4xOCwtMzguMDcgNDYwLjYzLC00NS4zNyA0NjUuNzQsLTQ1LjM3Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNDYzLjE4IiB5PSItNTYuMyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjM2U0OTU0Ij7CoMKgZ2VvOmFzV0tUwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4zJiM0NTsmZ3Q7bjIgLS0+CjxnIGlkPSJlZGdlMyIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjMmIzQ1OyZndDtuMjwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzNmNWU2OSIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNNTAwLjc0LC0xNzEuNEM0OTUuNTksLTE2Mi4wNCA0ODkuMDcsLTE1MC4yNyA0ODMuMTgsLTEzOS44IDQ4MS4zNywtMTM2LjU3IDQ3OS40NSwtMTMzLjE5IDQ3Ny41NSwtMTI5Ljg1Ii8+Cjxwb2x5Z29uIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzNmNWU2OSIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjQ3OS44OSwtMTI4Ljc5IDQ3NC4wNSwtMTIzLjcyIDQ3NS40NSwtMTMxLjMzIDQ3OS44OSwtMTI4Ljc5Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNDkwLjY2IiB5PSItMTQyLjEiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoHJkZnM6c3ViQ2xhc3NPZsKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCAtLT4KPGcgaWQ9Im5vZGUxIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMDwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0zMTkuODQsLTI5My40QzMxOS44NCwtMjkzLjQgMjAyLjUzLC0yOTMuNCAyMDIuNTMsLTI5My40IDE5Ni41MywtMjkzLjQgMTkwLjUzLC0yODcuNCAxOTAuNTMsLTI4MS40IDE5MC41MywtMjgxLjQgMTkwLjUzLC0yNjkuNCAxOTAuNTMsLTI2OS40IDE5MC41MywtMjYzLjQgMTk2LjUzLC0yNTcuNCAyMDIuNTMsLTI1Ny40IDIwMi41MywtMjU3LjQgMzE5Ljg0LC0yNTcuNCAzMTkuODQsLTI1Ny40IDMyNS44NCwtMjU3LjQgMzMxLjg0LC0yNjMuNCAzMzEuODQsLTI2OS40IDMzMS44NCwtMjY5LjQgMzMxLjg0LC0yODEuNCAzMzEuODQsLTI4MS40IDMzMS44NCwtMjg3LjQgMzI1Ljg0LC0yOTMuNCAzMTkuODQsLTI5My40Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjAyLjc3IiB5PSItMjcyLjA1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj53a2dzOlJlc3RhdXJhbnQ8L3RleHQ+CjwvZz4KPCEtLSBuMSAtLT4KPGcgaWQ9Im5vZGUyIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMTwvdGl0bGU+CjxwYXRoIGZpbGw9IiNjYmUzZTkiIHN0cm9rZT0iIzMxNWE2OCIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0zMjIuMjUsLTIwNy42QzMyMi4yNSwtMjA3LjYgMjAwLjEyLC0yMDcuNiAyMDAuMTIsLTIwNy42IDE5NC4xMiwtMjA3LjYgMTg4LjEyLC0yMDEuNiAxODguMTIsLTE5NS42IDE4OC4xMiwtMTk1LjYgMTg4LjEyLC0xODMuNiAxODguMTIsLTE4My42IDE4OC4xMiwtMTc3LjYgMTk0LjEyLC0xNzEuNiAyMDAuMTIsLTE3MS42IDIwMC4xMiwtMTcxLjYgMzIyLjI1LC0xNzEuNiAzMjIuMjUsLTE3MS42IDMyOC4yNSwtMTcxLjYgMzM0LjI1LC0xNzcuNiAzMzQuMjUsLTE4My42IDMzNC4yNSwtMTgzLjYgMzM0LjI1LC0xOTUuNiAzMzQuMjUsLTE5NS42IDMzNC4yNSwtMjAxLjYgMzI4LjI1LC0yMDcuNiAzMjIuMjUsLTIwNy42Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjAwLjM2IiB5PSItMTg2LjI1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTYzYzQ4Ij53a2dzOldLR09iamVjdDwvdGV4dD4KPC9nPgo8IS0tIG4yIC0tPgo8ZyBpZD0ibm9kZTMiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4yPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTUyNS4wNiwtMTIxLjhDNTI1LjA2LC0xMjEuOCA0MDEuMzEsLTEyMS44IDQwMS4zMSwtMTIxLjggMzk1LjMxLC0xMjEuOCAzODkuMzEsLTExNS44IDM4OS4zMSwtMTA5LjggMzg5LjMxLC0xMDkuOCAzODkuMzEsLTk3LjggMzg5LjMxLC05Ny44IDM4OS4zMSwtOTEuOCAzOTUuMzEsLTg1LjggNDAxLjMxLC04NS44IDQwMS4zMSwtODUuOCA1MjUuMDYsLTg1LjggNTI1LjA2LC04NS44IDUzMS4wNiwtODUuOCA1MzcuMDYsLTkxLjggNTM3LjA2LC05Ny44IDUzNy4wNiwtOTcuOCA1MzcuMDYsLTEwOS44IDUzNy4wNiwtMTA5LjggNTM3LjA2LC0xMTUuOCA1MzEuMDYsLTEyMS44IDUyNS4wNiwtMTIxLjgiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI0MDEuNTUiIHk9Ii0xMDAuNDUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPmdlbzpTcGF0aWFsT2JqZWN0PC90ZXh0Pgo8L2c+CjwhLS0gbjMgLS0+CjxnIGlkPSJub2RlNCIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNNTM3LjQsLTIwNy42QzUzNy40LC0yMDcuNiA0ODIuOTYsLTIwNy42IDQ4Mi45NiwtMjA3LjYgNDc2Ljk2LC0yMDcuNiA0NzAuOTYsLTIwMS42IDQ3MC45NiwtMTk1LjYgNDcwLjk2LC0xOTUuNiA0NzAuOTYsLTE4My42IDQ3MC45NiwtMTgzLjYgNDcwLjk2LC0xNzcuNiA0NzYuOTYsLTE3MS42IDQ4Mi45NiwtMTcxLjYgNDgyLjk2LC0xNzEuNiA1MzcuNCwtMTcxLjYgNTM3LjQsLTE3MS42IDU0My40LC0xNzEuNiA1NDkuNCwtMTc3LjYgNTQ5LjQsLTE4My42IDU0OS40LC0xODMuNiA1NDkuNCwtMTk1LjYgNTQ5LjQsLTE5NS42IDU0OS40LC0yMDEuNiA1NDMuNCwtMjA3LjYgNTM3LjQsLTIwNy42Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNDgzLjIiIHk9Ii0xODYuMjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPnNmOlBvaW50PC90ZXh0Pgo8L2c+CjwhLS0gbjQgLS0+CjxnIGlkPSJub2RlNSIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjQ8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZjBmMWYzIiBzdHJva2U9IiM3NzgyOGMiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNNTEyLjU3LC0zNkM1MTIuNTcsLTM2IDQxMy44LC0zNiA0MTMuOCwtMzYgNDA3LjgsLTM2IDQwMS44LC0zMCA0MDEuOCwtMjQgNDAxLjgsLTI0IDQwMS44LC0xMiA0MDEuOCwtMTIgNDAxLjgsLTYgNDA3LjgsMCA0MTMuOCwwIDQxMy44LDAgNTEyLjU3LDAgNTEyLjU3LDAgNTE4LjU3LDAgNTI0LjU3LC02IDUyNC41NywtMTIgNTI0LjU3LC0xMiA1MjQuNTcsLTI0IDUyNC41NywtMjQgNTI0LjU3LC0zMCA1MTguNTcsLTM2IDUxMi41NywtMzYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI0MTQuMDQiIHk9Ii0xNC42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzMyM2Y0YiI+Z2VvOndrdExpdGVyYWw8L3RleHQ+CjwvZz4KPCEtLSBuNSAtLT4KPGcgaWQ9Im5vZGU2IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uNTwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0xNjYuMzcsLTEyMS44QzE2Ni4zNywtMTIxLjggMTIsLTEyMS44IDEyLC0xMjEuOCA2LC0xMjEuOCAwLC0xMTUuOCAwLC0xMDkuOCAwLC0xMDkuOCAwLC05Ny44IDAsLTk3LjggMCwtOTEuOCA2LC04NS44IDEyLC04NS44IDEyLC04NS44IDE2Ni4zNywtODUuOCAxNjYuMzcsLTg1LjggMTcyLjM3LC04NS44IDE3OC4zNywtOTEuOCAxNzguMzcsLTk3LjggMTc4LjM3LC05Ny44IDE3OC4zNywtMTA5LjggMTc4LjM3LC0xMDkuOCAxNzguMzcsLTExNS44IDE3Mi4zNywtMTIxLjggMTY2LjM3LC0xMjEuOCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjEyLjI0IiB5PSItMTAwLjQ1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5PcGVuU3RyZWV0TWFwIG9iamVjdDwvdGV4dD4KPC9nPgo8IS0tIG42IC0tPgo8ZyBpZD0ibm9kZTciIGNsYXNzPSJub2RlIj4KPHRpdGxlPm42PC90aXRsZT4KPHBhdGggZmlsbD0iI2YwZjFmMyIgc3Ryb2tlPSIjNzc4MjhjIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTMwOC41NywtMTIxLjhDMzA4LjU3LC0xMjEuOCAyMTMuOCwtMTIxLjggMjEzLjgsLTEyMS44IDIwNy44LC0xMjEuOCAyMDEuOCwtMTE1LjggMjAxLjgsLTEwOS44IDIwMS44LC0xMDkuOCAyMDEuOCwtOTcuOCAyMDEuOCwtOTcuOCAyMDEuOCwtOTEuOCAyMDcuOCwtODUuOCAyMTMuOCwtODUuOCAyMTMuOCwtODUuOCAzMDguNTcsLTg1LjggMzA4LjU3LC04NS44IDMxNC41NywtODUuOCAzMjAuNTcsLTkxLjggMzIwLjU3LC05Ny44IDMyMC41NywtOTcuOCAzMjAuNTcsLTEwOS44IDMyMC41NywtMTA5LjggMzIwLjU3LC0xMTUuOCAzMTQuNTcsLTEyMS44IDMwOC41NywtMTIxLjgiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyMTQuMDQiIHk9Ii0xMDAuNDUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMzMjNmNGIiPkZlYXR1cmUgbmFtZTwvdGV4dD4KPC9nPgo8L2c+Cjwvc3ZnPgo=",
  "figures/overview/strakg.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSIyMDU4Igogdmlld0JveD0iMC4wMCAwLjAwIDM0MS4wMCAzNjAuMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgo8ZyBpZD0iZ3JhcGgwIiBjbGFzcz0iZ3JhcGgiIHRyYW5zZm9ybT0ic2NhbGUoMSAxKSByb3RhdGUoMCkgdHJhbnNsYXRlKDE0LjQgMzQ1LjQpIj4KPHRpdGxlPk92ZXJ2aWV3PC90aXRsZT4KPHBvbHlnb24gZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBwb2ludHM9Ii0xNC40LDE0LjQgLTE0LjQsLTM0NS40IDMyNi4zNCwtMzQ1LjQgMzI2LjM0LDE0LjQgLTE0LjQsMTQuNCIvPgo8IS0tIG4wJiM0NTsmZ3Q7bjEgLS0+CjxnIGlkPSJlZGdlMSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMzkuOCwtMTgzLjM3QzQ3LjE3LC0yMDMuMTYgNjEuNDUsLTIzNC4zMSA4My41OCwtMjUzIDEyMC40OCwtMjg0LjE3IDE3NC44NiwtMjk5LjcgMjExLjIxLC0zMDcuMDQiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMjEwLjY5LC0zMDkuNTQgMjE4LjM0LC0zMDguNCAyMTEuNjYsLTMwNC41MiAyMTAuNjksLTMwOS41NCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9Ijk2LjA0IiB5PSItMjk4LjI4IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBjb250YWluwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjIgLS0+CjxnIGlkPSJlZGdlMiIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMjwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNNTUuMDUsLTE4My4yNkM2My41MSwtMTg5Ljg1IDczLjYsLTE5Ni45MSA4My41OCwtMjAyIDEyMC45LC0yMjEuMDIgMTY2LjUyLC0yMzQuNyAyMDAuNDcsLTI0My4yNCIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIxOTkuNDcsLTI0NS42MiAyMDcuMTcsLTI0NC44OSAyMDAuNjksLTI0MC42NiAxOTkuNDcsLTI0NS42MiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjgzLjU4IiB5PSItMjM2LjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoGhhc0dlb3RpbWXCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAmIzQ1OyZndDtuMyAtLT4KPGcgaWQ9ImVkZ2UzIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24zPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik02Ni4wOSwtMTY5LjQ5QzEwMS4xNCwtMTc0LjM2IDE1Ny41NywtMTgyLjIxIDE5OC42LC0xODcuOTIiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMTk4LjA3LC0xOTAuNDIgMjA1LjY2LC0xODguOSAxOTguNzgsLTE4NS4zNiAxOTguMDcsLTE5MC40MiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjkxLjg5IiB5PSItMTg1Ljg3IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBpc2xvY2F0ZWTCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAmIzQ1OyZndDtuNCAtLT4KPGcgaWQ9ImVkZ2U0IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O240PC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHN0cm9rZS1kYXNoYXJyYXk9IjUsMiIgZD0iTTY2LjA3LC0xNTYuNzFDNzEuODcsLTE1NS40IDc3Ljg5LC0xNTQuMTcgODMuNTgsLTE1My4yIDExNS4wMywtMTQ3Ljg3IDE1MC4xNCwtMTQzLjk0IDE3OS45MywtMTQxLjE5Ii8+Cjxwb2x5Z29uIGZpbGw9IiM2OTc0ODAiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjE3OS44MywtMTQzLjc3IDE4Ni44NywtMTQwLjU3IDE3OS4zNywtMTM4LjY4IDE3OS44MywtMTQzLjc3Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTA4LjUxIiB5PSItMTU1LjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzNlNDk1NCI+wqDCoGNuwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjUgLS0+CjxnIGlkPSJlZGdlNSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuNTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBzdHJva2UtZGFzaGFycmF5PSI1LDIiIGQ9Ik01MS43OCwtMTQ2LjY1QzYwLjY5LC0xMzguNDYgNzIsLTEyOS4zIDgzLjU4LC0xMjMuMiAxMTQuMTgsLTEwNy4wOCAxNTAuOTksLTk2LjEgMTgyLjE2LC04OC45Ii8+Cjxwb2x5Z29uIGZpbGw9IiM2OTc0ODAiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjE4Mi41NSwtOTEuNDMgMTg5LjExLC04Ny4zNCAxODEuNDMsLTg2LjQ0IDE4Mi41NSwtOTEuNDMiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMDguNTEiIHk9Ii0xMjUuNSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjM2U0OTU0Ij7CoMKgeW7CoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAmIzQ1OyZndDtuNiAtLT4KPGcgaWQ9ImVkZ2U2IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O242PC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHN0cm9rZS1kYXNoYXJyYXk9IjUsMiIgZD0iTTM5LjMyLC0xNDYuN0M0Ni40LC0xMjYuMjUgNjAuNTgsLTkzLjQ5IDgzLjU4LC03NC4yIDExNS42LC00Ny4zNSAxNjEuMDMsLTMzLjEzIDE5Ni4yNywtMjUuNzIiLz4KPHBvbHlnb24gZmlsbD0iIzY5NzQ4MCIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMTk2LjY1LC0yOC4yNSAyMDMuMzEsLTI0LjMyIDE5NS42NSwtMjMuMjQgMTk2LjY1LC0yOC4yNSIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjEwMi4xMSIgeT0iLTc2LjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzNlNDk1NCI+wqDCoGNvZGXCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAgLS0+CjxnIGlkPSJub2RlMSIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjA8L3RpdGxlPgo8cGF0aCBmaWxsPSIjY2JlM2U5IiBzdHJva2U9IiMzMTVhNjgiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNNTMuNTgsLTE4M0M1My41OCwtMTgzIDEyLC0xODMgMTIsLTE4MyA2LC0xODMgMCwtMTc3IDAsLTE3MSAwLC0xNzEgMCwtMTU5IDAsLTE1OSAwLC0xNTMgNiwtMTQ3IDEyLC0xNDcgMTIsLTE0NyA1My41OCwtMTQ3IDUzLjU4LC0xNDcgNTkuNTgsLTE0NyA2NS41OCwtMTUzIDY1LjU4LC0xNTkgNjUuNTgsLTE1OSA2NS41OCwtMTcxIDY1LjU4LC0xNzEgNjUuNTgsLTE3NyA1OS41OCwtMTgzIDUzLjU4LC0xODMiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMi4yNCIgeT0iLTE2MS42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE2M2M0OCI+U3RyYXRhPC90ZXh0Pgo8L2c+CjwhLS0gbjEgLS0+CjxnIGlkPSJub2RlMiIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjE8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMjY4LjUxLC0zMzFDMjY4LjUxLC0zMzEgMjMyLjU3LC0zMzEgMjMyLjU3LC0zMzEgMjI2LjU3LC0zMzEgMjIwLjU3LC0zMjUgMjIwLjU3LC0zMTkgMjIwLjU3LC0zMTkgMjIwLjU3LC0zMDcgMjIwLjU3LC0zMDcgMjIwLjU3LC0zMDEgMjI2LjU3LC0yOTUgMjMyLjU3LC0yOTUgMjMyLjU3LC0yOTUgMjY4LjUxLC0yOTUgMjY4LjUxLC0yOTUgMjc0LjUxLC0yOTUgMjgwLjUxLC0zMDEgMjgwLjUxLC0zMDcgMjgwLjUxLC0zMDcgMjgwLjUxLC0zMTkgMjgwLjUxLC0zMTkgMjgwLjUxLC0zMjUgMjc0LjUxLC0zMzEgMjY4LjUxLC0zMzEiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyMzIuODEiIHk9Ii0zMDkuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPlJvY2s8L3RleHQ+CjwvZz4KPCEtLSBuMiAtLT4KPGcgaWQ9Im5vZGUzIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMjwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0yNzkuNzksLTI3MkMyNzkuNzksLTI3MiAyMjEuMjksLTI3MiAyMjEuMjksLTI3MiAyMTUuMjksLTI3MiAyMDkuMjksLTI2NiAyMDkuMjksLTI2MCAyMDkuMjksLTI2MCAyMDkuMjksLTI0OCAyMDkuMjksLTI0OCAyMDkuMjksLTI0MiAyMTUuMjksLTIzNiAyMjEuMjksLTIzNiAyMjEuMjksLTIzNiAyNzkuNzksLTIzNiAyNzkuNzksLTIzNiAyODUuNzksLTIzNiAyOTEuNzksLTI0MiAyOTEuNzksLTI0OCAyOTEuNzksLTI0OCAyOTEuNzksLTI2MCAyOTEuNzksLTI2MCAyOTEuNzksLTI2NiAyODUuNzksLTI3MiAyNzkuNzksLTI3MiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjIyMS41MyIgeT0iLTI1MC42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+R2VvdGltZTwvdGV4dD4KPC9nPgo8IS0tIG4zIC0tPgo8ZyBpZD0ibm9kZTQiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4zPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTI4MS40MSwtMjEzQzI4MS40MSwtMjEzIDIxOS42OCwtMjEzIDIxOS42OCwtMjEzIDIxMy42OCwtMjEzIDIwNy42OCwtMjA3IDIwNy42OCwtMjAxIDIwNy42OCwtMjAxIDIwNy42OCwtMTg5IDIwNy42OCwtMTg5IDIwNy42OCwtMTgzIDIxMy42OCwtMTc3IDIxOS42OCwtMTc3IDIxOS42OCwtMTc3IDI4MS40MSwtMTc3IDI4MS40MSwtMTc3IDI4Ny40MSwtMTc3IDI5My40MSwtMTgzIDI5My40MSwtMTg5IDI5My40MSwtMTg5IDI5My40MSwtMjAxIDI5My40MSwtMjAxIDI5My40MSwtMjA3IDI4Ny40MSwtMjEzIDI4MS40MSwtMjEzIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjE5LjkyIiB5PSItMTkxLjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5Qcm92aW5jZTwvdGV4dD4KPC9nPgo8IS0tIG40IC0tPgo8ZyBpZD0ibm9kZTUiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm40PC90aXRsZT4KPHBhdGggZmlsbD0iI2YwZjFmMyIgc3Ryb2tlPSIjNzc4MjhjIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTI5OS45NCwtMTU0QzI5OS45NCwtMTU0IDIwMS4xNCwtMTU0IDIwMS4xNCwtMTU0IDE5NS4xNCwtMTU0IDE4OS4xNCwtMTQ4IDE4OS4xNCwtMTQyIDE4OS4xNCwtMTQyIDE4OS4xNCwtMTMwIDE4OS4xNCwtMTMwIDE4OS4xNCwtMTI0IDE5NS4xNCwtMTE4IDIwMS4xNCwtMTE4IDIwMS4xNCwtMTE4IDI5OS45NCwtMTE4IDI5OS45NCwtMTE4IDMwNS45NCwtMTE4IDMxMS45NCwtMTI0IDMxMS45NCwtMTMwIDMxMS45NCwtMTMwIDMxMS45NCwtMTQyIDMxMS45NCwtMTQyIDMxMS45NCwtMTQ4IDMwNS45NCwtMTU0IDI5OS45NCwtMTU0Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjAxLjM4IiB5PSItMTMyLjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMzIzZjRiIj5DaGluZXNlIG5hbWU8L3RleHQ+CjwvZz4KPCEtLSBuNSAtLT4KPGcgaWQ9Im5vZGU2IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uNTwvdGl0bGU+CjxwYXRoIGZpbGw9IiNmMGYxZjMiIHN0cm9rZT0iIzc3ODI4YyIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0yOTcuOTIsLTk1QzI5Ny45MiwtOTUgMjAzLjE3LC05NSAyMDMuMTcsLTk1IDE5Ny4xNywtOTUgMTkxLjE3LC04OSAxOTEuMTcsLTgzIDE5MS4xNywtODMgMTkxLjE3LC03MSAxOTEuMTcsLTcxIDE5MS4xNywtNjUgMTk3LjE3LC01OSAyMDMuMTcsLTU5IDIwMy4xNywtNTkgMjk3LjkyLC01OSAyOTcuOTIsLTU5IDMwMy45MiwtNTkgMzA5LjkyLC02NSAzMDkuOTIsLTcxIDMwOS45MiwtNzEgMzA5LjkyLC04MyAzMDkuOTIsLTgzIDMwOS45MiwtODkgMzAzLjkyLC05NSAyOTcuOTIsLTk1Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjAzLjQxIiB5PSItNzMuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMzMjNmNGIiPkVuZ2xpc2ggbmFtZTwvdGV4dD4KPC9nPgo8IS0tIG42IC0tPgo8ZyBpZD0ibm9kZTciIGNsYXNzPSJub2RlIj4KPHRpdGxlPm42PC90aXRsZT4KPHBhdGggZmlsbD0iI2YwZjFmMyIgc3Ryb2tlPSIjNzc4MjhjIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTI4My44MSwtMzZDMjgzLjgxLC0zNiAyMTcuMjcsLTM2IDIxNy4yNywtMzYgMjExLjI3LC0zNiAyMDUuMjcsLTMwIDIwNS4yNywtMjQgMjA1LjI3LC0yNCAyMDUuMjcsLTEyIDIwNS4yNywtMTIgMjA1LjI3LC02IDIxMS4yNywwIDIxNy4yNywwIDIxNy4yNywwIDI4My44MSwwIDI4My44MSwwIDI4OS44MSwwIDI5NS44MSwtNiAyOTUuODEsLTEyIDI5NS44MSwtMTIgMjk1LjgxLC0yNCAyOTUuODEsLTI0IDI5NS44MSwtMzAgMjg5LjgxLC0zNiAyODMuODEsLTM2Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjE3LjUxIiB5PSItMTQuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMzMjNmNGIiPlVuaXQgY29kZTwvdGV4dD4KPC9nPgo8L2c+Cjwvc3ZnPgo=",
  "figures/overview/linkedgeodata.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSI5MTUiCiB2aWV3Qm94PSIwLjAwIDAuMDAgNzE2LjAwIDMzNi4wMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CjxnIGlkPSJncmFwaDAiIGNsYXNzPSJncmFwaCIgdHJhbnNmb3JtPSJzY2FsZSgxIDEpIHJvdGF0ZSgwKSB0cmFuc2xhdGUoMTQuNCAzMjEuNikiPgo8dGl0bGU+T3ZlcnZpZXc8L3RpdGxlPgo8cG9seWdvbiBmaWxsPSIjZmZmZmZmIiBzdHJva2U9Im5vbmUiIHBvaW50cz0iLTE0LjQsMTQuNCAtMTQuNCwtMzIxLjYgNzAxLjQ2LC0zMjEuNiA3MDEuNDYsMTQuNCAtMTQuNCwxNC40Ii8+CjwhLS0gbjAmIzQ1OyZndDtuMSAtLT4KPGcgaWQ9ImVkZ2UxIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24xPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0yNjcuMzksLTI4NC40M0MyMTguMTgsLTI3OS41NiAxNDMuNDEsLTI2OS42OSAxMjAuMzksLTI1My4yIDEwNy44NywtMjQ0LjIzIDk5LjMxLC0yMjkuMjggOTMuODIsLTIxNi4yNSIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSI5Ni4yOCwtMjE1LjUzIDkxLjI2LC0yMDkuNjQgOTEuNTIsLTIxNy4zNyA5Ni4yOCwtMjE1LjUzIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTIwLjM5IiB5PSItMjM0LjgiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoGxnZG86ZGlyZWN0VHlwZcKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O24yIC0tPgo8ZyBpZD0iZWRnZTIiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjI8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTI2Ny4xNiwtMjc1LjA1QzI1Ni40OCwtMjY5Ljg4IDI0Ni4yMSwtMjYyLjgxIDIzOS4yOSwtMjUzLjIgMjMxLjg1LC0yNDIuODYgMjI5LjU4LC0yMjguOTkgMjI5LjMxLC0yMTYuOTMiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMjMxLjg3LC0yMTcuMjIgMjI5LjQzLC0yMDkuODggMjI2Ljc2LC0yMTcuMTQgMjMxLjg3LC0yMTcuMjIiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyMzkuMjkiIHk9Ii0yMzQuOCIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgbGdkbzpoYXNOb2Rlc8KgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O24zIC0tPgo8ZyBpZD0iZWRnZTMiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgc3Ryb2tlLWRhc2hhcnJheT0iNSwyIiBkPSJNMzMxLjMyLC0yNzAuOTVDMzM2LjYxLC0yNjUuNTYgMzQyLjEzLC0yNTkuNCAzNDYuNTgsLTI1My4yIDM1NC43NiwtMjQxLjc4IDM2Mi4wNSwtMjI3Ljk4IDM2Ny42LC0yMTYuMjUiLz4KPHBvbHlnb24gZmlsbD0iIzY5NzQ4MCIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMzY5Ljg4LC0yMTcuNCAzNzAuNiwtMjA5LjcgMzY1LjIzLC0yMTUuMjcgMzY5Ljg4LC0yMTcuNCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjM2Mi4zOSIgeT0iLTI0MS43IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMzZTQ5NTQiPsKgwqBnZW9yc3M6bGluZXN0cmluZyAob3BlbsKgwqA8L3RleHQ+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNDA4LjQyIiB5PSItMjI3LjkiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzNlNDk1NCI+wqDCoHdheSnCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAmIzQ1OyZndDtuNCAtLT4KPGcgaWQ9ImVkZ2U0IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O240PC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHN0cm9rZS1kYXNoYXJyYXk9IjUsMiIgZD0iTTM1Ny43LC0yODcuODVDMzk5LjMzLC0yODUuODEgNDYxLjc0LC0yNzguMjkgNTA5LjU4LC0yNTMuMiA1MjYuOTksLTI0NC4wNiA1NDIuNTYsLTIyOC4zMSA1NTMuNzMsLTIxNC45Ii8+Cjxwb2x5Z29uIGZpbGw9IiM2OTc0ODAiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjU1NS41LC0yMTYuNzggNTU4LjA4LC0yMDkuNDkgNTUxLjUyLC0yMTMuNTcgNTU1LjUsLTIxNi43OCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjU0My4yNCIgeT0iLTI0MS43IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMzZTQ5NTQiPsKgwqBnZW9yc3M6cG9seWdvbiAoY2xvc2VkwqDCoDwvdGV4dD4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI1OTAuMjMiIHk9Ii0yMjcuOSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjM2U0OTU0Ij7CoMKgd2F5KcKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMiYjNDU7Jmd0O241IC0tPgo8ZyBpZD0iZWRnZTUiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4yJiM0NTsmZ3Q7bjU8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTIzMS41OCwtMTcxLjI0QzIzMS41OCwtMTU5LjY2IDIzMS41OCwtMTQ0LjIzIDIzMS41OCwtMTMxLjE2Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjIzNC4xMywtMTMxLjE3IDIzMS41OCwtMTIzLjg3IDIyOS4wMiwtMTMxLjE3IDIzNC4xMywtMTMxLjE3Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjMxLjU4IiB5PSItMTQyLjEiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoG9yZGVyZWQgbWVtYmVywqDCoDwvdGV4dD4KPC9nPgo8IS0tIG41JiM0NTsmZ3Q7bjYgLS0+CjxnIGlkPSJlZGdlNiIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjUmIzQ1OyZndDtuNjwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBzdHJva2UtZGFzaGFycmF5PSI1LDIiIGQ9Ik0yMzEuNTgsLTg1LjQ0QzIzMS41OCwtNzMuODYgMjMxLjU4LC01OC40MyAyMzEuNTgsLTQ1LjM2Ii8+Cjxwb2x5Z29uIGZpbGw9IiM2OTc0ODAiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjIzNC4xMywtNDUuMzcgMjMxLjU4LC0zOC4wNyAyMjkuMDIsLTQ1LjM3IDIzNC4xMywtNDUuMzciLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyMzEuNTgiIHk9Ii01Ni4zIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMzZTQ5NTQiPsKgwqBnZW86Z2VvbWV0cnnCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAgLS0+CjxnIGlkPSJub2RlMSIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjA8L3RpdGxlPgo8cGF0aCBmaWxsPSIjY2JlM2U5IiBzdHJva2U9IiMzMTVhNjgiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMzQ1LjQ0LC0zMDcuMkMzNDUuNDQsLTMwNy4yIDI3OS43MSwtMzA3LjIgMjc5LjcxLC0zMDcuMiAyNzMuNzEsLTMwNy4yIDI2Ny43MSwtMzAxLjIgMjY3LjcxLC0yOTUuMiAyNjcuNzEsLTI5NS4yIDI2Ny43MSwtMjgzLjIgMjY3LjcxLC0yODMuMiAyNjcuNzEsLTI3Ny4yIDI3My43MSwtMjcxLjIgMjc5LjcxLC0yNzEuMiAyNzkuNzEsLTI3MS4yIDM0NS40NCwtMjcxLjIgMzQ1LjQ0LC0yNzEuMiAzNTEuNDQsLTI3MS4yIDM1Ny40NCwtMjc3LjIgMzU3LjQ0LC0yODMuMiAzNTcuNDQsLTI4My4yIDM1Ny40NCwtMjk1LjIgMzU3LjQ0LC0yOTUuMiAzNTcuNDQsLTMwMS4yIDM1MS40NCwtMzA3LjIgMzQ1LjQ0LC0zMDcuMiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjI3OS45NSIgeT0iLTI4NS44NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE2M2M0OCI+bGdkbzpXYXk8L3RleHQ+CjwvZz4KPCEtLSBuMSAtLT4KPGcgaWQ9Im5vZGUyIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMTwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0xNTkuMTUsLTIwNy42QzE1OS4xNSwtMjA3LjYgMTIsLTIwNy42IDEyLC0yMDcuNiA2LC0yMDcuNiAwLC0yMDEuNiAwLC0xOTUuNiAwLC0xOTUuNiAwLC0xODMuNiAwLC0xODMuNiAwLC0xNzcuNiA2LC0xNzEuNiAxMiwtMTcxLjYgMTIsLTE3MS42IDE1OS4xNSwtMTcxLjYgMTU5LjE1LC0xNzEuNiAxNjUuMTUsLTE3MS42IDE3MS4xNSwtMTc3LjYgMTcxLjE1LC0xODMuNiAxNzEuMTUsLTE4My42IDE3MS4xNSwtMTk1LjYgMTcxLjE1LC0xOTUuNiAxNzEuMTUsLTIwMS42IDE2NS4xNSwtMjA3LjYgMTU5LjE1LC0yMDcuNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjEyLjI0IiB5PSItMTg2LjI1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5MaW5rZWRHZW9EYXRhIGNsYXNzPC90ZXh0Pgo8L2c+CjwhLS0gbjIgLS0+CjxnIGlkPSJub2RlMyIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjI8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMjU3LjE5LC0yMDcuNkMyNTcuMTksLTIwNy42IDIwNS45NiwtMjA3LjYgMjA1Ljk2LC0yMDcuNiAxOTkuOTYsLTIwNy42IDE5My45NiwtMjAxLjYgMTkzLjk2LC0xOTUuNiAxOTMuOTYsLTE5NS42IDE5My45NiwtMTgzLjYgMTkzLjk2LC0xODMuNiAxOTMuOTYsLTE3Ny42IDE5OS45NiwtMTcxLjYgMjA1Ljk2LC0xNzEuNiAyMDUuOTYsLTE3MS42IDI1Ny4xOSwtMTcxLjYgMjU3LjE5LC0xNzEuNiAyNjMuMTksLTE3MS42IDI2OS4xOSwtMTc3LjYgMjY5LjE5LC0xODMuNiAyNjkuMTksLTE4My42IDI2OS4xOSwtMTk1LjYgMjY5LjE5LC0xOTUuNiAyNjkuMTksLTIwMS42IDI2My4xOSwtMjA3LjYgMjU3LjE5LC0yMDcuNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjIwNi4yIiB5PSItMTg2LjI1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5yZGY6U2VxPC90ZXh0Pgo8L2c+CjwhLS0gbjMgLS0+CjxnIGlkPSJub2RlNCIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZjBmMWYzIiBzdHJva2U9IiM3NzgyOGMiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNNDUyLjU0LC0yMDcuNkM0NTIuNTQsLTIwNy42IDMwNC42MSwtMjA3LjYgMzA0LjYxLC0yMDcuNiAyOTguNjEsLTIwNy42IDI5Mi42MSwtMjAxLjYgMjkyLjYxLC0xOTUuNiAyOTIuNjEsLTE5NS42IDI5Mi42MSwtMTgzLjYgMjkyLjYxLC0xODMuNiAyOTIuNjEsLTE3Ny42IDI5OC42MSwtMTcxLjYgMzA0LjYxLC0xNzEuNiAzMDQuNjEsLTE3MS42IDQ1Mi41NCwtMTcxLjYgNDUyLjU0LC0xNzEuNiA0NTguNTQsLTE3MS42IDQ2NC41NCwtMTc3LjYgNDY0LjU0LC0xODMuNiA0NjQuNTQsLTE4My42IDQ2NC41NCwtMTk1LjYgNDY0LjU0LC0xOTUuNiA0NjQuNTQsLTIwMS42IDQ1OC41NCwtMjA3LjYgNDUyLjU0LC0yMDcuNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjMwNC44NSIgeT0iLTE4Ni4yNSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzMyM2Y0YiI+Q29vcmRpbmF0ZSBzZXF1ZW5jZTwvdGV4dD4KPC9nPgo8IS0tIG40IC0tPgo8ZyBpZD0ibm9kZTUiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm40PC90aXRsZT4KPHBhdGggZmlsbD0iI2YwZjFmMyIgc3Ryb2tlPSIjNzc4MjhjIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTY0My41MiwtMjA3LjZDNjQzLjUyLC0yMDcuNiA0OTkuNjMsLTIwNy42IDQ5OS42MywtMjA3LjYgNDkzLjYzLC0yMDcuNiA0ODcuNjMsLTIwMS42IDQ4Ny42MywtMTk1LjYgNDg3LjYzLC0xOTUuNiA0ODcuNjMsLTE4My42IDQ4Ny42MywtMTgzLjYgNDg3LjYzLC0xNzcuNiA0OTMuNjMsLTE3MS42IDQ5OS42MywtMTcxLjYgNDk5LjYzLC0xNzEuNiA2NDMuNTIsLTE3MS42IDY0My41MiwtMTcxLjYgNjQ5LjUyLC0xNzEuNiA2NTUuNTIsLTE3Ny42IDY1NS41MiwtMTgzLjYgNjU1LjUyLC0xODMuNiA2NTUuNTIsLTE5NS42IDY1NS41MiwtMTk1LjYgNjU1LjUyLC0yMDEuNiA2NDkuNTIsLTIwNy42IDY0My41MiwtMjA3LjYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI0OTkuODciIHk9Ii0xODYuMjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMzMjNmNGIiPlBvbHlnb24gY29vcmRpbmF0ZXM8L3RleHQ+CjwvZz4KPCEtLSBuNSAtLT4KPGcgaWQ9Im5vZGU2IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uNTwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0yNjcuNjYsLTEyMS44QzI2Ny42NiwtMTIxLjggMTk1LjQ5LC0xMjEuOCAxOTUuNDksLTEyMS44IDE4OS40OSwtMTIxLjggMTgzLjQ5LC0xMTUuOCAxODMuNDksLTEwOS44IDE4My40OSwtMTA5LjggMTgzLjQ5LC05Ny44IDE4My40OSwtOTcuOCAxODMuNDksLTkxLjggMTg5LjQ5LC04NS44IDE5NS40OSwtODUuOCAxOTUuNDksLTg1LjggMjY3LjY2LC04NS44IDI2Ny42NiwtODUuOCAyNzMuNjYsLTg1LjggMjc5LjY2LC05MS44IDI3OS42NiwtOTcuOCAyNzkuNjYsLTk3LjggMjc5LjY2LC0xMDkuOCAyNzkuNjYsLTEwOS44IDI3OS42NiwtMTE1LjggMjczLjY2LC0xMjEuOCAyNjcuNjYsLTEyMS44Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTk1LjczIiB5PSItMTAwLjQ1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5PU00gbm9kZTwvdGV4dD4KPC9nPgo8IS0tIG42IC0tPgo8ZyBpZD0ibm9kZTciIGNsYXNzPSJub2RlIj4KPHRpdGxlPm42PC90aXRsZT4KPHBhdGggZmlsbD0iI2YwZjFmMyIgc3Ryb2tlPSIjNzc4MjhjIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTI4NC41OSwtMzZDMjg0LjU5LC0zNiAxNzguNTYsLTM2IDE3OC41NiwtMzYgMTcyLjU2LC0zNiAxNjYuNTYsLTMwIDE2Ni41NiwtMjQgMTY2LjU2LC0yNCAxNjYuNTYsLTEyIDE2Ni41NiwtMTIgMTY2LjU2LC02IDE3Mi41NiwwIDE3OC41NiwwIDE3OC41NiwwIDI4NC41OSwwIDI4NC41OSwwIDI5MC41OSwwIDI5Ni41OSwtNiAyOTYuNTksLTEyIDI5Ni41OSwtMTIgMjk2LjU5LC0yNCAyOTYuNTksLTI0IDI5Ni41OSwtMzAgMjkwLjU5LC0zNiAyODQuNTksLTM2Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTc4LjgiIHk9Ii0xNC42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzMyM2Y0YiI+UG9pbnQgZ2VvbWV0cnk8L3RleHQ+CjwvZz4KPC9nPgo8L3N2Zz4K",
  "figures/overview/wikidata-geographic-knowledge.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSI2MDYiCiB2aWV3Qm94PSIwLjAwIDAuMDAgNTU3LjAwIDE3My4wMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CjxnIGlkPSJncmFwaDAiIGNsYXNzPSJncmFwaCIgdHJhbnNmb3JtPSJzY2FsZSgxIDEpIHJvdGF0ZSgwKSB0cmFuc2xhdGUoMTQuNCAxNTguODQpIj4KPHRpdGxlPk92ZXJ2aWV3PC90aXRsZT4KPHBvbHlnb24gZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBwb2ludHM9Ii0xNC40LDE0LjQgLTE0LjQsLTE1OC44NCA1NDIuODIsLTE1OC44NCA1NDIuODIsMTQuNCAtMTQuNCwxNC40Ii8+CjwhLS0gbjAmIzQ1OyZndDtuMSAtLT4KPGcgaWQ9ImVkZ2UxIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24xPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0xNTYuNjgsLTEyMC4yMUMxMzMuMTgsLTExNS41OSAxMDUuODQsLTEwNi44NyA4NS45MiwtOTAuNDQgNzMuMDQsLTc5LjgxIDY0LjQxLC02My4xNCA1OSwtNDkuMDkiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iNjEuNDYsLTQ4LjQgNTYuNjEsLTQyLjM4IDU2LjY1LC01MC4xMSA2MS40NiwtNDguNCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9Ijg1LjkyIiB5PSItNzIuMDQiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoFAzMSDCtyBpbnN0YW5jZSBvZsKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O24yIC0tPgo8ZyBpZD0iZWRnZTIiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjI8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTIwNS4zNCwtMTA4LjEzQzIwNS4zNCwtOTMuMzIgMjA1LjM0LC03MS42NCAyMDUuMzQsLTUzLjkyIi8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjIwNy45LC01NC4xIDIwNS4zNCwtNDYuOCAyMDIuNzksLTU0LjEgMjA3LjksLTU0LjEiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyMDUuMzQiIHk9Ii03OC45NCIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgUDEzMSDCtyBhZG1pbmlzdHJhdGl2ZcKgwqA8L3RleHQ+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjQwLjgxIiB5PSItNjUuMTQiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoGxvY2F0aW9uwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjMgLS0+CjxnIGlkPSJlZGdlMyIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMzwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBzdHJva2UtZGFzaGFycmF5PSI1LDIiIGQ9Ik0yNTMuOTYsLTEyMy41QzI4My40NiwtMTIwLjA1IDMyMC4zMiwtMTExLjQxIDM0Ni4zNCwtOTAuNDQgMzU5LjIyLC04MC4wNiAzNjcuNDYsLTYzLjM5IDM3Mi40OCwtNDkuMjciLz4KPHBvbHlnb24gZmlsbD0iIzY5NzQ4MCIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMzc0Ljg1LC01MC4yNiAzNzQuNjcsLTQyLjUzIDM2OS45OSwtNDguNjggMzc0Ljg1LC01MC4yNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjM2Ni42OCIgeT0iLTcyLjA0IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMzZTQ5NTQiPsKgwqBQNjI1IMK3IGNvb3JkaW5hdGUgbG9jYXRpb27CoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAgLS0+CjxnIGlkPSJub2RlMSIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjA8L3RpdGxlPgo8cGF0aCBmaWxsPSIjY2JlM2U5IiBzdHJva2U9IiMzMTVhNjgiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMjQxLjQ1LC0xNDQuNDRDMjQxLjQ1LC0xNDQuNDQgMTY5LjI0LC0xNDQuNDQgMTY5LjI0LC0xNDQuNDQgMTYzLjI0LC0xNDQuNDQgMTU3LjI0LC0xMzguNDQgMTU3LjI0LC0xMzIuNDQgMTU3LjI0LC0xMzIuNDQgMTU3LjI0LC0xMjAuNDQgMTU3LjI0LC0xMjAuNDQgMTU3LjI0LC0xMTQuNDQgMTYzLjI0LC0xMDguNDQgMTY5LjI0LC0xMDguNDQgMTY5LjI0LC0xMDguNDQgMjQxLjQ1LC0xMDguNDQgMjQxLjQ1LC0xMDguNDQgMjQ3LjQ1LC0xMDguNDQgMjUzLjQ1LC0xMTQuNDQgMjUzLjQ1LC0xMjAuNDQgMjUzLjQ1LC0xMjAuNDQgMjUzLjQ1LC0xMzIuNDQgMjUzLjQ1LC0xMzIuNDQgMjUzLjQ1LC0xMzguNDQgMjQ3LjQ1LC0xNDQuNDQgMjQxLjQ1LC0xNDQuNDQiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxNjkuNDgiIHk9Ii0xMjMuMDkiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNjNjNDgiPlBsYWNlIGl0ZW08L3RleHQ+CjwvZz4KPCEtLSBuMSAtLT4KPGcgaWQ9Im5vZGUyIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMTwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik05MC42OSwtNDAuNDJDOTAuNjksLTQwLjQyIDEyLC00MC40MiAxMiwtNDAuNDIgNiwtNDAuNDIgMCwtMzQuNDIgMCwtMjguNDIgMCwtMjguNDIgMCwtMTYuNDIgMCwtMTYuNDIgMCwtMTAuNDIgNiwtNC40MiAxMiwtNC40MiAxMiwtNC40MiA5MC42OSwtNC40MiA5MC42OSwtNC40MiA5Ni42OSwtNC40MiAxMDIuNjksLTEwLjQyIDEwMi42OSwtMTYuNDIgMTAyLjY5LC0xNi40MiAxMDIuNjksLTI4LjQyIDEwMi42OSwtMjguNDIgMTAyLjY5LC0zNC40MiA5Ni42OSwtNDAuNDIgOTAuNjksLTQwLjQyIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTIuMjQiIHk9Ii0xOS4wNyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+UGxhY2UgY2xhc3M8L3RleHQ+CjwvZz4KPCEtLSBuMiAtLT4KPGcgaWQ9Im5vZGUzIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMjwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0yNzIuODgsLTQ0Ljg0QzI3Mi44OCwtNDQuODQgMTM3LjgxLC00NC44NCAxMzcuODEsLTQ0Ljg0IDEzMS44MSwtNDQuODQgMTI1LjgxLC0zOC44NCAxMjUuODEsLTMyLjg0IDEyNS44MSwtMzIuODQgMTI1LjgxLC0xMiAxMjUuODEsLTEyIDEyNS44MSwtNiAxMzEuODEsMCAxMzcuODEsMCAxMzcuODEsMCAyNzIuODgsMCAyNzIuODgsMCAyNzguODgsMCAyODQuODgsLTYgMjg0Ljg4LC0xMiAyODQuODgsLTEyIDI4NC44OCwtMzIuODQgMjg0Ljg4LC0zMi44NCAyODQuODgsLTM4Ljg0IDI3OC44OCwtNDQuODQgMjcyLjg4LC00NC44NCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjEzOC4wNSIgeT0iLTI0Ljg3IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5BZG1pbmlzdHJhdGl2ZSBhcmVhPC90ZXh0Pgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjE5MC40NCIgeT0iLTEwLjM3IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5pdGVtPC90ZXh0Pgo8L2c+CjwhLS0gbjMgLS0+CjxnIGlkPSJub2RlNCIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZjBmMWYzIiBzdHJva2U9IiM3NzgyOGMiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNNDM5LjIsLTQwLjQyQzQzOS4yLC00MC40MiAzMTkuNDksLTQwLjQyIDMxOS40OSwtNDAuNDIgMzEzLjQ5LC00MC40MiAzMDcuNDksLTM0LjQyIDMwNy40OSwtMjguNDIgMzA3LjQ5LC0yOC40MiAzMDcuNDksLTE2LjQyIDMwNy40OSwtMTYuNDIgMzA3LjQ5LC0xMC40MiAzMTMuNDksLTQuNDIgMzE5LjQ5LC00LjQyIDMxOS40OSwtNC40MiA0MzkuMiwtNC40MiA0MzkuMiwtNC40MiA0NDUuMiwtNC40MiA0NTEuMiwtMTAuNDIgNDUxLjIsLTE2LjQyIDQ1MS4yLC0xNi40MiA0NTEuMiwtMjguNDIgNDUxLjIsLTI4LjQyIDQ1MS4yLC0zNC40MiA0NDUuMiwtNDAuNDIgNDM5LjIsLTQwLjQyIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMzE5LjczIiB5PSItMTkuMDciIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMzMjNmNGIiPkdsb2JlIGNvb3JkaW5hdGU8L3RleHQ+CjwvZz4KPC9nPgo8L3N2Zz4K",
  "figures/overview/dbpedia-geographic-knowledge.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSIxMDA5Igogdmlld0JveD0iMC4wMCAwLjAwIDQ1Ni4wMCAyMzYuMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgo8ZyBpZD0iZ3JhcGgwIiBjbGFzcz0iZ3JhcGgiIHRyYW5zZm9ybT0ic2NhbGUoMSAxKSByb3RhdGUoMCkgdHJhbnNsYXRlKDE0LjQgMjIyKSI+Cjx0aXRsZT5PdmVydmlldzwvdGl0bGU+Cjxwb2x5Z29uIGZpbGw9IiNmZmZmZmYiIHN0cm9rZT0ibm9uZSIgcG9pbnRzPSItMTQuNCwxNC40IC0xNC40LC0yMjIgNDQyLjAyLC0yMjIgNDQyLjAyLDE0LjQgLTE0LjQsMTQuNCIvPgo8IS0tIG4wJiM0NTsmZ3Q7bjEgLS0+CjxnIGlkPSJlZGdlMSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzNmNWU2OSIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMTQ4LjA0LC0xNzYuNTVDMTM0LC0xNzEuMzcgMTIwLjU4LC0xNjQuMDIgMTEwLjA3LC0xNTMuNiAxMDMuOTgsLTE0Ny41NiAxMDAuNDEsLTEzOS4xIDk4LjMxLC0xMzAuOTIiLz4KPHBvbHlnb24gZmlsbD0ibm9uZSIgc3Ryb2tlPSIjM2Y1ZTY5IiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMTAwLjg2LC0xMzAuNjEgOTYuOTEsLTEyMy45NiA5NS44NSwtMTMxLjYyIDEwMC44NiwtMTMwLjYxIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTEwLjA3IiB5PSItMTQyLjEiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoHJkZnM6c3ViQ2xhc3NPZsKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O24yIC0tPgo8ZyBpZD0iZWRnZTMiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjI8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTIyNC41MywtMTcxLjI2QzIyMi4yNSwtMTYxLjQyIDIyMS4zNCwtMTQ5LjIyIDIyNi43OCwtMTM5LjggMjI5LjM5LC0xMzUuMjggMjMyLjgzLC0xMzEuMjkgMjM2Ljc1LC0xMjcuNzkiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMjM4LjE5LC0xMjkuOSAyNDIuMzcsLTEyMy4zOSAyMzUuMDQsLTEyNS44NyAyMzguMTksLTEyOS45Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjI2Ljc4IiB5PSItMTQyLjEiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoGRibzpjb3VudHJ5wqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4xJiM0NTsmZ3Q7bjMgLS0+CjxnIGlkPSJlZGdlNCIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjEmIzQ1OyZndDtuMzwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBzdHJva2UtZGFzaGFycmF5PSI1LDIiIGQ9Ik03Ny42NiwtODUuNTFDNzIuNjcsLTgwLjEyIDY3LjQ4LC03My45NiA2My4zNCwtNjcuOCA1OC41MiwtNjAuNjEgNTQuMTksLTUyLjI0IDUwLjYzLC00NC40OCIvPgo8cG9seWdvbiBmaWxsPSIjNjk3NDgwIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSI1My4wNSwtNDMuNjMgNDcuNzcsLTM3Ljk3IDQ4LjM3LC00NS42OCA1My4wNSwtNDMuNjMiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI2My4zNCIgeT0iLTU2LjMiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzNlNDk1NCI+wqDCoGdlbzpsYXTCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjEmIzQ1OyZndDtuNCAtLT4KPGcgaWQ9ImVkZ2U1IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMSYjNDU7Jmd0O240PC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHN0cm9rZS1kYXNoYXJyYXk9IjUsMiIgZD0iTTExMC44NSwtODUuNUMxMTUuNDUsLTgwIDEyMC4zNCwtNzMuOCAxMjQuNDMsLTY3LjggMTI5LjU5LC02MC4yNCAxMzQuNjIsLTUxLjYxIDEzOC45MSwtNDMuNzQiLz4KPHBvbHlnb24gZmlsbD0iIzY5NzQ4MCIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMTQwLjk1LC00NS4zNCAxNDIuMTIsLTM3LjcgMTM2LjQ0LC00Mi45NCAxNDAuOTUsLTQ1LjM0Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTMyLjYiIHk9Ii01Ni4zIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMzZTQ5NTQiPsKgwqBnZW86bG9uZ8KgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMiYjNDU7Jmd0O24wIC0tPgo8ZyBpZD0iZWRnZTIiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4yJiM0NTsmZ3Q7bjA8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzZjVlNjkiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTMwOC42NCwtMTIyLjE5QzMxNy41MSwtMTMxLjYxIDMyNC4zNCwtMTQzLjM4IDMxNy40MywtMTUzLjYgMzE0LjEzLC0xNTguNDkgMzEwLjAxLC0xNjIuNyAzMDUuMzgsLTE2Ni4zMyIvPgo8cG9seWdvbiBmaWxsPSJub25lIiBzdHJva2U9IiMzZjVlNjkiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIzMDQuMjUsLTE2NCAyOTkuNjgsLTE3MC4yNCAzMDcuMTQsLTE2OC4yMSAzMDQuMjUsLTE2NCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjMyMC4yNiIgeT0iLTE0Mi4xIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqByZGZzOnN1YkNsYXNzT2bCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAgLS0+CjxnIGlkPSJub2RlMSIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjA8L3RpdGxlPgo8cGF0aCBmaWxsPSIjY2JlM2U5IiBzdHJva2U9IiMzMTVhNjgiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMzAwLjM2LC0yMDcuNkMzMDAuMzYsLTIwNy42IDE2MC41LC0yMDcuNiAxNjAuNSwtMjA3LjYgMTU0LjUsLTIwNy42IDE0OC41LC0yMDEuNiAxNDguNSwtMTk1LjYgMTQ4LjUsLTE5NS42IDE0OC41LC0xODMuNiAxNDguNSwtMTgzLjYgMTQ4LjUsLTE3Ny42IDE1NC41LC0xNzEuNiAxNjAuNSwtMTcxLjYgMTYwLjUsLTE3MS42IDMwMC4zNiwtMTcxLjYgMzAwLjM2LC0xNzEuNiAzMDYuMzYsLTE3MS42IDMxMi4zNiwtMTc3LjYgMzEyLjM2LC0xODMuNiAzMTIuMzYsLTE4My42IDMxMi4zNiwtMTk1LjYgMzEyLjM2LC0xOTUuNiAzMTIuMzYsLTIwMS42IDMwNi4zNiwtMjA3LjYgMzAwLjM2LC0yMDcuNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjE2MC43NCIgeT0iLTE4Ni4yNSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE2M2M0OCI+ZGJvOlBvcHVsYXRlZFBsYWNlPC90ZXh0Pgo8L2c+CjwhLS0gbjEgLS0+CjxnIGlkPSJub2RlMiIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjE8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMTMwLjMyLC0xMjEuOEMxMzAuMzIsLTEyMS44IDYwLjU1LC0xMjEuOCA2MC41NSwtMTIxLjggNTQuNTUsLTEyMS44IDQ4LjU1LC0xMTUuOCA0OC41NSwtMTA5LjggNDguNTUsLTEwOS44IDQ4LjU1LC05Ny44IDQ4LjU1LC05Ny44IDQ4LjU1LC05MS44IDU0LjU1LC04NS44IDYwLjU1LC04NS44IDYwLjU1LC04NS44IDEzMC4zMiwtODUuOCAxMzAuMzIsLTg1LjggMTM2LjMyLC04NS44IDE0Mi4zMiwtOTEuOCAxNDIuMzIsLTk3LjggMTQyLjMyLC05Ny44IDE0Mi4zMiwtMTA5LjggMTQyLjMyLC0xMDkuOCAxNDIuMzIsLTExNS44IDEzNi4zMiwtMTIxLjggMTMwLjMyLC0xMjEuOCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjYwLjc5IiB5PSItMTAwLjQ1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5kYm86UGxhY2U8L3RleHQ+CjwvZz4KPCEtLSBuMiAtLT4KPGcgaWQ9Im5vZGUzIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMjwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0zMzEuMTYsLTEyMS44QzMzMS4xNiwtMTIxLjggMjQzLjcsLTEyMS44IDI0My43LC0xMjEuOCAyMzcuNywtMTIxLjggMjMxLjcsLTExNS44IDIzMS43LC0xMDkuOCAyMzEuNywtMTA5LjggMjMxLjcsLTk3LjggMjMxLjcsLTk3LjggMjMxLjcsLTkxLjggMjM3LjcsLTg1LjggMjQzLjcsLTg1LjggMjQzLjcsLTg1LjggMzMxLjE2LC04NS44IDMzMS4xNiwtODUuOCAzMzcuMTYsLTg1LjggMzQzLjE2LC05MS44IDM0My4xNiwtOTcuOCAzNDMuMTYsLTk3LjggMzQzLjE2LC0xMDkuOCAzNDMuMTYsLTEwOS44IDM0My4xNiwtMTE1LjggMzM3LjE2LC0xMjEuOCAzMzEuMTYsLTEyMS44Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjQzLjk0IiB5PSItMTAwLjQ1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5kYm86Q291bnRyeTwvdGV4dD4KPC9nPgo8IS0tIG4zIC0tPgo8ZyBpZD0ibm9kZTQiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4zPC90aXRsZT4KPHBhdGggZmlsbD0iI2YwZjFmMyIgc3Ryb2tlPSIjNzc4MjhjIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTY4Ljg3LC0zNkM2OC44NywtMzYgMTIsLTM2IDEyLC0zNiA2LC0zNiAwLC0zMCAwLC0yNCAwLC0yNCAwLC0xMiAwLC0xMiAwLC02IDYsMCAxMiwwIDEyLDAgNjguODcsMCA2OC44NywwIDc0Ljg3LDAgODAuODcsLTYgODAuODcsLTEyIDgwLjg3LC0xMiA4MC44NywtMjQgODAuODcsLTI0IDgwLjg3LC0zMCA3NC44NywtMzYgNjguODcsLTM2Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTIuMjQiIHk9Ii0xNC42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzMyM2Y0YiI+TGF0aXR1ZGU8L3RleHQ+CjwvZz4KPCEtLSBuNCAtLT4KPGcgaWQ9Im5vZGU1IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uNDwvdGl0bGU+CjxwYXRoIGZpbGw9IiNmMGYxZjMiIHN0cm9rZT0iIzc3ODI4YyIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0xODYuNzEsLTM2QzE4Ni43MSwtMzYgMTE2LjE2LC0zNiAxMTYuMTYsLTM2IDExMC4xNiwtMzYgMTA0LjE2LC0zMCAxMDQuMTYsLTI0IDEwNC4xNiwtMjQgMTA0LjE2LC0xMiAxMDQuMTYsLTEyIDEwNC4xNiwtNiAxMTAuMTYsMCAxMTYuMTYsMCAxMTYuMTYsMCAxODYuNzEsMCAxODYuNzEsMCAxOTIuNzEsMCAxOTguNzEsLTYgMTk4LjcxLC0xMiAxOTguNzEsLTEyIDE5OC43MSwtMjQgMTk4LjcxLC0yNCAxOTguNzEsLTMwIDE5Mi43MSwtMzYgMTg2LjcxLC0zNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjExNi40IiB5PSItMTQuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMzMjNmNGIiPkxvbmdpdHVkZTwvdGV4dD4KPC9nPgo8L2c+Cjwvc3ZnPgo=",
  "figures/overview/geonames-linked-data.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSIxNTI5Igogdmlld0JveD0iMC4wMCAwLjAwIDM4NC4wMCAzMDEuMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgo8ZyBpZD0iZ3JhcGgwIiBjbGFzcz0iZ3JhcGgiIHRyYW5zZm9ybT0ic2NhbGUoMSAxKSByb3RhdGUoMCkgdHJhbnNsYXRlKDE0LjQgMjg2LjQpIj4KPHRpdGxlPk92ZXJ2aWV3PC90aXRsZT4KPHBvbHlnb24gZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBwb2ludHM9Ii0xNC40LDE0LjQgLTE0LjQsLTI4Ni40IDM2OS45NSwtMjg2LjQgMzY5Ljk1LDE0LjQgLTE0LjQsMTQuNCIvPgo8IS0tIG4wJiM0NTsmZ3Q7bjAgLS0+CjxnIGlkPSJlZGdlMyIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMDwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMzUuNjMsLTE1NC41NUMzMC41LC0xNjYuMDUgMzcuNTksLTE3NyA1Ni44OSwtMTc3IDcxLjA3LC0xNzcgNzguNjYsLTE3MS4xIDc5LjY2LC0xNjMuNDEiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iODIuMTksLTE2My4wMiA3OC40NSwtMTU2LjI1IDc3LjE1LC0xNjMuODggODIuMTksLTE2My4wMiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjAiIHk9Ii0xNzkuMyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgZ246cGFyZW50RmVhdHVyZcKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O24xIC0tPgo8ZyBpZD0iZWRnZTEiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjE8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTczLjQ2LC0xNTQuMzZDODYuMDEsLTE2OC4xMSAxMDQuNzgsLTE4Ni40NyAxMjQuNTksLTE5OCAxNjQuMjIsLTIyMS4wNiAyMTQuNDMsLTIzNS43NCAyNTEuMzksLTI0NC4yNiIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIyNTAuNjQsLTI0Ni43MSAyNTguMzIsLTI0NS44MiAyNTEuNzYsLTI0MS43MyAyNTAuNjQsLTI0Ni43MSIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjEyNS44OCIgeT0iLTI0MS43MiIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgZ246ZmVhdHVyZUNsYXNzwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjIgLS0+CjxnIGlkPSJlZGdlMiIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMjwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMTA2Ljk4LC0xNTAuMzJDMTEyLjksLTE1MS45NSAxMTguODgsLTE1My41NCAxMjQuNTksLTE1NSAxNjcuNTYsLTE2NS45NCAyMTYuNzcsLTE3Ni44OSAyNTIuNTEsLTE4NC41NiIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIyNTEuOTMsLTE4Ny4wNSAyNTkuNiwtMTg2LjA4IDI1MywtMTgyLjA1IDI1MS45MywtMTg3LjA1Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTI2LjUxIiB5PSItMTgxLjk5IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBnbjpmZWF0dXJlQ29kZcKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O24zIC0tPgo8ZyBpZD0iZWRnZTQiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgc3Ryb2tlLWRhc2hhcnJheT0iNSwyIiBkPSJNMTA3LjA4LC0xMzZDMTQ1LjkzLC0xMzYgMjAwLjMyLC0xMzYgMjQxLjg1LC0xMzYiLz4KPHBvbHlnb24gZmlsbD0iIzY5NzQ4MCIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMjQxLjc1LC0xMzguNTYgMjQ5LjA1LC0xMzYgMjQxLjc1LC0xMzMuNDUgMjQxLjc1LC0xMzguNTYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxNDMuNzgiIHk9Ii0xMzguMyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjM2U0OTU0Ij7CoMKgZ246bmFtZcKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O240IC0tPgo8ZyBpZD0iZWRnZTUiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjQ8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgc3Ryb2tlLWRhc2hhcnJheT0iNSwyIiBkPSJNMTA2Ljk5LC0xMjEuODVDMTEyLjkxLC0xMjAuMjMgMTE4Ljg4LC0xMTguNjUgMTI0LjU5LC0xMTcuMiAxNjguMTUsLTEwNi4xNSAyMTguMDgsLTk0Ljk5IDI1My45MiwtODcuMjQiLz4KPHBvbHlnb24gZmlsbD0iIzY5NzQ4MCIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMjU0LjQzLC04OS43NSAyNjEuMDMsLTg1LjcxIDI1My4zNiwtODQuNzUgMjU0LjQzLC04OS43NSIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjEyOS4zOSIgeT0iLTExOS41IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMzZTQ5NTQiPsKgwqB3Z3M4NF9wb3M6bGF0wqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjUgLS0+CjxnIGlkPSJlZGdlNiIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuNTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBzdHJva2UtZGFzaGFycmF5PSI1LDIiIGQ9Ik03My4xNSwtMTE3LjY2Qzg1LjY2LC0xMDMuNjggMTA0LjU0LC04NC45IDEyNC41OSwtNzMuMiAxNjIuNzIsLTUwLjk2IDIxMC43NywtMzYuNzQgMjQ3LjMsLTI4LjMxIi8+Cjxwb2x5Z29uIGZpbGw9IiM2OTc0ODAiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjI0Ny42MSwtMzAuODYgMjU0LjE3LC0yNi43NyAyNDYuNDksLTI1Ljg3IDI0Ny42MSwtMzAuODYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMjQuNTkiIHk9Ii03NS41IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMzZTQ5NTQiPsKgwqB3Z3M4NF9wb3M6bG9uZ8KgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCAtLT4KPGcgaWQ9Im5vZGUxIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMDwvdGl0bGU+CjxwYXRoIGZpbGw9IiNjYmUzZTkiIHN0cm9rZT0iIzMxNWE2OCIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik05NC41OSwtMTU0Qzk0LjU5LC0xNTQgMTkuMTksLTE1NCAxOS4xOSwtMTU0IDEzLjE5LC0xNTQgNy4xOSwtMTQ4IDcuMTksLTE0MiA3LjE5LC0xNDIgNy4xOSwtMTMwIDcuMTksLTEzMCA3LjE5LC0xMjQgMTMuMTksLTExOCAxOS4xOSwtMTE4IDE5LjE5LC0xMTggOTQuNTksLTExOCA5NC41OSwtMTE4IDEwMC41OSwtMTE4IDEwNi41OSwtMTI0IDEwNi41OSwtMTMwIDEwNi41OSwtMTMwIDEwNi41OSwtMTQyIDEwNi41OSwtMTQyIDEwNi41OSwtMTQ4IDEwMC41OSwtMTU0IDk0LjU5LC0xNTQiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxOS40MyIgeT0iLTEzMi42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE2M2M0OCI+Z246RmVhdHVyZTwvdGV4dD4KPC9nPgo8IS0tIG4xIC0tPgo8ZyBpZD0ibm9kZTIiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4xPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTMzNC4yNywtMjcyQzMzNC4yNywtMjcyIDI3Mi41NSwtMjcyIDI3Mi41NSwtMjcyIDI2Ni41NSwtMjcyIDI2MC41NSwtMjY2IDI2MC41NSwtMjYwIDI2MC41NSwtMjYwIDI2MC41NSwtMjQ4IDI2MC41NSwtMjQ4IDI2MC41NSwtMjQyIDI2Ni41NSwtMjM2IDI3Mi41NSwtMjM2IDI3Mi41NSwtMjM2IDMzNC4yNywtMjM2IDMzNC4yNywtMjM2IDM0MC4yNywtMjM2IDM0Ni4yNywtMjQyIDM0Ni4yNywtMjQ4IDM0Ni4yNywtMjQ4IDM0Ni4yNywtMjYwIDM0Ni4yNywtMjYwIDM0Ni4yNywtMjY2IDM0MC4yNywtMjcyIDMzNC4yNywtMjcyIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjcyLjc5IiB5PSItMjUwLjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5nbjpDbGFzczwvdGV4dD4KPC9nPgo8IS0tIG4yIC0tPgo8ZyBpZD0ibm9kZTMiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4yPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTMzMy4wNSwtMjEzQzMzMy4wNSwtMjEzIDI3My43NywtMjEzIDI3My43NywtMjEzIDI2Ny43NywtMjEzIDI2MS43NywtMjA3IDI2MS43NywtMjAxIDI2MS43NywtMjAxIDI2MS43NywtMTg5IDI2MS43NywtMTg5IDI2MS43NywtMTgzIDI2Ny43NywtMTc3IDI3My43NywtMTc3IDI3My43NywtMTc3IDMzMy4wNSwtMTc3IDMzMy4wNSwtMTc3IDMzOS4wNSwtMTc3IDM0NS4wNSwtMTgzIDM0NS4wNSwtMTg5IDM0NS4wNSwtMTg5IDM0NS4wNSwtMjAxIDM0NS4wNSwtMjAxIDM0NS4wNSwtMjA3IDMzOS4wNSwtMjEzIDMzMy4wNSwtMjEzIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjc0LjAxIiB5PSItMTkxLjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5nbjpDb2RlPC90ZXh0Pgo8L2c+CjwhLS0gbjMgLS0+CjxnIGlkPSJub2RlNCIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZjBmMWYzIiBzdHJva2U9IiM3NzgyOGMiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMzQzLjU1LC0xNTRDMzQzLjU1LC0xNTQgMjYzLjI3LC0xNTQgMjYzLjI3LC0xNTQgMjU3LjI3LC0xNTQgMjUxLjI3LC0xNDggMjUxLjI3LC0xNDIgMjUxLjI3LC0xNDIgMjUxLjI3LC0xMzAgMjUxLjI3LC0xMzAgMjUxLjI3LC0xMjQgMjU3LjI3LC0xMTggMjYzLjI3LC0xMTggMjYzLjI3LC0xMTggMzQzLjU1LC0xMTggMzQzLjU1LC0xMTggMzQ5LjU1LC0xMTggMzU1LjU1LC0xMjQgMzU1LjU1LC0xMzAgMzU1LjU1LC0xMzAgMzU1LjU1LC0xNDIgMzU1LjU1LC0xNDIgMzU1LjU1LC0xNDggMzQ5LjU1LC0xNTQgMzQzLjU1LC0xNTQiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyNjMuNTEiIHk9Ii0xMzIuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMzMjNmNGIiPlBsYWNlIG5hbWU8L3RleHQ+CjwvZz4KPCEtLSBuNCAtLT4KPGcgaWQ9Im5vZGU1IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uNDwvdGl0bGU+CjxwYXRoIGZpbGw9IiNmMGYxZjMiIHN0cm9rZT0iIzc3ODI4YyIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0zMzEuODQsLTk1QzMzMS44NCwtOTUgMjc0Ljk4LC05NSAyNzQuOTgsLTk1IDI2OC45OCwtOTUgMjYyLjk4LC04OSAyNjIuOTgsLTgzIDI2Mi45OCwtODMgMjYyLjk4LC03MSAyNjIuOTgsLTcxIDI2Mi45OCwtNjUgMjY4Ljk4LC01OSAyNzQuOTgsLTU5IDI3NC45OCwtNTkgMzMxLjg0LC01OSAzMzEuODQsLTU5IDMzNy44NCwtNTkgMzQzLjg0LC02NSAzNDMuODQsLTcxIDM0My44NCwtNzEgMzQzLjg0LC04MyAzNDMuODQsLTgzIDM0My44NCwtODkgMzM3Ljg0LC05NSAzMzEuODQsLTk1Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjc1LjIyIiB5PSItNzMuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMzMjNmNGIiPkxhdGl0dWRlPC90ZXh0Pgo8L2c+CjwhLS0gbjUgLS0+CjxnIGlkPSJub2RlNiIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjU8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZjBmMWYzIiBzdHJva2U9IiM3NzgyOGMiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMzM4LjY4LC0zNkMzMzguNjgsLTM2IDI2OC4xNCwtMzYgMjY4LjE0LC0zNiAyNjIuMTQsLTM2IDI1Ni4xNCwtMzAgMjU2LjE0LC0yNCAyNTYuMTQsLTI0IDI1Ni4xNCwtMTIgMjU2LjE0LC0xMiAyNTYuMTQsLTYgMjYyLjE0LDAgMjY4LjE0LDAgMjY4LjE0LDAgMzM4LjY4LDAgMzM4LjY4LDAgMzQ0LjY4LDAgMzUwLjY4LC02IDM1MC42OCwtMTIgMzUwLjY4LC0xMiAzNTAuNjgsLTI0IDM1MC42OCwtMjQgMzUwLjY4LC0zMCAzNDQuNjgsLTM2IDMzOC42OCwtMzYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyNjguMzgiIHk9Ii0xNC42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzMyM2Y0YiI+TG9uZ2l0dWRlPC90ZXh0Pgo8L2c+CjwvZz4KPC9zdmc+Cg==",
  "figures/overview/tourism-kg-for-interpretable-recommendation.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSI2MDciCiB2aWV3Qm94PSIwLjAwIDAuMDAgNDg1LjAwIDE1MS4wMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CjxnIGlkPSJncmFwaDAiIGNsYXNzPSJncmFwaCIgdHJhbnNmb3JtPSJzY2FsZSgxIDEpIHJvdGF0ZSgwKSB0cmFuc2xhdGUoMTQuNCAxMzYuMikiPgo8dGl0bGU+T3ZlcnZpZXc8L3RpdGxlPgo8cG9seWdvbiBmaWxsPSIjZmZmZmZmIiBzdHJva2U9Im5vbmUiIHBvaW50cz0iLTE0LjQsMTQuNCAtMTQuNCwtMTM2LjIgNDcwLjYzLC0xMzYuMiA0NzAuNjMsMTQuNCAtMTQuNCwxNC40Ii8+CjwhLS0gbjAmIzQ1OyZndDtuMCAtLT4KPGcgaWQ9ImVkZ2UyIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24wPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0yNzEuNzYsLTExMS43OUMyODQuNjQsLTExMS40MSAyOTQuNDgsLTEwOC43NCAyOTQuNDgsLTEwMy44IDI5NC40OCwtMTAwLjA5IDI4OC45NCwtOTcuNjcgMjgwLjc0LC05Ni41MiIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIyODAuOTYsLTkzLjk4IDI3My40OCwtOTUuOTQgMjgwLjU1LC05OS4wNyAyODAuOTYsLTkzLjk4Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjk0LjQ4IiB5PSItMTA2LjEiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoG5lYXJfYnksIGNvb3BlcmF0ZSzCoMKgPC90ZXh0Pgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjMyMy41NyIgeT0iLTkyLjMiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoGNvbXBldGXCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAmIzQ1OyZndDtuMSAtLT4KPGcgaWQ9ImVkZ2UxIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24xPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0xODMuNjIsLTg1LjM3QzE3MC4zMywtNzkuNzcgMTU1LjU1LC03My41MyAxNDIuMDEsLTY3LjggMTE1LjMyLC01Ni41MSA4NS4xNywtNDMuNzEgNjIuNDMsLTM0LjA2Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjYzLjcyLC0zMS44MyA1NiwtMzEuMzMgNjEuNzIsLTM2LjUzIDYzLjcyLC0zMS44MyIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjE0Mi4wMSIgeT0iLTU2LjMiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoGxvY2F0ZWRfaW7CoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAmIzQ1OyZndDtuMiAtLT4KPGcgaWQ9ImVkZ2U0IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24yPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0yMjUsLTg1LjQ0QzIyNSwtNzMuODYgMjI1LC01OC40MyAyMjUsLTQ1LjM2Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjIyNy41NiwtNDUuMzcgMjI1LC0zOC4wNyAyMjIuNDUsLTQ1LjM3IDIyNy41NiwtNDUuMzciLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyMjUiIHk9Ii01Ni4zIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBBY3Rpdml0eV9zdXBwb3J0ZWTCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAmIzQ1OyZndDtuMyAtLT4KPGcgaWQ9ImVkZ2U1IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24zPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0yNzEuOTcsLTk4LjMzQzI5Ny4wMSwtOTMuOTIgMzI3LjA5LC04NS4xNyAzNDksLTY3LjggMzU2LjcxLC02MS42OSAzNjIuNTUsLTUyLjc1IDM2Ni43OSwtNDQuMTkiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMzY5LjAxLC00NS40NyAzNjkuNjcsLTM3Ljc3IDM2NC4zNSwtNDMuMzggMzY5LjAxLC00NS40NyIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjM2MSIgeT0iLTU2LjMiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoEFtZW5pdHlfdHlwZcKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMSYjNDU7Jmd0O24xIC0tPgo8ZyBpZD0iZWRnZTMiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4xJiM0NTsmZ3Q7bjE8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTU0LjUxLC0yNS45M0M2Ni42LC0yNi42NCA3NywtMjMuOTkgNzcsLTE4IDc3LC0xMy41MSA3MS4xNSwtMTAuOSA2My4xMywtMTAuMTciLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iNjMuNTcsLTcuNjIgNTYuMjQsLTEwLjA5IDYzLjUxLC0xMi43MyA2My41NywtNy42MiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9Ijc3IiB5PSItMTMuNCIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgYWRqb2ludMKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCAtLT4KPGcgaWQ9Im5vZGUxIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMDwvdGl0bGU+CjxwYXRoIGZpbGw9IiNjYmUzZTkiIHN0cm9rZT0iIzMxNWE2OCIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0yNTkuNDgsLTEyMS44QzI1OS40OCwtMTIxLjggMTkwLjUyLC0xMjEuOCAxOTAuNTIsLTEyMS44IDE4NC41MiwtMTIxLjggMTc4LjUyLC0xMTUuOCAxNzguNTIsLTEwOS44IDE3OC41MiwtMTA5LjggMTc4LjUyLC05Ny44IDE3OC41MiwtOTcuOCAxNzguNTIsLTkxLjggMTg0LjUyLC04NS44IDE5MC41MiwtODUuOCAxOTAuNTIsLTg1LjggMjU5LjQ4LC04NS44IDI1OS40OCwtODUuOCAyNjUuNDgsLTg1LjggMjcxLjQ4LC05MS44IDI3MS40OCwtOTcuOCAyNzEuNDgsLTk3LjggMjcxLjQ4LC0xMDkuOCAyNzEuNDgsLTEwOS44IDI3MS40OCwtMTE1LjggMjY1LjQ4LC0xMjEuOCAyNTkuNDgsLTEyMS44Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTkwLjc2IiB5PSItMTAwLjQ1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTYzYzQ4Ij5BdHRyYWN0aW9uPC90ZXh0Pgo8L2c+CjwhLS0gbjEgLS0+CjxnIGlkPSJub2RlMiIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjE8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNNDIsLTM2QzQyLC0zNiAxMiwtMzYgMTIsLTM2IDYsLTM2IDAsLTMwIDAsLTI0IDAsLTI0IDAsLTEyIDAsLTEyIDAsLTYgNiwwIDEyLDAgMTIsMCA0MiwwIDQyLDAgNDgsMCA1NCwtNiA1NCwtMTIgNTQsLTEyIDU0LC0yNCA1NCwtMjQgNTQsLTMwIDQ4LC0zNiA0MiwtMzYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMy4zIiB5PSItMTQuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPkNpdHk8L3RleHQ+CjwvZz4KPCEtLSBuMiAtLT4KPGcgaWQ9Im5vZGUzIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMjwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0yODMuNjYsLTM2QzI4My42NiwtMzYgMTY2LjM0LC0zNiAxNjYuMzQsLTM2IDE2MC4zNCwtMzYgMTU0LjM0LC0zMCAxNTQuMzQsLTI0IDE1NC4zNCwtMjQgMTU0LjM0LC0xMiAxNTQuMzQsLTEyIDE1NC4zNCwtNiAxNjAuMzQsMCAxNjYuMzQsMCAxNjYuMzQsMCAyODMuNjYsMCAyODMuNjYsMCAyODkuNjYsMCAyOTUuNjYsLTYgMjk1LjY2LC0xMiAyOTUuNjYsLTEyIDI5NS42NiwtMjQgMjk1LjY2LC0yNCAyOTUuNjYsLTMwIDI4OS42NiwtMzYgMjgzLjY2LC0zNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjE2Ni41OCIgeT0iLTE0LjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5BY3Rpdml0eSBjYXRlZ29yeTwvdGV4dD4KPC9nPgo8IS0tIG4zIC0tPgo8ZyBpZD0ibm9kZTQiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4zPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTQyMS43NiwtMzZDNDIxLjc2LC0zNiAzMzAuMjQsLTM2IDMzMC4yNCwtMzYgMzI0LjI0LC0zNiAzMTguMjQsLTMwIDMxOC4yNCwtMjQgMzE4LjI0LC0yNCAzMTguMjQsLTEyIDMxOC4yNCwtMTIgMzE4LjI0LC02IDMyNC4yNCwwIDMzMC4yNCwwIDMzMC4yNCwwIDQyMS43NiwwIDQyMS43NiwwIDQyNy43NiwwIDQzMy43NiwtNiA0MzMuNzYsLTEyIDQzMy43NiwtMTIgNDMzLjc2LC0yNCA0MzMuNzYsLTI0IDQzMy43NiwtMzAgNDI3Ljc2LC0zNiA0MjEuNzYsLTM2Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMzMwLjQ4IiB5PSItMTQuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPkFtZW5pdHkgdHlwZTwvdGV4dD4KPC9nPgo8L2c+Cjwvc3ZnPgo=",
  "figures/overview/tourism-spatial-competitive-intelligence.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSI0NDMiCiB2aWV3Qm94PSIwLjAwIDAuMDAgNzAwLjAwIDE1OS4wMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CjxnIGlkPSJncmFwaDAiIGNsYXNzPSJncmFwaCIgdHJhbnNmb3JtPSJzY2FsZSgxIDEpIHJvdGF0ZSgwKSB0cmFuc2xhdGUoMTQuNCAxNDUuMDQpIj4KPHRpdGxlPk92ZXJ2aWV3PC90aXRsZT4KPHBvbHlnb24gZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBwb2ludHM9Ii0xNC40LDE0LjQgLTE0LjQsLTE0NS4wNCA2ODYsLTE0NS4wNCA2ODYsMTQuNCAtMTQuNCwxNC40Ii8+CjwhLS0gbjAmIzQ1OyZndDtuMCAtLT4KPGcgaWQ9ImVkZ2UxIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24wPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0zMDMuNDQsLTEyMC42M0MzMTYuMzEsLTEyMC4yNSAzMjYuMTUsLTExNy41OCAzMjYuMTUsLTExMi42NCAzMjYuMTUsLTEwOC45MyAzMjAuNjIsLTEwNi41MSAzMTIuNDIsLTEwNS4zNiIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIzMTIuNjQsLTEwMi44MiAzMDUuMTYsLTEwNC43OCAzMTIuMjMsLTEwNy45MSAzMTIuNjQsLTEwMi44MiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjMyNi4xNSIgeT0iLTExNC45NCIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgcmVsQiDCtyB0b3VyaXN0IHZpc2l0YXRpb27CoMKgPC90ZXh0Pgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjM2MS4zIiB5PSItMTAxLjE0IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBpbnRlbnNpdHnCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAmIzQ1OyZndDtuMSAtLT4KPGcgaWQ9ImVkZ2UyIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24xPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHN0cm9rZS1kYXNoYXJyYXk9IjUsMiIgZD0iTTIwOS43NiwtMTA3LjI5QzE4MS40NCwtMTAyLjkyIDE0NS42MiwtOTQuMTYgMTE4LjEsLTc2LjY0IDEwOC4zNCwtNzAuNDIgOTkuNzMsLTYxLjI3IDkyLjgyLC01Mi4zIi8+Cjxwb2x5Z29uIGZpbGw9IiM2OTc0ODAiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9Ijk1LjAzLC01MSA4OC42NiwtNDYuNiA5MC45LC01NC4wMSA5NS4wMywtNTEiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMTguMSIgeT0iLTY1LjE0IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMzZTQ5NTQiPsKgwqByZWxHIMK3IHNwYXRpYWwgY29udGV4dMKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O24yIC0tPgo8ZyBpZD0iZWRnZTMiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjI8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgc3Ryb2tlLWRhc2hhcnJheT0iNSwyIiBkPSJNMjU2LjY4LC05NC4yMUMyNTYuNjgsLTgyLjc5IDI1Ni42OCwtNjcuNTQgMjU2LjY4LC01NC4xMiIvPgo8cG9seWdvbiBmaWxsPSIjNjk3NDgwIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIyNTkuMjMsLTU0LjIyIDI1Ni42OCwtNDYuOTIgMjU0LjEyLC01NC4yMiAyNTkuMjMsLTU0LjIyIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjU2LjY4IiB5PSItNjUuMTQiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzNlNDk1NCI+wqDCoHJlbEcgwrcgc3BhdGlhbCBjb250ZXh0wqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjMgLS0+CjxnIGlkPSJlZGdlNCIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMzwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMzAzLjU0LC0xMDguODhDMzMyLjA3LC0xMDUuMSAzNjcuODYsLTk2LjQyIDM5My42OCwtNzYuNjQgNDAxLjQ2LC03MC42OCA0MDcuNTQsLTYyLjA4IDQxMi4xMiwtNTMuNTMiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iNDE0LjQxLC01NC42NiA0MTUuMzEsLTQ2Ljk4IDQwOS44MiwtNTIuNDIgNDE0LjQxLC01NC42NiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjQwNi4wNSIgeT0iLTY1LjE0IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBkZXNjcmliZWQgYnnCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjMmIzQ1OyZndDtuMyAtLT4KPGcgaWQ9ImVkZ2U1IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMyYjNDU7Jmd0O24zPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik00ODMuNjcsLTMxLjAzQzQ5Ni42NiwtMzAuMTkgNTA2LjA3LC0yNy4zMiA1MDYuMDcsLTIyLjQyIDUwNi4wNywtMTguNzEgNTAwLjY2LC0xNi4xNiA0OTIuMzksLTE0Ljc4Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjQ5Mi45MiwtMTIuMjcgNDg1LjM4LC0xNCA0OTIuMzYsLTE3LjM1IDQ5Mi45MiwtMTIuMjciLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI1MDYuMDciIHk9Ii0xNy44MiIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgcmVsUyDCtyBoeXBlcm55beKAk2h5cG9ueW3CoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAgLS0+CjxnIGlkPSJub2RlMSIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjA8L3RpdGxlPgo8cGF0aCBmaWxsPSIjY2JlM2U5IiBzdHJva2U9IiMzMTVhNjgiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMjkxLjE1LC0xMzAuNjRDMjkxLjE1LC0xMzAuNjQgMjIyLjIsLTEzMC42NCAyMjIuMiwtMTMwLjY0IDIxNi4yLC0xMzAuNjQgMjEwLjIsLTEyNC42NCAyMTAuMiwtMTE4LjY0IDIxMC4yLC0xMTguNjQgMjEwLjIsLTEwNi42NCAyMTAuMiwtMTA2LjY0IDIxMC4yLC0xMDAuNjQgMjE2LjIsLTk0LjY0IDIyMi4yLC05NC42NCAyMjIuMiwtOTQuNjQgMjkxLjE1LC05NC42NCAyOTEuMTUsLTk0LjY0IDI5Ny4xNSwtOTQuNjQgMzAzLjE1LC0xMDAuNjQgMzAzLjE1LC0xMDYuNjQgMzAzLjE1LC0xMDYuNjQgMzAzLjE1LC0xMTguNjQgMzAzLjE1LC0xMTguNjQgMzAzLjE1LC0xMjQuNjQgMjk3LjE1LC0xMzAuNjQgMjkxLjE1LC0xMzAuNjQiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyMjIuNDQiIHk9Ii0xMDkuMjkiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNjNjNDgiPkF0dHJhY3Rpb248L3RleHQ+CjwvZz4KPCEtLSBuMSAtLT4KPGcgaWQ9Im5vZGUyIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMTwvdGl0bGU+CjxwYXRoIGZpbGw9IiNmMGYxZjMiIHN0cm9rZT0iIzc3ODI4YyIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0xMzcuMzYsLTQ0Ljg0QzEzNy4zNiwtNDQuODQgMTIsLTQ0Ljg0IDEyLC00NC44NCA2LC00NC44NCAwLC0zOC44NCAwLC0zMi44NCAwLC0zMi44NCAwLC0xMiAwLC0xMiAwLC02IDYsMCAxMiwwIDEyLDAgMTM3LjM2LDAgMTM3LjM2LDAgMTQzLjM2LDAgMTQ5LjM2LC02IDE0OS4zNiwtMTIgMTQ5LjM2LC0xMiAxNDkuMzYsLTMyLjg0IDE0OS4zNiwtMzIuODQgMTQ5LjM2LC0zOC44NCAxNDMuMzYsLTQ0Ljg0IDEzNy4zNiwtNDQuODQiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMi4yNCIgeT0iLTI0Ljg3IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMzIzZjRiIj5Ub3VyaXN0IGRlbnNpdHkgYnk8L3RleHQ+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNTIuOTIiIHk9Ii0xMC4zNyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzMyM2Y0YiI+c2VjdG9yPC90ZXh0Pgo8L2c+CjwhLS0gbjIgLS0+CjxnIGlkPSJub2RlMyIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjI8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZjBmMWYzIiBzdHJva2U9IiM3NzgyOGMiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMzI5LjAzLC00NC44NEMzMjkuMDMsLTQ0Ljg0IDE4NC4zMywtNDQuODQgMTg0LjMzLC00NC44NCAxNzguMzMsLTQ0Ljg0IDE3Mi4zMywtMzguODQgMTcyLjMzLC0zMi44NCAxNzIuMzMsLTMyLjg0IDE3Mi4zMywtMTIgMTcyLjMzLC0xMiAxNzIuMzMsLTYgMTc4LjMzLDAgMTg0LjMzLDAgMTg0LjMzLDAgMzI5LjAzLDAgMzI5LjAzLDAgMzM1LjAzLDAgMzQxLjAzLC02IDM0MS4wMywtMTIgMzQxLjAzLC0xMiAzNDEuMDMsLTMyLjg0IDM0MS4wMywtMzIuODQgMzQxLjAzLC0zOC44NCAzMzUuMDMsLTQ0Ljg0IDMyOS4wMywtNDQuODQiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxODQuNTciIHk9Ii0yNC44NyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzMyM2Y0YiI+QXR0cmFjdGlvbiBkZW5zaXR5IGJ5PC90ZXh0Pgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjIzNC45MiIgeT0iLTEwLjM3IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMzIzZjRiIj5zZWN0b3I8L3RleHQ+CjwvZz4KPCEtLSBuMyAtLT4KPGcgaWQ9Im5vZGU0IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMzwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik00NzEuMDcsLTQ0Ljg0QzQ3MS4wNywtNDQuODQgMzc2LjI5LC00NC44NCAzNzYuMjksLTQ0Ljg0IDM3MC4yOSwtNDQuODQgMzY0LjI5LC0zOC44NCAzNjQuMjksLTMyLjg0IDM2NC4yOSwtMzIuODQgMzY0LjI5LC0xMiAzNjQuMjksLTEyIDM2NC4yOSwtNiAzNzAuMjksMCAzNzYuMjksMCAzNzYuMjksMCA0NzEuMDcsMCA0NzEuMDcsMCA0NzcuMDcsMCA0ODMuMDcsLTYgNDgzLjA3LC0xMiA0ODMuMDcsLTEyIDQ4My4wNywtMzIuODQgNDgzLjA3LC0zMi44NCA0ODMuMDcsLTM4Ljg0IDQ3Ny4wNywtNDQuODQgNDcxLjA3LC00NC44NCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjM4Ny4wMyIgeT0iLTI0Ljg3IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5GdW5jdGlvbmFsPC90ZXh0Pgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjM3Ni41MyIgeT0iLTEwLjM3IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5jaGFyYWN0ZXJpc3RpYzwvdGV4dD4KPC9nPgo8L2c+Cjwvc3ZnPgo=",
  "figures/overview/uukg.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSIxNjU3Igogdmlld0JveD0iMC4wMCAwLjAwIDQwNy4wMCAzNDYuMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgo8ZyBpZD0iZ3JhcGgwIiBjbGFzcz0iZ3JhcGgiIHRyYW5zZm9ybT0ic2NhbGUoMSAxKSByb3RhdGUoMCkgdHJhbnNsYXRlKDE0LjQgMzMxLjIpIj4KPHRpdGxlPk92ZXJ2aWV3PC90aXRsZT4KPHBvbHlnb24gZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBwb2ludHM9Ii0xNC40LDE0LjQgLTE0LjQsLTMzMS4yIDM5Mi4zNCwtMzMxLjIgMzkyLjM0LDE0LjQgLTE0LjQsMTQuNCIvPgo8IS0tIG4wJiM0NTsmZ3Q7bjEgLS0+CjxnIGlkPSJlZGdlMSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNNDAuMjcsLTE1NC40M0M0OC4zMiwtMTY5LjE4IDYxLjU1LC0xODkuMjcgNzguNzMsLTIwMSA5NC45OSwtMjEyLjA5IDIxMy41NywtMjM5Ljk4IDI3NC43OCwtMjUzLjg3Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjI3NC4wMSwtMjU2LjMyIDI4MS42OSwtMjU1LjQ0IDI3NS4xMywtMjUxLjMzIDI3NC4wMSwtMjU2LjMyIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iODguOTYiIHk9Ii0yNDQuMTYiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoFBPSSBMb2NhdGVzIGF0IEFyZWHCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAmIzQ1OyZndDtuMiAtLT4KPGcgaWQ9ImVkZ2UyIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24yPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik01Ny41OCwtMTQ3LjY2QzY0LjM3LC0xNTAuMzYgNzEuNzQsLTE1My4wMiA3OC43MywtMTU1IDE0MC4xNiwtMTcyLjQgMjEyLjk5LC0xODMuNDQgMjYwLjUzLC0xODkuNDIiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMjYwLjEzLC0xOTEuOTQgMjY3LjY5LC0xOTAuMyAyNjAuNzYsLTE4Ni44NyAyNjAuMTMsLTE5MS45NCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9Ijc4LjczIiB5PSItMTg3LjIyIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBQT0kgQmVsb25ncyB0byBCb3JvdWdowqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjMgLS0+CjxnIGlkPSJlZGdlMyIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMzwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNNTcuOTQsLTEzNkMxMDAuNjgsLTEzNiAxODUuOTcsLTEzNiAyNDUuNywtMTM2Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjI0NS42NiwtMTM4LjU2IDI1Mi45NiwtMTM2IDI0NS42NiwtMTMzLjQ1IDI0NS42NiwtMTM4LjU2Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iODIuNTgiIHk9Ii0xMzguMyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgUE9JIEhhcyBQT0kgQ2F0ZWdvcnnCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAmIzQ1OyZndDtuNSAtLT4KPGcgaWQ9ImVkZ2U2IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O241PC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHN0cm9rZS1kYXNoYXJyYXk9IjUsMiIgZD0iTTU3LjU5LC0xMjQuNDhDNjQuMzgsLTEyMS44IDcxLjc1LC0xMTkuMTcgNzguNzMsLTExNy4yIDEzOC43MSwtMTAwLjMgMjA5LjUxLC04OS4yOSAyNTcuMDcsLTgzLjEzIi8+Cjxwb2x5Z29uIGZpbGw9IiM2OTc0ODAiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjI1Ny4zMywtODUuNjggMjY0LjI1LC04Mi4yMiAyNTYuNjksLTgwLjYxIDI1Ny4zMywtODUuNjgiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI4NS43OCIgeT0iLTExOS41IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMzZTQ5NTQiPsKgwqBuYW1lIChzb3VyY2UgcmVjb3JkKcKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O242IC0tPgo8ZyBpZD0iZWRnZTciIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjY8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgc3Ryb2tlLWRhc2hhcnJheT0iNSwyIiBkPSJNMzkuNDcsLTExNy41MUM0Ny4yNywtMTAxLjkyIDYwLjU2LC04MC4yOSA3OC43MywtNjguMiAxMjUuNTcsLTM3LjA1IDE4OC4zOSwtMjQuODQgMjM2LjkxLC0yMC4yMyIvPgo8cG9seWdvbiBmaWxsPSIjNjk3NDgwIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIyMzcuMDMsLTIyLjc5IDI0NC4wOCwtMTkuNjEgMjM2LjU4LC0xNy42OSAyMzcuMDMsLTIyLjc5Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iODEuOTMiIHk9Ii03MC41IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMzZTQ5NTQiPsKgwqBjb29yZGluYXRlcyAoR2VvIGRhdGEpwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4xJiM0NTsmZ3Q7bjEgLS0+CjxnIGlkPSJlZGdlNSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjEmIzQ1OyZndDtuMTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMjg0LjQ5LC0yODAuNTVDMjc3LjgyLC0yOTIuMDUgMjg3LjA0LC0zMDMgMzEyLjEzLC0zMDMgMzMwLjk1LC0zMDMgMzQwLjg0LC0yOTYuODQgMzQxLjc5LC0yODguOTEiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMzQ0LjM3LC0yODguNzIgMzQwLjE4LC0yODIuMjMgMzM5LjQxLC0yODkuOTMgMzQ0LjM3LC0yODguNzIiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyNTMuMzMiIHk9Ii0zMDUuMyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgQXJlYSBOZWFyYnkgQXJlYcKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuNCYjNDU7Jmd0O24xIC0tPgo8ZyBpZD0iZWRnZTQiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm40JiM0NTsmZ3Q7bjE8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTYxLjMsLTI2OS4xNEMxMTIuOTgsLTI2Ny42NyAyMTguNzMsLTI2NC42NCAyNzQuNjMsLTI2My4wNCIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIyNzQuNTMsLTI2NS42IDI4MS43NiwtMjYyLjg0IDI3NC4zOSwtMjYwLjQ5IDI3NC41MywtMjY1LjYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI4NS4xMiIgeT0iLTI3MC43NyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgUm9hZCBMb2NhdGVzIGF0IEFyZWHCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAgLS0+CjxnIGlkPSJub2RlMSIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjA8L3RpdGxlPgo8cGF0aCBmaWxsPSIjY2JlM2U5IiBzdHJva2U9IiMzMTVhNjgiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNNDUuMzcsLTE1NEM0NS4zNywtMTU0IDE1LjM3LC0xNTQgMTUuMzcsLTE1NCA5LjM3LC0xNTQgMy4zNywtMTQ4IDMuMzcsLTE0MiAzLjM3LC0xNDIgMy4zNywtMTMwIDMuMzcsLTEzMCAzLjM3LC0xMjQgOS4zNywtMTE4IDE1LjM3LC0xMTggMTUuMzcsLTExOCA0NS4zNywtMTE4IDQ1LjM3LC0xMTggNTEuMzcsLTExOCA1Ny4zNywtMTI0IDU3LjM3LC0xMzAgNTcuMzcsLTEzMCA1Ny4zNywtMTQyIDU3LjM3LC0xNDIgNTcuMzcsLTE0OCA1MS4zNywtMTU0IDQ1LjM3LC0xNTQiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxNy44OCIgeT0iLTEzMi42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE2M2M0OCI+UE9JPC90ZXh0Pgo8L2c+CjwhLS0gbjEgLS0+CjxnIGlkPSJub2RlMiIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjE8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMzI4LjQ5LC0yODBDMzI4LjQ5LC0yODAgMjk1Ljc3LC0yODAgMjk1Ljc3LC0yODAgMjg5Ljc3LC0yODAgMjgzLjc3LC0yNzQgMjgzLjc3LC0yNjggMjgzLjc3LC0yNjggMjgzLjc3LC0yNTYgMjgzLjc3LC0yNTYgMjgzLjc3LC0yNTAgMjg5Ljc3LC0yNDQgMjk1Ljc3LC0yNDQgMjk1Ljc3LC0yNDQgMzI4LjQ5LC0yNDQgMzI4LjQ5LC0yNDQgMzM0LjQ5LC0yNDQgMzQwLjQ5LC0yNTAgMzQwLjQ5LC0yNTYgMzQwLjQ5LC0yNTYgMzQwLjQ5LC0yNjggMzQwLjQ5LC0yNjggMzQwLjQ5LC0yNzQgMzM0LjQ5LC0yODAgMzI4LjQ5LC0yODAiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyOTYuMDEiIHk9Ii0yNTguNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPkFyZWE8L3RleHQ+CjwvZz4KPCEtLSBuMiAtLT4KPGcgaWQ9Im5vZGUzIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMjwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0zNDIuNTcsLTIxM0MzNDIuNTcsLTIxMyAyODEuNjksLTIxMyAyODEuNjksLTIxMyAyNzUuNjksLTIxMyAyNjkuNjksLTIwNyAyNjkuNjksLTIwMSAyNjkuNjksLTIwMSAyNjkuNjksLTE4OSAyNjkuNjksLTE4OSAyNjkuNjksLTE4MyAyNzUuNjksLTE3NyAyODEuNjksLTE3NyAyODEuNjksLTE3NyAzNDIuNTcsLTE3NyAzNDIuNTcsLTE3NyAzNDguNTcsLTE3NyAzNTQuNTcsLTE4MyAzNTQuNTcsLTE4OSAzNTQuNTcsLTE4OSAzNTQuNTcsLTIwMSAzNTQuNTcsLTIwMSAzNTQuNTcsLTIwNyAzNDguNTcsLTIxMyAzNDIuNTcsLTIxMyIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjI4MS45MyIgeT0iLTE5MS42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+Qm9yb3VnaDwvdGV4dD4KPC9nPgo8IS0tIG4zIC0tPgo8ZyBpZD0ibm9kZTQiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4zPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTM1Ny4wOSwtMTU0QzM1Ny4wOSwtMTU0IDI2Ny4xNiwtMTU0IDI2Ny4xNiwtMTU0IDI2MS4xNiwtMTU0IDI1NS4xNiwtMTQ4IDI1NS4xNiwtMTQyIDI1NS4xNiwtMTQyIDI1NS4xNiwtMTMwIDI1NS4xNiwtMTMwIDI1NS4xNiwtMTI0IDI2MS4xNiwtMTE4IDI2Ny4xNiwtMTE4IDI2Ny4xNiwtMTE4IDM1Ny4wOSwtMTE4IDM1Ny4wOSwtMTE4IDM2My4wOSwtMTE4IDM2OS4wOSwtMTI0IDM2OS4wOSwtMTMwIDM2OS4wOSwtMTMwIDM2OS4wOSwtMTQyIDM2OS4wOSwtMTQyIDM2OS4wOSwtMTQ4IDM2My4wOSwtMTU0IDM1Ny4wOSwtMTU0Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjY3LjQiIHk9Ii0xMzIuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPlBPSSBjYXRlZ29yeTwvdGV4dD4KPC9nPgo8IS0tIG40IC0tPgo8ZyBpZD0ibm9kZTUiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm40PC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTQ4LjczLC0yODhDNDguNzMsLTI4OCAxMiwtMjg4IDEyLC0yODggNiwtMjg4IDAsLTI4MiAwLC0yNzYgMCwtMjc2IDAsLTI2NCAwLC0yNjQgMCwtMjU4IDYsLTI1MiAxMiwtMjUyIDEyLC0yNTIgNDguNzMsLTI1MiA0OC43MywtMjUyIDU0LjczLC0yNTIgNjAuNzMsLTI1OCA2MC43MywtMjY0IDYwLjczLC0yNjQgNjAuNzMsLTI3NiA2MC43MywtMjc2IDYwLjczLC0yODIgNTQuNzMsLTI4OCA0OC43MywtMjg4Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTIuMjQiIHk9Ii0yNjYuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPlJvYWQ8L3RleHQ+CjwvZz4KPCEtLSBuNSAtLT4KPGcgaWQ9Im5vZGU2IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uNTwvdGl0bGU+CjxwYXRoIGZpbGw9IiNmMGYxZjMiIHN0cm9rZT0iIzc3ODI4YyIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0zNDUuODEsLTk1QzM0NS44MSwtOTUgMjc4LjQ1LC05NSAyNzguNDUsLTk1IDI3Mi40NSwtOTUgMjY2LjQ1LC04OSAyNjYuNDUsLTgzIDI2Ni40NSwtODMgMjY2LjQ1LC03MSAyNjYuNDUsLTcxIDI2Ni40NSwtNjUgMjcyLjQ1LC01OSAyNzguNDUsLTU5IDI3OC40NSwtNTkgMzQ1LjgxLC01OSAzNDUuODEsLTU5IDM1MS44MSwtNTkgMzU3LjgxLC02NSAzNTcuODEsLTcxIDM1Ny44MSwtNzEgMzU3LjgxLC04MyAzNTcuODEsLTgzIDM1Ny44MSwtODkgMzUxLjgxLC05NSAzNDUuODEsLTk1Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjc4LjY5IiB5PSItNzMuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMzMjNmNGIiPlBPSSBuYW1lPC90ZXh0Pgo8L2c+CjwhLS0gbjYgLS0+CjxnIGlkPSJub2RlNyIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjY8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZjBmMWYzIiBzdHJva2U9IiM3NzgyOGMiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMzY1Ljk0LC0zNkMzNjUuOTQsLTM2IDI1OC4zMSwtMzYgMjU4LjMxLC0zNiAyNTIuMzEsLTM2IDI0Ni4zMSwtMzAgMjQ2LjMxLC0yNCAyNDYuMzEsLTI0IDI0Ni4zMSwtMTIgMjQ2LjMxLC0xMiAyNDYuMzEsLTYgMjUyLjMxLDAgMjU4LjMxLDAgMjU4LjMxLDAgMzY1Ljk0LDAgMzY1Ljk0LDAgMzcxLjk0LDAgMzc3Ljk0LC02IDM3Ny45NCwtMTIgMzc3Ljk0LC0xMiAzNzcuOTQsLTI0IDM3Ny45NCwtMjQgMzc3Ljk0LC0zMCAzNzEuOTQsLTM2IDM2NS45NCwtMzYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyNTguNTUiIHk9Ii0xNC42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzMyM2Y0YiI+Q29vcmRpbmF0ZSBwYWlyPC90ZXh0Pgo8L2c+CjwvZz4KPC9zdmc+Cg==",
  "figures/overview/maritime-element-knowledge-graph.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSI4NDEiCiB2aWV3Qm94PSIwLjAwIDAuMDAgNTQ3LjAwIDIzNi4wMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CjxnIGlkPSJncmFwaDAiIGNsYXNzPSJncmFwaCIgdHJhbnNmb3JtPSJzY2FsZSgxIDEpIHJvdGF0ZSgwKSB0cmFuc2xhdGUoMTQuNCAyMjIpIj4KPHRpdGxlPk92ZXJ2aWV3PC90aXRsZT4KPHBvbHlnb24gZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBwb2ludHM9Ii0xNC40LDE0LjQgLTE0LjQsLTIyMiA1MzIuNzcsLTIyMiA1MzIuNzcsMTQuNCAtMTQuNCwxNC40Ii8+CjwhLS0gbjAmIzQ1OyZndDtuMSAtLT4KPGcgaWQ9ImVkZ2UxIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24xPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0yODcuMzUsLTE4NC4xN0MyNjEuNzUsLTE3OS42NiAyMjcuMzUsLTE3MC43NyAyMDEuNDUsLTE1My42IDE5MS45NSwtMTQ3LjMgMTgzLjYyLC0xMzcuOTkgMTc3LjA5LC0xMjkuMTkiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMTc5LjMyLC0xMjcuOTEgMTczLjA0LC0xMjMuNCAxNzUuMTQsLTEzMC44NSAxNzkuMzIsLTEyNy45MSIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjIwMS40NSIgeT0iLTE0Mi4xIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBNb29yIGF0wqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjIgLS0+CjxnIGlkPSJlZGdlMiIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMjwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMjkzLjk4LC0xNzEuMjZDMjg3LjY0LC0xNjYuMjcgMjgxLjU1LC0xNjAuMzMgMjc3LjIyLC0xNTMuNiAyNzIuODksLTE0Ni44OCAyNzAuMjIsLTEzOC42OCAyNjguNTgsLTEzMC45NCIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIyNzEuMTIsLTEzMC42NSAyNjcuMzgsLTEyMy44OCAyNjYuMDksLTEzMS41MSAyNzEuMTIsLTEzMC42NSIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjI3Ny4yMiIgeT0iLTE0Mi4xIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBBbmNob3IgYXTCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAmIzQ1OyZndDtuMyAtLT4KPGcgaWQ9ImVkZ2UzIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24zPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0zMzguOTksLTE3MS4zNkMzNDMuNzQsLTE2NS44NyAzNDguOCwtMTU5LjY1IDM1MywtMTUzLjYgMzU4LjIyLC0xNDYuMDggMzYzLjI2LC0xMzcuNDcgMzY3LjU1LC0xMjkuNTkiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMzY5LjU5LC0xMzEuMTkgMzcwLjc2LC0xMjMuNTQgMzY1LjA4LC0xMjguOCAzNjkuNTksLTEzMS4xOSIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjM2MS4yNCIgeT0iLTE0Mi4xIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBTYWlswqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjQgLS0+CjxnIGlkPSJlZGdlNCIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuNDwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBzdHJva2UtZGFzaGFycmF5PSI1LDIiIGQ9Ik0zNTguNywtMTc2LjkyQzM3NS4xMSwtMTcwLjkyIDM5NC41NCwtMTYyLjkxIDQxMSwtMTUzLjYgNDIzLjg3LC0xNDYuMzIgNDM3LjAzLC0xMzYuNzIgNDQ4LjA1LC0xMjcuOTYiLz4KPHBvbHlnb24gZmlsbD0iIzY5NzQ4MCIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iNDQ5LjU2LC0xMzAuMDMgNDUzLjYyLC0xMjMuNDUgNDQ2LjM0LC0xMjYuMDYgNDQ5LjU2LC0xMzAuMDMiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI0MzEuNDMiIHk9Ii0xNDIuMSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjM2U0OTU0Ij7CoMKgaWRlbnRpZmllZCBiecKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMSYjNDU7Jmd0O241IC0tPgo8ZyBpZD0iZWRnZTUiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4xJiM0NTsmZ3Q7bjU8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTEzMC4yNSwtOTkuNzRDMTA1Ljg2LC05NS45MSA3Mi42NiwtODcuMjYgNTAuMjUsLTY3LjggNDMuMzEsLTYxLjc3IDM4LjI3LC01My4yMSAzNC43LC00NC45NCIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIzNy4xLC00NC4wNiAzMi4xMSwtMzguMTUgMzIuMzMsLTQ1Ljg4IDM3LjEsLTQ0LjA2Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNTAuMjUiIHk9Ii01Ni4zIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBQb3J0X1N1YmplY3Rpb27CoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjEmIzQ1OyZndDtuNiAtLT4KPGcgaWQ9ImVkZ2U2IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMSYjNDU7Jmd0O242PC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0xNjIsLTg1LjQ0QzE2MiwtNzMuODYgMTYyLC01OC40MyAxNjIsLTQ1LjM2Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjE2NC41NiwtNDUuMzcgMTYyLC0zOC4wNyAxNTkuNDUsLTQ1LjM3IDE2NC41NiwtNDUuMzciLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxNjIiIHk9Ii01Ni4zIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBVc2FnZcKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMSYjNDU7Jmd0O243IC0tPgo8ZyBpZD0iZWRnZTciIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4xJiM0NTsmZ3Q7bjc8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTE5My42NiwtODcuMDlDMjA0LjIyLC04MS40NCAyMTUuODYsLTc0Ljc0IDIyNiwtNjcuOCAyMzcuMjEsLTYwLjEzIDI0OC44LC01MC43MiAyNTguNjUsLTQyLjIxIi8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjI2MC4wNywtNDQuMzcgMjYzLjg3LC0zNy42NCAyNTYuNywtNDAuNTMgMjYwLjA3LC00NC4zNyIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjI0NC4zNSIgeT0iLTU2LjMiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoEJlcnRoZWTCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAgLS0+CjxnIGlkPSJub2RlMSIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjA8L3RpdGxlPgo8cGF0aCBmaWxsPSIjY2JlM2U5IiBzdHJva2U9IiMzMTVhNjgiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMzQ2LjIyLC0yMDcuNkMzNDYuMjIsLTIwNy42IDI5OS43OCwtMjA3LjYgMjk5Ljc4LC0yMDcuNiAyOTMuNzgsLTIwNy42IDI4Ny43OCwtMjAxLjYgMjg3Ljc4LC0xOTUuNiAyODcuNzgsLTE5NS42IDI4Ny43OCwtMTgzLjYgMjg3Ljc4LC0xODMuNiAyODcuNzgsLTE3Ny42IDI5My43OCwtMTcxLjYgMjk5Ljc4LC0xNzEuNiAyOTkuNzgsLTE3MS42IDM0Ni4yMiwtMTcxLjYgMzQ2LjIyLC0xNzEuNiAzNTIuMjIsLTE3MS42IDM1OC4yMiwtMTc3LjYgMzU4LjIyLC0xODMuNiAzNTguMjIsLTE4My42IDM1OC4yMiwtMTk1LjYgMzU4LjIyLC0xOTUuNiAzNTguMjIsLTIwMS42IDM1Mi4yMiwtMjA3LjYgMzQ2LjIyLC0yMDcuNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjMwMC4wMiIgeT0iLTE4Ni4yNSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE2M2M0OCI+VmVzc2VsPC90ZXh0Pgo8L2c+CjwhLS0gbjEgLS0+CjxnIGlkPSJub2RlMiIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjE8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMTgxLjE3LC0xMjEuOEMxODEuMTcsLTEyMS44IDE0Mi44MywtMTIxLjggMTQyLjgzLC0xMjEuOCAxMzYuODMsLTEyMS44IDEzMC44MywtMTE1LjggMTMwLjgzLC0xMDkuOCAxMzAuODMsLTEwOS44IDEzMC44MywtOTcuOCAxMzAuODMsLTk3LjggMTMwLjgzLC05MS44IDEzNi44MywtODUuOCAxNDIuODMsLTg1LjggMTQyLjgzLC04NS44IDE4MS4xNywtODUuOCAxODEuMTcsLTg1LjggMTg3LjE3LC04NS44IDE5My4xNywtOTEuOCAxOTMuMTcsLTk3LjggMTkzLjE3LC05Ny44IDE5My4xNywtMTA5LjggMTkzLjE3LC0xMDkuOCAxOTMuMTcsLTExNS44IDE4Ny4xNywtMTIxLjggMTgxLjE3LC0xMjEuOCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjE0My4wNyIgeT0iLTEwMC40NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+QmVydGg8L3RleHQ+CjwvZz4KPCEtLSBuMiAtLT4KPGcgaWQ9Im5vZGUzIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMjwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0zMDQuMTEsLTEyMS44QzMwNC4xMSwtMTIxLjggMjI3Ljg5LC0xMjEuOCAyMjcuODksLTEyMS44IDIyMS44OSwtMTIxLjggMjE1Ljg5LC0xMTUuOCAyMTUuODksLTEwOS44IDIxNS44OSwtMTA5LjggMjE1Ljg5LC05Ny44IDIxNS44OSwtOTcuOCAyMTUuODksLTkxLjggMjIxLjg5LC04NS44IDIyNy44OSwtODUuOCAyMjcuODksLTg1LjggMzA0LjExLC04NS44IDMwNC4xMSwtODUuOCAzMTAuMTEsLTg1LjggMzE2LjExLC05MS44IDMxNi4xMSwtOTcuOCAzMTYuMTEsLTk3LjggMzE2LjExLC0xMDkuOCAzMTYuMTEsLTEwOS44IDMxNi4xMSwtMTE1LjggMzEwLjExLC0xMjEuOCAzMDQuMTEsLTEyMS44Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjI4LjEzIiB5PSItMTAwLjQ1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5BbmNob3JhZ2U8L3RleHQ+CjwvZz4KPCEtLSBuMyAtLT4KPGcgaWQ9Im5vZGU0IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMzwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik00MDguODQsLTEyMS44QzQwOC44NCwtMTIxLjggMzUxLjE2LC0xMjEuOCAzNTEuMTYsLTEyMS44IDM0NS4xNiwtMTIxLjggMzM5LjE2LC0xMTUuOCAzMzkuMTYsLTEwOS44IDMzOS4xNiwtMTA5LjggMzM5LjE2LC05Ny44IDMzOS4xNiwtOTcuOCAzMzkuMTYsLTkxLjggMzQ1LjE2LC04NS44IDM1MS4xNiwtODUuOCAzNTEuMTYsLTg1LjggNDA4Ljg0LC04NS44IDQwOC44NCwtODUuOCA0MTQuODQsLTg1LjggNDIwLjg0LC05MS44IDQyMC44NCwtOTcuOCA0MjAuODQsLTk3LjggNDIwLjg0LC0xMDkuOCA0MjAuODQsLTEwOS44IDQyMC44NCwtMTE1LjggNDE0Ljg0LC0xMjEuOCA0MDguODQsLTEyMS44Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMzUxLjQiIHk9Ii0xMDAuNDUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPkNoYW5uZWw8L3RleHQ+CjwvZz4KPCEtLSBuNCAtLT4KPGcgaWQ9Im5vZGU1IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uNDwvdGl0bGU+CjxwYXRoIGZpbGw9IiNmMGYxZjMiIHN0cm9rZT0iIzc3ODI4YyIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik00OTQuMTcsLTEyMS44QzQ5NC4xNywtMTIxLjggNDU1LjgzLC0xMjEuOCA0NTUuODMsLTEyMS44IDQ0OS44MywtMTIxLjggNDQzLjgzLC0xMTUuOCA0NDMuODMsLTEwOS44IDQ0My44MywtMTA5LjggNDQzLjgzLC05Ny44IDQ0My44MywtOTcuOCA0NDMuODMsLTkxLjggNDQ5LjgzLC04NS44IDQ1NS44MywtODUuOCA0NTUuODMsLTg1LjggNDk0LjE3LC04NS44IDQ5NC4xNywtODUuOCA1MDAuMTcsLTg1LjggNTA2LjE3LC05MS44IDUwNi4xNywtOTcuOCA1MDYuMTcsLTk3LjggNTA2LjE3LC0xMDkuOCA1MDYuMTcsLTEwOS44IDUwNi4xNywtMTE1LjggNTAwLjE3LC0xMjEuOCA0OTQuMTcsLTEyMS44Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNDU2LjA3IiB5PSItMTAwLjQ1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMzIzZjRiIj5NTVNJPC90ZXh0Pgo8L2c+CjwhLS0gbjUgLS0+CjxnIGlkPSJub2RlNiIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjU8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNNDIsLTM2QzQyLC0zNiAxMiwtMzYgMTIsLTM2IDYsLTM2IDAsLTMwIDAsLTI0IDAsLTI0IDAsLTEyIDAsLTEyIDAsLTYgNiwwIDEyLDAgMTIsMCA0MiwwIDQyLDAgNDgsMCA1NCwtNiA1NCwtMTIgNTQsLTEyIDU0LC0yNCA1NCwtMjQgNTQsLTMwIDQ4LC0zNiA0MiwtMzYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMi41IiB5PSItMTQuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPlBvcnQ8L3RleHQ+CjwvZz4KPCEtLSBuNiAtLT4KPGcgaWQ9Im5vZGU3IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uNjwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0yMDQuMTQsLTM2QzIwNC4xNCwtMzYgMTE5Ljg2LC0zNiAxMTkuODYsLTM2IDExMy44NiwtMzYgMTA3Ljg2LC0zMCAxMDcuODYsLTI0IDEwNy44NiwtMjQgMTA3Ljg2LC0xMiAxMDcuODYsLTEyIDEwNy44NiwtNiAxMTMuODYsMCAxMTkuODYsMCAxMTkuODYsMCAyMDQuMTQsMCAyMDQuMTQsMCAyMTAuMTQsMCAyMTYuMTQsLTYgMjE2LjE0LC0xMiAyMTYuMTQsLTEyIDIxNi4xNCwtMjQgMjE2LjE0LC0yNCAyMTYuMTQsLTMwIDIxMC4xNCwtMzYgMjA0LjE0LC0zNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjEyMC4xIiB5PSItMTQuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPkJlcnRoIHVzYWdlPC90ZXh0Pgo8L2c+CjwhLS0gbjcgLS0+CjxnIGlkPSJub2RlOCIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjc8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMzE2Ljg3LC0zNkMzMTYuODcsLTM2IDI1MS4xMywtMzYgMjUxLjEzLC0zNiAyNDUuMTMsLTM2IDIzOS4xMywtMzAgMjM5LjEzLC0yNCAyMzkuMTMsLTI0IDIzOS4xMywtMTIgMjM5LjEzLC0xMiAyMzkuMTMsLTYgMjQ1LjEzLDAgMjUxLjEzLDAgMjUxLjEzLDAgMzE2Ljg3LDAgMzE2Ljg3LDAgMzIyLjg3LDAgMzI4Ljg3LC02IDMyOC44NywtMTIgMzI4Ljg3LC0xMiAzMjguODcsLTI0IDMyOC44NywtMjQgMzI4Ljg3LC0zMCAzMjIuODcsLTM2IDMxNi44NywtMzYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyNTEuMzciIHk9Ii0xNC42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+U2hpcCB0eXBlPC90ZXh0Pgo8L2c+CjwvZz4KPC9zdmc+Cg==",
  "figures/overview/scenekg.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSIxOTAzIgogdmlld0JveD0iMC4wMCAwLjAwIDQxOC4wMCA0MDguMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgo8ZyBpZD0iZ3JhcGgwIiBjbGFzcz0iZ3JhcGgiIHRyYW5zZm9ybT0ic2NhbGUoMSAxKSByb3RhdGUoMCkgdHJhbnNsYXRlKDE0LjQgMzkzLjYpIj4KPHRpdGxlPk92ZXJ2aWV3PC90aXRsZT4KPHBvbHlnb24gZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBwb2ludHM9Ii0xNC40LDE0LjQgLTE0LjQsLTM5My42IDQwMy44NCwtMzkzLjYgNDAzLjg0LDE0LjQgLTE0LjQsMTQuNCIvPgo8IS0tIG4wJiM0NTsmZ3Q7bjAgLS0+CjxnIGlkPSJlZGdlMSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMDwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMjQyLjE2LC0zNjkuMTZDMjU1LjA2LC0zNjguNjcgMjY0Ljc5LC0zNjYuMDIgMjY0Ljc5LC0zNjEuMiAyNjQuNzksLTM1Ny41OSAyNTkuMzIsLTM1NS4xOSAyNTEuMTQsLTM1NC4wMSIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIyNTEuMzcsLTM1MS40NyAyNDMuODgsLTM1My4zOSAyNTAuOTMsLTM1Ni41NiAyNTEuMzcsLTM1MS40NyIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjI2NC43OSIgeT0iLTM1Ni42IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBjb250YWlucyBzdWImIzQ1O3NjZW5lwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjEgLS0+CjxnIGlkPSJlZGdlMiIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMTQyLjgzLC0zNDUuNDdDMTMwLjM2LC0zNDAuMzIgMTE3LjU2LC0zMzMuNjUgMTA3LjA5LC0zMjUuMiA5OC45OSwtMzE4LjY4IDkyLjA1LC0zMDkuNyA4Ni42MSwtMzAxLjIyIi8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9Ijg4LjksLTMwMC4wNyA4Mi45NCwtMjk1LjE0IDg0LjUzLC0zMDIuNzEgODguOSwtMzAwLjA3Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTA3LjA5IiB5PSItMzEzLjciIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoGNvbnRhaW5zwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjIgLS0+CjxnIGlkPSJlZGdlMyIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMjwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMTk0LjM4LC0zNDIuODFDMTk2LjQ5LC0zMTUuOSAxOTcuMjQsLTI2My4zMyAxNzYuNDgsLTIyNS42IDE3NC4xNiwtMjIxLjM4IDE3MS4xMSwtMjE3LjQ4IDE2Ny42OSwtMjEzLjkyIi8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjE2OS41OSwtMjEyLjIgMTYyLjUxLC0yMDkuMDkgMTY2LjEsLTIxNS45NCAxNjkuNTksLTIxMi4yIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTk0LjM1IiB5PSItMjcwLjgiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoGNvbnRhaW5zwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjMgLS0+CjxnIGlkPSJlZGdlNCIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMzwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBzdHJva2UtZGFzaGFycmF5PSI1LDIiIGQ9Ik0yMjEuNjIsLTM0Mi42M0MyNDIuOTMsLTMyOS43OCAyNzIsLTMxMi4yNiAyOTQuODgsLTI5OC40NyIvPgo8cG9seWdvbiBmaWxsPSIjNjk3NDgwIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIyOTUuOTcsLTMwMC43OSAzMDAuOSwtMjk0LjgzIDI5My4zMywtMjk2LjQyIDI5NS45NywtMzAwLjc5Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjcwLjMiIHk9Ii0zMTMuNyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjM2U0OTU0Ij7CoMKgc2NlbmUgdHlwZcKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMSYjNDU7Jmd0O24yIC0tPgo8ZyBpZD0iZWRnZTUiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4xJiM0NTsmZ3Q7bjI8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTczLjYyLC0yNTYuOTRDNzQuNDQsLTI0Ny4wNSA3Ni43NywtMjM0Ljg1IDgyLjc5LC0yMjUuNiA4NS42NCwtMjIxLjI0IDg5LjIzLC0yMTcuMjcgOTMuMTksLTIxMy43Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9Ijk0LjcyLC0yMTUuNzUgOTguNzgsLTIwOS4xNyA5MS41LC0yMTEuNzggOTQuNzIsLTIxNS43NSIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjgyLjc5IiB5PSItMjI3LjkiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoGlzIGRldGFpbGVkIGJ5wqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4yJiM0NTsmZ3Q7bjQgLS0+CjxnIGlkPSJlZGdlNiIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjImIzQ1OyZndDtuNDwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMTMzLjQ4LC0xNzEuMjRDMTMzLjQ4LC0xNTkuNjYgMTMzLjQ4LC0xNDQuMjMgMTMzLjQ4LC0xMzEuMTYiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMTM2LjAzLC0xMzEuMTcgMTMzLjQ4LC0xMjMuODcgMTMwLjkyLC0xMzEuMTcgMTM2LjAzLC0xMzEuMTciLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMzMuNDgiIHk9Ii0xNDIuMSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgY29udGFpbnMgYSBzZXF1ZW5jZSBvZsKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuNCYjNDU7Jmd0O241IC0tPgo8ZyBpZD0iZWRnZTciIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm40JiM0NTsmZ3Q7bjU8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTEzMy40OCwtODUuNDRDMTMzLjQ4LC03My44NiAxMzMuNDgsLTU4LjQzIDEzMy40OCwtNDUuMzYiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMTM2LjAzLC00NS4zNyAxMzMuNDgsLTM4LjA3IDEzMC45MiwtNDUuMzcgMTM2LjAzLC00NS4zNyIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjEzMy40OCIgeT0iLTU2LjMiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoGFzc29jaWF0ZWQgd2l0aMKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCAtLT4KPGcgaWQ9Im5vZGUxIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMDwvdGl0bGU+CjxwYXRoIGZpbGw9IiNjYmUzZTkiIHN0cm9rZT0iIzMxNWE2OCIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0yMjkuNzksLTM3OS4yQzIyOS43OSwtMzc5LjIgMTU1LjE3LC0zNzkuMiAxNTUuMTcsLTM3OS4yIDE0OS4xNywtMzc5LjIgMTQzLjE3LC0zNzMuMiAxNDMuMTcsLTM2Ny4yIDE0My4xNywtMzY3LjIgMTQzLjE3LC0zNTUuMiAxNDMuMTcsLTM1NS4yIDE0My4xNywtMzQ5LjIgMTQ5LjE3LC0zNDMuMiAxNTUuMTcsLTM0My4yIDE1NS4xNywtMzQzLjIgMjI5Ljc5LC0zNDMuMiAyMjkuNzksLTM0My4yIDIzNS43OSwtMzQzLjIgMjQxLjc5LC0zNDkuMiAyNDEuNzksLTM1NS4yIDI0MS43OSwtMzU1LjIgMjQxLjc5LC0zNjcuMiAyNDEuNzksLTM2Ny4yIDI0MS43OSwtMzczLjIgMjM1Ljc5LC0zNzkuMiAyMjkuNzksLTM3OS4yIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTU1LjQxIiB5PSItMzU3Ljg1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTYzYzQ4Ij5HZW8mIzQ1O3NjZW5lPC90ZXh0Pgo8L2c+CjwhLS0gbjEgLS0+CjxnIGlkPSJub2RlMiIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjE8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMTM0Ljk2LC0yOTMuNEMxMzQuOTYsLTI5My40IDEyLC0yOTMuNCAxMiwtMjkzLjQgNiwtMjkzLjQgMCwtMjg3LjQgMCwtMjgxLjQgMCwtMjgxLjQgMCwtMjY5LjQgMCwtMjY5LjQgMCwtMjYzLjQgNiwtMjU3LjQgMTIsLTI1Ny40IDEyLC0yNTcuNCAxMzQuOTYsLTI1Ny40IDEzNC45NiwtMjU3LjQgMTQwLjk2LC0yNTcuNCAxNDYuOTYsLTI2My40IDE0Ni45NiwtMjY5LjQgMTQ2Ljk2LC0yNjkuNCAxNDYuOTYsLTI4MS40IDE0Ni45NiwtMjgxLjQgMTQ2Ljk2LC0yODcuNCAxNDAuOTYsLTI5My40IDEzNC45NiwtMjkzLjQiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMi4yNCIgeT0iLTI3Mi4wNSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+R2VvZ3JhcGhpYyBldmVudDwvdGV4dD4KPC9nPgo8IS0tIG4yIC0tPgo8ZyBpZD0ibm9kZTMiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4yPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTIwMy44MywtMjA3LjZDMjAzLjgzLC0yMDcuNiA2My4xMywtMjA3LjYgNjMuMTMsLTIwNy42IDU3LjEzLC0yMDcuNiA1MS4xMywtMjAxLjYgNTEuMTMsLTE5NS42IDUxLjEzLC0xOTUuNiA1MS4xMywtMTgzLjYgNTEuMTMsLTE4My42IDUxLjEzLC0xNzcuNiA1Ny4xMywtMTcxLjYgNjMuMTMsLTE3MS42IDYzLjEzLC0xNzEuNiAyMDMuODMsLTE3MS42IDIwMy44MywtMTcxLjYgMjA5LjgzLC0xNzEuNiAyMTUuODMsLTE3Ny42IDIxNS44MywtMTgzLjYgMjE1LjgzLC0xODMuNiAyMTUuODMsLTE5NS42IDIxNS44MywtMTk1LjYgMjE1LjgzLC0yMDEuNiAyMDkuODMsLTIwNy42IDIwMy44MywtMjA3LjYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI2My4zNyIgeT0iLTE4Ni4yNSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+R2VvZ3JhcGhpYyBwcm9jZXNzPC90ZXh0Pgo8L2c+CjwhLS0gbjMgLS0+CjxnIGlkPSJub2RlNCIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZjBmMWYzIiBzdHJva2U9IiM3NzgyOGMiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMzY3LjE4LC0yOTMuNEMzNjcuMTgsLTI5My40IDI5NS43OCwtMjkzLjQgMjk1Ljc4LC0yOTMuNCAyODkuNzgsLTI5My40IDI4My43OCwtMjg3LjQgMjgzLjc4LC0yODEuNCAyODMuNzgsLTI4MS40IDI4My43OCwtMjY5LjQgMjgzLjc4LC0yNjkuNCAyODMuNzgsLTI2My40IDI4OS43OCwtMjU3LjQgMjk1Ljc4LC0yNTcuNCAyOTUuNzgsLTI1Ny40IDM2Ny4xOCwtMjU3LjQgMzY3LjE4LC0yNTcuNCAzNzMuMTgsLTI1Ny40IDM3OS4xOCwtMjYzLjQgMzc5LjE4LC0yNjkuNCAzNzkuMTgsLTI2OS40IDM3OS4xOCwtMjgxLjQgMzc5LjE4LC0yODEuNCAzNzkuMTgsLTI4Ny40IDM3My4xOCwtMjkzLjQgMzY3LjE4LC0yOTMuNCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjI5Ni4wMiIgeT0iLTI3Mi4wNSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzMyM2Y0YiI+VHlwZSBsYWJlbDwvdGV4dD4KPC9nPgo8IS0tIG40IC0tPgo8ZyBpZD0ibm9kZTUiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm40PC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTE1MS40NSwtMTIxLjhDMTUxLjQ1LC0xMjEuOCAxMTUuNTEsLTEyMS44IDExNS41MSwtMTIxLjggMTA5LjUxLC0xMjEuOCAxMDMuNTEsLTExNS44IDEwMy41MSwtMTA5LjggMTAzLjUxLC0xMDkuOCAxMDMuNTEsLTk3LjggMTAzLjUxLC05Ny44IDEwMy41MSwtOTEuOCAxMDkuNTEsLTg1LjggMTE1LjUxLC04NS44IDExNS41MSwtODUuOCAxNTEuNDUsLTg1LjggMTUxLjQ1LC04NS44IDE1Ny40NSwtODUuOCAxNjMuNDUsLTkxLjggMTYzLjQ1LC05Ny44IDE2My40NSwtOTcuOCAxNjMuNDUsLTEwOS44IDE2My40NSwtMTA5LjggMTYzLjQ1LC0xMTUuOCAxNTcuNDUsLTEyMS44IDE1MS40NSwtMTIxLjgiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMTUuNzUiIHk9Ii0xMDAuNDUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPlN0YXRlPC90ZXh0Pgo8L2c+CjwhLS0gbjUgLS0+CjxnIGlkPSJub2RlNiIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjU8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMTk1LjM1LC0zNkMxOTUuMzUsLTM2IDcxLjYsLTM2IDcxLjYsLTM2IDY1LjYsLTM2IDU5LjYsLTMwIDU5LjYsLTI0IDU5LjYsLTI0IDU5LjYsLTEyIDU5LjYsLTEyIDU5LjYsLTYgNjUuNiwwIDcxLjYsMCA3MS42LDAgMTk1LjM1LDAgMTk1LjM1LDAgMjAxLjM1LDAgMjA3LjM1LC02IDIwNy4zNSwtMTIgMjA3LjM1LC0xMiAyMDcuMzUsLTI0IDIwNy4zNSwtMjQgMjA3LjM1LC0zMCAyMDEuMzUsLTM2IDE5NS4zNSwtMzYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI3MS44NCIgeT0iLTE0LjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5HZW9ncmFwaGljIGVudGl0eTwvdGV4dD4KPC9nPgo8L2c+Cjwvc3ZnPgo=",
  "figures/overview/cascading-disaster-causal-knowledge-graph.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSI5MzkiCiB2aWV3Qm94PSIwLjAwIDAuMDAgNDkwLjAwIDIzNi4wMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CjxnIGlkPSJncmFwaDAiIGNsYXNzPSJncmFwaCIgdHJhbnNmb3JtPSJzY2FsZSgxIDEpIHJvdGF0ZSgwKSB0cmFuc2xhdGUoMTQuNCAyMjIpIj4KPHRpdGxlPk92ZXJ2aWV3PC90aXRsZT4KPHBvbHlnb24gZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBwb2ludHM9Ii0xNC40LDE0LjQgLTE0LjQsLTIyMiA0NzYsLTIyMiA0NzYsMTQuNCAtMTQuNCwxNC40Ii8+CjwhLS0gbjAmIzQ1OyZndDtuMSAtLT4KPGcgaWQ9ImVkZ2UxIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24xPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0xODAuNjEsLTE3MS4yNEMxODAuNjEsLTE1OS42NiAxODAuNjEsLTE0NC4yMyAxODAuNjEsLTEzMS4xNiIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIxODMuMTYsLTEzMS4xNyAxODAuNjEsLTEyMy44NyAxNzguMDUsLTEzMS4xNyAxODMuMTYsLTEzMS4xNyIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjE4MC42MSIgeT0iLTE0Mi4xIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBjYXVzZWQgKGZsb29kIG5hcnJhdGl2ZSnCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjEmIzQ1OyZndDtuMiAtLT4KPGcgaWQ9ImVkZ2UyIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMSYjNDU7Jmd0O24yPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0xMjguODcsLTg1LjNDMTE2Ljc5LC04MC4zNSAxMDQuMjMsLTc0LjQ2IDkzLjE2LC02Ny44IDgxLjMxLC02MC42NiA2OS40NCwtNTEuMTEgNTkuNTgsLTQyLjM0Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjYxLjUsLTQwLjYzIDU0LjM4LC0zNy42MSA1OC4wNiwtNDQuNDEgNjEuNSwtNDAuNjMiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI5My4xNiIgeT0iLTU2LjMiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoG9jY3VycmVkIGluwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4xJiM0NTsmZ3Q7bjMgLS0+CjxnIGlkPSJlZGdlMyIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjEmIzQ1OyZndDtuMzwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBzdHJva2UtZGFzaGFycmF5PSI1LDIiIGQ9Ik0xODAuNjEsLTg1LjQ0QzE4MC42MSwtNzMuODYgMTgwLjYxLC01OC40MyAxODAuNjEsLTQ1LjM2Ii8+Cjxwb2x5Z29uIGZpbGw9IiM2OTc0ODAiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjE4My4xNiwtNDUuMzcgMTgwLjYxLC0zOC4wNyAxNzguMDUsLTQ1LjM3IDE4My4xNiwtNDUuMzciLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxODAuNjEiIHk9Ii01Ni4zIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMzZTQ5NTQiPsKgwqBzdGFydCB0aW1lwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4xJiM0NTsmZ3Q7bjQgLS0+CjxnIGlkPSJlZGdlNCIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjEmIzQ1OyZndDtuNDwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBzdHJva2UtZGFzaGFycmF5PSI1LDIiIGQ9Ik0yMjEuNDksLTg1LjIzQzI1Mi4xNywtNzIuMDUgMjk0LjI5LC01My45NCAzMjYuNzUsLTQwIi8+Cjxwb2x5Z29uIGZpbGw9IiM2OTc0ODAiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjMyNy41LC00Mi40NiAzMzMuMiwtMzcuMjMgMzI1LjQ4LC0zNy43NiAzMjcuNSwtNDIuNDYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyODkuNzgiIHk9Ii01Ni4zIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMzZTQ5NTQiPsKgwqBlbmQgdGltZcKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCAtLT4KPGcgaWQ9Im5vZGUxIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMDwvdGl0bGU+CjxwYXRoIGZpbGw9IiNmOGU4YmYiIHN0cm9rZT0iIzgwNjIzNCIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0yNTAuNTcsLTIwNy42QzI1MC41NywtMjA3LjYgMTEwLjY1LC0yMDcuNiAxMTAuNjUsLTIwNy42IDEwNC42NSwtMjA3LjYgOTguNjUsLTIwMS42IDk4LjY1LC0xOTUuNiA5OC42NSwtMTk1LjYgOTguNjUsLTE4My42IDk4LjY1LC0xODMuNiA5OC42NSwtMTc3LjYgMTA0LjY1LC0xNzEuNiAxMTAuNjUsLTE3MS42IDExMC42NSwtMTcxLjYgMjUwLjU3LC0xNzEuNiAyNTAuNTcsLTE3MS42IDI1Ni41NywtMTcxLjYgMjYyLjU3LC0xNzcuNiAyNjIuNTcsLTE4My42IDI2Mi41NywtMTgzLjYgMjYyLjU3LC0xOTUuNiAyNjIuNTcsLTE5NS42IDI2Mi41NywtMjAxLjYgMjU2LjU3LC0yMDcuNiAyNTAuNTcsLTIwNy42Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTEwLjg5IiB5PSItMTg2LjI1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjNTc0MDFlIj5IZWF2eSByYWluIMK3IGV2ZW50IDI8L3RleHQ+CjwvZz4KPCEtLSBuMSAtLT4KPGcgaWQ9Im5vZGUyIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMTwvdGl0bGU+CjxwYXRoIGZpbGw9IiNmOGU4YmYiIHN0cm9rZT0iIzgwNjIzNCIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0yMzMuNjIsLTEyMS44QzIzMy42MiwtMTIxLjggMTI3LjYsLTEyMS44IDEyNy42LC0xMjEuOCAxMjEuNiwtMTIxLjggMTE1LjYsLTExNS44IDExNS42LC0xMDkuOCAxMTUuNiwtMTA5LjggMTE1LjYsLTk3LjggMTE1LjYsLTk3LjggMTE1LjYsLTkxLjggMTIxLjYsLTg1LjggMTI3LjYsLTg1LjggMTI3LjYsLTg1LjggMjMzLjYyLC04NS44IDIzMy42MiwtODUuOCAyMzkuNjIsLTg1LjggMjQ1LjYyLC05MS44IDI0NS42MiwtOTcuOCAyNDUuNjIsLTk3LjggMjQ1LjYyLC0xMDkuOCAyNDUuNjIsLTEwOS44IDI0NS42MiwtMTE1LjggMjM5LjYyLC0xMjEuOCAyMzMuNjIsLTEyMS44Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTI3Ljg0IiB5PSItMTAwLjQ1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjNTc0MDFlIj5GbG9vZCDCtyBldmVudCAxPC90ZXh0Pgo8L2c+CjwhLS0gbjIgLS0+CjxnIGlkPSJub2RlMyIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjI8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZjhlOGJmIiBzdHJva2U9IiM4MDYyMzQiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNNTkuMjIsLTM2QzU5LjIyLC0zNiAxMiwtMzYgMTIsLTM2IDYsLTM2IDAsLTMwIDAsLTI0IDAsLTI0IDAsLTEyIDAsLTEyIDAsLTYgNiwwIDEyLDAgMTIsMCA1OS4yMiwwIDU5LjIyLDAgNjUuMjIsMCA3MS4yMiwtNiA3MS4yMiwtMTIgNzEuMjIsLTEyIDcxLjIyLC0yNCA3MS4yMiwtMjQgNzEuMjIsLTMwIDY1LjIyLC0zNiA1OS4yMiwtMzYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMi4yNCIgeT0iLTE0LjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjNTc0MDFlIj5DYXJyb2xsPC90ZXh0Pgo8L2c+CjwhLS0gbjMgLS0+CjxnIGlkPSJub2RlNCIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZjBmMWYzIiBzdHJva2U9IiM3NzgyOGMiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMjU0LjYsLTM2QzI1NC42LC0zNiAxMDYuNjEsLTM2IDEwNi42MSwtMzYgMTAwLjYxLC0zNiA5NC42MSwtMzAgOTQuNjEsLTI0IDk0LjYxLC0yNCA5NC42MSwtMTIgOTQuNjEsLTEyIDk0LjYxLC02IDEwMC42MSwwIDEwNi42MSwwIDEwNi42MSwwIDI1NC42LDAgMjU0LjYsMCAyNjAuNiwwIDI2Ni42LC02IDI2Ni42LC0xMiAyNjYuNiwtMTIgMjY2LjYsLTI0IDI2Ni42LC0yNCAyNjYuNiwtMzAgMjYwLjYsLTM2IDI1NC42LC0zNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjEwNi44NSIgeT0iLTE0LjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMzIzZjRiIj4yMDEyJiM0NTsxMCYjNDU7MzAgMDQ6MjYgRVNUPC90ZXh0Pgo8L2c+CjwhLS0gbjQgLS0+CjxnIGlkPSJub2RlNSIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjQ8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZjBmMWYzIiBzdHJva2U9IiM3NzgyOGMiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNNDQ5LjYsLTM2QzQ0OS42LC0zNiAzMDEuNjEsLTM2IDMwMS42MSwtMzYgMjk1LjYxLC0zNiAyODkuNjEsLTMwIDI4OS42MSwtMjQgMjg5LjYxLC0yNCAyODkuNjEsLTEyIDI4OS42MSwtMTIgMjg5LjYxLC02IDI5NS42MSwwIDMwMS42MSwwIDMwMS42MSwwIDQ0OS42LDAgNDQ5LjYsMCA0NTUuNiwwIDQ2MS42LC02IDQ2MS42LC0xMiA0NjEuNiwtMTIgNDYxLjYsLTI0IDQ2MS42LC0yNCA0NjEuNiwtMzAgNDU1LjYsLTM2IDQ0OS42LC0zNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjMwMS44NSIgeT0iLTE0LjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMzIzZjRiIj4yMDEyJiM0NTsxMCYjNDU7MzAgMTk6NTIgRVNUPC90ZXh0Pgo8L2c+CjwvZz4KPC9zdmc+Cg==",
  "figures/overview/disaster-chain-observation-event-logic-graph.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSI3NjciCiB2aWV3Qm94PSIwLjAwIDAuMDAgNjAwLjAwIDIzNi4wMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CjxnIGlkPSJncmFwaDAiIGNsYXNzPSJncmFwaCIgdHJhbnNmb3JtPSJzY2FsZSgxIDEpIHJvdGF0ZSgwKSB0cmFuc2xhdGUoMTQuNCAyMjIpIj4KPHRpdGxlPk92ZXJ2aWV3PC90aXRsZT4KPHBvbHlnb24gZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBwb2ludHM9Ii0xNC40LDE0LjQgLTE0LjQsLTIyMiA1ODUuNjUsLTIyMiA1ODUuNjUsMTQuNCAtMTQuNCwxNC40Ii8+CjwhLS0gbjAmIzQ1OyZndDtuMCAtLT4KPGcgaWQ9ImVkZ2UxIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24wPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik00MjAuMzYsLTE5Ny40MUM0MzMuNTMsLTE5Ni42NCA0NDMuMDksLTE5NC4wNCA0NDMuMDksLTE4OS42IDQ0My4wOSwtMTg2LjIzIDQzNy42LC0xODMuOTMgNDI5LjIxLC0xODIuNjciLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iNDI5LjU5LC0xODAuMTQgNDIyLjA3LC0xODEuOTYgNDI5LjA5LC0xODUuMjMgNDI5LjU5LC0xODAuMTQiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI0NDMuMDkiIHk9Ii0xODUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoENhdXNlUmVsYXRpb27CoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAmIzQ1OyZndDtuMSAtLT4KPGcgaWQ9ImVkZ2UyIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24xPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0zMTMuOTUsLTE3MS4xOUMzMDYuMTYsLTE2Ni40OSAyOTguODIsLTE2MC42OCAyOTMuMzEsLTE1My42IDI4OC4yNiwtMTQ3LjEgMjg1LjMyLC0xMzguNzUgMjgzLjYzLC0xMzAuODEiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMjg2LjE5LC0xMzAuNjIgMjgyLjQ5LC0xMjMuODMgMjgxLjE1LC0xMzEuNDUgMjg2LjE5LC0xMzAuNjIiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyOTMuMzEiIHk9Ii0xNDIuMSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgVHJpZ2dlclJlbGF0aW9uwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjIgLS0+CjxnIGlkPSJlZGdlMyIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMjwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMzgzLjMsLTE3MS4xOUMzODkuODUsLTE2NS44OSAzOTYuNzMsLTE1OS44MSA0MDIuNDksLTE1My42IDQwOS4yNywtMTQ2LjMgNDE1Ljc2LC0xMzcuNTcgNDIxLjIzLC0xMjkuNTMiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iNDIzLjEsLTEzMS4zMyA0MjQuOTksLTEyMy44MyA0MTguODMsLTEyOC41MiA0MjMuMSwtMTMxLjMzIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNDEyLjkzIiB5PSItMTQyLjEiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoGRpc2FzdGVyVHlwZcKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMSYjNDU7Jmd0O24zIC0tPgo8ZyBpZD0iZWRnZTQiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4xJiM0NTsmZ3Q7bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTIwNi45NiwtOTIuNTlDMTgyLjMxLC04Ny4zNCAxNTUuMzIsLTc5LjQ5IDEzMi4zMSwtNjcuOCAxMTkuNjksLTYxLjM5IDEwNy41MiwtNTEuNiA5Ny43MSwtNDIuNDciLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iOTkuNTksLTQwLjczIDkyLjU2LC0zNy41MSA5Ni4wNCwtNDQuNDEgOTkuNTksLTQwLjczIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTMyLjMxIiB5PSItNTYuMyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgb2JzZXJ2YXRpb25GT0nCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjEmIzQ1OyZndDtuNCAtLT4KPGcgaWQ9ImVkZ2U1IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMSYjNDU7Jmd0O240PC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0yNjYuNzgsLTg1LjQ0QzI1Ni40LC03My4xOSAyNDIuMzcsLTU2LjYyIDIzMC45MSwtNDMuMSIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIyMzIuOTcsLTQxLjU4IDIyNi4zLC0zNy42NiAyMjkuMDcsLTQ0Ljg4IDIzMi45NywtNDEuNTgiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyNTAuMjQiIHk9Ii01Ni4zIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBvYnNlcnZlcsKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMSYjNDU7Jmd0O241IC0tPgo8ZyBpZD0iZWRnZTYiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4xJiM0NTsmZ3Q7bjU8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTMwNi42OSwtODUuNDJDMzEzLjI2LC04MC4yMSAzMjAuMDIsLTc0LjE3IDMyNS40OSwtNjcuOCAzMzEuNiwtNjAuNjkgMzM3LjA3LC01Mi4wNSAzNDEuNTEsLTQ0LjAzIi8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjM0My42NCwtNDUuNDYgMzQ0Ljc5LC0zNy44MSAzMzkuMTIsLTQzLjA3IDM0My42NCwtNDUuNDYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIzMzUuNSIgeT0iLTU2LjMiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoG9ic2VydmF0aW9uUHJvcGVydHnCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjEmIzQ1OyZndDtuNiAtLT4KPGcgaWQ9ImVkZ2U3IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMSYjNDU7Jmd0O242PC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHN0cm9rZS1kYXNoYXJyYXk9IjUsMiIgZD0iTTM1Ni4wNiwtODcuOTdDMzU5LjkyLC04Ny4yMyAzNjMuNzUsLTg2LjUgMzY3LjQ5LC04NS44IDQxMi4zLC03Ny4zOCA0MjguMjYsLTg5LjI3IDQ2OC40OSwtNjcuOCA0NzkuNzQsLTYxLjggNDg5Ljg4LC01Mi4xMyA0OTcuODUsLTQyLjk4Ii8+Cjxwb2x5Z29uIGZpbGw9IiM2OTc0ODAiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjQ5OS43MSwtNDQuNzMgNTAyLjM5LC0zNy40OCA0OTUuNzcsLTQxLjQ4IDQ5OS43MSwtNDQuNzMiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI0ODYuMzYiIHk9Ii01Ni4zIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMzZTQ5NTQiPsKgwqBwcmlvcml0ecKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCAtLT4KPGcgaWQ9Im5vZGUxIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMDwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik00MDguMDksLTIwNy42QzQwOC4wOSwtMjA3LjYgMzEwLjg5LC0yMDcuNiAzMTAuODksLTIwNy42IDMwNC44OSwtMjA3LjYgMjk4Ljg5LC0yMDEuNiAyOTguODksLTE5NS42IDI5OC44OSwtMTk1LjYgMjk4Ljg5LC0xODMuNiAyOTguODksLTE4My42IDI5OC44OSwtMTc3LjYgMzA0Ljg5LC0xNzEuNiAzMTAuODksLTE3MS42IDMxMC44OSwtMTcxLjYgNDA4LjA5LC0xNzEuNiA0MDguMDksLTE3MS42IDQxNC4wOSwtMTcxLjYgNDIwLjA5LC0xNzcuNiA0MjAuMDksLTE4My42IDQyMC4wOSwtMTgzLjYgNDIwLjA5LC0xOTUuNiA0MjAuMDksLTE5NS42IDQyMC4wOSwtMjAxLjYgNDE0LjA5LC0yMDcuNiA0MDguMDksLTIwNy42Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMzExLjEzIiB5PSItMTg2LjI1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5EaXNhc3RlckV2ZW50PC90ZXh0Pgo8L2c+CjwhLS0gbjEgLS0+CjxnIGlkPSJub2RlMiIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjE8L3RpdGxlPgo8cGF0aCBmaWxsPSIjY2JlM2U5IiBzdHJva2U9IiMzMTVhNjgiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMzQzLjc4LC0xMjEuOEMzNDMuNzgsLTEyMS44IDIxOS4yLC0xMjEuOCAyMTkuMiwtMTIxLjggMjEzLjIsLTEyMS44IDIwNy4yLC0xMTUuOCAyMDcuMiwtMTA5LjggMjA3LjIsLTEwOS44IDIwNy4yLC05Ny44IDIwNy4yLC05Ny44IDIwNy4yLC05MS44IDIxMy4yLC04NS44IDIxOS4yLC04NS44IDIxOS4yLC04NS44IDM0My43OCwtODUuOCAzNDMuNzgsLTg1LjggMzQ5Ljc4LC04NS44IDM1NS43OCwtOTEuOCAzNTUuNzgsLTk3LjggMzU1Ljc4LC05Ny44IDM1NS43OCwtMTA5LjggMzU1Ljc4LC0xMDkuOCAzNTUuNzgsLTExNS44IDM0OS43OCwtMTIxLjggMzQzLjc4LC0xMjEuOCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjIxOS40NCIgeT0iLTEwMC40NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE2M2M0OCI+T2JzZXJ2YXRpb25FdmVudDwvdGV4dD4KPC9nPgo8IS0tIG4yIC0tPgo8ZyBpZD0ibm9kZTMiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4yPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTQ4Mi4yNywtMTIxLjhDNDgyLjI3LC0xMjEuOCAzOTAuNzEsLTEyMS44IDM5MC43MSwtMTIxLjggMzg0LjcxLC0xMjEuOCAzNzguNzEsLTExNS44IDM3OC43MSwtMTA5LjggMzc4LjcxLC0xMDkuOCAzNzguNzEsLTk3LjggMzc4LjcxLC05Ny44IDM3OC43MSwtOTEuOCAzODQuNzEsLTg1LjggMzkwLjcxLC04NS44IDM5MC43MSwtODUuOCA0ODIuMjcsLTg1LjggNDgyLjI3LC04NS44IDQ4OC4yNywtODUuOCA0OTQuMjcsLTkxLjggNDk0LjI3LC05Ny44IDQ5NC4yNywtOTcuOCA0OTQuMjcsLTEwOS44IDQ5NC4yNywtMTA5LjggNDk0LjI3LC0xMTUuOCA0ODguMjcsLTEyMS44IDQ4Mi4yNywtMTIxLjgiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIzOTAuOTUiIHk9Ii0xMDAuNDUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPkRpc2FzdGVyIHR5cGU8L3RleHQ+CjwvZz4KPCEtLSBuMyAtLT4KPGcgaWQ9Im5vZGU0IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMzwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0xMzguOTgsLTM2QzEzOC45OCwtMzYgMTIsLTM2IDEyLC0zNiA2LC0zNiAwLC0zMCAwLC0yNCAwLC0yNCAwLC0xMiAwLC0xMiAwLC02IDYsMCAxMiwwIDEyLDAgMTM4Ljk4LDAgMTM4Ljk4LDAgMTQ0Ljk4LDAgMTUwLjk4LC02IDE1MC45OCwtMTIgMTUwLjk4LC0xMiAxNTAuOTgsLTI0IDE1MC45OCwtMjQgMTUwLjk4LC0zMCAxNDQuOTgsLTM2IDEzOC45OCwtMzYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMi4yNCIgeT0iLTE0LjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5GZWF0dXJlIG9mIGludGVyZXN0PC90ZXh0Pgo8L2c+CjwhLS0gbjQgLS0+CjxnIGlkPSJub2RlNSIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjQ8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMjM1LjMxLC0zNkMyMzUuMzEsLTM2IDE4NS42NywtMzYgMTg1LjY3LC0zNiAxNzkuNjcsLTM2IDE3My42NywtMzAgMTczLjY3LC0yNCAxNzMuNjcsLTI0IDE3My42NywtMTIgMTczLjY3LC0xMiAxNzMuNjcsLTYgMTc5LjY3LDAgMTg1LjY3LDAgMTg1LjY3LDAgMjM1LjMxLDAgMjM1LjMxLDAgMjQxLjMxLDAgMjQ3LjMxLC02IDI0Ny4zMSwtMTIgMjQ3LjMxLC0xMiAyNDcuMzEsLTI0IDI0Ny4zMSwtMjQgMjQ3LjMxLC0zMCAyNDEuMzEsLTM2IDIzNS4zMSwtMzYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxODUuOTEiIHk9Ii0xNC42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+U2Vuc29yPC90ZXh0Pgo8L2c+CjwhLS0gbjUgLS0+CjxnIGlkPSJub2RlNiIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjU8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNNDI0LjY0LC0zNkM0MjQuNjQsLTM2IDI4Mi4zNCwtMzYgMjgyLjM0LC0zNiAyNzYuMzQsLTM2IDI3MC4zNCwtMzAgMjcwLjM0LC0yNCAyNzAuMzQsLTI0IDI3MC4zNCwtMTIgMjcwLjM0LC0xMiAyNzAuMzQsLTYgMjc2LjM0LDAgMjgyLjM0LDAgMjgyLjM0LDAgNDI0LjY0LDAgNDI0LjY0LDAgNDMwLjY0LDAgNDM2LjY0LC02IDQzNi42NCwtMTIgNDM2LjY0LC0xMiA0MzYuNjQsLTI0IDQzNi42NCwtMjQgNDM2LjY0LC0zMCA0MzAuNjQsLTM2IDQyNC42NCwtMzYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyODIuNTgiIHk9Ii0xNC42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+T2JzZXJ2YWJsZSBwcm9wZXJ0eTwvdGV4dD4KPC9nPgo8IS0tIG42IC0tPgo8ZyBpZD0ibm9kZTciIGNsYXNzPSJub2RlIj4KPHRpdGxlPm42PC90aXRsZT4KPHBhdGggZmlsbD0iI2YwZjFmMyIgc3Ryb2tlPSIjNzc4MjhjIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTU1OS4yNSwtMzZDNTU5LjI1LC0zNiA0NzEuNzMsLTM2IDQ3MS43MywtMzYgNDY1LjczLC0zNiA0NTkuNzMsLTMwIDQ1OS43MywtMjQgNDU5LjczLC0yNCA0NTkuNzMsLTEyIDQ1OS43MywtMTIgNDU5LjczLC02IDQ2NS43MywwIDQ3MS43MywwIDQ3MS43MywwIDU1OS4yNSwwIDU1OS4yNSwwIDU2NS4yNSwwIDU3MS4yNSwtNiA1NzEuMjUsLTEyIDU3MS4yNSwtMTIgNTcxLjI1LC0yNCA1NzEuMjUsLTI0IDU3MS4yNSwtMzAgNTY1LjI1LC0zNiA1NTkuMjUsLTM2Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNDcxLjk3IiB5PSItMTQuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMzMjNmNGIiPlByaW9yaXR5IGxldmVsPC90ZXh0Pgo8L2c+CjwvZz4KPC9zdmc+Cg==",
  "figures/overview/ecolink.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSIxMzUxIgogdmlld0JveD0iMC4wMCAwLjAwIDQ3Mi4wMCAzMjcuMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgo8ZyBpZD0iZ3JhcGgwIiBjbGFzcz0iZ3JhcGgiIHRyYW5zZm9ybT0ic2NhbGUoMSAxKSByb3RhdGUoMCkgdHJhbnNsYXRlKDE0LjQgMzEyLjgyKSI+Cjx0aXRsZT5PdmVydmlldzwvdGl0bGU+Cjxwb2x5Z29uIGZpbGw9IiNmZmZmZmYiIHN0cm9rZT0ibm9uZSIgcG9pbnRzPSItMTQuNCwxNC40IC0xNC40LC0zMTIuODIgNDU3LjQzLC0zMTIuODIgNDU3LjQzLDE0LjQgLTE0LjQsMTQuNCIvPgo8IS0tIG4wJiM0NTsmZ3Q7bjEgLS0+CjxnIGlkPSJlZGdlMSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNNjQuMjcsLTE4NC40MUM3NS45NCwtMjA0LjAyIDk3LjIyLC0yMzQuMjQgMTI0LjY3LC0yNDkgMTYyLjQxLC0yNjkuMyAyMDguNzYsLTI3Ny4yMyAyNDkuNTksLTI3OS42MyIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIyNDkuMzQsLTI4Mi4xNyAyNTYuNzYsLTI3OS45OCAyNDkuNiwtMjc3LjA3IDI0OS4zNCwtMjgyLjE3Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTUxLjgzIiB5PSItMjgwLjk3IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBzdWJqZWN0wqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjEgLS0+CjxnIGlkPSJlZGdlMiIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNODEuMzQsLTE4NC41OEM5NCwtMTkyLjUzIDEwOS42LC0yMDEuMjkgMTI0LjY3LC0yMDcgMTczLjk2LC0yMjUuNjkgMTkyLjIxLC0yMTAuMjMgMjQxLC0yMzAuMiAyNDkuODUsLTIzMy44MiAyNTAuNDYsLTIzNy42OCAyNTksLTI0MiAyNjQuMTUsLTI0NC42MSAyNjkuNTYsLTI0Ny4xMyAyNzUuMDYsLTI0OS41NCIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIyNzMuODUsLTI1MS44MSAyODEuNTcsLTI1Mi4zMSAyNzUuODUsLTI0Ny4xIDI3My44NSwtMjUxLjgxIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTU0LjcxIiB5PSItMjMyLjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoG9iamVjdMKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O24yIC0tPgo8ZyBpZD0iZWRnZTMiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjI8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTEwNy4wNCwtMTczLjMzQzE0NC40NCwtMTc4LjU1IDE5NS44LC0xODUuNzUgMjQxLC0xOTIuMiAyNTYuNDksLTE5NC40MSAyNzMuMjIsLTE5Ni44MiAyODguODEsLTE5OS4wOCIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIyODguMDUsLTIwMS41NSAyOTUuNjQsLTIwMC4wNyAyODguNzgsLTE5Ni40OSAyODguMDUsLTIwMS41NSIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjE0Ni40IiB5PSItMTk0LjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoHByZWRpY2F0ZcKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O24zIC0tPgo8ZyBpZD0iZWRnZTQiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTEwNy4xNSwtMTUzLjA5QzExMy4wMywtMTUxLjk2IDExOC45NiwtMTUwLjk2IDEyNC42NywtMTUwLjIgMTY2LjE3LC0xNDQuNjQgMjEyLjMxLC0xNDEuOTUgMjUxLjk3LC0xNDAuNyIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIyNTEuOTEsLTE0My4yNSAyNTkuMTMsLTE0MC40OSAyNTEuNzYsLTEzOC4xNSAyNTEuOTEsLTE0My4yNSIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjEyNC42NyIgeT0iLTE1Mi41IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBzdGF0ZW1lbnQgY29udGV4dMKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O240IC0tPgo8ZyBpZD0iZWRnZTUiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjQ8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTcxLjI2LC0xNDcuNTNDODQuNDcsLTEzNC4zNiAxMDMuOTksLTExNy40NCAxMjQuNjcsLTEwOC40IDE2Ny41LC04OS42NyAyMTguODksLTgxLjU0IDI2MS43NywtNzguMjIiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMjYxLjY4LC04MC43OSAyNjguNzgsLTc3LjczIDI2MS4zMiwtNzUuNjkgMjYxLjY4LC04MC43OSIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjEyOC41IiB5PSItMTI0LjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoHN1YmplY3QgZGlyZWN0aW9uwqDCoDwvdGV4dD4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxNDkuOTEiIHk9Ii0xMTAuNyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgcXVhbGlmaWVywqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjUgLS0+CjxnIGlkPSJlZGdlNiIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuNTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNNjEuNCwtMTQ3LjUyQzcxLjU2LC0xMjMuNTYgOTIuNjksLTgyLjM2IDEyNC42NywtNjEuMiAxNjguMDUsLTMyLjQ5IDIyNS44MSwtMjEuODMgMjcxLjk5LC0xOC4yOCIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIyNzEuOTQsLTIwLjg0IDI3OS4wNCwtMTcuNzkgMjcxLjU5LC0xNS43NCAyNzEuOTQsLTIwLjg0Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTQwIiB5PSItNjMuNSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgcHJvdmVuYW5jZcKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCAtLT4KPGcgaWQ9Im5vZGUxIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMDwvdGl0bGU+CjxwYXRoIGZpbGw9IiNjYmUzZTkiIHN0cm9rZT0iIzMxNWE2OCIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik05NC42NywtMTg0Qzk0LjY3LC0xODQgMTIsLTE4NCAxMiwtMTg0IDYsLTE4NCAwLC0xNzggMCwtMTcyIDAsLTE3MiAwLC0xNjAgMCwtMTYwIDAsLTE1NCA2LC0xNDggMTIsLTE0OCAxMiwtMTQ4IDk0LjY3LC0xNDggOTQuNjcsLTE0OCAxMDAuNjcsLTE0OCAxMDYuNjcsLTE1NCAxMDYuNjcsLTE2MCAxMDYuNjcsLTE2MCAxMDYuNjcsLTE3MiAxMDYuNjcsLTE3MiAxMDYuNjcsLTE3OCAxMDAuNjcsLTE4NCA5NC42NywtMTg0Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTIuMjQiIHk9Ii0xNjIuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNjNjNDgiPkFzc29jaWF0aW9uPC90ZXh0Pgo8L2c+CjwhLS0gbjEgLS0+CjxnIGlkPSJub2RlMiIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjE8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNNDMxLjAzLC0yOTguNDJDNDMxLjAzLC0yOTguNDIgMjcxLC0yOTguNDIgMjcxLC0yOTguNDIgMjY1LC0yOTguNDIgMjU5LC0yOTIuNDIgMjU5LC0yODYuNDIgMjU5LC0yODYuNDIgMjU5LC0yNjUuNTggMjU5LC0yNjUuNTggMjU5LC0yNTkuNTggMjY1LC0yNTMuNTggMjcxLC0yNTMuNTggMjcxLC0yNTMuNTggNDMxLjAzLC0yNTMuNTggNDMxLjAzLC0yNTMuNTggNDM3LjAzLC0yNTMuNTggNDQzLjAzLC0yNTkuNTggNDQzLjAzLC0yNjUuNTggNDQzLjAzLC0yNjUuNTggNDQzLjAzLC0yODYuNDIgNDQzLjAzLC0yODYuNDIgNDQzLjAzLC0yOTIuNDIgNDM3LjAzLC0yOTguNDIgNDMxLjAzLC0yOTguNDIiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyNzEuMjQiIHk9Ii0yNzguNDUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPkVudmlyb25tZW50YWwgdmFyaWFibGU8L3RleHQ+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMzEzLjk0IiB5PSItMjYzLjk1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5vciBwcm9jZXNzPC90ZXh0Pgo8L2c+CjwhLS0gbjIgLS0+CjxnIGlkPSJub2RlMyIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjI8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMzkyLjM0LC0yMzAuNDJDMzkyLjM0LC0yMzAuNDIgMzA5LjY5LC0yMzAuNDIgMzA5LjY5LC0yMzAuNDIgMzAzLjY5LC0yMzAuNDIgMjk3LjY5LC0yMjQuNDIgMjk3LjY5LC0yMTguNDIgMjk3LjY5LC0yMTguNDIgMjk3LjY5LC0xOTcuNTggMjk3LjY5LC0xOTcuNTggMjk3LjY5LC0xOTEuNTggMzAzLjY5LC0xODUuNTggMzA5LjY5LC0xODUuNTggMzA5LjY5LC0xODUuNTggMzkyLjM0LC0xODUuNTggMzkyLjM0LC0xODUuNTggMzk4LjM0LC0xODUuNTggNDA0LjM0LC0xOTEuNTggNDA0LjM0LC0xOTcuNTggNDA0LjM0LC0xOTcuNTggNDA0LjM0LC0yMTguNDIgNDA0LjM0LC0yMTguNDIgNDA0LjM0LC0yMjQuNDIgMzk4LjM0LC0yMzAuNDIgMzkyLjM0LC0yMzAuNDIiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIzMTQuNzUiIHk9Ii0yMTAuNDUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPkVjb2xvZ2ljYWw8L3RleHQ+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMzA5LjkzIiB5PSItMTk1Ljk1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5yZWxhdGlvbnNoaXA8L3RleHQ+CjwvZz4KPCEtLSBuMyAtLT4KPGcgaWQ9Im5vZGU0IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMzwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik00MjguNjMsLTE2Mi40MkM0MjguNjMsLTE2Mi40MiAyNzMuNCwtMTYyLjQyIDI3My40LC0xNjIuNDIgMjY3LjQsLTE2Mi40MiAyNjEuNCwtMTU2LjQyIDI2MS40LC0xNTAuNDIgMjYxLjQsLTE1MC40MiAyNjEuNCwtMTI5LjU4IDI2MS40LC0xMjkuNTggMjYxLjQsLTEyMy41OCAyNjcuNCwtMTE3LjU4IDI3My40LC0xMTcuNTggMjczLjQsLTExNy41OCA0MjguNjMsLTExNy41OCA0MjguNjMsLTExNy41OCA0MzQuNjMsLTExNy41OCA0NDAuNjMsLTEyMy41OCA0NDAuNjMsLTEyOS41OCA0NDAuNjMsLTEyOS41OCA0NDAuNjMsLTE1MC40MiA0NDAuNjMsLTE1MC40MiA0NDAuNjMsLTE1Ni40MiA0MzQuNjMsLTE2Mi40MiA0MjguNjMsLTE2Mi40MiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjI3My42NCIgeT0iLTE0Mi40NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+RWNvc3lzdGVtIG9yIHByb2Nlc3M8L3RleHQ+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMzI1LjIzIiB5PSItMTI3Ljk1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5jb250ZXh0PC90ZXh0Pgo8L2c+CjwhLS0gbjQgLS0+CjxnIGlkPSJub2RlNSIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjQ8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNNDE4LjkzLC05NUM0MTguOTMsLTk1IDI4My4xLC05NSAyODMuMSwtOTUgMjc3LjEsLTk1IDI3MS4xLC04OSAyNzEuMSwtODMgMjcxLjEsLTgzIDI3MS4xLC03MSAyNzEuMSwtNzEgMjcxLjEsLTY1IDI3Ny4xLC01OSAyODMuMSwtNTkgMjgzLjEsLTU5IDQxOC45MywtNTkgNDE4LjkzLC01OSA0MjQuOTMsLTU5IDQzMC45MywtNjUgNDMwLjkzLC03MSA0MzAuOTMsLTcxIDQzMC45MywtODMgNDMwLjkzLC04MyA0MzAuOTMsLTg5IDQyNC45MywtOTUgNDE4LjkzLC05NSIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjI4My4zNCIgeT0iLTczLjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5EaXJlY3Rpb24gb2YgY2hhbmdlPC90ZXh0Pgo8L2c+CjwhLS0gbjUgLS0+CjxnIGlkPSJub2RlNiIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjU8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNNDA4Ljg4LC0zNkM0MDguODgsLTM2IDI5My4xNSwtMzYgMjkzLjE1LC0zNiAyODcuMTUsLTM2IDI4MS4xNSwtMzAgMjgxLjE1LC0yNCAyODEuMTUsLTI0IDI4MS4xNSwtMTIgMjgxLjE1LC0xMiAyODEuMTUsLTYgMjg3LjE1LDAgMjkzLjE1LDAgMjkzLjE1LDAgNDA4Ljg4LDAgNDA4Ljg4LDAgNDE0Ljg4LDAgNDIwLjg4LC02IDQyMC44OCwtMTIgNDIwLjg4LC0xMiA0MjAuODgsLTI0IDQyMC44OCwtMjQgNDIwLjg4LC0zMCA0MTQuODgsLTM2IDQwOC44OCwtMzYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyOTMuMzkiIHk9Ii0xNC42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+RXZpZGVuY2Ugc291cmNlPC90ZXh0Pgo8L2c+CjwvZz4KPC9zdmc+Cg==",
  "figures/overview/glean-dynamic-event-knowledge-graphs.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSIxMjA0Igogdmlld0JveD0iMC4wMCAwLjAwIDQwNS4wMCAyNTAuMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgo8ZyBpZD0iZ3JhcGgwIiBjbGFzcz0iZ3JhcGgiIHRyYW5zZm9ybT0ic2NhbGUoMSAxKSByb3RhdGUoMCkgdHJhbnNsYXRlKDE0LjQgMjM1LjQpIj4KPHRpdGxlPk92ZXJ2aWV3PC90aXRsZT4KPHBvbHlnb24gZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBwb2ludHM9Ii0xNC40LDE0LjQgLTE0LjQsLTIzNS40IDM5MC43MiwtMjM1LjQgMzkwLjcyLDE0LjQgLTE0LjQsMTQuNCIvPgo8IS0tIG4wJiM0NTsmZ3Q7bjEgLS0+CjxnIGlkPSJlZGdlMSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNNzQuMywtMTQ1LjUzQzg3Ljk5LC0xNTguNjkgMTA4LjE5LC0xNzUuNDggMTI5LjQ5LC0xODQgMTgxLjA4LC0yMDQuNjMgMjQ2LjEsLTIwNi43NyAyODYuOTgsLTIwNS41NiIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIyODYuOSwtMjA4LjEyIDI5NC4xLC0yMDUuMjkgMjg2LjcxLC0yMDMuMDEgMjg2LjksLTIwOC4xMiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjE1NS43IiB5PSItMjA4LjA0IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBzdWJqZWN0IChzKcKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O24xIC0tPgo8ZyBpZD0iZWRnZTIiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjE8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTExMS45MywtMTM4LjU1QzExNy44NSwtMTM5Ljc0IDEyMy43OSwtMTQwLjkxIDEyOS40OSwtMTQyIDE4Ny41NywtMTUzLjEzIDIwNC45MiwtMTQ1LjAzIDI2MC41MSwtMTY1LjIgMjcxLjA4LC0xNjkuMDMgMjgxLjkxLC0xNzQuNSAyOTEuNjYsLTE4MC4xIi8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjI5MC4xNiwtMTgyLjE3IDI5Ny43NCwtMTgzLjcgMjkyLjc3LC0xNzcuNzggMjkwLjE2LC0xODIuMTciLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxNTguMjUiIHk9Ii0xNjcuNSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgb2JqZWN0IChvKcKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O24yIC0tPgo8ZyBpZD0iZWRnZTMiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjI8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTExMS43MywtMTI1LjFDMTUyLjc3LC0xMjQuMTUgMjEwLjIxLC0xMjMuODMgMjYwLjUxLC0xMjcuMiAyNjMuMzksLTEyNy4zOSAyNjYuMzMsLTEyNy42MyAyNjkuMywtMTI3LjkxIi8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjI2OS4wMiwtMTMwLjQ1IDI3Ni41NCwtMTI4LjY1IDI2OS41NCwtMTI1LjM2IDI2OS4wMiwtMTMwLjQ1Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTU2LjAyIiB5PSItMTI5LjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoHJlbGF0aW9uIChyKcKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O24zIC0tPgo8ZyBpZD0iZWRnZTQiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgc3Ryb2tlLWRhc2hhcnJheT0iNSwyIiBkPSJNMTExLjczLC0xMDkuNThDMTE3LjY5LC0xMDcuOTggMTIzLjcsLTEwNi40OCAxMjkuNDksLTEwNS4yIDE3Ni44NCwtOTQuNzggMjMxLjQ4LC04Ny4zIDI3MS4xNywtODIuNjgiLz4KPHBvbHlnb24gZmlsbD0iIzY5NzQ4MCIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMjcxLjIzLC04NS4yNSAyNzguMiwtODEuODggMjcwLjY1LC04MC4xNyAyNzEuMjMsLTg1LjI1Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTQ4LjY4IiB5PSItMTA3LjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzNlNDk1NCI+wqDCoHRpbWVzdGFtcCAodCnCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAmIzQ1OyZndDtuNCAtLT4KPGcgaWQ9ImVkZ2U1IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O240PC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHN0cm9rZS1kYXNoYXJyYXk9IjUsMiIgZD0iTTczLjU1LC0xMDguNjRDODcuMjksLTk0LjcxIDEwNy45MiwtNzYuMTUgMTI5LjQ5LC02NS4yIDE3NC4zMiwtNDIuNDQgMjMwLjUyLC0zMC4zOCAyNzEuMzksLTI0LjE3Ii8+Cjxwb2x5Z29uIGZpbGw9IiM2OTc0ODAiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjI3MS41NywtMjYuNzIgMjc4LjQyLC0yMy4xNCAyNzAuODMsLTIxLjY3IDI3MS41NywtMjYuNzIiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMjkuNDkiIHk9Ii02Ny41IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMzZTQ5NTQiPsKgwqBhc3NvY2lhdGVkIHN1bW1hcnnCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAgLS0+CjxnIGlkPSJub2RlMSIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjA8L3RpdGxlPgo8cGF0aCBmaWxsPSIjY2JlM2U5IiBzdHJva2U9IiMzMTVhNjgiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNOTkuNDksLTE0NUM5OS40OSwtMTQ1IDEyLC0xNDUgMTIsLTE0NSA2LC0xNDUgMCwtMTM5IDAsLTEzMyAwLC0xMzMgMCwtMTIxIDAsLTEyMSAwLC0xMTUgNiwtMTA5IDEyLC0xMDkgMTIsLTEwOSA5OS40OSwtMTA5IDk5LjQ5LC0xMDkgMTA1LjQ5LC0xMDkgMTExLjQ5LC0xMTUgMTExLjQ5LC0xMjEgMTExLjQ5LC0xMjEgMTExLjQ5LC0xMzMgMTExLjQ5LC0xMzMgMTExLjQ5LC0xMzkgMTA1LjQ5LC0xNDUgOTkuNDksLTE0NSIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjEyLjI0IiB5PSItMTIzLjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTYzYzQ4Ij5Db2RlZCBldmVudDwvdGV4dD4KPC9nPgo8IS0tIG4xIC0tPgo8ZyBpZD0ibm9kZTIiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4xPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTM0Ni41OSwtMjIxQzM0Ni41OSwtMjIxIDMwOC4yNCwtMjIxIDMwOC4yNCwtMjIxIDMwMi4yNCwtMjIxIDI5Ni4yNCwtMjE1IDI5Ni4yNCwtMjA5IDI5Ni4yNCwtMjA5IDI5Ni4yNCwtMTk3IDI5Ni4yNCwtMTk3IDI5Ni4yNCwtMTkxIDMwMi4yNCwtMTg1IDMwOC4yNCwtMTg1IDMwOC4yNCwtMTg1IDM0Ni41OSwtMTg1IDM0Ni41OSwtMTg1IDM1Mi41OSwtMTg1IDM1OC41OSwtMTkxIDM1OC41OSwtMTk3IDM1OC41OSwtMTk3IDM1OC41OSwtMjA5IDM1OC41OSwtMjA5IDM1OC41OSwtMjE1IDM1Mi41OSwtMjIxIDM0Ni41OSwtMjIxIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMzA4LjQ4IiB5PSItMTk5LjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5BY3RvcjwvdGV4dD4KPC9nPgo8IS0tIG4yIC0tPgo8ZyBpZD0ibm9kZTMiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4yPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTM2NC4zMiwtMTU0QzM2NC4zMiwtMTU0IDI5MC41MSwtMTU0IDI5MC41MSwtMTU0IDI4NC41MSwtMTU0IDI3OC41MSwtMTQ4IDI3OC41MSwtMTQyIDI3OC41MSwtMTQyIDI3OC41MSwtMTMwIDI3OC41MSwtMTMwIDI3OC41MSwtMTI0IDI4NC41MSwtMTE4IDI5MC41MSwtMTE4IDI5MC41MSwtMTE4IDM2NC4zMiwtMTE4IDM2NC4zMiwtMTE4IDM3MC4zMiwtMTE4IDM3Ni4zMiwtMTI0IDM3Ni4zMiwtMTMwIDM3Ni4zMiwtMTMwIDM3Ni4zMiwtMTQyIDM3Ni4zMiwtMTQyIDM3Ni4zMiwtMTQ4IDM3MC4zMiwtMTU0IDM2NC4zMiwtMTU0Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjkwLjc1IiB5PSItMTMyLjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5FdmVudCB0eXBlPC90ZXh0Pgo8L2c+CjwhLS0gbjMgLS0+CjxnIGlkPSJub2RlNCIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZjBmMWYzIiBzdHJva2U9IiM3NzgyOGMiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMzYyLjcxLC05NUMzNjIuNzEsLTk1IDI5Mi4xMSwtOTUgMjkyLjExLC05NSAyODYuMTEsLTk1IDI4MC4xMSwtODkgMjgwLjExLC04MyAyODAuMTEsLTgzIDI4MC4xMSwtNzEgMjgwLjExLC03MSAyODAuMTEsLTY1IDI4Ni4xMSwtNTkgMjkyLjExLC01OSAyOTIuMTEsLTU5IDM2Mi43MSwtNTkgMzYyLjcxLC01OSAzNjguNzEsLTU5IDM3NC43MSwtNjUgMzc0LjcxLC03MSAzNzQuNzEsLTcxIDM3NC43MSwtODMgMzc0LjcxLC04MyAzNzQuNzEsLTg5IDM2OC43MSwtOTUgMzYyLjcxLC05NSIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjI5Mi4zNSIgeT0iLTczLjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMzIzZjRiIj5UaW1lIHNsaWNlPC90ZXh0Pgo8L2c+CjwhLS0gbjQgLS0+CjxnIGlkPSJub2RlNSIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjQ8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZjBmMWYzIiBzdHJva2U9IiM3NzgyOGMiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMzYyLjMsLTM2QzM2Mi4zLC0zNiAyOTIuNTIsLTM2IDI5Mi41MiwtMzYgMjg2LjUyLC0zNiAyODAuNTIsLTMwIDI4MC41MiwtMjQgMjgwLjUyLC0yNCAyODAuNTIsLTEyIDI4MC41MiwtMTIgMjgwLjUyLC02IDI4Ni41MiwwIDI5Mi41MiwwIDI5Mi41MiwwIDM2Mi4zLDAgMzYyLjMsMCAzNjguMywwIDM3NC4zLC02IDM3NC4zLC0xMiAzNzQuMywtMTIgMzc0LjMsLTI0IDM3NC4zLC0yNCAzNzQuMywtMzAgMzY4LjMsLTM2IDM2Mi4zLC0zNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjI5Mi43NiIgeT0iLTE0LjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMzIzZjRiIj5FdmVudCB0ZXh0PC90ZXh0Pgo8L2c+CjwvZz4KPC9zdmc+Cg==",
  "figures/overview/llm4geopolitics.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSIxNzU5Igogdmlld0JveD0iMC4wMCAwLjAwIDM1Ny4wMCAzMjIuMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgo8ZyBpZD0iZ3JhcGgwIiBjbGFzcz0iZ3JhcGgiIHRyYW5zZm9ybT0ic2NhbGUoMSAxKSByb3RhdGUoMCkgdHJhbnNsYXRlKDE0LjQgMzA3LjgpIj4KPHRpdGxlPk92ZXJ2aWV3PC90aXRsZT4KPHBvbHlnb24gZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBwb2ludHM9Ii0xNC40LDE0LjQgLTE0LjQsLTMwNy44IDM0Mi4zMywtMzA3LjggMzQyLjMzLDE0LjQgLTE0LjQsMTQuNCIvPgo8IS0tIG4wJiM0NTsmZ3Q7bjAgLS0+CjxnIGlkPSJlZGdlNyIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMDwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMjAwLjU4LC0yODMuNDRDMjEzLjEzLC0yODMuMjcgMjIyLjk5LC0yODAuNTkgMjIyLjk5LC0yNzUuNCAyMjIuOTksLTI3MS41IDIxNy40NSwtMjY5LjAyIDIwOS4zOCwtMjY3Ljk2Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjIwOS43NSwtMjY1LjQyIDIwMi4zLC0yNjcuNDggMjA5LjQxLC0yNzAuNTIgMjA5Ljc1LC0yNjUuNDIiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyMjIuOTkiIHk9Ii0yNzAuOCIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgYm9yZGVyc8KgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O24xIC0tPgo8ZyBpZD0iZWRnZTEiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjE8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTExOS40OCwtMjU5LjUxQzEwNy45NywtMjU0LjE4IDk1Ljg3LC0yNDcuNDYgODUuOTQsLTIzOS40IDc3LjczLC0yMzIuNzMgNzAuMzEsLTIyMy44NyA2NC4zMSwtMjE1LjUzIi8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjY2LjQzLC0yMTQuMSA2MC4yLC0yMDkuNTIgNjIuMjEsLTIxNi45OSA2Ni40MywtMjE0LjEiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI4NS45NCIgeT0iLTIyNy45IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBoYXNHRFDCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAmIzQ1OyZndDtuMiAtLT4KPGcgaWQ9ImVkZ2UyIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24yPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0xNTkuOTYsLTI1Ny4wNEMxNTkuOTYsLTI0NS40NiAxNTkuOTYsLTIzMC4wMyAxNTkuOTYsLTIxNi45NiIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIxNjIuNTIsLTIxNi45NyAxNTkuOTYsLTIwOS42NyAxNTcuNDEsLTIxNi45NyAxNjIuNTIsLTIxNi45NyIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjE1OS45NiIgeT0iLTIyNy45IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBoYXNHUEnCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAmIzQ1OyZndDtuNiAtLT4KPGcgaWQ9ImVkZ2U4IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O242PC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHN0cm9rZS1kYXNoYXJyYXk9IjUsMiIgZD0iTTIwMC4zNiwtMjU3LjQzQzIxMC4yMSwtMjUyLjM3IDIyMC4zNywtMjQ2LjMgMjI4Ljk2LC0yMzkuNCAyMzcuNTUsLTIzMi41IDI0NS41NiwtMjIzLjQ5IDI1Mi4xMiwtMjE1LjEiLz4KPHBvbHlnb24gZmlsbD0iIzY5NzQ4MCIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMjU0LjEyLC0yMTYuNyAyNTYuNDYsLTIwOS4zMyAyNTAuMDMsLTIxMy42MyAyNTQuMTIsLTIxNi43Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjQyLjciIHk9Ii0yMjcuOSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjM2U0OTU0Ij7CoMKgSVNPIGNvZGXCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjEmIzQ1OyZndDtuMyAtLT4KPGcgaWQ9ImVkZ2UzIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMSYjNDU7Jmd0O24zPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjM2Y1ZTY5IiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0zNC40NCwtMTcxLjIyQzI4LjIzLC0xNjEuNTkgMjMuNjQsLTE0OS42MiAyOS42LC0xMzkuOCAzMy43MiwtMTMzLjAyIDM5LjYzLC0xMjcuNDkgNDYuMjYsLTEyMyIvPgo8cG9seWdvbiBmaWxsPSJub25lIiBzdHJva2U9IiMzZjVlNjkiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSI0Ny4yNywtMTI1LjM3IDUyLjIsLTExOS40MiA0NC42MywtMTIxIDQ3LjI3LC0xMjUuMzciLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyOS42IiB5PSItMTQyLjEiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoHJkZnM6c3ViQ2xhc3NPZsKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMiYjNDU7Jmd0O24zIC0tPgo8ZyBpZD0iZWRnZTQiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4yJiM0NTsmZ3Q7bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzZjVlNjkiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTE1NC4zMiwtMTcxLjM0QzE1MC42LC0xNjEuNTEgMTQ1LjEsLTE0OS4zMSAxMzcuOTYsLTEzOS44IDEzNC44NywtMTM1LjY4IDEzMS4yLC0xMzEuNzEgMTI3LjM2LC0xMjguMDIiLz4KPHBvbHlnb24gZmlsbD0ibm9uZSIgc3Ryb2tlPSIjM2Y1ZTY5IiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMTI5LjIxLC0xMjYuMjQgMTIyLjA4LC0xMjMuMjQgMTI1Ljc4LC0xMzAuMDMgMTI5LjIxLC0xMjYuMjQiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxNDYuNDIiIHk9Ii0xNDIuMSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgcmRmczpzdWJDbGFzc09mwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4zJiM0NTsmZ3Q7bjQgLS0+CjxnIGlkPSJlZGdlNSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjMmIzQ1OyZndDtuNDwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNNTMuNjgsLTg5LjU3QzQzLjcsLTg0LjQgMzQuMjksLTc3LjM1IDI4LjM4LC02Ny44IDI0LjI4LC02MS4xNyAyMy4wNywtNTMgMjMuMjEsLTQ1LjI2Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjI1Ljc0LC00NS42OCAyMy43NiwtMzguMiAyMC42NSwtNDUuMjggMjUuNzQsLTQ1LjY4Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjguMzgiIHk9Ii01Ni4zIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBtZWFzdXJlZEluWWVhcsKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMyYjNDU7Jmd0O241IC0tPgo8ZyBpZD0iZWRnZTYiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4zJiM0NTsmZ3Q7bjU8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgc3Ryb2tlLWRhc2hhcnJheT0iNSwyIiBkPSJNMTIxLjY0LC04NS40QzEyOC4wNiwtODAuMTggMTM0LjY1LC03NC4xNSAxMzkuOTYsLTY3LjggMTQ1Ljg2LC02MC43NCAxNTEuMSwtNTIuMiAxNTUuMzYsLTQ0LjI1Ii8+Cjxwb2x5Z29uIGZpbGw9IiM2OTc0ODAiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjE1Ny42MSwtNDUuNDcgMTU4LjY0LC0zNy44MSAxNTMuMDUsLTQzLjE1IDE1Ny42MSwtNDUuNDciLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxNDkuNjkiIHk9Ii01Ni4zIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMzZTQ5NTQiPsKgwqBzY2FsYXIgdmFsdWXCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAgLS0+CjxnIGlkPSJub2RlMSIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjA8L3RpdGxlPgo8cGF0aCBmaWxsPSIjY2JlM2U5IiBzdHJva2U9IiMzMTVhNjgiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMTg3Ljk5LC0yOTMuNEMxODcuOTksLTI5My40IDEzMS45MywtMjkzLjQgMTMxLjkzLC0yOTMuNCAxMjUuOTMsLTI5My40IDExOS45MywtMjg3LjQgMTE5LjkzLC0yODEuNCAxMTkuOTMsLTI4MS40IDExOS45MywtMjY5LjQgMTE5LjkzLC0yNjkuNCAxMTkuOTMsLTI2My40IDEyNS45MywtMjU3LjQgMTMxLjkzLC0yNTcuNCAxMzEuOTMsLTI1Ny40IDE4Ny45OSwtMjU3LjQgMTg3Ljk5LC0yNTcuNCAxOTMuOTksLTI1Ny40IDE5OS45OSwtMjYzLjQgMTk5Ljk5LC0yNjkuNCAxOTkuOTksLTI2OS40IDE5OS45OSwtMjgxLjQgMTk5Ljk5LC0yODEuNCAxOTkuOTksLTI4Ny40IDE5My45OSwtMjkzLjQgMTg3Ljk5LC0yOTMuNCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjEzMi4xNyIgeT0iLTI3Mi4wNSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE2M2M0OCI+Q291bnRyeTwvdGV4dD4KPC9nPgo8IS0tIG4xIC0tPgo8ZyBpZD0ibm9kZTIiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4xPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTY0LjkxLC0yMDcuNkM2NC45MSwtMjA3LjYgMzMuMDEsLTIwNy42IDMzLjAxLC0yMDcuNiAyNy4wMSwtMjA3LjYgMjEuMDEsLTIwMS42IDIxLjAxLC0xOTUuNiAyMS4wMSwtMTk1LjYgMjEuMDEsLTE4My42IDIxLjAxLC0xODMuNiAyMS4wMSwtMTc3LjYgMjcuMDEsLTE3MS42IDMzLjAxLC0xNzEuNiAzMy4wMSwtMTcxLjYgNjQuOTEsLTE3MS42IDY0LjkxLC0xNzEuNiA3MC45MSwtMTcxLjYgNzYuOTEsLTE3Ny42IDc2LjkxLC0xODMuNiA3Ni45MSwtMTgzLjYgNzYuOTEsLTE5NS42IDc2LjkxLC0xOTUuNiA3Ni45MSwtMjAxLjYgNzAuOTEsLTIwNy42IDY0LjkxLC0yMDcuNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjMzLjI1IiB5PSItMTg2LjI1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5HRFA8L3RleHQ+CjwvZz4KPCEtLSBuMiAtLT4KPGcgaWQ9Im5vZGUzIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMjwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0xNzQuOTYsLTIwNy42QzE3NC45NiwtMjA3LjYgMTQ0Ljk2LC0yMDcuNiAxNDQuOTYsLTIwNy42IDEzOC45NiwtMjA3LjYgMTMyLjk2LC0yMDEuNiAxMzIuOTYsLTE5NS42IDEzMi45NiwtMTk1LjYgMTMyLjk2LC0xODMuNiAxMzIuOTYsLTE4My42IDEzMi45NiwtMTc3LjYgMTM4Ljk2LC0xNzEuNiAxNDQuOTYsLTE3MS42IDE0NC45NiwtMTcxLjYgMTc0Ljk2LC0xNzEuNiAxNzQuOTYsLTE3MS42IDE4MC45NiwtMTcxLjYgMTg2Ljk2LC0xNzcuNiAxODYuOTYsLTE4My42IDE4Ni45NiwtMTgzLjYgMTg2Ljk2LC0xOTUuNiAxODYuOTYsLTE5NS42IDE4Ni45NiwtMjAxLjYgMTgwLjk2LC0yMDcuNiAxNzQuOTYsLTIwNy42Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTQ3LjQ3IiB5PSItMTg2LjI1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5HUEk8L3RleHQ+CjwvZz4KPCEtLSBuMyAtLT4KPGcgaWQ9Im5vZGU0IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMzwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0xMjcuODIsLTEyMS44QzEyNy44MiwtMTIxLjggNjYuMTEsLTEyMS44IDY2LjExLC0xMjEuOCA2MC4xMSwtMTIxLjggNTQuMTEsLTExNS44IDU0LjExLC0xMDkuOCA1NC4xMSwtMTA5LjggNTQuMTEsLTk3LjggNTQuMTEsLTk3LjggNTQuMTEsLTkxLjggNjAuMTEsLTg1LjggNjYuMTEsLTg1LjggNjYuMTEsLTg1LjggMTI3LjgyLC04NS44IDEyNy44MiwtODUuOCAxMzMuODIsLTg1LjggMTM5LjgyLC05MS44IDEzOS44MiwtOTcuOCAxMzkuODIsLTk3LjggMTM5LjgyLC0xMDkuOCAxMzkuODIsLTEwOS44IDEzOS44MiwtMTE1LjggMTMzLjgyLC0xMjEuOCAxMjcuODIsLTEyMS44Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNjYuMzUiIHk9Ii0xMDAuNDUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPkluZGljYXRvcjwvdGV4dD4KPC9nPgo8IS0tIG40IC0tPgo8ZyBpZD0ibm9kZTUiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm40PC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTQzLjkyLC0zNkM0My45MiwtMzYgMTIsLTM2IDEyLC0zNiA2LC0zNiAwLC0zMCAwLC0yNCAwLC0yNCAwLC0xMiAwLC0xMiAwLC02IDYsMCAxMiwwIDEyLDAgNDMuOTIsMCA0My45MiwwIDQ5LjkyLDAgNTUuOTIsLTYgNTUuOTIsLTEyIDU1LjkyLC0xMiA1NS45MiwtMjQgNTUuOTIsLTI0IDU1LjkyLC0zMCA0OS45MiwtMzYgNDMuOTIsLTM2Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTIuMjQiIHk9Ii0xNC42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+WWVhcjwvdGV4dD4KPC9nPgo8IS0tIG41IC0tPgo8ZyBpZD0ibm9kZTYiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm41PC90aXRsZT4KPHBhdGggZmlsbD0iI2YwZjFmMyIgc3Ryb2tlPSIjNzc4MjhjIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTIxNi43NywtMzZDMjE2Ljc3LC0zNiAxMTcuMTYsLTM2IDExNy4xNiwtMzYgMTExLjE2LC0zNiAxMDUuMTYsLTMwIDEwNS4xNiwtMjQgMTA1LjE2LC0yNCAxMDUuMTYsLTEyIDEwNS4xNiwtMTIgMTA1LjE2LC02IDExMS4xNiwwIDExNy4xNiwwIDExNy4xNiwwIDIxNi43NywwIDIxNi43NywwIDIyMi43NywwIDIyOC43NywtNiAyMjguNzcsLTEyIDIyOC43NywtMTIgMjI4Ljc3LC0yNCAyMjguNzcsLTI0IDIyOC43NywtMzAgMjIyLjc3LC0zNiAyMTYuNzcsLTM2Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTE3LjQiIHk9Ii0xNC42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzMyM2Y0YiI+TnVtZXJpYyB2YWx1ZTwvdGV4dD4KPC9nPgo8IS0tIG42IC0tPgo8ZyBpZD0ibm9kZTciIGNsYXNzPSJub2RlIj4KPHRpdGxlPm42PC90aXRsZT4KPHBhdGggZmlsbD0iI2YwZjFmMyIgc3Ryb2tlPSIjNzc4MjhjIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTMxNS45MywtMjA3LjZDMzE1LjkzLC0yMDcuNiAyMjIsLTIwNy42IDIyMiwtMjA3LjYgMjE2LC0yMDcuNiAyMTAsLTIwMS42IDIxMCwtMTk1LjYgMjEwLC0xOTUuNiAyMTAsLTE4My42IDIxMCwtMTgzLjYgMjEwLC0xNzcuNiAyMTYsLTE3MS42IDIyMiwtMTcxLjYgMjIyLC0xNzEuNiAzMTUuOTMsLTE3MS42IDMxNS45MywtMTcxLjYgMzIxLjkzLC0xNzEuNiAzMjcuOTMsLTE3Ny42IDMyNy45MywtMTgzLjYgMzI3LjkzLC0xODMuNiAzMjcuOTMsLTE5NS42IDMyNy45MywtMTk1LjYgMzI3LjkzLC0yMDEuNiAzMjEuOTMsLTIwNy42IDMxNS45MywtMjA3LjYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyMjIuMjQiIHk9Ii0xODYuMjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMzMjNmNGIiPkNvdW50cnkgY29kZTwvdGV4dD4KPC9nPgo8L2c+Cjwvc3ZnPgo=",
  "figures/overview/formal-geographic-knowledge-graph-model.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSIxNTEzIgogdmlld0JveD0iMC4wMCAwLjAwIDQxNS4wMCAzMjIuMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgo8ZyBpZD0iZ3JhcGgwIiBjbGFzcz0iZ3JhcGgiIHRyYW5zZm9ybT0ic2NhbGUoMSAxKSByb3RhdGUoMCkgdHJhbnNsYXRlKDE0LjQgMzA3LjgpIj4KPHRpdGxlPk92ZXJ2aWV3PC90aXRsZT4KPHBvbHlnb24gZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBwb2ludHM9Ii0xNC40LDE0LjQgLTE0LjQsLTMwNy44IDQwMC4xNSwtMzA3LjggNDAwLjE1LDE0LjQgLTE0LjQsMTQuNCIvPgo8IS0tIG4wJiM0NTsmZ3Q7bjEgLS0+CjxnIGlkPSJlZGdlMSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMjMwLjI2LC0xNzEuMDJDMjI1LjYxLC0xNjEuMSAyMTguODYsLTE0OC45IDIxMC40NSwtMTM5LjggMjA1LjkyLC0xMzQuOSAyMDAuNTgsLTEzMC4zNyAxOTUuMDUsLTEyNi4zIi8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjE5Ni44NywtMTI0LjQ1IDE4OS40MiwtMTIyLjM4IDE5My45NSwtMTI4LjY1IDE5Ni44NywtMTI0LjQ1Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjIwLjU1IiB5PSItMTQyLjEiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoGlzIHJlcHJlc2VudGVkIGJ5wqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4xJiM0NTsmZ3Q7bjIgLS0+CjxnIGlkPSJlZGdlMiIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjEmIzQ1OyZndDtuMjwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMTI3LjAyLC05Ny4zNEMxMDcuNDQsLTkyLjQ3IDgyLjU2LC04My41NyA2NS41MSwtNjcuOCA1OC43NywtNjEuNTcgNTMuODEsLTUyLjk2IDUwLjI2LC00NC43Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjUyLjY3LC00My44NSA0Ny42NywtMzcuOTUgNDcuOSwtNDUuNjkgNTIuNjcsLTQzLjg1Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNjUuNTEiIHk9Ii01Ni4zIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBoYXMgbG9jYXRpb27CoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjEmIzQ1OyZndDtuMyAtLT4KPGcgaWQ9ImVkZ2UzIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMSYjNDU7Jmd0O24zPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHN0cm9rZS1kYXNoYXJyYXk9IjUsMiIgZD0iTTE1Ny40NSwtODUuNDRDMTU3LjQ1LC03My44NiAxNTcuNDUsLTU4LjQzIDE1Ny40NSwtNDUuMzYiLz4KPHBvbHlnb24gZmlsbD0iIzY5NzQ4MCIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMTYwLC00NS4zNyAxNTcuNDUsLTM4LjA3IDE1NC44OSwtNDUuMzcgMTYwLC00NS4zNyIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjE1Ny40NSIgeT0iLTU2LjMiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzNlNDk1NCI+wqDCoGhhcyB0aW1lwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4xJiM0NTsmZ3Q7bjQgLS0+CjxnIGlkPSJlZGdlNCIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjEmIzQ1OyZndDtuNDwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMTg3Ljg1LC05Mi4zNEMyMDEuMTYsLTg2LjY0IDIxNi4yNywtNzguNTIgMjI3LjQ1LC02Ny44IDIzNC4yNiwtNjEuMjcgMjM5LjgsLTUyLjYzIDI0NC4wNSwtNDQuNDQiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMjQ2LjI2LC00NS43NCAyNDcuMTIsLTM4LjA1IDI0MS42NSwtNDMuNTIgMjQ2LjI2LC00NS43NCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjIzNy45OCIgeT0iLTU2LjMiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoGhhcyBhdHRyaWJ1dGXCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjUmIzQ1OyZndDtuMSAtLT4KPGcgaWQ9ImVkZ2U1IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uNSYjNDU7Jmd0O24xPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik03NCwtMTcxLjAyQzcyLjUxLC0xNjEuMDkgNzIuNTEsLTE0OC44OSA3OC40MiwtMTM5LjggODcuNDcsLTEyNS45IDEwMy40MywtMTE3LjQ4IDExOC42NiwtMTEyLjM5Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjExOS4wOCwtMTE0Ljk0IDEyNS4zNCwtMTEwLjQgMTE3LjYxLC0xMTAuMDQgMTE5LjA4LC0xMTQuOTQiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI3OC40MiIgeT0iLTE0Mi4xIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBjb25uZWN0cyBzdWNjZXNzaXZlwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG42JiM0NTsmZ3Q7bjAgLS0+CjxnIGlkPSJlZGdlNiIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjYmIzQ1OyZndDtuMDwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMjM3LjQ1LC0yNTcuMDRDMjM3LjQ1LC0yNDUuNDYgMjM3LjQ1LC0yMzAuMDMgMjM3LjQ1LC0yMTYuOTYiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMjQwLC0yMTYuOTcgMjM3LjQ1LC0yMDkuNjcgMjM0Ljg5LC0yMTYuOTcgMjQwLC0yMTYuOTciLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyMzcuNDUiIHk9Ii0yMjcuOSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgbGlua3MgZ2VvZ3JhcGhpYyBvYmplY3RzwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wIC0tPgo8ZyBpZD0ibm9kZTEiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4wPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTMwMS4zNCwtMjA3LjZDMzAxLjM0LC0yMDcuNiAxNzMuNTYsLTIwNy42IDE3My41NiwtMjA3LjYgMTY3LjU2LC0yMDcuNiAxNjEuNTYsLTIwMS42IDE2MS41NiwtMTk1LjYgMTYxLjU2LC0xOTUuNiAxNjEuNTYsLTE4My42IDE2MS41NiwtMTgzLjYgMTYxLjU2LC0xNzcuNiAxNjcuNTYsLTE3MS42IDE3My41NiwtMTcxLjYgMTczLjU2LC0xNzEuNiAzMDEuMzQsLTE3MS42IDMwMS4zNCwtMTcxLjYgMzA3LjM0LC0xNzEuNiAzMTMuMzQsLTE3Ny42IDMxMy4zNCwtMTgzLjYgMzEzLjM0LC0xODMuNiAzMTMuMzQsLTE5NS42IDMxMy4zNCwtMTk1LjYgMzEzLjM0LC0yMDEuNiAzMDcuMzQsLTIwNy42IDMwMS4zNCwtMjA3LjYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxNzMuOCIgeT0iLTE4Ni4yNSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+R2VvZ3JhcGhpYyBvYmplY3Q8L3RleHQ+CjwvZz4KPCEtLSBuMSAtLT4KPGcgaWQ9Im5vZGUyIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMTwvdGl0bGU+CjxwYXRoIGZpbGw9IiNjYmUzZTkiIHN0cm9rZT0iIzMxNWE2OCIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0xNzUuNDIsLTEyMS44QzE3NS40MiwtMTIxLjggMTM5LjQ4LC0xMjEuOCAxMzkuNDgsLTEyMS44IDEzMy40OCwtMTIxLjggMTI3LjQ4LC0xMTUuOCAxMjcuNDgsLTEwOS44IDEyNy40OCwtMTA5LjggMTI3LjQ4LC05Ny44IDEyNy40OCwtOTcuOCAxMjcuNDgsLTkxLjggMTMzLjQ4LC04NS44IDEzOS40OCwtODUuOCAxMzkuNDgsLTg1LjggMTc1LjQyLC04NS44IDE3NS40MiwtODUuOCAxODEuNDIsLTg1LjggMTg3LjQyLC05MS44IDE4Ny40MiwtOTcuOCAxODcuNDIsLTk3LjggMTg3LjQyLC0xMDkuOCAxODcuNDIsLTEwOS44IDE4Ny40MiwtMTE1LjggMTgxLjQyLC0xMjEuOCAxNzUuNDIsLTEyMS44Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTM5LjcyIiB5PSItMTAwLjQ1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTYzYzQ4Ij5TdGF0ZTwvdGV4dD4KPC9nPgo8IS0tIG4yIC0tPgo8ZyBpZD0ibm9kZTMiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4yPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTcyLjg5LC0zNkM3Mi44OSwtMzYgMTIsLTM2IDEyLC0zNiA2LC0zNiAwLC0zMCAwLC0yNCAwLC0yNCAwLC0xMiAwLC0xMiAwLC02IDYsMCAxMiwwIDEyLDAgNzIuODksMCA3Mi44OSwwIDc4Ljg5LDAgODQuODksLTYgODQuODksLTEyIDg0Ljg5LC0xMiA4NC44OSwtMjQgODQuODksLTI0IDg0Ljg5LC0zMCA3OC44OSwtMzYgNzIuODksLTM2Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTIuMjQiIHk9Ii0xNC42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+TG9jYXRpb248L3RleHQ+CjwvZz4KPCEtLSBuMyAtLT4KPGcgaWQ9Im5vZGU0IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMzwvdGl0bGU+CjxwYXRoIGZpbGw9IiNmMGYxZjMiIHN0cm9rZT0iIzc3ODI4YyIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0xNzQuNjEsLTM2QzE3NC42MSwtMzYgMTQwLjI5LC0zNiAxNDAuMjksLTM2IDEzNC4yOSwtMzYgMTI4LjI5LC0zMCAxMjguMjksLTI0IDEyOC4yOSwtMjQgMTI4LjI5LC0xMiAxMjguMjksLTEyIDEyOC4yOSwtNiAxMzQuMjksMCAxNDAuMjksMCAxNDAuMjksMCAxNzQuNjEsMCAxNzQuNjEsMCAxODAuNjEsMCAxODYuNjEsLTYgMTg2LjYxLC0xMiAxODYuNjEsLTEyIDE4Ni42MSwtMjQgMTg2LjYxLC0yNCAxODYuNjEsLTMwIDE4MC42MSwtMzYgMTc0LjYxLC0zNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjE0MC41MyIgeT0iLTE0LjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMzIzZjRiIj5UaW1lPC90ZXh0Pgo8L2c+CjwhLS0gbjQgLS0+CjxnIGlkPSJub2RlNSIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjQ8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMjg0Ljg5LC0zNkMyODQuODksLTM2IDIyNCwtMzYgMjI0LC0zNiAyMTgsLTM2IDIxMiwtMzAgMjEyLC0yNCAyMTIsLTI0IDIxMiwtMTIgMjEyLC0xMiAyMTIsLTYgMjE4LDAgMjI0LDAgMjI0LDAgMjg0Ljg5LDAgMjg0Ljg5LDAgMjkwLjg5LDAgMjk2Ljg5LC02IDI5Ni44OSwtMTIgMjk2Ljg5LC0xMiAyOTYuODksLTI0IDI5Ni44OSwtMjQgMjk2Ljg5LC0zMCAyOTAuODksLTM2IDI4NC44OSwtMzYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyMjQuMjQiIHk9Ii0xNC42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+QXR0cmlidXRlPC90ZXh0Pgo8L2c+CjwhLS0gbjUgLS0+CjxnIGlkPSJub2RlNiIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjU8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMTA1LjI3LC0yMDcuNkMxMDUuMjcsLTIwNy42IDUxLjYyLC0yMDcuNiA1MS42MiwtMjA3LjYgNDUuNjIsLTIwNy42IDM5LjYyLC0yMDEuNiAzOS42MiwtMTk1LjYgMzkuNjIsLTE5NS42IDM5LjYyLC0xODMuNiAzOS42MiwtMTgzLjYgMzkuNjIsLTE3Ny42IDQ1LjYyLC0xNzEuNiA1MS42MiwtMTcxLjYgNTEuNjIsLTE3MS42IDEwNS4yNywtMTcxLjYgMTA1LjI3LC0xNzEuNiAxMTEuMjcsLTE3MS42IDExNy4yNywtMTc3LjYgMTE3LjI3LC0xODMuNiAxMTcuMjcsLTE4My42IDExNy4yNywtMTk1LjYgMTE3LjI3LC0xOTUuNiAxMTcuMjcsLTIwMS42IDExMS4yNywtMjA3LjYgMTA1LjI3LC0yMDcuNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjUxLjg2IiB5PSItMTg2LjI1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5DaGFuZ2U8L3RleHQ+CjwvZz4KPCEtLSBuNiAtLT4KPGcgaWQ9Im5vZGU3IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uNjwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0yNjYuMjksLTI5My40QzI2Ni4yOSwtMjkzLjQgMjA4LjYxLC0yOTMuNCAyMDguNjEsLTI5My40IDIwMi42MSwtMjkzLjQgMTk2LjYxLC0yODcuNCAxOTYuNjEsLTI4MS40IDE5Ni42MSwtMjgxLjQgMTk2LjYxLC0yNjkuNCAxOTYuNjEsLTI2OS40IDE5Ni42MSwtMjYzLjQgMjAyLjYxLC0yNTcuNCAyMDguNjEsLTI1Ny40IDIwOC42MSwtMjU3LjQgMjY2LjI5LC0yNTcuNCAyNjYuMjksLTI1Ny40IDI3Mi4yOSwtMjU3LjQgMjc4LjI5LC0yNjMuNCAyNzguMjksLTI2OS40IDI3OC4yOSwtMjY5LjQgMjc4LjI5LC0yODEuNCAyNzguMjksLTI4MS40IDI3OC4yOSwtMjg3LjQgMjcyLjI5LC0yOTMuNCAyNjYuMjksLTI5My40Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjA4Ljg1IiB5PSItMjcyLjA1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5SZWxhdGlvbjwvdGV4dD4KPC9nPgo8L2c+Cjwvc3ZnPgo=",
  "figures/overview/geographic-evolutionary-knowledge-graph.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSIxMzAzIgogdmlld0JveD0iMC4wMCAwLjAwIDUwMy4wMCAzMzYuMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgo8ZyBpZD0iZ3JhcGgwIiBjbGFzcz0iZ3JhcGgiIHRyYW5zZm9ybT0ic2NhbGUoMSAxKSByb3RhdGUoMCkgdHJhbnNsYXRlKDE0LjQgMzIxLjYpIj4KPHRpdGxlPk92ZXJ2aWV3PC90aXRsZT4KPHBvbHlnb24gZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBwb2ludHM9Ii0xNC40LDE0LjQgLTE0LjQsLTMyMS42IDQ4OC4xMiwtMzIxLjYgNDg4LjEyLDE0LjQgLTE0LjQsMTQuNCIvPgo8IS0tIG4wJiM0NTsmZ3Q7bjAgLS0+CjxnIGlkPSJlZGdlOCIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMDwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMzAyLjMzLC0yOTguNDZDMzE1LjExLC0yOTcuOTMgMzI0Ljc4LC0yOTQuODQgMzI0Ljc4LC0yODkuMiAzMjQuNzgsLTI4NC45NyAzMTkuMzQsLTI4Mi4xOCAzMTEuMjMsLTI4MC44MiIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIzMTEuNTYsLTI3OC4yOSAzMDQuMDUsLTI4MC4xMSAzMTEuMDYsLTI4My4zNyAzMTEuNTYsLTI3OC4yOSIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjMyNC43OCIgeT0iLTI4NC42IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBsb2dpY2FsIG9yIGNhdXNhbCByZWxhdGlvbsKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O24xIC0tPgo8ZyBpZD0iZWRnZTEiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjE8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTIwNS44NCwtMjc3LjM2QzE4NC40MSwtMjcxLjYyIDE1OS4yNCwtMjYzLjU4IDEzNy43OSwtMjUzLjIgMTE1LjY1LC0yNDIuNDkgOTIuOTYsLTIyNi41OSA3NS45NCwtMjEzLjUiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iNzcuNjksLTIxMS42MyA3MC4zNywtMjA5LjE1IDc0LjU0LC0yMTUuNjYgNzcuNjksLTIxMS42MyIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjEzNy43OSIgeT0iLTI0MS43IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBzdWJqZWN0IG9yIG9iamVjdMKgwqA8L3RleHQ+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTUwLjI2IiB5PSItMjI3LjkiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoHBhcnRpY2lwYXRlc8KgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O24yIC0tPgo8ZyBpZD0iZWRnZTIiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjI8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTI1Mi44MSwtMjcwLjg2QzI1Mi4xNiwtMjU4LjI2IDI1MS44NCwtMjQwLjgyIDI1My42NSwtMjI1LjYgMjUzLjk5LC0yMjIuNjggMjU0LjUsLTIxOS42NiAyNTUuMDksLTIxNi42NiIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIyNTcuNTcsLTIxNy4yNyAyNTYuNjgsLTIwOS41OCAyNTIuNTksLTIxNi4xNCAyNTcuNTcsLTIxNy4yNyIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjI1My42NSIgeT0iLTIzNC44IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBoYXMgYWN0aXZpdHnCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAmIzQ1OyZndDtuMyAtLT4KPGcgaWQ9ImVkZ2UzIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24zPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0zMDEuOTcsLTI3OC42MUMzMTUuNjEsLTI3My40MiAzMjguOTYsLTI2NS40NSAzMzcuMDksLTI1My4yIDM1MC4zLC0yMzMuMjkgMzQ2LjQ3LC0xODcuNjMgMzI0LjA5LC0xMzkuOCAzMjIuMzgsLTEzNi4xNCAzMjAuMTYsLTEzMi41OSAzMTcuNywtMTI5LjIzIi8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjMxOS43LC0xMjcuNjQgMzEzLjEyLC0xMjMuNTggMzE1LjczLC0xMzAuODYgMzE5LjcsLTEyNy42NCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjM0My45NCIgeT0iLTE4NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgb2NjdXJzIGR1cmluZ8KgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMSYjNDU7Jmd0O24xIC0tPgo8ZyBpZD0iZWRnZTciIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4xJiM0NTsmZ3Q7bjE8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTk2LjYsLTE5Ny41N0MxMDkuNDUsLTE5Ny4xMiAxMTkuMTgsLTE5NC40NiAxMTkuMTgsLTE4OS42IDExOS4xOCwtMTg1Ljk2IDExMy43MSwtMTgzLjU1IDEwNS41NSwtMTgyLjM4Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjEwNS44MSwtMTc5Ljg0IDk4LjMyLC0xODEuNzcgMTA1LjM4LC0xODQuOTMgMTA1LjgxLC0xNzkuODQiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMTkuMTgiIHk9Ii0xODUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoGV2b2x2ZXMgaW50b8KgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMSYjNDU7Jmd0O24zIC0tPgo8ZyBpZD0iZWRnZTQiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4xJiM0NTsmZ3Q7bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTk2LjU5LC0xODAuNzJDMTI2LjkxLC0xNzUgMTY2LjQ0LC0xNjYuMDYgMjAwLjA5LC0xNTMuNiAyMTkuNjYsLTE0Ni4zNSAyNDAuMzMsLTEzNS44MyAyNTcuMTksLTEyNi40MSIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIyNTguMDcsLTEyOC44NSAyNjMuMTUsLTEyMy4wMiAyNTUuNTQsLTEyNC40IDI1OC4wNywtMTI4Ljg1Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjI5LjE5IiB5PSItMTQyLjEiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoGV4aXN0cyBkdXJpbmfCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjEmIzQ1OyZndDtuNCAtLT4KPGcgaWQ9ImVkZ2U1IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMSYjNDU7Jmd0O240PC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik00OC4wOSwtMTcxLjI0QzQ4LjA5LC0xNTkuNjYgNDguMDksLTE0NC4yMyA0OC4wOSwtMTMxLjE2Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjUwLjY1LC0xMzEuMTcgNDguMDksLTEyMy44NyA0NS41NCwtMTMxLjE3IDUwLjY1LC0xMzEuMTciLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI0OC4wOSIgeT0iLTE0Mi4xIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBpbmNsdWRlcyBzcGF0aWFsIG9yIG90aGVywqDCoDwvdGV4dD4KPC9nPgo8IS0tIG40JiM0NTsmZ3Q7bjUgLS0+CjxnIGlkPSJlZGdlNiIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjQmIzQ1OyZndDtuNTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBzdHJva2UtZGFzaGFycmF5PSI1LDIiIGQ9Ik00OC4wOSwtODUuNDRDNDguMDksLTczLjg2IDQ4LjA5LC01OC40MyA0OC4wOSwtNDUuMzYiLz4KPHBvbHlnb24gZmlsbD0iIzY5NzQ4MCIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iNTAuNjUsLTQ1LjM3IDQ4LjA5LC0zOC4wNyA0NS41NCwtNDUuMzcgNTAuNjUsLTQ1LjM3Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNDguMDkiIHk9Ii01Ni4zIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMzZTQ5NTQiPsKgwqBleGFtcGxlIHNwYXRpYWwgdmFsdWXCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAgLS0+CjxnIGlkPSJub2RlMSIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjA8L3RpdGxlPgo8cGF0aCBmaWxsPSIjY2JlM2U5IiBzdHJva2U9IiMzMTVhNjgiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMjg5Ljc4LC0zMDcuMkMyODkuNzgsLTMwNy4yIDIxOC40LC0zMDcuMiAyMTguNCwtMzA3LjIgMjEyLjQsLTMwNy4yIDIwNi40LC0zMDEuMiAyMDYuNCwtMjk1LjIgMjA2LjQsLTI5NS4yIDIwNi40LC0yODMuMiAyMDYuNCwtMjgzLjIgMjA2LjQsLTI3Ny4yIDIxMi40LC0yNzEuMiAyMTguNCwtMjcxLjIgMjE4LjQsLTI3MS4yIDI4OS43OCwtMjcxLjIgMjg5Ljc4LC0yNzEuMiAyOTUuNzgsLTI3MS4yIDMwMS43OCwtMjc3LjIgMzAxLjc4LC0yODMuMiAzMDEuNzgsLTI4My4yIDMwMS43OCwtMjk1LjIgMzAxLjc4LC0yOTUuMiAzMDEuNzgsLTMwMS4yIDI5NS43OCwtMzA3LjIgMjg5Ljc4LC0zMDcuMiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjIxOC42NCIgeT0iLTI4NS44NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE2M2M0OCI+R2VvJiM0NTtldmVudDwvdGV4dD4KPC9nPgo8IS0tIG4xIC0tPgo8ZyBpZD0ibm9kZTIiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4xPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTg0LjE4LC0yMDcuNkM4NC4xOCwtMjA3LjYgMTIsLTIwNy42IDEyLC0yMDcuNiA2LC0yMDcuNiAwLC0yMDEuNiAwLC0xOTUuNiAwLC0xOTUuNiAwLC0xODMuNiAwLC0xODMuNiAwLC0xNzcuNiA2LC0xNzEuNiAxMiwtMTcxLjYgMTIsLTE3MS42IDg0LjE4LC0xNzEuNiA4NC4xOCwtMTcxLjYgOTAuMTgsLTE3MS42IDk2LjE4LC0xNzcuNiA5Ni4xOCwtMTgzLjYgOTYuMTgsLTE4My42IDk2LjE4LC0xOTUuNiA5Ni4xOCwtMTk1LjYgOTYuMTgsLTIwMS42IDkwLjE4LC0yMDcuNiA4NC4xOCwtMjA3LjYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMi4yNCIgeT0iLTE4Ni4yNSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+R2VvJiM0NTtlbnRpdHk8L3RleHQ+CjwvZz4KPCEtLSBuMiAtLT4KPGcgaWQ9Im5vZGUzIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMjwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0yODguNTIsLTIwNy42QzI4OC41MiwtMjA3LjYgMjM1LjY2LC0yMDcuNiAyMzUuNjYsLTIwNy42IDIyOS42NiwtMjA3LjYgMjIzLjY2LC0yMDEuNiAyMjMuNjYsLTE5NS42IDIyMy42NiwtMTk1LjYgMjIzLjY2LC0xODMuNiAyMjMuNjYsLTE4My42IDIyMy42NiwtMTc3LjYgMjI5LjY2LC0xNzEuNiAyMzUuNjYsLTE3MS42IDIzNS42NiwtMTcxLjYgMjg4LjUyLC0xNzEuNiAyODguNTIsLTE3MS42IDI5NC41MiwtMTcxLjYgMzAwLjUyLC0xNzcuNiAzMDAuNTIsLTE4My42IDMwMC41MiwtMTgzLjYgMzAwLjUyLC0xOTUuNiAzMDAuNTIsLTE5NS42IDMwMC41MiwtMjAxLjYgMjk0LjUyLC0yMDcuNiAyODguNTIsLTIwNy42Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjM1LjkiIHk9Ii0xODYuMjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPkFjdGl2aXR5PC90ZXh0Pgo8L2c+CjwhLS0gbjMgLS0+CjxnIGlkPSJub2RlNCIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMzM0LjQyLC0xMjEuOEMzMzQuNDIsLTEyMS44IDI1MS43NiwtMTIxLjggMjUxLjc2LC0xMjEuOCAyNDUuNzYsLTEyMS44IDIzOS43NiwtMTE1LjggMjM5Ljc2LC0xMDkuOCAyMzkuNzYsLTEwOS44IDIzOS43NiwtOTcuOCAyMzkuNzYsLTk3LjggMjM5Ljc2LC05MS44IDI0NS43NiwtODUuOCAyNTEuNzYsLTg1LjggMjUxLjc2LC04NS44IDMzNC40MiwtODUuOCAzMzQuNDIsLTg1LjggMzQwLjQyLC04NS44IDM0Ni40MiwtOTEuOCAzNDYuNDIsLTk3LjggMzQ2LjQyLC05Ny44IDM0Ni40MiwtMTA5LjggMzQ2LjQyLC0xMDkuOCAzNDYuNDIsLTExNS44IDM0MC40MiwtMTIxLjggMzM0LjQyLC0xMjEuOCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjI1MiIgeT0iLTEwMC40NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+VGltZSBwZXJpb2Q8L3RleHQ+CjwvZz4KPCEtLSBuNCAtLT4KPGcgaWQ9Im5vZGU1IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uNDwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik03OC4xNCwtMTIxLjhDNzguMTQsLTEyMS44IDE4LjA0LC0xMjEuOCAxOC4wNCwtMTIxLjggMTIuMDQsLTEyMS44IDYuMDQsLTExNS44IDYuMDQsLTEwOS44IDYuMDQsLTEwOS44IDYuMDQsLTk3LjggNi4wNCwtOTcuOCA2LjA0LC05MS44IDEyLjA0LC04NS44IDE4LjA0LC04NS44IDE4LjA0LC04NS44IDc4LjE0LC04NS44IDc4LjE0LC04NS44IDg0LjE0LC04NS44IDkwLjE0LC05MS44IDkwLjE0LC05Ny44IDkwLjE0LC05Ny44IDkwLjE0LC0xMDkuOCA5MC4xNCwtMTA5LjggOTAuMTQsLTExNS44IDg0LjE0LC0xMjEuOCA3OC4xNCwtMTIxLjgiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxOC4yOCIgeT0iLTEwMC40NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+UHJvcGVydHk8L3RleHQ+CjwvZz4KPCEtLSBuNSAtLT4KPGcgaWQ9Im5vZGU2IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uNTwvdGl0bGU+CjxwYXRoIGZpbGw9IiNmMGYxZjMiIHN0cm9rZT0iIzc3ODI4YyIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik02NC40NSwtMzZDNjQuNDUsLTM2IDMxLjczLC0zNiAzMS43MywtMzYgMjUuNzMsLTM2IDE5LjczLC0zMCAxOS43MywtMjQgMTkuNzMsLTI0IDE5LjczLC0xMiAxOS43MywtMTIgMTkuNzMsLTYgMjUuNzMsMCAzMS43MywwIDMxLjczLDAgNjQuNDUsMCA2NC40NSwwIDcwLjQ1LDAgNzYuNDUsLTYgNzYuNDUsLTEyIDc2LjQ1LC0xMiA3Ni40NSwtMjQgNzYuNDUsLTI0IDc2LjQ1LC0zMCA3MC40NSwtMzYgNjQuNDUsLTM2Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMzEuOTciIHk9Ii0xNC42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzMyM2Y0YiI+QXJlYTwvdGV4dD4KPC9nPgo8L2c+Cjwvc3ZnPgo=",
  "figures/overview/eventkg.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSI3NTIiCiB2aWV3Qm94PSIwLjAwIDAuMDAgNjEyLjAwIDIzNi4wMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CjxnIGlkPSJncmFwaDAiIGNsYXNzPSJncmFwaCIgdHJhbnNmb3JtPSJzY2FsZSgxIDEpIHJvdGF0ZSgwKSB0cmFuc2xhdGUoMTQuNCAyMjIpIj4KPHRpdGxlPk92ZXJ2aWV3PC90aXRsZT4KPHBvbHlnb24gZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBwb2ludHM9Ii0xNC40LDE0LjQgLTE0LjQsLTIyMiA1OTcuNSwtMjIyIDU5Ny41LDE0LjQgLTE0LjQsMTQuNCIvPgo8IS0tIG4wJiM0NTsmZ3Q7bjAgLS0+CjxnIGlkPSJlZGdlNCIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMDwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMTU2LjUyLC0xOTcuNTZDMTY5LjM1LC0xOTcuMDcgMTc5LjAyLC0xOTQuNDIgMTc5LjAyLC0xODkuNiAxNzkuMDIsLTE4NS45OSAxNzMuNTgsLTE4My41OSAxNjUuNDQsLTE4Mi40MSIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIxNjUuNzMsLTE3OS44NyAxNTguMjMsLTE4MS43OSAxNjUuMjksLTE4NC45NiAxNjUuNzMsLTE3OS44NyIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjE3OS4wMiIgeT0iLTE4NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgc286aGFzU3ViRXZlbnTCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAmIzQ1OyZndDtuMSAtLT4KPGcgaWQ9ImVkZ2UxIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24xPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjM2Y1ZTY5IiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0xMjkuMzQsLTE3MUMxNDIuMDIsLTE2MS4zIDE1OC40LC0xNDkuMzMgMTczLjc1LC0xMzkuOCAxODEuMTQsLTEzNS4yMSAxODkuMTksLTEzMC42NiAxOTcuMDgsLTEyNi40NCIvPgo8cG9seWdvbiBmaWxsPSJub25lIiBzdHJva2U9IiMzZjVlNjkiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIxOTguMDksLTEyOC44IDIwMy4zNiwtMTIzLjE0IDE5NS43MSwtMTI0LjI3IDE5OC4wOSwtMTI4LjgiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxNzMuNzUiIHk9Ii0xNDIuMSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgcmRmczpzdWJDbGFzc09mwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjIgLS0+CjxnIGlkPSJlZGdlMiIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMjwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNNjUuMDQsLTE3MS4wNEM1OC4zNSwtMTY2LjM3IDUyLjMzLC0xNjAuNjEgNDguMzIsLTE1My42IDQ0LjQ2LC0xNDYuODMgNDMuMzQsLTEzOC42MyA0My41LC0xMzAuODkiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iNDYuMDMsLTEzMS4zMyA0NC4wNSwtMTIzLjg2IDQwLjkzLC0xMzAuOTQgNDYuMDMsLTEzMS4zMyIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjQ4LjMyIiB5PSItMTQyLjEiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoHNlbTpoYXNQbGFjZcKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMSYjNDU7Jmd0O24zIC0tPgo8ZyBpZD0iZWRnZTMiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4xJiM0NTsmZ3Q7bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgc3Ryb2tlLWRhc2hhcnJheT0iNSwyIiBkPSJNMjQxLjExLC04NS40NEMyNDEuMTEsLTczLjg2IDI0MS4xMSwtNTguNDMgMjQxLjExLC00NS4zNiIvPgo8cG9seWdvbiBmaWxsPSIjNjk3NDgwIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIyNDMuNjcsLTQ1LjM3IDI0MS4xMSwtMzguMDcgMjM4LjU2LC00NS4zNyAyNDMuNjcsLTQ1LjM3Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjQxLjExIiB5PSItNTYuMyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjM2U0OTU0Ij7CoMKgc2VtOmhhc0JlZ2luVGltZVN0YW1wwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG40JiM0NTsmZ3Q7bjEgLS0+CjxnIGlkPSJlZGdlNSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjQmIzQ1OyZndDtuMTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMzU3LjIzLC0xNzEuMDZDMzQzLjA1LC0xNjYuMDggMzI4LjE2LC0xNjAuMTkgMzE0LjgxLC0xNTMuNiAyOTkuODYsLTE0Ni4yMSAyODQuMzIsLTEzNi4zMSAyNzEuMzksLTEyNy4zNSIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIyNzIuOTUsLTEyNS4zMiAyNjUuNTEsLTEyMy4yIDI3MCwtMTI5LjUgMjcyLjk1LC0xMjUuMzIiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIzMTQuODEiIHk9Ii0xNDIuMSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgc3ViamVjdCBvciBvYmplY3TCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjQmIzQ1OyZndDtuNSAtLT4KPGcgaWQ9ImVkZ2U2IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uNCYjNDU7Jmd0O241PC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHN0cm9rZS1kYXNoYXJyYXk9IjUsMiIgZD0iTTQyMi4zMywtMTcxLjI0QzQyNi41NSwtMTU5LjQ0IDQzMi4yMSwtMTQzLjYzIDQzNi45NSwtMTMwLjQiLz4KPHBvbHlnb24gZmlsbD0iIzY5NzQ4MCIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iNDM5LjI3LC0xMzEuNSA0MzkuMzIsLTEyMy43NyA0MzQuNDYsLTEyOS43OCA0MzkuMjcsLTEzMS41Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNDMyLjkxIiB5PSItMTQyLjEiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzNlNDk1NCI+wqDCoHJlY29yZHMgdGVtcG9yYWwgdmFsaWRpdHnCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAgLS0+CjxnIGlkPSJub2RlMSIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjA8L3RpdGxlPgo8cGF0aCBmaWxsPSIjY2JlM2U5IiBzdHJva2U9IiMzMTVhNjgiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMTQ0LjAyLC0yMDcuNkMxNDQuMDIsLTIwNy42IDcwLjIsLTIwNy42IDcwLjIsLTIwNy42IDY0LjIsLTIwNy42IDU4LjIsLTIwMS42IDU4LjIsLTE5NS42IDU4LjIsLTE5NS42IDU4LjIsLTE4My42IDU4LjIsLTE4My42IDU4LjIsLTE3Ny42IDY0LjIsLTE3MS42IDcwLjIsLTE3MS42IDcwLjIsLTE3MS42IDE0NC4wMiwtMTcxLjYgMTQ0LjAyLC0xNzEuNiAxNTAuMDIsLTE3MS42IDE1Ni4wMiwtMTc3LjYgMTU2LjAyLC0xODMuNiAxNTYuMDIsLTE4My42IDE1Ni4wMiwtMTk1LjYgMTU2LjAyLC0xOTUuNiAxNTYuMDIsLTIwMS42IDE1MC4wMiwtMjA3LjYgMTQ0LjAyLC0yMDcuNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjcwLjQ0IiB5PSItMTg2LjI1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTYzYzQ4Ij5zZW06RXZlbnQ8L3RleHQ+CjwvZz4KPCEtLSBuMSAtLT4KPGcgaWQ9Im5vZGUyIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMTwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0yNzQuNzksLTEyMS44QzI3NC43OSwtMTIxLjggMjA3LjQzLC0xMjEuOCAyMDcuNDMsLTEyMS44IDIwMS40MywtMTIxLjggMTk1LjQzLC0xMTUuOCAxOTUuNDMsLTEwOS44IDE5NS40MywtMTA5LjggMTk1LjQzLC05Ny44IDE5NS40MywtOTcuOCAxOTUuNDMsLTkxLjggMjAxLjQzLC04NS44IDIwNy40MywtODUuOCAyMDcuNDMsLTg1LjggMjc0Ljc5LC04NS44IDI3NC43OSwtODUuOCAyODAuNzksLTg1LjggMjg2Ljc5LC05MS44IDI4Ni43OSwtOTcuOCAyODYuNzksLTk3LjggMjg2Ljc5LC0xMDkuOCAyODYuNzksLTEwOS44IDI4Ni43OSwtMTE1LjggMjgwLjc5LC0xMjEuOCAyNzQuNzksLTEyMS44Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjA3LjY3IiB5PSItMTAwLjQ1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5zZW06Q29yZTwvdGV4dD4KPC9nPgo8IS0tIG4yIC0tPgo8ZyBpZD0ibm9kZTMiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4yPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTg0LjIyLC0xMjEuOEM4NC4yMiwtMTIxLjggMTIsLTEyMS44IDEyLC0xMjEuOCA2LC0xMjEuOCAwLC0xMTUuOCAwLC0xMDkuOCAwLC0xMDkuOCAwLC05Ny44IDAsLTk3LjggMCwtOTEuOCA2LC04NS44IDEyLC04NS44IDEyLC04NS44IDg0LjIyLC04NS44IDg0LjIyLC04NS44IDkwLjIyLC04NS44IDk2LjIyLC05MS44IDk2LjIyLC05Ny44IDk2LjIyLC05Ny44IDk2LjIyLC0xMDkuOCA5Ni4yMiwtMTA5LjggOTYuMjIsLTExNS44IDkwLjIyLC0xMjEuOCA4NC4yMiwtMTIxLjgiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMi4yNCIgeT0iLTEwMC40NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+c2VtOlBsYWNlPC90ZXh0Pgo8L2c+CjwhLS0gbjMgLS0+CjxnIGlkPSJub2RlNCIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZjBmMWYzIiBzdHJva2U9IiM3NzgyOGMiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMjc0Ljc5LC0zNkMyNzQuNzksLTM2IDIwNy40MywtMzYgMjA3LjQzLC0zNiAyMDEuNDMsLTM2IDE5NS40MywtMzAgMTk1LjQzLC0yNCAxOTUuNDMsLTI0IDE5NS40MywtMTIgMTk1LjQzLC0xMiAxOTUuNDMsLTYgMjAxLjQzLDAgMjA3LjQzLDAgMjA3LjQzLDAgMjc0Ljc5LDAgMjc0Ljc5LDAgMjgwLjc5LDAgMjg2Ljc5LC02IDI4Ni43OSwtMTIgMjg2Ljc5LC0xMiAyODYuNzksLTI0IDI4Ni43OSwtMjQgMjg2Ljc5LC0zMCAyODAuNzksLTM2IDI3NC43OSwtMzYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyMDcuNjciIHk9Ii0xNC42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzMyM2Y0YiI+U3RhcnQgdGltZTwvdGV4dD4KPC9nPgo8IS0tIG40IC0tPgo8ZyBpZD0ibm9kZTUiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm40PC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTQ4My42MywtMjA3LjZDNDgzLjYzLC0yMDcuNiAzNDguNiwtMjA3LjYgMzQ4LjYsLTIwNy42IDM0Mi42LC0yMDcuNiAzMzYuNiwtMjAxLjYgMzM2LjYsLTE5NS42IDMzNi42LC0xOTUuNiAzMzYuNiwtMTgzLjYgMzM2LjYsLTE4My42IDMzNi42LC0xNzcuNiAzNDIuNiwtMTcxLjYgMzQ4LjYsLTE3MS42IDM0OC42LC0xNzEuNiA0ODMuNjMsLTE3MS42IDQ4My42MywtMTcxLjYgNDg5LjYzLC0xNzEuNiA0OTUuNjMsLTE3Ny42IDQ5NS42MywtMTgzLjYgNDk1LjYzLC0xODMuNiA0OTUuNjMsLTE5NS42IDQ5NS42MywtMTk1LjYgNDk1LjYzLC0yMDEuNiA0ODkuNjMsLTIwNy42IDQ4My42MywtMjA3LjYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIzNDguODQiIHk9Ii0xODYuMjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPmV2ZW50S0cmIzQ1O3M6UmVsYXRpb248L3RleHQ+CjwvZz4KPCEtLSBuNSAtLT4KPGcgaWQ9Im5vZGU2IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uNTwvdGl0bGU+CjxwYXRoIGZpbGw9IiNmMGYxZjMiIHN0cm9rZT0iIzc3ODI4YyIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik00OTEuMDgsLTEyMS44QzQ5MS4wOCwtMTIxLjggNDAxLjE1LC0xMjEuOCA0MDEuMTUsLTEyMS44IDM5NS4xNSwtMTIxLjggMzg5LjE1LC0xMTUuOCAzODkuMTUsLTEwOS44IDM4OS4xNSwtMTA5LjggMzg5LjE1LC05Ny44IDM4OS4xNSwtOTcuOCAzODkuMTUsLTkxLjggMzk1LjE1LC04NS44IDQwMS4xNSwtODUuOCA0MDEuMTUsLTg1LjggNDkxLjA4LC04NS44IDQ5MS4wOCwtODUuOCA0OTcuMDgsLTg1LjggNTAzLjA4LC05MS44IDUwMy4wOCwtOTcuOCA1MDMuMDgsLTk3LjggNTAzLjA4LC0xMDkuOCA1MDMuMDgsLTEwOS44IDUwMy4wOCwtMTE1LjggNDk3LjA4LC0xMjEuOCA0OTEuMDgsLTEyMS44Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNDAxLjM5IiB5PSItMTAwLjQ1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMzIzZjRiIj5UaW1lIGludGVydmFsPC90ZXh0Pgo8L2c+CjwvZz4KPC9zdmc+Cg==",
  "figures/overview/geolink.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSIxMjg0Igogdmlld0JveD0iMC4wMCAwLjAwIDQ4OS4wMCAzMjIuMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgo8ZyBpZD0iZ3JhcGgwIiBjbGFzcz0iZ3JhcGgiIHRyYW5zZm9ybT0ic2NhbGUoMSAxKSByb3RhdGUoMCkgdHJhbnNsYXRlKDE0LjQgMzA3LjgpIj4KPHRpdGxlPk92ZXJ2aWV3PC90aXRsZT4KPHBvbHlnb24gZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBwb2ludHM9Ii0xNC40LDE0LjQgLTE0LjQsLTMwNy44IDQ3NC41OCwtMzA3LjggNDc0LjU4LDE0LjQgLTE0LjQsMTQuNCIvPgo8IS0tIG4wJiM0NTsmZ3Q7bjEgLS0+CjxnIGlkPSJlZGdlMSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMjE5Ljk2LC0yNTcuMDRDMjE5Ljk2LC0yNDUuNDYgMjE5Ljk2LC0yMzAuMDMgMjE5Ljk2LC0yMTYuOTYiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMjIyLjUxLC0yMTYuOTcgMjE5Ljk2LC0yMDkuNjcgMjE3LjQsLTIxNi45NyAyMjIuNTEsLTIxNi45NyIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjIxOS45NiIgeT0iLTIyNy45IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBnYm86aGFzQ3J1aXNlwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4xJiM0NTsmZ3Q7bjIgLS0+CjxnIGlkPSJlZGdlMiIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjEmIzQ1OyZndDtuMjwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMjE5Ljk2LC0xNzEuMjRDMjE5Ljk2LC0xNTkuNjYgMjE5Ljk2LC0xNDQuMjMgMjE5Ljk2LC0xMzEuMTYiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMjIyLjUxLC0xMzEuMTcgMjE5Ljk2LC0xMjMuODcgMjE3LjQsLTEzMS4xNyAyMjIuNTEsLTEzMS4xNyIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjIxOS45NiIgeT0iLTE0Mi4xIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBnYm86aGFzUHJvZ3JhbcKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMiYjNDU7Jmd0O24zIC0tPgo8ZyBpZD0iZWRnZTMiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4yJiM0NTsmZ3Q7bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgc3Ryb2tlLWRhc2hhcnJheT0iNSwyIiBkPSJNMTc3LjY5LC04OS40NkMxNjEuMzcsLTgzLjY2IDE0Mi44MSwtNzYuMjYgMTI2Ljc1LC02Ny44IDExMi43NywtNjAuNDQgOTguMzEsLTUwLjczIDg2LjIsLTQxLjkiLz4KPHBvbHlnb24gZmlsbD0iIzY5NzQ4MCIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iODcuNzYsLTM5Ljg4IDgwLjM3LC0zNy41OCA4NC43MSwtNDMuOTggODcuNzYsLTM5Ljg4Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTI2Ljc1IiB5PSItNTYuMyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjM2U0OTU0Ij7CoMKgZ2JvOmhhc1RpdGxlwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4yJiM0NTsmZ3Q7bjQgLS0+CjxnIGlkPSJlZGdlNCIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjImIzQ1OyZndDtuNDwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBzdHJva2UtZGFzaGFycmF5PSI1LDIiIGQ9Ik0yMTkuOTYsLTg1LjQ0QzIxOS45NiwtNzMuODYgMjE5Ljk2LC01OC40MyAyMTkuOTYsLTQ1LjM2Ii8+Cjxwb2x5Z29uIGZpbGw9IiM2OTc0ODAiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjIyMi41MSwtNDUuMzcgMjE5Ljk2LC0zOC4wNyAyMTcuNCwtNDUuMzcgMjIyLjUxLC00NS4zNyIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjIxOS45NiIgeT0iLTU2LjMiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzNlNDk1NCI+wqDCoGdibzpoYXNBYnN0cmFjdMKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMiYjNDU7Jmd0O241IC0tPgo8ZyBpZD0iZWRnZTUiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4yJiM0NTsmZ3Q7bjU8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgc3Ryb2tlLWRhc2hhcnJheT0iNSwyIiBkPSJNMjYyLjM3LC05Ni40NEMyODUuMTcsLTkxLjQ2IDMxMi44NCwtODIuNzYgMzMzLjk2LC02Ny44IDM0Mi44NiwtNjEuNDkgMzUwLjQ1LC01Mi4yOSAzNTYuMzQsLTQzLjU4Ii8+Cjxwb2x5Z29uIGZpbGw9IiM2OTc0ODAiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjM1OC4zOSwtNDUuMTIgMzYwLjE0LC0zNy41OCAzNTQuMDcsLTQyLjM4IDM1OC4zOSwtNDUuMTIiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIzNDguMzMiIHk9Ii01Ni4zIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMzZTQ5NTQiPsKgwqBnYm86aGFzQWNyb255bcKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCAtLT4KPGcgaWQ9Im5vZGUxIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMDwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0yNDYuMzksLTI5My40QzI0Ni4zOSwtMjkzLjQgMTkzLjUzLC0yOTMuNCAxOTMuNTMsLTI5My40IDE4Ny41MywtMjkzLjQgMTgxLjUzLC0yODcuNCAxODEuNTMsLTI4MS40IDE4MS41MywtMjgxLjQgMTgxLjUzLC0yNjkuNCAxODEuNTMsLTI2OS40IDE4MS41MywtMjYzLjQgMTg3LjUzLC0yNTcuNCAxOTMuNTMsLTI1Ny40IDE5My41MywtMjU3LjQgMjQ2LjM5LC0yNTcuNCAyNDYuMzksLTI1Ny40IDI1Mi4zOSwtMjU3LjQgMjU4LjM5LC0yNjMuNCAyNTguMzksLTI2OS40IDI1OC4zOSwtMjY5LjQgMjU4LjM5LC0yODEuNCAyNTguMzksLTI4MS40IDI1OC4zOSwtMjg3LjQgMjUyLjM5LC0yOTMuNCAyNDYuMzksLTI5My40Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTkzLjc3IiB5PSItMjcyLjA1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5EYXRhc2V0PC90ZXh0Pgo8L2c+CjwhLS0gbjEgLS0+CjxnIGlkPSJub2RlMiIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjE8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMjQyLjc2LC0yMDcuNkMyNDIuNzYsLTIwNy42IDE5Ny4xNSwtMjA3LjYgMTk3LjE1LC0yMDcuNiAxOTEuMTUsLTIwNy42IDE4NS4xNSwtMjAxLjYgMTg1LjE1LC0xOTUuNiAxODUuMTUsLTE5NS42IDE4NS4xNSwtMTgzLjYgMTg1LjE1LC0xODMuNiAxODUuMTUsLTE3Ny42IDE5MS4xNSwtMTcxLjYgMTk3LjE1LC0xNzEuNiAxOTcuMTUsLTE3MS42IDI0Mi43NiwtMTcxLjYgMjQyLjc2LC0xNzEuNiAyNDguNzYsLTE3MS42IDI1NC43NiwtMTc3LjYgMjU0Ljc2LC0xODMuNiAyNTQuNzYsLTE4My42IDI1NC43NiwtMTk1LjYgMjU0Ljc2LC0xOTUuNiAyNTQuNzYsLTIwMS42IDI0OC43NiwtMjA3LjYgMjQyLjc2LC0yMDcuNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjE5Ny4zOSIgeT0iLTE4Ni4yNSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+Q3J1aXNlPC90ZXh0Pgo8L2c+CjwhLS0gbjIgLS0+CjxnIGlkPSJub2RlMyIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjI8L3RpdGxlPgo8cGF0aCBmaWxsPSIjY2JlM2U5IiBzdHJva2U9IiMzMTVhNjgiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMjUwLjAxLC0xMjEuOEMyNTAuMDEsLTEyMS44IDE4OS45LC0xMjEuOCAxODkuOSwtMTIxLjggMTgzLjksLTEyMS44IDE3Ny45LC0xMTUuOCAxNzcuOSwtMTA5LjggMTc3LjksLTEwOS44IDE3Ny45LC05Ny44IDE3Ny45LC05Ny44IDE3Ny45LC05MS44IDE4My45LC04NS44IDE4OS45LC04NS44IDE4OS45LC04NS44IDI1MC4wMSwtODUuOCAyNTAuMDEsLTg1LjggMjU2LjAxLC04NS44IDI2Mi4wMSwtOTEuOCAyNjIuMDEsLTk3LjggMjYyLjAxLC05Ny44IDI2Mi4wMSwtMTA5LjggMjYyLjAxLC0xMDkuOCAyNjIuMDEsLTExNS44IDI1Ni4wMSwtMTIxLjggMjUwLjAxLC0xMjEuOCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjE5MC4xNCIgeT0iLTEwMC40NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE2M2M0OCI+UHJvZ3JhbTwvdGV4dD4KPC9nPgo8IS0tIG4zIC0tPgo8ZyBpZD0ibm9kZTQiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4zPC90aXRsZT4KPHBhdGggZmlsbD0iI2YwZjFmMyIgc3Ryb2tlPSIjNzc4MjhjIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTEwMS45MiwtMzZDMTAxLjkyLC0zNiAxMiwtMzYgMTIsLTM2IDYsLTM2IDAsLTMwIDAsLTI0IDAsLTI0IDAsLTEyIDAsLTEyIDAsLTYgNiwwIDEyLDAgMTIsMCAxMDEuOTIsMCAxMDEuOTIsMCAxMDcuOTIsMCAxMTMuOTIsLTYgMTEzLjkyLC0xMiAxMTMuOTIsLTEyIDExMy45MiwtMjQgMTEzLjkyLC0yNCAxMTMuOTIsLTMwIDEwNy45MiwtMzYgMTAxLjkyLC0zNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjEyLjI0IiB5PSItMTQuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMzMjNmNGIiPlByb2dyYW0gdGl0bGU8L3RleHQ+CjwvZz4KPCEtLSBuNCAtLT4KPGcgaWQ9Im5vZGU1IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uNDwvdGl0bGU+CjxwYXRoIGZpbGw9IiNmMGYxZjMiIHN0cm9rZT0iIzc3ODI4YyIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0yOTEuMSwtMzZDMjkxLjEsLTM2IDE0OC44MSwtMzYgMTQ4LjgxLC0zNiAxNDIuODEsLTM2IDEzNi44MSwtMzAgMTM2LjgxLC0yNCAxMzYuODEsLTI0IDEzNi44MSwtMTIgMTM2LjgxLC0xMiAxMzYuODEsLTYgMTQyLjgxLDAgMTQ4LjgxLDAgMTQ4LjgxLDAgMjkxLjEsMCAyOTEuMSwwIDI5Ny4xLDAgMzAzLjEsLTYgMzAzLjEsLTEyIDMwMy4xLC0xMiAzMDMuMSwtMjQgMzAzLjEsLTI0IDMwMy4xLC0zMCAyOTcuMSwtMzYgMjkxLjEsLTM2Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTQ5LjA1IiB5PSItMTQuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMzMjNmNGIiPlByb2dyYW0gZGVzY3JpcHRpb248L3RleHQ+CjwvZz4KPCEtLSBuNSAtLT4KPGcgaWQ9Im5vZGU2IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uNTwvdGl0bGU+CjxwYXRoIGZpbGw9IiNmMGYxZjMiIHN0cm9rZT0iIzc3ODI4YyIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik00MDEuNjIsLTM2QzQwMS42MiwtMzYgMzM4LjI5LC0zNiAzMzguMjksLTM2IDMzMi4yOSwtMzYgMzI2LjI5LC0zMCAzMjYuMjksLTI0IDMyNi4yOSwtMjQgMzI2LjI5LC0xMiAzMjYuMjksLTEyIDMyNi4yOSwtNiAzMzIuMjksMCAzMzguMjksMCAzMzguMjksMCA0MDEuNjIsMCA0MDEuNjIsMCA0MDcuNjIsMCA0MTMuNjIsLTYgNDEzLjYyLC0xMiA0MTMuNjIsLTEyIDQxMy42MiwtMjQgNDEzLjYyLC0yNCA0MTMuNjIsLTMwIDQwNy42MiwtMzYgNDAxLjYyLC0zNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjMzOC41MyIgeT0iLTE0LjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMzIzZjRiIj5BY3JvbnltPC90ZXh0Pgo8L2c+CjwvZz4KPC9zdmc+Cg==",
  "figures/overview/geospatial-data-retrieval-knowledge-graph.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSIxNTgxIgogdmlld0JveD0iMC4wMCAwLjAwIDU5MS4wMCA0NzkuMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgo8ZyBpZD0iZ3JhcGgwIiBjbGFzcz0iZ3JhcGgiIHRyYW5zZm9ybT0ic2NhbGUoMSAxKSByb3RhdGUoMCkgdHJhbnNsYXRlKDE0LjQgNDY0LjMpIj4KPHRpdGxlPk92ZXJ2aWV3PC90aXRsZT4KPHBvbHlnb24gZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBwb2ludHM9Ii0xNC40LDE0LjQgLTE0LjQsLTQ2NC4zIDU3Ni43NiwtNDY0LjMgNTc2Ljc2LDE0LjQgLTE0LjQsMTQuNCIvPgo8IS0tIG4wJiM0NTsmZ3Q7bjEgLS0+CjxnIGlkPSJlZGdlMSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMjAzLjY1LC0yNDIuNTZDMjAzLjE2LC0yNzYuOTQgMjA3LjQzLC0zNTAuNSAyNDkuNDcsLTM4OSAzMDAuOTcsLTQzNi4xNyAzODYuNzQsLTQzOS4yNSA0MzguNjUsLTQzNS45NyIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSI0MzguODEsLTQzOC41MiA0NDUuOSwtNDM1LjQ0IDQzOC40NCwtNDMzLjQyIDQzOC44MSwtNDM4LjUyIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjgwLjE2IiB5PSItNDM4LjQiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoHJlbGF0ZXNfdG/CoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAmIzQ1OyZndDtuMiAtLT4KPGcgaWQ9ImVkZ2UyIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24yPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0yMDcuOSwtMjQyLjQxQzIxMi45NywtMjY0LjUzIDIyNC43MSwtMzAxLjE0IDI0OS40NywtMzIxIDMwMi4yMiwtMzYzLjMyIDM4Mi40NywtMzcyLjQxIDQzMy43MywtMzczLjQ0Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjQzMy41OCwtMzc1Ljk5IDQ0MC45MSwtMzczLjUyIDQzMy42NCwtMzcwLjg4IDQzMy41OCwtMzc1Ljk5Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjgzLjk5IiB5PSItMzcyLjQ2IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBjb250YWluc8KgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O24zIC0tPgo8ZyBpZD0iZWRnZTMiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTIyMi4yOSwtMjQyLjUyQzIzMC4wMiwtMjQ5LjU5IDIzOS41NywtMjU3LjExIDI0OS40NywtMjYyIDI5Ny45OSwtMjg1Ljk1IDM1Ny42OCwtMjk4Ljc0IDQwNC41MiwtMzA1LjUyIi8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjQwNC4xMiwtMzA4LjA0IDQxMS43LC0zMDYuNTIgNDA0LjgyLC0zMDIuOTggNDA0LjEyLC0zMDguMDQiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyNDkuNDciIHk9Ii0zMDQuNjciIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoGhhc19zcGF0aWFsX2NvdmVyYWdlwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjQgLS0+CjxnIGlkPSJlZGdlNCIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuNDwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMjMxLjk0LC0yMjYuOTZDMjc2LC0yMzEuNzEgMzYzLjU3LC0yNDEuMTYgNDIyLjY0LC0yNDcuNTMiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iNDIyLjI2LC0yNTAuMDYgNDI5Ljc5LC0yNDguMyA0MjIuOCwtMjQ0Ljk4IDQyMi4yNiwtMjUwLjA2Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjc5LjE5IiB5PSItMjQ1Ljc0IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBhcHBsaWVzX3RvwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjUgLS0+CjxnIGlkPSJlZGdlNSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuNTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMjMxLjkyLC0yMTUuOTZDMjM3LjY3LC0yMTQuNTEgMjQzLjc0LC0yMTMuMTYgMjQ5LjQ3LC0yMTIuMiAzMTQuMzUsLTIwMS4zOCAzOTAuNTMsLTE5Ny4zNyA0MzcuNjksLTE5NS44OCIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSI0MzcuNSwtMTk4LjQ0IDQ0NC43MiwtMTk1LjY3IDQzNy4zNSwtMTkzLjMzIDQzNy41LC0xOTguNDQiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyNzMuNDQiIHk9Ii0yMTQuNSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgY29sbGVjdGVkX2J5wqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjYgLS0+CjxnIGlkPSJlZGdlNiIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuNjwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMjE4LjM5LC0yMDUuNjJDMjI2LjQ0LC0xOTYuMjYgMjM3LjM3LC0xODUuNTUgMjQ5LjQ3LC0xNzkuMiAzMDEuOTcsLTE1MS42NCAzNjkuMiwtMTQxLjQxIDQxNy45NywtMTM3Ljc0Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjQxOC4wMywtMTQwLjMgNDI1LjE0LC0xMzcuMjUgNDE3LjY4LC0xMzUuMiA0MTguMDMsLTE0MC4zIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjcxLjUyIiB5PSItMTgxLjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoHB1Ymxpc2hlZF9iecKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O244IC0tPgo8ZyBpZD0iZWRnZTgiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjg8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgc3Ryb2tlLWRhc2hhcnJheT0iNSwyIiBkPSJNMjA3LjM4LC0yMDUuNDFDMjExLjk5LC0xODIuMiAyMjMuMzMsLTE0My4wNCAyNDkuNDcsLTEyMi4yIDMwNi45OCwtNzYuMzMgMzk3LjU2LC03Mi40NCA0NDcuMiwtNzQuMyIvPgo8cG9seWdvbiBmaWxsPSIjNjk3NDgwIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSI0NDYuODQsLTc2Ljg0IDQ1NC4yNSwtNzQuNjIgNDQ3LjA4LC03MS43MyA0NDYuODQsLTc2Ljg0Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjcwLjU3IiB5PSItMTI0LjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzNlNDk1NCI+wqDCoGRhdGFzZXQgbmFtZcKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O245IC0tPgo8ZyBpZD0iZWRnZTkiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjk8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgc3Ryb2tlLWRhc2hhcnJheT0iNSwyIiBkPSJNMjA2Ljk2LC0yMDUuNTZDMjEyLjU0LC0xNjYuNDcgMjI3LjQzLC03Ny4yMSAyNDkuNDcsLTU3LjIgMjg4LjQ1LC0yMS44MSAzNDYuOTEsLTEyLjA1IDM5NS41MywtMTEuMTEiLz4KPHBvbHlnb24gZmlsbD0iIzY5NzQ4MCIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMzk1LjQ5LC0xMy42NiA0MDIuNzcsLTExLjA1IDM5NS40NCwtOC41NSAzOTUuNDksLTEzLjY2Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjc4LjI0IiB5PSItNTkuNSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjM2U0OTU0Ij7CoMKgdGltZSByYW5nZcKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuNyYjNDU7Jmd0O24wIC0tPgo8ZyBpZD0iZWRnZTciIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm43JiM0NTsmZ3Q7bjA8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTY1LjIsLTIyNEM5My45LC0yMjQgMTM2LjExLC0yMjQgMTY2LjE0LC0yMjQiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMTY2LjAxLC0yMjYuNTYgMTczLjMxLC0yMjQgMTY2LjAxLC0yMjEuNDUgMTY2LjAxLC0yMjYuNTYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI4Mi43OCIgeT0iLTIyNi4zIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBkZXNjcmliZXPCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAgLS0+CjxnIGlkPSJub2RlMSIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjA8L3RpdGxlPgo8cGF0aCBmaWxsPSIjY2JlM2U5IiBzdHJva2U9IiMzMTVhNjgiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMjE5LjQ3LC0yNDJDMjE5LjQ3LC0yNDIgMTg3LjU2LC0yNDIgMTg3LjU2LC0yNDIgMTgxLjU2LC0yNDIgMTc1LjU2LC0yMzYgMTc1LjU2LC0yMzAgMTc1LjU2LC0yMzAgMTc1LjU2LC0yMTggMTc1LjU2LC0yMTggMTc1LjU2LC0yMTIgMTgxLjU2LC0yMDYgMTg3LjU2LC0yMDYgMTg3LjU2LC0yMDYgMjE5LjQ3LC0yMDYgMjE5LjQ3LC0yMDYgMjI1LjQ3LC0yMDYgMjMxLjQ3LC0yMTIgMjMxLjQ3LC0yMTggMjMxLjQ3LC0yMTggMjMxLjQ3LC0yMzAgMjMxLjQ3LC0yMzAgMjMxLjQ3LC0yMzYgMjI1LjQ3LC0yNDIgMjE5LjQ3LC0yNDIiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxODcuOCIgeT0iLTIyMC42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE2M2M0OCI+RGF0YTwvdGV4dD4KPC9nPgo8IS0tIG4xIC0tPgo8ZyBpZD0ibm9kZTIiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4xPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTUwNy4yNCwtNDQ5QzUwNy4yNCwtNDQ5IDQ2MC4wMywtNDQ5IDQ2MC4wMywtNDQ5IDQ1NC4wMywtNDQ5IDQ0OC4wMywtNDQzIDQ0OC4wMywtNDM3IDQ0OC4wMywtNDM3IDQ0OC4wMywtNDI1IDQ0OC4wMywtNDI1IDQ0OC4wMywtNDE5IDQ1NC4wMywtNDEzIDQ2MC4wMywtNDEzIDQ2MC4wMywtNDEzIDUwNy4yNCwtNDEzIDUwNy4yNCwtNDEzIDUxMy4yNCwtNDEzIDUxOS4yNCwtNDE5IDUxOS4yNCwtNDI1IDUxOS4yNCwtNDI1IDUxOS4yNCwtNDM3IDUxOS4yNCwtNDM3IDUxOS4yNCwtNDQzIDUxMy4yNCwtNDQ5IDUwNy4yNCwtNDQ5Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNDYwLjI3IiB5PSItNDI3LjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5UaGVtZTwvdGV4dD4KPC9nPgo8IS0tIG4yIC0tPgo8ZyBpZD0ibm9kZTMiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4yPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTUxMi4wOSwtMzkwQzUxMi4wOSwtMzkwIDQ1NS4xOSwtMzkwIDQ1NS4xOSwtMzkwIDQ0OS4xOSwtMzkwIDQ0My4xOSwtMzg0IDQ0My4xOSwtMzc4IDQ0My4xOSwtMzc4IDQ0My4xOSwtMzY2IDQ0My4xOSwtMzY2IDQ0My4xOSwtMzYwIDQ0OS4xOSwtMzU0IDQ1NS4xOSwtMzU0IDQ1NS4xOSwtMzU0IDUxMi4wOSwtMzU0IDUxMi4wOSwtMzU0IDUxOC4wOSwtMzU0IDUyNC4wOSwtMzYwIDUyNC4wOSwtMzY2IDUyNC4wOSwtMzY2IDUyNC4wOSwtMzc4IDUyNC4wOSwtMzc4IDUyNC4wOSwtMzg0IDUxOC4wOSwtMzkwIDUxMi4wOSwtMzkwIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNDU1LjQzIiB5PSItMzY4LjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5WYXJpYWJsZTwvdGV4dD4KPC9nPgo8IS0tIG4zIC0tPgo8ZyBpZD0ibm9kZTQiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4zPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTU0MS41LC0zMzFDNTQxLjUsLTMzMSA0MjUuNzcsLTMzMSA0MjUuNzcsLTMzMSA0MTkuNzcsLTMzMSA0MTMuNzcsLTMyNSA0MTMuNzcsLTMxOSA0MTMuNzcsLTMxOSA0MTMuNzcsLTMwNyA0MTMuNzcsLTMwNyA0MTMuNzcsLTMwMSA0MTkuNzcsLTI5NSA0MjUuNzcsLTI5NSA0MjUuNzcsLTI5NSA1NDEuNSwtMjk1IDU0MS41LC0yOTUgNTQ3LjUsLTI5NSA1NTMuNSwtMzAxIDU1My41LC0zMDcgNTUzLjUsLTMwNyA1NTMuNSwtMzE5IDU1My41LC0zMTkgNTUzLjUsLTMyNSA1NDcuNSwtMzMxIDU0MS41LC0zMzEiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI0MjYuMDEiIHk9Ii0zMDkuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPlNwYXRpYWwgY292ZXJhZ2U8L3RleHQ+CjwvZz4KPCEtLSBuNCAtLT4KPGcgaWQ9Im5vZGU1IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uNDwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik01MjMuMzUsLTI3MkM1MjMuMzUsLTI3MiA0NDMuOTIsLTI3MiA0NDMuOTIsLTI3MiA0MzcuOTIsLTI3MiA0MzEuOTIsLTI2NiA0MzEuOTIsLTI2MCA0MzEuOTIsLTI2MCA0MzEuOTIsLTI0OCA0MzEuOTIsLTI0OCA0MzEuOTIsLTI0MiA0MzcuOTIsLTIzNiA0NDMuOTIsLTIzNiA0NDMuOTIsLTIzNiA1MjMuMzUsLTIzNiA1MjMuMzUsLTIzNiA1MjkuMzUsLTIzNiA1MzUuMzUsLTI0MiA1MzUuMzUsLTI0OCA1MzUuMzUsLTI0OCA1MzUuMzUsLTI2MCA1MzUuMzUsLTI2MCA1MzUuMzUsLTI2NiA1MjkuMzUsLTI3MiA1MjMuMzUsLTI3MiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjQ0NC4xNiIgeT0iLTI1MC42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+QXBwbGljYXRpb248L3RleHQ+CjwvZz4KPCEtLSBuNSAtLT4KPGcgaWQ9Im5vZGU2IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uNTwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik01MDguNDUsLTIxM0M1MDguNDUsLTIxMyA0NTguODIsLTIxMyA0NTguODIsLTIxMyA0NTIuODIsLTIxMyA0NDYuODIsLTIwNyA0NDYuODIsLTIwMSA0NDYuODIsLTIwMSA0NDYuODIsLTE4OSA0NDYuODIsLTE4OSA0NDYuODIsLTE4MyA0NTIuODIsLTE3NyA0NTguODIsLTE3NyA0NTguODIsLTE3NyA1MDguNDUsLTE3NyA1MDguNDUsLTE3NyA1MTQuNDUsLTE3NyA1MjAuNDUsLTE4MyA1MjAuNDUsLTE4OSA1MjAuNDUsLTE4OSA1MjAuNDUsLTIwMSA1MjAuNDUsLTIwMSA1MjAuNDUsLTIwNyA1MTQuNDUsLTIxMyA1MDguNDUsLTIxMyIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjQ1OS4wNiIgeT0iLTE5MS42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+U2Vuc29yPC90ZXh0Pgo8L2c+CjwhLS0gbjYgLS0+CjxnIGlkPSJub2RlNyIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjY8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNNTI4LjE4LC0xNTRDNTI4LjE4LC0xNTQgNDM5LjA5LC0xNTQgNDM5LjA5LC0xNTQgNDMzLjA5LC0xNTQgNDI3LjA5LC0xNDggNDI3LjA5LC0xNDIgNDI3LjA5LC0xNDIgNDI3LjA5LC0xMzAgNDI3LjA5LC0xMzAgNDI3LjA5LC0xMjQgNDMzLjA5LC0xMTggNDM5LjA5LC0xMTggNDM5LjA5LC0xMTggNTI4LjE4LC0xMTggNTI4LjE4LC0xMTggNTM0LjE4LC0xMTggNTQwLjE4LC0xMjQgNTQwLjE4LC0xMzAgNTQwLjE4LC0xMzAgNTQwLjE4LC0xNDIgNTQwLjE4LC0xNDIgNTQwLjE4LC0xNDggNTM0LjE4LC0xNTQgNTI4LjE4LC0xNTQiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI0MzkuMzMiIHk9Ii0xMzIuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPk9yZ2FuaXphdGlvbjwvdGV4dD4KPC9nPgo8IS0tIG43IC0tPgo8ZyBpZD0ibm9kZTgiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm43PC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTUyLjc4LC0yNDJDNTIuNzgsLTI0MiAxMiwtMjQyIDEyLC0yNDIgNiwtMjQyIDAsLTIzNiAwLC0yMzAgMCwtMjMwIDAsLTIxOCAwLC0yMTggMCwtMjEyIDYsLTIwNiAxMiwtMjA2IDEyLC0yMDYgNTIuNzgsLTIwNiA1Mi43OCwtMjA2IDU4Ljc4LC0yMDYgNjQuNzgsLTIxMiA2NC43OCwtMjE4IDY0Ljc4LC0yMTggNjQuNzgsLTIzMCA2NC43OCwtMjMwIDY0Ljc4LC0yMzYgNTguNzgsLTI0MiA1Mi43OCwtMjQyIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTIuMjQiIHk9Ii0yMjAuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPlBhcGVyPC90ZXh0Pgo8L2c+CjwhLS0gbjggLS0+CjxnIGlkPSJub2RlOSIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjg8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZjBmMWYzIiBzdHJva2U9IiM3NzgyOGMiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNNDk4Ljc4LC05NUM0OTguNzgsLTk1IDQ2OC40OSwtOTUgNDY4LjQ5LC05NSA0NjIuNDksLTk1IDQ1Ni40OSwtODkgNDU2LjQ5LC04MyA0NTYuNDksLTgzIDQ1Ni40OSwtNzEgNDU2LjQ5LC03MSA0NTYuNDksLTY1IDQ2Mi40OSwtNTkgNDY4LjQ5LC01OSA0NjguNDksLTU5IDQ5OC43OCwtNTkgNDk4Ljc4LC01OSA1MDQuNzgsLTU5IDUxMC43OCwtNjUgNTEwLjc4LC03MSA1MTAuNzgsLTcxIDUxMC43OCwtODMgNTEwLjc4LC04MyA1MTAuNzgsLTg5IDUwNC43OCwtOTUgNDk4Ljc4LC05NSIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjQ2OC43MyIgeT0iLTczLjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMzIzZjRiIj5UaXRsZTwvdGV4dD4KPC9nPgo8IS0tIG45IC0tPgo8ZyBpZD0ibm9kZTEwIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uOTwvdGl0bGU+CjxwYXRoIGZpbGw9IiNmMGYxZjMiIHN0cm9rZT0iIzc3ODI4YyIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik01NTAuMzYsLTM2QzU1MC4zNiwtMzYgNDE2LjkxLC0zNiA0MTYuOTEsLTM2IDQxMC45MSwtMzYgNDA0LjkxLC0zMCA0MDQuOTEsLTI0IDQwNC45MSwtMjQgNDA0LjkxLC0xMiA0MDQuOTEsLTEyIDQwNC45MSwtNiA0MTAuOTEsMCA0MTYuOTEsMCA0MTYuOTEsMCA1NTAuMzYsMCA1NTAuMzYsMCA1NTYuMzYsMCA1NjIuMzYsLTYgNTYyLjM2LC0xMiA1NjIuMzYsLTEyIDU2Mi4zNiwtMjQgNTYyLjM2LC0yNCA1NjIuMzYsLTMwIDU1Ni4zNiwtMzYgNTUwLjM2LC0zNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjQxNy4xNSIgeT0iLTE0LjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMzIzZjRiIj5UZW1wb3JhbCBjb3ZlcmFnZTwvdGV4dD4KPC9nPgo8L2c+Cjwvc3ZnPgo=",
  "figures/overview/getty-tgn.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSI0NDgiCiB2aWV3Qm94PSIwLjAwIDAuMDAgNjU3LjAwIDE1MS4wMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CjxnIGlkPSJncmFwaDAiIGNsYXNzPSJncmFwaCIgdHJhbnNmb3JtPSJzY2FsZSgxIDEpIHJvdGF0ZSgwKSB0cmFuc2xhdGUoMTQuNCAxMzYuMikiPgo8dGl0bGU+T3ZlcnZpZXc8L3RpdGxlPgo8cG9seWdvbiBmaWxsPSIjZmZmZmZmIiBzdHJva2U9Im5vbmUiIHBvaW50cz0iLTE0LjQsMTQuNCAtMTQuNCwtMTM2LjIgNjQyLjI4LC0xMzYuMiA2NDIuMjgsMTQuNCAtMTQuNCwxNC40Ii8+CjwhLS0gbjAmIzQ1OyZndDtuMSAtLT4KPGcgaWQ9ImVkZ2UxIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24xPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHN0cm9rZS1kYXNoYXJyYXk9IjUsMiIgZD0iTTI0MC45NCwtMTAwLjg3QzE4MS42LC05Ny43MSA5My4xOSwtODkuNDEgNjcuODIsLTY3LjggNjEuMTYsLTYyLjEyIDU3LjMsLTUzLjYgNTUuMDcsLTQ1LjI1Ii8+Cjxwb2x5Z29uIGZpbGw9IiM2OTc0ODAiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjU3LjU4LC00NC43NCA1My42LC0zOC4xMSA1Mi41NywtNDUuNzcgNTcuNTgsLTQ0Ljc0Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNjcuODIiIHk9Ii01Ni4zIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMzZTQ5NTQiPsKgwqBwcmVmZXJyZWQgb3IgdmFyaWFudCBuYW1lwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjIgLS0+CjxnIGlkPSJlZGdlMiIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMjwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMjU1LjczLC04NS4zNUMyNDguMDcsLTgwLjU5IDI0MC43NiwtNzQuNzcgMjM1LjI1LC02Ny44IDIzMC4wOSwtNjEuMjYgMjI2LjgxLC01Mi45MSAyMjQuNzQsLTQ0Ljk3Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjIyNy4yNywtNDQuNTcgMjIzLjIzLC0zNy45OCAyMjIuMjcsLTQ1LjY1IDIyNy4yNywtNDQuNTciLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyMzUuMjUiIHk9Ii01Ni4zIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBicm9hZGVyIHBsYWNlwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjMgLS0+CjxnIGlkPSJlZGdlMyIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMzwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMzE4LjEyLC04NS4zOEMzMjQuMTgsLTc5Ljk5IDMzMC42MywtNzMuODYgMzM2LjE0LC02Ny44IDM0Mi45NywtNjAuMjggMzQ5Ljc2LC01MS41IDM1NS41OCwtNDMuNDgiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMzU3LjQ4LC00NS4yMSAzNTkuNjIsLTM3Ljc4IDM1My4zMSwtNDIuMjYgMzU3LjQ4LC00NS4yMSIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjM0Ni44NCIgeT0iLTU2LjMiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoHBsYWNlIHR5cGXCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAmIzQ1OyZndDtuNCAtLT4KPGcgaWQ9ImVkZ2U0IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O240PC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHN0cm9rZS1kYXNoYXJyYXk9IjUsMiIgZD0iTTM1My40LC05Mi43N0MzNzcuNzIsLTg3LjI0IDQwNi4wNSwtNzkuMTQgNDMwLjE0LC02Ny44IDQ0NC41MSwtNjEuMDQgNDU5LjAxLC01MS4xNSA0NzAuOSwtNDIuMDQiLz4KPHBvbHlnb24gZmlsbD0iIzY5NzQ4MCIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iNDcyLjQzLC00NC4wOSA0NzYuNTksLTM3LjU3IDQ2OS4yNywtNDAuMDcgNDcyLjQzLC00NC4wOSIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjQ1NC4wMSIgeT0iLTU2LjMiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzNlNDk1NCI+wqDCoGhhcyBjb29yZGluYXRlcyB3aGVuIGtub3duwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wIC0tPgo8ZyBpZD0ibm9kZTEiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4wPC90aXRsZT4KPHBhdGggZmlsbD0iI2NiZTNlOSIgc3Ryb2tlPSIjMzE1YTY4IiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTM0MC45LC0xMjEuOEMzNDAuOSwtMTIxLjggMjUzLjM4LC0xMjEuOCAyNTMuMzgsLTEyMS44IDI0Ny4zOCwtMTIxLjggMjQxLjM4LC0xMTUuOCAyNDEuMzgsLTEwOS44IDI0MS4zOCwtMTA5LjggMjQxLjM4LC05Ny44IDI0MS4zOCwtOTcuOCAyNDEuMzgsLTkxLjggMjQ3LjM4LC04NS44IDI1My4zOCwtODUuOCAyNTMuMzgsLTg1LjggMzQwLjksLTg1LjggMzQwLjksLTg1LjggMzQ2LjksLTg1LjggMzUyLjksLTkxLjggMzUyLjksLTk3LjggMzUyLjksLTk3LjggMzUyLjksLTEwOS44IDM1Mi45LC0xMDkuOCAzNTIuOSwtMTE1LjggMzQ2LjksLTEyMS44IDM0MC45LC0xMjEuOCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjI1My42MiIgeT0iLTEwMC40NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE2M2M0OCI+UGxhY2UgcmVjb3JkPC90ZXh0Pgo8L2c+CjwhLS0gbjEgLS0+CjxnIGlkPSJub2RlMiIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjE8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZjBmMWYzIiBzdHJva2U9IiM3NzgyOGMiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNOTIuMjgsLTM2QzkyLjI4LC0zNiAxMiwtMzYgMTIsLTM2IDYsLTM2IDAsLTMwIDAsLTI0IDAsLTI0IDAsLTEyIDAsLTEyIDAsLTYgNiwwIDEyLDAgMTIsMCA5Mi4yOCwwIDkyLjI4LDAgOTguMjgsMCAxMDQuMjgsLTYgMTA0LjI4LC0xMiAxMDQuMjgsLTEyIDEwNC4yOCwtMjQgMTA0LjI4LC0yNCAxMDQuMjgsLTMwIDk4LjI4LC0zNiA5Mi4yOCwtMzYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMi4yNCIgeT0iLTE0LjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMzIzZjRiIj5QbGFjZSBuYW1lPC90ZXh0Pgo8L2c+CjwhLS0gbjIgLS0+CjxnIGlkPSJub2RlMyIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjI8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMjg5LjA4LC0zNkMyODkuMDgsLTM2IDE1My4yLC0zNiAxNTMuMiwtMzYgMTQ3LjIsLTM2IDE0MS4yLC0zMCAxNDEuMiwtMjQgMTQxLjIsLTI0IDE0MS4yLC0xMiAxNDEuMiwtMTIgMTQxLjIsLTYgMTQ3LjIsMCAxNTMuMiwwIDE1My4yLDAgMjg5LjA4LDAgMjg5LjA4LDAgMjk1LjA4LDAgMzAxLjA4LC02IDMwMS4wOCwtMTIgMzAxLjA4LC0xMiAzMDEuMDgsLTI0IDMwMS4wOCwtMjQgMzAxLjA4LC0zMCAyOTUuMDgsLTM2IDI4OS4wOCwtMzYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxNTMuNDQiIHk9Ii0xNC42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+UGFyZW50IHBsYWNlIHJlY29yZDwvdGV4dD4KPC9nPgo8IS0tIG4zIC0tPgo8ZyBpZD0ibm9kZTQiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4zPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTQwOC4yNSwtMzZDNDA4LjI1LC0zNiAzMzYuMDMsLTM2IDMzNi4wMywtMzYgMzMwLjAzLC0zNiAzMjQuMDMsLTMwIDMyNC4wMywtMjQgMzI0LjAzLC0yNCAzMjQuMDMsLTEyIDMyNC4wMywtMTIgMzI0LjAzLC02IDMzMC4wMywwIDMzNi4wMywwIDMzNi4wMywwIDQwOC4yNSwwIDQwOC4yNSwwIDQxNC4yNSwwIDQyMC4yNSwtNiA0MjAuMjUsLTEyIDQyMC4yNSwtMTIgNDIwLjI1LC0yNCA0MjAuMjUsLTI0IDQyMC4yNSwtMzAgNDE0LjI1LC0zNiA0MDguMjUsLTM2Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMzM2LjI3IiB5PSItMTQuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPlBsYWNlIHR5cGU8L3RleHQ+CjwvZz4KPCEtLSBuNCAtLT4KPGcgaWQ9Im5vZGU1IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uNDwvdGl0bGU+CjxwYXRoIGZpbGw9IiNmMGYxZjMiIHN0cm9rZT0iIzc3ODI4YyIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik01NDAuNjgsLTM2QzU0MC42OCwtMzYgNDU1LjYsLTM2IDQ1NS42LC0zNiA0NDkuNiwtMzYgNDQzLjYsLTMwIDQ0My42LC0yNCA0NDMuNiwtMjQgNDQzLjYsLTEyIDQ0My42LC0xMiA0NDMuNiwtNiA0NDkuNiwwIDQ1NS42LDAgNDU1LjYsMCA1NDAuNjgsMCA1NDAuNjgsMCA1NDYuNjgsMCA1NTIuNjgsLTYgNTUyLjY4LC0xMiA1NTIuNjgsLTEyIDU1Mi42OCwtMjQgNTUyLjY4LC0yNCA1NTIuNjgsLTMwIDU0Ni42OCwtMzYgNTQwLjY4LC0zNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjQ1NS44NCIgeT0iLTE0LjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMzIzZjRiIj5Db29yZGluYXRlczwvdGV4dD4KPC9nPgo8L2c+Cjwvc3ZnPgo=",
  "figures/overview/seavox.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTY0MyIgaGVpZ2h0PSIxNDEwIgogdmlld0JveD0iMC4wMCAwLjAwIDI3NS4wMCAyMzYuMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgo8ZyBpZD0iZ3JhcGgwIiBjbGFzcz0iZ3JhcGgiIHRyYW5zZm9ybT0ic2NhbGUoMSAxKSByb3RhdGUoMCkgdHJhbnNsYXRlKDE0LjQgMjIyKSI+Cjx0aXRsZT5PdmVydmlldzwvdGl0bGU+Cjxwb2x5Z29uIGZpbGw9IiNmZmZmZmYiIHN0cm9rZT0ibm9uZSIgcG9pbnRzPSItMTQuNCwxNC40IC0xNC40LC0yMjIgMjYwLjI3LC0yMjIgMjYwLjI3LDE0LjQgLTE0LjQsMTQuNCIvPgo8IS0tIG4wJiM0NTsmZ3Q7bjEgLS0+CjxnIGlkPSJlZGdlMSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNNzAuNjUsLTE3MS4yNEM3MC42NSwtMTU5LjY2IDcwLjY1LC0xNDQuMjMgNzAuNjUsLTEzMS4xNiIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSI3My4yMSwtMTMxLjE3IDcwLjY1LC0xMjMuODcgNjguMSwtMTMxLjE3IDczLjIxLC0xMzEuMTciLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI3MC42NSIgeT0iLTE0Mi4xIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBza29zOm1lbWJlcsKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMSYjNDU7Jmd0O24xIC0tPgo8ZyBpZD0iZWRnZTMiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4xJiM0NTsmZ3Q7bjE8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTEzMS4yMiwtMTExLjYxQzE0NC4zMywtMTEwLjg0IDE1My44MywtMTA4LjI0IDE1My44MywtMTAzLjggMTUzLjgzLC0xMDAuNDMgMTQ4LjM3LC05OC4xMyAxNDAuMDIsLTk2Ljg3Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjE0MC40NSwtOTQuMzUgMTMyLjkzLC05Ni4xNyAxMzkuOTQsLTk5LjQzIDE0MC40NSwtOTQuMzUiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxNTMuODMiIHk9Ii05OS4yIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBza29zOmJyb2FkZXLCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjEmIzQ1OyZndDtuMiAtLT4KPGcgaWQ9ImVkZ2UyIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMSYjNDU7Jmd0O24yPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHN0cm9rZS1kYXNoYXJyYXk9IjUsMiIgZD0iTTcwLjY1LC04NS40NEM3MC42NSwtNzMuODYgNzAuNjUsLTU4LjQzIDcwLjY1LC00NS4zNiIvPgo8cG9seWdvbiBmaWxsPSIjNjk3NDgwIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSI3My4yMSwtNDUuMzcgNzAuNjUsLTM4LjA3IDY4LjEsLTQ1LjM3IDczLjIxLC00NS4zNyIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjcwLjY1IiB5PSItNTYuMyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjM2U0OTU0Ij7CoMKgc2tvczpwcmVmTGFiZWzCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAgLS0+CjxnIGlkPSJub2RlMSIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjA8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMTI0Ljg4LC0yMDcuNkMxMjQuODgsLTIwNy42IDE2LjQzLC0yMDcuNiAxNi40MywtMjA3LjYgMTAuNDMsLTIwNy42IDQuNDMsLTIwMS42IDQuNDMsLTE5NS42IDQuNDMsLTE5NS42IDQuNDMsLTE4My42IDQuNDMsLTE4My42IDQuNDMsLTE3Ny42IDEwLjQzLC0xNzEuNiAxNi40MywtMTcxLjYgMTYuNDMsLTE3MS42IDEyNC44OCwtMTcxLjYgMTI0Ljg4LC0xNzEuNiAxMzAuODgsLTE3MS42IDEzNi44OCwtMTc3LjYgMTM2Ljg4LC0xODMuNiAxMzYuODgsLTE4My42IDEzNi44OCwtMTk1LjYgMTM2Ljg4LC0xOTUuNiAxMzYuODgsLTIwMS42IDEzMC44OCwtMjA3LjYgMTI0Ljg4LC0yMDcuNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjE2LjY3IiB5PSItMTg2LjI1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5za29zOkNvbGxlY3Rpb248L3RleHQ+CjwvZz4KPCEtLSBuMSAtLT4KPGcgaWQ9Im5vZGUyIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMTwvdGl0bGU+CjxwYXRoIGZpbGw9IiNjYmUzZTkiIHN0cm9rZT0iIzMxNWE2OCIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0xMTguODMsLTEyMS44QzExOC44MywtMTIxLjggMjIuNDcsLTEyMS44IDIyLjQ3LC0xMjEuOCAxNi40NywtMTIxLjggMTAuNDcsLTExNS44IDEwLjQ3LC0xMDkuOCAxMC40NywtMTA5LjggMTAuNDcsLTk3LjggMTAuNDcsLTk3LjggMTAuNDcsLTkxLjggMTYuNDcsLTg1LjggMjIuNDcsLTg1LjggMjIuNDcsLTg1LjggMTE4LjgzLC04NS44IDExOC44MywtODUuOCAxMjQuODMsLTg1LjggMTMwLjgzLC05MS44IDEzMC44MywtOTcuOCAxMzAuODMsLTk3LjggMTMwLjgzLC0xMDkuOCAxMzAuODMsLTEwOS44IDEzMC44MywtMTE1LjggMTI0LjgzLC0xMjEuOCAxMTguODMsLTEyMS44Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjIuNzEiIHk9Ii0xMDAuNDUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNjNjNDgiPnNrb3M6Q29uY2VwdDwvdGV4dD4KPC9nPgo8IS0tIG4yIC0tPgo8ZyBpZD0ibm9kZTMiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4yPC90aXRsZT4KPHBhdGggZmlsbD0iI2YwZjFmMyIgc3Ryb2tlPSIjNzc4MjhjIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTEyOS4zMSwtMzZDMTI5LjMxLC0zNiAxMiwtMzYgMTIsLTM2IDYsLTM2IDAsLTMwIDAsLTI0IDAsLTI0IDAsLTEyIDAsLTEyIDAsLTYgNiwwIDEyLDAgMTIsMCAxMjkuMzEsMCAxMjkuMzEsMCAxMzUuMzEsMCAxNDEuMzEsLTYgMTQxLjMxLC0xMiAxNDEuMzEsLTEyIDE0MS4zMSwtMjQgMTQxLjMxLC0yNCAxNDEuMzEsLTMwIDEzNS4zMSwtMzYgMTI5LjMxLC0zNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjEyLjI0IiB5PSItMTQuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMzMjNmNGIiPldhdGVyYm9keSBuYW1lPC90ZXh0Pgo8L2c+CjwvZz4KPC9zdmc+Cg==",
  "figures/overview/world-historical-gazetteer.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSI5NDYiCiB2aWV3Qm94PSIwLjAwIDAuMDAgNTA1LjAwIDI0NS4wMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CjxnIGlkPSJncmFwaDAiIGNsYXNzPSJncmFwaCIgdHJhbnNmb3JtPSJzY2FsZSgxIDEpIHJvdGF0ZSgwKSB0cmFuc2xhdGUoMTQuNCAyMzAuODQpIj4KPHRpdGxlPk92ZXJ2aWV3PC90aXRsZT4KPHBvbHlnb24gZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBwb2ludHM9Ii0xNC40LDE0LjQgLTE0LjQsLTIzMC44NCA0OTAuOTksLTIzMC44NCA0OTAuOTksMTQuNCAtMTQuNCwxNC40Ii8+CjwhLS0gbjAmIzQ1OyZndDtuMSAtLT4KPGcgaWQ9ImVkZ2UxIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24xPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0yMDQuNTYsLTE3OS45NkMxOTQuNjksLTE3NS4yNSAxODQuOTUsLTE2OS40NSAxNzYuODMsLTE2Mi40NCAxNjcuOTYsLTE1NC43OSAxNjAuNzIsLTE0NC4xNCAxNTUuMzEsLTEzNC4zOCIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIxNTcuNjMsLTEzMy4zIDE1MiwtMTI4IDE1My4xLC0xMzUuNjYgMTU3LjYzLC0xMzMuMyIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjE3Ni44MyIgeT0iLTE1MC45NCIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgaGFzIG5hbWXCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAmIzQ1OyZndDtuMiAtLT4KPGcgaWQ9ImVkZ2UyIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24yPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0yNTcuODksLTE4MC4wMUMyNTcuODksLTE2Ny4zMiAyNTcuODksLTE0OS45MiAyNTcuODksLTEzNS41NCIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIyNjAuNDUsLTEzNS42NCAyNTcuODksLTEyOC4zNCAyNTUuMzQsLTEzNS42NCAyNjAuNDUsLTEzNS42NCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjI1Ny44OSIgeT0iLTE1MC45NCIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgaGFzIGdlb21ldHJ5wqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjMgLS0+CjxnIGlkPSJlZGdlMyIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMzwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMzI0LjM5LC0xNzkuODlDMzM2LjExLC0xNzUuMjQgMzQ3Ljc4LC0xNjkuNDggMzU3Ljg5LC0xNjIuNDQgMzY3LjI5LC0xNTUuOSAzNzUuNzksLTE0Ni44MyAzODIuNzcsLTEzOC4wNCIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIzODQuNjEsLTEzOS44MyAzODYuOTgsLTEzMi40NyAzODAuNTQsLTEzNi43NSAzODQuNjEsLTEzOS44MyIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjM3My40NiIgeT0iLTE1MC45NCIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgbGlua3MgdG/CoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjEmIzQ1OyZndDtuNCAtLT4KPGcgaWQ9ImVkZ2U0IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMSYjNDU7Jmd0O240PC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0xNDAuNDcsLTg5LjlDMTM5LjIsLTc4Ljk3IDEzOS4yNywtNjQuOSAxNDUuMTUsLTU0IDE0Ny40NywtNDkuNyAxNTAuNTgsLTQ1LjgzIDE1NC4xMiwtNDIuMzYiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMTU1LjY5LC00NC4zNyAxNTkuNTYsLTM3LjY3IDE1Mi4zNiwtNDAuNSAxNTUuNjksLTQ0LjM3Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTQ1LjE1IiB5PSItNTYuMyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgcXVhbGlmaWVkIGJ5wqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4xJiM0NTsmZ3Q7bjUgLS0+CjxnIGlkPSJlZGdlNiIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjEmIzQ1OyZndDtuNTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBzdHJva2UtZGFzaGFycmF5PSI1LDIiIGQ9Ik05OC42MywtOTEuMDhDODYuOSwtODUuMTkgNzUuMDksLTc3LjUyIDY2LjIzLC02Ny44IDYwLjM2LC02MS4zNyA1Ni4xOSwtNTIuOTUgNTMuMjUsLTQ0LjkyIi8+Cjxwb2x5Z29uIGZpbGw9IiM2OTc0ODAiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjU1LjczLC00NC4yOCA1MS4wNiwtMzguMTEgNTAuODYsLTQ1Ljg0IDU1LjczLC00NC4yOCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjY2LjIzIiB5PSItNTYuMyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjM2U0OTU0Ij7CoMKgdG9wb255bcKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMiYjNDU7Jmd0O240IC0tPgo8ZyBpZD0iZWRnZTUiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4yJiM0NTsmZ3Q7bjQ8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTI1MC4yNSwtODkuNzFDMjQ1LjE4LC03OC45NiAyMzcuOTksLTY1LjE1IDIyOS44OSwtNTQgMjI3LjEsLTUwLjE0IDIyMy44OSwtNDYuMjkgMjIwLjU4LC00Mi42MyIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIyMjIuNjQsLTQxLjA5IDIxNS43OCwtMzcuNTMgMjE4LjkzLC00NC42IDIyMi42NCwtNDEuMDkiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyMzcuOTkiIHk9Ii01Ni4zIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBxdWFsaWZpZWQgYnnCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjImIzQ1OyZndDtuNiAtLT4KPGcgaWQ9ImVkZ2U3IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMiYjNDU7Jmd0O242PC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHN0cm9rZS1kYXNoYXJyYXk9IjUsMiIgZD0iTTI5My44LC04OS43NUMzMDQuOTMsLTgzLjU2IDMxNi44OSwtNzYuMDUgMzI2Ljg5LC02Ny44IDMzNS41MiwtNjAuNjkgMzQzLjgxLC01MS42OSAzNTAuNzIsLTQzLjM2Ii8+Cjxwb2x5Z29uIGZpbGw9IiM2OTc0ODAiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjM1Mi41MSwtNDUuMjEgMzU1LjA5LC0zNy45MiAzNDguNTMsLTQyLjAxIDM1Mi41MSwtNDUuMjEiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIzNDAuOTYiIHk9Ii01Ni4zIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMzZTQ5NTQiPsKgwqBjb29yZGluYXRlc8KgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCAtLT4KPGcgaWQ9Im5vZGUxIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMDwvdGl0bGU+CjxwYXRoIGZpbGw9IiNjYmUzZTkiIHN0cm9rZT0iIzMxNWE2OCIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0zMTUuNzUsLTIxNi40NEMzMTUuNzUsLTIxNi40NCAyMDAuMDQsLTIxNi40NCAyMDAuMDQsLTIxNi40NCAxOTQuMDQsLTIxNi40NCAxODguMDQsLTIxMC40NCAxODguMDQsLTIwNC40NCAxODguMDQsLTIwNC40NCAxODguMDQsLTE5Mi40NCAxODguMDQsLTE5Mi40NCAxODguMDQsLTE4Ni40NCAxOTQuMDQsLTE4MC40NCAyMDAuMDQsLTE4MC40NCAyMDAuMDQsLTE4MC40NCAzMTUuNzUsLTE4MC40NCAzMTUuNzUsLTE4MC40NCAzMjEuNzUsLTE4MC40NCAzMjcuNzUsLTE4Ni40NCAzMjcuNzUsLTE5Mi40NCAzMjcuNzUsLTE5Mi40NCAzMjcuNzUsLTIwNC40NCAzMjcuNzUsLTIwNC40NCAzMjcuNzUsLTIxMC40NCAzMjEuNzUsLTIxNi40NCAzMTUuNzUsLTIxNi40NCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjIwMC4yOCIgeT0iLTE5NS4wOSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE2M2M0OCI+UGxhY2UgYXR0ZXN0YXRpb248L3RleHQ+CjwvZz4KPCEtLSBuMSAtLT4KPGcgaWQ9Im5vZGUyIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMTwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0xNzYuNzUsLTEyNi4yMkMxNzYuNzUsLTEyNi4yMiAxMTEuMDMsLTEyNi4yMiAxMTEuMDMsLTEyNi4yMiAxMDUuMDMsLTEyNi4yMiA5OS4wMywtMTIwLjIyIDk5LjAzLC0xMTQuMjIgOTkuMDMsLTExNC4yMiA5OS4wMywtMTAyLjIyIDk5LjAzLC0xMDIuMjIgOTkuMDMsLTk2LjIyIDEwNS4wMywtOTAuMjIgMTExLjAzLC05MC4yMiAxMTEuMDMsLTkwLjIyIDE3Ni43NSwtOTAuMjIgMTc2Ljc1LC05MC4yMiAxODIuNzUsLTkwLjIyIDE4OC43NSwtOTYuMjIgMTg4Ljc1LC0xMDIuMjIgMTg4Ljc1LC0xMDIuMjIgMTg4Ljc1LC0xMTQuMjIgMTg4Ljc1LC0xMTQuMjIgMTg4Ljc1LC0xMjAuMjIgMTgyLjc1LC0xMjYuMjIgMTc2Ljc1LC0xMjYuMjIiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMTEuMjciIHk9Ii0xMDQuODciIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPlRvcG9ueW08L3RleHQ+CjwvZz4KPCEtLSBuMiAtLT4KPGcgaWQ9Im5vZGUzIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMjwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0yOTEuOTgsLTEyNi4yMkMyOTEuOTgsLTEyNi4yMiAyMjMuODEsLTEyNi4yMiAyMjMuODEsLTEyNi4yMiAyMTcuODEsLTEyNi4yMiAyMTEuODEsLTEyMC4yMiAyMTEuODEsLTExNC4yMiAyMTEuODEsLTExNC4yMiAyMTEuODEsLTEwMi4yMiAyMTEuODEsLTEwMi4yMiAyMTEuODEsLTk2LjIyIDIxNy44MSwtOTAuMjIgMjIzLjgxLC05MC4yMiAyMjMuODEsLTkwLjIyIDI5MS45OCwtOTAuMjIgMjkxLjk4LC05MC4yMiAyOTcuOTgsLTkwLjIyIDMwMy45OCwtOTYuMjIgMzAzLjk4LC0xMDIuMjIgMzAzLjk4LC0xMDIuMjIgMzAzLjk4LC0xMTQuMjIgMzAzLjk4LC0xMTQuMjIgMzAzLjk4LC0xMjAuMjIgMjk3Ljk4LC0xMjYuMjIgMjkxLjk4LC0xMjYuMjIiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyMjQuMDUiIHk9Ii0xMDQuODciIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPkdlb21ldHJ5PC90ZXh0Pgo8L2c+CjwhLS0gbjMgLS0+CjxnIGlkPSJub2RlNCIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNNDY0LjU5LC0xMzAuNjRDNDY0LjU5LC0xMzAuNjQgMzM5LjIsLTEzMC42NCAzMzkuMiwtMTMwLjY0IDMzMy4yLC0xMzAuNjQgMzI3LjIsLTEyNC42NCAzMjcuMiwtMTE4LjY0IDMyNy4yLC0xMTguNjQgMzI3LjIsLTk3LjggMzI3LjIsLTk3LjggMzI3LjIsLTkxLjggMzMzLjIsLTg1LjggMzM5LjIsLTg1LjggMzM5LjIsLTg1LjggNDY0LjU5LC04NS44IDQ2NC41OSwtODUuOCA0NzAuNTksLTg1LjggNDc2LjU5LC05MS44IDQ3Ni41OSwtOTcuOCA0NzYuNTksLTk3LjggNDc2LjU5LC0xMTguNjQgNDc2LjU5LC0xMTguNjQgNDc2LjU5LC0xMjQuNjQgNDcwLjU5LC0xMzAuNjQgNDY0LjU5LC0xMzAuNjQiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIzMzkuNDQiIHk9Ii0xMTAuNjciIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPkV4dGVybmFsIGdhemV0dGVlcjwvdGV4dD4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIzNzkuMzMiIHk9Ii05Ni4xNyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+cmVjb3JkPC90ZXh0Pgo8L2c+CjwhLS0gbjQgLS0+CjxnIGlkPSJub2RlNSIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjQ8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMjM5LjIzLC0zNkMyMzkuMjMsLTM2IDE1Mi41NiwtMzYgMTUyLjU2LC0zNiAxNDYuNTYsLTM2IDE0MC41NiwtMzAgMTQwLjU2LC0yNCAxNDAuNTYsLTI0IDE0MC41NiwtMTIgMTQwLjU2LC0xMiAxNDAuNTYsLTYgMTQ2LjU2LDAgMTUyLjU2LDAgMTUyLjU2LDAgMjM5LjIzLDAgMjM5LjIzLDAgMjQ1LjIzLDAgMjUxLjIzLC02IDI1MS4yMywtMTIgMjUxLjIzLC0xMiAyNTEuMjMsLTI0IDI1MS4yMywtMjQgMjUxLjIzLC0zMCAyNDUuMjMsLTM2IDIzOS4yMywtMzYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxNTIuOCIgeT0iLTE0LjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5XaGVuIG9iamVjdDwvdGV4dD4KPC9nPgo8IS0tIG41IC0tPgo8ZyBpZD0ibm9kZTYiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm41PC90aXRsZT4KPHBhdGggZmlsbD0iI2YwZjFmMyIgc3Ryb2tlPSIjNzc4MjhjIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTgxLjc5LC0zNkM4MS43OSwtMzYgMTIsLTM2IDEyLC0zNiA2LC0zNiAwLC0zMCAwLC0yNCAwLC0yNCAwLC0xMiAwLC0xMiAwLC02IDYsMCAxMiwwIDEyLDAgODEuNzksMCA4MS43OSwwIDg3Ljc5LDAgOTMuNzksLTYgOTMuNzksLTEyIDkzLjc5LC0xMiA5My43OSwtMjQgOTMuNzksLTI0IDkzLjc5LC0zMCA4Ny43OSwtMzYgODEuNzksLTM2Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTIuMjQiIHk9Ii0xNC42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzMyM2Y0YiI+TmFtZSB0ZXh0PC90ZXh0Pgo8L2c+CjwhLS0gbjYgLS0+CjxnIGlkPSJub2RlNyIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjY8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZjBmMWYzIiBzdHJva2U9IiM3NzgyOGMiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNNDI3LjE1LC0zNkM0MjcuMTUsLTM2IDMxMC42NCwtMzYgMzEwLjY0LC0zNiAzMDQuNjQsLTM2IDI5OC42NCwtMzAgMjk4LjY0LC0yNCAyOTguNjQsLTI0IDI5OC42NCwtMTIgMjk4LjY0LC0xMiAyOTguNjQsLTYgMzA0LjY0LDAgMzEwLjY0LDAgMzEwLjY0LDAgNDI3LjE1LDAgNDI3LjE1LDAgNDMzLjE1LDAgNDM5LjE1LC02IDQzOS4xNSwtMTIgNDM5LjE1LC0xMiA0MzkuMTUsLTI0IDQzOS4xNSwtMjQgNDM5LjE1LC0zMCA0MzMuMTUsLTM2IDQyNy4xNSwtMzYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIzMTAuODgiIHk9Ii0xNC42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzMyM2Y0YiI+Q29vcmRpbmF0ZSBhcnJheTwvdGV4dD4KPC9nPgo8L2c+Cjwvc3ZnPgo=",
  "figures/overview/pleiades.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSI2MDEiCiB2aWV3Qm94PSIwLjAwIDAuMDAgODQxLjAwIDI1OS4wMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CjxnIGlkPSJncmFwaDAiIGNsYXNzPSJncmFwaCIgdHJhbnNmb3JtPSJzY2FsZSgxIDEpIHJvdGF0ZSgwKSB0cmFuc2xhdGUoMTQuNCAyNDQuNjQpIj4KPHRpdGxlPk92ZXJ2aWV3PC90aXRsZT4KPHBvbHlnb24gZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBwb2ludHM9Ii0xNC40LDE0LjQgLTE0LjQsLTI0NC42NCA4MjYuNDQsLTI0NC42NCA4MjYuNDQsMTQuNCAtMTQuNCwxNC40Ii8+CjwhLS0gbjAmIzQ1OyZndDtuMSAtLT4KPGcgaWQ9ImVkZ2UxIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24xPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik01MTAuNjYsLTE5Ny40QzQ3OC4xOSwtMTgzLjE2IDQyNy40NywtMTYwLjkgMzkxLjk3LC0xNDUuMzMiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMzkzLjA0LC0xNDMuMDEgMzg1LjMzLC0xNDIuNDEgMzkwLjk4LC0xNDcuNjkgMzkzLjA0LC0xNDMuMDEiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI0NTguMTQiIHk9Ii0xNjQuNzQiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoGNvbnRhaW5zwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjIgLS0+CjxnIGlkPSJlZGdlMiIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMjwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNNTQyLjIsLTE5My44OEM1NDIuMiwtMTgyLjMgNTQyLjIsLTE2Ni44NyA1NDIuMiwtMTUzLjgiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iNTQ0Ljc2LC0xNTMuODEgNTQyLjIsLTE0Ni41MSA1MzkuNjUsLTE1My44MSA1NDQuNzYsLTE1My44MSIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjU0Mi4yIiB5PSItMTY0Ljc0IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBjb250YWluc8KgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O243IC0tPgo8ZyBpZD0iZWRnZTgiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjc8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTU3My43MywtMTk3LjZDNTg2LjgzLC0xOTEuNTUgNjAyLjAyLC0xODQuMDUgNjE1LjIsLTE3Ni4yNCA2MjguMzUsLTE2OC40NSA2NDIuMTcsLTE1OC44MyA2NTMuODksLTE1MC4xOSIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSI2NTUuMTksLTE1Mi40MSA2NTkuNTEsLTE0NS45OSA2NTIuMTQsLTE0OC4zMSA2NTUuMTksLTE1Mi40MSIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjYzNi40OCIgeT0iLTE2NC43NCIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgaGFzIHJlZmVyZW5jZcKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMSYjNDU7Jmd0O24zIC0tPgo8ZyBpZD0iZWRnZTMiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4xJiM0NTsmZ3Q7bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTM2OS45MSwtMTA4LjAyQzM3NS42LC0xMDIuNTMgMzgxLjc3LC05Ni4zNCAzODcuMiwtOTAuNDQgMzk3Ljk0LC03OC43NiAzOTcuNjgsLTczLjAzIDQwOS44NCwtNjIuODQgNDE3LjU2LC01Ni4zNyA0MjYuNSwtNTAuNDMgNDM1LjM2LC00NS4yMiIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSI0MzYuNSwtNDcuNTEgNDQxLjU5LC00MS42OSA0MzMuOTgsLTQzLjA3IDQzNi41LC00Ny41MSIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjQwOS44NCIgeT0iLTcyLjA0IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBoYXMgYXR0ZXN0YXRpb27CoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjEmIzQ1OyZndDtuNCAtLT4KPGcgaWQ9ImVkZ2U1IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMSYjNDU7Jmd0O240PC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHN0cm9rZS1kYXNoYXJyYXk9IjUsMiIgZD0iTTMxOC43LC0xMTUuNDVDMzA2LjgxLC0xMTAuMDUgMjk0LjYsLTEwMi4wMyAyODcuNzYsLTkwLjQ0IDI4MC42LC03OC4zMSAyODAuMzEsLTYyLjY2IDI4MS45OSwtNDkuNTQiLz4KPHBvbHlnb24gZmlsbD0iIzY5NzQ4MCIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMjg0LjQ2LC01MC4yNSAyODMuMTMsLTQyLjY0IDI3OS40MiwtNDkuNDIgMjg0LjQ2LC01MC4yNSIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjI4Ny43NiIgeT0iLTcyLjA0IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMzZTQ5NTQiPsKgwqBhdHRlc3RlZCBuYW1lwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4xJiM0NTsmZ3Q7bjUgLS0+CjxnIGlkPSJlZGdlNiIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjEmIzQ1OyZndDtuNTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBzdHJva2UtZGFzaGFycmF5PSI1LDIiIGQ9Ik0zMTkuMDEsLTEyMi44MUMyNjguNTMsLTExOC4yMSAxNzMuNSwtMTA3LjU2IDE0NC41MSwtOTAuNDQgMTI3LjYxLC04MC40NiAxMTMuOTYsLTYyLjk2IDEwNC43MSwtNDguMzQiLz4KPHBvbHlnb24gZmlsbD0iIzY5NzQ4MCIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMTA3LjE0LC00Ny40MSAxMDEuMTcsLTQyLjQ5IDEwMi43NywtNTAuMDYgMTA3LjE0LC00Ny40MSIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjE0NC41MSIgeT0iLTc4Ljk0IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMzZTQ5NTQiPsKgwqBsYW5ndWFnZSBhbmQgd3JpdGluZ8KgwqA8L3RleHQ+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTc5LjM2IiB5PSItNjUuMTQiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzNlNDk1NCI+wqDCoHN5c3RlbcKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMiYjNDU7Jmd0O24zIC0tPgo8ZyBpZD0iZWRnZTQiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4yJiM0NTsmZ3Q7bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTUzNi4zNywtMTA3Ljk2QzUzMS42NSwtOTQuOTggNTI0LjI5LC03Ny4xMiA1MTUuMiwtNjIuODQgNTExLjksLTU3LjY1IDUwNy45MiwtNTIuNDcgNTAzLjg1LC00Ny42NSIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSI1MDUuNzcsLTQ1Ljk3IDQ5OS4wMiwtNDIuMTkgNTAxLjk0LC00OS4zNSA1MDUuNzcsLTQ1Ljk3Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNTI4Ljk1IiB5PSItNzIuMDQiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoGhhcyBhdHRlc3RhdGlvbsKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMiYjNDU7Jmd0O242IC0tPgo8ZyBpZD0iZWRnZTciIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4yJiM0NTsmZ3Q7bjY8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTU4NS4xMiwtMTEwLjY1QzYwNy4wOSwtMTAyLjggNjMwLjA5LC05NC4wNSA2MzQuMiwtOTAuNDQgNjQ1LjQzLC04MC41NyA2NTMuNzcsLTY2LjMzIDY1OS41OCwtNTMuNSIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSI2NjEuODcsLTU0LjY1IDY2Mi4zNiwtNDYuOTMgNjU3LjE2LC01Mi42NiA2NjEuODcsLTU0LjY1Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNjU0LjE4IiB5PSItNzIuMDQiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoGhhcyBhY2N1cmFjeSBhc3Nlc3NtZW50wqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wIC0tPgo8ZyBpZD0ibm9kZTEiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4wPC90aXRsZT4KPHBhdGggZmlsbD0iI2NiZTNlOSIgc3Ryb2tlPSIjMzE1YTY4IiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTU2MS4zOSwtMjMwLjI0QzU2MS4zOSwtMjMwLjI0IDUyMy4wMSwtMjMwLjI0IDUyMy4wMSwtMjMwLjI0IDUxNy4wMSwtMjMwLjI0IDUxMS4wMSwtMjI0LjI0IDUxMS4wMSwtMjE4LjI0IDUxMS4wMSwtMjE4LjI0IDUxMS4wMSwtMjA2LjI0IDUxMS4wMSwtMjA2LjI0IDUxMS4wMSwtMjAwLjI0IDUxNy4wMSwtMTk0LjI0IDUyMy4wMSwtMTk0LjI0IDUyMy4wMSwtMTk0LjI0IDU2MS4zOSwtMTk0LjI0IDU2MS4zOSwtMTk0LjI0IDU2Ny4zOSwtMTk0LjI0IDU3My4zOSwtMjAwLjI0IDU3My4zOSwtMjA2LjI0IDU3My4zOSwtMjA2LjI0IDU3My4zOSwtMjE4LjI0IDU3My4zOSwtMjE4LjI0IDU3My4zOSwtMjI0LjI0IDU2Ny4zOSwtMjMwLjI0IDU2MS4zOSwtMjMwLjI0Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNTIzLjI1IiB5PSItMjA4Ljg5IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTYzYzQ4Ij5QbGFjZTwvdGV4dD4KPC9nPgo8IS0tIG4xIC0tPgo8ZyBpZD0ibm9kZTIiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4xPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTM3MS4xOSwtMTQ0LjQ0QzM3MS4xOSwtMTQ0LjQ0IDMzMS4yMSwtMTQ0LjQ0IDMzMS4yMSwtMTQ0LjQ0IDMyNS4yMSwtMTQ0LjQ0IDMxOS4yMSwtMTM4LjQ0IDMxOS4yMSwtMTMyLjQ0IDMxOS4yMSwtMTMyLjQ0IDMxOS4yMSwtMTIwLjQ0IDMxOS4yMSwtMTIwLjQ0IDMxOS4yMSwtMTE0LjQ0IDMyNS4yMSwtMTA4LjQ0IDMzMS4yMSwtMTA4LjQ0IDMzMS4yMSwtMTA4LjQ0IDM3MS4xOSwtMTA4LjQ0IDM3MS4xOSwtMTA4LjQ0IDM3Ny4xOSwtMTA4LjQ0IDM4My4xOSwtMTE0LjQ0IDM4My4xOSwtMTIwLjQ0IDM4My4xOSwtMTIwLjQ0IDM4My4xOSwtMTMyLjQ0IDM4My4xOSwtMTMyLjQ0IDM4My4xOSwtMTM4LjQ0IDM3Ny4xOSwtMTQ0LjQ0IDM3MS4xOSwtMTQ0LjQ0Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMzMxLjQ1IiB5PSItMTIzLjA5IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5OYW1lPC90ZXh0Pgo8L2c+CjwhLS0gbjIgLS0+CjxnIGlkPSJub2RlMyIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjI8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNNTcyLjY1LC0xNDQuNDRDNTcyLjY1LC0xNDQuNDQgNTExLjc1LC0xNDQuNDQgNTExLjc1LC0xNDQuNDQgNTA1Ljc1LC0xNDQuNDQgNDk5Ljc1LC0xMzguNDQgNDk5Ljc1LC0xMzIuNDQgNDk5Ljc1LC0xMzIuNDQgNDk5Ljc1LC0xMjAuNDQgNDk5Ljc1LC0xMjAuNDQgNDk5Ljc1LC0xMTQuNDQgNTA1Ljc1LC0xMDguNDQgNTExLjc1LC0xMDguNDQgNTExLjc1LC0xMDguNDQgNTcyLjY1LC0xMDguNDQgNTcyLjY1LC0xMDguNDQgNTc4LjY1LC0xMDguNDQgNTg0LjY1LC0xMTQuNDQgNTg0LjY1LC0xMjAuNDQgNTg0LjY1LC0xMjAuNDQgNTg0LjY1LC0xMzIuNDQgNTg0LjY1LC0xMzIuNDQgNTg0LjY1LC0xMzguNDQgNTc4LjY1LC0xNDQuNDQgNTcyLjY1LC0xNDQuNDQiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI1MTEuOTkiIHk9Ii0xMjMuMDkiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPkxvY2F0aW9uPC90ZXh0Pgo8L2c+CjwhLS0gbjMgLS0+CjxnIGlkPSJub2RlNCIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNNTUxLjc0LC00MC40MkM1NTEuNzQsLTQwLjQyIDQwOC42NiwtNDAuNDIgNDA4LjY2LC00MC40MiA0MDIuNjYsLTQwLjQyIDM5Ni42NiwtMzQuNDIgMzk2LjY2LC0yOC40MiAzOTYuNjYsLTI4LjQyIDM5Ni42NiwtMTYuNDIgMzk2LjY2LC0xNi40MiAzOTYuNjYsLTEwLjQyIDQwMi42NiwtNC40MiA0MDguNjYsLTQuNDIgNDA4LjY2LC00LjQyIDU1MS43NCwtNC40MiA1NTEuNzQsLTQuNDIgNTU3Ljc0LC00LjQyIDU2My43NCwtMTAuNDIgNTYzLjc0LC0xNi40MiA1NjMuNzQsLTE2LjQyIDU2My43NCwtMjguNDIgNTYzLjc0LC0yOC40MiA1NjMuNzQsLTM0LjQyIDU1Ny43NCwtNDAuNDIgNTUxLjc0LC00MC40MiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjQwOC45IiB5PSItMTkuMDciIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPlRlbXBvcmFsIGF0dGVzdGF0aW9uPC90ZXh0Pgo8L2c+CjwhLS0gbjQgLS0+CjxnIGlkPSJub2RlNSIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjQ8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZjBmMWYzIiBzdHJva2U9IiM3NzgyOGMiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMzU4Ljk0LC00MC40MkMzNTguOTQsLTQwLjQyIDIxNy40NiwtNDAuNDIgMjE3LjQ2LC00MC40MiAyMTEuNDYsLTQwLjQyIDIwNS40NiwtMzQuNDIgMjA1LjQ2LC0yOC40MiAyMDUuNDYsLTI4LjQyIDIwNS40NiwtMTYuNDIgMjA1LjQ2LC0xNi40MiAyMDUuNDYsLTEwLjQyIDIxMS40NiwtNC40MiAyMTcuNDYsLTQuNDIgMjE3LjQ2LC00LjQyIDM1OC45NCwtNC40MiAzNTguOTQsLTQuNDIgMzY0Ljk0LC00LjQyIDM3MC45NCwtMTAuNDIgMzcwLjk0LC0xNi40MiAzNzAuOTQsLTE2LjQyIDM3MC45NCwtMjguNDIgMzcwLjk0LC0yOC40MiAzNzAuOTQsLTM0LjQyIDM2NC45NCwtNDAuNDIgMzU4Ljk0LC00MC40MiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjIxNy43IiB5PSItMTkuMDciIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMzMjNmNGIiPk9yaWdpbmFsJiM0NTtzY3JpcHQgbmFtZTwvdGV4dD4KPC9nPgo8IS0tIG41IC0tPgo8ZyBpZD0ibm9kZTYiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm41PC90aXRsZT4KPHBhdGggZmlsbD0iI2YwZjFmMyIgc3Ryb2tlPSIjNzc4MjhjIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTE3MC40LC00MC40MkMxNzAuNCwtNDAuNDIgMTIsLTQwLjQyIDEyLC00MC40MiA2LC00MC40MiAwLC0zNC40MiAwLC0yOC40MiAwLC0yOC40MiAwLC0xNi40MiAwLC0xNi40MiAwLC0xMC40MiA2LC00LjQyIDEyLC00LjQyIDEyLC00LjQyIDE3MC40LC00LjQyIDE3MC40LC00LjQyIDE3Ni40LC00LjQyIDE4Mi40LC0xMC40MiAxODIuNCwtMTYuNDIgMTgyLjQsLTE2LjQyIDE4Mi40LC0yOC40MiAxODIuNCwtMjguNDIgMTgyLjQsLTM0LjQyIDE3Ni40LC00MC40MiAxNzAuNCwtNDAuNDIiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMi4yNCIgeT0iLTE5LjA3IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMzIzZjRiIj5MYW5ndWFnZeKAk3NjcmlwdCBjb2RlPC90ZXh0Pgo8L2c+CjwhLS0gbjYgLS0+CjxnIGlkPSJub2RlNyIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjY8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNNzM4LjU0LC00NC44NEM3MzguNTQsLTQ0Ljg0IDYwMS44NiwtNDQuODQgNjAxLjg2LC00NC44NCA1OTUuODYsLTQ0Ljg0IDU4OS44NiwtMzguODQgNTg5Ljg2LC0zMi44NCA1ODkuODYsLTMyLjg0IDU4OS44NiwtMTIgNTg5Ljg2LC0xMiA1ODkuODYsLTYgNTk1Ljg2LDAgNjAxLjg2LDAgNjAxLjg2LDAgNzM4LjU0LDAgNzM4LjU0LDAgNzQ0LjU0LDAgNzUwLjU0LC02IDc1MC41NCwtMTIgNzUwLjU0LC0xMiA3NTAuNTQsLTMyLjg0IDc1MC41NCwtMzIuODQgNzUwLjU0LC0zOC44NCA3NDQuNTQsLTQ0Ljg0IDczOC41NCwtNDQuODQiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI2MDIuMSIgeT0iLTI0Ljg3IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5Qb3NpdGlvbmFsIGFjY3VyYWN5PC90ZXh0Pgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjYyOC42OSIgeT0iLTEwLjM3IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5hc3Nlc3NtZW50PC90ZXh0Pgo8L2c+CjwhLS0gbjcgLS0+CjxnIGlkPSJub2RlOCIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjc8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNNzQ2LjI5LC0xNDQuNDRDNzQ2LjI5LC0xNDQuNDQgNjIwLjExLC0xNDQuNDQgNjIwLjExLC0xNDQuNDQgNjE0LjExLC0xNDQuNDQgNjA4LjExLC0xMzguNDQgNjA4LjExLC0xMzIuNDQgNjA4LjExLC0xMzIuNDQgNjA4LjExLC0xMjAuNDQgNjA4LjExLC0xMjAuNDQgNjA4LjExLC0xMTQuNDQgNjE0LjExLC0xMDguNDQgNjIwLjExLC0xMDguNDQgNjIwLjExLC0xMDguNDQgNzQ2LjI5LC0xMDguNDQgNzQ2LjI5LC0xMDguNDQgNzUyLjI5LC0xMDguNDQgNzU4LjI5LC0xMTQuNDQgNzU4LjI5LC0xMjAuNDQgNzU4LjI5LC0xMjAuNDQgNzU4LjI5LC0xMzIuNDQgNzU4LjI5LC0xMzIuNDQgNzU4LjI5LC0xMzguNDQgNzUyLjI5LC0xNDQuNDQgNzQ2LjI5LC0xNDQuNDQiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI2MjAuMzUiIHk9Ii0xMjMuMDkiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPlJlZmVyZW5jZSBjaXRhdGlvbjwvdGV4dD4KPC9nPgo8L2c+Cjwvc3ZnPgo=",
  "figures/overview/europeana-places.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSI2OTAiCiB2aWV3Qm94PSIwLjAwIDAuMDAgNjkyLjAwIDI0NS4wMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CjxnIGlkPSJncmFwaDAiIGNsYXNzPSJncmFwaCIgdHJhbnNmb3JtPSJzY2FsZSgxIDEpIHJvdGF0ZSgwKSB0cmFuc2xhdGUoMTQuNCAyMzAuODQpIj4KPHRpdGxlPk92ZXJ2aWV3PC90aXRsZT4KPHBvbHlnb24gZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBwb2ludHM9Ii0xNC40LDE0LjQgLTE0LjQsLTIzMC44NCA2NzcuNDksLTIzMC44NCA2NzcuNDksMTQuNCAtMTQuNCwxNC40Ii8+CjwhLS0gbjAmIzQ1OyZndDtuMSAtLT4KPGcgaWQ9ImVkZ2UxIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24xPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0zNzYuOTEsLTE4MC4wNUMzOTAuNTQsLTE3MC4zIDQwOC4yLC0xNTguMjIgNDI0LjY2LC0xNDguNjQgNDMyLjY0LC0xNDMuOTkgNDQxLjM0LC0xMzkuMzkgNDQ5LjgzLC0xMzUuMTIiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iNDUwLjkyLC0xMzcuNDQgNDU2LjMzLC0xMzEuOTEgNDQ4LjY2LC0xMzIuODUgNDUwLjkyLC0xMzcuNDQiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI0MjQuNjYiIHk9Ii0xNTAuOTQiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoG9yZTpwcm94eUZvcsKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O24yIC0tPgo8ZyBpZD0iZWRnZTIiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjI8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTMxMy45MiwtMTc5Ljk2QzMwNy4zNCwtMTc1LjI0IDMwMS40LC0xNjkuNDUgMjk3LjUxLC0xNjIuNDQgMjkzLjc3LC0xNTUuNyAyOTIuNjcsLTE0Ny41OCAyOTIuODIsLTEzOS45MiIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIyOTUuMzYsLTE0MC4xMiAyOTMuMzgsLTEzMi42NSAyOTAuMjcsLTEzOS43MyAyOTUuMzYsLTE0MC4xMiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjI5Ny41MSIgeT0iLTE1MC45NCIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgZGN0ZXJtczpzcGF0aWFswqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4yJiM0NTsmZ3Q7bjQgLS0+CjxnIGlkPSJlZGdlNCIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjImIzQ1OyZndDtuNDwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMjQ4LjMzLC0xMDQuNzdDMjE3Ljc2LC05OS40NCAxNzguMDYsLTkwLjU1IDE0NC44NSwtNzYuNjQgMTI4LjM5LC02OS43NCAxMTEuNTQsLTU5LjY4IDk3LjM0LC01MC4xNiIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSI5OS4wNiwtNDguMjQgOTEuNTksLTQ2LjIyIDk2LjE3LC01Mi40NSA5OS4wNiwtNDguMjQiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxNDQuODUiIHk9Ii02NS4xNCIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgb3dsOnNhbWVBc8KgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMiYjNDU7Jmd0O241IC0tPgo8ZyBpZD0iZWRnZTUiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4yJiM0NTsmZ3Q7bjU8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgc3Ryb2tlLWRhc2hhcnJheT0iNSwyIiBkPSJNMjYyLjI2LC05NC4wOUMyNTUuMzgsLTg5LjI2IDI0OC44MiwtODMuNDQgMjQ0LjA1LC03Ni42NCAyMzguNDksLTY4LjcxIDIzNS4zNSwtNTguNjUgMjMzLjU5LC00OS40MiIvPgo8cG9seWdvbiBmaWxsPSIjNjk3NDgwIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIyMzYuMTIsLTQ5LjExIDIzMi41LC00Mi4yNyAyMzEuMDcsLTQ5Ljg4IDIzNi4xMiwtNDkuMTEiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyNDQuMDUiIHk9Ii02NS4xNCIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjM2U0OTU0Ij7CoMKgc2tvczpwcmVmTGFiZWzCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjImIzQ1OyZndDtuNiAtLT4KPGcgaWQ9ImVkZ2U2IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMiYjNDU7Jmd0O242PC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHN0cm9rZS1kYXNoYXJyYXk9IjUsMiIgZD0iTTMyNC45NSwtOTQuMTVDMzMyLjAzLC04OC45OCAzMzkuMzYsLTgyLjk5IDM0NS40LC03Ni42NCAzNTMuMzksLTY4LjI2IDM2MC43LC01Ny44MyAzNjYuNTUsLTQ4LjQzIi8+Cjxwb2x5Z29uIGZpbGw9IiM2OTc0ODAiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjM2OC42NCwtNDkuOSAzNzAuMjEsLTQyLjMzIDM2NC4yNiwtNDcuMjcgMzY4LjY0LC00OS45Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMzU2LjU0IiB5PSItNjUuMTQiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzNlNDk1NCI+wqDCoHdnczg0X3BvczpsYXTCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjImIzQ1OyZndDtuNyAtLT4KPGcgaWQ9ImVkZ2U3IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMiYjNDU7Jmd0O243PC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHN0cm9rZS1kYXNoYXJyYXk9IjUsMiIgZD0iTTM0Ni4zMSwtMTA1LjA1QzM4Ny4yMywtOTguODMgNDQxLjgyLC04OC42OCA0NjAuNCwtNzYuNjQgNDcxLjEzLC02OS42OSA0NzkuOTEsLTU4LjY5IDQ4Ni40MSwtNDguNDkiLz4KPHBvbHlnb24gZmlsbD0iIzY5NzQ4MCIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iNDg4LjQ5LC00OS45OSA0OTAuMDQsLTQyLjQxIDQ4NC4xMSwtNDcuMzcgNDg4LjQ5LC00OS45OSIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjQ3NS4xMiIgeT0iLTY1LjE0IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMzZTQ5NTQiPsKgwqB3Z3M4NF9wb3M6bG9uZ8KgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMyYjNDU7Jmd0O24xIC0tPgo8ZyBpZD0iZWRnZTMiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4zJiM0NTsmZ3Q7bjE8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTUzOC4zLC0xODAuMDRDNTMzLjI0LC0xNzAuNjIgNTI2LjcxLC0xNTguODYgNTIwLjQsLTE0OC42NCA1MTguMzUsLTE0NS4zMSA1MTYuMTEsLTE0MS44NSA1MTMuODUsLTEzOC40NiIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSI1MTYuMTMsLTEzNy4yNiA1MDkuOTIsLTEzMi42NiA1MTEuOSwtMTQwLjEzIDUxNi4xMywtMTM3LjI2Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNTI4LjIxIiB5PSItMTUwLjk0IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBlZG06YWdncmVnYXRlZENIT8KgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCAtLT4KPGcgaWQ9Im5vZGUxIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMDwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0zODcuNDksLTIxNi40NEMzODcuNDksLTIxNi40NCAzMTkuMzIsLTIxNi40NCAzMTkuMzIsLTIxNi40NCAzMTMuMzIsLTIxNi40NCAzMDcuMzIsLTIxMC40NCAzMDcuMzIsLTIwNC40NCAzMDcuMzIsLTIwNC40NCAzMDcuMzIsLTE5Mi40NCAzMDcuMzIsLTE5Mi40NCAzMDcuMzIsLTE4Ni40NCAzMTMuMzIsLTE4MC40NCAzMTkuMzIsLTE4MC40NCAzMTkuMzIsLTE4MC40NCAzODcuNDksLTE4MC40NCAzODcuNDksLTE4MC40NCAzOTMuNDksLTE4MC40NCAzOTkuNDksLTE4Ni40NCAzOTkuNDksLTE5Mi40NCAzOTkuNDksLTE5Mi40NCAzOTkuNDksLTIwNC40NCAzOTkuNDksLTIwNC40NCAzOTkuNDksLTIxMC40NCAzOTMuNDksLTIxNi40NCAzODcuNDksLTIxNi40NCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjMxOS41NiIgeT0iLTE5NS4wOSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+b3JlOlByb3h5PC90ZXh0Pgo8L2c+CjwhLS0gbjEgLS0+CjxnIGlkPSJub2RlMiIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjE8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNNTYxLjEsLTEzMC42NEM1NjEuMSwtMTMwLjY0IDQzMS43MSwtMTMwLjY0IDQzMS43MSwtMTMwLjY0IDQyNS43MSwtMTMwLjY0IDQxOS43MSwtMTI0LjY0IDQxOS43MSwtMTE4LjY0IDQxOS43MSwtMTE4LjY0IDQxOS43MSwtMTA2LjY0IDQxOS43MSwtMTA2LjY0IDQxOS43MSwtMTAwLjY0IDQyNS43MSwtOTQuNjQgNDMxLjcxLC05NC42NCA0MzEuNzEsLTk0LjY0IDU2MS4xLC05NC42NCA1NjEuMSwtOTQuNjQgNTY3LjEsLTk0LjY0IDU3My4xLC0xMDAuNjQgNTczLjEsLTEwNi42NCA1NzMuMSwtMTA2LjY0IDU3My4xLC0xMTguNjQgNTczLjEsLTExOC42NCA1NzMuMSwtMTI0LjY0IDU2Ny4xLC0xMzAuNjQgNTYxLjEsLTEzMC42NCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjQzMS45NSIgeT0iLTEwOS4yOSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+ZWRtOlByb3ZpZGVkQ0hPPC90ZXh0Pgo8L2c+CjwhLS0gbjIgLS0+CjxnIGlkPSJub2RlMyIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjI8L3RpdGxlPgo8cGF0aCBmaWxsPSIjY2JlM2U5IiBzdHJva2U9IiMzMTVhNjgiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMzMzLjkxLC0xMzAuNjRDMzMzLjkxLC0xMzAuNjQgMjYwLjksLTEzMC42NCAyNjAuOSwtMTMwLjY0IDI1NC45LC0xMzAuNjQgMjQ4LjksLTEyNC42NCAyNDguOSwtMTE4LjY0IDI0OC45LC0xMTguNjQgMjQ4LjksLTEwNi42NCAyNDguOSwtMTA2LjY0IDI0OC45LC0xMDAuNjQgMjU0LjksLTk0LjY0IDI2MC45LC05NC42NCAyNjAuOSwtOTQuNjQgMzMzLjkxLC05NC42NCAzMzMuOTEsLTk0LjY0IDMzOS45MSwtOTQuNjQgMzQ1LjkxLC0xMDAuNjQgMzQ1LjkxLC0xMDYuNjQgMzQ1LjkxLC0xMDYuNjQgMzQ1LjkxLC0xMTguNjQgMzQ1LjkxLC0xMTguNjQgMzQ1LjkxLC0xMjQuNjQgMzM5LjkxLC0xMzAuNjQgMzMzLjkxLC0xMzAuNjQiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyNjEuMTQiIHk9Ii0xMDkuMjkiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNjNjNDgiPmVkbTpQbGFjZTwvdGV4dD4KPC9nPgo8IS0tIG4zIC0tPgo8ZyBpZD0ibm9kZTQiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4zPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTYwNC4wMywtMjE2LjQ0QzYwNC4wMywtMjE2LjQ0IDQ5MC43NywtMjE2LjQ0IDQ5MC43NywtMjE2LjQ0IDQ4NC43NywtMjE2LjQ0IDQ3OC43NywtMjEwLjQ0IDQ3OC43NywtMjA0LjQ0IDQ3OC43NywtMjA0LjQ0IDQ3OC43NywtMTkyLjQ0IDQ3OC43NywtMTkyLjQ0IDQ3OC43NywtMTg2LjQ0IDQ4NC43NywtMTgwLjQ0IDQ5MC43NywtMTgwLjQ0IDQ5MC43NywtMTgwLjQ0IDYwNC4wMywtMTgwLjQ0IDYwNC4wMywtMTgwLjQ0IDYxMC4wMywtMTgwLjQ0IDYxNi4wMywtMTg2LjQ0IDYxNi4wMywtMTkyLjQ0IDYxNi4wMywtMTkyLjQ0IDYxNi4wMywtMjA0LjQ0IDYxNi4wMywtMjA0LjQ0IDYxNi4wMywtMjEwLjQ0IDYxMC4wMywtMjE2LjQ0IDYwNC4wMywtMjE2LjQ0Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNDkxLjAxIiB5PSItMTk1LjA5IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5vcmU6QWdncmVnYXRpb248L3RleHQ+CjwvZz4KPCEtLSBuNCAtLT4KPGcgaWQ9Im5vZGU1IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uNDwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0xMTAuODEsLTQ0Ljg0QzExMC44MSwtNDQuODQgMTIsLTQ0Ljg0IDEyLC00NC44NCA2LC00NC44NCAwLC0zOC44NCAwLC0zMi44NCAwLC0zMi44NCAwLC0xMiAwLC0xMiAwLC02IDYsMCAxMiwwIDEyLDAgMTEwLjgxLDAgMTEwLjgxLDAgMTE2LjgxLDAgMTIyLjgxLC02IDEyMi44MSwtMTIgMTIyLjgxLC0xMiAxMjIuODEsLTMyLjg0IDEyMi44MSwtMzIuODQgMTIyLjgxLC0zOC44NCAxMTYuODEsLTQ0Ljg0IDExMC44MSwtNDQuODQiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMi4yNCIgeT0iLTI0Ljg3IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5FeHRlcm5hbCBwbGFjZTwvdGV4dD4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIzMC43OSIgeT0iLTEwLjM3IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5pZGVudGlmaWVyPC90ZXh0Pgo8L2c+CjwhLS0gbjUgLS0+CjxnIGlkPSJub2RlNiIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjU8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZjBmMWYzIiBzdHJva2U9IiM3NzgyOGMiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMzA1LjM5LC00MC40MkMzMDUuMzksLTQwLjQyIDE1Ny40MiwtNDAuNDIgMTU3LjQyLC00MC40MiAxNTEuNDIsLTQwLjQyIDE0NS40MiwtMzQuNDIgMTQ1LjQyLC0yOC40MiAxNDUuNDIsLTI4LjQyIDE0NS40MiwtMTYuNDIgMTQ1LjQyLC0xNi40MiAxNDUuNDIsLTEwLjQyIDE1MS40MiwtNC40MiAxNTcuNDIsLTQuNDIgMTU3LjQyLC00LjQyIDMwNS4zOSwtNC40MiAzMDUuMzksLTQuNDIgMzExLjM5LC00LjQyIDMxNy4zOSwtMTAuNDIgMzE3LjM5LC0xNi40MiAzMTcuMzksLTE2LjQyIDMxNy4zOSwtMjguNDIgMzE3LjM5LC0yOC40MiAzMTcuMzksLTM0LjQyIDMxMS4zOSwtNDAuNDIgMzA1LjM5LC00MC40MiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjE1Ny42NiIgeT0iLTE5LjA3IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMzIzZjRiIj5QcmVmZXJyZWQgcGxhY2UgbmFtZTwvdGV4dD4KPC9nPgo8IS0tIG42IC0tPgo8ZyBpZD0ibm9kZTciIGNsYXNzPSJub2RlIj4KPHRpdGxlPm42PC90aXRsZT4KPHBhdGggZmlsbD0iI2YwZjFmMyIgc3Ryb2tlPSIjNzc4MjhjIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTQwOC44NCwtNDAuNDJDNDA4Ljg0LC00MC40MiAzNTEuOTcsLTQwLjQyIDM1MS45NywtNDAuNDIgMzQ1Ljk3LC00MC40MiAzMzkuOTcsLTM0LjQyIDMzOS45NywtMjguNDIgMzM5Ljk3LC0yOC40MiAzMzkuOTcsLTE2LjQyIDMzOS45NywtMTYuNDIgMzM5Ljk3LC0xMC40MiAzNDUuOTcsLTQuNDIgMzUxLjk3LC00LjQyIDM1MS45NywtNC40MiA0MDguODQsLTQuNDIgNDA4Ljg0LC00LjQyIDQxNC44NCwtNC40MiA0MjAuODQsLTEwLjQyIDQyMC44NCwtMTYuNDIgNDIwLjg0LC0xNi40MiA0MjAuODQsLTI4LjQyIDQyMC44NCwtMjguNDIgNDIwLjg0LC0zNC40MiA0MTQuODQsLTQwLjQyIDQwOC44NCwtNDAuNDIiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIzNTIuMjEiIHk9Ii0xOS4wNyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzMyM2Y0YiI+TGF0aXR1ZGU8L3RleHQ+CjwvZz4KPCEtLSBuNyAtLT4KPGcgaWQ9Im5vZGU4IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uNzwvdGl0bGU+CjxwYXRoIGZpbGw9IiNmMGYxZjMiIHN0cm9rZT0iIzc3ODI4YyIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik01MzQuNjgsLTQwLjQyQzUzNC42OCwtNDAuNDIgNDY0LjEzLC00MC40MiA0NjQuMTMsLTQwLjQyIDQ1OC4xMywtNDAuNDIgNDUyLjEzLC0zNC40MiA0NTIuMTMsLTI4LjQyIDQ1Mi4xMywtMjguNDIgNDUyLjEzLC0xNi40MiA0NTIuMTMsLTE2LjQyIDQ1Mi4xMywtMTAuNDIgNDU4LjEzLC00LjQyIDQ2NC4xMywtNC40MiA0NjQuMTMsLTQuNDIgNTM0LjY4LC00LjQyIDUzNC42OCwtNC40MiA1NDAuNjgsLTQuNDIgNTQ2LjY4LC0xMC40MiA1NDYuNjgsLTE2LjQyIDU0Ni42OCwtMTYuNDIgNTQ2LjY4LC0yOC40MiA1NDYuNjgsLTI4LjQyIDU0Ni42OCwtMzQuNDIgNTQwLjY4LC00MC40MiA1MzQuNjgsLTQwLjQyIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNDY0LjM3IiB5PSItMTkuMDciIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMzMjNmNGIiPkxvbmdpdHVkZTwvdGV4dD4KPC9nPgo8L2c+Cjwvc3ZnPgo=",
  "figures/overview/linkedearth.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSIxMzUwIgogdmlld0JveD0iMC4wMCAwLjAwIDQ2NS4wMCAzMjIuMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgo8ZyBpZD0iZ3JhcGgwIiBjbGFzcz0iZ3JhcGgiIHRyYW5zZm9ybT0ic2NhbGUoMSAxKSByb3RhdGUoMCkgdHJhbnNsYXRlKDE0LjQgMzA3LjgpIj4KPHRpdGxlPk92ZXJ2aWV3PC90aXRsZT4KPHBvbHlnb24gZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBwb2ludHM9Ii0xNC40LDE0LjQgLTE0LjQsLTMwNy44IDQ1MC43LC0zMDcuOCA0NTAuNywxNC40IC0xNC40LDE0LjQiLz4KPCEtLSBuMCYjNDU7Jmd0O24xIC0tPgo8ZyBpZD0iZWRnZTEiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjE8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTIxMy4wOCwtMjY1LjU3QzE5Mi4zMSwtMjU5Ljg4IDE2Ni43OCwtMjUxLjMgMTQ1LjksLTIzOS40IDEzMy44OSwtMjMyLjU1IDEyMi4xMSwtMjIyLjg4IDExMi40OSwtMjEzLjk1Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjExNC40OCwtMjEyLjMyIDEwNy40NCwtMjA5LjEyIDExMC45NSwtMjE2LjAxIDExNC40OCwtMjEyLjMyIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTQ1LjkiIHk9Ii0yMjcuOSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgaGFzIHBhbGVvIGRhdGHCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAmIzQ1OyZndDtuNCAtLT4KPGcgaWQ9ImVkZ2U0IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O240PC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0yNTEuOTEsLTI1Ny4wNEMyNTEuOTEsLTI0NS40NiAyNTEuOTEsLTIzMC4wMyAyNTEuOTEsLTIxNi45NiIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIyNTQuNDcsLTIxNi45NyAyNTEuOTEsLTIwOS42NyAyNDkuMzYsLTIxNi45NyAyNTQuNDcsLTIxNi45NyIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjI1MS45MSIgeT0iLTIyNy45IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBoYXMgbG9jYXRpb27CoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAmIzQ1OyZndDtuNSAtLT4KPGcgaWQ9ImVkZ2U1IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O241PC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHN0cm9rZS1kYXNoYXJyYXk9IjUsMiIgZD0iTTI5MC44OCwtMjY1LjM1QzMwOC4zOCwtMjU5LjkgMzI4LjUxLC0yNTEuNiAzNDMuOTEsLTIzOS40IDM1Mi4wMiwtMjMyLjk4IDM1OC44NywtMjI0LjAzIDM2NC4xOSwtMjE1LjU0Ii8+Cjxwb2x5Z29uIGZpbGw9IiM2OTc0ODAiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjM2Ni4yNywtMjE3LjAzIDM2Ny43NiwtMjA5LjQ0IDM2MS44NiwtMjE0LjQ1IDM2Ni4yNywtMjE3LjAzIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMzU2LjI1IiB5PSItMjI3LjkiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzNlNDk1NCI+wqDCoGxlOm5hbWXCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjEmIzQ1OyZndDtuMiAtLT4KPGcgaWQ9ImVkZ2UyIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMSYjNDU7Jmd0O24yPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik04Ny40MywtMTcxLjI0Qzg1Ljc2LC0xNTkuNTUgODMuNTIsLTE0My45MyA4MS42MywtMTMwLjc4Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9Ijg0LjIxLC0xMzAuNzEgODAuNjQsLTEyMy44NSA3OS4xNSwtMTMxLjQ0IDg0LjIxLC0xMzAuNzEiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI4NC42MyIgeT0iLTE0Mi4xIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBoYXMgbWVhc3VyZW1lbnQgdGFibGXCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjImIzQ1OyZndDtuMyAtLT4KPGcgaWQ9ImVkZ2UzIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMiYjNDU7Jmd0O24zPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik03Ny45MSwtODUuNDRDNzcuOTEsLTczLjg2IDc3LjkxLC01OC40MyA3Ny45MSwtNDUuMzYiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iODAuNDcsLTQ1LjM3IDc3LjkxLC0zOC4wNyA3NS4zNiwtNDUuMzcgODAuNDcsLTQ1LjM3Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNzcuOTEiIHk9Ii01Ni4zIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBoYXMgdmFyaWFibGXCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjQmIzQ1OyZndDtuNiAtLT4KPGcgaWQ9ImVkZ2U2IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uNCYjNDU7Jmd0O242PC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHN0cm9rZS1kYXNoYXJyYXk9IjUsMiIgZD0iTTI1MS45MSwtMTcxLjI0QzI1MS45MSwtMTU5LjY2IDI1MS45MSwtMTQ0LjIzIDI1MS45MSwtMTMxLjE2Ii8+Cjxwb2x5Z29uIGZpbGw9IiM2OTc0ODAiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjI1NC40NywtMTMxLjE3IDI1MS45MSwtMTIzLjg3IDI0OS4zNiwtMTMxLjE3IDI1NC40NywtMTMxLjE3Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjUxLjkxIiB5PSItMTQyLjEiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzNlNDk1NCI+wqDCoGxhdGl0dWRlwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG40JiM0NTsmZ3Q7bjcgLS0+CjxnIGlkPSJlZGdlNyIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjQmIzQ1OyZndDtuNzwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBzdHJva2UtZGFzaGFycmF5PSI1LDIiIGQ9Ik0yOTEuOTEsLTE3MS4xNkMzMDEuNTEsLTE2Ni4xNCAzMTEuNDMsLTE2MC4yMSAzMTkuOTEsLTE1My42IDMyOC45NiwtMTQ2LjU1IDMzNy42LC0xMzcuNDEgMzQ0LjczLC0xMjguOTYiLz4KPHBvbHlnb24gZmlsbD0iIzY5NzQ4MCIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMzQ2LjYxLC0xMzAuNjggMzQ5LjI0LC0xMjMuNDEgMzQyLjY1LC0xMjcuNDUgMzQ2LjYxLC0xMzAuNjgiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIzMzQuNCIgeT0iLTE0Mi4xIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMzZTQ5NTQiPsKgwqBsb25naXR1ZGXCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAgLS0+CjxnIGlkPSJub2RlMSIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjA8L3RpdGxlPgo8cGF0aCBmaWxsPSIjY2JlM2U5IiBzdHJva2U9IiMzMTVhNjgiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMjc4LjM1LC0yOTMuNEMyNzguMzUsLTI5My40IDIyNS40OCwtMjkzLjQgMjI1LjQ4LC0yOTMuNCAyMTkuNDgsLTI5My40IDIxMy40OCwtMjg3LjQgMjEzLjQ4LC0yODEuNCAyMTMuNDgsLTI4MS40IDIxMy40OCwtMjY5LjQgMjEzLjQ4LC0yNjkuNCAyMTMuNDgsLTI2My40IDIxOS40OCwtMjU3LjQgMjI1LjQ4LC0yNTcuNCAyMjUuNDgsLTI1Ny40IDI3OC4zNSwtMjU3LjQgMjc4LjM1LC0yNTcuNCAyODQuMzUsLTI1Ny40IDI5MC4zNSwtMjYzLjQgMjkwLjM1LC0yNjkuNCAyOTAuMzUsLTI2OS40IDI5MC4zNSwtMjgxLjQgMjkwLjM1LC0yODEuNCAyOTAuMzUsLTI4Ny40IDI4NC4zNSwtMjkzLjQgMjc4LjM1LC0yOTMuNCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjIyNS43MiIgeT0iLTI3Mi4wNSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE2M2M0OCI+RGF0YXNldDwvdGV4dD4KPC9nPgo8IS0tIG4xIC0tPgo8ZyBpZD0ibm9kZTIiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4xPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTEyNS4yMSwtMjA3LjZDMTI1LjIxLC0yMDcuNiA1NC42MiwtMjA3LjYgNTQuNjIsLTIwNy42IDQ4LjYyLC0yMDcuNiA0Mi42MiwtMjAxLjYgNDIuNjIsLTE5NS42IDQyLjYyLC0xOTUuNiA0Mi42MiwtMTgzLjYgNDIuNjIsLTE4My42IDQyLjYyLC0xNzcuNiA0OC42MiwtMTcxLjYgNTQuNjIsLTE3MS42IDU0LjYyLC0xNzEuNiAxMjUuMjEsLTE3MS42IDEyNS4yMSwtMTcxLjYgMTMxLjIxLC0xNzEuNiAxMzcuMjEsLTE3Ny42IDEzNy4yMSwtMTgzLjYgMTM3LjIxLC0xODMuNiAxMzcuMjEsLTE5NS42IDEzNy4yMSwtMTk1LjYgMTM3LjIxLC0yMDEuNiAxMzEuMjEsLTIwNy42IDEyNS4yMSwtMjA3LjYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI1NC44NiIgeT0iLTE4Ni4yNSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+UGFsZW9EYXRhPC90ZXh0Pgo8L2c+CjwhLS0gbjIgLS0+CjxnIGlkPSJub2RlMyIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjI8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMTQzLjgzLC0xMjEuOEMxNDMuODMsLTEyMS44IDEyLC0xMjEuOCAxMiwtMTIxLjggNiwtMTIxLjggMCwtMTE1LjggMCwtMTA5LjggMCwtMTA5LjggMCwtOTcuOCAwLC05Ny44IDAsLTkxLjggNiwtODUuOCAxMiwtODUuOCAxMiwtODUuOCAxNDMuODMsLTg1LjggMTQzLjgzLC04NS44IDE0OS44MywtODUuOCAxNTUuODMsLTkxLjggMTU1LjgzLC05Ny44IDE1NS44MywtOTcuOCAxNTUuODMsLTEwOS44IDE1NS44MywtMTA5LjggMTU1LjgzLC0xMTUuOCAxNDkuODMsLTEyMS44IDE0My44MywtMTIxLjgiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMi4yNCIgeT0iLTEwMC40NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+TWVhc3VyZW1lbnQgdGFibGU8L3RleHQ+CjwvZz4KPCEtLSBuMyAtLT4KPGcgaWQ9Im5vZGU0IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMzwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0xMDYuMzcsLTM2QzEwNi4zNywtMzYgNDkuNDYsLTM2IDQ5LjQ2LC0zNiA0My40NiwtMzYgMzcuNDYsLTMwIDM3LjQ2LC0yNCAzNy40NiwtMjQgMzcuNDYsLTEyIDM3LjQ2LC0xMiAzNy40NiwtNiA0My40NiwwIDQ5LjQ2LDAgNDkuNDYsMCAxMDYuMzcsMCAxMDYuMzcsMCAxMTIuMzcsMCAxMTguMzcsLTYgMTE4LjM3LC0xMiAxMTguMzcsLTEyIDExOC4zNywtMjQgMTE4LjM3LC0yNCAxMTguMzcsLTMwIDExMi4zNywtMzYgMTA2LjM3LC0zNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjQ5LjciIHk9Ii0xNC42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+VmFyaWFibGU8L3RleHQ+CjwvZz4KPCEtLSBuNCAtLT4KPGcgaWQ9Im5vZGU1IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uNDwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0yODIuMzYsLTIwNy42QzI4Mi4zNiwtMjA3LjYgMjIxLjQ3LC0yMDcuNiAyMjEuNDcsLTIwNy42IDIxNS40NywtMjA3LjYgMjA5LjQ3LC0yMDEuNiAyMDkuNDcsLTE5NS42IDIwOS40NywtMTk1LjYgMjA5LjQ3LC0xODMuNiAyMDkuNDcsLTE4My42IDIwOS40NywtMTc3LjYgMjE1LjQ3LC0xNzEuNiAyMjEuNDcsLTE3MS42IDIyMS40NywtMTcxLjYgMjgyLjM2LC0xNzEuNiAyODIuMzYsLTE3MS42IDI4OC4zNiwtMTcxLjYgMjk0LjM2LC0xNzcuNiAyOTQuMzYsLTE4My42IDI5NC4zNiwtMTgzLjYgMjk0LjM2LC0xOTUuNiAyOTQuMzYsLTE5NS42IDI5NC4zNiwtMjAxLjYgMjg4LjM2LC0yMDcuNiAyODIuMzYsLTIwNy42Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjIxLjcxIiB5PSItMTg2LjI1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5Mb2NhdGlvbjwvdGV4dD4KPC9nPgo8IS0tIG41IC0tPgo8ZyBpZD0ibm9kZTYiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm41PC90aXRsZT4KPHBhdGggZmlsbD0iI2YwZjFmMyIgc3Ryb2tlPSIjNzc4MjhjIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTQyNC4zLC0yMDcuNkM0MjQuMywtMjA3LjYgMzI5LjUzLC0yMDcuNiAzMjkuNTMsLTIwNy42IDMyMy41MywtMjA3LjYgMzE3LjUzLC0yMDEuNiAzMTcuNTMsLTE5NS42IDMxNy41MywtMTk1LjYgMzE3LjUzLC0xODMuNiAzMTcuNTMsLTE4My42IDMxNy41MywtMTc3LjYgMzIzLjUzLC0xNzEuNiAzMjkuNTMsLTE3MS42IDMyOS41MywtMTcxLjYgNDI0LjMsLTE3MS42IDQyNC4zLC0xNzEuNiA0MzAuMywtMTcxLjYgNDM2LjMsLTE3Ny42IDQzNi4zLC0xODMuNiA0MzYuMywtMTgzLjYgNDM2LjMsLTE5NS42IDQzNi4zLC0xOTUuNiA0MzYuMywtMjAxLjYgNDMwLjMsLTIwNy42IDQyNC4zLC0yMDcuNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjMyOS43NyIgeT0iLTE4Ni4yNSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzMyM2Y0YiI+RGF0YXNldCBuYW1lPC90ZXh0Pgo8L2c+CjwhLS0gbjYgLS0+CjxnIGlkPSJub2RlNyIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjY8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZjBmMWYzIiBzdHJva2U9IiM3NzgyOGMiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMjgwLjM1LC0xMjEuOEMyODAuMzUsLTEyMS44IDIyMy40OCwtMTIxLjggMjIzLjQ4LC0xMjEuOCAyMTcuNDgsLTEyMS44IDIxMS40OCwtMTE1LjggMjExLjQ4LC0xMDkuOCAyMTEuNDgsLTEwOS44IDIxMS40OCwtOTcuOCAyMTEuNDgsLTk3LjggMjExLjQ4LC05MS44IDIxNy40OCwtODUuOCAyMjMuNDgsLTg1LjggMjIzLjQ4LC04NS44IDI4MC4zNSwtODUuOCAyODAuMzUsLTg1LjggMjg2LjM1LC04NS44IDI5Mi4zNSwtOTEuOCAyOTIuMzUsLTk3LjggMjkyLjM1LC05Ny44IDI5Mi4zNSwtMTA5LjggMjkyLjM1LC0xMDkuOCAyOTIuMzUsLTExNS44IDI4Ni4zNSwtMTIxLjggMjgwLjM1LC0xMjEuOCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjIyMy43MiIgeT0iLTEwMC40NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzMyM2Y0YiI+TGF0aXR1ZGU8L3RleHQ+CjwvZz4KPCEtLSBuNyAtLT4KPGcgaWQ9Im5vZGU4IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uNzwvdGl0bGU+CjxwYXRoIGZpbGw9IiNmMGYxZjMiIHN0cm9rZT0iIzc3ODI4YyIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0zOTguMTksLTEyMS44QzM5OC4xOSwtMTIxLjggMzI3LjY0LC0xMjEuOCAzMjcuNjQsLTEyMS44IDMyMS42NCwtMTIxLjggMzE1LjY0LC0xMTUuOCAzMTUuNjQsLTEwOS44IDMxNS42NCwtMTA5LjggMzE1LjY0LC05Ny44IDMxNS42NCwtOTcuOCAzMTUuNjQsLTkxLjggMzIxLjY0LC04NS44IDMyNy42NCwtODUuOCAzMjcuNjQsLTg1LjggMzk4LjE5LC04NS44IDM5OC4xOSwtODUuOCA0MDQuMTksLTg1LjggNDEwLjE5LC05MS44IDQxMC4xOSwtOTcuOCA0MTAuMTksLTk3LjggNDEwLjE5LC0xMDkuOCA0MTAuMTksLTEwOS44IDQxMC4xOSwtMTE1LjggNDA0LjE5LC0xMjEuOCAzOTguMTksLTEyMS44Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMzI3Ljg4IiB5PSItMTAwLjQ1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMzIzZjRiIj5Mb25naXR1ZGU8L3RleHQ+CjwvZz4KPC9nPgo8L3N2Zz4K",
  "figures/overview/ign-geofla.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSIxMzM3Igogdmlld0JveD0iMC4wMCAwLjAwIDM0NC4wMCAyMzYuMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgo8ZyBpZD0iZ3JhcGgwIiBjbGFzcz0iZ3JhcGgiIHRyYW5zZm9ybT0ic2NhbGUoMSAxKSByb3RhdGUoMCkgdHJhbnNsYXRlKDE0LjQgMjIyKSI+Cjx0aXRsZT5PdmVydmlldzwvdGl0bGU+Cjxwb2x5Z29uIGZpbGw9IiNmZmZmZmYiIHN0cm9rZT0ibm9uZSIgcG9pbnRzPSItMTQuNCwxNC40IC0xNC40LC0yMjIgMzI5LjE0LC0yMjIgMzI5LjE0LDE0LjQgLTE0LjQsMTQuNCIvPgo8IS0tIG4wJiM0NTsmZ3Q7bjEgLS0+CjxnIGlkPSJlZGdlMSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMTIzLjk0LC0xNzEuMjRDMTExLjI5LC0xNTguNzYgOTQuMSwtMTQxLjgxIDgwLjI1LC0xMjguMTYiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iODIuMzYsLTEyNi42NiA3NS4zNywtMTIzLjM1IDc4Ljc4LC0xMzAuMyA4Mi4zNiwtMTI2LjY2Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTA0LjE0IiB5PSItMTQyLjEiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoGlzIHdpdGhpbsKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O24zIC0tPgo8ZyBpZD0iZWRnZTMiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgc3Ryb2tlLWRhc2hhcnJheT0iNSwyIiBkPSJNMTU4Ljk2LC0xNzEuMjRDMTcxLjQ2LC0xNTguNzYgMTg4LjQ1LC0xNDEuODEgMjAyLjE0LC0xMjguMTYiLz4KPHBvbHlnb24gZmlsbD0iIzY5NzQ4MCIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMjAzLjU5LC0xMzAuMzIgMjA2Ljk1LC0xMjMuMzYgMTk5Ljk4LC0xMjYuNzEgMjAzLjU5LC0xMzAuMzIiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxODguNTgiIHk9Ii0xNDIuMSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjM2U0OTU0Ij7CoMKgZ2VvZmxhOm51bUluc2VlwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4xJiM0NTsmZ3Q7bjIgLS0+CjxnIGlkPSJlZGdlMiIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjEmIzQ1OyZndDtuMjwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNNTYuNTUsLTg1LjQ0QzU2LjU1LC03My44NiA1Ni41NSwtNTguNDMgNTYuNTUsLTQ1LjM2Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjU5LjExLC00NS4zNyA1Ni41NSwtMzguMDcgNTQsLTQ1LjM3IDU5LjExLC00NS4zNyIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjU2LjU1IiB5PSItNTYuMyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgaXMgd2l0aGluwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wIC0tPgo8ZyBpZD0ibm9kZTEiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4wPC90aXRsZT4KPHBhdGggZmlsbD0iI2NiZTNlOSIgc3Ryb2tlPSIjMzE1YTY4IiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTE3Ny4yNCwtMjA3LjZDMTc3LjI0LC0yMDcuNiAxMDUuODcsLTIwNy42IDEwNS44NywtMjA3LjYgOTkuODcsLTIwNy42IDkzLjg3LC0yMDEuNiA5My44NywtMTk1LjYgOTMuODcsLTE5NS42IDkzLjg3LC0xODMuNiA5My44NywtMTgzLjYgOTMuODcsLTE3Ny42IDk5Ljg3LC0xNzEuNiAxMDUuODcsLTE3MS42IDEwNS44NywtMTcxLjYgMTc3LjI0LC0xNzEuNiAxNzcuMjQsLTE3MS42IDE4My4yNCwtMTcxLjYgMTg5LjI0LC0xNzcuNiAxODkuMjQsLTE4My42IDE4OS4yNCwtMTgzLjYgMTg5LjI0LC0xOTUuNiAxODkuMjQsLTE5NS42IDE4OS4yNCwtMjAxLjYgMTgzLjI0LC0yMDcuNiAxNzcuMjQsLTIwNy42Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTA2LjExIiB5PSItMTg2LjI1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTYzYzQ4Ij5Db21tdW5lPC90ZXh0Pgo8L2c+CjwhLS0gbjEgLS0+CjxnIGlkPSJub2RlMiIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjE8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMTAxLjExLC0xMjEuOEMxMDEuMTEsLTEyMS44IDEyLC0xMjEuOCAxMiwtMTIxLjggNiwtMTIxLjggMCwtMTE1LjggMCwtMTA5LjggMCwtMTA5LjggMCwtOTcuOCAwLC05Ny44IDAsLTkxLjggNiwtODUuOCAxMiwtODUuOCAxMiwtODUuOCAxMDEuMTEsLTg1LjggMTAxLjExLC04NS44IDEwNy4xMSwtODUuOCAxMTMuMTEsLTkxLjggMTEzLjExLC05Ny44IDExMy4xMSwtOTcuOCAxMTMuMTEsLTEwOS44IDExMy4xMSwtMTA5LjggMTEzLjExLC0xMTUuOCAxMDcuMTEsLTEyMS44IDEwMS4xMSwtMTIxLjgiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMi4yNCIgeT0iLTEwMC40NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+RMOpcGFydGVtZW50PC90ZXh0Pgo8L2c+CjwhLS0gbjIgLS0+CjxnIGlkPSJub2RlMyIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjI8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNODEuMzYsLTM2QzgxLjM2LC0zNiAzMS43NSwtMzYgMzEuNzUsLTM2IDI1Ljc1LC0zNiAxOS43NSwtMzAgMTkuNzUsLTI0IDE5Ljc1LC0yNCAxOS43NSwtMTIgMTkuNzUsLTEyIDE5Ljc1LC02IDI1Ljc1LDAgMzEuNzUsMCAzMS43NSwwIDgxLjM2LDAgODEuMzYsMCA4Ny4zNiwwIDkzLjM2LC02IDkzLjM2LC0xMiA5My4zNiwtMTIgOTMuMzYsLTI0IDkzLjM2LC0yNCA5My4zNiwtMzAgODcuMzYsLTM2IDgxLjM2LC0zNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjMxLjk5IiB5PSItMTQuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPlLDqWdpb248L3RleHQ+CjwvZz4KPCEtLSBuMyAtLT4KPGcgaWQ9Im5vZGU0IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMzwvdGl0bGU+CjxwYXRoIGZpbGw9IiNmMGYxZjMiIHN0cm9rZT0iIzc3ODI4YyIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0zMDIuNzQsLTEyMS44QzMwMi43NCwtMTIxLjggMTQ4LjM2LC0xMjEuOCAxNDguMzYsLTEyMS44IDE0Mi4zNiwtMTIxLjggMTM2LjM2LC0xMTUuOCAxMzYuMzYsLTEwOS44IDEzNi4zNiwtMTA5LjggMTM2LjM2LC05Ny44IDEzNi4zNiwtOTcuOCAxMzYuMzYsLTkxLjggMTQyLjM2LC04NS44IDE0OC4zNiwtODUuOCAxNDguMzYsLTg1LjggMzAyLjc0LC04NS44IDMwMi43NCwtODUuOCAzMDguNzQsLTg1LjggMzE0Ljc0LC05MS44IDMxNC43NCwtOTcuOCAzMTQuNzQsLTk3LjggMzE0Ljc0LC0xMDkuOCAzMTQuNzQsLTEwOS44IDMxNC43NCwtMTE1LjggMzA4Ljc0LC0xMjEuOCAzMDIuNzQsLTEyMS44Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTQ4LjYiIHk9Ii0xMDAuNDUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMzMjNmNGIiPklOU0VFIGNvbW11bmUgY29kZTwvdGV4dD4KPC9nPgo8L2c+Cjwvc3ZnPgo=",
  "figures/overview/loc-geographic-authorities.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSIxNTQ4Igogdmlld0JveD0iMC4wMCAwLjAwIDQxNy4wMCAzMzEuMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgo8ZyBpZD0iZ3JhcGgwIiBjbGFzcz0iZ3JhcGgiIHRyYW5zZm9ybT0ic2NhbGUoMSAxKSByb3RhdGUoMCkgdHJhbnNsYXRlKDE0LjQgMzE2LjY0KSI+Cjx0aXRsZT5PdmVydmlldzwvdGl0bGU+Cjxwb2x5Z29uIGZpbGw9IiNmZmZmZmYiIHN0cm9rZT0ibm9uZSIgcG9pbnRzPSItMTQuNCwxNC40IC0xNC40LC0zMTYuNjQgNDAyLjg1LC0zMTYuNjQgNDAyLjg1LDE0LjQgLTE0LjQsMTQuNCIvPgo8IS0tIG4wJiM0NTsmZ3Q7bjEgLS0+CjxnIGlkPSJlZGdlMSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMTg1LjE5LC0yNjUuODhDMTg1LjE5LC0yNTQuMyAxODUuMTksLTIzOC44NyAxODUuMTksLTIyNS44Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjE4Ny43NCwtMjI1LjgxIDE4NS4xOSwtMjE4LjUxIDE4Mi42MywtMjI1LjgxIDE4Ny43NCwtMjI1LjgxIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTg1LjE5IiB5PSItMjM2Ljc0IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBtYWRzcmRmOmNvbXBvbmVudExpc3TCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjEmIzQ1OyZndDtuMiAtLT4KPGcgaWQ9ImVkZ2UyIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMSYjNDU7Jmd0O24yPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0xODUuMTksLTE4MC4wOEMxODUuMTksLTE2OC41IDE4NS4xOSwtMTUzLjA3IDE4NS4xOSwtMTQwIi8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjE4Ny43NCwtMTQwLjAxIDE4NS4xOSwtMTMyLjcxIDE4Mi42MywtMTQwLjAxIDE4Ny43NCwtMTQwLjAxIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTg1LjE5IiB5PSItMTUwLjk0IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBjb250YWluc8KgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMiYjNDU7Jmd0O24zIC0tPgo8ZyBpZD0iZWRnZTMiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4yJiM0NTsmZ3Q7bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgc3Ryb2tlLWRhc2hhcnJheT0iNSwyIiBkPSJNMTEwLjU3LC05NC4yOUMxMDIuOTYsLTg5LjcyIDk2LjE3LC04My45NCA5MS4xLC03Ni42NCA4Ni41OCwtNzAuMTQgODUuMSwtNjIuMDIgODUuMTMsLTU0LjEiLz4KPHBvbHlnb24gZmlsbD0iIzY5NzQ4MCIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iODcuNjYsLTU0LjUxIDg1LjYsLTQ3LjA2IDgyLjU2LC01NC4xNyA4Ny42NiwtNTQuNTEiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI5MS4xIiB5PSItNjUuMTQiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzNlNDk1NCI+wqDCoG1hZHNyZGY6YXV0aG9yaXRhdGl2ZUxhYmVswqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4yJiM0NTsmZ3Q7bjQgLS0+CjxnIGlkPSJlZGdlNCIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjImIzQ1OyZndDtuNDwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMjI5LjI4LC05NC4wOUMyMzcuODksLTg5LjMxIDI0Ni4zNSwtODMuNTEgMjUzLjE5LC03Ni42NCAyNjAuODcsLTY4LjkxIDI2Ni44LC01OC41NSAyNzEuMTIsLTQ5LjAyIi8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjI3My4zNywtNTAuMjYgMjczLjgzLC00Mi41NCAyNjguNjUsLTQ4LjI5IDI3My4zNywtNTAuMjYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyNjMuMTgiIHk9Ii02NS4xNCIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgbWFkc3JkZjpoYXNWYXJpYW50wqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wIC0tPgo8ZyBpZD0ibm9kZTEiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4wPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTI5OC4yNCwtMzAyLjI0QzI5OC4yNCwtMzAyLjI0IDcyLjEzLC0zMDIuMjQgNzIuMTMsLTMwMi4yNCA2Ni4xMywtMzAyLjI0IDYwLjEzLC0yOTYuMjQgNjAuMTMsLTI5MC4yNCA2MC4xMywtMjkwLjI0IDYwLjEzLC0yNzguMjQgNjAuMTMsLTI3OC4yNCA2MC4xMywtMjcyLjI0IDY2LjEzLC0yNjYuMjQgNzIuMTMsLTI2Ni4yNCA3Mi4xMywtMjY2LjI0IDI5OC4yNCwtMjY2LjI0IDI5OC4yNCwtMjY2LjI0IDMwNC4yNCwtMjY2LjI0IDMxMC4yNCwtMjcyLjI0IDMxMC4yNCwtMjc4LjI0IDMxMC4yNCwtMjc4LjI0IDMxMC4yNCwtMjkwLjI0IDMxMC4yNCwtMjkwLjI0IDMxMC4yNCwtMjk2LjI0IDMwNC4yNCwtMzAyLjI0IDI5OC4yNCwtMzAyLjI0Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNzIuMzciIHk9Ii0yODAuODkiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPm1hZHNyZGY6SGllcmFyY2hpY2FsR2VvZ3JhcGhpYzwvdGV4dD4KPC9nPgo8IS0tIG4xIC0tPgo8ZyBpZD0ibm9kZTIiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4xPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTIxMC4zOSwtMjE2LjQ0QzIxMC4zOSwtMjE2LjQ0IDE1OS45OCwtMjE2LjQ0IDE1OS45OCwtMjE2LjQ0IDE1My45OCwtMjE2LjQ0IDE0Ny45OCwtMjEwLjQ0IDE0Ny45OCwtMjA0LjQ0IDE0Ny45OCwtMjA0LjQ0IDE0Ny45OCwtMTkyLjQ0IDE0Ny45OCwtMTkyLjQ0IDE0Ny45OCwtMTg2LjQ0IDE1My45OCwtMTgwLjQ0IDE1OS45OCwtMTgwLjQ0IDE1OS45OCwtMTgwLjQ0IDIxMC4zOSwtMTgwLjQ0IDIxMC4zOSwtMTgwLjQ0IDIxNi4zOSwtMTgwLjQ0IDIyMi4zOSwtMTg2LjQ0IDIyMi4zOSwtMTkyLjQ0IDIyMi4zOSwtMTkyLjQ0IDIyMi4zOSwtMjA0LjQ0IDIyMi4zOSwtMjA0LjQ0IDIyMi4zOSwtMjEwLjQ0IDIxNi4zOSwtMjE2LjQ0IDIxMC4zOSwtMjE2LjQ0Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTYwLjIyIiB5PSItMTk1LjA5IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5yZGY6TGlzdDwvdGV4dD4KPC9nPgo8IS0tIG4yIC0tPgo8ZyBpZD0ibm9kZTMiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4yPC90aXRsZT4KPHBhdGggZmlsbD0iI2NiZTNlOSIgc3Ryb2tlPSIjMzE1YTY4IiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTI1Ni43MywtMTMwLjY0QzI1Ni43MywtMTMwLjY0IDExMy42NCwtMTMwLjY0IDExMy42NCwtMTMwLjY0IDEwNy42NCwtMTMwLjY0IDEwMS42NCwtMTI0LjY0IDEwMS42NCwtMTE4LjY0IDEwMS42NCwtMTE4LjY0IDEwMS42NCwtMTA2LjY0IDEwMS42NCwtMTA2LjY0IDEwMS42NCwtMTAwLjY0IDEwNy42NCwtOTQuNjQgMTEzLjY0LC05NC42NCAxMTMuNjQsLTk0LjY0IDI1Ni43MywtOTQuNjQgMjU2LjczLC05NC42NCAyNjIuNzMsLTk0LjY0IDI2OC43MywtMTAwLjY0IDI2OC43MywtMTA2LjY0IDI2OC43MywtMTA2LjY0IDI2OC43MywtMTE4LjY0IDI2OC43MywtMTE4LjY0IDI2OC43MywtMTI0LjY0IDI2Mi43MywtMTMwLjY0IDI1Ni43MywtMTMwLjY0Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTEzLjg4IiB5PSItMTA5LjI5IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTYzYzQ4Ij5tYWRzcmRmOkdlb2dyYXBoaWM8L3RleHQ+CjwvZz4KPCEtLSBuMyAtLT4KPGcgaWQ9Im5vZGU0IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMzwvdGl0bGU+CjxwYXRoIGZpbGw9IiNmMGYxZjMiIHN0cm9rZT0iIzc3ODI4YyIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0xNzAuMzcsLTQ0Ljg0QzE3MC4zNywtNDQuODQgMTIsLTQ0Ljg0IDEyLC00NC44NCA2LC00NC44NCAwLC0zOC44NCAwLC0zMi44NCAwLC0zMi44NCAwLC0xMiAwLC0xMiAwLC02IDYsMCAxMiwwIDEyLDAgMTcwLjM3LDAgMTcwLjM3LDAgMTc2LjM3LDAgMTgyLjM3LC02IDE4Mi4zNywtMTIgMTgyLjM3LC0xMiAxODIuMzcsLTMyLjg0IDE4Mi4zNywtMzIuODQgMTgyLjM3LC0zOC44NCAxNzYuMzcsLTQ0Ljg0IDE3MC4zNywtNDQuODQiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMi4yNCIgeT0iLTI0Ljg3IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMzIzZjRiIj5BdXRob3JpemVkIGdlb2dyYXBoaWM8L3RleHQ+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNzIuMjUiIHk9Ii0xMC4zNyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzMyM2Y0YiI+bmFtZTwvdGV4dD4KPC9nPgo8IS0tIG40IC0tPgo8ZyBpZD0ibm9kZTUiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm40PC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTMzNi4wMiwtNDAuNDJDMzM2LjAyLC00MC40MiAyMjQuMzUsLTQwLjQyIDIyNC4zNSwtNDAuNDIgMjE4LjM1LC00MC40MiAyMTIuMzUsLTM0LjQyIDIxMi4zNSwtMjguNDIgMjEyLjM1LC0yOC40MiAyMTIuMzUsLTE2LjQyIDIxMi4zNSwtMTYuNDIgMjEyLjM1LC0xMC40MiAyMTguMzUsLTQuNDIgMjI0LjM1LC00LjQyIDIyNC4zNSwtNC40MiAzMzYuMDIsLTQuNDIgMzM2LjAyLC00LjQyIDM0Mi4wMiwtNC40MiAzNDguMDIsLTEwLjQyIDM0OC4wMiwtMTYuNDIgMzQ4LjAyLC0xNi40MiAzNDguMDIsLTI4LjQyIDM0OC4wMiwtMjguNDIgMzQ4LjAyLC0zNC40MiAzNDIuMDIsLTQwLjQyIDMzNi4wMiwtNDAuNDIiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyMjQuNTkiIHk9Ii0xOS4wNyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+bWFkc3JkZjpWYXJpYW50PC90ZXh0Pgo8L2c+CjwvZz4KPC9zdmc+Cg==",
  "figures/overview/world-avatar-flood-assessment.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSIxMjUzIgogdmlld0JveD0iMC4wMCAwLjAwIDY0OS4wMCA0MTcuMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgo8ZyBpZD0iZ3JhcGgwIiBjbGFzcz0iZ3JhcGgiIHRyYW5zZm9ybT0ic2NhbGUoMSAxKSByb3RhdGUoMCkgdHJhbnNsYXRlKDE0LjQgNDAyLjQ0KSI+Cjx0aXRsZT5PdmVydmlldzwvdGl0bGU+Cjxwb2x5Z29uIGZpbGw9IiNmZmZmZmYiIHN0cm9rZT0ibm9uZSIgcG9pbnRzPSItMTQuNCwxNC40IC0xNC40LC00MDIuNDQgNjM0LjI0LC00MDIuNDQgNjM0LjI0LDE0LjQgLTE0LjQsMTQuNCIvPgo8IS0tIG4wJiM0NTsmZ3Q7bjEgLS0+CjxnIGlkPSJlZGdlMSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMzc2LjYzLC0yNjUuNjlDMzYyLjM3LC0yNjAuMjQgMzQ2LjcxLC0yNTQuMTIgMzMyLjQzLC0yNDguMjQgMzExLjI3LC0yMzkuNTMgMjg4LjA3LC0yMjkuMzkgMjY4LjQsLTIyMC42MiIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIyNjkuNDgsLTIxOC4zMSAyNjEuNzcsLTIxNy42NiAyNjcuNCwtMjIyLjk3IDI2OS40OCwtMjE4LjMxIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMzMyLjQzIiB5PSItMjM2Ljc0IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqB3YXJuc0Fib3V0wqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjIgLS0+CjxnIGlkPSJlZGdlMiIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMjwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNNDIzLjcxLC0yNjUuODhDNDIzLjcxLC0yNTQuMyA0MjMuNzEsLTIzOC44NyA0MjMuNzEsLTIyNS44Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjQyNi4yNywtMjI1LjgxIDQyMy43MSwtMjE4LjUxIDQyMS4xNiwtMjI1LjgxIDQyNi4yNywtMjI1LjgxIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNDIzLjcxIiB5PSItMjM2Ljc0IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBoYXNTZXZlcml0ecKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O244IC0tPgo8ZyBpZD0iZWRnZTgiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjg8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgc3Ryb2tlLWRhc2hhcnJheT0iNSwyIiBkPSJNNDg1LjQsLTI2NS43MUM0OTUuODMsLTI2MS4wNyA1MDYuMDcsLTI1NS4zMiA1MTQuNzEsLTI0OC4yNCA1MjIuNDgsLTI0MS44OCA1MjguOTEsLTIzMy4wNCA1MzMuODcsLTIyNC42MyIvPgo8cG9seWdvbiBmaWxsPSIjNjk3NDgwIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSI1MzYuMDYsLTIyNS45MyA1MzcuMzMsLTIxOC4zIDUzMS41OCwtMjIzLjQ4IDUzNi4wNiwtMjI1LjkzIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNTI2LjU0IiB5PSItMjM2Ljc0IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMzZTQ5NTQiPsKgwqBydDp0aW1lUmFpc2VkwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4xJiM0NTsmZ3Q7bjQgLS0+CjxnIGlkPSJlZGdlNCIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjEmIzQ1OyZndDtuNDwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzNmNWU2OSIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMTcxLjg4LC0xOTIuMjhDMTQ1LjgsLTE4Ny42NiAxMTQuMzgsLTE3OC45NCA5MC4zNSwtMTYyLjQ0IDc5LjkzLC0xNTUuMjggNzEuMjksLTE0NC4zNiA2NC44NCwtMTM0LjI2Ii8+Cjxwb2x5Z29uIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzNmNWU2OSIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjY3LjE5LC0xMzMuMiA2MS4yNCwtMTI4LjI2IDYyLjgxLC0xMzUuODMgNjcuMTksLTEzMy4yIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iOTAuMzUiIHk9Ii0xNTAuOTQiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoHJkZnM6c3ViQ2xhc3NPZsKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMSYjNDU7Jmd0O241IC0tPgo8ZyBpZD0iZWRnZTUiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4xJiM0NTsmZ3Q7bjU8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTIxNC42LC0xODAuMDFDMjA5Ljg1LC0xNjguMzcgMjAzLjQ4LC0xNTIuNzUgMTk3LjkzLC0xMzkuMTUiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMjAwLjM4LC0xMzguMzggMTk1LjI1LC0xMzIuNTkgMTk1LjY0LC0xNDAuMzEgMjAwLjM4LC0xMzguMzgiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyMDYuOTQiIHk9Ii0xNTAuOTQiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoGFmZmVjdHPCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjEmIzQ1OyZndDtuNiAtLT4KPGcgaWQ9ImVkZ2U2IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMSYjNDU7Jmd0O242PC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0yNDkuMzcsLTE3OS45QzI1Ni45MSwtMTc0LjY0IDI2NC44NywtMTY4LjYyIDI3MS43MSwtMTYyLjQ0IDI4MS4zOSwtMTUzLjcgMjkxLC0xNDIuOTkgMjk4LjkxLC0xMzMuNDgiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMzAwLjg5LC0xMzUuMSAzMDMuNTIsLTEyNy44MyAyOTYuOTMsLTEzMS44NyAzMDAuODksLTEzNS4xIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjg1LjQxIiB5PSItMTUwLjk0IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBhZmZlY3RzwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4yJiM0NTsmZ3Q7bjkgLS0+CjxnIGlkPSJlZGdlOSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjImIzQ1OyZndDtuOTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBzdHJva2UtZGFzaGFycmF5PSI1LDIiIGQ9Ik00MjcuMjcsLTE4MC4wMUM0MjkuODgsLTE2Ny4yIDQzMy40OCwtMTQ5LjU5IDQzNi40MywtMTM1LjEzIi8+Cjxwb2x5Z29uIGZpbGw9IiM2OTc0ODAiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjQzOC44NywtMTM1Ljk3IDQzNy44MiwtMTI4LjMgNDMzLjg2LC0xMzQuOTUgNDM4Ljg3LC0xMzUuOTciLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI0MzMuMjUiIHk9Ii0xNTAuOTQiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzNlNDk1NCI+wqDCoGhhc1NldmVyaXR5TGV2ZWzCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjMmIzQ1OyZndDtuMCAtLT4KPGcgaWQ9ImVkZ2UzIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMyYjNDU7Jmd0O24wPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik00MjMuNzEsLTM1MS42OEM0MjMuNzEsLTM0MC4xIDQyMy43MSwtMzI0LjY3IDQyMy43MSwtMzExLjYiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iNDI2LjI3LC0zMTEuNjEgNDIzLjcxLC0zMDQuMzEgNDIxLjE2LC0zMTEuNjEgNDI2LjI3LC0zMTEuNjEiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI0MjMuNzEiIHk9Ii0zMjIuNTQiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoHJ0OmN1cnJlbnRXYXJuaW5nwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG40JiM0NTsmZ3Q7bjcgLS0+CjxnIGlkPSJlZGdlNyIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjQmIzQ1OyZndDtuNzwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNNTEuNzEsLTg5Ljc5QzUxLjcxLC03Ny4xIDUxLjcxLC01OS43IDUxLjcxLC00NS4zMiIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSI1NC4yNywtNDUuNDIgNTEuNzEsLTM4LjEyIDQ5LjE2LC00NS40MiA1NC4yNywtNDUuNDIiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI1MS43MSIgeT0iLTU2LjMiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoHJlc3VsdHNJbsKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCAtLT4KPGcgaWQ9Im5vZGUxIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMDwvdGl0bGU+CjxwYXRoIGZpbGw9IiNjYmUzZTkiIHN0cm9rZT0iIzMxNWE2OCIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik01MDUuMzEsLTMwMi4yNEM1MDUuMzEsLTMwMi4yNCAzNDIuMTIsLTMwMi4yNCAzNDIuMTIsLTMwMi4yNCAzMzYuMTIsLTMwMi4yNCAzMzAuMTIsLTI5Ni4yNCAzMzAuMTIsLTI5MC4yNCAzMzAuMTIsLTI5MC4yNCAzMzAuMTIsLTI3OC4yNCAzMzAuMTIsLTI3OC4yNCAzMzAuMTIsLTI3Mi4yNCAzMzYuMTIsLTI2Ni4yNCAzNDIuMTIsLTI2Ni4yNCAzNDIuMTIsLTI2Ni4yNCA1MDUuMzEsLTI2Ni4yNCA1MDUuMzEsLTI2Ni4yNCA1MTEuMzEsLTI2Ni4yNCA1MTcuMzEsLTI3Mi4yNCA1MTcuMzEsLTI3OC4yNCA1MTcuMzEsLTI3OC4yNCA1MTcuMzEsLTI5MC4yNCA1MTcuMzEsLTI5MC4yNCA1MTcuMzEsLTI5Ni4yNCA1MTEuMzEsLTMwMi4yNCA1MDUuMzEsLTMwMi4yNCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjM0Mi4zNiIgeT0iLTI4MC44OSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE2M2M0OCI+cnQ6Rmxvb2RBbGVydE9yV2FybmluZzwvdGV4dD4KPC9nPgo8IS0tIG4xIC0tPgo8ZyBpZD0ibm9kZTIiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4xPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTI1OS4wMSwtMjE2LjQ0QzI1OS4wMSwtMjE2LjQ0IDE4NC40MiwtMjE2LjQ0IDE4NC40MiwtMjE2LjQ0IDE3OC40MiwtMjE2LjQ0IDE3Mi40MiwtMjEwLjQ0IDE3Mi40MiwtMjA0LjQ0IDE3Mi40MiwtMjA0LjQ0IDE3Mi40MiwtMTkyLjQ0IDE3Mi40MiwtMTkyLjQ0IDE3Mi40MiwtMTg2LjQ0IDE3OC40MiwtMTgwLjQ0IDE4NC40MiwtMTgwLjQ0IDE4NC40MiwtMTgwLjQ0IDI1OS4wMSwtMTgwLjQ0IDI1OS4wMSwtMTgwLjQ0IDI2NS4wMSwtMTgwLjQ0IDI3MS4wMSwtMTg2LjQ0IDI3MS4wMSwtMTkyLjQ0IDI3MS4wMSwtMTkyLjQ0IDI3MS4wMSwtMjA0LjQ0IDI3MS4wMSwtMjA0LjQ0IDI3MS4wMSwtMjEwLjQ0IDI2NS4wMSwtMjE2LjQ0IDI1OS4wMSwtMjE2LjQ0Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTg0LjY2IiB5PSItMTk1LjA5IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5lbnZvOmZsb29kPC90ZXh0Pgo8L2c+CjwhLS0gbjIgLS0+CjxnIGlkPSJub2RlMyIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjI8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNNDUyLjE3LC0yMTYuNDRDNDUyLjE3LC0yMTYuNDQgMzk1LjI2LC0yMTYuNDQgMzk1LjI2LC0yMTYuNDQgMzg5LjI2LC0yMTYuNDQgMzgzLjI2LC0yMTAuNDQgMzgzLjI2LC0yMDQuNDQgMzgzLjI2LC0yMDQuNDQgMzgzLjI2LC0xOTIuNDQgMzgzLjI2LC0xOTIuNDQgMzgzLjI2LC0xODYuNDQgMzg5LjI2LC0xODAuNDQgMzk1LjI2LC0xODAuNDQgMzk1LjI2LC0xODAuNDQgNDUyLjE3LC0xODAuNDQgNDUyLjE3LC0xODAuNDQgNDU4LjE3LC0xODAuNDQgNDY0LjE3LC0xODYuNDQgNDY0LjE3LC0xOTIuNDQgNDY0LjE3LC0xOTIuNDQgNDY0LjE3LC0yMDQuNDQgNDY0LjE3LC0yMDQuNDQgNDY0LjE3LC0yMTAuNDQgNDU4LjE3LC0yMTYuNDQgNDUyLjE3LC0yMTYuNDQiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIzOTUuNSIgeT0iLTE5NS4wOSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+U2V2ZXJpdHk8L3RleHQ+CjwvZz4KPCEtLSBuMyAtLT4KPGcgaWQ9Im5vZGU0IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMzwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik00NjcuNDUsLTM4OC4wNEM0NjcuNDUsLTM4OC4wNCAzNzkuOTcsLTM4OC4wNCAzNzkuOTcsLTM4OC4wNCAzNzMuOTcsLTM4OC4wNCAzNjcuOTcsLTM4Mi4wNCAzNjcuOTcsLTM3Ni4wNCAzNjcuOTcsLTM3Ni4wNCAzNjcuOTcsLTM2NC4wNCAzNjcuOTcsLTM2NC4wNCAzNjcuOTcsLTM1OC4wNCAzNzMuOTcsLTM1Mi4wNCAzNzkuOTcsLTM1Mi4wNCAzNzkuOTcsLTM1Mi4wNCA0NjcuNDUsLTM1Mi4wNCA0NjcuNDUsLTM1Mi4wNCA0NzMuNDUsLTM1Mi4wNCA0NzkuNDUsLTM1OC4wNCA0NzkuNDUsLTM2NC4wNCA0NzkuNDUsLTM2NC4wNCA0NzkuNDUsLTM3Ni4wNCA0NzkuNDUsLTM3Ni4wNCA0NzkuNDUsLTM4Mi4wNCA0NzMuNDUsLTM4OC4wNCA0NjcuNDUsLTM4OC4wNCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjM4MC4yMSIgeT0iLTM2Ni42OSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+cnQ6Rmxvb2RBcmVhPC90ZXh0Pgo8L2c+CjwhLS0gbjQgLS0+CjxnIGlkPSJub2RlNSIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjQ8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNOTEuNDMsLTEyNi4yMkM5MS40MywtMTI2LjIyIDEyLC0xMjYuMjIgMTIsLTEyNi4yMiA2LC0xMjYuMjIgMCwtMTIwLjIyIDAsLTExNC4yMiAwLC0xMTQuMjIgMCwtMTAyLjIyIDAsLTEwMi4yMiAwLC05Ni4yMiA2LC05MC4yMiAxMiwtOTAuMjIgMTIsLTkwLjIyIDkxLjQzLC05MC4yMiA5MS40MywtOTAuMjIgOTcuNDMsLTkwLjIyIDEwMy40MywtOTYuMjIgMTAzLjQzLC0xMDIuMjIgMTAzLjQzLC0xMDIuMjIgMTAzLjQzLC0xMTQuMjIgMTAzLjQzLC0xMTQuMjIgMTAzLjQzLC0xMjAuMjIgOTcuNDMsLTEyNi4yMiA5MS40MywtMTI2LjIyIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTIuMjQiIHk9Ii0xMDQuODciIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPnNvcGg6RXZlbnQ8L3RleHQ+CjwvZz4KPCEtLSBuNSAtLT4KPGcgaWQ9Im5vZGU2IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uNTwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0yMzMuMDksLTEzMC42NEMyMzMuMDksLTEzMC42NCAxMzguMzQsLTEzMC42NCAxMzguMzQsLTEzMC42NCAxMzIuMzQsLTEzMC42NCAxMjYuMzQsLTEyNC42NCAxMjYuMzQsLTExOC42NCAxMjYuMzQsLTExOC42NCAxMjYuMzQsLTk3LjggMTI2LjM0LC05Ny44IDEyNi4zNCwtOTEuOCAxMzIuMzQsLTg1LjggMTM4LjM0LC04NS44IDEzOC4zNCwtODUuOCAyMzMuMDksLTg1LjggMjMzLjA5LC04NS44IDIzOS4wOSwtODUuOCAyNDUuMDksLTkxLjggMjQ1LjA5LC05Ny44IDI0NS4wOSwtOTcuOCAyNDUuMDksLTExOC42NCAyNDUuMDksLTExOC42NCAyNDUuMDksLTEyNC42NCAyMzkuMDksLTEzMC42NCAyMzMuMDksLTEzMC42NCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjEzOC41OCIgeT0iLTExMC42NyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+SW5mcmFzdHJ1Y3R1cmU8L3RleHQ+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTQ2LjY1IiB5PSItOTYuMTciIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPmNvbXBvbmVudDwvdGV4dD4KPC9nPgo8IS0tIG42IC0tPgo8ZyBpZD0ibm9kZTciIGNsYXNzPSJub2RlIj4KPHRpdGxlPm42PC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTM1NS40MSwtMTI2LjIyQzM1NS40MSwtMTI2LjIyIDI4MC4wMiwtMTI2LjIyIDI4MC4wMiwtMTI2LjIyIDI3NC4wMiwtMTI2LjIyIDI2OC4wMiwtMTIwLjIyIDI2OC4wMiwtMTE0LjIyIDI2OC4wMiwtMTE0LjIyIDI2OC4wMiwtMTAyLjIyIDI2OC4wMiwtMTAyLjIyIDI2OC4wMiwtOTYuMjIgMjc0LjAyLC05MC4yMiAyODAuMDIsLTkwLjIyIDI4MC4wMiwtOTAuMjIgMzU1LjQxLC05MC4yMiAzNTUuNDEsLTkwLjIyIDM2MS40MSwtOTAuMjIgMzY3LjQxLC05Ni4yMiAzNjcuNDEsLTEwMi4yMiAzNjcuNDEsLTEwMi4yMiAzNjcuNDEsLTExNC4yMiAzNjcuNDEsLTExNC4yMiAzNjcuNDEsLTEyMC4yMiAzNjEuNDEsLTEyNi4yMiAzNTUuNDEsLTEyNi4yMiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjI4MC4yNiIgeT0iLTEwNC44NyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+UG9wdWxhdGlvbjwvdGV4dD4KPC9nPgo8IS0tIG43IC0tPgo8ZyBpZD0ibm9kZTgiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm43PC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTc1LjMyLC0zNkM3NS4zMiwtMzYgMjguMTEsLTM2IDI4LjExLC0zNiAyMi4xMSwtMzYgMTYuMTEsLTMwIDE2LjExLC0yNCAxNi4xMSwtMjQgMTYuMTEsLTEyIDE2LjExLC0xMiAxNi4xMSwtNiAyMi4xMSwwIDI4LjExLDAgMjguMTEsMCA3NS4zMiwwIDc1LjMyLDAgODEuMzIsMCA4Ny4zMiwtNiA4Ny4zMiwtMTIgODcuMzIsLTEyIDg3LjMyLC0yNCA4Ny4zMiwtMjQgODcuMzIsLTMwIDgxLjMyLC0zNiA3NS4zMiwtMzYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyOC4zNSIgeT0iLTE0LjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5JbXBhY3Q8L3RleHQ+CjwvZz4KPCEtLSBuOCAtLT4KPGcgaWQ9Im5vZGU5IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uODwvdGl0bGU+CjxwYXRoIGZpbGw9IiNmMGYxZjMiIHN0cm9rZT0iIzc3ODI4YyIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik01OTIuNjksLTIxNi40NEM1OTIuNjksLTIxNi40NCA0OTguNzQsLTIxNi40NCA0OTguNzQsLTIxNi40NCA0OTIuNzQsLTIxNi40NCA0ODYuNzQsLTIxMC40NCA0ODYuNzQsLTIwNC40NCA0ODYuNzQsLTIwNC40NCA0ODYuNzQsLTE5Mi40NCA0ODYuNzQsLTE5Mi40NCA0ODYuNzQsLTE4Ni40NCA0OTIuNzQsLTE4MC40NCA0OTguNzQsLTE4MC40NCA0OTguNzQsLTE4MC40NCA1OTIuNjksLTE4MC40NCA1OTIuNjksLTE4MC40NCA1OTguNjksLTE4MC40NCA2MDQuNjksLTE4Ni40NCA2MDQuNjksLTE5Mi40NCA2MDQuNjksLTE5Mi40NCA2MDQuNjksLTIwNC40NCA2MDQuNjksLTIwNC40NCA2MDQuNjksLTIxMC40NCA1OTguNjksLTIxNi40NCA1OTIuNjksLTIxNi40NCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjQ5OC45OCIgeT0iLTE5NS4wOSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzMyM2Y0YiI+eHNkOmRhdGVUaW1lPC90ZXh0Pgo8L2c+CjwhLS0gbjkgLS0+CjxnIGlkPSJub2RlMTAiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm45PC90aXRsZT4KPHBhdGggZmlsbD0iI2YwZjFmMyIgc3Ryb2tlPSIjNzc4MjhjIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTQ4MS4wMywtMTI2LjIyQzQ4MS4wMywtMTI2LjIyIDQwMi40LC0xMjYuMjIgNDAyLjQsLTEyNi4yMiAzOTYuNCwtMTI2LjIyIDM5MC40LC0xMjAuMjIgMzkwLjQsLTExNC4yMiAzOTAuNCwtMTE0LjIyIDM5MC40LC0xMDIuMjIgMzkwLjQsLTEwMi4yMiAzOTAuNCwtOTYuMjIgMzk2LjQsLTkwLjIyIDQwMi40LC05MC4yMiA0MDIuNCwtOTAuMjIgNDgxLjAzLC05MC4yMiA0ODEuMDMsLTkwLjIyIDQ4Ny4wMywtOTAuMjIgNDkzLjAzLC05Ni4yMiA0OTMuMDMsLTEwMi4yMiA0OTMuMDMsLTEwMi4yMiA0OTMuMDMsLTExNC4yMiA0OTMuMDMsLTExNC4yMiA0OTMuMDMsLTEyMC4yMiA0ODcuMDMsLTEyNi4yMiA0ODEuMDMsLTEyNi4yMiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjQwMi42NCIgeT0iLTEwNC44NyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzMyM2Y0YiI+eHNkOmludGVnZXI8L3RleHQ+CjwvZz4KPC9nPgo8L3N2Zz4K"
};
