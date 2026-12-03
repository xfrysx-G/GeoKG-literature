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
      "extra_papers": [],
      "project": "https://www.ddeworld.org/",
      "domains": [
        "Hydrology and Geoscience",
        "Ecology and Environment"
      ],
      "source": "https://www.geogsci.com/EN/abstract/article/1009-637X/73547",
      "access": [],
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
        "scope": "Basic ontology, discipline knowledge graphs and application knowledge graphs.",
        "nodes": "",
        "relations": "",
        "triples": "",
        "relationCounts": "Example only: the spatial basic ontology reports 38 concepts and 51 relationships; 73,382 instances in the paper.",
        "studyData": "",
        "entityTypes": "Concept nodes, attribute nodes, instance nodes, instance properties.",
        "relationTypes": "Concept and instance relations, attribute links and ontology-to-instance links.",
        "spatial": "Discipline- and application-dependent, e.g. stratigraphic or geological collections.",
        "temporal": "Deep-time scope; temporal detail depends on the discipline and source.",
        "provenance": "Expert-built domain knowledge, curated sources and extracted factual knowledge; examples include stratigraphy and applied geology.",
        "frequency": "",
        "version": "",
        "license": "",
        "citation": "Zhu et al. (2025). Methodology, progress and challenges of geoscience knowledge graph in International Big Science Program of Deep-Time Digital Earth. Journal of Geographical Sciences, 35(5), 1132–1156.",
        "verified": "2 December 2026"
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
      "extra_papers": [],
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
        "version": "",
        "license": "",
        "citation": "Bellini, Benigni, Billero, Nesi and Rauch (2015). Km4City Ontology Building vs Data Harvesting and Cleaning for Smart-city Services. arXiv:1508.01086.",
        "verified": "2 December 2026"
      },
      "evidence": {
        "locator": "Bellini et al. (2015), §II, Fig. 2; §VI",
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
        "license": "",
        "citation": "University of Athens; Nikos Karalis, Georgios Mandilaras, Manolis Koubarakis. Extending the YAGO2 knowledge graph with precise geospatial knowledge (2019).",
        "verified": "2 December 2026"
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
        "license": "Check the WorldKG archive license and the OpenStreetMap attribution and database terms.",
        "citation": "Dsouza, Tempelmeier, Yu, Gottschalk and Demidova. WorldKG: A World-Scale Geographic Knowledge Graph (2021).",
        "verified": "2 December 2026"
      },
      "evidence": {
        "locator": "Dsouza et al. (2021), Fig. 1 and §4.3, Listing 1",
        "url": "https://arxiv.org/pdf/2109.10036#page=4"
      }
    },
    {
      "id": "yago2",
      "name": "YAGO2",
      "kind": "Data products & platforms",
      "focus": "Fact-oriented",
      "team": "Max Planck Institute for Informatics; Hoffart, Suchanek, Berberich and Weikum",
      "summary": "A general knowledge graph with explicit temporal and spatial information; provides the foundation extended by YAGO2geo.",
      "research": {
        "title": "YAGO2: A Spatially and Temporally Enhanced Knowledge Base from Wikipedia (2013)",
        "url": "https://doi.org/10.1016/j.artint.2012.06.001"
      },
      "chapter2": false,
      "extra_papers": [],
      "project": "https://yago-knowledge.org/",
      "domains": [
        "General Geographic Knowledge",
        "Socioeconomic and Geopolitical"
      ],
      "source": "https://yago-knowledge.org/downloads",
      "access": [
        {
          "type": "Downloadable",
          "url": "https://yago-knowledge.org/downloads",
          "label": "Archived YAGO versions"
        }
      ],
      "graph": {
        "kind": "schema",
        "topic": "Fact statements and their spatial and temporal qualifiers",
        "edges": [
          [
            "Fact",
            "subject",
            "Entity"
          ],
          [
            "Fact",
            "predicate",
            "Relation"
          ],
          [
            "Fact",
            "object",
            "Entity"
          ],
          [
            "Fact",
            "object",
            "@Literal value"
          ],
          [
            "Fact",
            "spatial context",
            "Location"
          ],
          [
            "Fact",
            "temporal context",
            "@Time interval"
          ]
        ],
        "note": "Selected structure redrawn from the source. Unprefixed relation labels describe the source model in plain language.",
        "file": "figures/overview/yago2.png"
      },
      "fields": {
        "scope": "Historical YAGO2 release; the full extension includes GeoNames.",
        "nodes": "About 9.8 million entities in the full extension; 2,648,387 in the core.",
        "relations": "",
        "triples": "447,470,256 facts in the full extension; 124,333,521 core facts (paper terminology).",
        "relationCounts": "114 relations in the full extension; 104 in the core.",
        "studyData": "",
        "entityTypes": "People, groups, artifacts, events, locations and contextualized facts.",
        "relationTypes": "Ontology relations and spatial or temporal qualifiers for facts.",
        "spatial": "Global, with geographic coordinate information from Wikipedia and GeoNames.",
        "temporal": "Start and end information is extracted where available; dates vary by fact.",
        "provenance": "Wikipedia, the WordNet taxonomy and GeoNames.",
        "frequency": "",
        "version": "YAGO2; 2013 paper, Table 5.",
        "license": "",
        "citation": "Max Planck Institute for Informatics; Hoffart, Suchanek, Berberich and Weikum. YAGO2: A Spatially and Temporally Enhanced Knowledge Base from Wikipedia (2013).",
        "verified": "2 December 2026"
      },
      "evidence": {
        "locator": "Hoffart et al. (2013), §5, Fig. 1 and Table 5",
        "url": "https://suchanek.name/work/publications/aaaij.pdf#page=21"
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
      "extra_papers": [],
      "project": "https://linkedgeodata.org/",
      "domains": [
        "General Geographic Knowledge",
        "Urban and Built Environment",
        "Transportation and Maritime"
      ],
      "source": "https://doi.org/10.3233/SW-2011-0052",
      "access": [
        {
          "type": "Code Available",
          "url": "https://github.com/GeoKnow/LinkedGeoData",
          "label": "LinkedGeoData conversion code"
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
        "scope": "Historical RDF conversion of OpenStreetMap and linksets to other RDF resources.",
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
        "frequency": "",
        "version": "2012 paper; service access and release contents vary.",
        "license": "",
        "citation": "Leipzig AKSW; Stadler, Lehmann, Höffner and Auer. LinkedGeoData: A Core for a Web of Spatial Open Data (2012).",
        "verified": "2 December 2026"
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
        "frequency": "",
        "version": "",
        "license": "Use the data license stated for the chosen DBpedia release.",
        "citation": "DBpedia community; Lehmann, Auer, Bizer and collaborators. DBpedia: A Large-Scale, Multilingual Knowledge Base Extracted from Wikipedia (2015).",
        "verified": "2 December 2026"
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
      "extra_papers": [],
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
            "has functional semantics",
            "Tourism resource / characteristic"
          ]
        ],
        "note": "Selected spatial, network and functional relations. This model uses relative spatial relations in place of absolute coordinates.",
        "file": "figures/overview/tourism-kg-for-interpretable-recommendation.png"
      },
      "fields": {
        "scope": "Research graph used to disentangle geographic and functional signals in travel recommendations.",
        "nodes": "",
        "relations": "",
        "triples": "",
        "relationCounts": "23 entity types and 37 geographic or semantic relation types.",
        "studyData": "",
        "entityTypes": "City and attraction are the geographic core; functional entities capture tourism resources and attributes.",
        "relationTypes": "Spatial, topological and network relations in the geographic subgraph; functional semantic links in the complementary subgraph.",
        "spatial": "Chinese cities and attractions in the study's tourism corpus.",
        "temporal": "",
        "provenance": "Multimodal travel data and MaFengWo historical user–attraction ratings.",
        "frequency": "",
        "version": "Research snapshot accompanying the 2023 evaluation.",
        "license": "",
        "citation": "Jialiang Gao, Peng Peng, Feng Lu, Christophe Claramunt and Yang Xu. Towards travel recommendation interpretability: Disentangling tourist decision-making process via knowledge graph (2023).",
        "verified": "2 December 2026"
      },
      "evidence": {
        "locator": "Gao et al. (2023), §3.2 and Fig. 3",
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
        "topic": "UrbanKG spatial inclusion, category membership and adjacency",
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
          ]
        ],
        "note": "Selected structure redrawn from the source. Unprefixed relation labels describe the source model in plain language.",
        "file": "figures/overview/uukg.png"
      },
      "fields": {
        "scope": "Two urban spatial RDF-style triple datasets with associated prediction data.",
        "nodes": "NYC 236,287; Chicago 140,602.",
        "relations": "",
        "triples": "NYC 930,240; Chicago 564,400.",
        "relationCounts": "13 relation types per city graph (Table 3).",
        "studyData": "",
        "entityTypes": "Borough, area, road, junction, POI and their categories.",
        "relationTypes": "Inclusion, geographic adjacency and semantic belonging; Table 2 supplies named relations.",
        "spatial": "New York City and Chicago, United States.",
        "temporal": "Prediction datasets have modality-specific time coverage; the two UrbanKGs are research snapshots.",
        "provenance": "Municipal boundary and road datasets, junctions and POIs; associated datasets are used for urban forecasting.",
        "frequency": "Static research release, 2023.",
        "version": "NeurIPS 2023 Datasets and Benchmarks.",
        "license": "",
        "citation": "HKUST (Guangzhou), HKUST and Alibaba Cloud; Yansong Ning, Hao Liu, Hao Wang, Zhenyu Zeng and Hui Xiong. UUKG: Unified Urban Knowledge Graph Dataset for Urban Spatiotemporal Prediction (2023).",
        "verified": "2 December 2026"
      },
      "evidence": {
        "locator": "Ning et al. (2023), Fig. 2 and Tables 2–3",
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
        "verified": "2 December 2026"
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
        "verified": "2 December 2026"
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
        "topic": "A qualified ecological association with provenance",
        "edges": [
          [
            "Association",
            "subject",
            "Environmental variable or process"
          ],
          [
            "Association",
            "predicate",
            "Ecological relationship"
          ],
          [
            "Association",
            "object",
            "Environmental variable or process"
          ],
          [
            "Association",
            "qualifiers",
            "Context or direction of change"
          ],
          [
            "Association",
            "provenance",
            "Evidence source"
          ]
        ],
        "note": "Selected structure redrawn from the source. Unprefixed relation labels describe the source model in plain language.",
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
        "frequency": "",
        "version": "TPDL 2025 chapter.",
        "license": "",
        "citation": "Tim Alamenciak, C. A. Arnillas, H. Caufield and collaborators. EcoLink: Towards a Knowledge Graph Schema for Complex Environmental Systems (2025).",
        "verified": "2 December 2026"
      },
      "evidence": {
        "locator": "Alamenciak et al. (2025), §4.1 and Figs. 1–2",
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
          "type": "Code Available",
          "url": "https://github.com/amy-deng/glean",
          "label": "Source code and experimental data instructions"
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
        "scope": "Dynamic event graph sequence for multi-event and multi-actor forecasting.",
        "nodes": "",
        "relations": "",
        "triples": "",
        "relationCounts": "",
        "studyData": "Five ICEWS country datasets. The India split contains 6,298 entities, 234 event types and 479,649 coded events.",
        "entityTypes": "Source actor, target actor, event type, timestamp and associated event summary.",
        "relationTypes": "Directed coded actor interactions; text enriches both actors and event types.",
        "spatial": "India, Russia, Nigeria, Afghanistan and Iran in the evaluation.",
        "temporal": "Historical event graphs are indexed at daily resolution.",
        "provenance": "Integrated Conflict Early Warning System coded events and associated text.",
        "frequency": "",
        "version": "KDD 2020 research release.",
        "license": "",
        "citation": "Songgaojun Deng, Huzefa Rangwala and Yue Ning. Dynamic Knowledge Graph Based Multi-Event Forecasting (2020).",
        "verified": "2 December 2026"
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
        "verified": "2 December 2026"
      },
      "evidence": {
        "locator": "Zheng et al. (2022), §3.2, Eqs. 2–5 and Fig. 1",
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
          "url": "https://www.geolink.org/",
          "label": "Project-listed SPARQL service (historical)"
        }
      ],
      "graph": {
        "kind": "schema",
        "topic": "The funding-award sponsorship pattern",
        "edges": [
          [
            "Funding award",
            "hasSponsor (GBO)",
            "Organization"
          ],
          [
            "Funding award",
            "provides agent role (GMO)",
            "SponsorRole"
          ],
          [
            "SponsorRole",
            "rdfs:subClassOf",
            "AgentRole"
          ],
          [
            "SponsorRole",
            "performed by (GMO)",
            "Organization"
          ]
        ],
        "note": "The Base Ontology shortcut hasSponsor connects the award and organization. The Modular Ontology represents the same connection through a role.",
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
        "provenance": "Contributed repository records from partners such as BCO-DMO and other geoscience data centres.",
        "frequency": "",
        "version": "2018 data article and its cited graph snapshot.",
        "license": "",
        "citation": "EarthCube GeoLink consortium; geoscience repositories and semantic-web researchers. The GeoLink Knowledge Graph (2018).",
        "verified": "2 December 2026"
      },
      "evidence": {
        "locator": "Cheatham et al. (2018), §§3.1–3.2 and Fig. 3",
        "url": "https://www.michellecheatham.com/files/geolink-knowledge-graph.pdf#page=4"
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
        "verified": "2 December 2026"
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
        "verified": "2 December 2026"
      },
      "evidence": {
        "locator": "Grossner and Mostern (2021), Figs. 1–2 and §2",
        "url": "https://kgeographer.org/pubs/LinkedPlacesInWHG.pdf#page=2"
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
          "url": "https://pleiades.stoa.org/downloads",
          "label": "RDF Turtle and other formats"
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
        "entityTypes": "Place, Name and Location, with references and temporal associations.",
        "relationTypes": "Place–name and place–location links, period associations and supporting references.",
        "spatial": "Ancient world, with extensive Mediterranean and Near Eastern coverage.",
        "temporal": "Historical periods and temporal associations depend on the individual entry.",
        "provenance": "The Barrington Atlas, published scholarship, and community and editorial contributions.",
        "frequency": "",
        "version": "",
        "license": "See the CC BY terms associated with the selected Pleiades data release.",
        "citation": "Ancient World Mapping Center and NYU Institute for the Study of the Ancient World. Pleiades data and citation guide.",
        "verified": "2 December 2026"
      },
      "evidence": {
        "locator": "Pleiades Data Model, Place, Location, Name and Temporal Attestation",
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
      "extra_papers": [],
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
        "triples": "",
        "relationCounts": "",
        "studyData": "",
        "entityTypes": "Document, theme, person, organisation and geocoded mention in the distributed records.",
        "relationTypes": "Field-level associations with a news record, including mention offsets in enhanced fields.",
        "spatial": "Global media monitoring; coverage follows the available source corpus.",
        "temporal": "GKG 2.x codebook and feed from February 2015 onward.",
        "provenance": "GDELT media ingestion and automated extraction of names, themes and geographic mentions.",
        "frequency": "Updates on a 15-minute schedule for the GDELT 2.0 feed.",
        "version": "Global Knowledge Graph format 2.1.",
        "license": "",
        "citation": "The GDELT Project. GDELT Global Knowledge Graph Codebook v2.1.",
        "verified": "2 December 2026"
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
      "extra_papers": [],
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
        "topic": "Cultural heritage proxies link to contextual places",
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
            "can link to",
            "External gazetteer identifier"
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
        "version": "",
        "license": "Europeana metadata are made available under CC0; digital-object rights are provided separately.",
        "citation": "Europeana Foundation and cultural heritage institutions. Europeana Data Model specification.",
        "verified": "2 December 2026"
      },
      "evidence": {
        "locator": "Europeana Data Model Primer, §§4–5",
        "url": "https://pro.europeana.eu/page/edm-documentation"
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
          "url": "https://linked.earth/data/",
          "label": "LiPDverse data compilations"
        }
      ],
      "graph": {
        "kind": "schema",
        "topic": "Linked paleoclimate data organized around datasets and measurements",
        "edges": [
          [
            "LiPD dataset",
            "has paleo / chronological data",
            "Paleo or chronological data"
          ],
          [
            "Paleo or chronological data",
            "has measurement table",
            "Measurement table"
          ],
          [
            "Measurement table",
            "has variable",
            "Observed or derived variable"
          ],
          [
            "LiPD dataset",
            "has sampling location",
            "Geographic location"
          ],
          [
            "LiPD dataset",
            "has associated publication",
            "Publication"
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
        "verified": "2 December 2026"
      },
      "evidence": {
        "locator": "Gil et al. (2017), Fig. 4 and §5; current PyLiPD graph documentation",
        "url": "https://linked.earth/pylipdTutorials/graph.html"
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
        "verified": "2 December 2026"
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
      "extra_papers": [],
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
        "frequency": "",
        "version": "Library of Congress MADS/RDF vocabulary and documentation.",
        "license": "",
        "citation": "Library of Congress. LC Linked Data Service.",
        "verified": "2 December 2026"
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
            "rt:FloodAlertOrWarning",
            "associated flood area",
            "rt:FloodArea"
          ],
          [
            "envo:flood",
            "rdfs:subClassOf",
            "soph:Event"
          ],
          [
            "envo:flood",
            "affects",
            "Buildings"
          ],
          [
            "envo:flood",
            "affects",
            "Population"
          ],
          [
            "envo:flood",
            "resultIn",
            "Impact"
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
        "verified": "2 December 2026"
      },
      "evidence": {
        "locator": "Hofmeister et al. (2024), §3.2.3 and Fig. 7; §6",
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
