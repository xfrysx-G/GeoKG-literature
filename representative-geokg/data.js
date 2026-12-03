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
        "frequency": "",
        "version": "2024 journal study; research files archived at Zenodo (10.5281/zenodo.7570272).",
        "license": "The authors’ GitHub repository displays the MIT license.",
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
window.GEOKG_DIAGRAMS = {
  "figures/overview/knowwheregraph.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSI2MTAiCiB2aWV3Qm94PSIwLjAwIDAuMDAgNzU0LjAwIDIzNi4wMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CjxnIGlkPSJncmFwaDAiIGNsYXNzPSJncmFwaCIgdHJhbnNmb3JtPSJzY2FsZSgxIDEpIHJvdGF0ZSgwKSB0cmFuc2xhdGUoMTQuNCAyMjIpIj4KPHRpdGxlPk92ZXJ2aWV3PC90aXRsZT4KPHBvbHlnb24gZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBwb2ludHM9Ii0xNC40LDE0LjQgLTE0LjQsLTIyMiA3MzkuMzUsLTIyMiA3MzkuMzUsMTQuNCAtMTQuNCwxNC40Ii8+CjwhLS0gbjAmIzQ1OyZndDtuMSAtLT4KPGcgaWQ9ImVkZ2UxIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24xPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0zMTguNzEsLTE4My44OEMyNTUsLTE3OC44MyAxNjguNTgsLTE2OS4zNCAxMzcuOSwtMTUzLjYgMTI2LjY0LC0xNDcuODIgMTE2LjYyLC0xMzguMTkgMTA4LjgsLTEyOSIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIxMTAuOTIsLTEyNy41NiAxMDQuMzYsLTEyMy40OCAxMDYuOTQsLTEzMC43NyAxMTAuOTIsLTEyNy41NiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjEzNy45IiB5PSItMTQyLjEiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoHNvc2E6aGFzRmVhdHVyZU9mSW50ZXJlc3TCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAmIzQ1OyZndDtuMiAtLT4KPGcgaWQ9ImVkZ2UyIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24yPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0zMjkuNjMsLTE3MS4xOEMzMjEuOTEsLTE2Ni42MSAzMTQuOTUsLTE2MC44NSAzMDkuNzksLTE1My42IDMwNS4yLC0xNDcuMTMgMzAzLjUzLC0xMzguODkgMzAzLjI3LC0xMzEuMDIiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMzA1LjgyLC0xMzEuMTggMzAzLjQ3LC0xMjMuODIgMzAwLjcxLC0xMzEuMDQgMzA1LjgyLC0xMzEuMTgiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIzMDkuNzkiIHk9Ii0xNDIuMSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgc29zYTpvYnNlcnZlZFByb3BlcnR5wqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjMgLS0+CjxnIGlkPSJlZGdlMyIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMzwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNNDMwLjM5LC0xNzEuMThDNDM4LjkxLC0xNjYuMjMgNDQ3LjUzLC0xNjAuMzIgNDU0LjYxLC0xNTMuNiA0NjEuNzgsLTE0Ni43OSA0NjguMDMsLTEzOCA0NzIuOTksLTEyOS43NSIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSI0NzUuMSwtMTMxLjIxIDQ3Ni41LC0xMjMuNiA0NzAuNjYsLTEyOC42OCA0NzUuMSwtMTMxLjIxIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNDY1Ljk0IiB5PSItMTQyLjEiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoHNvc2E6bWFkZUJ5U2Vuc29ywqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjQgLS0+CjxnIGlkPSJlZGdlNCIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuNDwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBzdHJva2UtZGFzaGFycmF5PSI1LDIiIGQ9Ik00NjYuNDUsLTE4MS45MkM1MTcuNDEsLTE3Ni4yNyA1NzkuOSwtMTY2LjkzIDYwMi42MSwtMTUzLjYgNjEyLjU1LC0xNDcuNzcgNjIwLjk2LC0xMzguMzcgNjI3LjM5LC0xMjkuMzciLz4KPHBvbHlnb24gZmlsbD0iIzY5NzQ4MCIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iNjI5LjQzLC0xMzAuOTIgNjMxLjM2LC0xMjMuNDMgNjI1LjE4LC0xMjguMDggNjI5LjQzLC0xMzAuOTIiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI2MTguMjMiIHk9Ii0xNDIuMSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjM2U0OTU0Ij7CoMKgc29zYTpyZXN1bHRUaW1lwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4xJiM0NTsmZ3Q7bjUgLS0+CjxnIGlkPSJlZGdlNSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjEmIzQ1OyZndDtuNTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNOTEuNjEsLTg1LjQ0QzkxLjYxLC03My44NiA5MS42MSwtNTguNDMgOTEuNjEsLTQ1LjM2Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9Ijk0LjE3LC00NS4zNyA5MS42MSwtMzguMDcgODkuMDYsLTQ1LjM3IDk0LjE3LC00NS4zNyIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjkxLjYxIiB5PSItNTYuMyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgc3BhdGlhbCByZWxhdGlvbsKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCAtLT4KPGcgaWQ9Im5vZGUxIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMDwvdGl0bGU+CjxwYXRoIGZpbGw9IiNjYmUzZTkiIHN0cm9rZT0iIzMxNWE2OCIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik00NTQuMDksLTIwNy42QzQ1NC4wOSwtMjA3LjYgMzMxLjEzLC0yMDcuNiAzMzEuMTMsLTIwNy42IDMyNS4xMywtMjA3LjYgMzE5LjEzLC0yMDEuNiAzMTkuMTMsLTE5NS42IDMxOS4xMywtMTk1LjYgMzE5LjEzLC0xODMuNiAzMTkuMTMsLTE4My42IDMxOS4xMywtMTc3LjYgMzI1LjEzLC0xNzEuNiAzMzEuMTMsLTE3MS42IDMzMS4xMywtMTcxLjYgNDU0LjA5LC0xNzEuNiA0NTQuMDksLTE3MS42IDQ2MC4wOSwtMTcxLjYgNDY2LjA5LC0xNzcuNiA0NjYuMDksLTE4My42IDQ2Ni4wOSwtMTgzLjYgNDY2LjA5LC0xOTUuNiA0NjYuMDksLTE5NS42IDQ2Ni4wOSwtMjAxLjYgNDYwLjA5LC0yMDcuNiA0NTQuMDksLTIwNy42Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMzMxLjM3IiB5PSItMTg2LjI1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTYzYzQ4Ij5zb3NhOk9ic2VydmF0aW9uPC90ZXh0Pgo8L2c+CjwhLS0gbjEgLS0+CjxnIGlkPSJub2RlMiIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjE8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMTcxLjIyLC0xMjEuOEMxNzEuMjIsLTEyMS44IDEyLC0xMjEuOCAxMiwtMTIxLjggNiwtMTIxLjggMCwtMTE1LjggMCwtMTA5LjggMCwtMTA5LjggMCwtOTcuOCAwLC05Ny44IDAsLTkxLjggNiwtODUuOCAxMiwtODUuOCAxMiwtODUuOCAxNzEuMjIsLTg1LjggMTcxLjIyLC04NS44IDE3Ny4yMiwtODUuOCAxODMuMjIsLTkxLjggMTgzLjIyLC05Ny44IDE4My4yMiwtOTcuOCAxODMuMjIsLTEwOS44IDE4My4yMiwtMTA5LjggMTgzLjIyLC0xMTUuOCAxNzcuMjIsLTEyMS44IDE3MS4yMiwtMTIxLjgiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMi4yNCIgeT0iLTEwMC40NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+c29zYTpGZWF0dXJlT2ZJbnRlcmVzdDwvdGV4dD4KPC9nPgo8IS0tIG4yIC0tPgo8ZyBpZD0ibm9kZTMiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4yPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTM5NS4xLC0xMjEuOEMzOTUuMSwtMTIxLjggMjE4LjEzLC0xMjEuOCAyMTguMTMsLTEyMS44IDIxMi4xMywtMTIxLjggMjA2LjEzLC0xMTUuOCAyMDYuMTMsLTEwOS44IDIwNi4xMywtMTA5LjggMjA2LjEzLC05Ny44IDIwNi4xMywtOTcuOCAyMDYuMTMsLTkxLjggMjEyLjEzLC04NS44IDIxOC4xMywtODUuOCAyMTguMTMsLTg1LjggMzk1LjEsLTg1LjggMzk1LjEsLTg1LjggNDAxLjEsLTg1LjggNDA3LjEsLTkxLjggNDA3LjEsLTk3LjggNDA3LjEsLTk3LjggNDA3LjEsLTEwOS44IDQwNy4xLC0xMDkuOCA0MDcuMSwtMTE1LjggNDAxLjEsLTEyMS44IDM5NS4xLC0xMjEuOCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjIxOC4zNyIgeT0iLTEwMC40NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+c29zYTpPYnNlcnZhYmxlUHJvcGVydHk8L3RleHQ+CjwvZz4KPCEtLSBuMyAtLT4KPGcgaWQ9Im5vZGU0IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMzwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik01MjkuMzcsLTEyMS44QzUyOS4zNywtMTIxLjggNDQxLjg1LC0xMjEuOCA0NDEuODUsLTEyMS44IDQzNS44NSwtMTIxLjggNDI5Ljg1LC0xMTUuOCA0MjkuODUsLTEwOS44IDQyOS44NSwtMTA5LjggNDI5Ljg1LC05Ny44IDQyOS44NSwtOTcuOCA0MjkuODUsLTkxLjggNDM1Ljg1LC04NS44IDQ0MS44NSwtODUuOCA0NDEuODUsLTg1LjggNTI5LjM3LC04NS44IDUyOS4zNywtODUuOCA1MzUuMzcsLTg1LjggNTQxLjM3LC05MS44IDU0MS4zNywtOTcuOCA1NDEuMzcsLTk3LjggNTQxLjM3LC0xMDkuOCA1NDEuMzcsLTEwOS44IDU0MS4zNywtMTE1LjggNTM1LjM3LC0xMjEuOCA1MjkuMzcsLTEyMS44Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNDQyLjA5IiB5PSItMTAwLjQ1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5zb3NhOlNlbnNvcjwvdGV4dD4KPC9nPgo8IS0tIG40IC0tPgo8ZyBpZD0ibm9kZTUiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm40PC90aXRsZT4KPHBhdGggZmlsbD0iI2YwZjFmMyIgc3Ryb2tlPSIjNzc4MjhjIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTcwMS4wOCwtMTIxLjhDNzAxLjA4LC0xMjEuOCA1ODIuMTUsLTEyMS44IDU4Mi4xNSwtMTIxLjggNTc2LjE1LC0xMjEuOCA1NzAuMTUsLTExNS44IDU3MC4xNSwtMTA5LjggNTcwLjE1LC0xMDkuOCA1NzAuMTUsLTk3LjggNTcwLjE1LC05Ny44IDU3MC4xNSwtOTEuOCA1NzYuMTUsLTg1LjggNTgyLjE1LC04NS44IDU4Mi4xNSwtODUuOCA3MDEuMDgsLTg1LjggNzAxLjA4LC04NS44IDcwNy4wOCwtODUuOCA3MTMuMDgsLTkxLjggNzEzLjA4LC05Ny44IDcxMy4wOCwtOTcuOCA3MTMuMDgsLTEwOS44IDcxMy4wOCwtMTA5LjggNzEzLjA4LC0xMTUuOCA3MDcuMDgsLTEyMS44IDcwMS4wOCwtMTIxLjgiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI1ODIuMzkiIHk9Ii0xMDAuNDUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMzMjNmNGIiPk9ic2VydmF0aW9uIHRpbWU8L3RleHQ+CjwvZz4KPCEtLSBuNSAtLT4KPGcgaWQ9Im5vZGU2IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uNTwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0xNDQuMjIsLTM2QzE0NC4yMiwtMzYgMzkuMDEsLTM2IDM5LjAxLC0zNiAzMy4wMSwtMzYgMjcuMDEsLTMwIDI3LjAxLC0yNCAyNy4wMSwtMjQgMjcuMDEsLTEyIDI3LjAxLC0xMiAyNy4wMSwtNiAzMy4wMSwwIDM5LjAxLDAgMzkuMDEsMCAxNDQuMjIsMCAxNDQuMjIsMCAxNTAuMjIsMCAxNTYuMjIsLTYgMTU2LjIyLC0xMiAxNTYuMjIsLTEyIDE1Ni4yMiwtMjQgMTU2LjIyLC0yNCAxNTYuMjIsLTMwIDE1MC4yMiwtMzYgMTQ0LjIyLC0zNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjM5LjI1IiB5PSItMTQuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPmt3ZyYjNDU7b250OlMyQ2VsbDwvdGV4dD4KPC9nPgo8L2c+Cjwvc3ZnPgo=",
  "figures/overview/dde-geoscience-knowledge-graph.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSI4ODgiCiB2aWV3Qm94PSIwLjAwIDAuMDAgNTE4LjAwIDIzNi4wMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CjxnIGlkPSJncmFwaDAiIGNsYXNzPSJncmFwaCIgdHJhbnNmb3JtPSJzY2FsZSgxIDEpIHJvdGF0ZSgwKSB0cmFuc2xhdGUoMTQuNCAyMjIpIj4KPHRpdGxlPk92ZXJ2aWV3PC90aXRsZT4KPHBvbHlnb24gZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBwb2ludHM9Ii0xNC40LDE0LjQgLTE0LjQsLTIyMiA1MDMuMjMsLTIyMiA1MDMuMjMsMTQuNCAtMTQuNCwxNC40Ii8+CjwhLS0gbjAmIzQ1OyZndDtuMCAtLT4KPGcgaWQ9ImVkZ2UyIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24wPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0xNjYuMSwtMTExLjIxQzE3OS40LC0xMTAuMTIgMTg4LjUxLC0xMDcuNjUgMTg4LjUxLC0xMDMuOCAxODguNTEsLTEwMC44OCAxODMuMjgsLTk4Ljc1IDE3NC45NiwtOTcuNDIiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMTc1LjM2LC05NC45IDE2Ny44MSwtOTYuNTkgMTc0Ljc3LC05OS45NyAxNzUuMzYsLTk0LjkiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxODguNTEiIHk9Ii0xMDYuMSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgc2VtYW50aWMsIHRlbXBvcmFsIG9ywqDCoDwvdGV4dD4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxOTYuODEiIHk9Ii05Mi4zIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBzcGF0aWFsIGFzc29jaWF0aW9uwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjEgLS0+CjxnIGlkPSJlZGdlMSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBzdHJva2UtZGFzaGFycmF5PSI1LDIiIGQ9Ik04Mi43NSwtODUuNDRDODIuNzUsLTczLjg2IDgyLjc1LC01OC40MyA4Mi43NSwtNDUuMzYiLz4KPHBvbHlnb24gZmlsbD0iIzY5NzQ4MCIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iODUuMzEsLTQ1LjM3IDgyLjc1LC0zOC4wNyA4MC4yLC00NS4zNyA4NS4zMSwtNDUuMzciLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI4Mi43NSIgeT0iLTU2LjMiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzNlNDk1NCI+wqDCoGF0dHJpYnV0ZSByZWxhdGlvbnNoaXDCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjImIzQ1OyZndDtuMCAtLT4KPGcgaWQ9ImVkZ2UzIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMiYjNDU7Jmd0O24wPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0yMTQuNzUsLTE3MS4wM0MxODguOCwtMTU4LjAyIDE1My4zMSwtMTQwLjIgMTI1LjY2LC0xMjYuMzMiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMTI2LjkzLC0xMjQuMTEgMTE5LjI2LC0xMjMuMTIgMTI0LjY0LC0xMjguNjggMTI2LjkzLC0xMjQuMTEiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxNzYuMjUiIHk9Ii0xNDIuMSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgaW5zdGFuY2UgcmVsYXRpb25zaGlwwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4yJiM0NTsmZ3Q7bjMgLS0+CjxnIGlkPSJlZGdlNCIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjImIzQ1OyZndDtuMzwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBzdHJva2UtZGFzaGFycmF5PSI1LDIiIGQ9Ik0yODQuNTUsLTE3MS4wM0MzMTAuMzQsLTE1OC4wMiAzNDUuNjIsLTE0MC4yIDM3My4xMSwtMTI2LjMzIi8+Cjxwb2x5Z29uIGZpbGw9IiM2OTc0ODAiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjM3NC4xLC0xMjguNjkgMzc5LjQ2LC0xMjMuMTIgMzcxLjc5LC0xMjQuMTMgMzc0LjEsLTEyOC42OSIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjM0Mi42OSIgeT0iLTE0Mi4xIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMzZTQ5NTQiPsKgwqBhdHRyaWJ1dGUgcmVsYXRpb25zaGlwwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wIC0tPgo8ZyBpZD0ibm9kZTEiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4wPC90aXRsZT4KPHBhdGggZmlsbD0iI2NiZTNlOSIgc3Ryb2tlPSIjMzE1YTY4IiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTE1My41MSwtMTIxLjhDMTUzLjUxLC0xMjEuOCAxMiwtMTIxLjggMTIsLTEyMS44IDYsLTEyMS44IDAsLTExNS44IDAsLTEwOS44IDAsLTEwOS44IDAsLTk3LjggMCwtOTcuOCAwLC05MS44IDYsLTg1LjggMTIsLTg1LjggMTIsLTg1LjggMTUzLjUxLC04NS44IDE1My41MSwtODUuOCAxNTkuNTEsLTg1LjggMTY1LjUxLC05MS44IDE2NS41MSwtOTcuOCAxNjUuNTEsLTk3LjggMTY1LjUxLC0xMDkuOCAxNjUuNTEsLTEwOS44IDE2NS41MSwtMTE1LjggMTU5LjUxLC0xMjEuOCAxNTMuNTEsLTEyMS44Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTIuMjQiIHk9Ii0xMDAuNDUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNjNjNDgiPkdlb3NjaWVuY2UgY29uY2VwdDwvdGV4dD4KPC9nPgo8IS0tIG4xIC0tPgo8ZyBpZD0ibm9kZTIiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4xPC90aXRsZT4KPHBhdGggZmlsbD0iI2YwZjFmMyIgc3Ryb2tlPSIjNzc4MjhjIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTE0My4wMSwtMzZDMTQzLjAxLC0zNiAyMi41LC0zNiAyMi41LC0zNiAxNi41LC0zNiAxMC41LC0zMCAxMC41LC0yNCAxMC41LC0yNCAxMC41LC0xMiAxMC41LC0xMiAxMC41LC02IDE2LjUsMCAyMi41LDAgMjIuNSwwIDE0My4wMSwwIDE0My4wMSwwIDE0OS4wMSwwIDE1NS4wMSwtNiAxNTUuMDEsLTEyIDE1NS4wMSwtMTIgMTU1LjAxLC0yNCAxNTUuMDEsLTI0IDE1NS4wMSwtMzAgMTQ5LjAxLC0zNiAxNDMuMDEsLTM2Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjIuNzQiIHk9Ii0xNC42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzMyM2Y0YiI+Q29uY2VwdCBhdHRyaWJ1dGU8L3RleHQ+CjwvZz4KPCEtLSBuMiAtLT4KPGcgaWQ9Im5vZGUzIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMjwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0yOTguNzQsLTIwNy42QzI5OC43NCwtMjA3LjYgMjAwLjc3LC0yMDcuNiAyMDAuNzcsLTIwNy42IDE5NC43NywtMjA3LjYgMTg4Ljc3LC0yMDEuNiAxODguNzcsLTE5NS42IDE4OC43NywtMTk1LjYgMTg4Ljc3LC0xODMuNiAxODguNzcsLTE4My42IDE4OC43NywtMTc3LjYgMTk0Ljc3LC0xNzEuNiAyMDAuNzcsLTE3MS42IDIwMC43NywtMTcxLjYgMjk4Ljc0LC0xNzEuNiAyOTguNzQsLTE3MS42IDMwNC43NCwtMTcxLjYgMzEwLjc0LC0xNzcuNiAzMTAuNzQsLTE4My42IDMxMC43NCwtMTgzLjYgMzEwLjc0LC0xOTUuNiAzMTAuNzQsLTE5NS42IDMxMC43NCwtMjAxLjYgMzA0Ljc0LC0yMDcuNiAyOTguNzQsLTIwNy42Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjAxLjAxIiB5PSItMTg2LjI1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5JbnN0YW5jZSBub2RlPC90ZXh0Pgo8L2c+CjwhLS0gbjMgLS0+CjxnIGlkPSJub2RlNCIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZjBmMWYzIiBzdHJva2U9IiM3NzgyOGMiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNNDc2LjgzLC0xMjEuOEM0NzYuODMsLTEyMS44IDM1NC42OCwtMTIxLjggMzU0LjY4LC0xMjEuOCAzNDguNjgsLTEyMS44IDM0Mi42OCwtMTE1LjggMzQyLjY4LC0xMDkuOCAzNDIuNjgsLTEwOS44IDM0Mi42OCwtOTcuOCAzNDIuNjgsLTk3LjggMzQyLjY4LC05MS44IDM0OC42OCwtODUuOCAzNTQuNjgsLTg1LjggMzU0LjY4LC04NS44IDQ3Ni44MywtODUuOCA0NzYuODMsLTg1LjggNDgyLjgzLC04NS44IDQ4OC44MywtOTEuOCA0ODguODMsLTk3LjggNDg4LjgzLC05Ny44IDQ4OC44MywtMTA5LjggNDg4LjgzLC0xMDkuOCA0ODguODMsLTExNS44IDQ4Mi44MywtMTIxLjggNDc2LjgzLC0xMjEuOCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjM1NC45MiIgeT0iLTEwMC40NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzMyM2Y0YiI+SW5zdGFuY2UgcHJvcGVydHk8L3RleHQ+CjwvZz4KPC9nPgo8L3N2Zz4K",
  "figures/overview/the-world-avatar.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSI2ODAiCiB2aWV3Qm94PSIwLjAwIDAuMDAgNjc3LjAwIDIzNi4wMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CjxnIGlkPSJncmFwaDAiIGNsYXNzPSJncmFwaCIgdHJhbnNmb3JtPSJzY2FsZSgxIDEpIHJvdGF0ZSgwKSB0cmFuc2xhdGUoMTQuNCAyMjIpIj4KPHRpdGxlPk92ZXJ2aWV3PC90aXRsZT4KPHBvbHlnb24gZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBwb2ludHM9Ii0xNC40LDE0LjQgLTE0LjQsLTIyMiA2NjMuMDksLTIyMiA2NjMuMDksMTQuNCAtMTQuNCwxNC40Ii8+CjwhLS0gbjAmIzQ1OyZndDtuMSAtLT4KPGcgaWQ9ImVkZ2UxIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24xPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjM2Y1ZTY5IiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0zNTguMzIsLTE3MS4wMkMzNzEuNDYsLTE2NS44NSAzODUuNTIsLTE1OS44OCAzOTguMTUsLTE1My42IDQwOC43MSwtMTQ4LjM2IDQxMC4zLC0xNDUuMTYgNDIwLjc5LC0xMzkuOCA0MzEuMTUsLTEzNC41MSA0NDIuNSwtMTI5LjM0IDQ1My4zOSwtMTI0LjY4Ii8+Cjxwb2x5Z29uIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzNmNWU2OSIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjQ1NC4yOSwtMTI3LjA4IDQ2MC4wMiwtMTIxLjg5IDQ1Mi4zLC0xMjIuMzcgNDU0LjI5LC0xMjcuMDgiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI0MjAuNzkiIHk9Ii0xNDIuMSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgcmRmczpzdWJDbGFzc09mwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjMgLS0+CjxnIGlkPSJlZGdlMyIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMzwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMjM5LjI3LC0xODIuOTJDMTkxLC0xNzcuNzYgMTMyLjEsLTE2OC42MSAxMTIuNCwtMTUzLjYgMTA0LjksLTE0Ny44OCA5OS43LC0xMzkuMTMgOTYuMTYsLTEzMC42MiIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSI5OC42MiwtMTI5LjkxIDkzLjczLC0xMjMuOTEgOTMuODIsLTEzMS42NSA5OC42MiwtMTI5LjkxIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTEyLjQiIHk9Ii0xNDIuMSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgaGFzT250b0NpdHlHTUxSZXByZXNlbnRhdGlvbsKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O241IC0tPgo8ZyBpZD0iZWRnZTUiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjU8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgc3Ryb2tlLWRhc2hhcnJheT0iNSwyIiBkPSJNMzA5LjAzLC0xNzEuMTVDMzA4Ljk5LC0xNjUuNTUgMzA4Ljk2LC0xNTkuMzEgMzA4Ljk0LC0xNTMuNiAzMDguOTIsLTE0Ni4yMSAzMDguOTQsLTEzOC4yIDMwOC45NywtMTMwLjg0Ii8+Cjxwb2x5Z29uIGZpbGw9IiM2OTc0ODAiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjMxMS41MywtMTMxIDMwOS4wMSwtMTIzLjY5IDMwNi40MiwtMTMwLjk4IDMxMS41MywtMTMxIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMzA4Ljk0IiB5PSItMTQyLjEiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzNlNDk1NCI+wqDCoGhhc0lkZW50aWZpZXLCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjEmIzQ1OyZndDtuNCAtLT4KPGcgaWQ9ImVkZ2U0IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMSYjNDU7Jmd0O240PC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik01MDQuMTUsLTg1LjQ0QzUwNC4xNSwtNzMuODYgNTA0LjE1LC01OC40MyA1MDQuMTUsLTQ1LjM2Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjUwNi43MSwtNDUuMzcgNTA0LjE1LC0zOC4wNyA1MDEuNiwtNDUuMzcgNTA2LjcxLC00NS4zNyIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjUwNC4xNSIgeT0iLTU2LjMiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoGhhcyBhZGRyZXNzwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4yJiM0NTsmZ3Q7bjEgLS0+CjxnIGlkPSJlZGdlMiIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjImIzQ1OyZndDtuMTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzNmNWU2OSIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNNTUxLjY2LC0xNzEuNDNDNTQ2LjY4LC0xNjEuODYgNTQwLjAzLC0xNDkuODggNTMzLjE1LC0xMzkuOCA1MzAuNzMsLTEzNi4yNCA1MjguMDEsLTEzMi42IDUyNS4yNSwtMTI5LjA5Ii8+Cjxwb2x5Z29uIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzNmNWU2OSIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjUyNy4yNSwtMTI3LjUgNTIwLjY2LC0xMjMuNDQgNTIzLjI4LC0xMzAuNzIgNTI3LjI1LC0xMjcuNSIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjU0MS4zMyIgeT0iLTE0Mi4xIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqByZGZzOnN1YkNsYXNzT2bCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAgLS0+CjxnIGlkPSJub2RlMSIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjA8L3RpdGxlPgo8cGF0aCBmaWxsPSIjY2JlM2U5IiBzdHJva2U9IiMzMTVhNjgiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMzY2LjU4LC0yMDcuNkMzNjYuNTgsLTIwNy42IDI1MS43MywtMjA3LjYgMjUxLjczLC0yMDcuNiAyNDUuNzMsLTIwNy42IDIzOS43MywtMjAxLjYgMjM5LjczLC0xOTUuNiAyMzkuNzMsLTE5NS42IDIzOS43MywtMTgzLjYgMjM5LjczLC0xODMuNiAyMzkuNzMsLTE3Ny42IDI0NS43MywtMTcxLjYgMjUxLjczLC0xNzEuNiAyNTEuNzMsLTE3MS42IDM2Ni41OCwtMTcxLjYgMzY2LjU4LC0xNzEuNiAzNzIuNTgsLTE3MS42IDM3OC41OCwtMTc3LjYgMzc4LjU4LC0xODMuNiAzNzguNTgsLTE4My42IDM3OC41OCwtMTk1LjYgMzc4LjU4LC0xOTUuNiAzNzguNTgsLTIwMS42IDM3Mi41OCwtMjA3LjYgMzY2LjU4LC0yMDcuNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjI1MS45NyIgeT0iLTE4Ni4yNSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE2M2M0OCI+ZGFiZ2VvOkJ1aWxkaW5nPC90ZXh0Pgo8L2c+CjwhLS0gbjEgLS0+CjxnIGlkPSJub2RlMiIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjE8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNNTM0LjIxLC0xMjEuOEM1MzQuMjEsLTEyMS44IDQ3NC4xLC0xMjEuOCA0NzQuMSwtMTIxLjggNDY4LjEsLTEyMS44IDQ2Mi4xLC0xMTUuOCA0NjIuMSwtMTA5LjggNDYyLjEsLTEwOS44IDQ2Mi4xLC05Ny44IDQ2Mi4xLC05Ny44IDQ2Mi4xLC05MS44IDQ2OC4xLC04NS44IDQ3NC4xLC04NS44IDQ3NC4xLC04NS44IDUzNC4yMSwtODUuOCA1MzQuMjEsLTg1LjggNTQwLjIxLC04NS44IDU0Ni4yMSwtOTEuOCA1NDYuMjEsLTk3LjggNTQ2LjIxLC05Ny44IDU0Ni4yMSwtMTA5LjggNTQ2LjIxLC0xMDkuOCA1NDYuMjEsLTExNS44IDU0MC4yMSwtMTIxLjggNTM0LjIxLC0xMjEuOCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjQ3NC4zNCIgeT0iLTEwMC40NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+UHJvcGVydHk8L3RleHQ+CjwvZz4KPCEtLSBuMiAtLT4KPGcgaWQ9Im5vZGUzIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMjwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik01NzUuMTUsLTIwNy42QzU3NS4xNSwtMjA3LjYgNTQ1LjE1LC0yMDcuNiA1NDUuMTUsLTIwNy42IDUzOS4xNSwtMjA3LjYgNTMzLjE1LC0yMDEuNiA1MzMuMTUsLTE5NS42IDUzMy4xNSwtMTk1LjYgNTMzLjE1LC0xODMuNiA1MzMuMTUsLTE4My42IDUzMy4xNSwtMTc3LjYgNTM5LjE1LC0xNzEuNiA1NDUuMTUsLTE3MS42IDU0NS4xNSwtMTcxLjYgNTc1LjE1LC0xNzEuNiA1NzUuMTUsLTE3MS42IDU4MS4xNSwtMTcxLjYgNTg3LjE1LC0xNzcuNiA1ODcuMTUsLTE4My42IDU4Ny4xNSwtMTgzLjYgNTg3LjE1LC0xOTUuNiA1ODcuMTUsLTE5NS42IDU4Ny4xNSwtMjAxLjYgNTgxLjE1LC0yMDcuNiA1NzUuMTUsLTIwNy42Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNTQ3LjI3IiB5PSItMTg2LjI1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5GbGF0PC90ZXh0Pgo8L2c+CjwhLS0gbjMgLS0+CjxnIGlkPSJub2RlNCIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMTY2LjMxLC0xMjEuOEMxNjYuMzEsLTEyMS44IDEyLC0xMjEuOCAxMiwtMTIxLjggNiwtMTIxLjggMCwtMTE1LjggMCwtMTA5LjggMCwtMTA5LjggMCwtOTcuOCAwLC05Ny44IDAsLTkxLjggNiwtODUuOCAxMiwtODUuOCAxMiwtODUuOCAxNjYuMzEsLTg1LjggMTY2LjMxLC04NS44IDE3Mi4zMSwtODUuOCAxNzguMzEsLTkxLjggMTc4LjMxLC05Ny44IDE3OC4zMSwtOTcuOCAxNzguMzEsLTEwOS44IDE3OC4zMSwtMTA5LjggMTc4LjMxLC0xMTUuOCAxNzIuMzEsLTEyMS44IDE2Ni4zMSwtMTIxLjgiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMi4yNCIgeT0iLTEwMC40NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+T250b0NpdHlHTUwgYnVpbGRpbmc8L3RleHQ+CjwvZz4KPCEtLSBuNCAtLT4KPGcgaWQ9Im5vZGU1IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uNDwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik01NjMuNjIsLTM2QzU2My42MiwtMzYgNDQ0LjY5LC0zNiA0NDQuNjksLTM2IDQzOC42OSwtMzYgNDMyLjY5LC0zMCA0MzIuNjksLTI0IDQzMi42OSwtMjQgNDMyLjY5LC0xMiA0MzIuNjksLTEyIDQzMi42OSwtNiA0MzguNjksMCA0NDQuNjksMCA0NDQuNjksMCA1NjMuNjIsMCA1NjMuNjIsMCA1NjkuNjIsMCA1NzUuNjIsLTYgNTc1LjYyLC0xMiA1NzUuNjIsLTEyIDU3NS42MiwtMjQgNTc1LjYyLC0yNCA1NzUuNjIsLTMwIDU2OS42MiwtMzYgNTYzLjYyLC0zNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjQ0NC45MyIgeT0iLTE0LjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5pY29udGFjdDpBZGRyZXNzPC90ZXh0Pgo8L2c+CjwhLS0gbjUgLS0+CjxnIGlkPSJub2RlNiIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjU8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZjBmMWYzIiBzdHJva2U9IiM3NzgyOGMiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMzcxLjAyLC0xMjEuOEMzNzEuMDIsLTEyMS44IDI0Ny4yOSwtMTIxLjggMjQ3LjI5LC0xMjEuOCAyNDEuMjksLTEyMS44IDIzNS4yOSwtMTE1LjggMjM1LjI5LC0xMDkuOCAyMzUuMjksLTEwOS44IDIzNS4yOSwtOTcuOCAyMzUuMjksLTk3LjggMjM1LjI5LC05MS44IDI0MS4yOSwtODUuOCAyNDcuMjksLTg1LjggMjQ3LjI5LC04NS44IDM3MS4wMiwtODUuOCAzNzEuMDIsLTg1LjggMzc3LjAyLC04NS44IDM4My4wMiwtOTEuOCAzODMuMDIsLTk3LjggMzgzLjAyLC05Ny44IDM4My4wMiwtMTA5LjggMzgzLjAyLC0xMDkuOCAzODMuMDIsLTExNS44IDM3Ny4wMiwtMTIxLjggMzcxLjAyLC0xMjEuOCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjI0Ny41MyIgeT0iLTEwMC40NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzMyM2Y0YiI+QnVpbGRpbmcgaWRlbnRpZmllcjwvdGV4dD4KPC9nPgo8L2c+Cjwvc3ZnPgo=",
  "figures/overview/geoconnex.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSI4ODMiCiB2aWV3Qm94PSIwLjAwIDAuMDAgNTIxLjAwIDIzNi4wMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CjxnIGlkPSJncmFwaDAiIGNsYXNzPSJncmFwaCIgdHJhbnNmb3JtPSJzY2FsZSgxIDEpIHJvdGF0ZSgwKSB0cmFuc2xhdGUoMTQuNCAyMjIpIj4KPHRpdGxlPk92ZXJ2aWV3PC90aXRsZT4KPHBvbHlnb24gZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBwb2ludHM9Ii0xNC40LDE0LjQgLTE0LjQsLTIyMiA1MDcuMDksLTIyMiA1MDcuMDksMTQuNCAtMTQuNCwxNC40Ii8+CjwhLS0gbjAmIzQ1OyZndDtuMSAtLT4KPGcgaWQ9ImVkZ2UxIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24xPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0xNTEuNzQsLTE4Ni44MkM5Ny4xLC0xODMuNzggMjIuODYsLTE3NS42MSA0LjI0LC0xNTMuNiAtNC4zNSwtMTQzLjQ0IDEuOTQsLTEzNC4yOSAxMy41NCwtMTI2LjczIi8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjE0LjgxLC0xMjguOTQgMTkuODYsLTEyMy4wOSAxMi4yNiwtMTI0LjUxIDE0LjgxLC0xMjguOTQiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI0LjI0IiB5PSItMTQyLjEiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoHNjaGVtYTpzdWJqZWN0T2bCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAmIzQ1OyZndDtuMiAtLT4KPGcgaWQ9ImVkZ2UzIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24yPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0yMzIuOTksLTE3MS4wNEMyMzguNDgsLTE2NS43NCAyNDQuMTgsLTE1OS43IDI0OC44NCwtMTUzLjYgMjU0LjQsLTE0Ni4zMyAyNTkuNTMsLTEzNy43OCAyNjMuOCwtMTI5Ljg4Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjI2NS44NSwtMTMxLjQ2IDI2Ni45NiwtMTIzLjggMjYxLjMyLC0xMjkuMSAyNjUuODUsLTEzMS40NiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjI1Ny40MyIgeT0iLTE0Mi4xIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBnc3A6aGFzR2VvbWV0cnnCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAmIzQ1OyZndDtuNCAtLT4KPGcgaWQ9ImVkZ2U1IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O240PC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHN0cm9rZS1kYXNoYXJyYXk9IjUsMiIgZD0iTTI3My45NSwtMTg1LjM1QzMwNi45NCwtMTgxLjMxIDM0Ny4yNiwtMTcyLjUzIDM3OC44NCwtMTUzLjYgMzg4Ljc4LC0xNDcuNjQgMzk3LjQ0LC0xMzguNCA0MDQuMjIsLTEyOS41NSIvPgo8cG9seWdvbiBmaWxsPSIjNjk3NDgwIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSI0MDYuMjQsLTEzMS4xMSA0MDguNDQsLTEyMy42OSA0MDIuMSwtMTI4LjEyIDQwNi4yNCwtMTMxLjExIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMzk0LjkiIHk9Ii0xNDIuMSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjM2U0OTU0Ij7CoMKgc2NoZW1hOm5hbWXCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjEmIzQ1OyZndDtuMCAtLT4KPGcgaWQ9ImVkZ2UyIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMSYjNDU7Jmd0O24wPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik05Ny4yLC0xMjIuMzhDMTExLjM1LC0xMzEuOTYgMTI5LjQzLC0xNDMuODIgMTQ2LjA0LC0xNTMuNiAxNTMuNjYsLTE1OC4wOCAxNjEuOSwtMTYyLjY0IDE2OS45MSwtMTY2LjkxIi8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjE2OC42NCwtMTY5LjEzIDE3Ni4yOSwtMTcwLjI3IDE3MS4wMiwtMTY0LjYxIDE2OC42NCwtMTY5LjEzIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTQ2LjA0IiB5PSItMTQyLjEiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoHNjaGVtYTphYm91dMKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMiYjNDU7Jmd0O24zIC0tPgo8ZyBpZD0iZWRnZTQiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4yJiM0NTsmZ3Q7bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgc3Ryb2tlLWRhc2hhcnJheT0iNSwyIiBkPSJNMjc1Ljg0LC04NS40NEMyNzUuODQsLTczLjg2IDI3NS44NCwtNTguNDMgMjc1Ljg0LC00NS4zNiIvPgo8cG9seWdvbiBmaWxsPSIjNjk3NDgwIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIyNzguNCwtNDUuMzcgMjc1Ljg0LC0zOC4wNyAyNzMuMjksLTQ1LjM3IDI3OC40LC00NS4zNyIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjI3NS44NCIgeT0iLTU2LjMiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzNlNDk1NCI+wqDCoGdzcDphc1dLVMKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCAtLT4KPGcgaWQ9Im5vZGUxIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMDwvdGl0bGU+CjxwYXRoIGZpbGw9IiNjYmUzZTkiIHN0cm9rZT0iIzMxNWE2OCIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0yNjEuNDUsLTIwNy42QzI2MS40NSwtMjA3LjYgMTY0LjI0LC0yMDcuNiAxNjQuMjQsLTIwNy42IDE1OC4yNCwtMjA3LjYgMTUyLjI0LC0yMDEuNiAxNTIuMjQsLTE5NS42IDE1Mi4yNCwtMTk1LjYgMTUyLjI0LC0xODMuNiAxNTIuMjQsLTE4My42IDE1Mi4yNCwtMTc3LjYgMTU4LjI0LC0xNzEuNiAxNjQuMjQsLTE3MS42IDE2NC4yNCwtMTcxLjYgMjYxLjQ1LC0xNzEuNiAyNjEuNDUsLTE3MS42IDI2Ny40NSwtMTcxLjYgMjczLjQ1LC0xNzcuNiAyNzMuNDUsLTE4My42IDI3My40NSwtMTgzLjYgMjczLjQ1LC0xOTUuNiAyNzMuNDUsLTE5NS42IDI3My40NSwtMjAxLjYgMjY3LjQ1LC0yMDcuNiAyNjEuNDUsLTIwNy42Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTY0LjQ4IiB5PSItMTg2LjI1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTYzYzQ4Ij5zY2hlbWE6UGxhY2U8L3RleHQ+CjwvZz4KPCEtLSBuMSAtLT4KPGcgaWQ9Im5vZGUyIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMTwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0xMjcuNjksLTEyMS44QzEyNy42OSwtMTIxLjggMTUuOTksLTEyMS44IDE1Ljk5LC0xMjEuOCA5Ljk5LC0xMjEuOCAzLjk5LC0xMTUuOCAzLjk5LC0xMDkuOCAzLjk5LC0xMDkuOCAzLjk5LC05Ny44IDMuOTksLTk3LjggMy45OSwtOTEuOCA5Ljk5LC04NS44IDE1Ljk5LC04NS44IDE1Ljk5LC04NS44IDEyNy42OSwtODUuOCAxMjcuNjksLTg1LjggMTMzLjY5LC04NS44IDEzOS42OSwtOTEuOCAxMzkuNjksLTk3LjggMTM5LjY5LC05Ny44IDEzOS42OSwtMTA5LjggMTM5LjY5LC0xMDkuOCAxMzkuNjksLTExNS44IDEzMy42OSwtMTIxLjggMTI3LjY5LC0xMjEuOCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjE2LjIzIiB5PSItMTAwLjQ1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5zY2hlbWE6RGF0YXNldDwvdGV4dD4KPC9nPgo8IS0tIG4yIC0tPgo8ZyBpZD0ibm9kZTMiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4yPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTMwOS45MywtMTIxLjhDMzA5LjkzLC0xMjEuOCAyNDEuNzYsLTEyMS44IDI0MS43NiwtMTIxLjggMjM1Ljc2LC0xMjEuOCAyMjkuNzYsLTExNS44IDIyOS43NiwtMTA5LjggMjI5Ljc2LC0xMDkuOCAyMjkuNzYsLTk3LjggMjI5Ljc2LC05Ny44IDIyOS43NiwtOTEuOCAyMzUuNzYsLTg1LjggMjQxLjc2LC04NS44IDI0MS43NiwtODUuOCAzMDkuOTMsLTg1LjggMzA5LjkzLC04NS44IDMxNS45MywtODUuOCAzMjEuOTMsLTkxLjggMzIxLjkzLC05Ny44IDMyMS45MywtOTcuOCAzMjEuOTMsLTEwOS44IDMyMS45MywtMTA5LjggMzIxLjkzLC0xMTUuOCAzMTUuOTMsLTEyMS44IDMwOS45MywtMTIxLjgiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyNDIiIHk9Ii0xMDAuNDUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPkdlb21ldHJ5PC90ZXh0Pgo8L2c+CjwhLS0gbjMgLS0+CjxnIGlkPSJub2RlNCIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZjBmMWYzIiBzdHJva2U9IiM3NzgyOGMiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMzI1LjIzLC0zNkMzMjUuMjMsLTM2IDIyNi40NiwtMzYgMjI2LjQ2LC0zNiAyMjAuNDYsLTM2IDIxNC40NiwtMzAgMjE0LjQ2LC0yNCAyMTQuNDYsLTI0IDIxNC40NiwtMTIgMjE0LjQ2LC0xMiAyMTQuNDYsLTYgMjIwLjQ2LDAgMjI2LjQ2LDAgMjI2LjQ2LDAgMzI1LjIzLDAgMzI1LjIzLDAgMzMxLjIzLDAgMzM3LjIzLC02IDMzNy4yMywtMTIgMzM3LjIzLC0xMiAzMzcuMjMsLTI0IDMzNy4yMywtMjQgMzM3LjIzLC0zMCAzMzEuMjMsLTM2IDMyNS4yMywtMzYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyMjYuNyIgeT0iLTE0LjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMzIzZjRiIj5nc3A6d2t0TGl0ZXJhbDwvdGV4dD4KPC9nPgo8IS0tIG40IC0tPgo8ZyBpZD0ibm9kZTUiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm40PC90aXRsZT4KPHBhdGggZmlsbD0iI2YwZjFmMyIgc3Ryb2tlPSIjNzc4MjhjIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTQzOS44MywtMTIxLjhDNDM5LjgzLC0xMjEuOCAzOTkuODYsLTEyMS44IDM5OS44NiwtMTIxLjggMzkzLjg2LC0xMjEuOCAzODcuODYsLTExNS44IDM4Ny44NiwtMTA5LjggMzg3Ljg2LC0xMDkuOCAzODcuODYsLTk3LjggMzg3Ljg2LC05Ny44IDM4Ny44NiwtOTEuOCAzOTMuODYsLTg1LjggMzk5Ljg2LC04NS44IDM5OS44NiwtODUuOCA0MzkuODMsLTg1LjggNDM5LjgzLC04NS44IDQ0NS44MywtODUuOCA0NTEuODMsLTkxLjggNDUxLjgzLC05Ny44IDQ1MS44MywtOTcuOCA0NTEuODMsLTEwOS44IDQ1MS44MywtMTA5LjggNDUxLjgzLC0xMTUuOCA0NDUuODMsLTEyMS44IDQzOS44MywtMTIxLjgiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI0MDAuMSIgeT0iLTEwMC40NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzMyM2Y0YiI+TmFtZTwvdGV4dD4KPC9nPgo8L2c+Cjwvc3ZnPgo=",
  "figures/overview/ocean-data-information-system.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSIxMDcxIgogdmlld0JveD0iMC4wMCAwLjAwIDU0OC4wMCAzMDEuMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgo8ZyBpZD0iZ3JhcGgwIiBjbGFzcz0iZ3JhcGgiIHRyYW5zZm9ybT0ic2NhbGUoMSAxKSByb3RhdGUoMCkgdHJhbnNsYXRlKDE0LjQgMjg2LjQpIj4KPHRpdGxlPk92ZXJ2aWV3PC90aXRsZT4KPHBvbHlnb24gZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBwb2ludHM9Ii0xNC40LDE0LjQgLTE0LjQsLTI4Ni40IDUzMy43NCwtMjg2LjQgNTMzLjc0LDE0LjQgLTE0LjQsMTQuNCIvPgo8IS0tIG4wJiM0NTsmZ3Q7bjEgLS0+CjxnIGlkPSJlZGdlMSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNODguNSwtMTU0LjU3QzEwNC43NCwtMTY4Ljg5IDEyOS4wNiwtMTg4LjAzIDE1My43LC0xOTkgMjEwLjAxLC0yMjQuMDcgMjc3Ljk0LC0yMzcuODEgMzMxLjkxLC0yNDUuMjkiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMzMxLjUxLC0yNDcuODEgMzM5LjA4LC0yNDYuMjUgMzMyLjE5LC0yNDIuNzUgMzMxLjUxLC0yNDcuODEiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxODAuMjMiIHk9Ii0yNDQuNjkiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoHNjaGVtYTpwcm92aWRlcsKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O24yIC0tPgo8ZyBpZD0iZWRnZTIiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjI8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTEzNS45MSwtMTUxLjVDMTQxLjkyLC0xNTIuNzQgMTQ3LjkxLC0xNTMuOTMgMTUzLjcsLTE1NSAyMjIuOCwtMTY3Ljc5IDMwMi4zNiwtMTc5LjA3IDM1Ny42MywtMTg2LjM2Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjM1Ny4wMSwtMTg4Ljg2IDM2NC41OCwtMTg3LjI4IDM1Ny42NywtMTgzLjc5IDM1Ny4wMSwtMTg4Ljg2Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTU5LjQ1IiB5PSItMTgyLjk0IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBzY2hlbWE6c3BhdGlhbENvdmVyYWdlwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjMgLS0+CjxnIGlkPSJlZGdlMyIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMzwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMTM2LjA5LC0xMzZDMTg5LjU5LC0xMzYgMjY1LjI3LC0xMzYgMzI1Ljk0LC0xMzYiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMzI1Ljc1LC0xMzguNTYgMzMzLjA1LC0xMzYgMzI1Ljc1LC0xMzMuNDUgMzI1Ljc1LC0xMzguNTYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxNzMuMiIgeT0iLTEzOC4zIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBzY2hlbWE6ZGlzdHJpYnV0aW9uwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjQgLS0+CjxnIGlkPSJlZGdlNCIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuNDwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBzdHJva2UtZGFzaGFycmF5PSI1LDIiIGQ9Ik0xMzUuOTIsLTEyMC42N0MxNDEuOTIsLTExOS40NCAxNDcuOTEsLTExOC4yNyAxNTMuNywtMTE3LjIgMjI1Ljk0LC0xMDMuODkgMzA5LjYsLTkyLjA4IDM2NC45OSwtODQuNzciLz4KPHBvbHlnb24gZmlsbD0iIzY5NzQ4MCIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMzY1LjAyLC04Ny4zNCAzNzEuOTIsLTgzLjg2IDM2NC4zNSwtODIuMjcgMzY1LjAyLC04Ny4zNCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjE4Ni42MiIgeT0iLTExOS41IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMzZTQ5NTQiPsKgwqBzY2hlbWE6bmFtZcKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O241IC0tPgo8ZyBpZD0iZWRnZTUiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjU8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgc3Ryb2tlLWRhc2hhcnJheT0iNSwyIiBkPSJNODguNTEsLTExNy40OUMxMDQuNzYsLTEwMy4yMyAxMjkuMDksLTg0LjE1IDE1My43LC03My4yIDIxNi4wMSwtNDUuNDkgMjkyLjUyLC0zMS41NiAzNDguNjEsLTI0LjYzIi8+Cjxwb2x5Z29uIGZpbGw9IiM2OTc0ODAiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjM0OC43OCwtMjcuMTggMzU1LjcyLC0yMy43OCAzNDguMTcsLTIyLjExIDM0OC43OCwtMjcuMTgiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxNTMuNyIgeT0iLTc1LjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzNlNDk1NCI+wqDCoHNjaGVtYTp0ZW1wb3JhbENvdmVyYWdlwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wIC0tPgo8ZyBpZD0ibm9kZTEiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4wPC90aXRsZT4KPHBhdGggZmlsbD0iI2NiZTNlOSIgc3Ryb2tlPSIjMzE1YTY4IiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTEyMy43LC0xNTRDMTIzLjcsLTE1NCAxMiwtMTU0IDEyLC0xNTQgNiwtMTU0IDAsLTE0OCAwLC0xNDIgMCwtMTQyIDAsLTEzMCAwLC0xMzAgMCwtMTI0IDYsLTExOCAxMiwtMTE4IDEyLC0xMTggMTIzLjcsLTExOCAxMjMuNywtMTE4IDEyOS43LC0xMTggMTM1LjcsLTEyNCAxMzUuNywtMTMwIDEzNS43LC0xMzAgMTM1LjcsLTE0MiAxMzUuNywtMTQyIDEzNS43LC0xNDggMTI5LjcsLTE1NCAxMjMuNywtMTU0Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTIuMjQiIHk9Ii0xMzIuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNjNjNDgiPnNjaGVtYTpEYXRhc2V0PC90ZXh0Pgo8L2c+CjwhLS0gbjEgLS0+CjxnIGlkPSJub2RlMiIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjE8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNNTAxLjMsLTI3MkM1MDEuMywtMjcyIDM1My4zNywtMjcyIDM1My4zNywtMjcyIDM0Ny4zNywtMjcyIDM0MS4zNywtMjY2IDM0MS4zNywtMjYwIDM0MS4zNywtMjYwIDM0MS4zNywtMjQ4IDM0MS4zNywtMjQ4IDM0MS4zNywtMjQyIDM0Ny4zNywtMjM2IDM1My4zNywtMjM2IDM1My4zNywtMjM2IDUwMS4zLC0yMzYgNTAxLjMsLTIzNiA1MDcuMywtMjM2IDUxMy4zLC0yNDIgNTEzLjMsLTI0OCA1MTMuMywtMjQ4IDUxMy4zLC0yNjAgNTEzLjMsLTI2MCA1MTMuMywtMjY2IDUwNy4zLC0yNzIgNTAxLjMsLTI3MiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjM1My42MSIgeT0iLTI1MC42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+c2NoZW1hOk9yZ2FuaXphdGlvbjwvdGV4dD4KPC9nPgo8IS0tIG4yIC0tPgo8ZyBpZD0ibm9kZTMiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4yPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTQ3NS45NCwtMjEzQzQ3NS45NCwtMjEzIDM3OC43MywtMjEzIDM3OC43MywtMjEzIDM3Mi43MywtMjEzIDM2Ni43MywtMjA3IDM2Ni43MywtMjAxIDM2Ni43MywtMjAxIDM2Ni43MywtMTg5IDM2Ni43MywtMTg5IDM2Ni43MywtMTgzIDM3Mi43MywtMTc3IDM3OC43MywtMTc3IDM3OC43MywtMTc3IDQ3NS45NCwtMTc3IDQ3NS45NCwtMTc3IDQ4MS45NCwtMTc3IDQ4Ny45NCwtMTgzIDQ4Ny45NCwtMTg5IDQ4Ny45NCwtMTg5IDQ4Ny45NCwtMjAxIDQ4Ny45NCwtMjAxIDQ4Ny45NCwtMjA3IDQ4MS45NCwtMjEzIDQ3NS45NCwtMjEzIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMzc4Ljk3IiB5PSItMTkxLjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5zY2hlbWE6UGxhY2U8L3RleHQ+CjwvZz4KPCEtLSBuMyAtLT4KPGcgaWQ9Im5vZGU0IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMzwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik01MDcuMzQsLTE1NEM1MDcuMzQsLTE1NCAzNDcuMzMsLTE1NCAzNDcuMzMsLTE1NCAzNDEuMzMsLTE1NCAzMzUuMzMsLTE0OCAzMzUuMzMsLTE0MiAzMzUuMzMsLTE0MiAzMzUuMzMsLTEzMCAzMzUuMzMsLTEzMCAzMzUuMzMsLTEyNCAzNDEuMzMsLTExOCAzNDcuMzMsLTExOCAzNDcuMzMsLTExOCA1MDcuMzQsLTExOCA1MDcuMzQsLTExOCA1MTMuMzQsLTExOCA1MTkuMzQsLTEyNCA1MTkuMzQsLTEzMCA1MTkuMzQsLTEzMCA1MTkuMzQsLTE0MiA1MTkuMzQsLTE0MiA1MTkuMzQsLTE0OCA1MTMuMzQsLTE1NCA1MDcuMzQsLTE1NCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjM0Ny41NyIgeT0iLTEzMi42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+c2NoZW1hOkRhdGFEb3dubG9hZDwvdGV4dD4KPC9nPgo8IS0tIG40IC0tPgo8ZyBpZD0ibm9kZTUiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm40PC90aXRsZT4KPHBhdGggZmlsbD0iI2YwZjFmMyIgc3Ryb2tlPSIjNzc4MjhjIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTQ2OC42NywtOTVDNDY4LjY3LC05NSAzODYsLTk1IDM4NiwtOTUgMzgwLC05NSAzNzQsLTg5IDM3NCwtODMgMzc0LC04MyAzNzQsLTcxIDM3NCwtNzEgMzc0LC02NSAzODAsLTU5IDM4NiwtNTkgMzg2LC01OSA0NjguNjcsLTU5IDQ2OC42NywtNTkgNDc0LjY3LC01OSA0ODAuNjcsLTY1IDQ4MC42NywtNzEgNDgwLjY3LC03MSA0ODAuNjcsLTgzIDQ4MC42NywtODMgNDgwLjY3LC04OSA0NzQuNjcsLTk1IDQ2OC42NywtOTUiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIzODYuMjQiIHk9Ii03My42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzMyM2Y0YiI+RGF0YXNldCB0aXRsZTwvdGV4dD4KPC9nPgo8IS0tIG41IC0tPgo8ZyBpZD0ibm9kZTYiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm41PC90aXRsZT4KPHBhdGggZmlsbD0iI2YwZjFmMyIgc3Ryb2tlPSIjNzc4MjhjIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTQ4NC43OSwtMzZDNDg0Ljc5LC0zNiAzNjkuODksLTM2IDM2OS44OSwtMzYgMzYzLjg5LC0zNiAzNTcuODksLTMwIDM1Ny44OSwtMjQgMzU3Ljg5LC0yNCAzNTcuODksLTEyIDM1Ny44OSwtMTIgMzU3Ljg5LC02IDM2My44OSwwIDM2OS44OSwwIDM2OS44OSwwIDQ4NC43OSwwIDQ4NC43OSwwIDQ5MC43OSwwIDQ5Ni43OSwtNiA0OTYuNzksLTEyIDQ5Ni43OSwtMTIgNDk2Ljc5LC0yNCA0OTYuNzksLTI0IDQ5Ni43OSwtMzAgNDkwLjc5LC0zNiA0ODQuNzksLTM2Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMzcwLjEzIiB5PSItMTQuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMzMjNmNGIiPkNvdmVyYWdlIHBlcmlvZDwvdGV4dD4KPC9nPgo8L2c+Cjwvc3ZnPgo=",
  "figures/overview/km4city-snap4city.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSIxMjI0Igogdmlld0JveD0iMC4wMCAwLjAwIDM3Ni4wMCAyMzYuMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgo8ZyBpZD0iZ3JhcGgwIiBjbGFzcz0iZ3JhcGgiIHRyYW5zZm9ybT0ic2NhbGUoMSAxKSByb3RhdGUoMCkgdHJhbnNsYXRlKDE0LjQgMjIyKSI+Cjx0aXRsZT5PdmVydmlldzwvdGl0bGU+Cjxwb2x5Z29uIGZpbGw9IiNmZmZmZmYiIHN0cm9rZT0ibm9uZSIgcG9pbnRzPSItMTQuNCwxNC40IC0xNC40LC0yMjIgMzYxLjM1LC0yMjIgMzYxLjM1LDE0LjQgLTE0LjQsMTQuNCIvPgo8IS0tIG4wJiM0NTsmZ3Q7bjEgLS0+CjxnIGlkPSJlZGdlMSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNNjQuNTcsLTE3Ny4zN0MzNy41NSwtMTcxLjg1IDEyLjIyLC0xNjQuMDggNC4wMiwtMTUzLjYgLTQuMTQsLTE0My4xOSAxLjgzLC0xMzQuMTQgMTMuMTMsLTEyNi43NSIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIxNC4yMSwtMTI5LjA4IDE5LjI3LC0xMjMuMjMgMTEuNjcsLTEyNC42NCAxNC4yMSwtMTI5LjA4Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNC4wMiIgeT0iLTE0Mi4xIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBoYXNSb2FkRWxlbWVudMKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O24yIC0tPgo8ZyBpZD0iZWRnZTIiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjI8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTIwOC41OCwtMTcxLjFDMjIwLjE3LC0xNjYuNCAyMzEuNzcsLTE2MC42MiAyNDEuOCwtMTUzLjYgMjUxLjE0LC0xNDcuMDYgMjU5LjYxLC0xMzcuODYgMjY2LjQsLTEyOS4yMiIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIyNjguMzIsLTEzMC45MiAyNzAuNjUsLTEyMy41NCAyNjQuMjMsLTEyNy44NiAyNjguMzIsLTEzMC45MiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjI1Ni4yIiB5PSItMTQyLjEiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoGNvaW5jaWRlV2l0aMKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMSYjNDU7Jmd0O24wIC0tPgo8ZyBpZD0iZWRnZTMiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4xJiM0NTsmZ3Q7bjA8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTEwMC4wNiwtMTIyLjEzQzEwNi42MywtMTI3LjM0IDExMy4zOCwtMTMzLjM5IDExOC44LC0xMzkuOCAxMjQuNzQsLTE0Ni44MiAxMjkuOTksLTE1NS4zNSAxMzQuMjQsLTE2My4zMSIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIxMzEuOTMsLTE2NC40MSAxMzcuNTIsLTE2OS43NiAxMzYuNDksLTE2Mi4wOSAxMzEuOTMsLTE2NC40MSIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjEyOC41NyIgeT0iLTE0Mi4xIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBmb3JtQWRtaW5Sb2FkwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4xJiM0NTsmZ3Q7bjMgLS0+CjxnIGlkPSJlZGdlNCIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjEmIzQ1OyZndDtuMzwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMzEuODMsLTg1LjQxQzI1LC04MC43MiAxOC44NSwtNzQuOTEgMTQuNzYsLTY3LjggNi42LC01My41OSAxOS44NiwtNDEuODQgMzUuOTcsLTMzLjQzIi8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjM2Ljk5LC0zNS43NyA0Mi40OCwtMzAuMzIgMzQuNzksLTMxLjE2IDM2Ljk5LC0zNS43NyIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjE0Ljc2IiB5PSItNTYuMyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgc3RhcnRzQXROb2RlwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4xJiM0NTsmZ3Q7bjMgLS0+CjxnIGlkPSJlZGdlNSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjEmIzQ1OyZndDtuMzwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNOTUuOTYsLTg1LjQ2QzEwMC43NywtODAuMzMgMTA1LjIxLC03NC4zMiAxMDcuOCwtNjcuOCAxMTEuMjEsLTU5LjIxIDEwOC4xLC01MC42MSAxMDIuNjUsLTQzLjA3Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjEwNC44NywtNDEuNzQgOTguMjIsLTM3LjggMTAwLjk2LC00NS4wMyAxMDQuODcsLTQxLjc0Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTA5LjIyIiB5PSItNTYuMyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgZW5kc0F0Tm9kZcKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCAtLT4KPGcgaWQ9Im5vZGUxIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMDwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0yMTQuNTIsLTIwNy42QzIxNC41MiwtMjA3LjYgNzcuMDcsLTIwNy42IDc3LjA3LC0yMDcuNiA3MS4wNywtMjA3LjYgNjUuMDcsLTIwMS42IDY1LjA3LC0xOTUuNiA2NS4wNywtMTk1LjYgNjUuMDcsLTE4My42IDY1LjA3LC0xODMuNiA2NS4wNywtMTc3LjYgNzEuMDcsLTE3MS42IDc3LjA3LC0xNzEuNiA3Ny4wNywtMTcxLjYgMjE0LjUyLC0xNzEuNiAyMTQuNTIsLTE3MS42IDIyMC41MiwtMTcxLjYgMjI2LjUyLC0xNzcuNiAyMjYuNTIsLTE4My42IDIyNi41MiwtMTgzLjYgMjI2LjUyLC0xOTUuNiAyMjYuNTIsLTE5NS42IDIyNi41MiwtMjAxLjYgMjIwLjUyLC0yMDcuNiAyMTQuNTIsLTIwNy42Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNzcuMzEiIHk9Ii0xODYuMjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPkFkbWluaXN0cmF0aXZlUm9hZDwvdGV4dD4KPC9nPgo8IS0tIG4xIC0tPgo8ZyBpZD0ibm9kZTIiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4xPC90aXRsZT4KPHBhdGggZmlsbD0iI2NiZTNlOSIgc3Ryb2tlPSIjMzE1YTY4IiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTEyMS4zNywtMTIxLjhDMTIxLjM3LC0xMjEuOCAyOC4yMywtMTIxLjggMjguMjMsLTEyMS44IDIyLjIzLC0xMjEuOCAxNi4yMywtMTE1LjggMTYuMjMsLTEwOS44IDE2LjIzLC0xMDkuOCAxNi4yMywtOTcuOCAxNi4yMywtOTcuOCAxNi4yMywtOTEuOCAyMi4yMywtODUuOCAyOC4yMywtODUuOCAyOC4yMywtODUuOCAxMjEuMzcsLTg1LjggMTIxLjM3LC04NS44IDEyNy4zNywtODUuOCAxMzMuMzcsLTkxLjggMTMzLjM3LC05Ny44IDEzMy4zNywtOTcuOCAxMzMuMzcsLTEwOS44IDEzMy4zNywtMTA5LjggMTMzLjM3LC0xMTUuOCAxMjcuMzcsLTEyMS44IDEyMS4zNywtMTIxLjgiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyOC40NyIgeT0iLTEwMC40NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE2M2M0OCI+Um9hZEVsZW1lbnQ8L3RleHQ+CjwvZz4KPCEtLSBuMiAtLT4KPGcgaWQ9Im5vZGUzIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMjwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0zMDEuMTYsLTEyMS44QzMwMS4xNiwtMTIxLjggMjY0LjQzLC0xMjEuOCAyNjQuNDMsLTEyMS44IDI1OC40MywtMTIxLjggMjUyLjQzLC0xMTUuOCAyNTIuNDMsLTEwOS44IDI1Mi40MywtMTA5LjggMjUyLjQzLC05Ny44IDI1Mi40MywtOTcuOCAyNTIuNDMsLTkxLjggMjU4LjQzLC04NS44IDI2NC40MywtODUuOCAyNjQuNDMsLTg1LjggMzAxLjE2LC04NS44IDMwMS4xNiwtODUuOCAzMDcuMTYsLTg1LjggMzEzLjE2LC05MS44IDMxMy4xNiwtOTcuOCAzMTMuMTYsLTk3LjggMzEzLjE2LC0xMDkuOCAzMTMuMTYsLTEwOS44IDMxMy4xNiwtMTE1LjggMzA3LjE2LC0xMjEuOCAzMDEuMTYsLTEyMS44Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjY0LjY3IiB5PSItMTAwLjQ1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5Sb2FkPC90ZXh0Pgo8L2c+CjwhLS0gbjMgLS0+CjxnIGlkPSJub2RlNCIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNOTMuMTYsLTM2QzkzLjE2LC0zNiA1Ni40MywtMzYgNTYuNDMsLTM2IDUwLjQzLC0zNiA0NC40MywtMzAgNDQuNDMsLTI0IDQ0LjQzLC0yNCA0NC40MywtMTIgNDQuNDMsLTEyIDQ0LjQzLC02IDUwLjQzLDAgNTYuNDMsMCA1Ni40MywwIDkzLjE2LDAgOTMuMTYsMCA5OS4xNiwwIDEwNS4xNiwtNiAxMDUuMTYsLTEyIDEwNS4xNiwtMTIgMTA1LjE2LC0yNCAxMDUuMTYsLTI0IDEwNS4xNiwtMzAgOTkuMTYsLTM2IDkzLjE2LC0zNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjU2LjY3IiB5PSItMTQuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPk5vZGU8L3RleHQ+CjwvZz4KPC9nPgo8L3N2Zz4K",
  "figures/overview/yago2geo.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSI4MzAiCiB2aWV3Qm94PSIwLjAwIDAuMDAgNzA3LjAwIDMwMS4wMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CjxnIGlkPSJncmFwaDAiIGNsYXNzPSJncmFwaCIgdHJhbnNmb3JtPSJzY2FsZSgxIDEpIHJvdGF0ZSgwKSB0cmFuc2xhdGUoMTQuNCAyODYuNCkiPgo8dGl0bGU+T3ZlcnZpZXc8L3RpdGxlPgo8cG9seWdvbiBmaWxsPSIjZmZmZmZmIiBzdHJva2U9Im5vbmUiIHBvaW50cz0iLTE0LjQsMTQuNCAtMTQuNCwtMjg2LjQgNjkyLjc3LC0yODYuNCA2OTIuNzcsMTQuNCAtMTQuNCwxNC40Ii8+CjwhLS0gbjAmIzQ1OyZndDtuMSAtLT4KPGcgaWQ9ImVkZ2UxIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24xPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHN0cm9rZS1kYXNoYXJyYXk9IjUsMiIgZD0iTTk4LjM0LC0xNTQuNTFDMTE2LjAxLC0xNjcuNjcgMTQxLjMsLTE4NC45MiAxNjUuNzUsLTE5NiAyMTQuNjYsLTIxOC4xNiAyNzMuODYsLTIzMy40OSAzMTcuMjQsLTI0Mi44Ii8+Cjxwb2x5Z29uIGZpbGw9IiM2OTc0ODAiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjMxNi42MSwtMjQ1LjI4IDMyNC4yOCwtMjQ0LjI4IDMxNy42NiwtMjQwLjI4IDMxNi42MSwtMjQ1LjI4Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTg4LjEzIiB5PSItMjM2LjEyIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMzZTQ5NTQiPsKgwqByZGZzOmxhYmVswqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjIgLS0+CjxnIGlkPSJlZGdlMiIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMjwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBzdHJva2UtZGFzaGFycmF5PSI1LDIiIGQ9Ik0xNDguMjYsLTE1MS40N0MxNTQuMTcsLTE1Mi42OCAxNjAuMDYsLTE1My44NyAxNjUuNzUsLTE1NSAyMjEuNjIsLTE2Ni4xMSAyODUuOTMsLTE3OC4xNSAzMjguOTEsLTE4Ni4wOCIvPgo8cG9seWdvbiBmaWxsPSIjNjk3NDgwIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIzMjguNDEsLTE4OC41OSAzMzYuMDUsLTE4Ny40IDMyOS4zMywtMTgzLjU2IDMyOC40MSwtMTg4LjU5Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTgxLjcyIiB5PSItMTc5LjQ2IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMzZTQ5NTQiPsKgwqBoYXNMYXRpdHVkZcKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O24zIC0tPgo8ZyBpZD0iZWRnZTMiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgc3Ryb2tlLWRhc2hhcnJheT0iNSwyIiBkPSJNMTQ4LjE2LC0xMzZDMjAxLjcsLTEzNiAyNzMuMTksLTEzNiAzMjIuMDYsLTEzNiIvPgo8cG9seWdvbiBmaWxsPSIjNjk3NDgwIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIzMjEuODksLTEzOC41NiAzMjkuMTksLTEzNiAzMjEuODksLTEzMy40NSAzMjEuODksLTEzOC41NiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjE3Ni45MyIgeT0iLTEzOC4zIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMzZTQ5NTQiPsKgwqBoYXNMb25naXR1ZGXCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAmIzQ1OyZndDtuNCAtLT4KPGcgaWQ9ImVkZ2U0IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O240PC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0xNDguMjYsLTEyMC43MUMxNTQuMTgsLTExOS41MSAxNjAuMDYsLTExOC4zMyAxNjUuNzUsLTExNy4yIDIxMy4yNCwtMTA3Ljc4IDI2Ni44MSwtOTcuNjIgMzA4LjIsLTg5Ljg3Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjMwOC40NCwtOTIuNDMgMzE1LjE0LC04OC41OCAzMDcuNSwtODcuNDEgMzA4LjQ0LC05Mi40MyIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjE2NS43NSIgeT0iLTExOS41IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBnZW86aGFzR2VvbWV0cnnCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAmIzQ1OyZndDtuNiAtLT4KPGcgaWQ9ImVkZ2U2IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O242PC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik05OC4zNSwtMTE3LjU3QzExNi4wMywtMTA0LjQ1IDE0MS4zMiwtODcuMjYgMTY1Ljc1LC03Ni4yIDIwNS44MiwtNTguMDYgMjUyLjc3LC00NC40NiAyOTIuMjgsLTM0Ljk4Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjI5Mi40LC0zNy41OCAyOTguOTIsLTMzLjQyIDI5MS4yMiwtMzIuNjEgMjkyLjQsLTM3LjU4Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTgyLjA1IiB5PSItNzguNSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgaXNMb2NhdGVkSW7CoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjQmIzQ1OyZndDtuNSAtLT4KPGcgaWQ9ImVkZ2U1IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uNCYjNDU7Jmd0O241PC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHN0cm9rZS1kYXNoYXJyYXk9IjUsMiIgZD0iTTQ0MC41MiwtNzdDNDc5LjgsLTc3IDUzMC41OCwtNzcgNTY5LjI3LC03NyIvPgo8cG9seWdvbiBmaWxsPSIjNjk3NDgwIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSI1NjguODEsLTc5LjU2IDU3Ni4xMSwtNzcgNTY4LjgxLC03NC40NSA1NjguODEsLTc5LjU2Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNDc0LjUyIiB5PSItNzkuMyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjM2U0OTU0Ij7CoMKgZ2VvOmFzV0tUwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wIC0tPgo8ZyBpZD0ibm9kZTEiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4wPC90aXRsZT4KPHBhdGggZmlsbD0iI2NiZTNlOSIgc3Ryb2tlPSIjMzE1YTY4IiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTEzNS43NSwtMTU0QzEzNS43NSwtMTU0IDEyLC0xNTQgMTIsLTE1NCA2LC0xNTQgMCwtMTQ4IDAsLTE0MiAwLC0xNDIgMCwtMTMwIDAsLTEzMCAwLC0xMjQgNiwtMTE4IDEyLC0xMTggMTIsLTExOCAxMzUuNzUsLTExOCAxMzUuNzUsLTExOCAxNDEuNzUsLTExOCAxNDcuNzUsLTEyNCAxNDcuNzUsLTEzMCAxNDcuNzUsLTEzMCAxNDcuNzUsLTE0MiAxNDcuNzUsLTE0MiAxNDcuNzUsLTE0OCAxNDEuNzUsLTE1NCAxMzUuNzUsLTE1NCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjEyLjI0IiB5PSItMTMyLjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTYzYzQ4Ij5HZW9ncmFwaGljIGVudGl0eTwvdGV4dD4KPC9nPgo8IS0tIG4xIC0tPgo8ZyBpZD0ibm9kZTIiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4xPC90aXRsZT4KPHBhdGggZmlsbD0iI2YwZjFmMyIgc3Ryb2tlPSIjNzc4MjhjIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTQxOC43NiwtMjcyQzQxOC43NiwtMjcyIDMzOC40OCwtMjcyIDMzOC40OCwtMjcyIDMzMi40OCwtMjcyIDMyNi40OCwtMjY2IDMyNi40OCwtMjYwIDMyNi40OCwtMjYwIDMyNi40OCwtMjQ4IDMyNi40OCwtMjQ4IDMyNi40OCwtMjQyIDMzMi40OCwtMjM2IDMzOC40OCwtMjM2IDMzOC40OCwtMjM2IDQxOC43NiwtMjM2IDQxOC43NiwtMjM2IDQyNC43NiwtMjM2IDQzMC43NiwtMjQyIDQzMC43NiwtMjQ4IDQzMC43NiwtMjQ4IDQzMC43NiwtMjYwIDQzMC43NiwtMjYwIDQzMC43NiwtMjY2IDQyNC43NiwtMjcyIDQxOC43NiwtMjcyIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMzM4LjcyIiB5PSItMjUwLjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMzIzZjRiIj5QbGFjZSBuYW1lPC90ZXh0Pgo8L2c+CjwhLS0gbjIgLS0+CjxnIGlkPSJub2RlMyIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjI8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZjBmMWYzIiBzdHJva2U9IiM3NzgyOGMiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNNDA3LjA2LC0yMTNDNDA3LjA2LC0yMTMgMzUwLjE5LC0yMTMgMzUwLjE5LC0yMTMgMzQ0LjE5LC0yMTMgMzM4LjE5LC0yMDcgMzM4LjE5LC0yMDEgMzM4LjE5LC0yMDEgMzM4LjE5LC0xODkgMzM4LjE5LC0xODkgMzM4LjE5LC0xODMgMzQ0LjE5LC0xNzcgMzUwLjE5LC0xNzcgMzUwLjE5LC0xNzcgNDA3LjA2LC0xNzcgNDA3LjA2LC0xNzcgNDEzLjA2LC0xNzcgNDE5LjA2LC0xODMgNDE5LjA2LC0xODkgNDE5LjA2LC0xODkgNDE5LjA2LC0yMDEgNDE5LjA2LC0yMDEgNDE5LjA2LC0yMDcgNDEzLjA2LC0yMTMgNDA3LjA2LC0yMTMiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIzNTAuNDMiIHk9Ii0xOTEuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMzMjNmNGIiPkxhdGl0dWRlPC90ZXh0Pgo8L2c+CjwhLS0gbjMgLS0+CjxnIGlkPSJub2RlNCIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZjBmMWYzIiBzdHJva2U9IiM3NzgyOGMiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNNDEzLjksLTE1NEM0MTMuOSwtMTU0IDM0My4zNSwtMTU0IDM0My4zNSwtMTU0IDMzNy4zNSwtMTU0IDMzMS4zNSwtMTQ4IDMzMS4zNSwtMTQyIDMzMS4zNSwtMTQyIDMzMS4zNSwtMTMwIDMzMS4zNSwtMTMwIDMzMS4zNSwtMTI0IDMzNy4zNSwtMTE4IDM0My4zNSwtMTE4IDM0My4zNSwtMTE4IDQxMy45LC0xMTggNDEzLjksLTExOCA0MTkuOSwtMTE4IDQyNS45LC0xMjQgNDI1LjksLTEzMCA0MjUuOSwtMTMwIDQyNS45LC0xNDIgNDI1LjksLTE0MiA0MjUuOSwtMTQ4IDQxOS45LC0xNTQgNDEzLjksLTE1NCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjM0My41OSIgeT0iLTEzMi42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzMyM2Y0YiI+TG9uZ2l0dWRlPC90ZXh0Pgo8L2c+CjwhLS0gbjQgLS0+CjxnIGlkPSJub2RlNSIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjQ8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNNDI4LjAxLC05NUM0MjguMDEsLTk1IDMyOS4yMywtOTUgMzI5LjIzLC05NSAzMjMuMjMsLTk1IDMxNy4yMywtODkgMzE3LjIzLC04MyAzMTcuMjMsLTgzIDMxNy4yMywtNzEgMzE3LjIzLC03MSAzMTcuMjMsLTY1IDMyMy4yMywtNTkgMzI5LjIzLC01OSAzMjkuMjMsLTU5IDQyOC4wMSwtNTkgNDI4LjAxLC01OSA0MzQuMDEsLTU5IDQ0MC4wMSwtNjUgNDQwLjAxLC03MSA0NDAuMDEsLTcxIDQ0MC4wMSwtODMgNDQwLjAxLC04MyA0NDAuMDEsLTg5IDQzNC4wMSwtOTUgNDI4LjAxLC05NSIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjMyOS40NyIgeT0iLTczLjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5nZW86R2VvbWV0cnk8L3RleHQ+CjwvZz4KPCEtLSBuNSAtLT4KPGcgaWQ9Im5vZGU2IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uNTwvdGl0bGU+CjxwYXRoIGZpbGw9IiNmMGYxZjMiIHN0cm9rZT0iIzc3ODI4YyIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik02NjYuMzcsLTk1QzY2Ni4zNywtOTUgNTkwLjE2LC05NSA1OTAuMTYsLTk1IDU4NC4xNiwtOTUgNTc4LjE2LC04OSA1NzguMTYsLTgzIDU3OC4xNiwtODMgNTc4LjE2LC03MSA1NzguMTYsLTcxIDU3OC4xNiwtNjUgNTg0LjE2LC01OSA1OTAuMTYsLTU5IDU5MC4xNiwtNTkgNjY2LjM3LC01OSA2NjYuMzcsLTU5IDY3Mi4zNywtNTkgNjc4LjM3LC02NSA2NzguMzcsLTcxIDY3OC4zNywtNzEgNjc4LjM3LC04MyA2NzguMzcsLTgzIDY3OC4zNywtODkgNjcyLjM3LC05NSA2NjYuMzcsLTk1Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNTkwLjQiIHk9Ii03My42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzMyM2Y0YiI+V0tUIGxpdGVyYWw8L3RleHQ+CjwvZz4KPCEtLSBuNiAtLT4KPGcgaWQ9Im5vZGU3IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uNjwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik00NDQuNTIsLTM2QzQ0NC41MiwtMzYgMzEyLjcyLC0zNiAzMTIuNzIsLTM2IDMwNi43MiwtMzYgMzAwLjcyLC0zMCAzMDAuNzIsLTI0IDMwMC43MiwtMjQgMzAwLjcyLC0xMiAzMDAuNzIsLTEyIDMwMC43MiwtNiAzMDYuNzIsMCAzMTIuNzIsMCAzMTIuNzIsMCA0NDQuNTIsMCA0NDQuNTIsMCA0NTAuNTIsMCA0NTYuNTIsLTYgNDU2LjUyLC0xMiA0NTYuNTIsLTEyIDQ1Ni41MiwtMjQgNDU2LjUyLC0yNCA0NTYuNTIsLTMwIDQ1MC41MiwtMzYgNDQ0LjUyLC0zNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjMxMi45NiIgeT0iLTE0LjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5BZG1pbmlzdHJhdGl2ZSB1bml0PC90ZXh0Pgo8L2c+CjwvZz4KPC9zdmc+Cg==",
  "figures/overview/worldkg.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSIxMDAxIgogdmlld0JveD0iMC4wMCAwLjAwIDYyNy4wMCAzMjIuMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgo8ZyBpZD0iZ3JhcGgwIiBjbGFzcz0iZ3JhcGgiIHRyYW5zZm9ybT0ic2NhbGUoMSAxKSByb3RhdGUoMCkgdHJhbnNsYXRlKDE0LjQgMzA3LjgpIj4KPHRpdGxlPk92ZXJ2aWV3PC90aXRsZT4KPHBvbHlnb24gZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBwb2ludHM9Ii0xNC40LDE0LjQgLTE0LjQsLTMwNy44IDYxMi40MiwtMzA3LjggNjEyLjQyLDE0LjQgLTE0LjQsMTQuNCIvPgo8IS0tIG4wJiM0NTsmZ3Q7bjEgLS0+CjxnIGlkPSJlZGdlMSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzNmNWU2OSIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMjYxLjE4LC0yNTcuMDRDMjYxLjE4LC0yNDUuNDYgMjYxLjE4LC0yMzAuMDMgMjYxLjE4LC0yMTYuOTYiLz4KPHBvbHlnb24gZmlsbD0ibm9uZSIgc3Ryb2tlPSIjM2Y1ZTY5IiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMjYzLjc0LC0yMTYuOTcgMjYxLjE4LC0yMDkuNjcgMjU4LjYzLC0yMTYuOTcgMjYzLjc0LC0yMTYuOTciLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyNjEuMTgiIHk9Ii0yMjcuOSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgcmRmczpzdWJDbGFzc09mwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4xJiM0NTsmZ3Q7bjIgLS0+CjxnIGlkPSJlZGdlMiIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjEmIzQ1OyZndDtuMjwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMjk5LjQ0LC0xNzEuMTZDMzEwLjc1LC0xNjUuNzYgMzIzLjA3LC0xNTkuNjQgMzM0LjE4LC0xNTMuNiAzNDQuNTEsLTE0Ny45OCAzNDYuMDgsLTE0NC43NCAzNTYuNzUsLTEzOS44IDM2OC4yOSwtMTM0LjQ2IDM4MC44OSwtMTI5LjU2IDM5My4yNCwtMTI1LjIzIi8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjM5NC4wMywtMTI3LjY2IDQwMC4xMSwtMTIyLjg4IDM5Mi4zNywtMTIyLjgzIDM5NC4wMywtMTI3LjY2Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMzU2Ljc1IiB5PSItMTQyLjEiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoHdrZ3M6c3BhdGlhbE9iamVjdMKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMSYjNDU7Jmd0O241IC0tPgo8ZyBpZD0iZWRnZTUiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4xJiM0NTsmZ3Q7bjU8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTIwMC4yMiwtMTcxLjA1QzE4Ni4xNiwtMTY2LjEzIDE3MS41MSwtMTYwLjI3IDE1OC40LC0xNTMuNiAxNDQuMywtMTQ2LjQxIDEyOS44MiwtMTM2LjY0IDExNy43NywtMTI3LjczIi8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjExOS4zNSwtMTI1LjcyIDExMS45OCwtMTIzLjM2IDExNi4yNywtMTI5LjggMTE5LjM1LC0xMjUuNzIiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxNTguNCIgeT0iLTE0Mi4xIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqB3a2dzOm9zbUxpbmvCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjEmIzQ1OyZndDtuNiAtLT4KPGcgaWQ9ImVkZ2U2IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMSYjNDU7Jmd0O242PC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHN0cm9rZS1kYXNoYXJyYXk9IjUsMiIgZD0iTTI2MS4wNCwtMTcxLjQ0QzI2MC45OCwtMTYyLjA4IDI2MC45MywtMTUwLjMxIDI2MC45NiwtMTM5LjggMjYwLjk3LC0xMzcuMDMgMjYwLjk4LC0xMzQuMTQgMjYxLC0xMzEuMjYiLz4KPHBvbHlnb24gZmlsbD0iIzY5NzQ4MCIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMjYzLjU1LC0xMzEuMjkgMjYxLjA0LC0xMjMuOTcgMjU4LjQ0LC0xMzEuMjYgMjYzLjU1LC0xMzEuMjkiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyNjAuOTYiIHk9Ii0xNDIuMSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjM2U0OTU0Ij7CoMKgcmRmczpsYWJlbMKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMiYjNDU7Jmd0O240IC0tPgo8ZyBpZD0iZWRnZTQiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4yJiM0NTsmZ3Q7bjQ8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgc3Ryb2tlLWRhc2hhcnJheT0iNSwyIiBkPSJNNDYzLjE4LC04NS40NEM0NjMuMTgsLTczLjg2IDQ2My4xOCwtNTguNDMgNDYzLjE4LC00NS4zNiIvPgo8cG9seWdvbiBmaWxsPSIjNjk3NDgwIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSI0NjUuNzQsLTQ1LjM3IDQ2My4xOCwtMzguMDcgNDYwLjYzLC00NS4zNyA0NjUuNzQsLTQ1LjM3Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNDYzLjE4IiB5PSItNTYuMyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjM2U0OTU0Ij7CoMKgZ2VvOmFzV0tUwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4zJiM0NTsmZ3Q7bjIgLS0+CjxnIGlkPSJlZGdlMyIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjMmIzQ1OyZndDtuMjwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzNmNWU2OSIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNNTAwLjc0LC0xNzEuNEM0OTUuNTksLTE2Mi4wNCA0ODkuMDcsLTE1MC4yNyA0ODMuMTgsLTEzOS44IDQ4MS4zNywtMTM2LjU3IDQ3OS40NSwtMTMzLjE5IDQ3Ny41NSwtMTI5Ljg1Ii8+Cjxwb2x5Z29uIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzNmNWU2OSIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjQ3OS44OSwtMTI4Ljc5IDQ3NC4wNSwtMTIzLjcyIDQ3NS40NSwtMTMxLjMzIDQ3OS44OSwtMTI4Ljc5Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNDkwLjY2IiB5PSItMTQyLjEiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoHJkZnM6c3ViQ2xhc3NPZsKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCAtLT4KPGcgaWQ9Im5vZGUxIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMDwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0zMTkuODQsLTI5My40QzMxOS44NCwtMjkzLjQgMjAyLjUzLC0yOTMuNCAyMDIuNTMsLTI5My40IDE5Ni41MywtMjkzLjQgMTkwLjUzLC0yODcuNCAxOTAuNTMsLTI4MS40IDE5MC41MywtMjgxLjQgMTkwLjUzLC0yNjkuNCAxOTAuNTMsLTI2OS40IDE5MC41MywtMjYzLjQgMTk2LjUzLC0yNTcuNCAyMDIuNTMsLTI1Ny40IDIwMi41MywtMjU3LjQgMzE5Ljg0LC0yNTcuNCAzMTkuODQsLTI1Ny40IDMyNS44NCwtMjU3LjQgMzMxLjg0LC0yNjMuNCAzMzEuODQsLTI2OS40IDMzMS44NCwtMjY5LjQgMzMxLjg0LC0yODEuNCAzMzEuODQsLTI4MS40IDMzMS44NCwtMjg3LjQgMzI1Ljg0LC0yOTMuNCAzMTkuODQsLTI5My40Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjAyLjc3IiB5PSItMjcyLjA1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj53a2dzOlJlc3RhdXJhbnQ8L3RleHQ+CjwvZz4KPCEtLSBuMSAtLT4KPGcgaWQ9Im5vZGUyIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMTwvdGl0bGU+CjxwYXRoIGZpbGw9IiNjYmUzZTkiIHN0cm9rZT0iIzMxNWE2OCIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0zMjIuMjUsLTIwNy42QzMyMi4yNSwtMjA3LjYgMjAwLjEyLC0yMDcuNiAyMDAuMTIsLTIwNy42IDE5NC4xMiwtMjA3LjYgMTg4LjEyLC0yMDEuNiAxODguMTIsLTE5NS42IDE4OC4xMiwtMTk1LjYgMTg4LjEyLC0xODMuNiAxODguMTIsLTE4My42IDE4OC4xMiwtMTc3LjYgMTk0LjEyLC0xNzEuNiAyMDAuMTIsLTE3MS42IDIwMC4xMiwtMTcxLjYgMzIyLjI1LC0xNzEuNiAzMjIuMjUsLTE3MS42IDMyOC4yNSwtMTcxLjYgMzM0LjI1LC0xNzcuNiAzMzQuMjUsLTE4My42IDMzNC4yNSwtMTgzLjYgMzM0LjI1LC0xOTUuNiAzMzQuMjUsLTE5NS42IDMzNC4yNSwtMjAxLjYgMzI4LjI1LC0yMDcuNiAzMjIuMjUsLTIwNy42Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjAwLjM2IiB5PSItMTg2LjI1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTYzYzQ4Ij53a2dzOldLR09iamVjdDwvdGV4dD4KPC9nPgo8IS0tIG4yIC0tPgo8ZyBpZD0ibm9kZTMiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4yPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTUyNS4wNiwtMTIxLjhDNTI1LjA2LC0xMjEuOCA0MDEuMzEsLTEyMS44IDQwMS4zMSwtMTIxLjggMzk1LjMxLC0xMjEuOCAzODkuMzEsLTExNS44IDM4OS4zMSwtMTA5LjggMzg5LjMxLC0xMDkuOCAzODkuMzEsLTk3LjggMzg5LjMxLC05Ny44IDM4OS4zMSwtOTEuOCAzOTUuMzEsLTg1LjggNDAxLjMxLC04NS44IDQwMS4zMSwtODUuOCA1MjUuMDYsLTg1LjggNTI1LjA2LC04NS44IDUzMS4wNiwtODUuOCA1MzcuMDYsLTkxLjggNTM3LjA2LC05Ny44IDUzNy4wNiwtOTcuOCA1MzcuMDYsLTEwOS44IDUzNy4wNiwtMTA5LjggNTM3LjA2LC0xMTUuOCA1MzEuMDYsLTEyMS44IDUyNS4wNiwtMTIxLjgiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI0MDEuNTUiIHk9Ii0xMDAuNDUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPmdlbzpTcGF0aWFsT2JqZWN0PC90ZXh0Pgo8L2c+CjwhLS0gbjMgLS0+CjxnIGlkPSJub2RlNCIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNNTM3LjQsLTIwNy42QzUzNy40LC0yMDcuNiA0ODIuOTYsLTIwNy42IDQ4Mi45NiwtMjA3LjYgNDc2Ljk2LC0yMDcuNiA0NzAuOTYsLTIwMS42IDQ3MC45NiwtMTk1LjYgNDcwLjk2LC0xOTUuNiA0NzAuOTYsLTE4My42IDQ3MC45NiwtMTgzLjYgNDcwLjk2LC0xNzcuNiA0NzYuOTYsLTE3MS42IDQ4Mi45NiwtMTcxLjYgNDgyLjk2LC0xNzEuNiA1MzcuNCwtMTcxLjYgNTM3LjQsLTE3MS42IDU0My40LC0xNzEuNiA1NDkuNCwtMTc3LjYgNTQ5LjQsLTE4My42IDU0OS40LC0xODMuNiA1NDkuNCwtMTk1LjYgNTQ5LjQsLTE5NS42IDU0OS40LC0yMDEuNiA1NDMuNCwtMjA3LjYgNTM3LjQsLTIwNy42Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNDgzLjIiIHk9Ii0xODYuMjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPnNmOlBvaW50PC90ZXh0Pgo8L2c+CjwhLS0gbjQgLS0+CjxnIGlkPSJub2RlNSIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjQ8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZjBmMWYzIiBzdHJva2U9IiM3NzgyOGMiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNNTEyLjU3LC0zNkM1MTIuNTcsLTM2IDQxMy44LC0zNiA0MTMuOCwtMzYgNDA3LjgsLTM2IDQwMS44LC0zMCA0MDEuOCwtMjQgNDAxLjgsLTI0IDQwMS44LC0xMiA0MDEuOCwtMTIgNDAxLjgsLTYgNDA3LjgsMCA0MTMuOCwwIDQxMy44LDAgNTEyLjU3LDAgNTEyLjU3LDAgNTE4LjU3LDAgNTI0LjU3LC02IDUyNC41NywtMTIgNTI0LjU3LC0xMiA1MjQuNTcsLTI0IDUyNC41NywtMjQgNTI0LjU3LC0zMCA1MTguNTcsLTM2IDUxMi41NywtMzYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI0MTQuMDQiIHk9Ii0xNC42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzMyM2Y0YiI+Z2VvOndrdExpdGVyYWw8L3RleHQ+CjwvZz4KPCEtLSBuNSAtLT4KPGcgaWQ9Im5vZGU2IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uNTwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0xNjYuMzcsLTEyMS44QzE2Ni4zNywtMTIxLjggMTIsLTEyMS44IDEyLC0xMjEuOCA2LC0xMjEuOCAwLC0xMTUuOCAwLC0xMDkuOCAwLC0xMDkuOCAwLC05Ny44IDAsLTk3LjggMCwtOTEuOCA2LC04NS44IDEyLC04NS44IDEyLC04NS44IDE2Ni4zNywtODUuOCAxNjYuMzcsLTg1LjggMTcyLjM3LC04NS44IDE3OC4zNywtOTEuOCAxNzguMzcsLTk3LjggMTc4LjM3LC05Ny44IDE3OC4zNywtMTA5LjggMTc4LjM3LC0xMDkuOCAxNzguMzcsLTExNS44IDE3Mi4zNywtMTIxLjggMTY2LjM3LC0xMjEuOCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjEyLjI0IiB5PSItMTAwLjQ1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5PcGVuU3RyZWV0TWFwIG9iamVjdDwvdGV4dD4KPC9nPgo8IS0tIG42IC0tPgo8ZyBpZD0ibm9kZTciIGNsYXNzPSJub2RlIj4KPHRpdGxlPm42PC90aXRsZT4KPHBhdGggZmlsbD0iI2YwZjFmMyIgc3Ryb2tlPSIjNzc4MjhjIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTMwOC41NywtMTIxLjhDMzA4LjU3LC0xMjEuOCAyMTMuOCwtMTIxLjggMjEzLjgsLTEyMS44IDIwNy44LC0xMjEuOCAyMDEuOCwtMTE1LjggMjAxLjgsLTEwOS44IDIwMS44LC0xMDkuOCAyMDEuOCwtOTcuOCAyMDEuOCwtOTcuOCAyMDEuOCwtOTEuOCAyMDcuOCwtODUuOCAyMTMuOCwtODUuOCAyMTMuOCwtODUuOCAzMDguNTcsLTg1LjggMzA4LjU3LC04NS44IDMxNC41NywtODUuOCAzMjAuNTcsLTkxLjggMzIwLjU3LC05Ny44IDMyMC41NywtOTcuOCAzMjAuNTcsLTEwOS44IDMyMC41NywtMTA5LjggMzIwLjU3LC0xMTUuOCAzMTQuNTcsLTEyMS44IDMwOC41NywtMTIxLjgiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyMTQuMDQiIHk9Ii0xMDAuNDUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMzMjNmNGIiPkZlYXR1cmUgbmFtZTwvdGV4dD4KPC9nPgo8L2c+Cjwvc3ZnPgo=",
  "figures/overview/strakg.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSIyMDU4Igogdmlld0JveD0iMC4wMCAwLjAwIDM0MS4wMCAzNjAuMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgo8ZyBpZD0iZ3JhcGgwIiBjbGFzcz0iZ3JhcGgiIHRyYW5zZm9ybT0ic2NhbGUoMSAxKSByb3RhdGUoMCkgdHJhbnNsYXRlKDE0LjQgMzQ1LjQpIj4KPHRpdGxlPk92ZXJ2aWV3PC90aXRsZT4KPHBvbHlnb24gZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBwb2ludHM9Ii0xNC40LDE0LjQgLTE0LjQsLTM0NS40IDMyNi4zNCwtMzQ1LjQgMzI2LjM0LDE0LjQgLTE0LjQsMTQuNCIvPgo8IS0tIG4wJiM0NTsmZ3Q7bjEgLS0+CjxnIGlkPSJlZGdlMSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMzkuOCwtMTgzLjM3QzQ3LjE3LC0yMDMuMTYgNjEuNDUsLTIzNC4zMSA4My41OCwtMjUzIDEyMC40OCwtMjg0LjE3IDE3NC44NiwtMjk5LjcgMjExLjIxLC0zMDcuMDQiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMjEwLjY5LC0zMDkuNTQgMjE4LjM0LC0zMDguNCAyMTEuNjYsLTMwNC41MiAyMTAuNjksLTMwOS41NCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9Ijk2LjA0IiB5PSItMjk4LjI4IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBjb250YWluwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjIgLS0+CjxnIGlkPSJlZGdlMiIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMjwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNNTUuMDUsLTE4My4yNkM2My41MSwtMTg5Ljg1IDczLjYsLTE5Ni45MSA4My41OCwtMjAyIDEyMC45LC0yMjEuMDIgMTY2LjUyLC0yMzQuNyAyMDAuNDcsLTI0My4yNCIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIxOTkuNDcsLTI0NS42MiAyMDcuMTcsLTI0NC44OSAyMDAuNjksLTI0MC42NiAxOTkuNDcsLTI0NS42MiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjgzLjU4IiB5PSItMjM2LjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoGhhc0dlb3RpbWXCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAmIzQ1OyZndDtuMyAtLT4KPGcgaWQ9ImVkZ2UzIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24zPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik02Ni4wOSwtMTY5LjQ5QzEwMS4xNCwtMTc0LjM2IDE1Ny41NywtMTgyLjIxIDE5OC42LC0xODcuOTIiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMTk4LjA3LC0xOTAuNDIgMjA1LjY2LC0xODguOSAxOTguNzgsLTE4NS4zNiAxOTguMDcsLTE5MC40MiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjkxLjg5IiB5PSItMTg1Ljg3IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBpc2xvY2F0ZWTCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAmIzQ1OyZndDtuNCAtLT4KPGcgaWQ9ImVkZ2U0IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O240PC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHN0cm9rZS1kYXNoYXJyYXk9IjUsMiIgZD0iTTY2LjA3LC0xNTYuNzFDNzEuODcsLTE1NS40IDc3Ljg5LC0xNTQuMTcgODMuNTgsLTE1My4yIDExNS4wMywtMTQ3Ljg3IDE1MC4xNCwtMTQzLjk0IDE3OS45MywtMTQxLjE5Ii8+Cjxwb2x5Z29uIGZpbGw9IiM2OTc0ODAiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjE3OS44MywtMTQzLjc3IDE4Ni44NywtMTQwLjU3IDE3OS4zNywtMTM4LjY4IDE3OS44MywtMTQzLjc3Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTA4LjUxIiB5PSItMTU1LjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzNlNDk1NCI+wqDCoGNuwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjUgLS0+CjxnIGlkPSJlZGdlNSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuNTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBzdHJva2UtZGFzaGFycmF5PSI1LDIiIGQ9Ik01MS43OCwtMTQ2LjY1QzYwLjY5LC0xMzguNDYgNzIsLTEyOS4zIDgzLjU4LC0xMjMuMiAxMTQuMTgsLTEwNy4wOCAxNTAuOTksLTk2LjEgMTgyLjE2LC04OC45Ii8+Cjxwb2x5Z29uIGZpbGw9IiM2OTc0ODAiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjE4Mi41NSwtOTEuNDMgMTg5LjExLC04Ny4zNCAxODEuNDMsLTg2LjQ0IDE4Mi41NSwtOTEuNDMiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMDguNTEiIHk9Ii0xMjUuNSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjM2U0OTU0Ij7CoMKgeW7CoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAmIzQ1OyZndDtuNiAtLT4KPGcgaWQ9ImVkZ2U2IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O242PC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHN0cm9rZS1kYXNoYXJyYXk9IjUsMiIgZD0iTTM5LjMyLC0xNDYuN0M0Ni40LC0xMjYuMjUgNjAuNTgsLTkzLjQ5IDgzLjU4LC03NC4yIDExNS42LC00Ny4zNSAxNjEuMDMsLTMzLjEzIDE5Ni4yNywtMjUuNzIiLz4KPHBvbHlnb24gZmlsbD0iIzY5NzQ4MCIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMTk2LjY1LC0yOC4yNSAyMDMuMzEsLTI0LjMyIDE5NS42NSwtMjMuMjQgMTk2LjY1LC0yOC4yNSIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjEwMi4xMSIgeT0iLTc2LjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzNlNDk1NCI+wqDCoGNvZGXCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAgLS0+CjxnIGlkPSJub2RlMSIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjA8L3RpdGxlPgo8cGF0aCBmaWxsPSIjY2JlM2U5IiBzdHJva2U9IiMzMTVhNjgiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNNTMuNTgsLTE4M0M1My41OCwtMTgzIDEyLC0xODMgMTIsLTE4MyA2LC0xODMgMCwtMTc3IDAsLTE3MSAwLC0xNzEgMCwtMTU5IDAsLTE1OSAwLC0xNTMgNiwtMTQ3IDEyLC0xNDcgMTIsLTE0NyA1My41OCwtMTQ3IDUzLjU4LC0xNDcgNTkuNTgsLTE0NyA2NS41OCwtMTUzIDY1LjU4LC0xNTkgNjUuNTgsLTE1OSA2NS41OCwtMTcxIDY1LjU4LC0xNzEgNjUuNTgsLTE3NyA1OS41OCwtMTgzIDUzLjU4LC0xODMiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMi4yNCIgeT0iLTE2MS42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE2M2M0OCI+U3RyYXRhPC90ZXh0Pgo8L2c+CjwhLS0gbjEgLS0+CjxnIGlkPSJub2RlMiIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjE8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMjY4LjUxLC0zMzFDMjY4LjUxLC0zMzEgMjMyLjU3LC0zMzEgMjMyLjU3LC0zMzEgMjI2LjU3LC0zMzEgMjIwLjU3LC0zMjUgMjIwLjU3LC0zMTkgMjIwLjU3LC0zMTkgMjIwLjU3LC0zMDcgMjIwLjU3LC0zMDcgMjIwLjU3LC0zMDEgMjI2LjU3LC0yOTUgMjMyLjU3LC0yOTUgMjMyLjU3LC0yOTUgMjY4LjUxLC0yOTUgMjY4LjUxLC0yOTUgMjc0LjUxLC0yOTUgMjgwLjUxLC0zMDEgMjgwLjUxLC0zMDcgMjgwLjUxLC0zMDcgMjgwLjUxLC0zMTkgMjgwLjUxLC0zMTkgMjgwLjUxLC0zMjUgMjc0LjUxLC0zMzEgMjY4LjUxLC0zMzEiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyMzIuODEiIHk9Ii0zMDkuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPlJvY2s8L3RleHQ+CjwvZz4KPCEtLSBuMiAtLT4KPGcgaWQ9Im5vZGUzIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMjwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0yNzkuNzksLTI3MkMyNzkuNzksLTI3MiAyMjEuMjksLTI3MiAyMjEuMjksLTI3MiAyMTUuMjksLTI3MiAyMDkuMjksLTI2NiAyMDkuMjksLTI2MCAyMDkuMjksLTI2MCAyMDkuMjksLTI0OCAyMDkuMjksLTI0OCAyMDkuMjksLTI0MiAyMTUuMjksLTIzNiAyMjEuMjksLTIzNiAyMjEuMjksLTIzNiAyNzkuNzksLTIzNiAyNzkuNzksLTIzNiAyODUuNzksLTIzNiAyOTEuNzksLTI0MiAyOTEuNzksLTI0OCAyOTEuNzksLTI0OCAyOTEuNzksLTI2MCAyOTEuNzksLTI2MCAyOTEuNzksLTI2NiAyODUuNzksLTI3MiAyNzkuNzksLTI3MiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjIyMS41MyIgeT0iLTI1MC42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+R2VvdGltZTwvdGV4dD4KPC9nPgo8IS0tIG4zIC0tPgo8ZyBpZD0ibm9kZTQiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4zPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTI4MS40MSwtMjEzQzI4MS40MSwtMjEzIDIxOS42OCwtMjEzIDIxOS42OCwtMjEzIDIxMy42OCwtMjEzIDIwNy42OCwtMjA3IDIwNy42OCwtMjAxIDIwNy42OCwtMjAxIDIwNy42OCwtMTg5IDIwNy42OCwtMTg5IDIwNy42OCwtMTgzIDIxMy42OCwtMTc3IDIxOS42OCwtMTc3IDIxOS42OCwtMTc3IDI4MS40MSwtMTc3IDI4MS40MSwtMTc3IDI4Ny40MSwtMTc3IDI5My40MSwtMTgzIDI5My40MSwtMTg5IDI5My40MSwtMTg5IDI5My40MSwtMjAxIDI5My40MSwtMjAxIDI5My40MSwtMjA3IDI4Ny40MSwtMjEzIDI4MS40MSwtMjEzIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjE5LjkyIiB5PSItMTkxLjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5Qcm92aW5jZTwvdGV4dD4KPC9nPgo8IS0tIG40IC0tPgo8ZyBpZD0ibm9kZTUiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm40PC90aXRsZT4KPHBhdGggZmlsbD0iI2YwZjFmMyIgc3Ryb2tlPSIjNzc4MjhjIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTI5OS45NCwtMTU0QzI5OS45NCwtMTU0IDIwMS4xNCwtMTU0IDIwMS4xNCwtMTU0IDE5NS4xNCwtMTU0IDE4OS4xNCwtMTQ4IDE4OS4xNCwtMTQyIDE4OS4xNCwtMTQyIDE4OS4xNCwtMTMwIDE4OS4xNCwtMTMwIDE4OS4xNCwtMTI0IDE5NS4xNCwtMTE4IDIwMS4xNCwtMTE4IDIwMS4xNCwtMTE4IDI5OS45NCwtMTE4IDI5OS45NCwtMTE4IDMwNS45NCwtMTE4IDMxMS45NCwtMTI0IDMxMS45NCwtMTMwIDMxMS45NCwtMTMwIDMxMS45NCwtMTQyIDMxMS45NCwtMTQyIDMxMS45NCwtMTQ4IDMwNS45NCwtMTU0IDI5OS45NCwtMTU0Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjAxLjM4IiB5PSItMTMyLjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMzIzZjRiIj5DaGluZXNlIG5hbWU8L3RleHQ+CjwvZz4KPCEtLSBuNSAtLT4KPGcgaWQ9Im5vZGU2IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uNTwvdGl0bGU+CjxwYXRoIGZpbGw9IiNmMGYxZjMiIHN0cm9rZT0iIzc3ODI4YyIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0yOTcuOTIsLTk1QzI5Ny45MiwtOTUgMjAzLjE3LC05NSAyMDMuMTcsLTk1IDE5Ny4xNywtOTUgMTkxLjE3LC04OSAxOTEuMTcsLTgzIDE5MS4xNywtODMgMTkxLjE3LC03MSAxOTEuMTcsLTcxIDE5MS4xNywtNjUgMTk3LjE3LC01OSAyMDMuMTcsLTU5IDIwMy4xNywtNTkgMjk3LjkyLC01OSAyOTcuOTIsLTU5IDMwMy45MiwtNTkgMzA5LjkyLC02NSAzMDkuOTIsLTcxIDMwOS45MiwtNzEgMzA5LjkyLC04MyAzMDkuOTIsLTgzIDMwOS45MiwtODkgMzAzLjkyLC05NSAyOTcuOTIsLTk1Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjAzLjQxIiB5PSItNzMuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMzMjNmNGIiPkVuZ2xpc2ggbmFtZTwvdGV4dD4KPC9nPgo8IS0tIG42IC0tPgo8ZyBpZD0ibm9kZTciIGNsYXNzPSJub2RlIj4KPHRpdGxlPm42PC90aXRsZT4KPHBhdGggZmlsbD0iI2YwZjFmMyIgc3Ryb2tlPSIjNzc4MjhjIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTI4My44MSwtMzZDMjgzLjgxLC0zNiAyMTcuMjcsLTM2IDIxNy4yNywtMzYgMjExLjI3LC0zNiAyMDUuMjcsLTMwIDIwNS4yNywtMjQgMjA1LjI3LC0yNCAyMDUuMjcsLTEyIDIwNS4yNywtMTIgMjA1LjI3LC02IDIxMS4yNywwIDIxNy4yNywwIDIxNy4yNywwIDI4My44MSwwIDI4My44MSwwIDI4OS44MSwwIDI5NS44MSwtNiAyOTUuODEsLTEyIDI5NS44MSwtMTIgMjk1LjgxLC0yNCAyOTUuODEsLTI0IDI5NS44MSwtMzAgMjg5LjgxLC0zNiAyODMuODEsLTM2Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjE3LjUxIiB5PSItMTQuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMzMjNmNGIiPlVuaXQgY29kZTwvdGV4dD4KPC9nPgo8L2c+Cjwvc3ZnPgo=",
  "figures/overview/linkedgeodata.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSI5MTUiCiB2aWV3Qm94PSIwLjAwIDAuMDAgNzE2LjAwIDMzNi4wMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CjxnIGlkPSJncmFwaDAiIGNsYXNzPSJncmFwaCIgdHJhbnNmb3JtPSJzY2FsZSgxIDEpIHJvdGF0ZSgwKSB0cmFuc2xhdGUoMTQuNCAzMjEuNikiPgo8dGl0bGU+T3ZlcnZpZXc8L3RpdGxlPgo8cG9seWdvbiBmaWxsPSIjZmZmZmZmIiBzdHJva2U9Im5vbmUiIHBvaW50cz0iLTE0LjQsMTQuNCAtMTQuNCwtMzIxLjYgNzAxLjQ2LC0zMjEuNiA3MDEuNDYsMTQuNCAtMTQuNCwxNC40Ii8+CjwhLS0gbjAmIzQ1OyZndDtuMSAtLT4KPGcgaWQ9ImVkZ2UxIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24xPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0yNjcuMzksLTI4NC40M0MyMTguMTgsLTI3OS41NiAxNDMuNDEsLTI2OS42OSAxMjAuMzksLTI1My4yIDEwNy44NywtMjQ0LjIzIDk5LjMxLC0yMjkuMjggOTMuODIsLTIxNi4yNSIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSI5Ni4yOCwtMjE1LjUzIDkxLjI2LC0yMDkuNjQgOTEuNTIsLTIxNy4zNyA5Ni4yOCwtMjE1LjUzIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTIwLjM5IiB5PSItMjM0LjgiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoGxnZG86ZGlyZWN0VHlwZcKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O24yIC0tPgo8ZyBpZD0iZWRnZTIiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjI8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTI2Ny4xNiwtMjc1LjA1QzI1Ni40OCwtMjY5Ljg4IDI0Ni4yMSwtMjYyLjgxIDIzOS4yOSwtMjUzLjIgMjMxLjg1LC0yNDIuODYgMjI5LjU4LC0yMjguOTkgMjI5LjMxLC0yMTYuOTMiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMjMxLjg3LC0yMTcuMjIgMjI5LjQzLC0yMDkuODggMjI2Ljc2LC0yMTcuMTQgMjMxLjg3LC0yMTcuMjIiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyMzkuMjkiIHk9Ii0yMzQuOCIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgbGdkbzpoYXNOb2Rlc8KgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O24zIC0tPgo8ZyBpZD0iZWRnZTMiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgc3Ryb2tlLWRhc2hhcnJheT0iNSwyIiBkPSJNMzMxLjMyLC0yNzAuOTVDMzM2LjYxLC0yNjUuNTYgMzQyLjEzLC0yNTkuNCAzNDYuNTgsLTI1My4yIDM1NC43NiwtMjQxLjc4IDM2Mi4wNSwtMjI3Ljk4IDM2Ny42LC0yMTYuMjUiLz4KPHBvbHlnb24gZmlsbD0iIzY5NzQ4MCIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMzY5Ljg4LC0yMTcuNCAzNzAuNiwtMjA5LjcgMzY1LjIzLC0yMTUuMjcgMzY5Ljg4LC0yMTcuNCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjM2Mi4zOSIgeT0iLTI0MS43IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMzZTQ5NTQiPsKgwqBnZW9yc3M6bGluZXN0cmluZyAob3BlbsKgwqA8L3RleHQ+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNDA4LjQyIiB5PSItMjI3LjkiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzNlNDk1NCI+wqDCoHdheSnCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAmIzQ1OyZndDtuNCAtLT4KPGcgaWQ9ImVkZ2U0IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O240PC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHN0cm9rZS1kYXNoYXJyYXk9IjUsMiIgZD0iTTM1Ny43LC0yODcuODVDMzk5LjMzLC0yODUuODEgNDYxLjc0LC0yNzguMjkgNTA5LjU4LC0yNTMuMiA1MjYuOTksLTI0NC4wNiA1NDIuNTYsLTIyOC4zMSA1NTMuNzMsLTIxNC45Ii8+Cjxwb2x5Z29uIGZpbGw9IiM2OTc0ODAiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjU1NS41LC0yMTYuNzggNTU4LjA4LC0yMDkuNDkgNTUxLjUyLC0yMTMuNTcgNTU1LjUsLTIxNi43OCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjU0My4yNCIgeT0iLTI0MS43IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMzZTQ5NTQiPsKgwqBnZW9yc3M6cG9seWdvbiAoY2xvc2VkwqDCoDwvdGV4dD4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI1OTAuMjMiIHk9Ii0yMjcuOSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjM2U0OTU0Ij7CoMKgd2F5KcKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMiYjNDU7Jmd0O241IC0tPgo8ZyBpZD0iZWRnZTUiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4yJiM0NTsmZ3Q7bjU8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTIzMS41OCwtMTcxLjI0QzIzMS41OCwtMTU5LjY2IDIzMS41OCwtMTQ0LjIzIDIzMS41OCwtMTMxLjE2Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjIzNC4xMywtMTMxLjE3IDIzMS41OCwtMTIzLjg3IDIyOS4wMiwtMTMxLjE3IDIzNC4xMywtMTMxLjE3Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjMxLjU4IiB5PSItMTQyLjEiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoG9yZGVyZWQgbWVtYmVywqDCoDwvdGV4dD4KPC9nPgo8IS0tIG41JiM0NTsmZ3Q7bjYgLS0+CjxnIGlkPSJlZGdlNiIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjUmIzQ1OyZndDtuNjwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBzdHJva2UtZGFzaGFycmF5PSI1LDIiIGQ9Ik0yMzEuNTgsLTg1LjQ0QzIzMS41OCwtNzMuODYgMjMxLjU4LC01OC40MyAyMzEuNTgsLTQ1LjM2Ii8+Cjxwb2x5Z29uIGZpbGw9IiM2OTc0ODAiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjIzNC4xMywtNDUuMzcgMjMxLjU4LC0zOC4wNyAyMjkuMDIsLTQ1LjM3IDIzNC4xMywtNDUuMzciLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyMzEuNTgiIHk9Ii01Ni4zIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMzZTQ5NTQiPsKgwqBnZW86Z2VvbWV0cnnCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAgLS0+CjxnIGlkPSJub2RlMSIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjA8L3RpdGxlPgo8cGF0aCBmaWxsPSIjY2JlM2U5IiBzdHJva2U9IiMzMTVhNjgiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMzQ1LjQ0LC0zMDcuMkMzNDUuNDQsLTMwNy4yIDI3OS43MSwtMzA3LjIgMjc5LjcxLC0zMDcuMiAyNzMuNzEsLTMwNy4yIDI2Ny43MSwtMzAxLjIgMjY3LjcxLC0yOTUuMiAyNjcuNzEsLTI5NS4yIDI2Ny43MSwtMjgzLjIgMjY3LjcxLC0yODMuMiAyNjcuNzEsLTI3Ny4yIDI3My43MSwtMjcxLjIgMjc5LjcxLC0yNzEuMiAyNzkuNzEsLTI3MS4yIDM0NS40NCwtMjcxLjIgMzQ1LjQ0LC0yNzEuMiAzNTEuNDQsLTI3MS4yIDM1Ny40NCwtMjc3LjIgMzU3LjQ0LC0yODMuMiAzNTcuNDQsLTI4My4yIDM1Ny40NCwtMjk1LjIgMzU3LjQ0LC0yOTUuMiAzNTcuNDQsLTMwMS4yIDM1MS40NCwtMzA3LjIgMzQ1LjQ0LC0zMDcuMiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjI3OS45NSIgeT0iLTI4NS44NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE2M2M0OCI+bGdkbzpXYXk8L3RleHQ+CjwvZz4KPCEtLSBuMSAtLT4KPGcgaWQ9Im5vZGUyIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMTwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0xNTkuMTUsLTIwNy42QzE1OS4xNSwtMjA3LjYgMTIsLTIwNy42IDEyLC0yMDcuNiA2LC0yMDcuNiAwLC0yMDEuNiAwLC0xOTUuNiAwLC0xOTUuNiAwLC0xODMuNiAwLC0xODMuNiAwLC0xNzcuNiA2LC0xNzEuNiAxMiwtMTcxLjYgMTIsLTE3MS42IDE1OS4xNSwtMTcxLjYgMTU5LjE1LC0xNzEuNiAxNjUuMTUsLTE3MS42IDE3MS4xNSwtMTc3LjYgMTcxLjE1LC0xODMuNiAxNzEuMTUsLTE4My42IDE3MS4xNSwtMTk1LjYgMTcxLjE1LC0xOTUuNiAxNzEuMTUsLTIwMS42IDE2NS4xNSwtMjA3LjYgMTU5LjE1LC0yMDcuNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjEyLjI0IiB5PSItMTg2LjI1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5MaW5rZWRHZW9EYXRhIGNsYXNzPC90ZXh0Pgo8L2c+CjwhLS0gbjIgLS0+CjxnIGlkPSJub2RlMyIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjI8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMjU3LjE5LC0yMDcuNkMyNTcuMTksLTIwNy42IDIwNS45NiwtMjA3LjYgMjA1Ljk2LC0yMDcuNiAxOTkuOTYsLTIwNy42IDE5My45NiwtMjAxLjYgMTkzLjk2LC0xOTUuNiAxOTMuOTYsLTE5NS42IDE5My45NiwtMTgzLjYgMTkzLjk2LC0xODMuNiAxOTMuOTYsLTE3Ny42IDE5OS45NiwtMTcxLjYgMjA1Ljk2LC0xNzEuNiAyMDUuOTYsLTE3MS42IDI1Ny4xOSwtMTcxLjYgMjU3LjE5LC0xNzEuNiAyNjMuMTksLTE3MS42IDI2OS4xOSwtMTc3LjYgMjY5LjE5LC0xODMuNiAyNjkuMTksLTE4My42IDI2OS4xOSwtMTk1LjYgMjY5LjE5LC0xOTUuNiAyNjkuMTksLTIwMS42IDI2My4xOSwtMjA3LjYgMjU3LjE5LC0yMDcuNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjIwNi4yIiB5PSItMTg2LjI1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5yZGY6U2VxPC90ZXh0Pgo8L2c+CjwhLS0gbjMgLS0+CjxnIGlkPSJub2RlNCIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZjBmMWYzIiBzdHJva2U9IiM3NzgyOGMiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNNDUyLjU0LC0yMDcuNkM0NTIuNTQsLTIwNy42IDMwNC42MSwtMjA3LjYgMzA0LjYxLC0yMDcuNiAyOTguNjEsLTIwNy42IDI5Mi42MSwtMjAxLjYgMjkyLjYxLC0xOTUuNiAyOTIuNjEsLTE5NS42IDI5Mi42MSwtMTgzLjYgMjkyLjYxLC0xODMuNiAyOTIuNjEsLTE3Ny42IDI5OC42MSwtMTcxLjYgMzA0LjYxLC0xNzEuNiAzMDQuNjEsLTE3MS42IDQ1Mi41NCwtMTcxLjYgNDUyLjU0LC0xNzEuNiA0NTguNTQsLTE3MS42IDQ2NC41NCwtMTc3LjYgNDY0LjU0LC0xODMuNiA0NjQuNTQsLTE4My42IDQ2NC41NCwtMTk1LjYgNDY0LjU0LC0xOTUuNiA0NjQuNTQsLTIwMS42IDQ1OC41NCwtMjA3LjYgNDUyLjU0LC0yMDcuNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjMwNC44NSIgeT0iLTE4Ni4yNSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzMyM2Y0YiI+Q29vcmRpbmF0ZSBzZXF1ZW5jZTwvdGV4dD4KPC9nPgo8IS0tIG40IC0tPgo8ZyBpZD0ibm9kZTUiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm40PC90aXRsZT4KPHBhdGggZmlsbD0iI2YwZjFmMyIgc3Ryb2tlPSIjNzc4MjhjIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTY0My41MiwtMjA3LjZDNjQzLjUyLC0yMDcuNiA0OTkuNjMsLTIwNy42IDQ5OS42MywtMjA3LjYgNDkzLjYzLC0yMDcuNiA0ODcuNjMsLTIwMS42IDQ4Ny42MywtMTk1LjYgNDg3LjYzLC0xOTUuNiA0ODcuNjMsLTE4My42IDQ4Ny42MywtMTgzLjYgNDg3LjYzLC0xNzcuNiA0OTMuNjMsLTE3MS42IDQ5OS42MywtMTcxLjYgNDk5LjYzLC0xNzEuNiA2NDMuNTIsLTE3MS42IDY0My41MiwtMTcxLjYgNjQ5LjUyLC0xNzEuNiA2NTUuNTIsLTE3Ny42IDY1NS41MiwtMTgzLjYgNjU1LjUyLC0xODMuNiA2NTUuNTIsLTE5NS42IDY1NS41MiwtMTk1LjYgNjU1LjUyLC0yMDEuNiA2NDkuNTIsLTIwNy42IDY0My41MiwtMjA3LjYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI0OTkuODciIHk9Ii0xODYuMjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMzMjNmNGIiPlBvbHlnb24gY29vcmRpbmF0ZXM8L3RleHQ+CjwvZz4KPCEtLSBuNSAtLT4KPGcgaWQ9Im5vZGU2IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uNTwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0yNjcuNjYsLTEyMS44QzI2Ny42NiwtMTIxLjggMTk1LjQ5LC0xMjEuOCAxOTUuNDksLTEyMS44IDE4OS40OSwtMTIxLjggMTgzLjQ5LC0xMTUuOCAxODMuNDksLTEwOS44IDE4My40OSwtMTA5LjggMTgzLjQ5LC05Ny44IDE4My40OSwtOTcuOCAxODMuNDksLTkxLjggMTg5LjQ5LC04NS44IDE5NS40OSwtODUuOCAxOTUuNDksLTg1LjggMjY3LjY2LC04NS44IDI2Ny42NiwtODUuOCAyNzMuNjYsLTg1LjggMjc5LjY2LC05MS44IDI3OS42NiwtOTcuOCAyNzkuNjYsLTk3LjggMjc5LjY2LC0xMDkuOCAyNzkuNjYsLTEwOS44IDI3OS42NiwtMTE1LjggMjczLjY2LC0xMjEuOCAyNjcuNjYsLTEyMS44Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTk1LjczIiB5PSItMTAwLjQ1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5PU00gbm9kZTwvdGV4dD4KPC9nPgo8IS0tIG42IC0tPgo8ZyBpZD0ibm9kZTciIGNsYXNzPSJub2RlIj4KPHRpdGxlPm42PC90aXRsZT4KPHBhdGggZmlsbD0iI2YwZjFmMyIgc3Ryb2tlPSIjNzc4MjhjIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTI4NC41OSwtMzZDMjg0LjU5LC0zNiAxNzguNTYsLTM2IDE3OC41NiwtMzYgMTcyLjU2LC0zNiAxNjYuNTYsLTMwIDE2Ni41NiwtMjQgMTY2LjU2LC0yNCAxNjYuNTYsLTEyIDE2Ni41NiwtMTIgMTY2LjU2LC02IDE3Mi41NiwwIDE3OC41NiwwIDE3OC41NiwwIDI4NC41OSwwIDI4NC41OSwwIDI5MC41OSwwIDI5Ni41OSwtNiAyOTYuNTksLTEyIDI5Ni41OSwtMTIgMjk2LjU5LC0yNCAyOTYuNTksLTI0IDI5Ni41OSwtMzAgMjkwLjU5LC0zNiAyODQuNTksLTM2Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTc4LjgiIHk9Ii0xNC42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzMyM2Y0YiI+UG9pbnQgZ2VvbWV0cnk8L3RleHQ+CjwvZz4KPC9nPgo8L3N2Zz4K",
  "figures/overview/wikidata-geographic-knowledge.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSI2MDYiCiB2aWV3Qm94PSIwLjAwIDAuMDAgNTU3LjAwIDE3My4wMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CjxnIGlkPSJncmFwaDAiIGNsYXNzPSJncmFwaCIgdHJhbnNmb3JtPSJzY2FsZSgxIDEpIHJvdGF0ZSgwKSB0cmFuc2xhdGUoMTQuNCAxNTguODQpIj4KPHRpdGxlPk92ZXJ2aWV3PC90aXRsZT4KPHBvbHlnb24gZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBwb2ludHM9Ii0xNC40LDE0LjQgLTE0LjQsLTE1OC44NCA1NDIuODIsLTE1OC44NCA1NDIuODIsMTQuNCAtMTQuNCwxNC40Ii8+CjwhLS0gbjAmIzQ1OyZndDtuMSAtLT4KPGcgaWQ9ImVkZ2UxIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24xPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0xNTYuNjgsLTEyMC4yMUMxMzMuMTgsLTExNS41OSAxMDUuODQsLTEwNi44NyA4NS45MiwtOTAuNDQgNzMuMDQsLTc5LjgxIDY0LjQxLC02My4xNCA1OSwtNDkuMDkiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iNjEuNDYsLTQ4LjQgNTYuNjEsLTQyLjM4IDU2LjY1LC01MC4xMSA2MS40NiwtNDguNCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9Ijg1LjkyIiB5PSItNzIuMDQiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoFAzMSDCtyBpbnN0YW5jZSBvZsKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O24yIC0tPgo8ZyBpZD0iZWRnZTIiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjI8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTIwNS4zNCwtMTA4LjEzQzIwNS4zNCwtOTMuMzIgMjA1LjM0LC03MS42NCAyMDUuMzQsLTUzLjkyIi8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjIwNy45LC01NC4xIDIwNS4zNCwtNDYuOCAyMDIuNzksLTU0LjEgMjA3LjksLTU0LjEiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyMDUuMzQiIHk9Ii03OC45NCIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgUDEzMSDCtyBhZG1pbmlzdHJhdGl2ZcKgwqA8L3RleHQ+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjQwLjgxIiB5PSItNjUuMTQiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoGxvY2F0aW9uwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjMgLS0+CjxnIGlkPSJlZGdlMyIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMzwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBzdHJva2UtZGFzaGFycmF5PSI1LDIiIGQ9Ik0yNTMuOTYsLTEyMy41QzI4My40NiwtMTIwLjA1IDMyMC4zMiwtMTExLjQxIDM0Ni4zNCwtOTAuNDQgMzU5LjIyLC04MC4wNiAzNjcuNDYsLTYzLjM5IDM3Mi40OCwtNDkuMjciLz4KPHBvbHlnb24gZmlsbD0iIzY5NzQ4MCIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMzc0Ljg1LC01MC4yNiAzNzQuNjcsLTQyLjUzIDM2OS45OSwtNDguNjggMzc0Ljg1LC01MC4yNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjM2Ni42OCIgeT0iLTcyLjA0IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMzZTQ5NTQiPsKgwqBQNjI1IMK3IGNvb3JkaW5hdGUgbG9jYXRpb27CoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAgLS0+CjxnIGlkPSJub2RlMSIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjA8L3RpdGxlPgo8cGF0aCBmaWxsPSIjY2JlM2U5IiBzdHJva2U9IiMzMTVhNjgiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMjQxLjQ1LC0xNDQuNDRDMjQxLjQ1LC0xNDQuNDQgMTY5LjI0LC0xNDQuNDQgMTY5LjI0LC0xNDQuNDQgMTYzLjI0LC0xNDQuNDQgMTU3LjI0LC0xMzguNDQgMTU3LjI0LC0xMzIuNDQgMTU3LjI0LC0xMzIuNDQgMTU3LjI0LC0xMjAuNDQgMTU3LjI0LC0xMjAuNDQgMTU3LjI0LC0xMTQuNDQgMTYzLjI0LC0xMDguNDQgMTY5LjI0LC0xMDguNDQgMTY5LjI0LC0xMDguNDQgMjQxLjQ1LC0xMDguNDQgMjQxLjQ1LC0xMDguNDQgMjQ3LjQ1LC0xMDguNDQgMjUzLjQ1LC0xMTQuNDQgMjUzLjQ1LC0xMjAuNDQgMjUzLjQ1LC0xMjAuNDQgMjUzLjQ1LC0xMzIuNDQgMjUzLjQ1LC0xMzIuNDQgMjUzLjQ1LC0xMzguNDQgMjQ3LjQ1LC0xNDQuNDQgMjQxLjQ1LC0xNDQuNDQiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxNjkuNDgiIHk9Ii0xMjMuMDkiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNjNjNDgiPlBsYWNlIGl0ZW08L3RleHQ+CjwvZz4KPCEtLSBuMSAtLT4KPGcgaWQ9Im5vZGUyIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMTwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik05MC42OSwtNDAuNDJDOTAuNjksLTQwLjQyIDEyLC00MC40MiAxMiwtNDAuNDIgNiwtNDAuNDIgMCwtMzQuNDIgMCwtMjguNDIgMCwtMjguNDIgMCwtMTYuNDIgMCwtMTYuNDIgMCwtMTAuNDIgNiwtNC40MiAxMiwtNC40MiAxMiwtNC40MiA5MC42OSwtNC40MiA5MC42OSwtNC40MiA5Ni42OSwtNC40MiAxMDIuNjksLTEwLjQyIDEwMi42OSwtMTYuNDIgMTAyLjY5LC0xNi40MiAxMDIuNjksLTI4LjQyIDEwMi42OSwtMjguNDIgMTAyLjY5LC0zNC40MiA5Ni42OSwtNDAuNDIgOTAuNjksLTQwLjQyIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTIuMjQiIHk9Ii0xOS4wNyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+UGxhY2UgY2xhc3M8L3RleHQ+CjwvZz4KPCEtLSBuMiAtLT4KPGcgaWQ9Im5vZGUzIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMjwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0yNzIuODgsLTQ0Ljg0QzI3Mi44OCwtNDQuODQgMTM3LjgxLC00NC44NCAxMzcuODEsLTQ0Ljg0IDEzMS44MSwtNDQuODQgMTI1LjgxLC0zOC44NCAxMjUuODEsLTMyLjg0IDEyNS44MSwtMzIuODQgMTI1LjgxLC0xMiAxMjUuODEsLTEyIDEyNS44MSwtNiAxMzEuODEsMCAxMzcuODEsMCAxMzcuODEsMCAyNzIuODgsMCAyNzIuODgsMCAyNzguODgsMCAyODQuODgsLTYgMjg0Ljg4LC0xMiAyODQuODgsLTEyIDI4NC44OCwtMzIuODQgMjg0Ljg4LC0zMi44NCAyODQuODgsLTM4Ljg0IDI3OC44OCwtNDQuODQgMjcyLjg4LC00NC44NCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjEzOC4wNSIgeT0iLTI0Ljg3IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5BZG1pbmlzdHJhdGl2ZSBhcmVhPC90ZXh0Pgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjE5MC40NCIgeT0iLTEwLjM3IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5pdGVtPC90ZXh0Pgo8L2c+CjwhLS0gbjMgLS0+CjxnIGlkPSJub2RlNCIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZjBmMWYzIiBzdHJva2U9IiM3NzgyOGMiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNNDM5LjIsLTQwLjQyQzQzOS4yLC00MC40MiAzMTkuNDksLTQwLjQyIDMxOS40OSwtNDAuNDIgMzEzLjQ5LC00MC40MiAzMDcuNDksLTM0LjQyIDMwNy40OSwtMjguNDIgMzA3LjQ5LC0yOC40MiAzMDcuNDksLTE2LjQyIDMwNy40OSwtMTYuNDIgMzA3LjQ5LC0xMC40MiAzMTMuNDksLTQuNDIgMzE5LjQ5LC00LjQyIDMxOS40OSwtNC40MiA0MzkuMiwtNC40MiA0MzkuMiwtNC40MiA0NDUuMiwtNC40MiA0NTEuMiwtMTAuNDIgNDUxLjIsLTE2LjQyIDQ1MS4yLC0xNi40MiA0NTEuMiwtMjguNDIgNDUxLjIsLTI4LjQyIDQ1MS4yLC0zNC40MiA0NDUuMiwtNDAuNDIgNDM5LjIsLTQwLjQyIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMzE5LjczIiB5PSItMTkuMDciIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMzMjNmNGIiPkdsb2JlIGNvb3JkaW5hdGU8L3RleHQ+CjwvZz4KPC9nPgo8L3N2Zz4K",
  "figures/overview/dbpedia-geographic-knowledge.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSIxMDA5Igogdmlld0JveD0iMC4wMCAwLjAwIDQ1Ni4wMCAyMzYuMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgo8ZyBpZD0iZ3JhcGgwIiBjbGFzcz0iZ3JhcGgiIHRyYW5zZm9ybT0ic2NhbGUoMSAxKSByb3RhdGUoMCkgdHJhbnNsYXRlKDE0LjQgMjIyKSI+Cjx0aXRsZT5PdmVydmlldzwvdGl0bGU+Cjxwb2x5Z29uIGZpbGw9IiNmZmZmZmYiIHN0cm9rZT0ibm9uZSIgcG9pbnRzPSItMTQuNCwxNC40IC0xNC40LC0yMjIgNDQyLjAyLC0yMjIgNDQyLjAyLDE0LjQgLTE0LjQsMTQuNCIvPgo8IS0tIG4wJiM0NTsmZ3Q7bjEgLS0+CjxnIGlkPSJlZGdlMSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzNmNWU2OSIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMTQ4LjA0LC0xNzYuNTVDMTM0LC0xNzEuMzcgMTIwLjU4LC0xNjQuMDIgMTEwLjA3LC0xNTMuNiAxMDMuOTgsLTE0Ny41NiAxMDAuNDEsLTEzOS4xIDk4LjMxLC0xMzAuOTIiLz4KPHBvbHlnb24gZmlsbD0ibm9uZSIgc3Ryb2tlPSIjM2Y1ZTY5IiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMTAwLjg2LC0xMzAuNjEgOTYuOTEsLTEyMy45NiA5NS44NSwtMTMxLjYyIDEwMC44NiwtMTMwLjYxIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTEwLjA3IiB5PSItMTQyLjEiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoHJkZnM6c3ViQ2xhc3NPZsKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O24yIC0tPgo8ZyBpZD0iZWRnZTMiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjI8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTIyNC41MywtMTcxLjI2QzIyMi4yNSwtMTYxLjQyIDIyMS4zNCwtMTQ5LjIyIDIyNi43OCwtMTM5LjggMjI5LjM5LC0xMzUuMjggMjMyLjgzLC0xMzEuMjkgMjM2Ljc1LC0xMjcuNzkiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMjM4LjE5LC0xMjkuOSAyNDIuMzcsLTEyMy4zOSAyMzUuMDQsLTEyNS44NyAyMzguMTksLTEyOS45Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjI2Ljc4IiB5PSItMTQyLjEiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoGRibzpjb3VudHJ5wqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4xJiM0NTsmZ3Q7bjMgLS0+CjxnIGlkPSJlZGdlNCIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjEmIzQ1OyZndDtuMzwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBzdHJva2UtZGFzaGFycmF5PSI1LDIiIGQ9Ik03Ny42NiwtODUuNTFDNzIuNjcsLTgwLjEyIDY3LjQ4LC03My45NiA2My4zNCwtNjcuOCA1OC41MiwtNjAuNjEgNTQuMTksLTUyLjI0IDUwLjYzLC00NC40OCIvPgo8cG9seWdvbiBmaWxsPSIjNjk3NDgwIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSI1My4wNSwtNDMuNjMgNDcuNzcsLTM3Ljk3IDQ4LjM3LC00NS42OCA1My4wNSwtNDMuNjMiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI2My4zNCIgeT0iLTU2LjMiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzNlNDk1NCI+wqDCoGdlbzpsYXTCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjEmIzQ1OyZndDtuNCAtLT4KPGcgaWQ9ImVkZ2U1IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMSYjNDU7Jmd0O240PC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHN0cm9rZS1kYXNoYXJyYXk9IjUsMiIgZD0iTTExMC44NSwtODUuNUMxMTUuNDUsLTgwIDEyMC4zNCwtNzMuOCAxMjQuNDMsLTY3LjggMTI5LjU5LC02MC4yNCAxMzQuNjIsLTUxLjYxIDEzOC45MSwtNDMuNzQiLz4KPHBvbHlnb24gZmlsbD0iIzY5NzQ4MCIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMTQwLjk1LC00NS4zNCAxNDIuMTIsLTM3LjcgMTM2LjQ0LC00Mi45NCAxNDAuOTUsLTQ1LjM0Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTMyLjYiIHk9Ii01Ni4zIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMzZTQ5NTQiPsKgwqBnZW86bG9uZ8KgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMiYjNDU7Jmd0O24wIC0tPgo8ZyBpZD0iZWRnZTIiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4yJiM0NTsmZ3Q7bjA8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzZjVlNjkiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTMwOC42NCwtMTIyLjE5QzMxNy41MSwtMTMxLjYxIDMyNC4zNCwtMTQzLjM4IDMxNy40MywtMTUzLjYgMzE0LjEzLC0xNTguNDkgMzEwLjAxLC0xNjIuNyAzMDUuMzgsLTE2Ni4zMyIvPgo8cG9seWdvbiBmaWxsPSJub25lIiBzdHJva2U9IiMzZjVlNjkiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIzMDQuMjUsLTE2NCAyOTkuNjgsLTE3MC4yNCAzMDcuMTQsLTE2OC4yMSAzMDQuMjUsLTE2NCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjMyMC4yNiIgeT0iLTE0Mi4xIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqByZGZzOnN1YkNsYXNzT2bCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAgLS0+CjxnIGlkPSJub2RlMSIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjA8L3RpdGxlPgo8cGF0aCBmaWxsPSIjY2JlM2U5IiBzdHJva2U9IiMzMTVhNjgiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMzAwLjM2LC0yMDcuNkMzMDAuMzYsLTIwNy42IDE2MC41LC0yMDcuNiAxNjAuNSwtMjA3LjYgMTU0LjUsLTIwNy42IDE0OC41LC0yMDEuNiAxNDguNSwtMTk1LjYgMTQ4LjUsLTE5NS42IDE0OC41LC0xODMuNiAxNDguNSwtMTgzLjYgMTQ4LjUsLTE3Ny42IDE1NC41LC0xNzEuNiAxNjAuNSwtMTcxLjYgMTYwLjUsLTE3MS42IDMwMC4zNiwtMTcxLjYgMzAwLjM2LC0xNzEuNiAzMDYuMzYsLTE3MS42IDMxMi4zNiwtMTc3LjYgMzEyLjM2LC0xODMuNiAzMTIuMzYsLTE4My42IDMxMi4zNiwtMTk1LjYgMzEyLjM2LC0xOTUuNiAzMTIuMzYsLTIwMS42IDMwNi4zNiwtMjA3LjYgMzAwLjM2LC0yMDcuNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjE2MC43NCIgeT0iLTE4Ni4yNSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE2M2M0OCI+ZGJvOlBvcHVsYXRlZFBsYWNlPC90ZXh0Pgo8L2c+CjwhLS0gbjEgLS0+CjxnIGlkPSJub2RlMiIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjE8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMTMwLjMyLC0xMjEuOEMxMzAuMzIsLTEyMS44IDYwLjU1LC0xMjEuOCA2MC41NSwtMTIxLjggNTQuNTUsLTEyMS44IDQ4LjU1LC0xMTUuOCA0OC41NSwtMTA5LjggNDguNTUsLTEwOS44IDQ4LjU1LC05Ny44IDQ4LjU1LC05Ny44IDQ4LjU1LC05MS44IDU0LjU1LC04NS44IDYwLjU1LC04NS44IDYwLjU1LC04NS44IDEzMC4zMiwtODUuOCAxMzAuMzIsLTg1LjggMTM2LjMyLC04NS44IDE0Mi4zMiwtOTEuOCAxNDIuMzIsLTk3LjggMTQyLjMyLC05Ny44IDE0Mi4zMiwtMTA5LjggMTQyLjMyLC0xMDkuOCAxNDIuMzIsLTExNS44IDEzNi4zMiwtMTIxLjggMTMwLjMyLC0xMjEuOCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjYwLjc5IiB5PSItMTAwLjQ1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5kYm86UGxhY2U8L3RleHQ+CjwvZz4KPCEtLSBuMiAtLT4KPGcgaWQ9Im5vZGUzIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMjwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0zMzEuMTYsLTEyMS44QzMzMS4xNiwtMTIxLjggMjQzLjcsLTEyMS44IDI0My43LC0xMjEuOCAyMzcuNywtMTIxLjggMjMxLjcsLTExNS44IDIzMS43LC0xMDkuOCAyMzEuNywtMTA5LjggMjMxLjcsLTk3LjggMjMxLjcsLTk3LjggMjMxLjcsLTkxLjggMjM3LjcsLTg1LjggMjQzLjcsLTg1LjggMjQzLjcsLTg1LjggMzMxLjE2LC04NS44IDMzMS4xNiwtODUuOCAzMzcuMTYsLTg1LjggMzQzLjE2LC05MS44IDM0My4xNiwtOTcuOCAzNDMuMTYsLTk3LjggMzQzLjE2LC0xMDkuOCAzNDMuMTYsLTEwOS44IDM0My4xNiwtMTE1LjggMzM3LjE2LC0xMjEuOCAzMzEuMTYsLTEyMS44Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjQzLjk0IiB5PSItMTAwLjQ1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5kYm86Q291bnRyeTwvdGV4dD4KPC9nPgo8IS0tIG4zIC0tPgo8ZyBpZD0ibm9kZTQiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4zPC90aXRsZT4KPHBhdGggZmlsbD0iI2YwZjFmMyIgc3Ryb2tlPSIjNzc4MjhjIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTY4Ljg3LC0zNkM2OC44NywtMzYgMTIsLTM2IDEyLC0zNiA2LC0zNiAwLC0zMCAwLC0yNCAwLC0yNCAwLC0xMiAwLC0xMiAwLC02IDYsMCAxMiwwIDEyLDAgNjguODcsMCA2OC44NywwIDc0Ljg3LDAgODAuODcsLTYgODAuODcsLTEyIDgwLjg3LC0xMiA4MC44NywtMjQgODAuODcsLTI0IDgwLjg3LC0zMCA3NC44NywtMzYgNjguODcsLTM2Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTIuMjQiIHk9Ii0xNC42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzMyM2Y0YiI+TGF0aXR1ZGU8L3RleHQ+CjwvZz4KPCEtLSBuNCAtLT4KPGcgaWQ9Im5vZGU1IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uNDwvdGl0bGU+CjxwYXRoIGZpbGw9IiNmMGYxZjMiIHN0cm9rZT0iIzc3ODI4YyIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0xODYuNzEsLTM2QzE4Ni43MSwtMzYgMTE2LjE2LC0zNiAxMTYuMTYsLTM2IDExMC4xNiwtMzYgMTA0LjE2LC0zMCAxMDQuMTYsLTI0IDEwNC4xNiwtMjQgMTA0LjE2LC0xMiAxMDQuMTYsLTEyIDEwNC4xNiwtNiAxMTAuMTYsMCAxMTYuMTYsMCAxMTYuMTYsMCAxODYuNzEsMCAxODYuNzEsMCAxOTIuNzEsMCAxOTguNzEsLTYgMTk4LjcxLC0xMiAxOTguNzEsLTEyIDE5OC43MSwtMjQgMTk4LjcxLC0yNCAxOTguNzEsLTMwIDE5Mi43MSwtMzYgMTg2LjcxLC0zNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjExNi40IiB5PSItMTQuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMzMjNmNGIiPkxvbmdpdHVkZTwvdGV4dD4KPC9nPgo8L2c+Cjwvc3ZnPgo=",
  "figures/overview/geonames-linked-data.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSIxNTI5Igogdmlld0JveD0iMC4wMCAwLjAwIDM4NC4wMCAzMDEuMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgo8ZyBpZD0iZ3JhcGgwIiBjbGFzcz0iZ3JhcGgiIHRyYW5zZm9ybT0ic2NhbGUoMSAxKSByb3RhdGUoMCkgdHJhbnNsYXRlKDE0LjQgMjg2LjQpIj4KPHRpdGxlPk92ZXJ2aWV3PC90aXRsZT4KPHBvbHlnb24gZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBwb2ludHM9Ii0xNC40LDE0LjQgLTE0LjQsLTI4Ni40IDM2OS45NSwtMjg2LjQgMzY5Ljk1LDE0LjQgLTE0LjQsMTQuNCIvPgo8IS0tIG4wJiM0NTsmZ3Q7bjAgLS0+CjxnIGlkPSJlZGdlMyIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMDwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMzUuNjMsLTE1NC41NUMzMC41LC0xNjYuMDUgMzcuNTksLTE3NyA1Ni44OSwtMTc3IDcxLjA3LC0xNzcgNzguNjYsLTE3MS4xIDc5LjY2LC0xNjMuNDEiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iODIuMTksLTE2My4wMiA3OC40NSwtMTU2LjI1IDc3LjE1LC0xNjMuODggODIuMTksLTE2My4wMiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjAiIHk9Ii0xNzkuMyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgZ246cGFyZW50RmVhdHVyZcKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O24xIC0tPgo8ZyBpZD0iZWRnZTEiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjE8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTczLjQ2LC0xNTQuMzZDODYuMDEsLTE2OC4xMSAxMDQuNzgsLTE4Ni40NyAxMjQuNTksLTE5OCAxNjQuMjIsLTIyMS4wNiAyMTQuNDMsLTIzNS43NCAyNTEuMzksLTI0NC4yNiIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIyNTAuNjQsLTI0Ni43MSAyNTguMzIsLTI0NS44MiAyNTEuNzYsLTI0MS43MyAyNTAuNjQsLTI0Ni43MSIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjEyNS44OCIgeT0iLTI0MS43MiIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgZ246ZmVhdHVyZUNsYXNzwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjIgLS0+CjxnIGlkPSJlZGdlMiIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMjwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMTA2Ljk4LC0xNTAuMzJDMTEyLjksLTE1MS45NSAxMTguODgsLTE1My41NCAxMjQuNTksLTE1NSAxNjcuNTYsLTE2NS45NCAyMTYuNzcsLTE3Ni44OSAyNTIuNTEsLTE4NC41NiIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIyNTEuOTMsLTE4Ny4wNSAyNTkuNiwtMTg2LjA4IDI1MywtMTgyLjA1IDI1MS45MywtMTg3LjA1Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTI2LjUxIiB5PSItMTgxLjk5IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBnbjpmZWF0dXJlQ29kZcKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O24zIC0tPgo8ZyBpZD0iZWRnZTQiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgc3Ryb2tlLWRhc2hhcnJheT0iNSwyIiBkPSJNMTA3LjA4LC0xMzZDMTQ1LjkzLC0xMzYgMjAwLjMyLC0xMzYgMjQxLjg1LC0xMzYiLz4KPHBvbHlnb24gZmlsbD0iIzY5NzQ4MCIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMjQxLjc1LC0xMzguNTYgMjQ5LjA1LC0xMzYgMjQxLjc1LC0xMzMuNDUgMjQxLjc1LC0xMzguNTYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxNDMuNzgiIHk9Ii0xMzguMyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjM2U0OTU0Ij7CoMKgZ246bmFtZcKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O240IC0tPgo8ZyBpZD0iZWRnZTUiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjQ8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgc3Ryb2tlLWRhc2hhcnJheT0iNSwyIiBkPSJNMTA2Ljk5LC0xMjEuODVDMTEyLjkxLC0xMjAuMjMgMTE4Ljg4LC0xMTguNjUgMTI0LjU5LC0xMTcuMiAxNjguMTUsLTEwNi4xNSAyMTguMDgsLTk0Ljk5IDI1My45MiwtODcuMjQiLz4KPHBvbHlnb24gZmlsbD0iIzY5NzQ4MCIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMjU0LjQzLC04OS43NSAyNjEuMDMsLTg1LjcxIDI1My4zNiwtODQuNzUgMjU0LjQzLC04OS43NSIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjEyOS4zOSIgeT0iLTExOS41IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMzZTQ5NTQiPsKgwqB3Z3M4NF9wb3M6bGF0wqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjUgLS0+CjxnIGlkPSJlZGdlNiIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuNTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBzdHJva2UtZGFzaGFycmF5PSI1LDIiIGQ9Ik03My4xNSwtMTE3LjY2Qzg1LjY2LC0xMDMuNjggMTA0LjU0LC04NC45IDEyNC41OSwtNzMuMiAxNjIuNzIsLTUwLjk2IDIxMC43NywtMzYuNzQgMjQ3LjMsLTI4LjMxIi8+Cjxwb2x5Z29uIGZpbGw9IiM2OTc0ODAiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjI0Ny42MSwtMzAuODYgMjU0LjE3LC0yNi43NyAyNDYuNDksLTI1Ljg3IDI0Ny42MSwtMzAuODYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMjQuNTkiIHk9Ii03NS41IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMzZTQ5NTQiPsKgwqB3Z3M4NF9wb3M6bG9uZ8KgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCAtLT4KPGcgaWQ9Im5vZGUxIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMDwvdGl0bGU+CjxwYXRoIGZpbGw9IiNjYmUzZTkiIHN0cm9rZT0iIzMxNWE2OCIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik05NC41OSwtMTU0Qzk0LjU5LC0xNTQgMTkuMTksLTE1NCAxOS4xOSwtMTU0IDEzLjE5LC0xNTQgNy4xOSwtMTQ4IDcuMTksLTE0MiA3LjE5LC0xNDIgNy4xOSwtMTMwIDcuMTksLTEzMCA3LjE5LC0xMjQgMTMuMTksLTExOCAxOS4xOSwtMTE4IDE5LjE5LC0xMTggOTQuNTksLTExOCA5NC41OSwtMTE4IDEwMC41OSwtMTE4IDEwNi41OSwtMTI0IDEwNi41OSwtMTMwIDEwNi41OSwtMTMwIDEwNi41OSwtMTQyIDEwNi41OSwtMTQyIDEwNi41OSwtMTQ4IDEwMC41OSwtMTU0IDk0LjU5LC0xNTQiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxOS40MyIgeT0iLTEzMi42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE2M2M0OCI+Z246RmVhdHVyZTwvdGV4dD4KPC9nPgo8IS0tIG4xIC0tPgo8ZyBpZD0ibm9kZTIiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4xPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTMzNC4yNywtMjcyQzMzNC4yNywtMjcyIDI3Mi41NSwtMjcyIDI3Mi41NSwtMjcyIDI2Ni41NSwtMjcyIDI2MC41NSwtMjY2IDI2MC41NSwtMjYwIDI2MC41NSwtMjYwIDI2MC41NSwtMjQ4IDI2MC41NSwtMjQ4IDI2MC41NSwtMjQyIDI2Ni41NSwtMjM2IDI3Mi41NSwtMjM2IDI3Mi41NSwtMjM2IDMzNC4yNywtMjM2IDMzNC4yNywtMjM2IDM0MC4yNywtMjM2IDM0Ni4yNywtMjQyIDM0Ni4yNywtMjQ4IDM0Ni4yNywtMjQ4IDM0Ni4yNywtMjYwIDM0Ni4yNywtMjYwIDM0Ni4yNywtMjY2IDM0MC4yNywtMjcyIDMzNC4yNywtMjcyIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjcyLjc5IiB5PSItMjUwLjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5nbjpDbGFzczwvdGV4dD4KPC9nPgo8IS0tIG4yIC0tPgo8ZyBpZD0ibm9kZTMiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4yPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTMzMy4wNSwtMjEzQzMzMy4wNSwtMjEzIDI3My43NywtMjEzIDI3My43NywtMjEzIDI2Ny43NywtMjEzIDI2MS43NywtMjA3IDI2MS43NywtMjAxIDI2MS43NywtMjAxIDI2MS43NywtMTg5IDI2MS43NywtMTg5IDI2MS43NywtMTgzIDI2Ny43NywtMTc3IDI3My43NywtMTc3IDI3My43NywtMTc3IDMzMy4wNSwtMTc3IDMzMy4wNSwtMTc3IDMzOS4wNSwtMTc3IDM0NS4wNSwtMTgzIDM0NS4wNSwtMTg5IDM0NS4wNSwtMTg5IDM0NS4wNSwtMjAxIDM0NS4wNSwtMjAxIDM0NS4wNSwtMjA3IDMzOS4wNSwtMjEzIDMzMy4wNSwtMjEzIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjc0LjAxIiB5PSItMTkxLjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5nbjpDb2RlPC90ZXh0Pgo8L2c+CjwhLS0gbjMgLS0+CjxnIGlkPSJub2RlNCIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZjBmMWYzIiBzdHJva2U9IiM3NzgyOGMiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMzQzLjU1LC0xNTRDMzQzLjU1LC0xNTQgMjYzLjI3LC0xNTQgMjYzLjI3LC0xNTQgMjU3LjI3LC0xNTQgMjUxLjI3LC0xNDggMjUxLjI3LC0xNDIgMjUxLjI3LC0xNDIgMjUxLjI3LC0xMzAgMjUxLjI3LC0xMzAgMjUxLjI3LC0xMjQgMjU3LjI3LC0xMTggMjYzLjI3LC0xMTggMjYzLjI3LC0xMTggMzQzLjU1LC0xMTggMzQzLjU1LC0xMTggMzQ5LjU1LC0xMTggMzU1LjU1LC0xMjQgMzU1LjU1LC0xMzAgMzU1LjU1LC0xMzAgMzU1LjU1LC0xNDIgMzU1LjU1LC0xNDIgMzU1LjU1LC0xNDggMzQ5LjU1LC0xNTQgMzQzLjU1LC0xNTQiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyNjMuNTEiIHk9Ii0xMzIuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMzMjNmNGIiPlBsYWNlIG5hbWU8L3RleHQ+CjwvZz4KPCEtLSBuNCAtLT4KPGcgaWQ9Im5vZGU1IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uNDwvdGl0bGU+CjxwYXRoIGZpbGw9IiNmMGYxZjMiIHN0cm9rZT0iIzc3ODI4YyIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0zMzEuODQsLTk1QzMzMS44NCwtOTUgMjc0Ljk4LC05NSAyNzQuOTgsLTk1IDI2OC45OCwtOTUgMjYyLjk4LC04OSAyNjIuOTgsLTgzIDI2Mi45OCwtODMgMjYyLjk4LC03MSAyNjIuOTgsLTcxIDI2Mi45OCwtNjUgMjY4Ljk4LC01OSAyNzQuOTgsLTU5IDI3NC45OCwtNTkgMzMxLjg0LC01OSAzMzEuODQsLTU5IDMzNy44NCwtNTkgMzQzLjg0LC02NSAzNDMuODQsLTcxIDM0My44NCwtNzEgMzQzLjg0LC04MyAzNDMuODQsLTgzIDM0My44NCwtODkgMzM3Ljg0LC05NSAzMzEuODQsLTk1Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjc1LjIyIiB5PSItNzMuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMzMjNmNGIiPkxhdGl0dWRlPC90ZXh0Pgo8L2c+CjwhLS0gbjUgLS0+CjxnIGlkPSJub2RlNiIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjU8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZjBmMWYzIiBzdHJva2U9IiM3NzgyOGMiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMzM4LjY4LC0zNkMzMzguNjgsLTM2IDI2OC4xNCwtMzYgMjY4LjE0LC0zNiAyNjIuMTQsLTM2IDI1Ni4xNCwtMzAgMjU2LjE0LC0yNCAyNTYuMTQsLTI0IDI1Ni4xNCwtMTIgMjU2LjE0LC0xMiAyNTYuMTQsLTYgMjYyLjE0LDAgMjY4LjE0LDAgMjY4LjE0LDAgMzM4LjY4LDAgMzM4LjY4LDAgMzQ0LjY4LDAgMzUwLjY4LC02IDM1MC42OCwtMTIgMzUwLjY4LC0xMiAzNTAuNjgsLTI0IDM1MC42OCwtMjQgMzUwLjY4LC0zMCAzNDQuNjgsLTM2IDMzOC42OCwtMzYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyNjguMzgiIHk9Ii0xNC42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzMyM2Y0YiI+TG9uZ2l0dWRlPC90ZXh0Pgo8L2c+CjwvZz4KPC9zdmc+Cg==",
  "figures/overview/tourism-kg-for-interpretable-recommendation.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSI4NTIiCiB2aWV3Qm94PSIwLjAwIDAuMDAgMzY0LjAwIDE1OS4wMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CjxnIGlkPSJncmFwaDAiIGNsYXNzPSJncmFwaCIgdHJhbnNmb3JtPSJzY2FsZSgxIDEpIHJvdGF0ZSgwKSB0cmFuc2xhdGUoMTQuNCAxNDUuMDQpIj4KPHRpdGxlPk92ZXJ2aWV3PC90aXRsZT4KPHBvbHlnb24gZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBwb2ludHM9Ii0xNC40LDE0LjQgLTE0LjQsLTE0NS4wNCAzNDkuOTUsLTE0NS4wNCAzNDkuOTUsMTQuNCAtMTQuNCwxNC40Ii8+CjwhLS0gbjAmIzQ1OyZndDtuMCAtLT4KPGcgaWQ9ImVkZ2UyIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24wPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0xNzYuNzYsLTEyMC42M0MxODkuNjQsLTEyMC4yNSAxOTkuNDgsLTExNy41OCAxOTkuNDgsLTExMi42NCAxOTkuNDgsLTEwOC45MyAxOTMuOTQsLTEwNi41MSAxODUuNzQsLTEwNS4zNiIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIxODUuOTYsLTEwMi44MiAxNzguNDgsLTEwNC43OCAxODUuNTUsLTEwNy45MSAxODUuOTYsLTEwMi44MiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjE5OS40OCIgeT0iLTExNC45NCIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgbmVhcl9ieSwgY29vcGVyYXRlLMKgwqA8L3RleHQ+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjI4LjU3IiB5PSItMTAxLjE0IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBjb21wZXRlwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjEgLS0+CjxnIGlkPSJlZGdlMSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMTA5LjU2LC05NC4yQzEwMi45OSwtODguNiA5NS42OSwtODIuMzYgODkuMDEsLTc2LjY0IDc3LjYxLC02Ni44OCA2NS4wMywtNTYuMDkgNTQuMjEsLTQ2LjgiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iNTUuODksLTQ0Ljg3IDQ4LjY5LC00Mi4wNiA1Mi41NiwtNDguNzUgNTUuODksLTQ0Ljg3Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iODkuMDEiIHk9Ii02NS4xNCIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgbG9jYXRlZF9pbsKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O24yIC0tPgo8ZyBpZD0iZWRnZTQiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjI8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTE1MC4xNSwtOTQuMjFDMTY0LjM4LC04MS45MSAxODMuNzMsLTY1LjE3IDIwMC4wNCwtNTEuMDYiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMjAxLjY3LC01My4wMyAyMDUuNTIsLTQ2LjMyIDE5OC4zMywtNDkuMTYgMjAxLjY3LC01My4wMyIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjE4NC4wNiIgeT0iLTY1LjE0IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBoYXMgZnVuY3Rpb25hbCBzZW1hbnRpY3PCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjEmIzQ1OyZndDtuMSAtLT4KPGcgaWQ9ImVkZ2UzIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMSYjNDU7Jmd0O24xPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik01NC41MSwtMzEuMTdDNjYuNiwtMzEuOTUgNzcsLTI5LjAzIDc3LC0yMi40MiA3NywtMTcuNDYgNzEuMTUsLTE0LjU4IDYzLjEzLC0xMy43OCIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSI2My41NywtMTEuMjMgNTYuMjQsLTEzLjY5IDYzLjUsLTE2LjM0IDYzLjU3LC0xMS4yMyIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9Ijc3IiB5PSItMTcuODIiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoGFkam9pbnTCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAgLS0+CjxnIGlkPSJub2RlMSIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjA8L3RpdGxlPgo8cGF0aCBmaWxsPSIjY2JlM2U5IiBzdHJva2U9IiMzMTVhNjgiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMTY0LjQ4LC0xMzAuNjRDMTY0LjQ4LC0xMzAuNjQgOTUuNTIsLTEzMC42NCA5NS41MiwtMTMwLjY0IDg5LjUyLC0xMzAuNjQgODMuNTIsLTEyNC42NCA4My41MiwtMTE4LjY0IDgzLjUyLC0xMTguNjQgODMuNTIsLTEwNi42NCA4My41MiwtMTA2LjY0IDgzLjUyLC0xMDAuNjQgODkuNTIsLTk0LjY0IDk1LjUyLC05NC42NCA5NS41MiwtOTQuNjQgMTY0LjQ4LC05NC42NCAxNjQuNDgsLTk0LjY0IDE3MC40OCwtOTQuNjQgMTc2LjQ4LC0xMDAuNjQgMTc2LjQ4LC0xMDYuNjQgMTc2LjQ4LC0xMDYuNjQgMTc2LjQ4LC0xMTguNjQgMTc2LjQ4LC0xMTguNjQgMTc2LjQ4LC0xMjQuNjQgMTcwLjQ4LC0xMzAuNjQgMTY0LjQ4LC0xMzAuNjQiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI5NS43NiIgeT0iLTEwOS4yOSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE2M2M0OCI+QXR0cmFjdGlvbjwvdGV4dD4KPC9nPgo8IS0tIG4xIC0tPgo8ZyBpZD0ibm9kZTIiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4xPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTQyLC00MC40MkM0MiwtNDAuNDIgMTIsLTQwLjQyIDEyLC00MC40MiA2LC00MC40MiAwLC0zNC40MiAwLC0yOC40MiAwLC0yOC40MiAwLC0xNi40MiAwLC0xNi40MiAwLC0xMC40MiA2LC00LjQyIDEyLC00LjQyIDEyLC00LjQyIDQyLC00LjQyIDQyLC00LjQyIDQ4LC00LjQyIDU0LC0xMC40MiA1NCwtMTYuNDIgNTQsLTE2LjQyIDU0LC0yOC40MiA1NCwtMjguNDIgNTQsLTM0LjQyIDQ4LC00MC40MiA0MiwtNDAuNDIiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMy4zIiB5PSItMTkuMDciIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPkNpdHk8L3RleHQ+CjwvZz4KPCEtLSBuMiAtLT4KPGcgaWQ9Im5vZGUzIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMjwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0yOTcuNTEsLTQ0Ljg0QzI5Ny41MSwtNDQuODQgMTY2LjQ5LC00NC44NCAxNjYuNDksLTQ0Ljg0IDE2MC40OSwtNDQuODQgMTU0LjQ5LC0zOC44NCAxNTQuNDksLTMyLjg0IDE1NC40OSwtMzIuODQgMTU0LjQ5LC0xMiAxNTQuNDksLTEyIDE1NC40OSwtNiAxNjAuNDksMCAxNjYuNDksMCAxNjYuNDksMCAyOTcuNTEsMCAyOTcuNTEsMCAzMDMuNTEsMCAzMDkuNTEsLTYgMzA5LjUxLC0xMiAzMDkuNTEsLTEyIDMwOS41MSwtMzIuODQgMzA5LjUxLC0zMi44NCAzMDkuNTEsLTM4Ljg0IDMwMy41MSwtNDQuODQgMjk3LjUxLC00NC44NCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjE2Ni43MyIgeT0iLTI0Ljg3IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5Ub3VyaXNtIHJlc291cmNlIC88L3RleHQ+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTg0Ljg1IiB5PSItMTAuMzciIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPmNoYXJhY3RlcmlzdGljPC90ZXh0Pgo8L2c+CjwvZz4KPC9zdmc+Cg==",
  "figures/overview/tourism-spatial-competitive-intelligence.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSI0NDMiCiB2aWV3Qm94PSIwLjAwIDAuMDAgNzAwLjAwIDE1OS4wMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CjxnIGlkPSJncmFwaDAiIGNsYXNzPSJncmFwaCIgdHJhbnNmb3JtPSJzY2FsZSgxIDEpIHJvdGF0ZSgwKSB0cmFuc2xhdGUoMTQuNCAxNDUuMDQpIj4KPHRpdGxlPk92ZXJ2aWV3PC90aXRsZT4KPHBvbHlnb24gZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBwb2ludHM9Ii0xNC40LDE0LjQgLTE0LjQsLTE0NS4wNCA2ODYsLTE0NS4wNCA2ODYsMTQuNCAtMTQuNCwxNC40Ii8+CjwhLS0gbjAmIzQ1OyZndDtuMCAtLT4KPGcgaWQ9ImVkZ2UxIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24wPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0zMDMuNDQsLTEyMC42M0MzMTYuMzEsLTEyMC4yNSAzMjYuMTUsLTExNy41OCAzMjYuMTUsLTExMi42NCAzMjYuMTUsLTEwOC45MyAzMjAuNjIsLTEwNi41MSAzMTIuNDIsLTEwNS4zNiIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIzMTIuNjQsLTEwMi44MiAzMDUuMTYsLTEwNC43OCAzMTIuMjMsLTEwNy45MSAzMTIuNjQsLTEwMi44MiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjMyNi4xNSIgeT0iLTExNC45NCIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgcmVsQiDCtyB0b3VyaXN0IHZpc2l0YXRpb27CoMKgPC90ZXh0Pgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjM2MS4zIiB5PSItMTAxLjE0IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBpbnRlbnNpdHnCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAmIzQ1OyZndDtuMSAtLT4KPGcgaWQ9ImVkZ2UyIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24xPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHN0cm9rZS1kYXNoYXJyYXk9IjUsMiIgZD0iTTIwOS43NiwtMTA3LjI5QzE4MS40NCwtMTAyLjkyIDE0NS42MiwtOTQuMTYgMTE4LjEsLTc2LjY0IDEwOC4zNCwtNzAuNDIgOTkuNzMsLTYxLjI3IDkyLjgyLC01Mi4zIi8+Cjxwb2x5Z29uIGZpbGw9IiM2OTc0ODAiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9Ijk1LjAzLC01MSA4OC42NiwtNDYuNiA5MC45LC01NC4wMSA5NS4wMywtNTEiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMTguMSIgeT0iLTY1LjE0IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMzZTQ5NTQiPsKgwqByZWxHIMK3IHNwYXRpYWwgY29udGV4dMKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O24yIC0tPgo8ZyBpZD0iZWRnZTMiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjI8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgc3Ryb2tlLWRhc2hhcnJheT0iNSwyIiBkPSJNMjU2LjY4LC05NC4yMUMyNTYuNjgsLTgyLjc5IDI1Ni42OCwtNjcuNTQgMjU2LjY4LC01NC4xMiIvPgo8cG9seWdvbiBmaWxsPSIjNjk3NDgwIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIyNTkuMjMsLTU0LjIyIDI1Ni42OCwtNDYuOTIgMjU0LjEyLC01NC4yMiAyNTkuMjMsLTU0LjIyIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjU2LjY4IiB5PSItNjUuMTQiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzNlNDk1NCI+wqDCoHJlbEcgwrcgc3BhdGlhbCBjb250ZXh0wqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjMgLS0+CjxnIGlkPSJlZGdlNCIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMzwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMzAzLjU0LC0xMDguODhDMzMyLjA3LC0xMDUuMSAzNjcuODYsLTk2LjQyIDM5My42OCwtNzYuNjQgNDAxLjQ2LC03MC42OCA0MDcuNTQsLTYyLjA4IDQxMi4xMiwtNTMuNTMiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iNDE0LjQxLC01NC42NiA0MTUuMzEsLTQ2Ljk4IDQwOS44MiwtNTIuNDIgNDE0LjQxLC01NC42NiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjQwNi4wNSIgeT0iLTY1LjE0IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBkZXNjcmliZWQgYnnCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjMmIzQ1OyZndDtuMyAtLT4KPGcgaWQ9ImVkZ2U1IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMyYjNDU7Jmd0O24zPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik00ODMuNjcsLTMxLjAzQzQ5Ni42NiwtMzAuMTkgNTA2LjA3LC0yNy4zMiA1MDYuMDcsLTIyLjQyIDUwNi4wNywtMTguNzEgNTAwLjY2LC0xNi4xNiA0OTIuMzksLTE0Ljc4Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjQ5Mi45MiwtMTIuMjcgNDg1LjM4LC0xNCA0OTIuMzYsLTE3LjM1IDQ5Mi45MiwtMTIuMjciLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI1MDYuMDciIHk9Ii0xNy44MiIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgcmVsUyDCtyBoeXBlcm55beKAk2h5cG9ueW3CoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAgLS0+CjxnIGlkPSJub2RlMSIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjA8L3RpdGxlPgo8cGF0aCBmaWxsPSIjY2JlM2U5IiBzdHJva2U9IiMzMTVhNjgiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMjkxLjE1LC0xMzAuNjRDMjkxLjE1LC0xMzAuNjQgMjIyLjIsLTEzMC42NCAyMjIuMiwtMTMwLjY0IDIxNi4yLC0xMzAuNjQgMjEwLjIsLTEyNC42NCAyMTAuMiwtMTE4LjY0IDIxMC4yLC0xMTguNjQgMjEwLjIsLTEwNi42NCAyMTAuMiwtMTA2LjY0IDIxMC4yLC0xMDAuNjQgMjE2LjIsLTk0LjY0IDIyMi4yLC05NC42NCAyMjIuMiwtOTQuNjQgMjkxLjE1LC05NC42NCAyOTEuMTUsLTk0LjY0IDI5Ny4xNSwtOTQuNjQgMzAzLjE1LC0xMDAuNjQgMzAzLjE1LC0xMDYuNjQgMzAzLjE1LC0xMDYuNjQgMzAzLjE1LC0xMTguNjQgMzAzLjE1LC0xMTguNjQgMzAzLjE1LC0xMjQuNjQgMjk3LjE1LC0xMzAuNjQgMjkxLjE1LC0xMzAuNjQiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyMjIuNDQiIHk9Ii0xMDkuMjkiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNjNjNDgiPkF0dHJhY3Rpb248L3RleHQ+CjwvZz4KPCEtLSBuMSAtLT4KPGcgaWQ9Im5vZGUyIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMTwvdGl0bGU+CjxwYXRoIGZpbGw9IiNmMGYxZjMiIHN0cm9rZT0iIzc3ODI4YyIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0xMzcuMzYsLTQ0Ljg0QzEzNy4zNiwtNDQuODQgMTIsLTQ0Ljg0IDEyLC00NC44NCA2LC00NC44NCAwLC0zOC44NCAwLC0zMi44NCAwLC0zMi44NCAwLC0xMiAwLC0xMiAwLC02IDYsMCAxMiwwIDEyLDAgMTM3LjM2LDAgMTM3LjM2LDAgMTQzLjM2LDAgMTQ5LjM2LC02IDE0OS4zNiwtMTIgMTQ5LjM2LC0xMiAxNDkuMzYsLTMyLjg0IDE0OS4zNiwtMzIuODQgMTQ5LjM2LC0zOC44NCAxNDMuMzYsLTQ0Ljg0IDEzNy4zNiwtNDQuODQiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMi4yNCIgeT0iLTI0Ljg3IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMzIzZjRiIj5Ub3VyaXN0IGRlbnNpdHkgYnk8L3RleHQ+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNTIuOTIiIHk9Ii0xMC4zNyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzMyM2Y0YiI+c2VjdG9yPC90ZXh0Pgo8L2c+CjwhLS0gbjIgLS0+CjxnIGlkPSJub2RlMyIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjI8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZjBmMWYzIiBzdHJva2U9IiM3NzgyOGMiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMzI5LjAzLC00NC44NEMzMjkuMDMsLTQ0Ljg0IDE4NC4zMywtNDQuODQgMTg0LjMzLC00NC44NCAxNzguMzMsLTQ0Ljg0IDE3Mi4zMywtMzguODQgMTcyLjMzLC0zMi44NCAxNzIuMzMsLTMyLjg0IDE3Mi4zMywtMTIgMTcyLjMzLC0xMiAxNzIuMzMsLTYgMTc4LjMzLDAgMTg0LjMzLDAgMTg0LjMzLDAgMzI5LjAzLDAgMzI5LjAzLDAgMzM1LjAzLDAgMzQxLjAzLC02IDM0MS4wMywtMTIgMzQxLjAzLC0xMiAzNDEuMDMsLTMyLjg0IDM0MS4wMywtMzIuODQgMzQxLjAzLC0zOC44NCAzMzUuMDMsLTQ0Ljg0IDMyOS4wMywtNDQuODQiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxODQuNTciIHk9Ii0yNC44NyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzMyM2Y0YiI+QXR0cmFjdGlvbiBkZW5zaXR5IGJ5PC90ZXh0Pgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjIzNC45MiIgeT0iLTEwLjM3IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMzIzZjRiIj5zZWN0b3I8L3RleHQ+CjwvZz4KPCEtLSBuMyAtLT4KPGcgaWQ9Im5vZGU0IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMzwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik00NzEuMDcsLTQ0Ljg0QzQ3MS4wNywtNDQuODQgMzc2LjI5LC00NC44NCAzNzYuMjksLTQ0Ljg0IDM3MC4yOSwtNDQuODQgMzY0LjI5LC0zOC44NCAzNjQuMjksLTMyLjg0IDM2NC4yOSwtMzIuODQgMzY0LjI5LC0xMiAzNjQuMjksLTEyIDM2NC4yOSwtNiAzNzAuMjksMCAzNzYuMjksMCAzNzYuMjksMCA0NzEuMDcsMCA0NzEuMDcsMCA0NzcuMDcsMCA0ODMuMDcsLTYgNDgzLjA3LC0xMiA0ODMuMDcsLTEyIDQ4My4wNywtMzIuODQgNDgzLjA3LC0zMi44NCA0ODMuMDcsLTM4Ljg0IDQ3Ny4wNywtNDQuODQgNDcxLjA3LC00NC44NCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjM4Ny4wMyIgeT0iLTI0Ljg3IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5GdW5jdGlvbmFsPC90ZXh0Pgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjM3Ni41MyIgeT0iLTEwLjM3IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5jaGFyYWN0ZXJpc3RpYzwvdGV4dD4KPC9nPgo8L2c+Cjwvc3ZnPgo=",
  "figures/overview/uukg.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSI0MjMiCiB2aWV3Qm94PSIwLjAwIDAuMDAgNjk2LjAwIDE1MS4wMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CjxnIGlkPSJncmFwaDAiIGNsYXNzPSJncmFwaCIgdHJhbnNmb3JtPSJzY2FsZSgxIDEpIHJvdGF0ZSgwKSB0cmFuc2xhdGUoMTQuNCAxMzYuMikiPgo8dGl0bGU+T3ZlcnZpZXc8L3RpdGxlPgo8cG9seWdvbiBmaWxsPSIjZmZmZmZmIiBzdHJva2U9Im5vbmUiIHBvaW50cz0iLTE0LjQsMTQuNCAtMTQuNCwtMTM2LjIgNjgxLjcxLC0xMzYuMiA2ODEuNzEsMTQuNCAtMTQuNCwxNC40Ii8+CjwhLS0gbjAmIzQ1OyZndDtuMSAtLT4KPGcgaWQ9ImVkZ2UxIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24xPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0yNDcuODMsLTk4LjY0QzI3Ny4xOSwtOTMuNiAzMjQuODEsLTgzLjc0IDM2My40NCwtNjcuOCAzNzQuNDIsLTYzLjI3IDM3NS43NSwtNTkuNDEgMzg2LjMyLC01NCA0MDAuNzQsLTQ2LjYzIDQxNy4wNywtMzkuNDQgNDMxLjM1LC0zMy41MiIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSI0MzIuMSwtMzUuOTcgNDM3Ljg5LC0zMC44NCA0MzAuMTcsLTMxLjI0IDQzMi4xLC0zNS45NyIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjM4Ni4zMiIgeT0iLTU2LjMiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoFBPSSBMb2NhdGVzIGF0IEFyZWHCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAmIzQ1OyZndDtuMiAtLT4KPGcgaWQ9ImVkZ2UyIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24yPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0xOTMuMDksLTEwMy40OUMxNTkuNTksLTEwMi45MyAxMDIuNzYsLTk3LjIyIDY1Ljg2LC02Ny44IDU4LjQ3LC02MS45MSA1My4yOCwtNTMuMTMgNDkuNjksLTQ0LjYzIi8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjUyLjE1LC00My45MSA0Ny4yMiwtMzcuOTYgNDcuMzYsLTQ1LjY5IDUyLjE1LC00My45MSIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjY1Ljg2IiB5PSItNTYuMyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgUE9JIEJlbG9uZ3MgdG8gQm9yb3VnaMKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O24zIC0tPgo8ZyBpZD0iZWRnZTMiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTIyMC40NCwtODUuNDRDMjIwLjQ0LC03My44NiAyMjAuNDQsLTU4LjQzIDIyMC40NCwtNDUuMzYiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMjIzLC00NS4zNyAyMjAuNDQsLTM4LjA3IDIxNy44OSwtNDUuMzcgMjIzLC00NS4zNyIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjIyMC40NCIgeT0iLTU2LjMiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoFBPSSBIYXMgUE9JIENhdGVnb3J5wqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4xJiM0NTsmZ3Q7bjEgLS0+CjxnIGlkPSJlZGdlNSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjEmIzQ1OyZndDtuMTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNNDk3LjIyLC0yNS45NkM1MDkuNDEsLTI2LjU2IDUxOS44LC0yMy45MSA1MTkuOCwtMTggNTE5LjgsLTEzLjU3IDUxMy45NiwtMTAuOTcgNTA1Ljg5LC0xMC4yIi8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjUwNi4yOSwtNy42NSA0OTguOTUsLTEwLjA3IDUwNi4yLC0xMi43NiA1MDYuMjksLTcuNjUiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI1MTkuOCIgeT0iLTEzLjQiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoEFyZWEgTmVhcmJ5IEFyZWHCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjQmIzQ1OyZndDtuMSAtLT4KPGcgaWQ9ImVkZ2U0IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uNCYjNDU7Jmd0O24xPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik01NDAuMjIsLTg1LjI1QzUzNS41NiwtNzUuMzQgNTI4LjgxLC02My4xNCA1MjAuNDQsLTU0IDUxNS43OSwtNDguOTIgNTEwLjI2LC00NC4yMiA1MDQuNTcsLTQwLjAxIi8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjUwNi4xOSwtMzguMDMgNDk4Ljc1LC0zNS45NCA1MDMuMjcsLTQyLjIyIDUwNi4xOSwtMzguMDMiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI1MzAuNTEiIHk9Ii01Ni4zIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBSb2FkIExvY2F0ZXMgYXQgQXJlYcKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCAtLT4KPGcgaWQ9Im5vZGUxIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMDwvdGl0bGU+CjxwYXRoIGZpbGw9IiNjYmUzZTkiIHN0cm9rZT0iIzMxNWE2OCIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0yMzUuNDQsLTEyMS44QzIzNS40NCwtMTIxLjggMjA1LjQ0LC0xMjEuOCAyMDUuNDQsLTEyMS44IDE5OS40NCwtMTIxLjggMTkzLjQ0LC0xMTUuOCAxOTMuNDQsLTEwOS44IDE5My40NCwtMTA5LjggMTkzLjQ0LC05Ny44IDE5My40NCwtOTcuOCAxOTMuNDQsLTkxLjggMTk5LjQ0LC04NS44IDIwNS40NCwtODUuOCAyMDUuNDQsLTg1LjggMjM1LjQ0LC04NS44IDIzNS40NCwtODUuOCAyNDEuNDQsLTg1LjggMjQ3LjQ0LC05MS44IDI0Ny40NCwtOTcuOCAyNDcuNDQsLTk3LjggMjQ3LjQ0LC0xMDkuOCAyNDcuNDQsLTEwOS44IDI0Ny40NCwtMTE1LjggMjQxLjQ0LC0xMjEuOCAyMzUuNDQsLTEyMS44Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjA3Ljk1IiB5PSItMTAwLjQ1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTYzYzQ4Ij5QT0k8L3RleHQ+CjwvZz4KPCEtLSBuMSAtLT4KPGcgaWQ9Im5vZGUyIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMTwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik00ODQuOCwtMzZDNDg0LjgsLTM2IDQ1Mi4wOCwtMzYgNDUyLjA4LC0zNiA0NDYuMDgsLTM2IDQ0MC4wOCwtMzAgNDQwLjA4LC0yNCA0NDAuMDgsLTI0IDQ0MC4wOCwtMTIgNDQwLjA4LC0xMiA0NDAuMDgsLTYgNDQ2LjA4LDAgNDUyLjA4LDAgNDUyLjA4LDAgNDg0LjgsMCA0ODQuOCwwIDQ5MC44LDAgNDk2LjgsLTYgNDk2LjgsLTEyIDQ5Ni44LC0xMiA0OTYuOCwtMjQgNDk2LjgsLTI0IDQ5Ni44LC0zMCA0OTAuOCwtMzYgNDg0LjgsLTM2Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNDUyLjMyIiB5PSItMTQuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPkFyZWE8L3RleHQ+CjwvZz4KPCEtLSBuMiAtLT4KPGcgaWQ9Im5vZGUzIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMjwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik03Mi44OCwtMzZDNzIuODgsLTM2IDEyLC0zNiAxMiwtMzYgNiwtMzYgMCwtMzAgMCwtMjQgMCwtMjQgMCwtMTIgMCwtMTIgMCwtNiA2LDAgMTIsMCAxMiwwIDcyLjg4LDAgNzIuODgsMCA3OC44OCwwIDg0Ljg4LC02IDg0Ljg4LC0xMiA4NC44OCwtMTIgODQuODgsLTI0IDg0Ljg4LC0yNCA4NC44OCwtMzAgNzguODgsLTM2IDcyLjg4LC0zNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjEyLjI0IiB5PSItMTQuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPkJvcm91Z2g8L3RleHQ+CjwvZz4KPCEtLSBuMyAtLT4KPGcgaWQ9Im5vZGU0IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMzwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0yNjUuNCwtMzZDMjY1LjQsLTM2IDE3NS40OCwtMzYgMTc1LjQ4LC0zNiAxNjkuNDgsLTM2IDE2My40OCwtMzAgMTYzLjQ4LC0yNCAxNjMuNDgsLTI0IDE2My40OCwtMTIgMTYzLjQ4LC0xMiAxNjMuNDgsLTYgMTY5LjQ4LDAgMTc1LjQ4LDAgMTc1LjQ4LDAgMjY1LjQsMCAyNjUuNCwwIDI3MS40LDAgMjc3LjQsLTYgMjc3LjQsLTEyIDI3Ny40LC0xMiAyNzcuNCwtMjQgMjc3LjQsLTI0IDI3Ny40LC0zMCAyNzEuNCwtMzYgMjY1LjQsLTM2Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTc1LjcyIiB5PSItMTQuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPlBPSSBjYXRlZ29yeTwvdGV4dD4KPC9nPgo8IS0tIG40IC0tPgo8ZyBpZD0ibm9kZTUiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm40PC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTU2NS44MSwtMTIxLjhDNTY1LjgxLC0xMjEuOCA1MjkuMDgsLTEyMS44IDUyOS4wOCwtMTIxLjggNTIzLjA4LC0xMjEuOCA1MTcuMDgsLTExNS44IDUxNy4wOCwtMTA5LjggNTE3LjA4LC0xMDkuOCA1MTcuMDgsLTk3LjggNTE3LjA4LC05Ny44IDUxNy4wOCwtOTEuOCA1MjMuMDgsLTg1LjggNTI5LjA4LC04NS44IDUyOS4wOCwtODUuOCA1NjUuODEsLTg1LjggNTY1LjgxLC04NS44IDU3MS44MSwtODUuOCA1NzcuODEsLTkxLjggNTc3LjgxLC05Ny44IDU3Ny44MSwtOTcuOCA1NzcuODEsLTEwOS44IDU3Ny44MSwtMTA5LjggNTc3LjgxLC0xMTUuOCA1NzEuODEsLTEyMS44IDU2NS44MSwtMTIxLjgiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI1MjkuMzIiIHk9Ii0xMDAuNDUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPlJvYWQ8L3RleHQ+CjwvZz4KPC9nPgo8L3N2Zz4K",
  "figures/overview/maritime-element-knowledge-graph.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSI4NDEiCiB2aWV3Qm94PSIwLjAwIDAuMDAgNTQ3LjAwIDIzNi4wMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CjxnIGlkPSJncmFwaDAiIGNsYXNzPSJncmFwaCIgdHJhbnNmb3JtPSJzY2FsZSgxIDEpIHJvdGF0ZSgwKSB0cmFuc2xhdGUoMTQuNCAyMjIpIj4KPHRpdGxlPk92ZXJ2aWV3PC90aXRsZT4KPHBvbHlnb24gZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBwb2ludHM9Ii0xNC40LDE0LjQgLTE0LjQsLTIyMiA1MzIuNzcsLTIyMiA1MzIuNzcsMTQuNCAtMTQuNCwxNC40Ii8+CjwhLS0gbjAmIzQ1OyZndDtuMSAtLT4KPGcgaWQ9ImVkZ2UxIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24xPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0yODcuMzUsLTE4NC4xN0MyNjEuNzUsLTE3OS42NiAyMjcuMzUsLTE3MC43NyAyMDEuNDUsLTE1My42IDE5MS45NSwtMTQ3LjMgMTgzLjYyLC0xMzcuOTkgMTc3LjA5LC0xMjkuMTkiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMTc5LjMyLC0xMjcuOTEgMTczLjA0LC0xMjMuNCAxNzUuMTQsLTEzMC44NSAxNzkuMzIsLTEyNy45MSIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjIwMS40NSIgeT0iLTE0Mi4xIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBNb29yIGF0wqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjIgLS0+CjxnIGlkPSJlZGdlMiIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMjwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMjkzLjk4LC0xNzEuMjZDMjg3LjY0LC0xNjYuMjcgMjgxLjU1LC0xNjAuMzMgMjc3LjIyLC0xNTMuNiAyNzIuODksLTE0Ni44OCAyNzAuMjIsLTEzOC42OCAyNjguNTgsLTEzMC45NCIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIyNzEuMTIsLTEzMC42NSAyNjcuMzgsLTEyMy44OCAyNjYuMDksLTEzMS41MSAyNzEuMTIsLTEzMC42NSIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjI3Ny4yMiIgeT0iLTE0Mi4xIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBBbmNob3IgYXTCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAmIzQ1OyZndDtuMyAtLT4KPGcgaWQ9ImVkZ2UzIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24zPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0zMzguOTksLTE3MS4zNkMzNDMuNzQsLTE2NS44NyAzNDguOCwtMTU5LjY1IDM1MywtMTUzLjYgMzU4LjIyLC0xNDYuMDggMzYzLjI2LC0xMzcuNDcgMzY3LjU1LC0xMjkuNTkiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMzY5LjU5LC0xMzEuMTkgMzcwLjc2LC0xMjMuNTQgMzY1LjA4LC0xMjguOCAzNjkuNTksLTEzMS4xOSIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjM2MS4yNCIgeT0iLTE0Mi4xIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBTYWlswqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjQgLS0+CjxnIGlkPSJlZGdlNCIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuNDwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBzdHJva2UtZGFzaGFycmF5PSI1LDIiIGQ9Ik0zNTguNywtMTc2LjkyQzM3NS4xMSwtMTcwLjkyIDM5NC41NCwtMTYyLjkxIDQxMSwtMTUzLjYgNDIzLjg3LC0xNDYuMzIgNDM3LjAzLC0xMzYuNzIgNDQ4LjA1LC0xMjcuOTYiLz4KPHBvbHlnb24gZmlsbD0iIzY5NzQ4MCIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iNDQ5LjU2LC0xMzAuMDMgNDUzLjYyLC0xMjMuNDUgNDQ2LjM0LC0xMjYuMDYgNDQ5LjU2LC0xMzAuMDMiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI0MzEuNDMiIHk9Ii0xNDIuMSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjM2U0OTU0Ij7CoMKgaWRlbnRpZmllZCBiecKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMSYjNDU7Jmd0O241IC0tPgo8ZyBpZD0iZWRnZTUiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4xJiM0NTsmZ3Q7bjU8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTEzMC4yNSwtOTkuNzRDMTA1Ljg2LC05NS45MSA3Mi42NiwtODcuMjYgNTAuMjUsLTY3LjggNDMuMzEsLTYxLjc3IDM4LjI3LC01My4yMSAzNC43LC00NC45NCIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIzNy4xLC00NC4wNiAzMi4xMSwtMzguMTUgMzIuMzMsLTQ1Ljg4IDM3LjEsLTQ0LjA2Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNTAuMjUiIHk9Ii01Ni4zIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBQb3J0X1N1YmplY3Rpb27CoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjEmIzQ1OyZndDtuNiAtLT4KPGcgaWQ9ImVkZ2U2IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMSYjNDU7Jmd0O242PC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0xNjIsLTg1LjQ0QzE2MiwtNzMuODYgMTYyLC01OC40MyAxNjIsLTQ1LjM2Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjE2NC41NiwtNDUuMzcgMTYyLC0zOC4wNyAxNTkuNDUsLTQ1LjM3IDE2NC41NiwtNDUuMzciLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxNjIiIHk9Ii01Ni4zIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBVc2FnZcKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMSYjNDU7Jmd0O243IC0tPgo8ZyBpZD0iZWRnZTciIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4xJiM0NTsmZ3Q7bjc8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTE5My42NiwtODcuMDlDMjA0LjIyLC04MS40NCAyMTUuODYsLTc0Ljc0IDIyNiwtNjcuOCAyMzcuMjEsLTYwLjEzIDI0OC44LC01MC43MiAyNTguNjUsLTQyLjIxIi8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjI2MC4wNywtNDQuMzcgMjYzLjg3LC0zNy42NCAyNTYuNywtNDAuNTMgMjYwLjA3LC00NC4zNyIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjI0NC4zNSIgeT0iLTU2LjMiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoEJlcnRoZWTCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAgLS0+CjxnIGlkPSJub2RlMSIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjA8L3RpdGxlPgo8cGF0aCBmaWxsPSIjY2JlM2U5IiBzdHJva2U9IiMzMTVhNjgiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMzQ2LjIyLC0yMDcuNkMzNDYuMjIsLTIwNy42IDI5OS43OCwtMjA3LjYgMjk5Ljc4LC0yMDcuNiAyOTMuNzgsLTIwNy42IDI4Ny43OCwtMjAxLjYgMjg3Ljc4LC0xOTUuNiAyODcuNzgsLTE5NS42IDI4Ny43OCwtMTgzLjYgMjg3Ljc4LC0xODMuNiAyODcuNzgsLTE3Ny42IDI5My43OCwtMTcxLjYgMjk5Ljc4LC0xNzEuNiAyOTkuNzgsLTE3MS42IDM0Ni4yMiwtMTcxLjYgMzQ2LjIyLC0xNzEuNiAzNTIuMjIsLTE3MS42IDM1OC4yMiwtMTc3LjYgMzU4LjIyLC0xODMuNiAzNTguMjIsLTE4My42IDM1OC4yMiwtMTk1LjYgMzU4LjIyLC0xOTUuNiAzNTguMjIsLTIwMS42IDM1Mi4yMiwtMjA3LjYgMzQ2LjIyLC0yMDcuNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjMwMC4wMiIgeT0iLTE4Ni4yNSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE2M2M0OCI+VmVzc2VsPC90ZXh0Pgo8L2c+CjwhLS0gbjEgLS0+CjxnIGlkPSJub2RlMiIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjE8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMTgxLjE3LC0xMjEuOEMxODEuMTcsLTEyMS44IDE0Mi44MywtMTIxLjggMTQyLjgzLC0xMjEuOCAxMzYuODMsLTEyMS44IDEzMC44MywtMTE1LjggMTMwLjgzLC0xMDkuOCAxMzAuODMsLTEwOS44IDEzMC44MywtOTcuOCAxMzAuODMsLTk3LjggMTMwLjgzLC05MS44IDEzNi44MywtODUuOCAxNDIuODMsLTg1LjggMTQyLjgzLC04NS44IDE4MS4xNywtODUuOCAxODEuMTcsLTg1LjggMTg3LjE3LC04NS44IDE5My4xNywtOTEuOCAxOTMuMTcsLTk3LjggMTkzLjE3LC05Ny44IDE5My4xNywtMTA5LjggMTkzLjE3LC0xMDkuOCAxOTMuMTcsLTExNS44IDE4Ny4xNywtMTIxLjggMTgxLjE3LC0xMjEuOCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjE0My4wNyIgeT0iLTEwMC40NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+QmVydGg8L3RleHQ+CjwvZz4KPCEtLSBuMiAtLT4KPGcgaWQ9Im5vZGUzIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMjwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0zMDQuMTEsLTEyMS44QzMwNC4xMSwtMTIxLjggMjI3Ljg5LC0xMjEuOCAyMjcuODksLTEyMS44IDIyMS44OSwtMTIxLjggMjE1Ljg5LC0xMTUuOCAyMTUuODksLTEwOS44IDIxNS44OSwtMTA5LjggMjE1Ljg5LC05Ny44IDIxNS44OSwtOTcuOCAyMTUuODksLTkxLjggMjIxLjg5LC04NS44IDIyNy44OSwtODUuOCAyMjcuODksLTg1LjggMzA0LjExLC04NS44IDMwNC4xMSwtODUuOCAzMTAuMTEsLTg1LjggMzE2LjExLC05MS44IDMxNi4xMSwtOTcuOCAzMTYuMTEsLTk3LjggMzE2LjExLC0xMDkuOCAzMTYuMTEsLTEwOS44IDMxNi4xMSwtMTE1LjggMzEwLjExLC0xMjEuOCAzMDQuMTEsLTEyMS44Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjI4LjEzIiB5PSItMTAwLjQ1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5BbmNob3JhZ2U8L3RleHQ+CjwvZz4KPCEtLSBuMyAtLT4KPGcgaWQ9Im5vZGU0IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMzwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik00MDguODQsLTEyMS44QzQwOC44NCwtMTIxLjggMzUxLjE2LC0xMjEuOCAzNTEuMTYsLTEyMS44IDM0NS4xNiwtMTIxLjggMzM5LjE2LC0xMTUuOCAzMzkuMTYsLTEwOS44IDMzOS4xNiwtMTA5LjggMzM5LjE2LC05Ny44IDMzOS4xNiwtOTcuOCAzMzkuMTYsLTkxLjggMzQ1LjE2LC04NS44IDM1MS4xNiwtODUuOCAzNTEuMTYsLTg1LjggNDA4Ljg0LC04NS44IDQwOC44NCwtODUuOCA0MTQuODQsLTg1LjggNDIwLjg0LC05MS44IDQyMC44NCwtOTcuOCA0MjAuODQsLTk3LjggNDIwLjg0LC0xMDkuOCA0MjAuODQsLTEwOS44IDQyMC44NCwtMTE1LjggNDE0Ljg0LC0xMjEuOCA0MDguODQsLTEyMS44Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMzUxLjQiIHk9Ii0xMDAuNDUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPkNoYW5uZWw8L3RleHQ+CjwvZz4KPCEtLSBuNCAtLT4KPGcgaWQ9Im5vZGU1IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uNDwvdGl0bGU+CjxwYXRoIGZpbGw9IiNmMGYxZjMiIHN0cm9rZT0iIzc3ODI4YyIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik00OTQuMTcsLTEyMS44QzQ5NC4xNywtMTIxLjggNDU1LjgzLC0xMjEuOCA0NTUuODMsLTEyMS44IDQ0OS44MywtMTIxLjggNDQzLjgzLC0xMTUuOCA0NDMuODMsLTEwOS44IDQ0My44MywtMTA5LjggNDQzLjgzLC05Ny44IDQ0My44MywtOTcuOCA0NDMuODMsLTkxLjggNDQ5LjgzLC04NS44IDQ1NS44MywtODUuOCA0NTUuODMsLTg1LjggNDk0LjE3LC04NS44IDQ5NC4xNywtODUuOCA1MDAuMTcsLTg1LjggNTA2LjE3LC05MS44IDUwNi4xNywtOTcuOCA1MDYuMTcsLTk3LjggNTA2LjE3LC0xMDkuOCA1MDYuMTcsLTEwOS44IDUwNi4xNywtMTE1LjggNTAwLjE3LC0xMjEuOCA0OTQuMTcsLTEyMS44Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNDU2LjA3IiB5PSItMTAwLjQ1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMzIzZjRiIj5NTVNJPC90ZXh0Pgo8L2c+CjwhLS0gbjUgLS0+CjxnIGlkPSJub2RlNiIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjU8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNNDIsLTM2QzQyLC0zNiAxMiwtMzYgMTIsLTM2IDYsLTM2IDAsLTMwIDAsLTI0IDAsLTI0IDAsLTEyIDAsLTEyIDAsLTYgNiwwIDEyLDAgMTIsMCA0MiwwIDQyLDAgNDgsMCA1NCwtNiA1NCwtMTIgNTQsLTEyIDU0LC0yNCA1NCwtMjQgNTQsLTMwIDQ4LC0zNiA0MiwtMzYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMi41IiB5PSItMTQuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPlBvcnQ8L3RleHQ+CjwvZz4KPCEtLSBuNiAtLT4KPGcgaWQ9Im5vZGU3IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uNjwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0yMDQuMTQsLTM2QzIwNC4xNCwtMzYgMTE5Ljg2LC0zNiAxMTkuODYsLTM2IDExMy44NiwtMzYgMTA3Ljg2LC0zMCAxMDcuODYsLTI0IDEwNy44NiwtMjQgMTA3Ljg2LC0xMiAxMDcuODYsLTEyIDEwNy44NiwtNiAxMTMuODYsMCAxMTkuODYsMCAxMTkuODYsMCAyMDQuMTQsMCAyMDQuMTQsMCAyMTAuMTQsMCAyMTYuMTQsLTYgMjE2LjE0LC0xMiAyMTYuMTQsLTEyIDIxNi4xNCwtMjQgMjE2LjE0LC0yNCAyMTYuMTQsLTMwIDIxMC4xNCwtMzYgMjA0LjE0LC0zNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjEyMC4xIiB5PSItMTQuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPkJlcnRoIHVzYWdlPC90ZXh0Pgo8L2c+CjwhLS0gbjcgLS0+CjxnIGlkPSJub2RlOCIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjc8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMzE2Ljg3LC0zNkMzMTYuODcsLTM2IDI1MS4xMywtMzYgMjUxLjEzLC0zNiAyNDUuMTMsLTM2IDIzOS4xMywtMzAgMjM5LjEzLC0yNCAyMzkuMTMsLTI0IDIzOS4xMywtMTIgMjM5LjEzLC0xMiAyMzkuMTMsLTYgMjQ1LjEzLDAgMjUxLjEzLDAgMjUxLjEzLDAgMzE2Ljg3LDAgMzE2Ljg3LDAgMzIyLjg3LDAgMzI4Ljg3LC02IDMyOC44NywtMTIgMzI4Ljg3LC0xMiAzMjguODcsLTI0IDMyOC44NywtMjQgMzI4Ljg3LC0zMCAzMjIuODcsLTM2IDMxNi44NywtMzYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyNTEuMzciIHk9Ii0xNC42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+U2hpcCB0eXBlPC90ZXh0Pgo8L2c+CjwvZz4KPC9zdmc+Cg==",
  "figures/overview/scenekg.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSIxOTAzIgogdmlld0JveD0iMC4wMCAwLjAwIDQxOC4wMCA0MDguMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgo8ZyBpZD0iZ3JhcGgwIiBjbGFzcz0iZ3JhcGgiIHRyYW5zZm9ybT0ic2NhbGUoMSAxKSByb3RhdGUoMCkgdHJhbnNsYXRlKDE0LjQgMzkzLjYpIj4KPHRpdGxlPk92ZXJ2aWV3PC90aXRsZT4KPHBvbHlnb24gZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBwb2ludHM9Ii0xNC40LDE0LjQgLTE0LjQsLTM5My42IDQwMy44NCwtMzkzLjYgNDAzLjg0LDE0LjQgLTE0LjQsMTQuNCIvPgo8IS0tIG4wJiM0NTsmZ3Q7bjAgLS0+CjxnIGlkPSJlZGdlMSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMDwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMjQyLjE2LC0zNjkuMTZDMjU1LjA2LC0zNjguNjcgMjY0Ljc5LC0zNjYuMDIgMjY0Ljc5LC0zNjEuMiAyNjQuNzksLTM1Ny41OSAyNTkuMzIsLTM1NS4xOSAyNTEuMTQsLTM1NC4wMSIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIyNTEuMzcsLTM1MS40NyAyNDMuODgsLTM1My4zOSAyNTAuOTMsLTM1Ni41NiAyNTEuMzcsLTM1MS40NyIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjI2NC43OSIgeT0iLTM1Ni42IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBjb250YWlucyBzdWImIzQ1O3NjZW5lwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjEgLS0+CjxnIGlkPSJlZGdlMiIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMTQyLjgzLC0zNDUuNDdDMTMwLjM2LC0zNDAuMzIgMTE3LjU2LC0zMzMuNjUgMTA3LjA5LC0zMjUuMiA5OC45OSwtMzE4LjY4IDkyLjA1LC0zMDkuNyA4Ni42MSwtMzAxLjIyIi8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9Ijg4LjksLTMwMC4wNyA4Mi45NCwtMjk1LjE0IDg0LjUzLC0zMDIuNzEgODguOSwtMzAwLjA3Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTA3LjA5IiB5PSItMzEzLjciIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoGNvbnRhaW5zwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjIgLS0+CjxnIGlkPSJlZGdlMyIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMjwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMTk0LjM4LC0zNDIuODFDMTk2LjQ5LC0zMTUuOSAxOTcuMjQsLTI2My4zMyAxNzYuNDgsLTIyNS42IDE3NC4xNiwtMjIxLjM4IDE3MS4xMSwtMjE3LjQ4IDE2Ny42OSwtMjEzLjkyIi8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjE2OS41OSwtMjEyLjIgMTYyLjUxLC0yMDkuMDkgMTY2LjEsLTIxNS45NCAxNjkuNTksLTIxMi4yIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTk0LjM1IiB5PSItMjcwLjgiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoGNvbnRhaW5zwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjMgLS0+CjxnIGlkPSJlZGdlNCIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMzwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBzdHJva2UtZGFzaGFycmF5PSI1LDIiIGQ9Ik0yMjEuNjIsLTM0Mi42M0MyNDIuOTMsLTMyOS43OCAyNzIsLTMxMi4yNiAyOTQuODgsLTI5OC40NyIvPgo8cG9seWdvbiBmaWxsPSIjNjk3NDgwIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIyOTUuOTcsLTMwMC43OSAzMDAuOSwtMjk0LjgzIDI5My4zMywtMjk2LjQyIDI5NS45NywtMzAwLjc5Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjcwLjMiIHk9Ii0zMTMuNyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjM2U0OTU0Ij7CoMKgc2NlbmUgdHlwZcKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMSYjNDU7Jmd0O24yIC0tPgo8ZyBpZD0iZWRnZTUiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4xJiM0NTsmZ3Q7bjI8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTczLjYyLC0yNTYuOTRDNzQuNDQsLTI0Ny4wNSA3Ni43NywtMjM0Ljg1IDgyLjc5LC0yMjUuNiA4NS42NCwtMjIxLjI0IDg5LjIzLC0yMTcuMjcgOTMuMTksLTIxMy43Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9Ijk0LjcyLC0yMTUuNzUgOTguNzgsLTIwOS4xNyA5MS41LC0yMTEuNzggOTQuNzIsLTIxNS43NSIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjgyLjc5IiB5PSItMjI3LjkiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoGlzIGRldGFpbGVkIGJ5wqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4yJiM0NTsmZ3Q7bjQgLS0+CjxnIGlkPSJlZGdlNiIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjImIzQ1OyZndDtuNDwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMTMzLjQ4LC0xNzEuMjRDMTMzLjQ4LC0xNTkuNjYgMTMzLjQ4LC0xNDQuMjMgMTMzLjQ4LC0xMzEuMTYiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMTM2LjAzLC0xMzEuMTcgMTMzLjQ4LC0xMjMuODcgMTMwLjkyLC0xMzEuMTcgMTM2LjAzLC0xMzEuMTciLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMzMuNDgiIHk9Ii0xNDIuMSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgY29udGFpbnMgYSBzZXF1ZW5jZSBvZsKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuNCYjNDU7Jmd0O241IC0tPgo8ZyBpZD0iZWRnZTciIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm40JiM0NTsmZ3Q7bjU8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTEzMy40OCwtODUuNDRDMTMzLjQ4LC03My44NiAxMzMuNDgsLTU4LjQzIDEzMy40OCwtNDUuMzYiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMTM2LjAzLC00NS4zNyAxMzMuNDgsLTM4LjA3IDEzMC45MiwtNDUuMzcgMTM2LjAzLC00NS4zNyIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjEzMy40OCIgeT0iLTU2LjMiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoGFzc29jaWF0ZWQgd2l0aMKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCAtLT4KPGcgaWQ9Im5vZGUxIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMDwvdGl0bGU+CjxwYXRoIGZpbGw9IiNjYmUzZTkiIHN0cm9rZT0iIzMxNWE2OCIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0yMjkuNzksLTM3OS4yQzIyOS43OSwtMzc5LjIgMTU1LjE3LC0zNzkuMiAxNTUuMTcsLTM3OS4yIDE0OS4xNywtMzc5LjIgMTQzLjE3LC0zNzMuMiAxNDMuMTcsLTM2Ny4yIDE0My4xNywtMzY3LjIgMTQzLjE3LC0zNTUuMiAxNDMuMTcsLTM1NS4yIDE0My4xNywtMzQ5LjIgMTQ5LjE3LC0zNDMuMiAxNTUuMTcsLTM0My4yIDE1NS4xNywtMzQzLjIgMjI5Ljc5LC0zNDMuMiAyMjkuNzksLTM0My4yIDIzNS43OSwtMzQzLjIgMjQxLjc5LC0zNDkuMiAyNDEuNzksLTM1NS4yIDI0MS43OSwtMzU1LjIgMjQxLjc5LC0zNjcuMiAyNDEuNzksLTM2Ny4yIDI0MS43OSwtMzczLjIgMjM1Ljc5LC0zNzkuMiAyMjkuNzksLTM3OS4yIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTU1LjQxIiB5PSItMzU3Ljg1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTYzYzQ4Ij5HZW8mIzQ1O3NjZW5lPC90ZXh0Pgo8L2c+CjwhLS0gbjEgLS0+CjxnIGlkPSJub2RlMiIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjE8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMTM0Ljk2LC0yOTMuNEMxMzQuOTYsLTI5My40IDEyLC0yOTMuNCAxMiwtMjkzLjQgNiwtMjkzLjQgMCwtMjg3LjQgMCwtMjgxLjQgMCwtMjgxLjQgMCwtMjY5LjQgMCwtMjY5LjQgMCwtMjYzLjQgNiwtMjU3LjQgMTIsLTI1Ny40IDEyLC0yNTcuNCAxMzQuOTYsLTI1Ny40IDEzNC45NiwtMjU3LjQgMTQwLjk2LC0yNTcuNCAxNDYuOTYsLTI2My40IDE0Ni45NiwtMjY5LjQgMTQ2Ljk2LC0yNjkuNCAxNDYuOTYsLTI4MS40IDE0Ni45NiwtMjgxLjQgMTQ2Ljk2LC0yODcuNCAxNDAuOTYsLTI5My40IDEzNC45NiwtMjkzLjQiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMi4yNCIgeT0iLTI3Mi4wNSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+R2VvZ3JhcGhpYyBldmVudDwvdGV4dD4KPC9nPgo8IS0tIG4yIC0tPgo8ZyBpZD0ibm9kZTMiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4yPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTIwMy44MywtMjA3LjZDMjAzLjgzLC0yMDcuNiA2My4xMywtMjA3LjYgNjMuMTMsLTIwNy42IDU3LjEzLC0yMDcuNiA1MS4xMywtMjAxLjYgNTEuMTMsLTE5NS42IDUxLjEzLC0xOTUuNiA1MS4xMywtMTgzLjYgNTEuMTMsLTE4My42IDUxLjEzLC0xNzcuNiA1Ny4xMywtMTcxLjYgNjMuMTMsLTE3MS42IDYzLjEzLC0xNzEuNiAyMDMuODMsLTE3MS42IDIwMy44MywtMTcxLjYgMjA5LjgzLC0xNzEuNiAyMTUuODMsLTE3Ny42IDIxNS44MywtMTgzLjYgMjE1LjgzLC0xODMuNiAyMTUuODMsLTE5NS42IDIxNS44MywtMTk1LjYgMjE1LjgzLC0yMDEuNiAyMDkuODMsLTIwNy42IDIwMy44MywtMjA3LjYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI2My4zNyIgeT0iLTE4Ni4yNSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+R2VvZ3JhcGhpYyBwcm9jZXNzPC90ZXh0Pgo8L2c+CjwhLS0gbjMgLS0+CjxnIGlkPSJub2RlNCIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZjBmMWYzIiBzdHJva2U9IiM3NzgyOGMiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMzY3LjE4LC0yOTMuNEMzNjcuMTgsLTI5My40IDI5NS43OCwtMjkzLjQgMjk1Ljc4LC0yOTMuNCAyODkuNzgsLTI5My40IDI4My43OCwtMjg3LjQgMjgzLjc4LC0yODEuNCAyODMuNzgsLTI4MS40IDI4My43OCwtMjY5LjQgMjgzLjc4LC0yNjkuNCAyODMuNzgsLTI2My40IDI4OS43OCwtMjU3LjQgMjk1Ljc4LC0yNTcuNCAyOTUuNzgsLTI1Ny40IDM2Ny4xOCwtMjU3LjQgMzY3LjE4LC0yNTcuNCAzNzMuMTgsLTI1Ny40IDM3OS4xOCwtMjYzLjQgMzc5LjE4LC0yNjkuNCAzNzkuMTgsLTI2OS40IDM3OS4xOCwtMjgxLjQgMzc5LjE4LC0yODEuNCAzNzkuMTgsLTI4Ny40IDM3My4xOCwtMjkzLjQgMzY3LjE4LC0yOTMuNCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjI5Ni4wMiIgeT0iLTI3Mi4wNSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzMyM2Y0YiI+VHlwZSBsYWJlbDwvdGV4dD4KPC9nPgo8IS0tIG40IC0tPgo8ZyBpZD0ibm9kZTUiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm40PC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTE1MS40NSwtMTIxLjhDMTUxLjQ1LC0xMjEuOCAxMTUuNTEsLTEyMS44IDExNS41MSwtMTIxLjggMTA5LjUxLC0xMjEuOCAxMDMuNTEsLTExNS44IDEwMy41MSwtMTA5LjggMTAzLjUxLC0xMDkuOCAxMDMuNTEsLTk3LjggMTAzLjUxLC05Ny44IDEwMy41MSwtOTEuOCAxMDkuNTEsLTg1LjggMTE1LjUxLC04NS44IDExNS41MSwtODUuOCAxNTEuNDUsLTg1LjggMTUxLjQ1LC04NS44IDE1Ny40NSwtODUuOCAxNjMuNDUsLTkxLjggMTYzLjQ1LC05Ny44IDE2My40NSwtOTcuOCAxNjMuNDUsLTEwOS44IDE2My40NSwtMTA5LjggMTYzLjQ1LC0xMTUuOCAxNTcuNDUsLTEyMS44IDE1MS40NSwtMTIxLjgiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMTUuNzUiIHk9Ii0xMDAuNDUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPlN0YXRlPC90ZXh0Pgo8L2c+CjwhLS0gbjUgLS0+CjxnIGlkPSJub2RlNiIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjU8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMTk1LjM1LC0zNkMxOTUuMzUsLTM2IDcxLjYsLTM2IDcxLjYsLTM2IDY1LjYsLTM2IDU5LjYsLTMwIDU5LjYsLTI0IDU5LjYsLTI0IDU5LjYsLTEyIDU5LjYsLTEyIDU5LjYsLTYgNjUuNiwwIDcxLjYsMCA3MS42LDAgMTk1LjM1LDAgMTk1LjM1LDAgMjAxLjM1LDAgMjA3LjM1LC02IDIwNy4zNSwtMTIgMjA3LjM1LC0xMiAyMDcuMzUsLTI0IDIwNy4zNSwtMjQgMjA3LjM1LC0zMCAyMDEuMzUsLTM2IDE5NS4zNSwtMzYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI3MS44NCIgeT0iLTE0LjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5HZW9ncmFwaGljIGVudGl0eTwvdGV4dD4KPC9nPgo8L2c+Cjwvc3ZnPgo=",
  "figures/overview/cascading-disaster-causal-knowledge-graph.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSI5MzkiCiB2aWV3Qm94PSIwLjAwIDAuMDAgNDkwLjAwIDIzNi4wMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CjxnIGlkPSJncmFwaDAiIGNsYXNzPSJncmFwaCIgdHJhbnNmb3JtPSJzY2FsZSgxIDEpIHJvdGF0ZSgwKSB0cmFuc2xhdGUoMTQuNCAyMjIpIj4KPHRpdGxlPk92ZXJ2aWV3PC90aXRsZT4KPHBvbHlnb24gZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBwb2ludHM9Ii0xNC40LDE0LjQgLTE0LjQsLTIyMiA0NzYsLTIyMiA0NzYsMTQuNCAtMTQuNCwxNC40Ii8+CjwhLS0gbjAmIzQ1OyZndDtuMSAtLT4KPGcgaWQ9ImVkZ2UxIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24xPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0xODAuNjEsLTE3MS4yNEMxODAuNjEsLTE1OS42NiAxODAuNjEsLTE0NC4yMyAxODAuNjEsLTEzMS4xNiIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIxODMuMTYsLTEzMS4xNyAxODAuNjEsLTEyMy44NyAxNzguMDUsLTEzMS4xNyAxODMuMTYsLTEzMS4xNyIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjE4MC42MSIgeT0iLTE0Mi4xIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBjYXVzZWQgKGZsb29kIG5hcnJhdGl2ZSnCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjEmIzQ1OyZndDtuMiAtLT4KPGcgaWQ9ImVkZ2UyIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMSYjNDU7Jmd0O24yPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0xMjguODcsLTg1LjNDMTE2Ljc5LC04MC4zNSAxMDQuMjMsLTc0LjQ2IDkzLjE2LC02Ny44IDgxLjMxLC02MC42NiA2OS40NCwtNTEuMTEgNTkuNTgsLTQyLjM0Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjYxLjUsLTQwLjYzIDU0LjM4LC0zNy42MSA1OC4wNiwtNDQuNDEgNjEuNSwtNDAuNjMiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI5My4xNiIgeT0iLTU2LjMiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoG9jY3VycmVkIGluwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4xJiM0NTsmZ3Q7bjMgLS0+CjxnIGlkPSJlZGdlMyIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjEmIzQ1OyZndDtuMzwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBzdHJva2UtZGFzaGFycmF5PSI1LDIiIGQ9Ik0xODAuNjEsLTg1LjQ0QzE4MC42MSwtNzMuODYgMTgwLjYxLC01OC40MyAxODAuNjEsLTQ1LjM2Ii8+Cjxwb2x5Z29uIGZpbGw9IiM2OTc0ODAiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjE4My4xNiwtNDUuMzcgMTgwLjYxLC0zOC4wNyAxNzguMDUsLTQ1LjM3IDE4My4xNiwtNDUuMzciLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxODAuNjEiIHk9Ii01Ni4zIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMzZTQ5NTQiPsKgwqBzdGFydCB0aW1lwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4xJiM0NTsmZ3Q7bjQgLS0+CjxnIGlkPSJlZGdlNCIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjEmIzQ1OyZndDtuNDwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBzdHJva2UtZGFzaGFycmF5PSI1LDIiIGQ9Ik0yMjEuNDksLTg1LjIzQzI1Mi4xNywtNzIuMDUgMjk0LjI5LC01My45NCAzMjYuNzUsLTQwIi8+Cjxwb2x5Z29uIGZpbGw9IiM2OTc0ODAiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjMyNy41LC00Mi40NiAzMzMuMiwtMzcuMjMgMzI1LjQ4LC0zNy43NiAzMjcuNSwtNDIuNDYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyODkuNzgiIHk9Ii01Ni4zIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMzZTQ5NTQiPsKgwqBlbmQgdGltZcKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCAtLT4KPGcgaWQ9Im5vZGUxIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMDwvdGl0bGU+CjxwYXRoIGZpbGw9IiNmOGU4YmYiIHN0cm9rZT0iIzgwNjIzNCIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0yNTAuNTcsLTIwNy42QzI1MC41NywtMjA3LjYgMTEwLjY1LC0yMDcuNiAxMTAuNjUsLTIwNy42IDEwNC42NSwtMjA3LjYgOTguNjUsLTIwMS42IDk4LjY1LC0xOTUuNiA5OC42NSwtMTk1LjYgOTguNjUsLTE4My42IDk4LjY1LC0xODMuNiA5OC42NSwtMTc3LjYgMTA0LjY1LC0xNzEuNiAxMTAuNjUsLTE3MS42IDExMC42NSwtMTcxLjYgMjUwLjU3LC0xNzEuNiAyNTAuNTcsLTE3MS42IDI1Ni41NywtMTcxLjYgMjYyLjU3LC0xNzcuNiAyNjIuNTcsLTE4My42IDI2Mi41NywtMTgzLjYgMjYyLjU3LC0xOTUuNiAyNjIuNTcsLTE5NS42IDI2Mi41NywtMjAxLjYgMjU2LjU3LC0yMDcuNiAyNTAuNTcsLTIwNy42Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTEwLjg5IiB5PSItMTg2LjI1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjNTc0MDFlIj5IZWF2eSByYWluIMK3IGV2ZW50IDI8L3RleHQ+CjwvZz4KPCEtLSBuMSAtLT4KPGcgaWQ9Im5vZGUyIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMTwvdGl0bGU+CjxwYXRoIGZpbGw9IiNmOGU4YmYiIHN0cm9rZT0iIzgwNjIzNCIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0yMzMuNjIsLTEyMS44QzIzMy42MiwtMTIxLjggMTI3LjYsLTEyMS44IDEyNy42LC0xMjEuOCAxMjEuNiwtMTIxLjggMTE1LjYsLTExNS44IDExNS42LC0xMDkuOCAxMTUuNiwtMTA5LjggMTE1LjYsLTk3LjggMTE1LjYsLTk3LjggMTE1LjYsLTkxLjggMTIxLjYsLTg1LjggMTI3LjYsLTg1LjggMTI3LjYsLTg1LjggMjMzLjYyLC04NS44IDIzMy42MiwtODUuOCAyMzkuNjIsLTg1LjggMjQ1LjYyLC05MS44IDI0NS42MiwtOTcuOCAyNDUuNjIsLTk3LjggMjQ1LjYyLC0xMDkuOCAyNDUuNjIsLTEwOS44IDI0NS42MiwtMTE1LjggMjM5LjYyLC0xMjEuOCAyMzMuNjIsLTEyMS44Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTI3Ljg0IiB5PSItMTAwLjQ1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjNTc0MDFlIj5GbG9vZCDCtyBldmVudCAxPC90ZXh0Pgo8L2c+CjwhLS0gbjIgLS0+CjxnIGlkPSJub2RlMyIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjI8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZjhlOGJmIiBzdHJva2U9IiM4MDYyMzQiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNNTkuMjIsLTM2QzU5LjIyLC0zNiAxMiwtMzYgMTIsLTM2IDYsLTM2IDAsLTMwIDAsLTI0IDAsLTI0IDAsLTEyIDAsLTEyIDAsLTYgNiwwIDEyLDAgMTIsMCA1OS4yMiwwIDU5LjIyLDAgNjUuMjIsMCA3MS4yMiwtNiA3MS4yMiwtMTIgNzEuMjIsLTEyIDcxLjIyLC0yNCA3MS4yMiwtMjQgNzEuMjIsLTMwIDY1LjIyLC0zNiA1OS4yMiwtMzYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMi4yNCIgeT0iLTE0LjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjNTc0MDFlIj5DYXJyb2xsPC90ZXh0Pgo8L2c+CjwhLS0gbjMgLS0+CjxnIGlkPSJub2RlNCIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZjBmMWYzIiBzdHJva2U9IiM3NzgyOGMiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMjU0LjYsLTM2QzI1NC42LC0zNiAxMDYuNjEsLTM2IDEwNi42MSwtMzYgMTAwLjYxLC0zNiA5NC42MSwtMzAgOTQuNjEsLTI0IDk0LjYxLC0yNCA5NC42MSwtMTIgOTQuNjEsLTEyIDk0LjYxLC02IDEwMC42MSwwIDEwNi42MSwwIDEwNi42MSwwIDI1NC42LDAgMjU0LjYsMCAyNjAuNiwwIDI2Ni42LC02IDI2Ni42LC0xMiAyNjYuNiwtMTIgMjY2LjYsLTI0IDI2Ni42LC0yNCAyNjYuNiwtMzAgMjYwLjYsLTM2IDI1NC42LC0zNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjEwNi44NSIgeT0iLTE0LjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMzIzZjRiIj4yMDEyJiM0NTsxMCYjNDU7MzAgMDQ6MjYgRVNUPC90ZXh0Pgo8L2c+CjwhLS0gbjQgLS0+CjxnIGlkPSJub2RlNSIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjQ8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZjBmMWYzIiBzdHJva2U9IiM3NzgyOGMiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNNDQ5LjYsLTM2QzQ0OS42LC0zNiAzMDEuNjEsLTM2IDMwMS42MSwtMzYgMjk1LjYxLC0zNiAyODkuNjEsLTMwIDI4OS42MSwtMjQgMjg5LjYxLC0yNCAyODkuNjEsLTEyIDI4OS42MSwtMTIgMjg5LjYxLC02IDI5NS42MSwwIDMwMS42MSwwIDMwMS42MSwwIDQ0OS42LDAgNDQ5LjYsMCA0NTUuNiwwIDQ2MS42LC02IDQ2MS42LC0xMiA0NjEuNiwtMTIgNDYxLjYsLTI0IDQ2MS42LC0yNCA0NjEuNiwtMzAgNDU1LjYsLTM2IDQ0OS42LC0zNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjMwMS44NSIgeT0iLTE0LjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMzIzZjRiIj4yMDEyJiM0NTsxMCYjNDU7MzAgMTk6NTIgRVNUPC90ZXh0Pgo8L2c+CjwvZz4KPC9zdmc+Cg==",
  "figures/overview/disaster-chain-observation-event-logic-graph.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSI3NjciCiB2aWV3Qm94PSIwLjAwIDAuMDAgNjAwLjAwIDIzNi4wMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CjxnIGlkPSJncmFwaDAiIGNsYXNzPSJncmFwaCIgdHJhbnNmb3JtPSJzY2FsZSgxIDEpIHJvdGF0ZSgwKSB0cmFuc2xhdGUoMTQuNCAyMjIpIj4KPHRpdGxlPk92ZXJ2aWV3PC90aXRsZT4KPHBvbHlnb24gZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBwb2ludHM9Ii0xNC40LDE0LjQgLTE0LjQsLTIyMiA1ODUuNjUsLTIyMiA1ODUuNjUsMTQuNCAtMTQuNCwxNC40Ii8+CjwhLS0gbjAmIzQ1OyZndDtuMCAtLT4KPGcgaWQ9ImVkZ2UxIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24wPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik00MjAuMzYsLTE5Ny40MUM0MzMuNTMsLTE5Ni42NCA0NDMuMDksLTE5NC4wNCA0NDMuMDksLTE4OS42IDQ0My4wOSwtMTg2LjIzIDQzNy42LC0xODMuOTMgNDI5LjIxLC0xODIuNjciLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iNDI5LjU5LC0xODAuMTQgNDIyLjA3LC0xODEuOTYgNDI5LjA5LC0xODUuMjMgNDI5LjU5LC0xODAuMTQiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI0NDMuMDkiIHk9Ii0xODUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoENhdXNlUmVsYXRpb27CoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAmIzQ1OyZndDtuMSAtLT4KPGcgaWQ9ImVkZ2UyIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24xPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0zMTMuOTUsLTE3MS4xOUMzMDYuMTYsLTE2Ni40OSAyOTguODIsLTE2MC42OCAyOTMuMzEsLTE1My42IDI4OC4yNiwtMTQ3LjEgMjg1LjMyLC0xMzguNzUgMjgzLjYzLC0xMzAuODEiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMjg2LjE5LC0xMzAuNjIgMjgyLjQ5LC0xMjMuODMgMjgxLjE1LC0xMzEuNDUgMjg2LjE5LC0xMzAuNjIiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyOTMuMzEiIHk9Ii0xNDIuMSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgVHJpZ2dlclJlbGF0aW9uwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjIgLS0+CjxnIGlkPSJlZGdlMyIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMjwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMzgzLjMsLTE3MS4xOUMzODkuODUsLTE2NS44OSAzOTYuNzMsLTE1OS44MSA0MDIuNDksLTE1My42IDQwOS4yNywtMTQ2LjMgNDE1Ljc2LC0xMzcuNTcgNDIxLjIzLC0xMjkuNTMiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iNDIzLjEsLTEzMS4zMyA0MjQuOTksLTEyMy44MyA0MTguODMsLTEyOC41MiA0MjMuMSwtMTMxLjMzIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNDEyLjkzIiB5PSItMTQyLjEiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoGRpc2FzdGVyVHlwZcKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMSYjNDU7Jmd0O24zIC0tPgo8ZyBpZD0iZWRnZTQiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4xJiM0NTsmZ3Q7bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTIwNi45NiwtOTIuNTlDMTgyLjMxLC04Ny4zNCAxNTUuMzIsLTc5LjQ5IDEzMi4zMSwtNjcuOCAxMTkuNjksLTYxLjM5IDEwNy41MiwtNTEuNiA5Ny43MSwtNDIuNDciLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iOTkuNTksLTQwLjczIDkyLjU2LC0zNy41MSA5Ni4wNCwtNDQuNDEgOTkuNTksLTQwLjczIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTMyLjMxIiB5PSItNTYuMyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgb2JzZXJ2YXRpb25GT0nCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjEmIzQ1OyZndDtuNCAtLT4KPGcgaWQ9ImVkZ2U1IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMSYjNDU7Jmd0O240PC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0yNjYuNzgsLTg1LjQ0QzI1Ni40LC03My4xOSAyNDIuMzcsLTU2LjYyIDIzMC45MSwtNDMuMSIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIyMzIuOTcsLTQxLjU4IDIyNi4zLC0zNy42NiAyMjkuMDcsLTQ0Ljg4IDIzMi45NywtNDEuNTgiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyNTAuMjQiIHk9Ii01Ni4zIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBvYnNlcnZlcsKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMSYjNDU7Jmd0O241IC0tPgo8ZyBpZD0iZWRnZTYiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4xJiM0NTsmZ3Q7bjU8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTMwNi42OSwtODUuNDJDMzEzLjI2LC04MC4yMSAzMjAuMDIsLTc0LjE3IDMyNS40OSwtNjcuOCAzMzEuNiwtNjAuNjkgMzM3LjA3LC01Mi4wNSAzNDEuNTEsLTQ0LjAzIi8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjM0My42NCwtNDUuNDYgMzQ0Ljc5LC0zNy44MSAzMzkuMTIsLTQzLjA3IDM0My42NCwtNDUuNDYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIzMzUuNSIgeT0iLTU2LjMiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoG9ic2VydmF0aW9uUHJvcGVydHnCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjEmIzQ1OyZndDtuNiAtLT4KPGcgaWQ9ImVkZ2U3IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMSYjNDU7Jmd0O242PC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHN0cm9rZS1kYXNoYXJyYXk9IjUsMiIgZD0iTTM1Ni4wNiwtODcuOTdDMzU5LjkyLC04Ny4yMyAzNjMuNzUsLTg2LjUgMzY3LjQ5LC04NS44IDQxMi4zLC03Ny4zOCA0MjguMjYsLTg5LjI3IDQ2OC40OSwtNjcuOCA0NzkuNzQsLTYxLjggNDg5Ljg4LC01Mi4xMyA0OTcuODUsLTQyLjk4Ii8+Cjxwb2x5Z29uIGZpbGw9IiM2OTc0ODAiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjQ5OS43MSwtNDQuNzMgNTAyLjM5LC0zNy40OCA0OTUuNzcsLTQxLjQ4IDQ5OS43MSwtNDQuNzMiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI0ODYuMzYiIHk9Ii01Ni4zIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMzZTQ5NTQiPsKgwqBwcmlvcml0ecKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCAtLT4KPGcgaWQ9Im5vZGUxIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMDwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik00MDguMDksLTIwNy42QzQwOC4wOSwtMjA3LjYgMzEwLjg5LC0yMDcuNiAzMTAuODksLTIwNy42IDMwNC44OSwtMjA3LjYgMjk4Ljg5LC0yMDEuNiAyOTguODksLTE5NS42IDI5OC44OSwtMTk1LjYgMjk4Ljg5LC0xODMuNiAyOTguODksLTE4My42IDI5OC44OSwtMTc3LjYgMzA0Ljg5LC0xNzEuNiAzMTAuODksLTE3MS42IDMxMC44OSwtMTcxLjYgNDA4LjA5LC0xNzEuNiA0MDguMDksLTE3MS42IDQxNC4wOSwtMTcxLjYgNDIwLjA5LC0xNzcuNiA0MjAuMDksLTE4My42IDQyMC4wOSwtMTgzLjYgNDIwLjA5LC0xOTUuNiA0MjAuMDksLTE5NS42IDQyMC4wOSwtMjAxLjYgNDE0LjA5LC0yMDcuNiA0MDguMDksLTIwNy42Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMzExLjEzIiB5PSItMTg2LjI1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5EaXNhc3RlckV2ZW50PC90ZXh0Pgo8L2c+CjwhLS0gbjEgLS0+CjxnIGlkPSJub2RlMiIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjE8L3RpdGxlPgo8cGF0aCBmaWxsPSIjY2JlM2U5IiBzdHJva2U9IiMzMTVhNjgiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMzQzLjc4LC0xMjEuOEMzNDMuNzgsLTEyMS44IDIxOS4yLC0xMjEuOCAyMTkuMiwtMTIxLjggMjEzLjIsLTEyMS44IDIwNy4yLC0xMTUuOCAyMDcuMiwtMTA5LjggMjA3LjIsLTEwOS44IDIwNy4yLC05Ny44IDIwNy4yLC05Ny44IDIwNy4yLC05MS44IDIxMy4yLC04NS44IDIxOS4yLC04NS44IDIxOS4yLC04NS44IDM0My43OCwtODUuOCAzNDMuNzgsLTg1LjggMzQ5Ljc4LC04NS44IDM1NS43OCwtOTEuOCAzNTUuNzgsLTk3LjggMzU1Ljc4LC05Ny44IDM1NS43OCwtMTA5LjggMzU1Ljc4LC0xMDkuOCAzNTUuNzgsLTExNS44IDM0OS43OCwtMTIxLjggMzQzLjc4LC0xMjEuOCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjIxOS40NCIgeT0iLTEwMC40NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE2M2M0OCI+T2JzZXJ2YXRpb25FdmVudDwvdGV4dD4KPC9nPgo8IS0tIG4yIC0tPgo8ZyBpZD0ibm9kZTMiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4yPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTQ4Mi4yNywtMTIxLjhDNDgyLjI3LC0xMjEuOCAzOTAuNzEsLTEyMS44IDM5MC43MSwtMTIxLjggMzg0LjcxLC0xMjEuOCAzNzguNzEsLTExNS44IDM3OC43MSwtMTA5LjggMzc4LjcxLC0xMDkuOCAzNzguNzEsLTk3LjggMzc4LjcxLC05Ny44IDM3OC43MSwtOTEuOCAzODQuNzEsLTg1LjggMzkwLjcxLC04NS44IDM5MC43MSwtODUuOCA0ODIuMjcsLTg1LjggNDgyLjI3LC04NS44IDQ4OC4yNywtODUuOCA0OTQuMjcsLTkxLjggNDk0LjI3LC05Ny44IDQ5NC4yNywtOTcuOCA0OTQuMjcsLTEwOS44IDQ5NC4yNywtMTA5LjggNDk0LjI3LC0xMTUuOCA0ODguMjcsLTEyMS44IDQ4Mi4yNywtMTIxLjgiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIzOTAuOTUiIHk9Ii0xMDAuNDUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPkRpc2FzdGVyIHR5cGU8L3RleHQ+CjwvZz4KPCEtLSBuMyAtLT4KPGcgaWQ9Im5vZGU0IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMzwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0xMzguOTgsLTM2QzEzOC45OCwtMzYgMTIsLTM2IDEyLC0zNiA2LC0zNiAwLC0zMCAwLC0yNCAwLC0yNCAwLC0xMiAwLC0xMiAwLC02IDYsMCAxMiwwIDEyLDAgMTM4Ljk4LDAgMTM4Ljk4LDAgMTQ0Ljk4LDAgMTUwLjk4LC02IDE1MC45OCwtMTIgMTUwLjk4LC0xMiAxNTAuOTgsLTI0IDE1MC45OCwtMjQgMTUwLjk4LC0zMCAxNDQuOTgsLTM2IDEzOC45OCwtMzYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMi4yNCIgeT0iLTE0LjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5GZWF0dXJlIG9mIGludGVyZXN0PC90ZXh0Pgo8L2c+CjwhLS0gbjQgLS0+CjxnIGlkPSJub2RlNSIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjQ8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMjM1LjMxLC0zNkMyMzUuMzEsLTM2IDE4NS42NywtMzYgMTg1LjY3LC0zNiAxNzkuNjcsLTM2IDE3My42NywtMzAgMTczLjY3LC0yNCAxNzMuNjcsLTI0IDE3My42NywtMTIgMTczLjY3LC0xMiAxNzMuNjcsLTYgMTc5LjY3LDAgMTg1LjY3LDAgMTg1LjY3LDAgMjM1LjMxLDAgMjM1LjMxLDAgMjQxLjMxLDAgMjQ3LjMxLC02IDI0Ny4zMSwtMTIgMjQ3LjMxLC0xMiAyNDcuMzEsLTI0IDI0Ny4zMSwtMjQgMjQ3LjMxLC0zMCAyNDEuMzEsLTM2IDIzNS4zMSwtMzYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxODUuOTEiIHk9Ii0xNC42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+U2Vuc29yPC90ZXh0Pgo8L2c+CjwhLS0gbjUgLS0+CjxnIGlkPSJub2RlNiIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjU8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNNDI0LjY0LC0zNkM0MjQuNjQsLTM2IDI4Mi4zNCwtMzYgMjgyLjM0LC0zNiAyNzYuMzQsLTM2IDI3MC4zNCwtMzAgMjcwLjM0LC0yNCAyNzAuMzQsLTI0IDI3MC4zNCwtMTIgMjcwLjM0LC0xMiAyNzAuMzQsLTYgMjc2LjM0LDAgMjgyLjM0LDAgMjgyLjM0LDAgNDI0LjY0LDAgNDI0LjY0LDAgNDMwLjY0LDAgNDM2LjY0LC02IDQzNi42NCwtMTIgNDM2LjY0LC0xMiA0MzYuNjQsLTI0IDQzNi42NCwtMjQgNDM2LjY0LC0zMCA0MzAuNjQsLTM2IDQyNC42NCwtMzYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyODIuNTgiIHk9Ii0xNC42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+T2JzZXJ2YWJsZSBwcm9wZXJ0eTwvdGV4dD4KPC9nPgo8IS0tIG42IC0tPgo8ZyBpZD0ibm9kZTciIGNsYXNzPSJub2RlIj4KPHRpdGxlPm42PC90aXRsZT4KPHBhdGggZmlsbD0iI2YwZjFmMyIgc3Ryb2tlPSIjNzc4MjhjIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTU1OS4yNSwtMzZDNTU5LjI1LC0zNiA0NzEuNzMsLTM2IDQ3MS43MywtMzYgNDY1LjczLC0zNiA0NTkuNzMsLTMwIDQ1OS43MywtMjQgNDU5LjczLC0yNCA0NTkuNzMsLTEyIDQ1OS43MywtMTIgNDU5LjczLC02IDQ2NS43MywwIDQ3MS43MywwIDQ3MS43MywwIDU1OS4yNSwwIDU1OS4yNSwwIDU2NS4yNSwwIDU3MS4yNSwtNiA1NzEuMjUsLTEyIDU3MS4yNSwtMTIgNTcxLjI1LC0yNCA1NzEuMjUsLTI0IDU3MS4yNSwtMzAgNTY1LjI1LC0zNiA1NTkuMjUsLTM2Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNDcxLjk3IiB5PSItMTQuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMzMjNmNGIiPlByaW9yaXR5IGxldmVsPC90ZXh0Pgo8L2c+CjwvZz4KPC9zdmc+Cg==",
  "figures/overview/ecolink.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSIxMjIwIgogdmlld0JveD0iMC4wMCAwLjAwIDQ0MS4wMCAyNzYuMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgo8ZyBpZD0iZ3JhcGgwIiBjbGFzcz0iZ3JhcGgiIHRyYW5zZm9ybT0ic2NhbGUoMSAxKSByb3RhdGUoMCkgdHJhbnNsYXRlKDE0LjQgMjYxLjgyKSI+Cjx0aXRsZT5PdmVydmlldzwvdGl0bGU+Cjxwb2x5Z29uIGZpbGw9IiNmZmZmZmYiIHN0cm9rZT0ibm9uZSIgcG9pbnRzPSItMTQuNCwxNC40IC0xNC40LC0yNjEuODIgNDI2Ljc2LC0yNjEuODIgNDI2Ljc2LDE0LjQgLTE0LjQsMTQuNCIvPgo8IS0tIG4wJiM0NTsmZ3Q7bjEgLS0+CjxnIGlkPSJlZGdlMSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNNzEuMjQsLTE2My40MUM4NC40NCwtMTc2LjUgMTAzLjk2LC0xOTMuMjYgMTI0LjY3LC0yMDIgMTU0LjA0LC0yMTQuNCAxODcuOTksLTIyMC44IDIxOS4yMywtMjIzLjk0Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjIxOC43NSwtMjI2LjQ2IDIyNi4yNSwtMjI0LjU4IDIxOS4yMSwtMjIxLjM3IDIxOC43NSwtMjI2LjQ2Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTM2LjUiIHk9Ii0yMjQuOSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgc3ViamVjdMKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O24xIC0tPgo8ZyBpZD0iZWRnZTMiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjE8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTEwNy4xNCwtMTU2LjE5QzEzNy41NywtMTYzLjA3IDE3Ni40LC0xNzIuNTkgMjEwLjMzLC0xODMuMiAyMjUuMSwtMTg3LjgyIDI0MC43NiwtMTkzLjQgMjU1LjQ2LC0xOTguOTYiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMjU0LjE4LC0yMDEuMjEgMjYxLjkxLC0yMDEuNDMgMjU2LC0xOTYuNDQgMjU0LjE4LC0yMDEuMjEiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMzkuMzciIHk9Ii0xODUuNSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgb2JqZWN0wqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjIgLS0+CjxnIGlkPSJlZGdlMiIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMjwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMTA3LjA1LC0xNDQuNjNDMTM3LjI4LC0xNDQuNTIgMTc1Ljk0LC0xNDQuNTggMjEwLjMzLC0xNDUuMiAyMjUuNjgsLTE0NS40OCAyNDIuMjQsLTE0NS45NiAyNTcuNzEsLTE0Ni40OSIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIyNTcuNTcsLTE0OS4wNCAyNjQuOTUsLTE0Ni43NSAyNTcuNzUsLTE0My45NCAyNTcuNTcsLTE0OS4wNCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjEzMS4wNiIgeT0iLTE0Ny41IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBwcmVkaWNhdGXCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAmIzQ1OyZndDtuMyAtLT4KPGcgaWQ9ImVkZ2U0IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24zPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0xMDYuOSwtMTMwLjc1QzExMi44OCwtMTI5LjE4IDExOC45LC0xMjcuNjQgMTI0LjY3LC0xMjYuMiAxNTguOTcsLTExNy42NCAxOTYuODEsLTEwOC43MyAyMjkuOTMsLTEwMS4xMSIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIyMzAuNDcsLTEwMy42MSAyMzcuMDEsLTk5LjQ4IDIyOS4zMiwtOTguNjMgMjMwLjQ3LC0xMDMuNjEiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMzEuNyIgeT0iLTEyOC41IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBxdWFsaWZpZXJzwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjQgLS0+CjxnIGlkPSJlZGdlNSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuNDwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNNzMuMzgsLTEyNi40OUM4Ni44NywtMTE0LjE0IDEwNS44NCwtOTguMjEgMTI0LjY3LC04Ny4yIDE2MC45NCwtNjYgMjA0Ljc4LC00OS43MSAyNDEuNjcsLTM4LjI4Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjI0Mi4wMiwtNDAuODQgMjQ4LjI2LC0zNi4yNyAyNDAuNTMsLTM1Ljk1IDI0Mi4wMiwtNDAuODQiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMjQuNjciIHk9Ii04OS41IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBwcm92ZW5hbmNlwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wIC0tPgo8ZyBpZD0ibm9kZTEiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4wPC90aXRsZT4KPHBhdGggZmlsbD0iI2NiZTNlOSIgc3Ryb2tlPSIjMzE1YTY4IiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTk0LjY3LC0xNjNDOTQuNjcsLTE2MyAxMiwtMTYzIDEyLC0xNjMgNiwtMTYzIDAsLTE1NyAwLC0xNTEgMCwtMTUxIDAsLTEzOSAwLC0xMzkgMCwtMTMzIDYsLTEyNyAxMiwtMTI3IDEyLC0xMjcgOTQuNjcsLTEyNyA5NC42NywtMTI3IDEwMC42NywtMTI3IDEwNi42NywtMTMzIDEwNi42NywtMTM5IDEwNi42NywtMTM5IDEwNi42NywtMTUxIDEwNi42NywtMTUxIDEwNi42NywtMTU3IDEwMC42NywtMTYzIDk0LjY3LC0xNjMiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMi4yNCIgeT0iLTE0MS42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE2M2M0OCI+QXNzb2NpYXRpb248L3RleHQ+CjwvZz4KPCEtLSBuMSAtLT4KPGcgaWQ9Im5vZGUyIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMTwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik00MDAuMzYsLTI0Ny40MkM0MDAuMzYsLTI0Ny40MiAyNDAuMzMsLTI0Ny40MiAyNDAuMzMsLTI0Ny40MiAyMzQuMzMsLTI0Ny40MiAyMjguMzMsLTI0MS40MiAyMjguMzMsLTIzNS40MiAyMjguMzMsLTIzNS40MiAyMjguMzMsLTIxNC41OCAyMjguMzMsLTIxNC41OCAyMjguMzMsLTIwOC41OCAyMzQuMzMsLTIwMi41OCAyNDAuMzMsLTIwMi41OCAyNDAuMzMsLTIwMi41OCA0MDAuMzYsLTIwMi41OCA0MDAuMzYsLTIwMi41OCA0MDYuMzYsLTIwMi41OCA0MTIuMzYsLTIwOC41OCA0MTIuMzYsLTIxNC41OCA0MTIuMzYsLTIxNC41OCA0MTIuMzYsLTIzNS40MiA0MTIuMzYsLTIzNS40MiA0MTIuMzYsLTI0MS40MiA0MDYuMzYsLTI0Ny40MiA0MDAuMzYsLTI0Ny40MiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjI0MC41NyIgeT0iLTIyNy40NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+RW52aXJvbm1lbnRhbCB2YXJpYWJsZTwvdGV4dD4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyODMuMjciIHk9Ii0yMTIuOTUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPm9yIHByb2Nlc3M8L3RleHQ+CjwvZz4KPCEtLSBuMiAtLT4KPGcgaWQ9Im5vZGUzIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMjwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0zNjEuNjcsLTE3MS40MkMzNjEuNjcsLTE3MS40MiAyNzkuMDIsLTE3MS40MiAyNzkuMDIsLTE3MS40MiAyNzMuMDIsLTE3MS40MiAyNjcuMDIsLTE2NS40MiAyNjcuMDIsLTE1OS40MiAyNjcuMDIsLTE1OS40MiAyNjcuMDIsLTEzOC41OCAyNjcuMDIsLTEzOC41OCAyNjcuMDIsLTEzMi41OCAyNzMuMDIsLTEyNi41OCAyNzkuMDIsLTEyNi41OCAyNzkuMDIsLTEyNi41OCAzNjEuNjcsLTEyNi41OCAzNjEuNjcsLTEyNi41OCAzNjcuNjcsLTEyNi41OCAzNzMuNjcsLTEzMi41OCAzNzMuNjcsLTEzOC41OCAzNzMuNjcsLTEzOC41OCAzNzMuNjcsLTE1OS40MiAzNzMuNjcsLTE1OS40MiAzNzMuNjcsLTE2NS40MiAzNjcuNjcsLTE3MS40MiAzNjEuNjcsLTE3MS40MiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjI4NC4wOCIgeT0iLTE1MS40NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+RWNvbG9naWNhbDwvdGV4dD4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyNzkuMjYiIHk9Ii0xMzYuOTUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPnJlbGF0aW9uc2hpcDwvdGV4dD4KPC9nPgo8IS0tIG4zIC0tPgo8ZyBpZD0ibm9kZTQiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4zPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTM4OS40NiwtMTAzLjQyQzM4OS40NiwtMTAzLjQyIDI1MS4yMywtMTAzLjQyIDI1MS4yMywtMTAzLjQyIDI0NS4yMywtMTAzLjQyIDIzOS4yMywtOTcuNDIgMjM5LjIzLC05MS40MiAyMzkuMjMsLTkxLjQyIDIzOS4yMywtNzAuNTggMjM5LjIzLC03MC41OCAyMzkuMjMsLTY0LjU4IDI0NS4yMywtNTguNTggMjUxLjIzLC01OC41OCAyNTEuMjMsLTU4LjU4IDM4OS40NiwtNTguNTggMzg5LjQ2LC01OC41OCAzOTUuNDYsLTU4LjU4IDQwMS40NiwtNjQuNTggNDAxLjQ2LC03MC41OCA0MDEuNDYsLTcwLjU4IDQwMS40NiwtOTEuNDIgNDAxLjQ2LC05MS40MiA0MDEuNDYsLTk3LjQyIDM5NS40NiwtMTAzLjQyIDM4OS40NiwtMTAzLjQyIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjUxLjQ3IiB5PSItODMuNDUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPkNvbnRleHQgb3IgZGlyZWN0aW9uPC90ZXh0Pgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjI4Ni4xMSIgeT0iLTY4Ljk1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5vZiBjaGFuZ2U8L3RleHQ+CjwvZz4KPCEtLSBuNCAtLT4KPGcgaWQ9Im5vZGU1IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uNDwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0zNzguMjEsLTM2QzM3OC4yMSwtMzYgMjYyLjQ4LC0zNiAyNjIuNDgsLTM2IDI1Ni40OCwtMzYgMjUwLjQ4LC0zMCAyNTAuNDgsLTI0IDI1MC40OCwtMjQgMjUwLjQ4LC0xMiAyNTAuNDgsLTEyIDI1MC40OCwtNiAyNTYuNDgsMCAyNjIuNDgsMCAyNjIuNDgsMCAzNzguMjEsMCAzNzguMjEsMCAzODQuMjEsMCAzOTAuMjEsLTYgMzkwLjIxLC0xMiAzOTAuMjEsLTEyIDM5MC4yMSwtMjQgMzkwLjIxLC0yNCAzOTAuMjEsLTMwIDM4NC4yMSwtMzYgMzc4LjIxLC0zNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjI2Mi43MiIgeT0iLTE0LjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5FdmlkZW5jZSBzb3VyY2U8L3RleHQ+CjwvZz4KPC9nPgo8L3N2Zz4K",
  "figures/overview/glean-dynamic-event-knowledge-graphs.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSIxMjA0Igogdmlld0JveD0iMC4wMCAwLjAwIDQwNS4wMCAyNTAuMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgo8ZyBpZD0iZ3JhcGgwIiBjbGFzcz0iZ3JhcGgiIHRyYW5zZm9ybT0ic2NhbGUoMSAxKSByb3RhdGUoMCkgdHJhbnNsYXRlKDE0LjQgMjM1LjQpIj4KPHRpdGxlPk92ZXJ2aWV3PC90aXRsZT4KPHBvbHlnb24gZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBwb2ludHM9Ii0xNC40LDE0LjQgLTE0LjQsLTIzNS40IDM5MC43MiwtMjM1LjQgMzkwLjcyLDE0LjQgLTE0LjQsMTQuNCIvPgo8IS0tIG4wJiM0NTsmZ3Q7bjEgLS0+CjxnIGlkPSJlZGdlMSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNNzQuMywtMTQ1LjUzQzg3Ljk5LC0xNTguNjkgMTA4LjE5LC0xNzUuNDggMTI5LjQ5LC0xODQgMTgxLjA4LC0yMDQuNjMgMjQ2LjEsLTIwNi43NyAyODYuOTgsLTIwNS41NiIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIyODYuOSwtMjA4LjEyIDI5NC4xLC0yMDUuMjkgMjg2LjcxLC0yMDMuMDEgMjg2LjksLTIwOC4xMiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjE1NS43IiB5PSItMjA4LjA0IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBzdWJqZWN0IChzKcKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O24xIC0tPgo8ZyBpZD0iZWRnZTIiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjE8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTExMS45MywtMTM4LjU1QzExNy44NSwtMTM5Ljc0IDEyMy43OSwtMTQwLjkxIDEyOS40OSwtMTQyIDE4Ny41NywtMTUzLjEzIDIwNC45MiwtMTQ1LjAzIDI2MC41MSwtMTY1LjIgMjcxLjA4LC0xNjkuMDMgMjgxLjkxLC0xNzQuNSAyOTEuNjYsLTE4MC4xIi8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjI5MC4xNiwtMTgyLjE3IDI5Ny43NCwtMTgzLjcgMjkyLjc3LC0xNzcuNzggMjkwLjE2LC0xODIuMTciLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxNTguMjUiIHk9Ii0xNjcuNSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgb2JqZWN0IChvKcKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O24yIC0tPgo8ZyBpZD0iZWRnZTMiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjI8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTExMS43MywtMTI1LjFDMTUyLjc3LC0xMjQuMTUgMjEwLjIxLC0xMjMuODMgMjYwLjUxLC0xMjcuMiAyNjMuMzksLTEyNy4zOSAyNjYuMzMsLTEyNy42MyAyNjkuMywtMTI3LjkxIi8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjI2OS4wMiwtMTMwLjQ1IDI3Ni41NCwtMTI4LjY1IDI2OS41NCwtMTI1LjM2IDI2OS4wMiwtMTMwLjQ1Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTU2LjAyIiB5PSItMTI5LjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoHJlbGF0aW9uIChyKcKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O24zIC0tPgo8ZyBpZD0iZWRnZTQiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgc3Ryb2tlLWRhc2hhcnJheT0iNSwyIiBkPSJNMTExLjczLC0xMDkuNThDMTE3LjY5LC0xMDcuOTggMTIzLjcsLTEwNi40OCAxMjkuNDksLTEwNS4yIDE3Ni44NCwtOTQuNzggMjMxLjQ4LC04Ny4zIDI3MS4xNywtODIuNjgiLz4KPHBvbHlnb24gZmlsbD0iIzY5NzQ4MCIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMjcxLjIzLC04NS4yNSAyNzguMiwtODEuODggMjcwLjY1LC04MC4xNyAyNzEuMjMsLTg1LjI1Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTQ4LjY4IiB5PSItMTA3LjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzNlNDk1NCI+wqDCoHRpbWVzdGFtcCAodCnCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAmIzQ1OyZndDtuNCAtLT4KPGcgaWQ9ImVkZ2U1IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O240PC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHN0cm9rZS1kYXNoYXJyYXk9IjUsMiIgZD0iTTczLjU1LC0xMDguNjRDODcuMjksLTk0LjcxIDEwNy45MiwtNzYuMTUgMTI5LjQ5LC02NS4yIDE3NC4zMiwtNDIuNDQgMjMwLjUyLC0zMC4zOCAyNzEuMzksLTI0LjE3Ii8+Cjxwb2x5Z29uIGZpbGw9IiM2OTc0ODAiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjI3MS41NywtMjYuNzIgMjc4LjQyLC0yMy4xNCAyNzAuODMsLTIxLjY3IDI3MS41NywtMjYuNzIiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMjkuNDkiIHk9Ii02Ny41IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMzZTQ5NTQiPsKgwqBhc3NvY2lhdGVkIHN1bW1hcnnCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAgLS0+CjxnIGlkPSJub2RlMSIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjA8L3RpdGxlPgo8cGF0aCBmaWxsPSIjY2JlM2U5IiBzdHJva2U9IiMzMTVhNjgiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNOTkuNDksLTE0NUM5OS40OSwtMTQ1IDEyLC0xNDUgMTIsLTE0NSA2LC0xNDUgMCwtMTM5IDAsLTEzMyAwLC0xMzMgMCwtMTIxIDAsLTEyMSAwLC0xMTUgNiwtMTA5IDEyLC0xMDkgMTIsLTEwOSA5OS40OSwtMTA5IDk5LjQ5LC0xMDkgMTA1LjQ5LC0xMDkgMTExLjQ5LC0xMTUgMTExLjQ5LC0xMjEgMTExLjQ5LC0xMjEgMTExLjQ5LC0xMzMgMTExLjQ5LC0xMzMgMTExLjQ5LC0xMzkgMTA1LjQ5LC0xNDUgOTkuNDksLTE0NSIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjEyLjI0IiB5PSItMTIzLjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTYzYzQ4Ij5Db2RlZCBldmVudDwvdGV4dD4KPC9nPgo8IS0tIG4xIC0tPgo8ZyBpZD0ibm9kZTIiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4xPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTM0Ni41OSwtMjIxQzM0Ni41OSwtMjIxIDMwOC4yNCwtMjIxIDMwOC4yNCwtMjIxIDMwMi4yNCwtMjIxIDI5Ni4yNCwtMjE1IDI5Ni4yNCwtMjA5IDI5Ni4yNCwtMjA5IDI5Ni4yNCwtMTk3IDI5Ni4yNCwtMTk3IDI5Ni4yNCwtMTkxIDMwMi4yNCwtMTg1IDMwOC4yNCwtMTg1IDMwOC4yNCwtMTg1IDM0Ni41OSwtMTg1IDM0Ni41OSwtMTg1IDM1Mi41OSwtMTg1IDM1OC41OSwtMTkxIDM1OC41OSwtMTk3IDM1OC41OSwtMTk3IDM1OC41OSwtMjA5IDM1OC41OSwtMjA5IDM1OC41OSwtMjE1IDM1Mi41OSwtMjIxIDM0Ni41OSwtMjIxIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMzA4LjQ4IiB5PSItMTk5LjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5BY3RvcjwvdGV4dD4KPC9nPgo8IS0tIG4yIC0tPgo8ZyBpZD0ibm9kZTMiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4yPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTM2NC4zMiwtMTU0QzM2NC4zMiwtMTU0IDI5MC41MSwtMTU0IDI5MC41MSwtMTU0IDI4NC41MSwtMTU0IDI3OC41MSwtMTQ4IDI3OC41MSwtMTQyIDI3OC41MSwtMTQyIDI3OC41MSwtMTMwIDI3OC41MSwtMTMwIDI3OC41MSwtMTI0IDI4NC41MSwtMTE4IDI5MC41MSwtMTE4IDI5MC41MSwtMTE4IDM2NC4zMiwtMTE4IDM2NC4zMiwtMTE4IDM3MC4zMiwtMTE4IDM3Ni4zMiwtMTI0IDM3Ni4zMiwtMTMwIDM3Ni4zMiwtMTMwIDM3Ni4zMiwtMTQyIDM3Ni4zMiwtMTQyIDM3Ni4zMiwtMTQ4IDM3MC4zMiwtMTU0IDM2NC4zMiwtMTU0Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjkwLjc1IiB5PSItMTMyLjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5FdmVudCB0eXBlPC90ZXh0Pgo8L2c+CjwhLS0gbjMgLS0+CjxnIGlkPSJub2RlNCIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZjBmMWYzIiBzdHJva2U9IiM3NzgyOGMiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMzYyLjcxLC05NUMzNjIuNzEsLTk1IDI5Mi4xMSwtOTUgMjkyLjExLC05NSAyODYuMTEsLTk1IDI4MC4xMSwtODkgMjgwLjExLC04MyAyODAuMTEsLTgzIDI4MC4xMSwtNzEgMjgwLjExLC03MSAyODAuMTEsLTY1IDI4Ni4xMSwtNTkgMjkyLjExLC01OSAyOTIuMTEsLTU5IDM2Mi43MSwtNTkgMzYyLjcxLC01OSAzNjguNzEsLTU5IDM3NC43MSwtNjUgMzc0LjcxLC03MSAzNzQuNzEsLTcxIDM3NC43MSwtODMgMzc0LjcxLC04MyAzNzQuNzEsLTg5IDM2OC43MSwtOTUgMzYyLjcxLC05NSIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjI5Mi4zNSIgeT0iLTczLjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMzIzZjRiIj5UaW1lIHNsaWNlPC90ZXh0Pgo8L2c+CjwhLS0gbjQgLS0+CjxnIGlkPSJub2RlNSIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjQ8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZjBmMWYzIiBzdHJva2U9IiM3NzgyOGMiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMzYyLjMsLTM2QzM2Mi4zLC0zNiAyOTIuNTIsLTM2IDI5Mi41MiwtMzYgMjg2LjUyLC0zNiAyODAuNTIsLTMwIDI4MC41MiwtMjQgMjgwLjUyLC0yNCAyODAuNTIsLTEyIDI4MC41MiwtMTIgMjgwLjUyLC02IDI4Ni41MiwwIDI5Mi41MiwwIDI5Mi41MiwwIDM2Mi4zLDAgMzYyLjMsMCAzNjguMywwIDM3NC4zLC02IDM3NC4zLC0xMiAzNzQuMywtMTIgMzc0LjMsLTI0IDM3NC4zLC0yNCAzNzQuMywtMzAgMzY4LjMsLTM2IDM2Mi4zLC0zNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjI5Mi43NiIgeT0iLTE0LjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMzIzZjRiIj5FdmVudCB0ZXh0PC90ZXh0Pgo8L2c+CjwvZz4KPC9zdmc+Cg==",
  "figures/overview/llm4geopolitics.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSIxNzU5Igogdmlld0JveD0iMC4wMCAwLjAwIDM1Ny4wMCAzMjIuMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgo8ZyBpZD0iZ3JhcGgwIiBjbGFzcz0iZ3JhcGgiIHRyYW5zZm9ybT0ic2NhbGUoMSAxKSByb3RhdGUoMCkgdHJhbnNsYXRlKDE0LjQgMzA3LjgpIj4KPHRpdGxlPk92ZXJ2aWV3PC90aXRsZT4KPHBvbHlnb24gZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBwb2ludHM9Ii0xNC40LDE0LjQgLTE0LjQsLTMwNy44IDM0Mi4zMywtMzA3LjggMzQyLjMzLDE0LjQgLTE0LjQsMTQuNCIvPgo8IS0tIG4wJiM0NTsmZ3Q7bjAgLS0+CjxnIGlkPSJlZGdlNyIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMDwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMjAwLjU4LC0yODMuNDRDMjEzLjEzLC0yODMuMjcgMjIyLjk5LC0yODAuNTkgMjIyLjk5LC0yNzUuNCAyMjIuOTksLTI3MS41IDIxNy40NSwtMjY5LjAyIDIwOS4zOCwtMjY3Ljk2Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjIwOS43NSwtMjY1LjQyIDIwMi4zLC0yNjcuNDggMjA5LjQxLC0yNzAuNTIgMjA5Ljc1LC0yNjUuNDIiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyMjIuOTkiIHk9Ii0yNzAuOCIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgYm9yZGVyc8KgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O24xIC0tPgo8ZyBpZD0iZWRnZTEiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjE8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTExOS40OCwtMjU5LjUxQzEwNy45NywtMjU0LjE4IDk1Ljg3LC0yNDcuNDYgODUuOTQsLTIzOS40IDc3LjczLC0yMzIuNzMgNzAuMzEsLTIyMy44NyA2NC4zMSwtMjE1LjUzIi8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjY2LjQzLC0yMTQuMSA2MC4yLC0yMDkuNTIgNjIuMjEsLTIxNi45OSA2Ni40MywtMjE0LjEiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI4NS45NCIgeT0iLTIyNy45IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBoYXNHRFDCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAmIzQ1OyZndDtuMiAtLT4KPGcgaWQ9ImVkZ2UyIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24yPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0xNTkuOTYsLTI1Ny4wNEMxNTkuOTYsLTI0NS40NiAxNTkuOTYsLTIzMC4wMyAxNTkuOTYsLTIxNi45NiIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIxNjIuNTIsLTIxNi45NyAxNTkuOTYsLTIwOS42NyAxNTcuNDEsLTIxNi45NyAxNjIuNTIsLTIxNi45NyIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjE1OS45NiIgeT0iLTIyNy45IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBoYXNHUEnCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAmIzQ1OyZndDtuNiAtLT4KPGcgaWQ9ImVkZ2U4IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O242PC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHN0cm9rZS1kYXNoYXJyYXk9IjUsMiIgZD0iTTIwMC4zNiwtMjU3LjQzQzIxMC4yMSwtMjUyLjM3IDIyMC4zNywtMjQ2LjMgMjI4Ljk2LC0yMzkuNCAyMzcuNTUsLTIzMi41IDI0NS41NiwtMjIzLjQ5IDI1Mi4xMiwtMjE1LjEiLz4KPHBvbHlnb24gZmlsbD0iIzY5NzQ4MCIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMjU0LjEyLC0yMTYuNyAyNTYuNDYsLTIwOS4zMyAyNTAuMDMsLTIxMy42MyAyNTQuMTIsLTIxNi43Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjQyLjciIHk9Ii0yMjcuOSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjM2U0OTU0Ij7CoMKgSVNPIGNvZGXCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjEmIzQ1OyZndDtuMyAtLT4KPGcgaWQ9ImVkZ2UzIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMSYjNDU7Jmd0O24zPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjM2Y1ZTY5IiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0zNC40NCwtMTcxLjIyQzI4LjIzLC0xNjEuNTkgMjMuNjQsLTE0OS42MiAyOS42LC0xMzkuOCAzMy43MiwtMTMzLjAyIDM5LjYzLC0xMjcuNDkgNDYuMjYsLTEyMyIvPgo8cG9seWdvbiBmaWxsPSJub25lIiBzdHJva2U9IiMzZjVlNjkiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSI0Ny4yNywtMTI1LjM3IDUyLjIsLTExOS40MiA0NC42MywtMTIxIDQ3LjI3LC0xMjUuMzciLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyOS42IiB5PSItMTQyLjEiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoHJkZnM6c3ViQ2xhc3NPZsKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMiYjNDU7Jmd0O24zIC0tPgo8ZyBpZD0iZWRnZTQiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4yJiM0NTsmZ3Q7bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzZjVlNjkiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTE1NC4zMiwtMTcxLjM0QzE1MC42LC0xNjEuNTEgMTQ1LjEsLTE0OS4zMSAxMzcuOTYsLTEzOS44IDEzNC44NywtMTM1LjY4IDEzMS4yLC0xMzEuNzEgMTI3LjM2LC0xMjguMDIiLz4KPHBvbHlnb24gZmlsbD0ibm9uZSIgc3Ryb2tlPSIjM2Y1ZTY5IiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMTI5LjIxLC0xMjYuMjQgMTIyLjA4LC0xMjMuMjQgMTI1Ljc4LC0xMzAuMDMgMTI5LjIxLC0xMjYuMjQiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxNDYuNDIiIHk9Ii0xNDIuMSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgcmRmczpzdWJDbGFzc09mwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4zJiM0NTsmZ3Q7bjQgLS0+CjxnIGlkPSJlZGdlNSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjMmIzQ1OyZndDtuNDwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNNTMuNjgsLTg5LjU3QzQzLjcsLTg0LjQgMzQuMjksLTc3LjM1IDI4LjM4LC02Ny44IDI0LjI4LC02MS4xNyAyMy4wNywtNTMgMjMuMjEsLTQ1LjI2Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjI1Ljc0LC00NS42OCAyMy43NiwtMzguMiAyMC42NSwtNDUuMjggMjUuNzQsLTQ1LjY4Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjguMzgiIHk9Ii01Ni4zIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBtZWFzdXJlZEluWWVhcsKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMyYjNDU7Jmd0O241IC0tPgo8ZyBpZD0iZWRnZTYiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4zJiM0NTsmZ3Q7bjU8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgc3Ryb2tlLWRhc2hhcnJheT0iNSwyIiBkPSJNMTIxLjY0LC04NS40QzEyOC4wNiwtODAuMTggMTM0LjY1LC03NC4xNSAxMzkuOTYsLTY3LjggMTQ1Ljg2LC02MC43NCAxNTEuMSwtNTIuMiAxNTUuMzYsLTQ0LjI1Ii8+Cjxwb2x5Z29uIGZpbGw9IiM2OTc0ODAiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjE1Ny42MSwtNDUuNDcgMTU4LjY0LC0zNy44MSAxNTMuMDUsLTQzLjE1IDE1Ny42MSwtNDUuNDciLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxNDkuNjkiIHk9Ii01Ni4zIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMzZTQ5NTQiPsKgwqBzY2FsYXIgdmFsdWXCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAgLS0+CjxnIGlkPSJub2RlMSIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjA8L3RpdGxlPgo8cGF0aCBmaWxsPSIjY2JlM2U5IiBzdHJva2U9IiMzMTVhNjgiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMTg3Ljk5LC0yOTMuNEMxODcuOTksLTI5My40IDEzMS45MywtMjkzLjQgMTMxLjkzLC0yOTMuNCAxMjUuOTMsLTI5My40IDExOS45MywtMjg3LjQgMTE5LjkzLC0yODEuNCAxMTkuOTMsLTI4MS40IDExOS45MywtMjY5LjQgMTE5LjkzLC0yNjkuNCAxMTkuOTMsLTI2My40IDEyNS45MywtMjU3LjQgMTMxLjkzLC0yNTcuNCAxMzEuOTMsLTI1Ny40IDE4Ny45OSwtMjU3LjQgMTg3Ljk5LC0yNTcuNCAxOTMuOTksLTI1Ny40IDE5OS45OSwtMjYzLjQgMTk5Ljk5LC0yNjkuNCAxOTkuOTksLTI2OS40IDE5OS45OSwtMjgxLjQgMTk5Ljk5LC0yODEuNCAxOTkuOTksLTI4Ny40IDE5My45OSwtMjkzLjQgMTg3Ljk5LC0yOTMuNCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjEzMi4xNyIgeT0iLTI3Mi4wNSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE2M2M0OCI+Q291bnRyeTwvdGV4dD4KPC9nPgo8IS0tIG4xIC0tPgo8ZyBpZD0ibm9kZTIiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4xPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTY0LjkxLC0yMDcuNkM2NC45MSwtMjA3LjYgMzMuMDEsLTIwNy42IDMzLjAxLC0yMDcuNiAyNy4wMSwtMjA3LjYgMjEuMDEsLTIwMS42IDIxLjAxLC0xOTUuNiAyMS4wMSwtMTk1LjYgMjEuMDEsLTE4My42IDIxLjAxLC0xODMuNiAyMS4wMSwtMTc3LjYgMjcuMDEsLTE3MS42IDMzLjAxLC0xNzEuNiAzMy4wMSwtMTcxLjYgNjQuOTEsLTE3MS42IDY0LjkxLC0xNzEuNiA3MC45MSwtMTcxLjYgNzYuOTEsLTE3Ny42IDc2LjkxLC0xODMuNiA3Ni45MSwtMTgzLjYgNzYuOTEsLTE5NS42IDc2LjkxLC0xOTUuNiA3Ni45MSwtMjAxLjYgNzAuOTEsLTIwNy42IDY0LjkxLC0yMDcuNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjMzLjI1IiB5PSItMTg2LjI1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5HRFA8L3RleHQ+CjwvZz4KPCEtLSBuMiAtLT4KPGcgaWQ9Im5vZGUzIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMjwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0xNzQuOTYsLTIwNy42QzE3NC45NiwtMjA3LjYgMTQ0Ljk2LC0yMDcuNiAxNDQuOTYsLTIwNy42IDEzOC45NiwtMjA3LjYgMTMyLjk2LC0yMDEuNiAxMzIuOTYsLTE5NS42IDEzMi45NiwtMTk1LjYgMTMyLjk2LC0xODMuNiAxMzIuOTYsLTE4My42IDEzMi45NiwtMTc3LjYgMTM4Ljk2LC0xNzEuNiAxNDQuOTYsLTE3MS42IDE0NC45NiwtMTcxLjYgMTc0Ljk2LC0xNzEuNiAxNzQuOTYsLTE3MS42IDE4MC45NiwtMTcxLjYgMTg2Ljk2LC0xNzcuNiAxODYuOTYsLTE4My42IDE4Ni45NiwtMTgzLjYgMTg2Ljk2LC0xOTUuNiAxODYuOTYsLTE5NS42IDE4Ni45NiwtMjAxLjYgMTgwLjk2LC0yMDcuNiAxNzQuOTYsLTIwNy42Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTQ3LjQ3IiB5PSItMTg2LjI1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5HUEk8L3RleHQ+CjwvZz4KPCEtLSBuMyAtLT4KPGcgaWQ9Im5vZGU0IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMzwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0xMjcuODIsLTEyMS44QzEyNy44MiwtMTIxLjggNjYuMTEsLTEyMS44IDY2LjExLC0xMjEuOCA2MC4xMSwtMTIxLjggNTQuMTEsLTExNS44IDU0LjExLC0xMDkuOCA1NC4xMSwtMTA5LjggNTQuMTEsLTk3LjggNTQuMTEsLTk3LjggNTQuMTEsLTkxLjggNjAuMTEsLTg1LjggNjYuMTEsLTg1LjggNjYuMTEsLTg1LjggMTI3LjgyLC04NS44IDEyNy44MiwtODUuOCAxMzMuODIsLTg1LjggMTM5LjgyLC05MS44IDEzOS44MiwtOTcuOCAxMzkuODIsLTk3LjggMTM5LjgyLC0xMDkuOCAxMzkuODIsLTEwOS44IDEzOS44MiwtMTE1LjggMTMzLjgyLC0xMjEuOCAxMjcuODIsLTEyMS44Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNjYuMzUiIHk9Ii0xMDAuNDUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPkluZGljYXRvcjwvdGV4dD4KPC9nPgo8IS0tIG40IC0tPgo8ZyBpZD0ibm9kZTUiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm40PC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTQzLjkyLC0zNkM0My45MiwtMzYgMTIsLTM2IDEyLC0zNiA2LC0zNiAwLC0zMCAwLC0yNCAwLC0yNCAwLC0xMiAwLC0xMiAwLC02IDYsMCAxMiwwIDEyLDAgNDMuOTIsMCA0My45MiwwIDQ5LjkyLDAgNTUuOTIsLTYgNTUuOTIsLTEyIDU1LjkyLC0xMiA1NS45MiwtMjQgNTUuOTIsLTI0IDU1LjkyLC0zMCA0OS45MiwtMzYgNDMuOTIsLTM2Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTIuMjQiIHk9Ii0xNC42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+WWVhcjwvdGV4dD4KPC9nPgo8IS0tIG41IC0tPgo8ZyBpZD0ibm9kZTYiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm41PC90aXRsZT4KPHBhdGggZmlsbD0iI2YwZjFmMyIgc3Ryb2tlPSIjNzc4MjhjIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTIxNi43NywtMzZDMjE2Ljc3LC0zNiAxMTcuMTYsLTM2IDExNy4xNiwtMzYgMTExLjE2LC0zNiAxMDUuMTYsLTMwIDEwNS4xNiwtMjQgMTA1LjE2LC0yNCAxMDUuMTYsLTEyIDEwNS4xNiwtMTIgMTA1LjE2LC02IDExMS4xNiwwIDExNy4xNiwwIDExNy4xNiwwIDIxNi43NywwIDIxNi43NywwIDIyMi43NywwIDIyOC43NywtNiAyMjguNzcsLTEyIDIyOC43NywtMTIgMjI4Ljc3LC0yNCAyMjguNzcsLTI0IDIyOC43NywtMzAgMjIyLjc3LC0zNiAyMTYuNzcsLTM2Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTE3LjQiIHk9Ii0xNC42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzMyM2Y0YiI+TnVtZXJpYyB2YWx1ZTwvdGV4dD4KPC9nPgo8IS0tIG42IC0tPgo8ZyBpZD0ibm9kZTciIGNsYXNzPSJub2RlIj4KPHRpdGxlPm42PC90aXRsZT4KPHBhdGggZmlsbD0iI2YwZjFmMyIgc3Ryb2tlPSIjNzc4MjhjIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTMxNS45MywtMjA3LjZDMzE1LjkzLC0yMDcuNiAyMjIsLTIwNy42IDIyMiwtMjA3LjYgMjE2LC0yMDcuNiAyMTAsLTIwMS42IDIxMCwtMTk1LjYgMjEwLC0xOTUuNiAyMTAsLTE4My42IDIxMCwtMTgzLjYgMjEwLC0xNzcuNiAyMTYsLTE3MS42IDIyMiwtMTcxLjYgMjIyLC0xNzEuNiAzMTUuOTMsLTE3MS42IDMxNS45MywtMTcxLjYgMzIxLjkzLC0xNzEuNiAzMjcuOTMsLTE3Ny42IDMyNy45MywtMTgzLjYgMzI3LjkzLC0xODMuNiAzMjcuOTMsLTE5NS42IDMyNy45MywtMTk1LjYgMzI3LjkzLC0yMDEuNiAzMjEuOTMsLTIwNy42IDMxNS45MywtMjA3LjYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyMjIuMjQiIHk9Ii0xODYuMjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMzMjNmNGIiPkNvdW50cnkgY29kZTwvdGV4dD4KPC9nPgo8L2c+Cjwvc3ZnPgo=",
  "figures/overview/formal-geographic-knowledge-graph-model.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSIxNTEzIgogdmlld0JveD0iMC4wMCAwLjAwIDQxNS4wMCAzMjIuMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgo8ZyBpZD0iZ3JhcGgwIiBjbGFzcz0iZ3JhcGgiIHRyYW5zZm9ybT0ic2NhbGUoMSAxKSByb3RhdGUoMCkgdHJhbnNsYXRlKDE0LjQgMzA3LjgpIj4KPHRpdGxlPk92ZXJ2aWV3PC90aXRsZT4KPHBvbHlnb24gZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBwb2ludHM9Ii0xNC40LDE0LjQgLTE0LjQsLTMwNy44IDQwMC4xNSwtMzA3LjggNDAwLjE1LDE0LjQgLTE0LjQsMTQuNCIvPgo8IS0tIG4wJiM0NTsmZ3Q7bjEgLS0+CjxnIGlkPSJlZGdlMSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMjMwLjI2LC0xNzEuMDJDMjI1LjYxLC0xNjEuMSAyMTguODYsLTE0OC45IDIxMC40NSwtMTM5LjggMjA1LjkyLC0xMzQuOSAyMDAuNTgsLTEzMC4zNyAxOTUuMDUsLTEyNi4zIi8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjE5Ni44NywtMTI0LjQ1IDE4OS40MiwtMTIyLjM4IDE5My45NSwtMTI4LjY1IDE5Ni44NywtMTI0LjQ1Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjIwLjU1IiB5PSItMTQyLjEiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoGlzIHJlcHJlc2VudGVkIGJ5wqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4xJiM0NTsmZ3Q7bjIgLS0+CjxnIGlkPSJlZGdlMiIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjEmIzQ1OyZndDtuMjwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMTI3LjAyLC05Ny4zNEMxMDcuNDQsLTkyLjQ3IDgyLjU2LC04My41NyA2NS41MSwtNjcuOCA1OC43NywtNjEuNTcgNTMuODEsLTUyLjk2IDUwLjI2LC00NC43Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjUyLjY3LC00My44NSA0Ny42NywtMzcuOTUgNDcuOSwtNDUuNjkgNTIuNjcsLTQzLjg1Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNjUuNTEiIHk9Ii01Ni4zIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBoYXMgbG9jYXRpb27CoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjEmIzQ1OyZndDtuMyAtLT4KPGcgaWQ9ImVkZ2UzIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMSYjNDU7Jmd0O24zPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHN0cm9rZS1kYXNoYXJyYXk9IjUsMiIgZD0iTTE1Ny40NSwtODUuNDRDMTU3LjQ1LC03My44NiAxNTcuNDUsLTU4LjQzIDE1Ny40NSwtNDUuMzYiLz4KPHBvbHlnb24gZmlsbD0iIzY5NzQ4MCIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMTYwLC00NS4zNyAxNTcuNDUsLTM4LjA3IDE1NC44OSwtNDUuMzcgMTYwLC00NS4zNyIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjE1Ny40NSIgeT0iLTU2LjMiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzNlNDk1NCI+wqDCoGhhcyB0aW1lwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4xJiM0NTsmZ3Q7bjQgLS0+CjxnIGlkPSJlZGdlNCIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjEmIzQ1OyZndDtuNDwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMTg3Ljg1LC05Mi4zNEMyMDEuMTYsLTg2LjY0IDIxNi4yNywtNzguNTIgMjI3LjQ1LC02Ny44IDIzNC4yNiwtNjEuMjcgMjM5LjgsLTUyLjYzIDI0NC4wNSwtNDQuNDQiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMjQ2LjI2LC00NS43NCAyNDcuMTIsLTM4LjA1IDI0MS42NSwtNDMuNTIgMjQ2LjI2LC00NS43NCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjIzNy45OCIgeT0iLTU2LjMiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoGhhcyBhdHRyaWJ1dGXCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjUmIzQ1OyZndDtuMSAtLT4KPGcgaWQ9ImVkZ2U1IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uNSYjNDU7Jmd0O24xPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik03NCwtMTcxLjAyQzcyLjUxLC0xNjEuMDkgNzIuNTEsLTE0OC44OSA3OC40MiwtMTM5LjggODcuNDcsLTEyNS45IDEwMy40MywtMTE3LjQ4IDExOC42NiwtMTEyLjM5Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjExOS4wOCwtMTE0Ljk0IDEyNS4zNCwtMTEwLjQgMTE3LjYxLC0xMTAuMDQgMTE5LjA4LC0xMTQuOTQiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI3OC40MiIgeT0iLTE0Mi4xIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBjb25uZWN0cyBzdWNjZXNzaXZlwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG42JiM0NTsmZ3Q7bjAgLS0+CjxnIGlkPSJlZGdlNiIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjYmIzQ1OyZndDtuMDwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMjM3LjQ1LC0yNTcuMDRDMjM3LjQ1LC0yNDUuNDYgMjM3LjQ1LC0yMzAuMDMgMjM3LjQ1LC0yMTYuOTYiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMjQwLC0yMTYuOTcgMjM3LjQ1LC0yMDkuNjcgMjM0Ljg5LC0yMTYuOTcgMjQwLC0yMTYuOTciLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyMzcuNDUiIHk9Ii0yMjcuOSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgbGlua3MgZ2VvZ3JhcGhpYyBvYmplY3RzwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wIC0tPgo8ZyBpZD0ibm9kZTEiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4wPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTMwMS4zNCwtMjA3LjZDMzAxLjM0LC0yMDcuNiAxNzMuNTYsLTIwNy42IDE3My41NiwtMjA3LjYgMTY3LjU2LC0yMDcuNiAxNjEuNTYsLTIwMS42IDE2MS41NiwtMTk1LjYgMTYxLjU2LC0xOTUuNiAxNjEuNTYsLTE4My42IDE2MS41NiwtMTgzLjYgMTYxLjU2LC0xNzcuNiAxNjcuNTYsLTE3MS42IDE3My41NiwtMTcxLjYgMTczLjU2LC0xNzEuNiAzMDEuMzQsLTE3MS42IDMwMS4zNCwtMTcxLjYgMzA3LjM0LC0xNzEuNiAzMTMuMzQsLTE3Ny42IDMxMy4zNCwtMTgzLjYgMzEzLjM0LC0xODMuNiAzMTMuMzQsLTE5NS42IDMxMy4zNCwtMTk1LjYgMzEzLjM0LC0yMDEuNiAzMDcuMzQsLTIwNy42IDMwMS4zNCwtMjA3LjYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxNzMuOCIgeT0iLTE4Ni4yNSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+R2VvZ3JhcGhpYyBvYmplY3Q8L3RleHQ+CjwvZz4KPCEtLSBuMSAtLT4KPGcgaWQ9Im5vZGUyIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMTwvdGl0bGU+CjxwYXRoIGZpbGw9IiNjYmUzZTkiIHN0cm9rZT0iIzMxNWE2OCIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0xNzUuNDIsLTEyMS44QzE3NS40MiwtMTIxLjggMTM5LjQ4LC0xMjEuOCAxMzkuNDgsLTEyMS44IDEzMy40OCwtMTIxLjggMTI3LjQ4LC0xMTUuOCAxMjcuNDgsLTEwOS44IDEyNy40OCwtMTA5LjggMTI3LjQ4LC05Ny44IDEyNy40OCwtOTcuOCAxMjcuNDgsLTkxLjggMTMzLjQ4LC04NS44IDEzOS40OCwtODUuOCAxMzkuNDgsLTg1LjggMTc1LjQyLC04NS44IDE3NS40MiwtODUuOCAxODEuNDIsLTg1LjggMTg3LjQyLC05MS44IDE4Ny40MiwtOTcuOCAxODcuNDIsLTk3LjggMTg3LjQyLC0xMDkuOCAxODcuNDIsLTEwOS44IDE4Ny40MiwtMTE1LjggMTgxLjQyLC0xMjEuOCAxNzUuNDIsLTEyMS44Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTM5LjcyIiB5PSItMTAwLjQ1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTYzYzQ4Ij5TdGF0ZTwvdGV4dD4KPC9nPgo8IS0tIG4yIC0tPgo8ZyBpZD0ibm9kZTMiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4yPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTcyLjg5LC0zNkM3Mi44OSwtMzYgMTIsLTM2IDEyLC0zNiA2LC0zNiAwLC0zMCAwLC0yNCAwLC0yNCAwLC0xMiAwLC0xMiAwLC02IDYsMCAxMiwwIDEyLDAgNzIuODksMCA3Mi44OSwwIDc4Ljg5LDAgODQuODksLTYgODQuODksLTEyIDg0Ljg5LC0xMiA4NC44OSwtMjQgODQuODksLTI0IDg0Ljg5LC0zMCA3OC44OSwtMzYgNzIuODksLTM2Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTIuMjQiIHk9Ii0xNC42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+TG9jYXRpb248L3RleHQ+CjwvZz4KPCEtLSBuMyAtLT4KPGcgaWQ9Im5vZGU0IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMzwvdGl0bGU+CjxwYXRoIGZpbGw9IiNmMGYxZjMiIHN0cm9rZT0iIzc3ODI4YyIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0xNzQuNjEsLTM2QzE3NC42MSwtMzYgMTQwLjI5LC0zNiAxNDAuMjksLTM2IDEzNC4yOSwtMzYgMTI4LjI5LC0zMCAxMjguMjksLTI0IDEyOC4yOSwtMjQgMTI4LjI5LC0xMiAxMjguMjksLTEyIDEyOC4yOSwtNiAxMzQuMjksMCAxNDAuMjksMCAxNDAuMjksMCAxNzQuNjEsMCAxNzQuNjEsMCAxODAuNjEsMCAxODYuNjEsLTYgMTg2LjYxLC0xMiAxODYuNjEsLTEyIDE4Ni42MSwtMjQgMTg2LjYxLC0yNCAxODYuNjEsLTMwIDE4MC42MSwtMzYgMTc0LjYxLC0zNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjE0MC41MyIgeT0iLTE0LjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMzIzZjRiIj5UaW1lPC90ZXh0Pgo8L2c+CjwhLS0gbjQgLS0+CjxnIGlkPSJub2RlNSIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjQ8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMjg0Ljg5LC0zNkMyODQuODksLTM2IDIyNCwtMzYgMjI0LC0zNiAyMTgsLTM2IDIxMiwtMzAgMjEyLC0yNCAyMTIsLTI0IDIxMiwtMTIgMjEyLC0xMiAyMTIsLTYgMjE4LDAgMjI0LDAgMjI0LDAgMjg0Ljg5LDAgMjg0Ljg5LDAgMjkwLjg5LDAgMjk2Ljg5LC02IDI5Ni44OSwtMTIgMjk2Ljg5LC0xMiAyOTYuODksLTI0IDI5Ni44OSwtMjQgMjk2Ljg5LC0zMCAyOTAuODksLTM2IDI4NC44OSwtMzYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyMjQuMjQiIHk9Ii0xNC42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+QXR0cmlidXRlPC90ZXh0Pgo8L2c+CjwhLS0gbjUgLS0+CjxnIGlkPSJub2RlNiIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjU8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMTA1LjI3LC0yMDcuNkMxMDUuMjcsLTIwNy42IDUxLjYyLC0yMDcuNiA1MS42MiwtMjA3LjYgNDUuNjIsLTIwNy42IDM5LjYyLC0yMDEuNiAzOS42MiwtMTk1LjYgMzkuNjIsLTE5NS42IDM5LjYyLC0xODMuNiAzOS42MiwtMTgzLjYgMzkuNjIsLTE3Ny42IDQ1LjYyLC0xNzEuNiA1MS42MiwtMTcxLjYgNTEuNjIsLTE3MS42IDEwNS4yNywtMTcxLjYgMTA1LjI3LC0xNzEuNiAxMTEuMjcsLTE3MS42IDExNy4yNywtMTc3LjYgMTE3LjI3LC0xODMuNiAxMTcuMjcsLTE4My42IDExNy4yNywtMTk1LjYgMTE3LjI3LC0xOTUuNiAxMTcuMjcsLTIwMS42IDExMS4yNywtMjA3LjYgMTA1LjI3LC0yMDcuNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjUxLjg2IiB5PSItMTg2LjI1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5DaGFuZ2U8L3RleHQ+CjwvZz4KPCEtLSBuNiAtLT4KPGcgaWQ9Im5vZGU3IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uNjwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0yNjYuMjksLTI5My40QzI2Ni4yOSwtMjkzLjQgMjA4LjYxLC0yOTMuNCAyMDguNjEsLTI5My40IDIwMi42MSwtMjkzLjQgMTk2LjYxLC0yODcuNCAxOTYuNjEsLTI4MS40IDE5Ni42MSwtMjgxLjQgMTk2LjYxLC0yNjkuNCAxOTYuNjEsLTI2OS40IDE5Ni42MSwtMjYzLjQgMjAyLjYxLC0yNTcuNCAyMDguNjEsLTI1Ny40IDIwOC42MSwtMjU3LjQgMjY2LjI5LC0yNTcuNCAyNjYuMjksLTI1Ny40IDI3Mi4yOSwtMjU3LjQgMjc4LjI5LC0yNjMuNCAyNzguMjksLTI2OS40IDI3OC4yOSwtMjY5LjQgMjc4LjI5LC0yODEuNCAyNzguMjksLTI4MS40IDI3OC4yOSwtMjg3LjQgMjcyLjI5LC0yOTMuNCAyNjYuMjksLTI5My40Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjA4Ljg1IiB5PSItMjcyLjA1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5SZWxhdGlvbjwvdGV4dD4KPC9nPgo8L2c+Cjwvc3ZnPgo=",
  "figures/overview/geographic-evolutionary-knowledge-graph.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSI5NjkiCiB2aWV3Qm94PSIwLjAwIDAuMDAgNTAzLjAwIDI1MC4wMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CjxnIGlkPSJncmFwaDAiIGNsYXNzPSJncmFwaCIgdHJhbnNmb3JtPSJzY2FsZSgxIDEpIHJvdGF0ZSgwKSB0cmFuc2xhdGUoMTQuNCAyMzUuOCkiPgo8dGl0bGU+T3ZlcnZpZXc8L3RpdGxlPgo8cG9seWdvbiBmaWxsPSIjZmZmZmZmIiBzdHJva2U9Im5vbmUiIHBvaW50cz0iLTE0LjQsMTQuNCAtMTQuNCwtMjM1LjggNDg4LjEyLC0yMzUuOCA0ODguMTIsMTQuNCAtMTQuNCwxNC40Ii8+CjwhLS0gbjAmIzQ1OyZndDtuMCAtLT4KPGcgaWQ9ImVkZ2U3IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24wPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0zMDIuMzMsLTIxMi42NkMzMTUuMTEsLTIxMi4xMyAzMjQuNzgsLTIwOS4wNCAzMjQuNzgsLTIwMy40IDMyNC43OCwtMTk5LjE3IDMxOS4zNCwtMTk2LjM4IDMxMS4yMywtMTk1LjAyIi8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjMxMS41NiwtMTkyLjQ5IDMwNC4wNSwtMTk0LjMxIDMxMS4wNiwtMTk3LjU3IDMxMS41NiwtMTkyLjQ5Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMzI0Ljc4IiB5PSItMTk4LjgiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoGxvZ2ljYWwgb3IgY2F1c2FsIHJlbGF0aW9uwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjEgLS0+CjxnIGlkPSJlZGdlMSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMjA1Ljg0LC0xOTEuNTZDMTg0LjQxLC0xODUuODIgMTU5LjI0LC0xNzcuNzggMTM3Ljc5LC0xNjcuNCAxMTUuNjUsLTE1Ni42OSA5Mi45NiwtMTQwLjc5IDc1Ljk0LC0xMjcuNyIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSI3Ny42OSwtMTI1LjgzIDcwLjM3LC0xMjMuMzUgNzQuNTQsLTEyOS44NiA3Ny42OSwtMTI1LjgzIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTM3Ljc5IiB5PSItMTU1LjkiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoHN1YmplY3Qgb3Igb2JqZWN0wqDCoDwvdGV4dD4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxNTAuMjYiIHk9Ii0xNDIuMSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgcGFydGljaXBhdGVzwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjIgLS0+CjxnIGlkPSJlZGdlMiIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMjwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMjUyLjgxLC0xODUuMDZDMjUyLjE2LC0xNzIuNDYgMjUxLjg0LC0xNTUuMDIgMjUzLjY1LC0xMzkuOCAyNTMuOTksLTEzNi44OCAyNTQuNSwtMTMzLjg2IDI1NS4wOSwtMTMwLjg2Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjI1Ny41NywtMTMxLjQ3IDI1Ni42OCwtMTIzLjc4IDI1Mi41OSwtMTMwLjM0IDI1Ny41NywtMTMxLjQ3Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjUzLjY1IiB5PSItMTQ5IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBoYXMgYWN0aXZpdHnCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAmIzQ1OyZndDtuMyAtLT4KPGcgaWQ9ImVkZ2UzIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24zPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0zMDEuOTcsLTE5Mi44MUMzMTUuNjEsLTE4Ny42MiAzMjguOTYsLTE3OS42NSAzMzcuMDksLTE2Ny40IDM1MC4zLC0xNDcuNDkgMzQ2LjQ3LC0xMDEuODMgMzI0LjA5LC01NCAzMjIuMzgsLTUwLjM0IDMyMC4xNiwtNDYuNzkgMzE3LjcsLTQzLjQzIi8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjMxOS43LC00MS44NCAzMTMuMTIsLTM3Ljc4IDMxNS43MywtNDUuMDYgMzE5LjcsLTQxLjg0Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMzQzLjk0IiB5PSItOTkuMiIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgb2NjdXJzIGR1cmluZ8KgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMSYjNDU7Jmd0O24xIC0tPgo8ZyBpZD0iZWRnZTYiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4xJiM0NTsmZ3Q7bjE8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTk2LjYsLTExMS43N0MxMDkuNDUsLTExMS4zMiAxMTkuMTgsLTEwOC42NiAxMTkuMTgsLTEwMy44IDExOS4xOCwtMTAwLjE2IDExMy43MSwtOTcuNzUgMTA1LjU1LC05Ni41OCIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIxMDUuODEsLTk0LjA0IDk4LjMyLC05NS45NyAxMDUuMzgsLTk5LjEzIDEwNS44MSwtOTQuMDQiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMTkuMTgiIHk9Ii05OS4yIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBldm9sdmVzIGludG/CoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjEmIzQ1OyZndDtuMyAtLT4KPGcgaWQ9ImVkZ2U0IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMSYjNDU7Jmd0O24zPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik05Ni41OSwtOTQuOTJDMTI2LjkxLC04OS4yIDE2Ni40NCwtODAuMjYgMjAwLjA5LC02Ny44IDIxOS42NiwtNjAuNTUgMjQwLjMzLC01MC4wMyAyNTcuMTksLTQwLjYxIi8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjI1OC4wNywtNDMuMDUgMjYzLjE1LC0zNy4yMiAyNTUuNTQsLTM4LjYgMjU4LjA3LC00My4wNSIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjIyOS4xOSIgeT0iLTU2LjMiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoGV4aXN0cyBkdXJpbmfCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjEmIzQ1OyZndDtuNCAtLT4KPGcgaWQ9ImVkZ2U1IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMSYjNDU7Jmd0O240PC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik00OC4wOSwtODUuNDRDNDguMDksLTczLjg2IDQ4LjA5LC01OC40MyA0OC4wOSwtNDUuMzYiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iNTAuNjUsLTQ1LjM3IDQ4LjA5LC0zOC4wNyA0NS41NCwtNDUuMzcgNTAuNjUsLTQ1LjM3Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNDguMDkiIHk9Ii01Ni4zIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBpbmNsdWRlcyBzcGF0aWFsIG9yIG90aGVywqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wIC0tPgo8ZyBpZD0ibm9kZTEiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4wPC90aXRsZT4KPHBhdGggZmlsbD0iI2NiZTNlOSIgc3Ryb2tlPSIjMzE1YTY4IiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTI4OS43OCwtMjIxLjRDMjg5Ljc4LC0yMjEuNCAyMTguNCwtMjIxLjQgMjE4LjQsLTIyMS40IDIxMi40LC0yMjEuNCAyMDYuNCwtMjE1LjQgMjA2LjQsLTIwOS40IDIwNi40LC0yMDkuNCAyMDYuNCwtMTk3LjQgMjA2LjQsLTE5Ny40IDIwNi40LC0xOTEuNCAyMTIuNCwtMTg1LjQgMjE4LjQsLTE4NS40IDIxOC40LC0xODUuNCAyODkuNzgsLTE4NS40IDI4OS43OCwtMTg1LjQgMjk1Ljc4LC0xODUuNCAzMDEuNzgsLTE5MS40IDMwMS43OCwtMTk3LjQgMzAxLjc4LC0xOTcuNCAzMDEuNzgsLTIwOS40IDMwMS43OCwtMjA5LjQgMzAxLjc4LC0yMTUuNCAyOTUuNzgsLTIyMS40IDI4OS43OCwtMjIxLjQiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyMTguNjQiIHk9Ii0yMDAuMDUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNjNjNDgiPkdlbyYjNDU7ZXZlbnQ8L3RleHQ+CjwvZz4KPCEtLSBuMSAtLT4KPGcgaWQ9Im5vZGUyIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMTwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik04NC4xOCwtMTIxLjhDODQuMTgsLTEyMS44IDEyLC0xMjEuOCAxMiwtMTIxLjggNiwtMTIxLjggMCwtMTE1LjggMCwtMTA5LjggMCwtMTA5LjggMCwtOTcuOCAwLC05Ny44IDAsLTkxLjggNiwtODUuOCAxMiwtODUuOCAxMiwtODUuOCA4NC4xOCwtODUuOCA4NC4xOCwtODUuOCA5MC4xOCwtODUuOCA5Ni4xOCwtOTEuOCA5Ni4xOCwtOTcuOCA5Ni4xOCwtOTcuOCA5Ni4xOCwtMTA5LjggOTYuMTgsLTEwOS44IDk2LjE4LC0xMTUuOCA5MC4xOCwtMTIxLjggODQuMTgsLTEyMS44Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTIuMjQiIHk9Ii0xMDAuNDUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPkdlbyYjNDU7ZW50aXR5PC90ZXh0Pgo8L2c+CjwhLS0gbjIgLS0+CjxnIGlkPSJub2RlMyIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjI8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMjg4LjUyLC0xMjEuOEMyODguNTIsLTEyMS44IDIzNS42NiwtMTIxLjggMjM1LjY2LC0xMjEuOCAyMjkuNjYsLTEyMS44IDIyMy42NiwtMTE1LjggMjIzLjY2LC0xMDkuOCAyMjMuNjYsLTEwOS44IDIyMy42NiwtOTcuOCAyMjMuNjYsLTk3LjggMjIzLjY2LC05MS44IDIyOS42NiwtODUuOCAyMzUuNjYsLTg1LjggMjM1LjY2LC04NS44IDI4OC41MiwtODUuOCAyODguNTIsLTg1LjggMjk0LjUyLC04NS44IDMwMC41MiwtOTEuOCAzMDAuNTIsLTk3LjggMzAwLjUyLC05Ny44IDMwMC41MiwtMTA5LjggMzAwLjUyLC0xMDkuOCAzMDAuNTIsLTExNS44IDI5NC41MiwtMTIxLjggMjg4LjUyLC0xMjEuOCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjIzNS45IiB5PSItMTAwLjQ1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5BY3Rpdml0eTwvdGV4dD4KPC9nPgo8IS0tIG4zIC0tPgo8ZyBpZD0ibm9kZTQiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4zPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTMzNC40MiwtMzZDMzM0LjQyLC0zNiAyNTEuNzYsLTM2IDI1MS43NiwtMzYgMjQ1Ljc2LC0zNiAyMzkuNzYsLTMwIDIzOS43NiwtMjQgMjM5Ljc2LC0yNCAyMzkuNzYsLTEyIDIzOS43NiwtMTIgMjM5Ljc2LC02IDI0NS43NiwwIDI1MS43NiwwIDI1MS43NiwwIDMzNC40MiwwIDMzNC40MiwwIDM0MC40MiwwIDM0Ni40MiwtNiAzNDYuNDIsLTEyIDM0Ni40MiwtMTIgMzQ2LjQyLC0yNCAzNDYuNDIsLTI0IDM0Ni40MiwtMzAgMzQwLjQyLC0zNiAzMzQuNDIsLTM2Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjUyIiB5PSItMTQuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPlRpbWUgcGVyaW9kPC90ZXh0Pgo8L2c+CjwhLS0gbjQgLS0+CjxnIGlkPSJub2RlNSIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjQ8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNNzguMTQsLTM2Qzc4LjE0LC0zNiAxOC4wNCwtMzYgMTguMDQsLTM2IDEyLjA0LC0zNiA2LjA0LC0zMCA2LjA0LC0yNCA2LjA0LC0yNCA2LjA0LC0xMiA2LjA0LC0xMiA2LjA0LC02IDEyLjA0LDAgMTguMDQsMCAxOC4wNCwwIDc4LjE0LDAgNzguMTQsMCA4NC4xNCwwIDkwLjE0LC02IDkwLjE0LC0xMiA5MC4xNCwtMTIgOTAuMTQsLTI0IDkwLjE0LC0yNCA5MC4xNCwtMzAgODQuMTQsLTM2IDc4LjE0LC0zNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjE4LjI4IiB5PSItMTQuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPlByb3BlcnR5PC90ZXh0Pgo8L2c+CjwvZz4KPC9zdmc+Cg==",
  "figures/overview/eventkg.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSI3NTIiCiB2aWV3Qm94PSIwLjAwIDAuMDAgNjEyLjAwIDIzNi4wMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CjxnIGlkPSJncmFwaDAiIGNsYXNzPSJncmFwaCIgdHJhbnNmb3JtPSJzY2FsZSgxIDEpIHJvdGF0ZSgwKSB0cmFuc2xhdGUoMTQuNCAyMjIpIj4KPHRpdGxlPk92ZXJ2aWV3PC90aXRsZT4KPHBvbHlnb24gZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBwb2ludHM9Ii0xNC40LDE0LjQgLTE0LjQsLTIyMiA1OTcuNSwtMjIyIDU5Ny41LDE0LjQgLTE0LjQsMTQuNCIvPgo8IS0tIG4wJiM0NTsmZ3Q7bjAgLS0+CjxnIGlkPSJlZGdlNCIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMDwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMTU2LjUyLC0xOTcuNTZDMTY5LjM1LC0xOTcuMDcgMTc5LjAyLC0xOTQuNDIgMTc5LjAyLC0xODkuNiAxNzkuMDIsLTE4NS45OSAxNzMuNTgsLTE4My41OSAxNjUuNDQsLTE4Mi40MSIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIxNjUuNzMsLTE3OS44NyAxNTguMjMsLTE4MS43OSAxNjUuMjksLTE4NC45NiAxNjUuNzMsLTE3OS44NyIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjE3OS4wMiIgeT0iLTE4NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgc286aGFzU3ViRXZlbnTCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAmIzQ1OyZndDtuMSAtLT4KPGcgaWQ9ImVkZ2UxIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24xPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjM2Y1ZTY5IiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0xMjkuMzQsLTE3MUMxNDIuMDIsLTE2MS4zIDE1OC40LC0xNDkuMzMgMTczLjc1LC0xMzkuOCAxODEuMTQsLTEzNS4yMSAxODkuMTksLTEzMC42NiAxOTcuMDgsLTEyNi40NCIvPgo8cG9seWdvbiBmaWxsPSJub25lIiBzdHJva2U9IiMzZjVlNjkiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIxOTguMDksLTEyOC44IDIwMy4zNiwtMTIzLjE0IDE5NS43MSwtMTI0LjI3IDE5OC4wOSwtMTI4LjgiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxNzMuNzUiIHk9Ii0xNDIuMSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgcmRmczpzdWJDbGFzc09mwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjIgLS0+CjxnIGlkPSJlZGdlMiIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMjwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNNjUuMDQsLTE3MS4wNEM1OC4zNSwtMTY2LjM3IDUyLjMzLC0xNjAuNjEgNDguMzIsLTE1My42IDQ0LjQ2LC0xNDYuODMgNDMuMzQsLTEzOC42MyA0My41LC0xMzAuODkiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iNDYuMDMsLTEzMS4zMyA0NC4wNSwtMTIzLjg2IDQwLjkzLC0xMzAuOTQgNDYuMDMsLTEzMS4zMyIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjQ4LjMyIiB5PSItMTQyLjEiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoHNlbTpoYXNQbGFjZcKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMSYjNDU7Jmd0O24zIC0tPgo8ZyBpZD0iZWRnZTMiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4xJiM0NTsmZ3Q7bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgc3Ryb2tlLWRhc2hhcnJheT0iNSwyIiBkPSJNMjQxLjExLC04NS40NEMyNDEuMTEsLTczLjg2IDI0MS4xMSwtNTguNDMgMjQxLjExLC00NS4zNiIvPgo8cG9seWdvbiBmaWxsPSIjNjk3NDgwIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIyNDMuNjcsLTQ1LjM3IDI0MS4xMSwtMzguMDcgMjM4LjU2LC00NS4zNyAyNDMuNjcsLTQ1LjM3Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjQxLjExIiB5PSItNTYuMyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjM2U0OTU0Ij7CoMKgc2VtOmhhc0JlZ2luVGltZVN0YW1wwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG40JiM0NTsmZ3Q7bjEgLS0+CjxnIGlkPSJlZGdlNSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjQmIzQ1OyZndDtuMTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMzU3LjIzLC0xNzEuMDZDMzQzLjA1LC0xNjYuMDggMzI4LjE2LC0xNjAuMTkgMzE0LjgxLC0xNTMuNiAyOTkuODYsLTE0Ni4yMSAyODQuMzIsLTEzNi4zMSAyNzEuMzksLTEyNy4zNSIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIyNzIuOTUsLTEyNS4zMiAyNjUuNTEsLTEyMy4yIDI3MCwtMTI5LjUgMjcyLjk1LC0xMjUuMzIiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIzMTQuODEiIHk9Ii0xNDIuMSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgc3ViamVjdCBvciBvYmplY3TCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjQmIzQ1OyZndDtuNSAtLT4KPGcgaWQ9ImVkZ2U2IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uNCYjNDU7Jmd0O241PC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHN0cm9rZS1kYXNoYXJyYXk9IjUsMiIgZD0iTTQyMi4zMywtMTcxLjI0QzQyNi41NSwtMTU5LjQ0IDQzMi4yMSwtMTQzLjYzIDQzNi45NSwtMTMwLjQiLz4KPHBvbHlnb24gZmlsbD0iIzY5NzQ4MCIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iNDM5LjI3LC0xMzEuNSA0MzkuMzIsLTEyMy43NyA0MzQuNDYsLTEyOS43OCA0MzkuMjcsLTEzMS41Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNDMyLjkxIiB5PSItMTQyLjEiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzNlNDk1NCI+wqDCoHJlY29yZHMgdGVtcG9yYWwgdmFsaWRpdHnCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAgLS0+CjxnIGlkPSJub2RlMSIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjA8L3RpdGxlPgo8cGF0aCBmaWxsPSIjY2JlM2U5IiBzdHJva2U9IiMzMTVhNjgiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMTQ0LjAyLC0yMDcuNkMxNDQuMDIsLTIwNy42IDcwLjIsLTIwNy42IDcwLjIsLTIwNy42IDY0LjIsLTIwNy42IDU4LjIsLTIwMS42IDU4LjIsLTE5NS42IDU4LjIsLTE5NS42IDU4LjIsLTE4My42IDU4LjIsLTE4My42IDU4LjIsLTE3Ny42IDY0LjIsLTE3MS42IDcwLjIsLTE3MS42IDcwLjIsLTE3MS42IDE0NC4wMiwtMTcxLjYgMTQ0LjAyLC0xNzEuNiAxNTAuMDIsLTE3MS42IDE1Ni4wMiwtMTc3LjYgMTU2LjAyLC0xODMuNiAxNTYuMDIsLTE4My42IDE1Ni4wMiwtMTk1LjYgMTU2LjAyLC0xOTUuNiAxNTYuMDIsLTIwMS42IDE1MC4wMiwtMjA3LjYgMTQ0LjAyLC0yMDcuNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjcwLjQ0IiB5PSItMTg2LjI1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTYzYzQ4Ij5zZW06RXZlbnQ8L3RleHQ+CjwvZz4KPCEtLSBuMSAtLT4KPGcgaWQ9Im5vZGUyIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMTwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0yNzQuNzksLTEyMS44QzI3NC43OSwtMTIxLjggMjA3LjQzLC0xMjEuOCAyMDcuNDMsLTEyMS44IDIwMS40MywtMTIxLjggMTk1LjQzLC0xMTUuOCAxOTUuNDMsLTEwOS44IDE5NS40MywtMTA5LjggMTk1LjQzLC05Ny44IDE5NS40MywtOTcuOCAxOTUuNDMsLTkxLjggMjAxLjQzLC04NS44IDIwNy40MywtODUuOCAyMDcuNDMsLTg1LjggMjc0Ljc5LC04NS44IDI3NC43OSwtODUuOCAyODAuNzksLTg1LjggMjg2Ljc5LC05MS44IDI4Ni43OSwtOTcuOCAyODYuNzksLTk3LjggMjg2Ljc5LC0xMDkuOCAyODYuNzksLTEwOS44IDI4Ni43OSwtMTE1LjggMjgwLjc5LC0xMjEuOCAyNzQuNzksLTEyMS44Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjA3LjY3IiB5PSItMTAwLjQ1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5zZW06Q29yZTwvdGV4dD4KPC9nPgo8IS0tIG4yIC0tPgo8ZyBpZD0ibm9kZTMiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4yPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTg0LjIyLC0xMjEuOEM4NC4yMiwtMTIxLjggMTIsLTEyMS44IDEyLC0xMjEuOCA2LC0xMjEuOCAwLC0xMTUuOCAwLC0xMDkuOCAwLC0xMDkuOCAwLC05Ny44IDAsLTk3LjggMCwtOTEuOCA2LC04NS44IDEyLC04NS44IDEyLC04NS44IDg0LjIyLC04NS44IDg0LjIyLC04NS44IDkwLjIyLC04NS44IDk2LjIyLC05MS44IDk2LjIyLC05Ny44IDk2LjIyLC05Ny44IDk2LjIyLC0xMDkuOCA5Ni4yMiwtMTA5LjggOTYuMjIsLTExNS44IDkwLjIyLC0xMjEuOCA4NC4yMiwtMTIxLjgiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMi4yNCIgeT0iLTEwMC40NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+c2VtOlBsYWNlPC90ZXh0Pgo8L2c+CjwhLS0gbjMgLS0+CjxnIGlkPSJub2RlNCIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZjBmMWYzIiBzdHJva2U9IiM3NzgyOGMiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMjc0Ljc5LC0zNkMyNzQuNzksLTM2IDIwNy40MywtMzYgMjA3LjQzLC0zNiAyMDEuNDMsLTM2IDE5NS40MywtMzAgMTk1LjQzLC0yNCAxOTUuNDMsLTI0IDE5NS40MywtMTIgMTk1LjQzLC0xMiAxOTUuNDMsLTYgMjAxLjQzLDAgMjA3LjQzLDAgMjA3LjQzLDAgMjc0Ljc5LDAgMjc0Ljc5LDAgMjgwLjc5LDAgMjg2Ljc5LC02IDI4Ni43OSwtMTIgMjg2Ljc5LC0xMiAyODYuNzksLTI0IDI4Ni43OSwtMjQgMjg2Ljc5LC0zMCAyODAuNzksLTM2IDI3NC43OSwtMzYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyMDcuNjciIHk9Ii0xNC42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzMyM2Y0YiI+U3RhcnQgdGltZTwvdGV4dD4KPC9nPgo8IS0tIG40IC0tPgo8ZyBpZD0ibm9kZTUiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm40PC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTQ4My42MywtMjA3LjZDNDgzLjYzLC0yMDcuNiAzNDguNiwtMjA3LjYgMzQ4LjYsLTIwNy42IDM0Mi42LC0yMDcuNiAzMzYuNiwtMjAxLjYgMzM2LjYsLTE5NS42IDMzNi42LC0xOTUuNiAzMzYuNiwtMTgzLjYgMzM2LjYsLTE4My42IDMzNi42LC0xNzcuNiAzNDIuNiwtMTcxLjYgMzQ4LjYsLTE3MS42IDM0OC42LC0xNzEuNiA0ODMuNjMsLTE3MS42IDQ4My42MywtMTcxLjYgNDg5LjYzLC0xNzEuNiA0OTUuNjMsLTE3Ny42IDQ5NS42MywtMTgzLjYgNDk1LjYzLC0xODMuNiA0OTUuNjMsLTE5NS42IDQ5NS42MywtMTk1LjYgNDk1LjYzLC0yMDEuNiA0ODkuNjMsLTIwNy42IDQ4My42MywtMjA3LjYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIzNDguODQiIHk9Ii0xODYuMjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPmV2ZW50S0cmIzQ1O3M6UmVsYXRpb248L3RleHQ+CjwvZz4KPCEtLSBuNSAtLT4KPGcgaWQ9Im5vZGU2IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uNTwvdGl0bGU+CjxwYXRoIGZpbGw9IiNmMGYxZjMiIHN0cm9rZT0iIzc3ODI4YyIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik00OTEuMDgsLTEyMS44QzQ5MS4wOCwtMTIxLjggNDAxLjE1LC0xMjEuOCA0MDEuMTUsLTEyMS44IDM5NS4xNSwtMTIxLjggMzg5LjE1LC0xMTUuOCAzODkuMTUsLTEwOS44IDM4OS4xNSwtMTA5LjggMzg5LjE1LC05Ny44IDM4OS4xNSwtOTcuOCAzODkuMTUsLTkxLjggMzk1LjE1LC04NS44IDQwMS4xNSwtODUuOCA0MDEuMTUsLTg1LjggNDkxLjA4LC04NS44IDQ5MS4wOCwtODUuOCA0OTcuMDgsLTg1LjggNTAzLjA4LC05MS44IDUwMy4wOCwtOTcuOCA1MDMuMDgsLTk3LjggNTAzLjA4LC0xMDkuOCA1MDMuMDgsLTEwOS44IDUwMy4wOCwtMTE1LjggNDk3LjA4LC0xMjEuOCA0OTEuMDgsLTEyMS44Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNDAxLjM5IiB5PSItMTAwLjQ1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMzIzZjRiIj5UaW1lIGludGVydmFsPC90ZXh0Pgo8L2c+CjwvZz4KPC9zdmc+Cg==",
  "figures/overview/geolink.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSIxMTk4Igogdmlld0JveD0iMC4wMCAwLjAwIDM4NC4wMCAyMzYuMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgo8ZyBpZD0iZ3JhcGgwIiBjbGFzcz0iZ3JhcGgiIHRyYW5zZm9ybT0ic2NhbGUoMSAxKSByb3RhdGUoMCkgdHJhbnNsYXRlKDE0LjQgMjIyKSI+Cjx0aXRsZT5PdmVydmlldzwvdGl0bGU+Cjxwb2x5Z29uIGZpbGw9IiNmZmZmZmYiIHN0cm9rZT0ibm9uZSIgcG9pbnRzPSItMTQuNCwxNC40IC0xNC40LC0yMjIgMzY5LjU2LC0yMjIgMzY5LjU2LDE0LjQgLTE0LjQsMTQuNCIvPgo8IS0tIG4wJiM0NTsmZ3Q7bjEgLS0+CjxnIGlkPSJlZGdlMSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNNjEsLTE3MS4wOEM1OSwtMTU3LjYzIDU2LjQ5LC0xMzguNiA1NS40NCwtMTIxLjggNTQuNDUsLTEwNS44MyA1NC40NSwtMTAxLjc3IDU1LjQ0LC04NS44IDU2LjI4LC03Mi40MSA1OC4wNCwtNTcuNjEgNTkuNzMsLTQ1LjM0Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjYyLjI1LC00NS44MiA2MC43NSwtMzguMjMgNTcuMTksLTQ1LjEgNjIuMjUsLTQ1LjgyIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNTUuNDQiIHk9Ii05OS4yIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBoYXNTcG9uc29yIChHQk8pwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjIgLS0+CjxnIGlkPSJlZGdlMiIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMjwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMTAyLjM3LC0xNzEuMDNDMTMxLjE5LC0xNTcuOSAxNzAuNzMsLTEzOS45IDIwMS4zLC0xMjUuOTciLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMjAyLjEyLC0xMjguNDEgMjA3LjcsLTEyMy4wNiAyMDAsLTEyMy43NiAyMDIuMTIsLTEyOC40MSIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjE2Ni44MSIgeT0iLTE0Mi4xIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBwcm92aWRlcyBhZ2VudCByb2xlIChHTU8pwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4yJiM0NTsmZ3Q7bjEgLS0+CjxnIGlkPSJlZGdlNCIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjImIzQ1OyZndDtuMTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMTg5Ljg2LC04OS41MUMxNTUuOTEsLTgxLjQ1IDExOC4zLC03MS45NSAxMTEuMTYsLTY3LjggMTAwLjI1LC02MS40OCA5MC4yLC01MS45NCA4Mi4xOSwtNDIuOTYiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iODQuMjksLTQxLjQ4IDc3LjYxLC0zNy41OSA4MC40LC00NC44IDg0LjI5LC00MS40OCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjExMS4xNiIgeT0iLTU2LjMiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoHBlcmZvcm1lZCBieSAoR01PKcKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMiYjNDU7Jmd0O24zIC0tPgo8ZyBpZD0iZWRnZTMiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4yJiM0NTsmZ3Q7bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzZjVlNjkiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTI0Ny43OSwtODUuNDRDMjQ3Ljc5LC03My44NiAyNDcuNzksLTU4LjQzIDI0Ny43OSwtNDUuMzYiLz4KPHBvbHlnb24gZmlsbD0ibm9uZSIgc3Ryb2tlPSIjM2Y1ZTY5IiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMjUwLjM1LC00NS4zNyAyNDcuNzksLTM4LjA3IDI0NS4yNCwtNDUuMzcgMjUwLjM1LC00NS4zNyIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjI0Ny43OSIgeT0iLTU2LjMiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoHJkZnM6c3ViQ2xhc3NPZsKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCAtLT4KPGcgaWQ9Im5vZGUxIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMDwvdGl0bGU+CjxwYXRoIGZpbGw9IiNjYmUzZTkiIHN0cm9rZT0iIzMxNWE2OCIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0xMTUuNTksLTIwNy42QzExNS41OSwtMjA3LjYgMTIsLTIwNy42IDEyLC0yMDcuNiA2LC0yMDcuNiAwLC0yMDEuNiAwLC0xOTUuNiAwLC0xOTUuNiAwLC0xODMuNiAwLC0xODMuNiAwLC0xNzcuNiA2LC0xNzEuNiAxMiwtMTcxLjYgMTIsLTE3MS42IDExNS41OSwtMTcxLjYgMTE1LjU5LC0xNzEuNiAxMjEuNTksLTE3MS42IDEyNy41OSwtMTc3LjYgMTI3LjU5LC0xODMuNiAxMjcuNTksLTE4My42IDEyNy41OSwtMTk1LjYgMTI3LjU5LC0xOTUuNiAxMjcuNTksLTIwMS42IDEyMS41OSwtMjA3LjYgMTE1LjU5LC0yMDcuNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjEyLjI0IiB5PSItMTg2LjI1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTYzYzQ4Ij5GdW5kaW5nIGF3YXJkPC90ZXh0Pgo8L2c+CjwhLS0gbjEgLS0+CjxnIGlkPSJub2RlMiIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjE8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMTA4LjM0LC0zNkMxMDguMzQsLTM2IDE5LjI1LC0zNiAxOS4yNSwtMzYgMTMuMjUsLTM2IDcuMjUsLTMwIDcuMjUsLTI0IDcuMjUsLTI0IDcuMjUsLTEyIDcuMjUsLTEyIDcuMjUsLTYgMTMuMjUsMCAxOS4yNSwwIDE5LjI1LDAgMTA4LjM0LDAgMTA4LjM0LDAgMTE0LjM0LDAgMTIwLjM0LC02IDEyMC4zNCwtMTIgMTIwLjM0LC0xMiAxMjAuMzQsLTI0IDEyMC4zNCwtMjQgMTIwLjM0LC0zMCAxMTQuMzQsLTM2IDEwOC4zNCwtMzYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxOS40OSIgeT0iLTE0LjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5Pcmdhbml6YXRpb248L3RleHQ+CjwvZz4KPCEtLSBuMiAtLT4KPGcgaWQ9Im5vZGUzIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMjwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0yOTMuMTUsLTEyMS44QzI5My4xNSwtMTIxLjggMjAyLjQ0LC0xMjEuOCAyMDIuNDQsLTEyMS44IDE5Ni40NCwtMTIxLjggMTkwLjQ0LC0xMTUuOCAxOTAuNDQsLTEwOS44IDE5MC40NCwtMTA5LjggMTkwLjQ0LC05Ny44IDE5MC40NCwtOTcuOCAxOTAuNDQsLTkxLjggMTk2LjQ0LC04NS44IDIwMi40NCwtODUuOCAyMDIuNDQsLTg1LjggMjkzLjE1LC04NS44IDI5My4xNSwtODUuOCAyOTkuMTUsLTg1LjggMzA1LjE1LC05MS44IDMwNS4xNSwtOTcuOCAzMDUuMTUsLTk3LjggMzA1LjE1LC0xMDkuOCAzMDUuMTUsLTEwOS44IDMwNS4xNSwtMTE1LjggMjk5LjE1LC0xMjEuOCAyOTMuMTUsLTEyMS44Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjAyLjY4IiB5PSItMTAwLjQ1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5TcG9uc29yUm9sZTwvdGV4dD4KPC9nPgo8IS0tIG4zIC0tPgo8ZyBpZD0ibm9kZTQiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4zPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTI4NC4yOCwtMzZDMjg0LjI4LC0zNiAyMTEuMywtMzYgMjExLjMsLTM2IDIwNS4zLC0zNiAxOTkuMywtMzAgMTk5LjMsLTI0IDE5OS4zLC0yNCAxOTkuMywtMTIgMTk5LjMsLTEyIDE5OS4zLC02IDIwNS4zLDAgMjExLjMsMCAyMTEuMywwIDI4NC4yOCwwIDI4NC4yOCwwIDI5MC4yOCwwIDI5Ni4yOCwtNiAyOTYuMjgsLTEyIDI5Ni4yOCwtMTIgMjk2LjI4LC0yNCAyOTYuMjgsLTI0IDI5Ni4yOCwtMzAgMjkwLjI4LC0zNiAyODQuMjgsLTM2Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjExLjU0IiB5PSItMTQuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPkFnZW50Um9sZTwvdGV4dD4KPC9nPgo8L2c+Cjwvc3ZnPgo=",
  "figures/overview/geospatial-data-retrieval-knowledge-graph.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSIxNTgxIgogdmlld0JveD0iMC4wMCAwLjAwIDU5MS4wMCA0NzkuMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgo8ZyBpZD0iZ3JhcGgwIiBjbGFzcz0iZ3JhcGgiIHRyYW5zZm9ybT0ic2NhbGUoMSAxKSByb3RhdGUoMCkgdHJhbnNsYXRlKDE0LjQgNDY0LjMpIj4KPHRpdGxlPk92ZXJ2aWV3PC90aXRsZT4KPHBvbHlnb24gZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBwb2ludHM9Ii0xNC40LDE0LjQgLTE0LjQsLTQ2NC4zIDU3Ni43NiwtNDY0LjMgNTc2Ljc2LDE0LjQgLTE0LjQsMTQuNCIvPgo8IS0tIG4wJiM0NTsmZ3Q7bjEgLS0+CjxnIGlkPSJlZGdlMSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMjAzLjY1LC0yNDIuNTZDMjAzLjE2LC0yNzYuOTQgMjA3LjQzLC0zNTAuNSAyNDkuNDcsLTM4OSAzMDAuOTcsLTQzNi4xNyAzODYuNzQsLTQzOS4yNSA0MzguNjUsLTQzNS45NyIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSI0MzguODEsLTQzOC41MiA0NDUuOSwtNDM1LjQ0IDQzOC40NCwtNDMzLjQyIDQzOC44MSwtNDM4LjUyIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjgwLjE2IiB5PSItNDM4LjQiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoHJlbGF0ZXNfdG/CoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAmIzQ1OyZndDtuMiAtLT4KPGcgaWQ9ImVkZ2UyIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24yPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0yMDcuOSwtMjQyLjQxQzIxMi45NywtMjY0LjUzIDIyNC43MSwtMzAxLjE0IDI0OS40NywtMzIxIDMwMi4yMiwtMzYzLjMyIDM4Mi40NywtMzcyLjQxIDQzMy43MywtMzczLjQ0Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjQzMy41OCwtMzc1Ljk5IDQ0MC45MSwtMzczLjUyIDQzMy42NCwtMzcwLjg4IDQzMy41OCwtMzc1Ljk5Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjgzLjk5IiB5PSItMzcyLjQ2IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBjb250YWluc8KgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O24zIC0tPgo8ZyBpZD0iZWRnZTMiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTIyMi4yOSwtMjQyLjUyQzIzMC4wMiwtMjQ5LjU5IDIzOS41NywtMjU3LjExIDI0OS40NywtMjYyIDI5Ny45OSwtMjg1Ljk1IDM1Ny42OCwtMjk4Ljc0IDQwNC41MiwtMzA1LjUyIi8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjQwNC4xMiwtMzA4LjA0IDQxMS43LC0zMDYuNTIgNDA0LjgyLC0zMDIuOTggNDA0LjEyLC0zMDguMDQiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyNDkuNDciIHk9Ii0zMDQuNjciIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoGhhc19zcGF0aWFsX2NvdmVyYWdlwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjQgLS0+CjxnIGlkPSJlZGdlNCIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuNDwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMjMxLjk0LC0yMjYuOTZDMjc2LC0yMzEuNzEgMzYzLjU3LC0yNDEuMTYgNDIyLjY0LC0yNDcuNTMiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iNDIyLjI2LC0yNTAuMDYgNDI5Ljc5LC0yNDguMyA0MjIuOCwtMjQ0Ljk4IDQyMi4yNiwtMjUwLjA2Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjc5LjE5IiB5PSItMjQ1Ljc0IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBhcHBsaWVzX3RvwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjUgLS0+CjxnIGlkPSJlZGdlNSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuNTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMjMxLjkyLC0yMTUuOTZDMjM3LjY3LC0yMTQuNTEgMjQzLjc0LC0yMTMuMTYgMjQ5LjQ3LC0yMTIuMiAzMTQuMzUsLTIwMS4zOCAzOTAuNTMsLTE5Ny4zNyA0MzcuNjksLTE5NS44OCIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSI0MzcuNSwtMTk4LjQ0IDQ0NC43MiwtMTk1LjY3IDQzNy4zNSwtMTkzLjMzIDQzNy41LC0xOTguNDQiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyNzMuNDQiIHk9Ii0yMTQuNSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgY29sbGVjdGVkX2J5wqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjYgLS0+CjxnIGlkPSJlZGdlNiIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuNjwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMjE4LjM5LC0yMDUuNjJDMjI2LjQ0LC0xOTYuMjYgMjM3LjM3LC0xODUuNTUgMjQ5LjQ3LC0xNzkuMiAzMDEuOTcsLTE1MS42NCAzNjkuMiwtMTQxLjQxIDQxNy45NywtMTM3Ljc0Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjQxOC4wMywtMTQwLjMgNDI1LjE0LC0xMzcuMjUgNDE3LjY4LC0xMzUuMiA0MTguMDMsLTE0MC4zIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjcxLjUyIiB5PSItMTgxLjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoHB1Ymxpc2hlZF9iecKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O244IC0tPgo8ZyBpZD0iZWRnZTgiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjg8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgc3Ryb2tlLWRhc2hhcnJheT0iNSwyIiBkPSJNMjA3LjM4LC0yMDUuNDFDMjExLjk5LC0xODIuMiAyMjMuMzMsLTE0My4wNCAyNDkuNDcsLTEyMi4yIDMwNi45OCwtNzYuMzMgMzk3LjU2LC03Mi40NCA0NDcuMiwtNzQuMyIvPgo8cG9seWdvbiBmaWxsPSIjNjk3NDgwIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSI0NDYuODQsLTc2Ljg0IDQ1NC4yNSwtNzQuNjIgNDQ3LjA4LC03MS43MyA0NDYuODQsLTc2Ljg0Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjcwLjU3IiB5PSItMTI0LjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzNlNDk1NCI+wqDCoGRhdGFzZXQgbmFtZcKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O245IC0tPgo8ZyBpZD0iZWRnZTkiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjk8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgc3Ryb2tlLWRhc2hhcnJheT0iNSwyIiBkPSJNMjA2Ljk2LC0yMDUuNTZDMjEyLjU0LC0xNjYuNDcgMjI3LjQzLC03Ny4yMSAyNDkuNDcsLTU3LjIgMjg4LjQ1LC0yMS44MSAzNDYuOTEsLTEyLjA1IDM5NS41MywtMTEuMTEiLz4KPHBvbHlnb24gZmlsbD0iIzY5NzQ4MCIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMzk1LjQ5LC0xMy42NiA0MDIuNzcsLTExLjA1IDM5NS40NCwtOC41NSAzOTUuNDksLTEzLjY2Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjc4LjI0IiB5PSItNTkuNSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjM2U0OTU0Ij7CoMKgdGltZSByYW5nZcKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuNyYjNDU7Jmd0O24wIC0tPgo8ZyBpZD0iZWRnZTciIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm43JiM0NTsmZ3Q7bjA8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTY1LjIsLTIyNEM5My45LC0yMjQgMTM2LjExLC0yMjQgMTY2LjE0LC0yMjQiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMTY2LjAxLC0yMjYuNTYgMTczLjMxLC0yMjQgMTY2LjAxLC0yMjEuNDUgMTY2LjAxLC0yMjYuNTYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI4Mi43OCIgeT0iLTIyNi4zIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBkZXNjcmliZXPCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAgLS0+CjxnIGlkPSJub2RlMSIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjA8L3RpdGxlPgo8cGF0aCBmaWxsPSIjY2JlM2U5IiBzdHJva2U9IiMzMTVhNjgiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMjE5LjQ3LC0yNDJDMjE5LjQ3LC0yNDIgMTg3LjU2LC0yNDIgMTg3LjU2LC0yNDIgMTgxLjU2LC0yNDIgMTc1LjU2LC0yMzYgMTc1LjU2LC0yMzAgMTc1LjU2LC0yMzAgMTc1LjU2LC0yMTggMTc1LjU2LC0yMTggMTc1LjU2LC0yMTIgMTgxLjU2LC0yMDYgMTg3LjU2LC0yMDYgMTg3LjU2LC0yMDYgMjE5LjQ3LC0yMDYgMjE5LjQ3LC0yMDYgMjI1LjQ3LC0yMDYgMjMxLjQ3LC0yMTIgMjMxLjQ3LC0yMTggMjMxLjQ3LC0yMTggMjMxLjQ3LC0yMzAgMjMxLjQ3LC0yMzAgMjMxLjQ3LC0yMzYgMjI1LjQ3LC0yNDIgMjE5LjQ3LC0yNDIiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxODcuOCIgeT0iLTIyMC42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE2M2M0OCI+RGF0YTwvdGV4dD4KPC9nPgo8IS0tIG4xIC0tPgo8ZyBpZD0ibm9kZTIiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4xPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTUwNy4yNCwtNDQ5QzUwNy4yNCwtNDQ5IDQ2MC4wMywtNDQ5IDQ2MC4wMywtNDQ5IDQ1NC4wMywtNDQ5IDQ0OC4wMywtNDQzIDQ0OC4wMywtNDM3IDQ0OC4wMywtNDM3IDQ0OC4wMywtNDI1IDQ0OC4wMywtNDI1IDQ0OC4wMywtNDE5IDQ1NC4wMywtNDEzIDQ2MC4wMywtNDEzIDQ2MC4wMywtNDEzIDUwNy4yNCwtNDEzIDUwNy4yNCwtNDEzIDUxMy4yNCwtNDEzIDUxOS4yNCwtNDE5IDUxOS4yNCwtNDI1IDUxOS4yNCwtNDI1IDUxOS4yNCwtNDM3IDUxOS4yNCwtNDM3IDUxOS4yNCwtNDQzIDUxMy4yNCwtNDQ5IDUwNy4yNCwtNDQ5Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNDYwLjI3IiB5PSItNDI3LjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5UaGVtZTwvdGV4dD4KPC9nPgo8IS0tIG4yIC0tPgo8ZyBpZD0ibm9kZTMiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4yPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTUxMi4wOSwtMzkwQzUxMi4wOSwtMzkwIDQ1NS4xOSwtMzkwIDQ1NS4xOSwtMzkwIDQ0OS4xOSwtMzkwIDQ0My4xOSwtMzg0IDQ0My4xOSwtMzc4IDQ0My4xOSwtMzc4IDQ0My4xOSwtMzY2IDQ0My4xOSwtMzY2IDQ0My4xOSwtMzYwIDQ0OS4xOSwtMzU0IDQ1NS4xOSwtMzU0IDQ1NS4xOSwtMzU0IDUxMi4wOSwtMzU0IDUxMi4wOSwtMzU0IDUxOC4wOSwtMzU0IDUyNC4wOSwtMzYwIDUyNC4wOSwtMzY2IDUyNC4wOSwtMzY2IDUyNC4wOSwtMzc4IDUyNC4wOSwtMzc4IDUyNC4wOSwtMzg0IDUxOC4wOSwtMzkwIDUxMi4wOSwtMzkwIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNDU1LjQzIiB5PSItMzY4LjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5WYXJpYWJsZTwvdGV4dD4KPC9nPgo8IS0tIG4zIC0tPgo8ZyBpZD0ibm9kZTQiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4zPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTU0MS41LC0zMzFDNTQxLjUsLTMzMSA0MjUuNzcsLTMzMSA0MjUuNzcsLTMzMSA0MTkuNzcsLTMzMSA0MTMuNzcsLTMyNSA0MTMuNzcsLTMxOSA0MTMuNzcsLTMxOSA0MTMuNzcsLTMwNyA0MTMuNzcsLTMwNyA0MTMuNzcsLTMwMSA0MTkuNzcsLTI5NSA0MjUuNzcsLTI5NSA0MjUuNzcsLTI5NSA1NDEuNSwtMjk1IDU0MS41LC0yOTUgNTQ3LjUsLTI5NSA1NTMuNSwtMzAxIDU1My41LC0zMDcgNTUzLjUsLTMwNyA1NTMuNSwtMzE5IDU1My41LC0zMTkgNTUzLjUsLTMyNSA1NDcuNSwtMzMxIDU0MS41LC0zMzEiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI0MjYuMDEiIHk9Ii0zMDkuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPlNwYXRpYWwgY292ZXJhZ2U8L3RleHQ+CjwvZz4KPCEtLSBuNCAtLT4KPGcgaWQ9Im5vZGU1IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uNDwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik01MjMuMzUsLTI3MkM1MjMuMzUsLTI3MiA0NDMuOTIsLTI3MiA0NDMuOTIsLTI3MiA0MzcuOTIsLTI3MiA0MzEuOTIsLTI2NiA0MzEuOTIsLTI2MCA0MzEuOTIsLTI2MCA0MzEuOTIsLTI0OCA0MzEuOTIsLTI0OCA0MzEuOTIsLTI0MiA0MzcuOTIsLTIzNiA0NDMuOTIsLTIzNiA0NDMuOTIsLTIzNiA1MjMuMzUsLTIzNiA1MjMuMzUsLTIzNiA1MjkuMzUsLTIzNiA1MzUuMzUsLTI0MiA1MzUuMzUsLTI0OCA1MzUuMzUsLTI0OCA1MzUuMzUsLTI2MCA1MzUuMzUsLTI2MCA1MzUuMzUsLTI2NiA1MjkuMzUsLTI3MiA1MjMuMzUsLTI3MiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjQ0NC4xNiIgeT0iLTI1MC42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+QXBwbGljYXRpb248L3RleHQ+CjwvZz4KPCEtLSBuNSAtLT4KPGcgaWQ9Im5vZGU2IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uNTwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik01MDguNDUsLTIxM0M1MDguNDUsLTIxMyA0NTguODIsLTIxMyA0NTguODIsLTIxMyA0NTIuODIsLTIxMyA0NDYuODIsLTIwNyA0NDYuODIsLTIwMSA0NDYuODIsLTIwMSA0NDYuODIsLTE4OSA0NDYuODIsLTE4OSA0NDYuODIsLTE4MyA0NTIuODIsLTE3NyA0NTguODIsLTE3NyA0NTguODIsLTE3NyA1MDguNDUsLTE3NyA1MDguNDUsLTE3NyA1MTQuNDUsLTE3NyA1MjAuNDUsLTE4MyA1MjAuNDUsLTE4OSA1MjAuNDUsLTE4OSA1MjAuNDUsLTIwMSA1MjAuNDUsLTIwMSA1MjAuNDUsLTIwNyA1MTQuNDUsLTIxMyA1MDguNDUsLTIxMyIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjQ1OS4wNiIgeT0iLTE5MS42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+U2Vuc29yPC90ZXh0Pgo8L2c+CjwhLS0gbjYgLS0+CjxnIGlkPSJub2RlNyIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjY8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNNTI4LjE4LC0xNTRDNTI4LjE4LC0xNTQgNDM5LjA5LC0xNTQgNDM5LjA5LC0xNTQgNDMzLjA5LC0xNTQgNDI3LjA5LC0xNDggNDI3LjA5LC0xNDIgNDI3LjA5LC0xNDIgNDI3LjA5LC0xMzAgNDI3LjA5LC0xMzAgNDI3LjA5LC0xMjQgNDMzLjA5LC0xMTggNDM5LjA5LC0xMTggNDM5LjA5LC0xMTggNTI4LjE4LC0xMTggNTI4LjE4LC0xMTggNTM0LjE4LC0xMTggNTQwLjE4LC0xMjQgNTQwLjE4LC0xMzAgNTQwLjE4LC0xMzAgNTQwLjE4LC0xNDIgNTQwLjE4LC0xNDIgNTQwLjE4LC0xNDggNTM0LjE4LC0xNTQgNTI4LjE4LC0xNTQiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI0MzkuMzMiIHk9Ii0xMzIuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPk9yZ2FuaXphdGlvbjwvdGV4dD4KPC9nPgo8IS0tIG43IC0tPgo8ZyBpZD0ibm9kZTgiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm43PC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTUyLjc4LC0yNDJDNTIuNzgsLTI0MiAxMiwtMjQyIDEyLC0yNDIgNiwtMjQyIDAsLTIzNiAwLC0yMzAgMCwtMjMwIDAsLTIxOCAwLC0yMTggMCwtMjEyIDYsLTIwNiAxMiwtMjA2IDEyLC0yMDYgNTIuNzgsLTIwNiA1Mi43OCwtMjA2IDU4Ljc4LC0yMDYgNjQuNzgsLTIxMiA2NC43OCwtMjE4IDY0Ljc4LC0yMTggNjQuNzgsLTIzMCA2NC43OCwtMjMwIDY0Ljc4LC0yMzYgNTguNzgsLTI0MiA1Mi43OCwtMjQyIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTIuMjQiIHk9Ii0yMjAuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPlBhcGVyPC90ZXh0Pgo8L2c+CjwhLS0gbjggLS0+CjxnIGlkPSJub2RlOSIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjg8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZjBmMWYzIiBzdHJva2U9IiM3NzgyOGMiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNNDk4Ljc4LC05NUM0OTguNzgsLTk1IDQ2OC40OSwtOTUgNDY4LjQ5LC05NSA0NjIuNDksLTk1IDQ1Ni40OSwtODkgNDU2LjQ5LC04MyA0NTYuNDksLTgzIDQ1Ni40OSwtNzEgNDU2LjQ5LC03MSA0NTYuNDksLTY1IDQ2Mi40OSwtNTkgNDY4LjQ5LC01OSA0NjguNDksLTU5IDQ5OC43OCwtNTkgNDk4Ljc4LC01OSA1MDQuNzgsLTU5IDUxMC43OCwtNjUgNTEwLjc4LC03MSA1MTAuNzgsLTcxIDUxMC43OCwtODMgNTEwLjc4LC04MyA1MTAuNzgsLTg5IDUwNC43OCwtOTUgNDk4Ljc4LC05NSIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjQ2OC43MyIgeT0iLTczLjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMzIzZjRiIj5UaXRsZTwvdGV4dD4KPC9nPgo8IS0tIG45IC0tPgo8ZyBpZD0ibm9kZTEwIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uOTwvdGl0bGU+CjxwYXRoIGZpbGw9IiNmMGYxZjMiIHN0cm9rZT0iIzc3ODI4YyIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik01NTAuMzYsLTM2QzU1MC4zNiwtMzYgNDE2LjkxLC0zNiA0MTYuOTEsLTM2IDQxMC45MSwtMzYgNDA0LjkxLC0zMCA0MDQuOTEsLTI0IDQwNC45MSwtMjQgNDA0LjkxLC0xMiA0MDQuOTEsLTEyIDQwNC45MSwtNiA0MTAuOTEsMCA0MTYuOTEsMCA0MTYuOTEsMCA1NTAuMzYsMCA1NTAuMzYsMCA1NTYuMzYsMCA1NjIuMzYsLTYgNTYyLjM2LC0xMiA1NjIuMzYsLTEyIDU2Mi4zNiwtMjQgNTYyLjM2LC0yNCA1NjIuMzYsLTMwIDU1Ni4zNiwtMzYgNTUwLjM2LC0zNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjQxNy4xNSIgeT0iLTE0LjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMzIzZjRiIj5UZW1wb3JhbCBjb3ZlcmFnZTwvdGV4dD4KPC9nPgo8L2c+Cjwvc3ZnPgo=",
  "figures/overview/getty-tgn.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSI0NDgiCiB2aWV3Qm94PSIwLjAwIDAuMDAgNjU3LjAwIDE1MS4wMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CjxnIGlkPSJncmFwaDAiIGNsYXNzPSJncmFwaCIgdHJhbnNmb3JtPSJzY2FsZSgxIDEpIHJvdGF0ZSgwKSB0cmFuc2xhdGUoMTQuNCAxMzYuMikiPgo8dGl0bGU+T3ZlcnZpZXc8L3RpdGxlPgo8cG9seWdvbiBmaWxsPSIjZmZmZmZmIiBzdHJva2U9Im5vbmUiIHBvaW50cz0iLTE0LjQsMTQuNCAtMTQuNCwtMTM2LjIgNjQyLjI4LC0xMzYuMiA2NDIuMjgsMTQuNCAtMTQuNCwxNC40Ii8+CjwhLS0gbjAmIzQ1OyZndDtuMSAtLT4KPGcgaWQ9ImVkZ2UxIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24xPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHN0cm9rZS1kYXNoYXJyYXk9IjUsMiIgZD0iTTI0MC45NCwtMTAwLjg3QzE4MS42LC05Ny43MSA5My4xOSwtODkuNDEgNjcuODIsLTY3LjggNjEuMTYsLTYyLjEyIDU3LjMsLTUzLjYgNTUuMDcsLTQ1LjI1Ii8+Cjxwb2x5Z29uIGZpbGw9IiM2OTc0ODAiIHN0cm9rZT0iIzY5NzQ4MCIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjU3LjU4LC00NC43NCA1My42LC0zOC4xMSA1Mi41NywtNDUuNzcgNTcuNTgsLTQ0Ljc0Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNjcuODIiIHk9Ii01Ni4zIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMzZTQ5NTQiPsKgwqBwcmVmZXJyZWQgb3IgdmFyaWFudCBuYW1lwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjIgLS0+CjxnIGlkPSJlZGdlMiIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMjwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMjU1LjczLC04NS4zNUMyNDguMDcsLTgwLjU5IDI0MC43NiwtNzQuNzcgMjM1LjI1LC02Ny44IDIzMC4wOSwtNjEuMjYgMjI2LjgxLC01Mi45MSAyMjQuNzQsLTQ0Ljk3Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjIyNy4yNywtNDQuNTcgMjIzLjIzLC0zNy45OCAyMjIuMjcsLTQ1LjY1IDIyNy4yNywtNDQuNTciLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyMzUuMjUiIHk9Ii01Ni4zIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBicm9hZGVyIHBsYWNlwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjMgLS0+CjxnIGlkPSJlZGdlMyIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMzwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMzE4LjEyLC04NS4zOEMzMjQuMTgsLTc5Ljk5IDMzMC42MywtNzMuODYgMzM2LjE0LC02Ny44IDM0Mi45NywtNjAuMjggMzQ5Ljc2LC01MS41IDM1NS41OCwtNDMuNDgiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMzU3LjQ4LC00NS4yMSAzNTkuNjIsLTM3Ljc4IDM1My4zMSwtNDIuMjYgMzU3LjQ4LC00NS4yMSIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjM0Ni44NCIgeT0iLTU2LjMiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoHBsYWNlIHR5cGXCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAmIzQ1OyZndDtuNCAtLT4KPGcgaWQ9ImVkZ2U0IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O240PC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHN0cm9rZS1kYXNoYXJyYXk9IjUsMiIgZD0iTTM1My40LC05Mi43N0MzNzcuNzIsLTg3LjI0IDQwNi4wNSwtNzkuMTQgNDMwLjE0LC02Ny44IDQ0NC41MSwtNjEuMDQgNDU5LjAxLC01MS4xNSA0NzAuOSwtNDIuMDQiLz4KPHBvbHlnb24gZmlsbD0iIzY5NzQ4MCIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iNDcyLjQzLC00NC4wOSA0NzYuNTksLTM3LjU3IDQ2OS4yNywtNDAuMDcgNDcyLjQzLC00NC4wOSIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjQ1NC4wMSIgeT0iLTU2LjMiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzNlNDk1NCI+wqDCoGhhcyBjb29yZGluYXRlcyB3aGVuIGtub3duwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wIC0tPgo8ZyBpZD0ibm9kZTEiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4wPC90aXRsZT4KPHBhdGggZmlsbD0iI2NiZTNlOSIgc3Ryb2tlPSIjMzE1YTY4IiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTM0MC45LC0xMjEuOEMzNDAuOSwtMTIxLjggMjUzLjM4LC0xMjEuOCAyNTMuMzgsLTEyMS44IDI0Ny4zOCwtMTIxLjggMjQxLjM4LC0xMTUuOCAyNDEuMzgsLTEwOS44IDI0MS4zOCwtMTA5LjggMjQxLjM4LC05Ny44IDI0MS4zOCwtOTcuOCAyNDEuMzgsLTkxLjggMjQ3LjM4LC04NS44IDI1My4zOCwtODUuOCAyNTMuMzgsLTg1LjggMzQwLjksLTg1LjggMzQwLjksLTg1LjggMzQ2LjksLTg1LjggMzUyLjksLTkxLjggMzUyLjksLTk3LjggMzUyLjksLTk3LjggMzUyLjksLTEwOS44IDM1Mi45LC0xMDkuOCAzNTIuOSwtMTE1LjggMzQ2LjksLTEyMS44IDM0MC45LC0xMjEuOCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjI1My42MiIgeT0iLTEwMC40NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE2M2M0OCI+UGxhY2UgcmVjb3JkPC90ZXh0Pgo8L2c+CjwhLS0gbjEgLS0+CjxnIGlkPSJub2RlMiIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjE8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZjBmMWYzIiBzdHJva2U9IiM3NzgyOGMiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNOTIuMjgsLTM2QzkyLjI4LC0zNiAxMiwtMzYgMTIsLTM2IDYsLTM2IDAsLTMwIDAsLTI0IDAsLTI0IDAsLTEyIDAsLTEyIDAsLTYgNiwwIDEyLDAgMTIsMCA5Mi4yOCwwIDkyLjI4LDAgOTguMjgsMCAxMDQuMjgsLTYgMTA0LjI4LC0xMiAxMDQuMjgsLTEyIDEwNC4yOCwtMjQgMTA0LjI4LC0yNCAxMDQuMjgsLTMwIDk4LjI4LC0zNiA5Mi4yOCwtMzYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMi4yNCIgeT0iLTE0LjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMzIzZjRiIj5QbGFjZSBuYW1lPC90ZXh0Pgo8L2c+CjwhLS0gbjIgLS0+CjxnIGlkPSJub2RlMyIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjI8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMjg5LjA4LC0zNkMyODkuMDgsLTM2IDE1My4yLC0zNiAxNTMuMiwtMzYgMTQ3LjIsLTM2IDE0MS4yLC0zMCAxNDEuMiwtMjQgMTQxLjIsLTI0IDE0MS4yLC0xMiAxNDEuMiwtMTIgMTQxLjIsLTYgMTQ3LjIsMCAxNTMuMiwwIDE1My4yLDAgMjg5LjA4LDAgMjg5LjA4LDAgMjk1LjA4LDAgMzAxLjA4LC02IDMwMS4wOCwtMTIgMzAxLjA4LC0xMiAzMDEuMDgsLTI0IDMwMS4wOCwtMjQgMzAxLjA4LC0zMCAyOTUuMDgsLTM2IDI4OS4wOCwtMzYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxNTMuNDQiIHk9Ii0xNC42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+UGFyZW50IHBsYWNlIHJlY29yZDwvdGV4dD4KPC9nPgo8IS0tIG4zIC0tPgo8ZyBpZD0ibm9kZTQiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4zPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTQwOC4yNSwtMzZDNDA4LjI1LC0zNiAzMzYuMDMsLTM2IDMzNi4wMywtMzYgMzMwLjAzLC0zNiAzMjQuMDMsLTMwIDMyNC4wMywtMjQgMzI0LjAzLC0yNCAzMjQuMDMsLTEyIDMyNC4wMywtMTIgMzI0LjAzLC02IDMzMC4wMywwIDMzNi4wMywwIDMzNi4wMywwIDQwOC4yNSwwIDQwOC4yNSwwIDQxNC4yNSwwIDQyMC4yNSwtNiA0MjAuMjUsLTEyIDQyMC4yNSwtMTIgNDIwLjI1LC0yNCA0MjAuMjUsLTI0IDQyMC4yNSwtMzAgNDE0LjI1LC0zNiA0MDguMjUsLTM2Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMzM2LjI3IiB5PSItMTQuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPlBsYWNlIHR5cGU8L3RleHQ+CjwvZz4KPCEtLSBuNCAtLT4KPGcgaWQ9Im5vZGU1IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uNDwvdGl0bGU+CjxwYXRoIGZpbGw9IiNmMGYxZjMiIHN0cm9rZT0iIzc3ODI4YyIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik01NDAuNjgsLTM2QzU0MC42OCwtMzYgNDU1LjYsLTM2IDQ1NS42LC0zNiA0NDkuNiwtMzYgNDQzLjYsLTMwIDQ0My42LC0yNCA0NDMuNiwtMjQgNDQzLjYsLTEyIDQ0My42LC0xMiA0NDMuNiwtNiA0NDkuNiwwIDQ1NS42LDAgNDU1LjYsMCA1NDAuNjgsMCA1NDAuNjgsMCA1NDYuNjgsMCA1NTIuNjgsLTYgNTUyLjY4LC0xMiA1NTIuNjgsLTEyIDU1Mi42OCwtMjQgNTUyLjY4LC0yNCA1NTIuNjgsLTMwIDU0Ni42OCwtMzYgNTQwLjY4LC0zNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjQ1NS44NCIgeT0iLTE0LjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMzIzZjRiIj5Db29yZGluYXRlczwvdGV4dD4KPC9nPgo8L2c+Cjwvc3ZnPgo=",
  "figures/overview/seavox.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTY0MyIgaGVpZ2h0PSIxNDEwIgogdmlld0JveD0iMC4wMCAwLjAwIDI3NS4wMCAyMzYuMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgo8ZyBpZD0iZ3JhcGgwIiBjbGFzcz0iZ3JhcGgiIHRyYW5zZm9ybT0ic2NhbGUoMSAxKSByb3RhdGUoMCkgdHJhbnNsYXRlKDE0LjQgMjIyKSI+Cjx0aXRsZT5PdmVydmlldzwvdGl0bGU+Cjxwb2x5Z29uIGZpbGw9IiNmZmZmZmYiIHN0cm9rZT0ibm9uZSIgcG9pbnRzPSItMTQuNCwxNC40IC0xNC40LC0yMjIgMjYwLjI3LC0yMjIgMjYwLjI3LDE0LjQgLTE0LjQsMTQuNCIvPgo8IS0tIG4wJiM0NTsmZ3Q7bjEgLS0+CjxnIGlkPSJlZGdlMSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNNzAuNjUsLTE3MS4yNEM3MC42NSwtMTU5LjY2IDcwLjY1LC0xNDQuMjMgNzAuNjUsLTEzMS4xNiIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSI3My4yMSwtMTMxLjE3IDcwLjY1LC0xMjMuODcgNjguMSwtMTMxLjE3IDczLjIxLC0xMzEuMTciLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI3MC42NSIgeT0iLTE0Mi4xIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBza29zOm1lbWJlcsKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMSYjNDU7Jmd0O24xIC0tPgo8ZyBpZD0iZWRnZTMiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4xJiM0NTsmZ3Q7bjE8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTEzMS4yMiwtMTExLjYxQzE0NC4zMywtMTEwLjg0IDE1My44MywtMTA4LjI0IDE1My44MywtMTAzLjggMTUzLjgzLC0xMDAuNDMgMTQ4LjM3LC05OC4xMyAxNDAuMDIsLTk2Ljg3Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjE0MC40NSwtOTQuMzUgMTMyLjkzLC05Ni4xNyAxMzkuOTQsLTk5LjQzIDE0MC40NSwtOTQuMzUiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxNTMuODMiIHk9Ii05OS4yIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBza29zOmJyb2FkZXLCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjEmIzQ1OyZndDtuMiAtLT4KPGcgaWQ9ImVkZ2UyIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMSYjNDU7Jmd0O24yPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHN0cm9rZS1kYXNoYXJyYXk9IjUsMiIgZD0iTTcwLjY1LC04NS40NEM3MC42NSwtNzMuODYgNzAuNjUsLTU4LjQzIDcwLjY1LC00NS4zNiIvPgo8cG9seWdvbiBmaWxsPSIjNjk3NDgwIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSI3My4yMSwtNDUuMzcgNzAuNjUsLTM4LjA3IDY4LjEsLTQ1LjM3IDczLjIxLC00NS4zNyIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjcwLjY1IiB5PSItNTYuMyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjM2U0OTU0Ij7CoMKgc2tvczpwcmVmTGFiZWzCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAgLS0+CjxnIGlkPSJub2RlMSIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjA8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMTI0Ljg4LC0yMDcuNkMxMjQuODgsLTIwNy42IDE2LjQzLC0yMDcuNiAxNi40MywtMjA3LjYgMTAuNDMsLTIwNy42IDQuNDMsLTIwMS42IDQuNDMsLTE5NS42IDQuNDMsLTE5NS42IDQuNDMsLTE4My42IDQuNDMsLTE4My42IDQuNDMsLTE3Ny42IDEwLjQzLC0xNzEuNiAxNi40MywtMTcxLjYgMTYuNDMsLTE3MS42IDEyNC44OCwtMTcxLjYgMTI0Ljg4LC0xNzEuNiAxMzAuODgsLTE3MS42IDEzNi44OCwtMTc3LjYgMTM2Ljg4LC0xODMuNiAxMzYuODgsLTE4My42IDEzNi44OCwtMTk1LjYgMTM2Ljg4LC0xOTUuNiAxMzYuODgsLTIwMS42IDEzMC44OCwtMjA3LjYgMTI0Ljg4LC0yMDcuNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjE2LjY3IiB5PSItMTg2LjI1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5za29zOkNvbGxlY3Rpb248L3RleHQ+CjwvZz4KPCEtLSBuMSAtLT4KPGcgaWQ9Im5vZGUyIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMTwvdGl0bGU+CjxwYXRoIGZpbGw9IiNjYmUzZTkiIHN0cm9rZT0iIzMxNWE2OCIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0xMTguODMsLTEyMS44QzExOC44MywtMTIxLjggMjIuNDcsLTEyMS44IDIyLjQ3LC0xMjEuOCAxNi40NywtMTIxLjggMTAuNDcsLTExNS44IDEwLjQ3LC0xMDkuOCAxMC40NywtMTA5LjggMTAuNDcsLTk3LjggMTAuNDcsLTk3LjggMTAuNDcsLTkxLjggMTYuNDcsLTg1LjggMjIuNDcsLTg1LjggMjIuNDcsLTg1LjggMTE4LjgzLC04NS44IDExOC44MywtODUuOCAxMjQuODMsLTg1LjggMTMwLjgzLC05MS44IDEzMC44MywtOTcuOCAxMzAuODMsLTk3LjggMTMwLjgzLC0xMDkuOCAxMzAuODMsLTEwOS44IDEzMC44MywtMTE1LjggMTI0LjgzLC0xMjEuOCAxMTguODMsLTEyMS44Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjIuNzEiIHk9Ii0xMDAuNDUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNjNjNDgiPnNrb3M6Q29uY2VwdDwvdGV4dD4KPC9nPgo8IS0tIG4yIC0tPgo8ZyBpZD0ibm9kZTMiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4yPC90aXRsZT4KPHBhdGggZmlsbD0iI2YwZjFmMyIgc3Ryb2tlPSIjNzc4MjhjIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTEyOS4zMSwtMzZDMTI5LjMxLC0zNiAxMiwtMzYgMTIsLTM2IDYsLTM2IDAsLTMwIDAsLTI0IDAsLTI0IDAsLTEyIDAsLTEyIDAsLTYgNiwwIDEyLDAgMTIsMCAxMjkuMzEsMCAxMjkuMzEsMCAxMzUuMzEsMCAxNDEuMzEsLTYgMTQxLjMxLC0xMiAxNDEuMzEsLTEyIDE0MS4zMSwtMjQgMTQxLjMxLC0yNCAxNDEuMzEsLTMwIDEzNS4zMSwtMzYgMTI5LjMxLC0zNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjEyLjI0IiB5PSItMTQuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMzMjNmNGIiPldhdGVyYm9keSBuYW1lPC90ZXh0Pgo8L2c+CjwvZz4KPC9zdmc+Cg==",
  "figures/overview/world-historical-gazetteer.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSIxMTc3Igogdmlld0JveD0iMC4wMCAwLjAwIDQwNi4wMCAyNDUuMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgo8ZyBpZD0iZ3JhcGgwIiBjbGFzcz0iZ3JhcGgiIHRyYW5zZm9ybT0ic2NhbGUoMSAxKSByb3RhdGUoMCkgdHJhbnNsYXRlKDE0LjQgMjMwLjg0KSI+Cjx0aXRsZT5PdmVydmlldzwvdGl0bGU+Cjxwb2x5Z29uIGZpbGw9IiNmZmZmZmYiIHN0cm9rZT0ibm9uZSIgcG9pbnRzPSItMTQuNCwxNC40IC0xNC40LC0yMzAuODQgMzkxLjk2LC0yMzAuODQgMzkxLjk2LDE0LjQgLTE0LjQsMTQuNCIvPgo8IS0tIG4wJiM0NTsmZ3Q7bjEgLS0+CjxnIGlkPSJlZGdlMSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMTA1LjUzLC0xNzkuOTZDOTUuNjYsLTE3NS4yNSA4NS45MiwtMTY5LjQ1IDc3LjgsLTE2Mi40NCA2OC45MywtMTU0Ljc5IDYxLjY5LC0xNDQuMTQgNTYuMjgsLTEzNC4zOCIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSI1OC42LC0xMzMuMyA1Mi45NiwtMTI4IDU0LjA3LC0xMzUuNjYgNTguNiwtMTMzLjMiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI3Ny44IiB5PSItMTUwLjk0IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBoYXMgbmFtZcKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O24yIC0tPgo8ZyBpZD0iZWRnZTIiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjI8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTE1OC44NiwtMTgwLjAxQzE1OC44NiwtMTY3LjMyIDE1OC44NiwtMTQ5LjkyIDE1OC44NiwtMTM1LjU0Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjE2MS40MiwtMTM1LjY0IDE1OC44NiwtMTI4LjM0IDE1Ni4zMSwtMTM1LjY0IDE2MS40MiwtMTM1LjY0Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTU4Ljg2IiB5PSItMTUwLjk0IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBoYXMgZ2VvbWV0cnnCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAmIzQ1OyZndDtuMyAtLT4KPGcgaWQ9ImVkZ2UzIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24zPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0yMjUuMzYsLTE3OS44OUMyMzcuMDgsLTE3NS4yNCAyNDguNzUsLTE2OS40OCAyNTguODYsLTE2Mi40NCAyNjguMjUsLTE1NS45IDI3Ni43NiwtMTQ2LjgzIDI4My43NCwtMTM4LjA0Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjI4NS41OCwtMTM5LjgzIDI4Ny45NSwtMTMyLjQ3IDI4MS41MSwtMTM2Ljc1IDI4NS41OCwtMTM5LjgzIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjc0LjQzIiB5PSItMTUwLjk0IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBsaW5rcyB0b8KgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMSYjNDU7Jmd0O240IC0tPgo8ZyBpZD0iZWRnZTQiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4xJiM0NTsmZ3Q7bjQ8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTQxLjI4LC04OS44MkMzOS45NCwtNzguODQgNDAsLTY0Ljc3IDQ2LjEyLC01NCA0OC42NSwtNDkuNTUgNTIuMDEsLTQ1LjU4IDU1LjgyLC00Mi4wNiIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSI1Ny4yLC00NC4yMyA2MS4yNiwtMzcuNjUgNTMuOTgsLTQwLjI2IDU3LjIsLTQ0LjIzIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNDYuMTIiIHk9Ii01Ni4zIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBxdWFsaWZpZWQgYnnCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjImIzQ1OyZndDtuNCAtLT4KPGcgaWQ9ImVkZ2U1IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMiYjNDU7Jmd0O240PC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0xNTAuOSwtODkuOTNDMTQ1LjcxLC03OS4yNiAxMzguNTEsLTY1LjQ3IDEzMC44NiwtNTQgMTI4LjQ3LC01MC40MSAxMjUuNzgsLTQ2Ljc2IDEyMy4wMiwtNDMuMjQiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMTI1LjAzLC00MS42NSAxMTguNDQsLTM3LjU5IDEyMS4wNiwtNDQuODcgMTI1LjAzLC00MS42NSIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjEzOC42NCIgeT0iLTU2LjMiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoHF1YWxpZmllZCBiecKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCAtLT4KPGcgaWQ9Im5vZGUxIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMDwvdGl0bGU+CjxwYXRoIGZpbGw9IiNjYmUzZTkiIHN0cm9rZT0iIzMxNWE2OCIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0yMTYuNzIsLTIxNi40NEMyMTYuNzIsLTIxNi40NCAxMDEsLTIxNi40NCAxMDEsLTIxNi40NCA5NSwtMjE2LjQ0IDg5LC0yMTAuNDQgODksLTIwNC40NCA4OSwtMjA0LjQ0IDg5LC0xOTIuNDQgODksLTE5Mi40NCA4OSwtMTg2LjQ0IDk1LC0xODAuNDQgMTAxLC0xODAuNDQgMTAxLC0xODAuNDQgMjE2LjcyLC0xODAuNDQgMjE2LjcyLC0xODAuNDQgMjIyLjcyLC0xODAuNDQgMjI4LjcyLC0xODYuNDQgMjI4LjcyLC0xOTIuNDQgMjI4LjcyLC0xOTIuNDQgMjI4LjcyLC0yMDQuNDQgMjI4LjcyLC0yMDQuNDQgMjI4LjcyLC0yMTAuNDQgMjIyLjcyLC0yMTYuNDQgMjE2LjcyLC0yMTYuNDQiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMDEuMjQiIHk9Ii0xOTUuMDkiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNjNjNDgiPlBsYWNlIGF0dGVzdGF0aW9uPC90ZXh0Pgo8L2c+CjwhLS0gbjEgLS0+CjxnIGlkPSJub2RlMiIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjE8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNNzcuNzIsLTEyNi4yMkM3Ny43MiwtMTI2LjIyIDEyLC0xMjYuMjIgMTIsLTEyNi4yMiA2LC0xMjYuMjIgMCwtMTIwLjIyIDAsLTExNC4yMiAwLC0xMTQuMjIgMCwtMTAyLjIyIDAsLTEwMi4yMiAwLC05Ni4yMiA2LC05MC4yMiAxMiwtOTAuMjIgMTIsLTkwLjIyIDc3LjcyLC05MC4yMiA3Ny43MiwtOTAuMjIgODMuNzIsLTkwLjIyIDg5LjcyLC05Ni4yMiA4OS43MiwtMTAyLjIyIDg5LjcyLC0xMDIuMjIgODkuNzIsLTExNC4yMiA4OS43MiwtMTE0LjIyIDg5LjcyLC0xMjAuMjIgODMuNzIsLTEyNi4yMiA3Ny43MiwtMTI2LjIyIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTIuMjQiIHk9Ii0xMDQuODciIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPlRvcG9ueW08L3RleHQ+CjwvZz4KPCEtLSBuMiAtLT4KPGcgaWQ9Im5vZGUzIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMjwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0xOTIuOTUsLTEyNi4yMkMxOTIuOTUsLTEyNi4yMiAxMjQuNzgsLTEyNi4yMiAxMjQuNzgsLTEyNi4yMiAxMTguNzgsLTEyNi4yMiAxMTIuNzgsLTEyMC4yMiAxMTIuNzgsLTExNC4yMiAxMTIuNzgsLTExNC4yMiAxMTIuNzgsLTEwMi4yMiAxMTIuNzgsLTEwMi4yMiAxMTIuNzgsLTk2LjIyIDExOC43OCwtOTAuMjIgMTI0Ljc4LC05MC4yMiAxMjQuNzgsLTkwLjIyIDE5Mi45NSwtOTAuMjIgMTkyLjk1LC05MC4yMiAxOTguOTUsLTkwLjIyIDIwNC45NSwtOTYuMjIgMjA0Ljk1LC0xMDIuMjIgMjA0Ljk1LC0xMDIuMjIgMjA0Ljk1LC0xMTQuMjIgMjA0Ljk1LC0xMTQuMjIgMjA0Ljk1LC0xMjAuMjIgMTk4Ljk1LC0xMjYuMjIgMTkyLjk1LC0xMjYuMjIiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMjUuMDIiIHk9Ii0xMDQuODciIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPkdlb21ldHJ5PC90ZXh0Pgo8L2c+CjwhLS0gbjMgLS0+CjxnIGlkPSJub2RlNCIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMzY1LjU2LC0xMzAuNjRDMzY1LjU2LC0xMzAuNjQgMjQwLjE2LC0xMzAuNjQgMjQwLjE2LC0xMzAuNjQgMjM0LjE2LC0xMzAuNjQgMjI4LjE2LC0xMjQuNjQgMjI4LjE2LC0xMTguNjQgMjI4LjE2LC0xMTguNjQgMjI4LjE2LC05Ny44IDIyOC4xNiwtOTcuOCAyMjguMTYsLTkxLjggMjM0LjE2LC04NS44IDI0MC4xNiwtODUuOCAyNDAuMTYsLTg1LjggMzY1LjU2LC04NS44IDM2NS41NiwtODUuOCAzNzEuNTYsLTg1LjggMzc3LjU2LC05MS44IDM3Ny41NiwtOTcuOCAzNzcuNTYsLTk3LjggMzc3LjU2LC0xMTguNjQgMzc3LjU2LC0xMTguNjQgMzc3LjU2LC0xMjQuNjQgMzcxLjU2LC0xMzAuNjQgMzY1LjU2LC0xMzAuNjQiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyNDAuNCIgeT0iLTExMC42NyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+RXh0ZXJuYWwgZ2F6ZXR0ZWVyPC90ZXh0Pgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjI4MC4zIiB5PSItOTYuMTciIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPnJlY29yZDwvdGV4dD4KPC9nPgo8IS0tIG40IC0tPgo8ZyBpZD0ibm9kZTUiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm40PC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTE0NS4yLC0zNkMxNDUuMiwtMzYgNTguNTMsLTM2IDU4LjUzLC0zNiA1Mi41MywtMzYgNDYuNTMsLTMwIDQ2LjUzLC0yNCA0Ni41MywtMjQgNDYuNTMsLTEyIDQ2LjUzLC0xMiA0Ni41MywtNiA1Mi41MywwIDU4LjUzLDAgNTguNTMsMCAxNDUuMiwwIDE0NS4yLDAgMTUxLjIsMCAxNTcuMiwtNiAxNTcuMiwtMTIgMTU3LjIsLTEyIDE1Ny4yLC0yNCAxNTcuMiwtMjQgMTU3LjIsLTMwIDE1MS4yLC0zNiAxNDUuMiwtMzYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI1OC43NyIgeT0iLTE0LjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5XaGVuIG9iamVjdDwvdGV4dD4KPC9nPgo8L2c+Cjwvc3ZnPgo=",
  "figures/overview/pleiades.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSIxMTk4Igogdmlld0JveD0iMC4wMCAwLjAwIDM4NC4wMCAyMzYuMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgo8ZyBpZD0iZ3JhcGgwIiBjbGFzcz0iZ3JhcGgiIHRyYW5zZm9ybT0ic2NhbGUoMSAxKSByb3RhdGUoMCkgdHJhbnNsYXRlKDE0LjQgMjIyKSI+Cjx0aXRsZT5PdmVydmlldzwvdGl0bGU+Cjxwb2x5Z29uIGZpbGw9IiNmZmZmZmYiIHN0cm9rZT0ibm9uZSIgcG9pbnRzPSItMTQuNCwxNC40IC0xNC40LC0yMjIgMzcwLjA0LC0yMjIgMzcwLjA0LDE0LjQgLTE0LjQsMTQuNCIvPgo8IS0tIG4wJiM0NTsmZ3Q7bjEgLS0+CjxnIGlkPSJlZGdlMSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMTA4LjAxLC0xNzguMDRDOTQuMTIsLTE3Mi4zMiA3OC4yNCwtMTY0LjIyIDY2LjE1LC0xNTMuNiA1OC42OCwtMTQ3LjA0IDUyLjI4LC0xMzguMyA0Ny4yMywtMTMwLjAzIi8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjQ5LjUyLC0xMjguODkgNDMuNjcsLTEyMy44MyA0NS4wOSwtMTMxLjQ0IDQ5LjUyLC0xMjguODkiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI2Ni4xNSIgeT0iLTE0Mi4xIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBjb250YWluc8KgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O24yIC0tPgo8ZyBpZD0iZWRnZTIiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjI8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTEzOS41NCwtMTcxLjI0QzEzOS41NCwtMTU5LjY2IDEzOS41NCwtMTQ0LjIzIDEzOS41NCwtMTMxLjE2Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjE0Mi4xLC0xMzEuMTcgMTM5LjU0LC0xMjMuODcgMTM2Ljk5LC0xMzEuMTcgMTQyLjEsLTEzMS4xNyIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjEzOS41NCIgeT0iLTE0Mi4xIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBjb250YWluc8KgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O240IC0tPgo8ZyBpZD0iZWRnZTUiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjQ8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTE3MS4wNywtMTc0Ljk2QzE4NC4xNywtMTY4LjkxIDE5OS4zNiwtMTYxLjQxIDIxMi41NCwtMTUzLjYgMjI1LjY5LC0xNDUuODEgMjM5LjUxLC0xMzYuMTkgMjUxLjI0LC0xMjcuNTUiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMjUyLjUzLC0xMjkuNzcgMjU2Ljg2LC0xMjMuMzUgMjQ5LjQ4LC0xMjUuNjcgMjUyLjUzLC0xMjkuNzciLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyMzMuODIiIHk9Ii0xNDIuMSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgaGFzIHJlZmVyZW5jZcKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMSYjNDU7Jmd0O24zIC0tPgo8ZyBpZD0iZWRnZTMiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4xJiM0NTsmZ3Q7bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTIyLjI2LC04NS4yN0MxNy4xLC03NS41OSAxMy40NiwtNjMuNjIgMTkuMTgsLTU0IDIxLjg5LC00OS40NSAyNS40MiwtNDUuNDUgMjkuNDMsLTQxLjk1Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjMwLjk0LC00NC4wMSAzNS4yMSwtMzcuNTUgMjcuODUsLTM5Ljk0IDMwLjk0LC00NC4wMSIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjE5LjE4IiB5PSItNTYuMyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgaGFzIGF0dGVzdGF0aW9uwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4yJiM0NTsmZ3Q7bjMgLS0+CjxnIGlkPSJlZGdlNCIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjImIzQ1OyZndDtuMzwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMTM0LjkyLC04NS42NEMxMzEuNzksLTc1Ljg2IDEyNy4wNCwtNjMuNjYgMTIwLjU0LC01NCAxMTcuODksLTUwLjA2IDExNC43MiwtNDYuMjMgMTExLjM3LC00Mi42NCIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIxMTMuMzksLTQxLjA0IDEwNi40MiwtMzcuNjggMTA5Ljc3LC00NC42NSAxMTMuMzksLTQxLjA0Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTI3LjUxIiB5PSItNTYuMyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgaGFzIGF0dGVzdGF0aW9uwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wIC0tPgo8ZyBpZD0ibm9kZTEiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4wPC90aXRsZT4KPHBhdGggZmlsbD0iI2NiZTNlOSIgc3Ryb2tlPSIjMzE1YTY4IiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTE1OC43MywtMjA3LjZDMTU4LjczLC0yMDcuNiAxMjAuMzYsLTIwNy42IDEyMC4zNiwtMjA3LjYgMTE0LjM2LC0yMDcuNiAxMDguMzYsLTIwMS42IDEwOC4zNiwtMTk1LjYgMTA4LjM2LC0xOTUuNiAxMDguMzYsLTE4My42IDEwOC4zNiwtMTgzLjYgMTA4LjM2LC0xNzcuNiAxMTQuMzYsLTE3MS42IDEyMC4zNiwtMTcxLjYgMTIwLjM2LC0xNzEuNiAxNTguNzMsLTE3MS42IDE1OC43MywtMTcxLjYgMTY0LjczLC0xNzEuNiAxNzAuNzMsLTE3Ny42IDE3MC43MywtMTgzLjYgMTcwLjczLC0xODMuNiAxNzAuNzMsLTE5NS42IDE3MC43MywtMTk1LjYgMTcwLjczLC0yMDEuNiAxNjQuNzMsLTIwNy42IDE1OC43MywtMjA3LjYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMjAuNiIgeT0iLTE4Ni4yNSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE2M2M0OCI+UGxhY2U8L3RleHQ+CjwvZz4KPCEtLSBuMSAtLT4KPGcgaWQ9Im5vZGUyIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMTwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik01NC41MywtMTIxLjhDNTQuNTMsLTEyMS44IDE0LjU2LC0xMjEuOCAxNC41NiwtMTIxLjggOC41NiwtMTIxLjggMi41NiwtMTE1LjggMi41NiwtMTA5LjggMi41NiwtMTA5LjggMi41NiwtOTcuOCAyLjU2LC05Ny44IDIuNTYsLTkxLjggOC41NiwtODUuOCAxNC41NiwtODUuOCAxNC41NiwtODUuOCA1NC41MywtODUuOCA1NC41MywtODUuOCA2MC41MywtODUuOCA2Ni41MywtOTEuOCA2Ni41MywtOTcuOCA2Ni41MywtOTcuOCA2Ni41MywtMTA5LjggNjYuNTMsLTEwOS44IDY2LjUzLC0xMTUuOCA2MC41MywtMTIxLjggNTQuNTMsLTEyMS44Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTQuOCIgeT0iLTEwMC40NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+TmFtZTwvdGV4dD4KPC9nPgo8IS0tIG4yIC0tPgo8ZyBpZD0ibm9kZTMiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4yPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTE2OS45OSwtMTIxLjhDMTY5Ljk5LC0xMjEuOCAxMDkuMSwtMTIxLjggMTA5LjEsLTEyMS44IDEwMy4xLC0xMjEuOCA5Ny4xLC0xMTUuOCA5Ny4xLC0xMDkuOCA5Ny4xLC0xMDkuOCA5Ny4xLC05Ny44IDk3LjEsLTk3LjggOTcuMSwtOTEuOCAxMDMuMSwtODUuOCAxMDkuMSwtODUuOCAxMDkuMSwtODUuOCAxNjkuOTksLTg1LjggMTY5Ljk5LC04NS44IDE3NS45OSwtODUuOCAxODEuOTksLTkxLjggMTgxLjk5LC05Ny44IDE4MS45OSwtOTcuOCAxODEuOTksLTEwOS44IDE4MS45OSwtMTA5LjggMTgxLjk5LC0xMTUuOCAxNzUuOTksLTEyMS44IDE2OS45OSwtMTIxLjgiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMDkuMzQiIHk9Ii0xMDAuNDUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPkxvY2F0aW9uPC90ZXh0Pgo8L2c+CjwhLS0gbjMgLS0+CjxnIGlkPSJub2RlNCIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMTU1LjA5LC0zNkMxNTUuMDksLTM2IDEyLC0zNiAxMiwtMzYgNiwtMzYgMCwtMzAgMCwtMjQgMCwtMjQgMCwtMTIgMCwtMTIgMCwtNiA2LDAgMTIsMCAxMiwwIDE1NS4wOSwwIDE1NS4wOSwwIDE2MS4wOSwwIDE2Ny4wOSwtNiAxNjcuMDksLTEyIDE2Ny4wOSwtMTIgMTY3LjA5LC0yNCAxNjcuMDksLTI0IDE2Ny4wOSwtMzAgMTYxLjA5LC0zNiAxNTUuMDksLTM2Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTIuMjQiIHk9Ii0xNC42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+VGVtcG9yYWwgYXR0ZXN0YXRpb248L3RleHQ+CjwvZz4KPCEtLSBuNCAtLT4KPGcgaWQ9Im5vZGU1IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uNDwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0zNDMuNjQsLTEyMS44QzM0My42NCwtMTIxLjggMjE3LjQ1LC0xMjEuOCAyMTcuNDUsLTEyMS44IDIxMS40NSwtMTIxLjggMjA1LjQ1LC0xMTUuOCAyMDUuNDUsLTEwOS44IDIwNS40NSwtMTA5LjggMjA1LjQ1LC05Ny44IDIwNS40NSwtOTcuOCAyMDUuNDUsLTkxLjggMjExLjQ1LC04NS44IDIxNy40NSwtODUuOCAyMTcuNDUsLTg1LjggMzQzLjY0LC04NS44IDM0My42NCwtODUuOCAzNDkuNjQsLTg1LjggMzU1LjY0LC05MS44IDM1NS42NCwtOTcuOCAzNTUuNjQsLTk3LjggMzU1LjY0LC0xMDkuOCAzNTUuNjQsLTEwOS44IDM1NS42NCwtMTE1LjggMzQ5LjY0LC0xMjEuOCAzNDMuNjQsLTEyMS44Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjE3LjY5IiB5PSItMTAwLjQ1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5SZWZlcmVuY2UgY2l0YXRpb248L3RleHQ+CjwvZz4KPC9nPgo8L3N2Zz4K",
  "figures/overview/europeana-places.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSIxMDE5Igogdmlld0JveD0iMC4wMCAwLjAwIDQ2OS4wMCAyNDUuMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgo8ZyBpZD0iZ3JhcGgwIiBjbGFzcz0iZ3JhcGgiIHRyYW5zZm9ybT0ic2NhbGUoMSAxKSByb3RhdGUoMCkgdHJhbnNsYXRlKDE0LjQgMjMwLjg0KSI+Cjx0aXRsZT5PdmVydmlldzwvdGl0bGU+Cjxwb2x5Z29uIGZpbGw9IiNmZmZmZmYiIHN0cm9rZT0ibm9uZSIgcG9pbnRzPSItMTQuNCwxNC40IC0xNC40LC0yMzAuODQgNDU0Ljc4LC0yMzAuODQgNDU0Ljc4LDE0LjQgLTE0LjQsMTQuNCIvPgo8IS0tIG4wJiM0NTsmZ3Q7bjEgLS0+CjxnIGlkPSJlZGdlMSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMTU0LjIsLTE4MC4wNUMxNjcuODMsLTE3MC4zIDE4NS40OSwtMTU4LjIyIDIwMS45NSwtMTQ4LjY0IDIwOS45NCwtMTQzLjk5IDIxOC42MywtMTM5LjM5IDIyNy4xMiwtMTM1LjEyIi8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjIyOC4yMSwtMTM3LjQ0IDIzMy42MywtMTMxLjkxIDIyNS45NSwtMTMyLjg1IDIyOC4yMSwtMTM3LjQ0Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjAxLjk1IiB5PSItMTUwLjk0IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBvcmU6cHJveHlGb3LCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAmIzQ1OyZndDtuMiAtLT4KPGcgaWQ9ImVkZ2UyIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24yPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik05MS4yMiwtMTc5Ljk2Qzg0LjYzLC0xNzUuMjQgNzguNjksLTE2OS40NSA3NC44LC0xNjIuNDQgNzEuMDYsLTE1NS43IDY5Ljk3LC0xNDcuNTggNzAuMTEsLTEzOS45MiIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSI3Mi42NiwtMTQwLjEyIDcwLjY3LC0xMzIuNjUgNjcuNTYsLTEzOS43MyA3Mi42NiwtMTQwLjEyIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNzQuOCIgeT0iLTE1MC45NCIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgZGN0ZXJtczpzcGF0aWFswqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4yJiM0NTsmZ3Q7bjQgLS0+CjxnIGlkPSJlZGdlNCIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjImIzQ1OyZndDtuNDwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNNzQuNywtOTQuMjFDNzQuNywtODIuNzkgNzQuNywtNjcuNTQgNzQuNywtNTQuMTIiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iNzcuMjUsLTU0LjIyIDc0LjcsLTQ2LjkyIDcyLjE0LC01NC4yMiA3Ny4yNSwtNTQuMjIiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI3NC43IiB5PSItNjUuMTQiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoGNhbiBsaW5rIHRvwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4zJiM0NTsmZ3Q7bjEgLS0+CjxnIGlkPSJlZGdlMyIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjMmIzQ1OyZndDtuMTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMzE1LjYsLTE4MC4wNEMzMTAuNTQsLTE3MC42MiAzMDQuMDEsLTE1OC44NiAyOTcuNywtMTQ4LjY0IDI5NS42NCwtMTQ1LjMxIDI5My40LC0xNDEuODUgMjkxLjE0LC0xMzguNDYiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMjkzLjQyLC0xMzcuMjYgMjg3LjIxLC0xMzIuNjYgMjg5LjE5LC0xNDAuMTMgMjkzLjQyLC0xMzcuMjYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIzMDUuNTEiIHk9Ii0xNTAuOTQiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoGVkbTphZ2dyZWdhdGVkQ0hPwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wIC0tPgo8ZyBpZD0ibm9kZTEiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4wPC90aXRsZT4KPHBhdGggZmlsbD0iI2NiZTNlOSIgc3Ryb2tlPSIjMzE1YTY4IiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTE2NC43OCwtMjE2LjQ0QzE2NC43OCwtMjE2LjQ0IDk2LjYxLC0yMTYuNDQgOTYuNjEsLTIxNi40NCA5MC42MSwtMjE2LjQ0IDg0LjYxLC0yMTAuNDQgODQuNjEsLTIwNC40NCA4NC42MSwtMjA0LjQ0IDg0LjYxLC0xOTIuNDQgODQuNjEsLTE5Mi40NCA4NC42MSwtMTg2LjQ0IDkwLjYxLC0xODAuNDQgOTYuNjEsLTE4MC40NCA5Ni42MSwtMTgwLjQ0IDE2NC43OCwtMTgwLjQ0IDE2NC43OCwtMTgwLjQ0IDE3MC43OCwtMTgwLjQ0IDE3Ni43OCwtMTg2LjQ0IDE3Ni43OCwtMTkyLjQ0IDE3Ni43OCwtMTkyLjQ0IDE3Ni43OCwtMjA0LjQ0IDE3Ni43OCwtMjA0LjQ0IDE3Ni43OCwtMjEwLjQ0IDE3MC43OCwtMjE2LjQ0IDE2NC43OCwtMjE2LjQ0Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iOTYuODUiIHk9Ii0xOTUuMDkiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNjNjNDgiPm9yZTpQcm94eTwvdGV4dD4KPC9nPgo8IS0tIG4xIC0tPgo8ZyBpZD0ibm9kZTIiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4xPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTMzOC4zOSwtMTMwLjY0QzMzOC4zOSwtMTMwLjY0IDIwOSwtMTMwLjY0IDIwOSwtMTMwLjY0IDIwMywtMTMwLjY0IDE5NywtMTI0LjY0IDE5NywtMTE4LjY0IDE5NywtMTE4LjY0IDE5NywtMTA2LjY0IDE5NywtMTA2LjY0IDE5NywtMTAwLjY0IDIwMywtOTQuNjQgMjA5LC05NC42NCAyMDksLTk0LjY0IDMzOC4zOSwtOTQuNjQgMzM4LjM5LC05NC42NCAzNDQuMzksLTk0LjY0IDM1MC4zOSwtMTAwLjY0IDM1MC4zOSwtMTA2LjY0IDM1MC4zOSwtMTA2LjY0IDM1MC4zOSwtMTE4LjY0IDM1MC4zOSwtMTE4LjY0IDM1MC4zOSwtMTI0LjY0IDM0NC4zOSwtMTMwLjY0IDMzOC4zOSwtMTMwLjY0Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjA5LjI0IiB5PSItMTA5LjI5IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5lZG06UHJvdmlkZWRDSE88L3RleHQ+CjwvZz4KPCEtLSBuMiAtLT4KPGcgaWQ9Im5vZGUzIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMjwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0xMTEuMiwtMTMwLjY0QzExMS4yLC0xMzAuNjQgMzguMTksLTEzMC42NCAzOC4xOSwtMTMwLjY0IDMyLjE5LC0xMzAuNjQgMjYuMTksLTEyNC42NCAyNi4xOSwtMTE4LjY0IDI2LjE5LC0xMTguNjQgMjYuMTksLTEwNi42NCAyNi4xOSwtMTA2LjY0IDI2LjE5LC0xMDAuNjQgMzIuMTksLTk0LjY0IDM4LjE5LC05NC42NCAzOC4xOSwtOTQuNjQgMTExLjIsLTk0LjY0IDExMS4yLC05NC42NCAxMTcuMiwtOTQuNjQgMTIzLjIsLTEwMC42NCAxMjMuMiwtMTA2LjY0IDEyMy4yLC0xMDYuNjQgMTIzLjIsLTExOC42NCAxMjMuMiwtMTE4LjY0IDEyMy4yLC0xMjQuNjQgMTE3LjIsLTEzMC42NCAxMTEuMiwtMTMwLjY0Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMzguNDMiIHk9Ii0xMDkuMjkiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPmVkbTpQbGFjZTwvdGV4dD4KPC9nPgo8IS0tIG4zIC0tPgo8ZyBpZD0ibm9kZTQiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4zPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTM4MS4zMywtMjE2LjQ0QzM4MS4zMywtMjE2LjQ0IDI2OC4wNywtMjE2LjQ0IDI2OC4wNywtMjE2LjQ0IDI2Mi4wNywtMjE2LjQ0IDI1Ni4wNywtMjEwLjQ0IDI1Ni4wNywtMjA0LjQ0IDI1Ni4wNywtMjA0LjQ0IDI1Ni4wNywtMTkyLjQ0IDI1Ni4wNywtMTkyLjQ0IDI1Ni4wNywtMTg2LjQ0IDI2Mi4wNywtMTgwLjQ0IDI2OC4wNywtMTgwLjQ0IDI2OC4wNywtMTgwLjQ0IDM4MS4zMywtMTgwLjQ0IDM4MS4zMywtMTgwLjQ0IDM4Ny4zMywtMTgwLjQ0IDM5My4zMywtMTg2LjQ0IDM5My4zMywtMTkyLjQ0IDM5My4zMywtMTkyLjQ0IDM5My4zMywtMjA0LjQ0IDM5My4zMywtMjA0LjQ0IDM5My4zMywtMjEwLjQ0IDM4Ny4zMywtMjE2LjQ0IDM4MS4zMywtMjE2LjQ0Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjY4LjMxIiB5PSItMTk1LjA5IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5vcmU6QWdncmVnYXRpb248L3RleHQ+CjwvZz4KPCEtLSBuNCAtLT4KPGcgaWQ9Im5vZGU1IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uNDwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0xMzcuMzksLTQ0Ljg0QzEzNy4zOSwtNDQuODQgMTIsLTQ0Ljg0IDEyLC00NC44NCA2LC00NC44NCAwLC0zOC44NCAwLC0zMi44NCAwLC0zMi44NCAwLC0xMiAwLC0xMiAwLC02IDYsMCAxMiwwIDEyLDAgMTM3LjM5LDAgMTM3LjM5LDAgMTQzLjM5LDAgMTQ5LjM5LC02IDE0OS4zOSwtMTIgMTQ5LjM5LC0xMiAxNDkuMzksLTMyLjg0IDE0OS4zOSwtMzIuODQgMTQ5LjM5LC0zOC44NCAxNDMuMzksLTQ0Ljg0IDEzNy4zOSwtNDQuODQiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMi4yNCIgeT0iLTI0Ljg3IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5FeHRlcm5hbCBnYXpldHRlZXI8L3RleHQ+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNDQuMDgiIHk9Ii0xMC4zNyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+aWRlbnRpZmllcjwvdGV4dD4KPC9nPgo8L2c+Cjwvc3ZnPgo=",
  "figures/overview/linkedearth.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSIxMDk0Igogdmlld0JveD0iMC4wMCAwLjAwIDYzMS4wMCAzNTQuMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgo8ZyBpZD0iZ3JhcGgwIiBjbGFzcz0iZ3JhcGgiIHRyYW5zZm9ybT0ic2NhbGUoMSAxKSByb3RhdGUoMCkgdHJhbnNsYXRlKDE0LjQgMzM5LjI4KSI+Cjx0aXRsZT5PdmVydmlldzwvdGl0bGU+Cjxwb2x5Z29uIGZpbGw9IiNmZmZmZmYiIHN0cm9rZT0ibm9uZSIgcG9pbnRzPSItMTQuNCwxNC40IC0xNC40LC0zMzkuMjggNjE2LjIzLC0zMzkuMjggNjE2LjIzLDE0LjQgLTE0LjQsMTQuNCIvPgo8IS0tIG4wJiM0NTsmZ3Q7bjEgLS0+CjxnIGlkPSJlZGdlMSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMjI5LjkzLC0zMDQuNDVDMTk3LjU4LC0zMDEuMDggMTU3Ljc0LC0yOTIuMzYgMTI4LjYxLC0yNzAuODggMTE2LjExLC0yNjEuNjYgMTA3LjEsLTI0Ny4wNSAxMDAuOTcsLTIzMy44MiIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIxMDMuNDQsLTIzMy4xIDk4LjIxLC0yMjcuNCA5OC43NSwtMjM1LjEyIDEwMy40NCwtMjMzLjEiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMjguNjEiIHk9Ii0yNTkuMzgiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoGhhcyBwYWxlbyAvIGNocm9ub2xvZ2ljYWzCoMKgPC90ZXh0Pgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjE4MS4wMyIgeT0iLTI0NS41OCIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgZGF0YcKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O240IC0tPgo8ZyBpZD0iZWRnZTQiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjQ8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTI4Ni4zLC0yODguNDNDMjg2LjI4LC0yODIuODMgMjg2LjI1LC0yNzYuNTkgMjg2LjI0LC0yNzAuODggMjg2LjIxLC0yNTguNjEgMjg2LjIyLC0yNTUuNTUgMjg2LjI0LC0yNDMuMjggMjg2LjI1LC0yMzguOTcgMjg2LjI2LC0yMzQuNCAyODYuMjgsLTIyOS45NSIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSIyODguODMsLTIzMC4xNiAyODYuMzEsLTIyMi44NiAyODMuNzIsLTIzMC4xNSAyODguODMsLTIzMC4xNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjI4Ni4yNCIgeT0iLTI1Mi40OCIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgaGFzIHNhbXBsaW5nIGxvY2F0aW9uwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjUgLS0+CjxnIGlkPSJlZGdlNSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuNTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMzQyLjg4LC0zMDMuMTJDMzcwLC0yOTkuMTEgNDAxLjMyLC0yOTAuMiA0MjMuMzksLTI3MC44OCA0MzUuMzIsLTI2MC40NCA0NDIuMDUsLTI0My45OSA0NDUuODEsLTIyOS45OSIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSI0NDguMjksLTIzMC42MSA0NDcuNDgsLTIyMi45MiA0NDMuMzEsLTIyOS40NCA0NDguMjksLTIzMC42MSIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjQ0MS4zNyIgeT0iLTI1Mi40OCIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgaGFzIGFzc29jaWF0ZWQgcHVibGljYXRpb27CoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjEmIzQ1OyZndDtuMiAtLT4KPGcgaWQ9ImVkZ2UyIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMSYjNDU7Jmd0O24yPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik05MC4zOSwtMTgwLjA1QzkwLjM5LC0xNjcuOSA5MC4zOSwtMTUyLjY4IDkwLjM5LC0xMzkuODgiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iOTIuOTUsLTE0MC4wOSA5MC4zOSwtMTMyLjc5IDg3Ljg0LC0xNDAuMDkgOTIuOTUsLTE0MC4wOSIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjkwLjM5IiB5PSItMTUwLjk0IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBoYXMgbWVhc3VyZW1lbnQgdGFibGXCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjImIzQ1OyZndDtuMyAtLT4KPGcgaWQ9ImVkZ2UzIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMiYjNDU7Jmd0O24zPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik05MC4zOSwtOTQuMjFDOTAuMzksLTgyLjc5IDkwLjM5LC02Ny41NCA5MC4zOSwtNTQuMTIiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iOTIuOTUsLTU0LjIyIDkwLjM5LC00Ni45MiA4Ny44NCwtNTQuMjIgOTIuOTUsLTU0LjIyIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iOTAuMzkiIHk9Ii02NS4xNCIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgaGFzIHZhcmlhYmxlwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wIC0tPgo8ZyBpZD0ibm9kZTEiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4wPC90aXRsZT4KPHBhdGggZmlsbD0iI2NiZTNlOSIgc3Ryb2tlPSIjMzE1YTY4IiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTMzMC41NSwtMzI0Ljg4QzMzMC41NSwtMzI0Ljg4IDI0Mi4yNCwtMzI0Ljg4IDI0Mi4yNCwtMzI0Ljg4IDIzNi4yNCwtMzI0Ljg4IDIzMC4yNCwtMzE4Ljg4IDIzMC4yNCwtMzEyLjg4IDIzMC4yNCwtMzEyLjg4IDIzMC4yNCwtMzAwLjg4IDIzMC4yNCwtMzAwLjg4IDIzMC4yNCwtMjk0Ljg4IDIzNi4yNCwtMjg4Ljg4IDI0Mi4yNCwtMjg4Ljg4IDI0Mi4yNCwtMjg4Ljg4IDMzMC41NSwtMjg4Ljg4IDMzMC41NSwtMjg4Ljg4IDMzNi41NSwtMjg4Ljg4IDM0Mi41NSwtMjk0Ljg4IDM0Mi41NSwtMzAwLjg4IDM0Mi41NSwtMzAwLjg4IDM0Mi41NSwtMzEyLjg4IDM0Mi41NSwtMzEyLjg4IDM0Mi41NSwtMzE4Ljg4IDMzNi41NSwtMzI0Ljg4IDMzMC41NSwtMzI0Ljg4Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjQyLjQ4IiB5PSItMzAzLjUzIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTYzYzQ4Ij5MaVBEIGRhdGFzZXQ8L3RleHQ+CjwvZz4KPCEtLSBuMSAtLT4KPGcgaWQ9Im5vZGUyIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMTwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0xNjguNzksLTIyNS4yOEMxNjguNzksLTIyNS4yOCAxMiwtMjI1LjI4IDEyLC0yMjUuMjggNiwtMjI1LjI4IDAsLTIxOS4yOCAwLC0yMTMuMjggMCwtMjEzLjI4IDAsLTE5Mi40NCAwLC0xOTIuNDQgMCwtMTg2LjQ0IDYsLTE4MC40NCAxMiwtMTgwLjQ0IDEyLC0xODAuNDQgMTY4Ljc5LC0xODAuNDQgMTY4Ljc5LC0xODAuNDQgMTc0Ljc5LC0xODAuNDQgMTgwLjc5LC0xODYuNDQgMTgwLjc5LC0xOTIuNDQgMTgwLjc5LC0xOTIuNDQgMTgwLjc5LC0yMTMuMjggMTgwLjc5LC0yMTMuMjggMTgwLjc5LC0yMTkuMjggMTc0Ljc5LC0yMjUuMjggMTY4Ljc5LC0yMjUuMjgiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMi4yNCIgeT0iLTIwNS4zMSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+UGFsZW8gb3IgY2hyb25vbG9naWNhbDwvdGV4dD4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI3NS40OSIgeT0iLTE5MC44MSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+ZGF0YTwvdGV4dD4KPC9nPgo8IS0tIG4yIC0tPgo8ZyBpZD0ibm9kZTMiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4yPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTE1Ni4zMSwtMTMwLjY0QzE1Ni4zMSwtMTMwLjY0IDI0LjQ4LC0xMzAuNjQgMjQuNDgsLTEzMC42NCAxOC40OCwtMTMwLjY0IDEyLjQ4LC0xMjQuNjQgMTIuNDgsLTExOC42NCAxMi40OCwtMTE4LjY0IDEyLjQ4LC0xMDYuNjQgMTIuNDgsLTEwNi42NCAxMi40OCwtMTAwLjY0IDE4LjQ4LC05NC42NCAyNC40OCwtOTQuNjQgMjQuNDgsLTk0LjY0IDE1Ni4zMSwtOTQuNjQgMTU2LjMxLC05NC42NCAxNjIuMzEsLTk0LjY0IDE2OC4zMSwtMTAwLjY0IDE2OC4zMSwtMTA2LjY0IDE2OC4zMSwtMTA2LjY0IDE2OC4zMSwtMTE4LjY0IDE2OC4zMSwtMTE4LjY0IDE2OC4zMSwtMTI0LjY0IDE2Mi4zMSwtMTMwLjY0IDE1Ni4zMSwtMTMwLjY0Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMjQuNzIiIHk9Ii0xMDkuMjkiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPk1lYXN1cmVtZW50IHRhYmxlPC90ZXh0Pgo8L2c+CjwhLS0gbjMgLS0+CjxnIGlkPSJub2RlNCIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMTYxLjE1LC00NC44NEMxNjEuMTUsLTQ0Ljg0IDE5LjY0LC00NC44NCAxOS42NCwtNDQuODQgMTMuNjQsLTQ0Ljg0IDcuNjQsLTM4Ljg0IDcuNjQsLTMyLjg0IDcuNjQsLTMyLjg0IDcuNjQsLTEyIDcuNjQsLTEyIDcuNjQsLTYgMTMuNjQsMCAxOS42NCwwIDE5LjY0LDAgMTYxLjE1LDAgMTYxLjE1LDAgMTY3LjE1LDAgMTczLjE1LC02IDE3My4xNSwtMTIgMTczLjE1LC0xMiAxNzMuMTUsLTMyLjg0IDE3My4xNSwtMzIuODQgMTczLjE1LC0zOC44NCAxNjcuMTUsLTQ0Ljg0IDE2MS4xNSwtNDQuODQiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxOS44OCIgeT0iLTI0Ljg3IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5PYnNlcnZlZCBvciBkZXJpdmVkPC90ZXh0Pgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjYyLjk5IiB5PSItMTAuMzciIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPnZhcmlhYmxlPC90ZXh0Pgo8L2c+CjwhLS0gbjQgLS0+CjxnIGlkPSJub2RlNSIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjQ8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMzU2LjczLC0yMjAuODZDMzU2LjczLC0yMjAuODYgMjE2LjA2LC0yMjAuODYgMjE2LjA2LC0yMjAuODYgMjEwLjA2LC0yMjAuODYgMjA0LjA2LC0yMTQuODYgMjA0LjA2LC0yMDguODYgMjA0LjA2LC0yMDguODYgMjA0LjA2LC0xOTYuODYgMjA0LjA2LC0xOTYuODYgMjA0LjA2LC0xOTAuODYgMjEwLjA2LC0xODQuODYgMjE2LjA2LC0xODQuODYgMjE2LjA2LC0xODQuODYgMzU2LjczLC0xODQuODYgMzU2LjczLC0xODQuODYgMzYyLjczLC0xODQuODYgMzY4LjczLC0xOTAuODYgMzY4LjczLC0xOTYuODYgMzY4LjczLC0xOTYuODYgMzY4LjczLC0yMDguODYgMzY4LjczLC0yMDguODYgMzY4LjczLC0yMTQuODYgMzYyLjczLC0yMjAuODYgMzU2LjczLC0yMjAuODYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyMTYuMyIgeT0iLTE5OS41MSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+R2VvZ3JhcGhpYyBsb2NhdGlvbjwvdGV4dD4KPC9nPgo8IS0tIG41IC0tPgo8ZyBpZD0ibm9kZTYiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm41PC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTQ4OS43LC0yMjAuODZDNDg5LjcsLTIyMC44NiA0MTEuMDgsLTIyMC44NiA0MTEuMDgsLTIyMC44NiA0MDUuMDgsLTIyMC44NiAzOTkuMDgsLTIxNC44NiAzOTkuMDgsLTIwOC44NiAzOTkuMDgsLTIwOC44NiAzOTkuMDgsLTE5Ni44NiAzOTkuMDgsLTE5Ni44NiAzOTkuMDgsLTE5MC44NiA0MDUuMDgsLTE4NC44NiA0MTEuMDgsLTE4NC44NiA0MTEuMDgsLTE4NC44NiA0ODkuNywtMTg0Ljg2IDQ4OS43LC0xODQuODYgNDk1LjcsLTE4NC44NiA1MDEuNywtMTkwLjg2IDUwMS43LC0xOTYuODYgNTAxLjcsLTE5Ni44NiA1MDEuNywtMjA4Ljg2IDUwMS43LC0yMDguODYgNTAxLjcsLTIxNC44NiA0OTUuNywtMjIwLjg2IDQ4OS43LC0yMjAuODYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI0MTEuMzIiIHk9Ii0xOTkuNTEiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPlB1YmxpY2F0aW9uPC90ZXh0Pgo8L2c+CjwvZz4KPC9zdmc+Cg==",
  "figures/overview/ign-geofla.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSIxMzM3Igogdmlld0JveD0iMC4wMCAwLjAwIDM0NC4wMCAyMzYuMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgo8ZyBpZD0iZ3JhcGgwIiBjbGFzcz0iZ3JhcGgiIHRyYW5zZm9ybT0ic2NhbGUoMSAxKSByb3RhdGUoMCkgdHJhbnNsYXRlKDE0LjQgMjIyKSI+Cjx0aXRsZT5PdmVydmlldzwvdGl0bGU+Cjxwb2x5Z29uIGZpbGw9IiNmZmZmZmYiIHN0cm9rZT0ibm9uZSIgcG9pbnRzPSItMTQuNCwxNC40IC0xNC40LC0yMjIgMzI5LjE0LC0yMjIgMzI5LjE0LDE0LjQgLTE0LjQsMTQuNCIvPgo8IS0tIG4wJiM0NTsmZ3Q7bjEgLS0+CjxnIGlkPSJlZGdlMSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMTIzLjk0LC0xNzEuMjRDMTExLjI5LC0xNTguNzYgOTQuMSwtMTQxLjgxIDgwLjI1LC0xMjguMTYiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iODIuMzYsLTEyNi42NiA3NS4zNywtMTIzLjM1IDc4Ljc4LC0xMzAuMyA4Mi4zNiwtMTI2LjY2Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTA0LjE0IiB5PSItMTQyLjEiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoGlzIHdpdGhpbsKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O24zIC0tPgo8ZyBpZD0iZWRnZTMiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgc3Ryb2tlLWRhc2hhcnJheT0iNSwyIiBkPSJNMTU4Ljk2LC0xNzEuMjRDMTcxLjQ2LC0xNTguNzYgMTg4LjQ1LC0xNDEuODEgMjAyLjE0LC0xMjguMTYiLz4KPHBvbHlnb24gZmlsbD0iIzY5NzQ4MCIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMjAzLjU5LC0xMzAuMzIgMjA2Ljk1LC0xMjMuMzYgMTk5Ljk4LC0xMjYuNzEgMjAzLjU5LC0xMzAuMzIiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxODguNTgiIHk9Ii0xNDIuMSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjM2U0OTU0Ij7CoMKgZ2VvZmxhOm51bUluc2VlwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4xJiM0NTsmZ3Q7bjIgLS0+CjxnIGlkPSJlZGdlMiIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjEmIzQ1OyZndDtuMjwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNNTYuNTUsLTg1LjQ0QzU2LjU1LC03My44NiA1Ni41NSwtNTguNDMgNTYuNTUsLTQ1LjM2Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjU5LjExLC00NS4zNyA1Ni41NSwtMzguMDcgNTQsLTQ1LjM3IDU5LjExLC00NS4zNyIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjU2LjU1IiB5PSItNTYuMyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgaXMgd2l0aGluwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wIC0tPgo8ZyBpZD0ibm9kZTEiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4wPC90aXRsZT4KPHBhdGggZmlsbD0iI2NiZTNlOSIgc3Ryb2tlPSIjMzE1YTY4IiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTE3Ny4yNCwtMjA3LjZDMTc3LjI0LC0yMDcuNiAxMDUuODcsLTIwNy42IDEwNS44NywtMjA3LjYgOTkuODcsLTIwNy42IDkzLjg3LC0yMDEuNiA5My44NywtMTk1LjYgOTMuODcsLTE5NS42IDkzLjg3LC0xODMuNiA5My44NywtMTgzLjYgOTMuODcsLTE3Ny42IDk5Ljg3LC0xNzEuNiAxMDUuODcsLTE3MS42IDEwNS44NywtMTcxLjYgMTc3LjI0LC0xNzEuNiAxNzcuMjQsLTE3MS42IDE4My4yNCwtMTcxLjYgMTg5LjI0LC0xNzcuNiAxODkuMjQsLTE4My42IDE4OS4yNCwtMTgzLjYgMTg5LjI0LC0xOTUuNiAxODkuMjQsLTE5NS42IDE4OS4yNCwtMjAxLjYgMTgzLjI0LC0yMDcuNiAxNzcuMjQsLTIwNy42Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTA2LjExIiB5PSItMTg2LjI1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTYzYzQ4Ij5Db21tdW5lPC90ZXh0Pgo8L2c+CjwhLS0gbjEgLS0+CjxnIGlkPSJub2RlMiIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjE8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMTAxLjExLC0xMjEuOEMxMDEuMTEsLTEyMS44IDEyLC0xMjEuOCAxMiwtMTIxLjggNiwtMTIxLjggMCwtMTE1LjggMCwtMTA5LjggMCwtMTA5LjggMCwtOTcuOCAwLC05Ny44IDAsLTkxLjggNiwtODUuOCAxMiwtODUuOCAxMiwtODUuOCAxMDEuMTEsLTg1LjggMTAxLjExLC04NS44IDEwNy4xMSwtODUuOCAxMTMuMTEsLTkxLjggMTEzLjExLC05Ny44IDExMy4xMSwtOTcuOCAxMTMuMTEsLTEwOS44IDExMy4xMSwtMTA5LjggMTEzLjExLC0xMTUuOCAxMDcuMTEsLTEyMS44IDEwMS4xMSwtMTIxLjgiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMi4yNCIgeT0iLTEwMC40NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+RMOpcGFydGVtZW50PC90ZXh0Pgo8L2c+CjwhLS0gbjIgLS0+CjxnIGlkPSJub2RlMyIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjI8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNODEuMzYsLTM2QzgxLjM2LC0zNiAzMS43NSwtMzYgMzEuNzUsLTM2IDI1Ljc1LC0zNiAxOS43NSwtMzAgMTkuNzUsLTI0IDE5Ljc1LC0yNCAxOS43NSwtMTIgMTkuNzUsLTEyIDE5Ljc1LC02IDI1Ljc1LDAgMzEuNzUsMCAzMS43NSwwIDgxLjM2LDAgODEuMzYsMCA4Ny4zNiwwIDkzLjM2LC02IDkzLjM2LC0xMiA5My4zNiwtMTIgOTMuMzYsLTI0IDkzLjM2LC0yNCA5My4zNiwtMzAgODcuMzYsLTM2IDgxLjM2LC0zNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjMxLjk5IiB5PSItMTQuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPlLDqWdpb248L3RleHQ+CjwvZz4KPCEtLSBuMyAtLT4KPGcgaWQ9Im5vZGU0IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMzwvdGl0bGU+CjxwYXRoIGZpbGw9IiNmMGYxZjMiIHN0cm9rZT0iIzc3ODI4YyIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0zMDIuNzQsLTEyMS44QzMwMi43NCwtMTIxLjggMTQ4LjM2LC0xMjEuOCAxNDguMzYsLTEyMS44IDE0Mi4zNiwtMTIxLjggMTM2LjM2LC0xMTUuOCAxMzYuMzYsLTEwOS44IDEzNi4zNiwtMTA5LjggMTM2LjM2LC05Ny44IDEzNi4zNiwtOTcuOCAxMzYuMzYsLTkxLjggMTQyLjM2LC04NS44IDE0OC4zNiwtODUuOCAxNDguMzYsLTg1LjggMzAyLjc0LC04NS44IDMwMi43NCwtODUuOCAzMDguNzQsLTg1LjggMzE0Ljc0LC05MS44IDMxNC43NCwtOTcuOCAzMTQuNzQsLTk3LjggMzE0Ljc0LC0xMDkuOCAzMTQuNzQsLTEwOS44IDMxNC43NCwtMTE1LjggMzA4Ljc0LC0xMjEuOCAzMDIuNzQsLTEyMS44Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTQ4LjYiIHk9Ii0xMDAuNDUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMzMjNmNGIiPklOU0VFIGNvbW11bmUgY29kZTwvdGV4dD4KPC9nPgo8L2c+Cjwvc3ZnPgo=",
  "figures/overview/loc-geographic-authorities.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSIxNTQ4Igogdmlld0JveD0iMC4wMCAwLjAwIDQxNy4wMCAzMzEuMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgo8ZyBpZD0iZ3JhcGgwIiBjbGFzcz0iZ3JhcGgiIHRyYW5zZm9ybT0ic2NhbGUoMSAxKSByb3RhdGUoMCkgdHJhbnNsYXRlKDE0LjQgMzE2LjY0KSI+Cjx0aXRsZT5PdmVydmlldzwvdGl0bGU+Cjxwb2x5Z29uIGZpbGw9IiNmZmZmZmYiIHN0cm9rZT0ibm9uZSIgcG9pbnRzPSItMTQuNCwxNC40IC0xNC40LC0zMTYuNjQgNDAyLjg1LC0zMTYuNjQgNDAyLjg1LDE0LjQgLTE0LjQsMTQuNCIvPgo8IS0tIG4wJiM0NTsmZ3Q7bjEgLS0+CjxnIGlkPSJlZGdlMSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMTg1LjE5LC0yNjUuODhDMTg1LjE5LC0yNTQuMyAxODUuMTksLTIzOC44NyAxODUuMTksLTIyNS44Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjE4Ny43NCwtMjI1LjgxIDE4NS4xOSwtMjE4LjUxIDE4Mi42MywtMjI1LjgxIDE4Ny43NCwtMjI1LjgxIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTg1LjE5IiB5PSItMjM2Ljc0IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBtYWRzcmRmOmNvbXBvbmVudExpc3TCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjEmIzQ1OyZndDtuMiAtLT4KPGcgaWQ9ImVkZ2UyIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMSYjNDU7Jmd0O24yPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0xODUuMTksLTE4MC4wOEMxODUuMTksLTE2OC41IDE4NS4xOSwtMTUzLjA3IDE4NS4xOSwtMTQwIi8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjE4Ny43NCwtMTQwLjAxIDE4NS4xOSwtMTMyLjcxIDE4Mi42MywtMTQwLjAxIDE4Ny43NCwtMTQwLjAxIi8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTg1LjE5IiB5PSItMTUwLjk0IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBjb250YWluc8KgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMiYjNDU7Jmd0O24zIC0tPgo8ZyBpZD0iZWRnZTMiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4yJiM0NTsmZ3Q7bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiM2OTc0ODAiIHN0cm9rZS13aWR0aD0iMS4xNCIgc3Ryb2tlLWRhc2hhcnJheT0iNSwyIiBkPSJNMTEwLjU3LC05NC4yOUMxMDIuOTYsLTg5LjcyIDk2LjE3LC04My45NCA5MS4xLC03Ni42NCA4Ni41OCwtNzAuMTQgODUuMSwtNjIuMDIgODUuMTMsLTU0LjEiLz4KPHBvbHlnb24gZmlsbD0iIzY5NzQ4MCIgc3Ryb2tlPSIjNjk3NDgwIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iODcuNjYsLTU0LjUxIDg1LjYsLTQ3LjA2IDgyLjU2LC01NC4xNyA4Ny42NiwtNTQuNTEiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI5MS4xIiB5PSItNjUuMTQiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzNlNDk1NCI+wqDCoG1hZHNyZGY6YXV0aG9yaXRhdGl2ZUxhYmVswqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4yJiM0NTsmZ3Q7bjQgLS0+CjxnIGlkPSJlZGdlNCIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjImIzQ1OyZndDtuNDwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMjI5LjI4LC05NC4wOUMyMzcuODksLTg5LjMxIDI0Ni4zNSwtODMuNTEgMjUzLjE5LC03Ni42NCAyNjAuODcsLTY4LjkxIDI2Ni44LC01OC41NSAyNzEuMTIsLTQ5LjAyIi8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjI3My4zNywtNTAuMjYgMjczLjgzLC00Mi41NCAyNjguNjUsLTQ4LjI5IDI3My4zNywtNTAuMjYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyNjMuMTgiIHk9Ii02NS4xNCIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgbWFkc3JkZjpoYXNWYXJpYW50wqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wIC0tPgo8ZyBpZD0ibm9kZTEiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4wPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTI5OC4yNCwtMzAyLjI0QzI5OC4yNCwtMzAyLjI0IDcyLjEzLC0zMDIuMjQgNzIuMTMsLTMwMi4yNCA2Ni4xMywtMzAyLjI0IDYwLjEzLC0yOTYuMjQgNjAuMTMsLTI5MC4yNCA2MC4xMywtMjkwLjI0IDYwLjEzLC0yNzguMjQgNjAuMTMsLTI3OC4yNCA2MC4xMywtMjcyLjI0IDY2LjEzLC0yNjYuMjQgNzIuMTMsLTI2Ni4yNCA3Mi4xMywtMjY2LjI0IDI5OC4yNCwtMjY2LjI0IDI5OC4yNCwtMjY2LjI0IDMwNC4yNCwtMjY2LjI0IDMxMC4yNCwtMjcyLjI0IDMxMC4yNCwtMjc4LjI0IDMxMC4yNCwtMjc4LjI0IDMxMC4yNCwtMjkwLjI0IDMxMC4yNCwtMjkwLjI0IDMxMC4yNCwtMjk2LjI0IDMwNC4yNCwtMzAyLjI0IDI5OC4yNCwtMzAyLjI0Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNzIuMzciIHk9Ii0yODAuODkiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPm1hZHNyZGY6SGllcmFyY2hpY2FsR2VvZ3JhcGhpYzwvdGV4dD4KPC9nPgo8IS0tIG4xIC0tPgo8ZyBpZD0ibm9kZTIiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4xPC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTIxMC4zOSwtMjE2LjQ0QzIxMC4zOSwtMjE2LjQ0IDE1OS45OCwtMjE2LjQ0IDE1OS45OCwtMjE2LjQ0IDE1My45OCwtMjE2LjQ0IDE0Ny45OCwtMjEwLjQ0IDE0Ny45OCwtMjA0LjQ0IDE0Ny45OCwtMjA0LjQ0IDE0Ny45OCwtMTkyLjQ0IDE0Ny45OCwtMTkyLjQ0IDE0Ny45OCwtMTg2LjQ0IDE1My45OCwtMTgwLjQ0IDE1OS45OCwtMTgwLjQ0IDE1OS45OCwtMTgwLjQ0IDIxMC4zOSwtMTgwLjQ0IDIxMC4zOSwtMTgwLjQ0IDIxNi4zOSwtMTgwLjQ0IDIyMi4zOSwtMTg2LjQ0IDIyMi4zOSwtMTkyLjQ0IDIyMi4zOSwtMTkyLjQ0IDIyMi4zOSwtMjA0LjQ0IDIyMi4zOSwtMjA0LjQ0IDIyMi4zOSwtMjEwLjQ0IDIxNi4zOSwtMjE2LjQ0IDIxMC4zOSwtMjE2LjQ0Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTYwLjIyIiB5PSItMTk1LjA5IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5yZGY6TGlzdDwvdGV4dD4KPC9nPgo8IS0tIG4yIC0tPgo8ZyBpZD0ibm9kZTMiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4yPC90aXRsZT4KPHBhdGggZmlsbD0iI2NiZTNlOSIgc3Ryb2tlPSIjMzE1YTY4IiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTI1Ni43MywtMTMwLjY0QzI1Ni43MywtMTMwLjY0IDExMy42NCwtMTMwLjY0IDExMy42NCwtMTMwLjY0IDEwNy42NCwtMTMwLjY0IDEwMS42NCwtMTI0LjY0IDEwMS42NCwtMTE4LjY0IDEwMS42NCwtMTE4LjY0IDEwMS42NCwtMTA2LjY0IDEwMS42NCwtMTA2LjY0IDEwMS42NCwtMTAwLjY0IDEwNy42NCwtOTQuNjQgMTEzLjY0LC05NC42NCAxMTMuNjQsLTk0LjY0IDI1Ni43MywtOTQuNjQgMjU2LjczLC05NC42NCAyNjIuNzMsLTk0LjY0IDI2OC43MywtMTAwLjY0IDI2OC43MywtMTA2LjY0IDI2OC43MywtMTA2LjY0IDI2OC43MywtMTE4LjY0IDI2OC43MywtMTE4LjY0IDI2OC43MywtMTI0LjY0IDI2Mi43MywtMTMwLjY0IDI1Ni43MywtMTMwLjY0Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTEzLjg4IiB5PSItMTA5LjI5IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTYzYzQ4Ij5tYWRzcmRmOkdlb2dyYXBoaWM8L3RleHQ+CjwvZz4KPCEtLSBuMyAtLT4KPGcgaWQ9Im5vZGU0IiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMzwvdGl0bGU+CjxwYXRoIGZpbGw9IiNmMGYxZjMiIHN0cm9rZT0iIzc3ODI4YyIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0xNzAuMzcsLTQ0Ljg0QzE3MC4zNywtNDQuODQgMTIsLTQ0Ljg0IDEyLC00NC44NCA2LC00NC44NCAwLC0zOC44NCAwLC0zMi44NCAwLC0zMi44NCAwLC0xMiAwLC0xMiAwLC02IDYsMCAxMiwwIDEyLDAgMTcwLjM3LDAgMTcwLjM3LDAgMTc2LjM3LDAgMTgyLjM3LC02IDE4Mi4zNywtMTIgMTgyLjM3LC0xMiAxODIuMzcsLTMyLjg0IDE4Mi4zNywtMzIuODQgMTgyLjM3LC0zOC44NCAxNzYuMzcsLTQ0Ljg0IDE3MC4zNywtNDQuODQiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMi4yNCIgeT0iLTI0Ljg3IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMzIzZjRiIj5BdXRob3JpemVkIGdlb2dyYXBoaWM8L3RleHQ+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNzIuMjUiIHk9Ii0xMC4zNyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzMyM2Y0YiI+bmFtZTwvdGV4dD4KPC9nPgo8IS0tIG40IC0tPgo8ZyBpZD0ibm9kZTUiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm40PC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTMzNi4wMiwtNDAuNDJDMzM2LjAyLC00MC40MiAyMjQuMzUsLTQwLjQyIDIyNC4zNSwtNDAuNDIgMjE4LjM1LC00MC40MiAyMTIuMzUsLTM0LjQyIDIxMi4zNSwtMjguNDIgMjEyLjM1LC0yOC40MiAyMTIuMzUsLTE2LjQyIDIxMi4zNSwtMTYuNDIgMjEyLjM1LC0xMC40MiAyMTguMzUsLTQuNDIgMjI0LjM1LC00LjQyIDIyNC4zNSwtNC40MiAzMzYuMDIsLTQuNDIgMzM2LjAyLC00LjQyIDM0Mi4wMiwtNC40MiAzNDguMDIsLTEwLjQyIDM0OC4wMiwtMTYuNDIgMzQ4LjAyLC0xNi40MiAzNDguMDIsLTI4LjQyIDM0OC4wMiwtMjguNDIgMzQ4LjAyLC0zNC40MiAzNDIuMDIsLTQwLjQyIDMzNi4wMiwtNDAuNDIiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyMjQuNTkiIHk9Ii0xOS4wNyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+bWFkc3JkZjpWYXJpYW50PC90ZXh0Pgo8L2c+CjwvZz4KPC9zdmc+Cg==",
  "figures/overview/world-avatar-flood-assessment.png": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8IS0tIEdlbmVyYXRlZCBieSBncmFwaHZpeiB2ZXJzaW9uIDE0LjEuMyAoMjAyNjAzMDMuMDQ1NCkKIC0tPgo8IS0tIFRpdGxlOiBPdmVydmlldyBQYWdlczogMSAtLT4KPHN2ZyB3aWR0aD0iMTk1MCIgaGVpZ2h0PSI3NDYiCiB2aWV3Qm94PSIwLjAwIDAuMDAgNjE3LjAwIDIzNi4wMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CjxnIGlkPSJncmFwaDAiIGNsYXNzPSJncmFwaCIgdHJhbnNmb3JtPSJzY2FsZSgxIDEpIHJvdGF0ZSgwKSB0cmFuc2xhdGUoMTQuNCAyMjIpIj4KPHRpdGxlPk92ZXJ2aWV3PC90aXRsZT4KPHBvbHlnb24gZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBwb2ludHM9Ii0xNC40LDE0LjQgLTE0LjQsLTIyMiA2MDMuMDksLTIyMiA2MDMuMDksMTQuNCAtMTQuNCwxNC40Ii8+CjwhLS0gbjAmIzQ1OyZndDtuMSAtLT4KPGcgaWQ9ImVkZ2UxIiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMCYjNDU7Jmd0O24xPC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0yODcuMTUsLTE3MS4xM0MyNzcuNDQsLTE2Ni41MyAyNjguMTIsLTE2MC43OCAyNjAuNDMsLTE1My42IDI1My43MywtMTQ3LjM2IDI0OC44MywtMTM4Ljc0IDI0NS4zNCwtMTMwLjQ5Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjI0Ny43NiwtMTI5LjY4IDI0Mi44LC0xMjMuNzUgMjQyLjk4LC0xMzEuNDggMjQ3Ljc2LC0xMjkuNjgiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyNjAuNDMiIHk9Ii0xNDIuMSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgd2FybnNBYm91dMKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMCYjNDU7Jmd0O24yIC0tPgo8ZyBpZD0iZWRnZTIiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4wJiM0NTsmZ3Q7bjI8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTM1MS43MSwtMTcxLjI0QzM1MS43MSwtMTU5LjY2IDM1MS43MSwtMTQ0LjIzIDM1MS43MSwtMTMxLjE2Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjM1NC4yNywtMTMxLjE3IDM1MS43MSwtMTIzLjg3IDM0OS4xNiwtMTMxLjE3IDM1NC4yNywtMTMxLjE3Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMzUxLjcxIiB5PSItMTQyLjEiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoGhhc1NldmVyaXR5wqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4wJiM0NTsmZ3Q7bjMgLS0+CjxnIGlkPSJlZGdlMyIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjAmIzQ1OyZndDtuMzwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNNDE0LjE0LC0xNzEuMThDNDI0LjM4LC0xNjYuNTQgNDM0LjM2LC0xNjAuNzYgNDQyLjcxLC0xNTMuNiA0NTAuMDYsLTE0Ny4zMSA0NTUuOTEsLTEzOC41OCA0NjAuMzIsLTEzMC4yNSIvPgo8cG9seWdvbiBmaWxsPSIjMzg1NjYzIiBzdHJva2U9IiMzODU2NjMiIHN0cm9rZS13aWR0aD0iMS4xNCIgcG9pbnRzPSI0NjIuNjEsLTEzMS4zOSA0NjMuNTEsLTEyMy43IDQ1OC4wMiwtMTI5LjE1IDQ2Mi42MSwtMTMxLjM5Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNDUzLjgxIiB5PSItMTQyLjEiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoGFzc29jaWF0ZWQgZmxvb2QgYXJlYcKgwqA8L3RleHQ+CjwvZz4KPCEtLSBuMSYjNDU7Jmd0O240IC0tPgo8ZyBpZD0iZWRnZTQiIGNsYXNzPSJlZGdlIj4KPHRpdGxlPm4xJiM0NTsmZ3Q7bjQ8L3RpdGxlPgo8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzZjVlNjkiIHN0cm9rZS13aWR0aD0iMS4xNCIgZD0iTTE4Ny45NSwtOTkuNzRDMTU3LjE3LC05NS44NiAxMTguMDEsLTg3LjE3IDg4LjM1LC02Ny44IDc5LjE2LC02MS44IDcxLjQsLTUyLjY2IDY1LjQzLC00My45Ii8+Cjxwb2x5Z29uIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzNmNWU2OSIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjY3LjY1LC00Mi42NCA2MS41OCwtMzcuODUgNjMuMzQsLTQ1LjM4IDY3LjY1LC00Mi42NCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9Ijg4LjM1IiB5PSItNTYuMyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgcmRmczpzdWJDbGFzc09mwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4xJiM0NTsmZ3Q7bjUgLS0+CjxnIGlkPSJlZGdlNSIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjEmIzQ1OyZndDtuNTwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMjIyLjgyLC04NS4zMkMyMTguMzIsLTc5LjgzIDIxMy40NywtNzMuNjYgMjA5LjI4LC02Ny44IDIwMy44NywtNjAuMjQgMTk4LjM2LC01MS43MyAxOTMuNTMsLTQzLjk2Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjE5NS44NSwtNDIuODYgMTg5Ljg2LC0zNy45NyAxOTEuNSwtNDUuNTMgMTk1Ljg1LC00Mi44NiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjIwOS4yOCIgeT0iLTU2LjMiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMS41MCIgZmlsbD0iIzI0M2Y0YSI+wqDCoGFmZmVjdHPCoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjEmIzQ1OyZndDtuNiAtLT4KPGcgaWQ9ImVkZ2U2IiBjbGFzcz0iZWRnZSI+Cjx0aXRsZT5uMSYjNDU7Jmd0O242PC90aXRsZT4KPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIGQ9Ik0yNTUuMTgsLTg1LjMzQzI2MC4xNSwtNzkuOTMgMjY1LjM5LC03My44MiAyNjkuNzEsLTY3LjggMjc1LjA1LC02MC4zNyAyODAuMTMsLTUxLjc3IDI4NC40MSwtNDMuODkiLz4KPHBvbHlnb24gZmlsbD0iIzM4NTY2MyIgc3Ryb2tlPSIjMzg1NjYzIiBzdHJva2Utd2lkdGg9IjEuMTQiIHBvaW50cz0iMjg2LjQ2LC00NS40OCAyODcuNiwtMzcuODMgMjgxLjk0LC00My4xIDI4Ni40NiwtNDUuNDgiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyNzguMDgiIHk9Ii01Ni4zIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTEuNTAiIGZpbGw9IiMyNDNmNGEiPsKgwqBhZmZlY3RzwqDCoDwvdGV4dD4KPC9nPgo8IS0tIG4xJiM0NTsmZ3Q7bjcgLS0+CjxnIGlkPSJlZGdlNyIgY2xhc3M9ImVkZ2UiPgo8dGl0bGU+bjEmIzQ1OyZndDtuNzwvdGl0bGU+CjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBkPSJNMjg3LjM4LC04OC4wM0MzMDkuNDUsLTgxLjEgMzMyLjY5LC03My4yIDM0Mi43MSwtNjcuOCAzNTUuNjcsLTYwLjgyIDM2OC42OCwtNTEuMSAzNzkuNDEsLTQyLjE3Ii8+Cjxwb2x5Z29uIGZpbGw9IiMzODU2NjMiIHN0cm9rZT0iIzM4NTY2MyIgc3Ryb2tlLXdpZHRoPSIxLjE0IiBwb2ludHM9IjM4MC45LC00NC4yNiAzODQuNzksLTM3LjU3IDM3Ny41OCwtNDAuMzcgMzgwLjksLTQ0LjI2Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMzYyLjc5IiB5PSItNTYuMyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjExLjUwIiBmaWxsPSIjMjQzZjRhIj7CoMKgcmVzdWx0SW7CoMKgPC90ZXh0Pgo8L2c+CjwhLS0gbjAgLS0+CjxnIGlkPSJub2RlMSIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjA8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNNDMzLjMxLC0yMDcuNkM0MzMuMzEsLTIwNy42IDI3MC4xMiwtMjA3LjYgMjcwLjEyLC0yMDcuNiAyNjQuMTIsLTIwNy42IDI1OC4xMiwtMjAxLjYgMjU4LjEyLC0xOTUuNiAyNTguMTIsLTE5NS42IDI1OC4xMiwtMTgzLjYgMjU4LjEyLC0xODMuNiAyNTguMTIsLTE3Ny42IDI2NC4xMiwtMTcxLjYgMjcwLjEyLC0xNzEuNiAyNzAuMTIsLTE3MS42IDQzMy4zMSwtMTcxLjYgNDMzLjMxLC0xNzEuNiA0MzkuMzEsLTE3MS42IDQ0NS4zMSwtMTc3LjYgNDQ1LjMxLC0xODMuNiA0NDUuMzEsLTE4My42IDQ0NS4zMSwtMTk1LjYgNDQ1LjMxLC0xOTUuNiA0NDUuMzEsLTIwMS42IDQzOS4zMSwtMjA3LjYgNDMzLjMxLC0yMDcuNiIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjI3MC4zNiIgeT0iLTE4Ni4yNSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+cnQ6Rmxvb2RBbGVydE9yV2FybmluZzwvdGV4dD4KPC9nPgo8IS0tIG4xIC0tPgo8ZyBpZD0ibm9kZTIiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm4xPC90aXRsZT4KPHBhdGggZmlsbD0iI2NiZTNlOSIgc3Ryb2tlPSIjMzE1YTY4IiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTI3NS4wMSwtMTIxLjhDMjc1LjAxLC0xMjEuOCAyMDAuNDIsLTEyMS44IDIwMC40MiwtMTIxLjggMTk0LjQyLC0xMjEuOCAxODguNDIsLTExNS44IDE4OC40MiwtMTA5LjggMTg4LjQyLC0xMDkuOCAxODguNDIsLTk3LjggMTg4LjQyLC05Ny44IDE4OC40MiwtOTEuOCAxOTQuNDIsLTg1LjggMjAwLjQyLC04NS44IDIwMC40MiwtODUuOCAyNzUuMDEsLTg1LjggMjc1LjAxLC04NS44IDI4MS4wMSwtODUuOCAyODcuMDEsLTkxLjggMjg3LjAxLC05Ny44IDI4Ny4wMSwtOTcuOCAyODcuMDEsLTEwOS44IDI4Ny4wMSwtMTA5LjggMjg3LjAxLC0xMTUuOCAyODEuMDEsLTEyMS44IDI3NS4wMSwtMTIxLjgiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyMDAuNjYiIHk9Ii0xMDAuNDUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNjNjNDgiPmVudm86Zmxvb2Q8L3RleHQ+CjwvZz4KPCEtLSBuMiAtLT4KPGcgaWQ9Im5vZGUzIiBjbGFzcz0ibm9kZSI+Cjx0aXRsZT5uMjwvdGl0bGU+CjxwYXRoIGZpbGw9IiNkY2VjZTEiIHN0cm9rZT0iIzM5NWI0ZSIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Ik0zODAuMTcsLTEyMS44QzM4MC4xNywtMTIxLjggMzIzLjI2LC0xMjEuOCAzMjMuMjYsLTEyMS44IDMxNy4yNiwtMTIxLjggMzExLjI2LC0xMTUuOCAzMTEuMjYsLTEwOS44IDMxMS4yNiwtMTA5LjggMzExLjI2LC05Ny44IDMxMS4yNiwtOTcuOCAzMTEuMjYsLTkxLjggMzE3LjI2LC04NS44IDMyMy4yNiwtODUuOCAzMjMuMjYsLTg1LjggMzgwLjE3LC04NS44IDM4MC4xNywtODUuOCAzODYuMTcsLTg1LjggMzkyLjE3LC05MS44IDM5Mi4xNywtOTcuOCAzOTIuMTcsLTk3LjggMzkyLjE3LC0xMDkuOCAzOTIuMTcsLTEwOS44IDM5Mi4xNywtMTE1LjggMzg2LjE3LC0xMjEuOCAzODAuMTcsLTEyMS44Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMzIzLjUiIHk9Ii0xMDAuNDUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPlNldmVyaXR5PC90ZXh0Pgo8L2c+CjwhLS0gbjMgLS0+CjxnIGlkPSJub2RlNCIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjM8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNNTE0LjQ1LC0xMjEuOEM1MTQuNDUsLTEyMS44IDQyNi45NywtMTIxLjggNDI2Ljk3LC0xMjEuOCA0MjAuOTcsLTEyMS44IDQxNC45NywtMTE1LjggNDE0Ljk3LC0xMDkuOCA0MTQuOTcsLTEwOS44IDQxNC45NywtOTcuOCA0MTQuOTcsLTk3LjggNDE0Ljk3LC05MS44IDQyMC45NywtODUuOCA0MjYuOTcsLTg1LjggNDI2Ljk3LC04NS44IDUxNC40NSwtODUuOCA1MTQuNDUsLTg1LjggNTIwLjQ1LC04NS44IDUyNi40NSwtOTEuOCA1MjYuNDUsLTk3LjggNTI2LjQ1LC05Ny44IDUyNi40NSwtMTA5LjggNTI2LjQ1LC0xMDkuOCA1MjYuNDUsLTExNS44IDUyMC40NSwtMTIxLjggNTE0LjQ1LC0xMjEuOCIvPgo8dGV4dCB4bWw6c3BhY2U9InByZXNlcnZlIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjQyNy4yMSIgeT0iLTEwMC40NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+cnQ6Rmxvb2RBcmVhPC90ZXh0Pgo8L2c+CjwhLS0gbjQgLS0+CjxnIGlkPSJub2RlNSIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjQ8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNOTEuNDMsLTM2QzkxLjQzLC0zNiAxMiwtMzYgMTIsLTM2IDYsLTM2IDAsLTMwIDAsLTI0IDAsLTI0IDAsLTEyIDAsLTEyIDAsLTYgNiwwIDEyLDAgMTIsMCA5MS40MywwIDkxLjQzLDAgOTcuNDMsMCAxMDMuNDMsLTYgMTAzLjQzLC0xMiAxMDMuNDMsLTEyIDEwMy40MywtMjQgMTAzLjQzLC0yNCAxMDMuNDMsLTMwIDk3LjQzLC0zNiA5MS40MywtMzYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMi4yNCIgeT0iLTE0LjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjE0LjUwIiBmaWxsPSIjMTUzYzMwIj5zb3BoOkV2ZW50PC90ZXh0Pgo8L2c+CjwhLS0gbjUgLS0+CjxnIGlkPSJub2RlNiIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjU8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMjExLjk4LC0zNkMyMTEuOTgsLTM2IDE0NS40NSwtMzYgMTQ1LjQ1LC0zNiAxMzkuNDUsLTM2IDEzMy40NSwtMzAgMTMzLjQ1LC0yNCAxMzMuNDUsLTI0IDEzMy40NSwtMTIgMTMzLjQ1LC0xMiAxMzMuNDUsLTYgMTM5LjQ1LDAgMTQ1LjQ1LDAgMTQ1LjQ1LDAgMjExLjk4LDAgMjExLjk4LDAgMjE3Ljk4LDAgMjIzLjk4LC02IDIyMy45OCwtMTIgMjIzLjk4LC0xMiAyMjMuOTgsLTI0IDIyMy45OCwtMjQgMjIzLjk4LC0zMCAyMTcuOTgsLTM2IDIxMS45OCwtMzYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxNDUuNjkiIHk9Ii0xNC42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+QnVpbGRpbmdzPC90ZXh0Pgo8L2c+CjwhLS0gbjYgLS0+CjxnIGlkPSJub2RlNyIgY2xhc3M9Im5vZGUiPgo8dGl0bGU+bjY8L3RpdGxlPgo8cGF0aCBmaWxsPSIjZGNlY2UxIiBzdHJva2U9IiMzOTViNGUiIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNMzM0LjQxLC0zNkMzMzQuNDEsLTM2IDI1OS4wMiwtMzYgMjU5LjAyLC0zNiAyNTMuMDIsLTM2IDI0Ny4wMiwtMzAgMjQ3LjAyLC0yNCAyNDcuMDIsLTI0IDI0Ny4wMiwtMTIgMjQ3LjAyLC0xMiAyNDcuMDIsLTYgMjUzLjAyLDAgMjU5LjAyLDAgMjU5LjAyLDAgMzM0LjQxLDAgMzM0LjQxLDAgMzQwLjQxLDAgMzQ2LjQxLC02IDM0Ni40MSwtMTIgMzQ2LjQxLC0xMiAzNDYuNDEsLTI0IDM0Ni40MSwtMjQgMzQ2LjQxLC0zMCAzNDAuNDEsLTM2IDMzNC40MSwtMzYiLz4KPHRleHQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIyNTkuMjYiIHk9Ii0xNC42NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1zaXplPSIxNC41MCIgZmlsbD0iIzE1M2MzMCI+UG9wdWxhdGlvbjwvdGV4dD4KPC9nPgo8IS0tIG43IC0tPgo8ZyBpZD0ibm9kZTgiIGNsYXNzPSJub2RlIj4KPHRpdGxlPm43PC90aXRsZT4KPHBhdGggZmlsbD0iI2RjZWNlMSIgc3Ryb2tlPSIjMzk1YjRlIiBzdHJva2Utd2lkdGg9IjEuMiIgZD0iTTQyOC4zMiwtMzZDNDI4LjMyLC0zNiAzODEuMTEsLTM2IDM4MS4xMSwtMzYgMzc1LjExLC0zNiAzNjkuMTEsLTMwIDM2OS4xMSwtMjQgMzY5LjExLC0yNCAzNjkuMTEsLTEyIDM2OS4xMSwtMTIgMzY5LjExLC02IDM3NS4xMSwwIDM4MS4xMSwwIDM4MS4xMSwwIDQyOC4zMiwwIDQyOC4zMiwwIDQzNC4zMiwwIDQ0MC4zMiwtNiA0NDAuMzIsLTEyIDQ0MC4zMiwtMTIgNDQwLjMyLC0yNCA0NDAuMzIsLTI0IDQ0MC4zMiwtMzAgNDM0LjMyLC0zNiA0MjguMzIsLTM2Ii8+Cjx0ZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiIHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMzgxLjM1IiB5PSItMTQuNjUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtc2l6ZT0iMTQuNTAiIGZpbGw9IiMxNTNjMzAiPkltcGFjdDwvdGV4dD4KPC9nPgo8L2c+Cjwvc3ZnPgo="
};
