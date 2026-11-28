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
        "title": "Schema Overview",
        "source": "https://arxiv.org/abs/2410.13948",
        "edges": [
          [
            "Observation",
            "has feature of interest",
            "Geographic feature"
          ],
          [
            "Geographic feature",
            "spatially related to",
            "Grid cell"
          ],
          [
            "Observation",
            "has result",
            "@Observed value"
          ]
        ]
      },
      "fields": {
        "nodes": "",
        "relations": "",
        "triples": "About 13 billion (spring 2023 snapshot)",
        "entityTypes": "Observation, Geographic feature, Grid cell",
        "relationTypes": "has feature of interest, spatially related to",
        "spatial": "Coverage varies by layer, with extensive U.S. coverage",
        "temporal": "",
        "provenance": "30+ layers in the spring 2023 overview, including hazard, climate, soils, crop and health data.",
        "frequency": "",
        "version": "",
        "license": "CC0 for graph integration contributions. Check the original provider for each data layer.",
        "citation": "Janowicz et al. (2022). Know, Know Where, KnowWhereGraph. AI Magazine, 43(1), 30–39.",
        "verified": "2026-11-28"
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
        "title": "DDE geoscience knowledge systems and graph research",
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
        "title": "Graph Abstract",
        "source": "https://www.geogsci.com/EN/abstract/article/1009-637X/73547",
        "edges": [
          [
            "Discipline",
            "organizes",
            "Geoscience concept"
          ],
          [
            "Geoscience instance",
            "instantiates",
            "Geoscience concept"
          ],
          [
            "Geoscience concept",
            "has broader concept",
            "Geoscience concept"
          ]
        ]
      },
      "fields": {
        "nodes": "",
        "relations": "",
        "triples": "",
        "entityTypes": "Discipline, Geoscience concept, Geoscience instance",
        "relationTypes": "organizes, instantiates, has broader concept",
        "spatial": "Varies by discipline and collection",
        "temporal": "",
        "provenance": "Expert knowledge systems, geoscience data and extracted domain knowledge across roughly 20 disciplines.",
        "frequency": "",
        "version": "",
        "license": "",
        "citation": "Zhu et al. (2025). Methodology, progress and challenges of geoscience knowledge graph in the DDE program. Journal of Geographical Sciences, 35, 1132–1156.",
        "verified": "2026-11-28"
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
        "title": "The World Avatar: A world model for facilitating interoperability (2021)",
        "url": "https://doi.org/10.1017/dce.2021.10"
      },
      "chapter2": false,
      "extra_papers": [],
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
        "title": "Graph Abstract",
        "source": "https://como.ceb.cam.ac.uk/research/twa/",
        "edges": [
          [
            "Building",
            "has",
            "Ground surface"
          ],
          [
            "Emission source",
            "has emission rate",
            "@NO₂ emission rate"
          ],
          [
            "Dispersion agent",
            "uses",
            "Weather observation"
          ]
        ]
      },
      "fields": {
        "nodes": "",
        "relations": "",
        "triples": "",
        "entityTypes": "Building, Ground surface, Emission source, Dispersion agent, Weather observation",
        "relationTypes": "has, uses",
        "spatial": "Deployment specific, including examples in Europe and Singapore",
        "temporal": "",
        "provenance": "Domain ontologies, public data, operational sensors and agent-generated model results.",
        "frequency": "Depends on each deployment and agent.",
        "version": "",
        "license": "",
        "citation": "Akroyd et al. (2021). The World Avatar: A world model for facilitating interoperability. Data-Centric Engineering, 2, e3.",
        "verified": "2026-11-28"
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
        "title": "Graph Abstract",
        "source": "https://docs.geoconnex.us/access/overview/",
        "edges": [
          [
            "Monitoring site",
            "observes",
            "River reach"
          ],
          [
            "River reach",
            "belongs to",
            "Catchment"
          ],
          [
            "Provider dataset",
            "describes",
            "Hydrologic feature"
          ]
        ]
      },
      "fields": {
        "nodes": "",
        "relations": "",
        "triples": "",
        "entityTypes": "Monitoring site, River reach, Catchment, Provider dataset, Hydrologic feature",
        "relationTypes": "observes, belongs to, describes",
        "spatial": "North America, with reference features concentrated in the United States",
        "temporal": "",
        "provenance": "Contributor-published linked metadata and hydrologic reference features harvested into a shared index.",
        "frequency": "",
        "version": "",
        "license": "Provider terms may vary. The Geoconnex access documentation is CC0.",
        "citation": "Internet of Water Coalition, USGS and partners. Geoconnex knowledge graph access documentation.",
        "verified": "2026-11-28"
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
        "title": "Schema Overview",
        "source": "https://book.odis.org/gettingStarted.html",
        "edges": [
          [
            "Dataset",
            "publisher",
            "Organization"
          ],
          [
            "Dataset",
            "spatialCoverage",
            "Place"
          ],
          [
            "Dataset",
            "distribution",
            "Data download"
          ]
        ]
      },
      "fields": {
        "nodes": "",
        "relations": "",
        "triples": "",
        "entityTypes": "Dataset, Organization, Place, Data download",
        "relationTypes": "publisher, spatialCoverage, distribution",
        "spatial": "Global federation, with coverage defined by partner catalogues",
        "temporal": "",
        "provenance": "JSON-LD metadata published by participating ocean information systems.",
        "frequency": "Harvesting follows the update frequencies supplied by participating nodes.",
        "version": "",
        "license": "CC BY 4.0 for the architecture documentation. Partner resource terms vary.",
        "citation": "UNESCO-IOC International Oceanographic Data and Information Exchange. ODIS architecture and implementation.",
        "verified": "2026-11-28"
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
        "title": "Km4City urban knowledge model",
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
        "title": "Graph Abstract",
        "source": "https://arxiv.org/abs/1508.01086",
        "edges": [
          [
            "Road",
            "has",
            "Street number"
          ],
          [
            "Bus stop",
            "serves",
            "Transit route"
          ],
          [
            "Sensor",
            "reports",
            "@Measurement"
          ]
        ]
      },
      "fields": {
        "nodes": "",
        "relations": "",
        "triples": "",
        "entityTypes": "Road, Street number, Bus stop, Transit route, Sensor",
        "relationTypes": "has, serves",
        "spatial": "Originally Tuscany and Florence, with additional deployments",
        "temporal": "",
        "provenance": "Public administration, transit networks, service catalogues and live sensor feeds.",
        "frequency": "Source and deployment specific.",
        "version": "",
        "license": "",
        "citation": "DISIT Lab, University of Florence; Paolo Nesi and collaborators. Km4City urban knowledge model.",
        "verified": "2026-11-28"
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
        "title": "Graph Abstract",
        "source": "https://yago2geo.di.uoa.gr/",
        "edges": [
          [
            "Geographic feature",
            "geo:hasGeometry",
            "Geometry"
          ],
          [
            "Geometry",
            "geo:asWKT",
            "@WKT geometry"
          ],
          [
            "Administrative area",
            "spatially contains",
            "Geographic feature"
          ]
        ]
      },
      "fields": {
        "nodes": "",
        "relations": "",
        "triples": "",
        "entityTypes": "Geographic feature, Geometry, Administrative area",
        "relationTypes": "geo:hasGeometry, spatially contains",
        "spatial": "Global administrative areas plus selected country datasets and OSM feature classes",
        "temporal": "",
        "provenance": "YAGO2, GADM, national boundary datasets and selected OpenStreetMap features.",
        "frequency": "",
        "version": "",
        "license": "CC BY 4.0 as stated on the project page. Check source conditions for reuse.",
        "citation": "University of Athens; Nikos Karalis, Georgios Mandilaras, Manolis Koubarakis. Extending the YAGO2 knowledge graph with precise geospatial knowledge (2019).",
        "verified": "2026-11-28"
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
        "title": "Schema Overview",
        "source": "https://zenodo.org/records/4953986",
        "edges": [
          [
            "OSM entity",
            "rdf:type",
            "WorldKG class"
          ],
          [
            "WorldKG class",
            "subclass of",
            "Amenity class"
          ],
          [
            "OSM entity",
            "has geometry",
            "Geometry"
          ]
        ]
      },
      "fields": {
        "nodes": "About 113 million geographic entities (2021 paper)",
        "relations": "",
        "triples": "About 800 million (2021 paper)",
        "entityTypes": "OSM entity, WorldKG class, Amenity class, Geometry",
        "relationTypes": "rdf:type, subclass of, has geometry",
        "spatial": "More than 188 countries in the archived release",
        "temporal": "",
        "provenance": "OpenStreetMap objects and tags transformed into RDF and enriched through external alignments.",
        "frequency": "",
        "version": "1.0 (Zenodo, 2021)",
        "license": "ODbL 1.0 for the database, DBCL 1.0 for individual contents.",
        "citation": "Dsouza, Tempelmeier, Yu, Gottschalk and Demidova. WorldKG: A World-Scale Geographic Knowledge Graph (2021).",
        "verified": "2026-11-28"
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
        "title": "Graph Abstract",
        "source": "https://yago-knowledge.org/downloads",
        "edges": [
          [
            "Entity",
            "rdf:type",
            "Class"
          ],
          [
            "Entity",
            "is located in",
            "Place"
          ],
          [
            "Fact",
            "holds during",
            "Time interval"
          ]
        ]
      },
      "fields": {
        "nodes": "",
        "relations": "",
        "triples": "",
        "entityTypes": "Entity, Class, Place, Fact, Time interval",
        "relationTypes": "rdf:type, is located in, holds during",
        "spatial": "Global scope inherited from linked source collections",
        "temporal": "",
        "provenance": "Wikipedia, WordNet and GeoNames in the YAGO2 paper.",
        "frequency": "",
        "version": "YAGO 2 (historical release)",
        "license": "",
        "citation": "Max Planck Institute for Informatics; Hoffart, Suchanek, Berberich and Weikum. YAGO2: A Spatially and Temporally Enhanced Knowledge Base from Wikipedia (2013).",
        "verified": "2026-11-28"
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
        "title": "Graph Abstract",
        "source": "https://doi.org/10.3233/SW-2011-0052",
        "edges": [
          [
            "OSM feature",
            "rdf:type",
            "LinkedGeoData class"
          ],
          [
            "OSM feature",
            "has geometry",
            "Geometry"
          ],
          [
            "OSM feature",
            "linked to",
            "DBpedia resource"
          ]
        ]
      },
      "fields": {
        "nodes": "",
        "relations": "",
        "triples": "",
        "entityTypes": "OSM feature, LinkedGeoData class, Geometry, DBpedia resource",
        "relationTypes": "rdf:type, has geometry, linked to",
        "spatial": "Global OpenStreetMap coverage at the conversion snapshot",
        "temporal": "",
        "provenance": "OpenStreetMap features and tags with links to DBpedia and other RDF resources.",
        "frequency": "Historical releases. Current dataset service status unconfirmed.",
        "version": "",
        "license": "",
        "citation": "Leipzig AKSW; Stadler, Lehmann, Höffner and Auer. LinkedGeoData: A Core for a Web of Spatial Open Data (2012).",
        "verified": "2026-11-28"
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
      "extra_papers": [],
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
        "title": "Schema Overview",
        "source": "https://www.wikidata.org/wiki/Wikidata:Data_model",
        "edges": [
          [
            "Place item",
            "P131: administrative entity",
            "Administrative area"
          ],
          [
            "Place item",
            "P625: coordinate location",
            "@Coordinates"
          ],
          [
            "Place item",
            "P31: instance of",
            "Place class"
          ]
        ]
      },
      "fields": {
        "nodes": "",
        "relations": "",
        "triples": "",
        "entityTypes": "Place item, Administrative area, Place class",
        "relationTypes": "P131: administrative entity, P31: instance of",
        "spatial": "Global",
        "temporal": "",
        "provenance": "Community contributions, imports and statements with linked references.",
        "frequency": "Continuously edited. Dump schedules depend on format.",
        "version": "",
        "license": "CC0 for structured data.",
        "citation": "Wikimedia community; Denny Vrandečić and Markus Krötzsch. Wikidata: A Free Collaborative Knowledgebase (2014).",
        "verified": "2026-11-28"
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
      "extra_papers": [],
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
        "title": "Schema Overview",
        "source": "https://dbpedia.org/ontology/Place",
        "edges": [
          [
            "Populated place",
            "dbo:country",
            "Country"
          ],
          [
            "Place",
            "geo:lat",
            "@Latitude"
          ],
          [
            "Place",
            "geo:long",
            "@Longitude"
          ]
        ]
      },
      "fields": {
        "nodes": "",
        "relations": "",
        "triples": "",
        "entityTypes": "Populated place, Country, Place",
        "relationTypes": "dbo:country",
        "spatial": "Global and multilingual",
        "temporal": "",
        "provenance": "Structured information extracted from Wikipedia, with ontology mappings and links to external sources.",
        "frequency": "",
        "version": "",
        "license": "Check the release and source attribution for the specific dataset.",
        "citation": "DBpedia community; Lehmann, Auer, Bizer and collaborators. DBpedia: A Large-Scale, Multilingual Knowledge Base Extracted from Wikipedia (2015).",
        "verified": "2026-11-28"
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
        "title": "Schema Overview",
        "source": "https://www.geonames.org/ontology/documentation.html",
        "edges": [
          [
            "gn:Feature",
            "gn:parentFeature",
            "gn:Feature"
          ],
          [
            "gn:Feature",
            "gn:featureCode",
            "Feature code"
          ],
          [
            "gn:Feature",
            "wgs84:lat",
            "@Latitude"
          ]
        ]
      },
      "fields": {
        "nodes": "More than 11 million named features (ontology documentation)",
        "relations": "",
        "triples": "",
        "entityTypes": "gn:Feature, Feature code",
        "relationTypes": "gn:parentFeature, gn:featureCode",
        "spatial": "Worldwide",
        "temporal": "",
        "provenance": "National and international gazetteers, public sources and community contributions.",
        "frequency": "",
        "version": "",
        "license": "CC BY 4.0 for GeoNames data. See export terms.",
        "citation": "GeoNames project. GeoNames Ontology and Semantic Web documentation.",
        "verified": "2026-11-28"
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
        "title": "Graph Abstract",
        "source": "https://www.sciencedirect.com/science/article/abs/pii/S0306457323001061",
        "edges": [
          [
            "Destination",
            "offers",
            "Tourism resource"
          ],
          [
            "Tourism resource",
            "has",
            "Functional attribute"
          ],
          [
            "Tourist decision",
            "concerns",
            "Destination"
          ]
        ]
      },
      "fields": {
        "nodes": "",
        "relations": "",
        "triples": "",
        "entityTypes": "23 types spanning destination features and tourist decision factors",
        "relationTypes": "37 types of semantic and geographic relationships",
        "spatial": "",
        "temporal": "",
        "provenance": "Tourism and destination data, including travel-related online sources described in the paper.",
        "frequency": "",
        "version": "",
        "license": "",
        "citation": "Jialiang Gao, Peng Peng, Feng Lu, Christophe Claramunt and Yang Xu. Towards travel recommendation interpretability: Disentangling tourist decision-making process via knowledge graph (2023).",
        "verified": "2026-11-28"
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
        "title": "Graph Abstract",
        "source": "https://onlinelibrary.wiley.com/doi/abs/10.1111/tgis.13145",
        "edges": [
          [
            "Destination",
            "provides",
            "Tourism attraction"
          ],
          [
            "Destination",
            "competes with",
            "Destination"
          ],
          [
            "Destination",
            "has",
            "@Spatial attribute"
          ]
        ]
      },
      "fields": {
        "nodes": "",
        "relations": "",
        "triples": "",
        "entityTypes": "Destination, Tourism attraction",
        "relationTypes": "provides, competes with",
        "spatial": "",
        "temporal": "",
        "provenance": "Tourism knowledge and spatial features in the study case.",
        "frequency": "",
        "version": "",
        "license": "",
        "citation": "Jialiang Gao, Peng Peng, Feng Lu, Shu Wang, Xiaogang Xie and Christophe Claramunt. Knowledge-driven spatial competitive intelligence for tourism (2024).",
        "verified": "2026-11-28"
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
        "title": "Graph Abstract",
        "source": "https://github.com/usail-hkust/UUKG",
        "edges": [
          [
            "Borough",
            "contains",
            "Point of interest"
          ],
          [
            "Road segment",
            "connects to",
            "Road segment"
          ],
          [
            "Urban region",
            "has observation",
            "Mobility record"
          ]
        ]
      },
      "fields": {
        "nodes": "236,287 (NYC) and 140,602 (Chicago)",
        "relations": "",
        "triples": "930,240 (NYC) and 564,400 (Chicago)",
        "entityTypes": "8 entity types, including areas, roads and points of interest",
        "relationTypes": "13 relation types per city graph",
        "spatial": "New York City and Chicago, USA",
        "temporal": "",
        "provenance": "Municipal divisions, points of interest, roads and mobility or event datasets.",
        "frequency": "Static research release (2023).",
        "version": "",
        "license": "",
        "citation": "HKUST (Guangzhou), HKUST and Alibaba Cloud; Yansong Ning, Hao Liu, Hao Wang, Zhenyu Zeng and Hui Xiong. UUKG: Unified Urban Knowledge Graph Dataset for Urban Spatiotemporal Prediction (2023).",
        "verified": "2026-11-28"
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
        "title": "Graph Abstract",
        "source": "https://www.frontiersin.org/journals/marine-science/articles/10.3389/fmars.2024.1390931/full",
        "edges": [
          [
            "Vessel",
            "follows",
            "Trajectory"
          ],
          [
            "Trajectory",
            "passes through",
            "Waterway"
          ],
          [
            "Port",
            "contains",
            "Berth"
          ]
        ]
      },
      "fields": {
        "nodes": "",
        "relations": "",
        "triples": "",
        "entityTypes": "Vessel, Trajectory, Waterway, Port, Berth",
        "relationTypes": "follows, passes through, contains",
        "spatial": "",
        "temporal": "",
        "provenance": "AIS and maritime feature sources described by the authors.",
        "frequency": "",
        "version": "",
        "license": "",
        "citation": "Y. Li, X. Liu, Z. Wang, Q. Mei, W. Xie, Y. Yang and P. Wang. Construction of a large-scale maritime element semantic schema based on knowledge graph models for unmanned automated decision-making (2024).",
        "verified": "2026-11-28"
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
        "title": "Graph Abstract",
        "source": "https://www.sciencedirect.com/science/article/pii/S0964569123001850",
        "edges": [
          [
            "Collision case",
            "involves",
            "Vessel"
          ],
          [
            "Collision case",
            "has contributing factor",
            "Risk factor"
          ],
          [
            "Collision case",
            "occurs in",
            "Maritime area"
          ]
        ]
      },
      "fields": {
        "nodes": "910",
        "relations": "1,920",
        "triples": "",
        "entityTypes": "Collision case, Vessel, Risk factor, Maritime area",
        "relationTypes": "involves, has contributing factor, occurs in",
        "spatial": "",
        "temporal": "",
        "provenance": "241 ship-collision investigation reports.",
        "frequency": "",
        "version": "",
        "license": "",
        "citation": "Langxiong Gan, Beiyan Ye, Zhiqiu Huang, Yi Xu, Qiaohong Chen and Yaqing Shu. Knowledge graph construction based on ship collision accident reports to improve maritime traffic safety (2023).",
        "verified": "2026-11-28"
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
        "title": "Graph Abstract",
        "source": "https://onlinelibrary.wiley.com/doi/10.1111/tgis.13270",
        "edges": [
          [
            "Geographic scene",
            "contains",
            "Geographic entity"
          ],
          [
            "Geographic process",
            "changes",
            "Entity state"
          ],
          [
            "Geographic scene",
            "has time",
            "@Time interval"
          ]
        ]
      },
      "fields": {
        "nodes": "",
        "relations": "",
        "triples": "",
        "entityTypes": "Geographic scene, Geographic entity, Geographic process, Entity state",
        "relationTypes": "contains, changes",
        "spatial": "Study-specific geographic scenes",
        "temporal": "",
        "provenance": "Geographic entities, scene elements and process knowledge represented in the case study.",
        "frequency": "",
        "version": "",
        "license": "",
        "citation": "He et al. (2025). SceneKG. Transactions in GIS, 29(1), e13270. First published online in 2024.",
        "verified": "2026-11-28"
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
        "title": "Graph Abstract",
        "source": "https://arxiv.org/abs/2211.06011",
        "edges": [
          [
            "Disaster event",
            "causally linked to",
            "Cascading event"
          ],
          [
            "Disaster event",
            "occurs at",
            "Place"
          ],
          [
            "Disaster event",
            "occurs during",
            "@Time interval"
          ]
        ]
      },
      "fields": {
        "nodes": "",
        "relations": "",
        "triples": "",
        "entityTypes": "Disaster event, Cascading event, Place",
        "relationTypes": "causally linked to, occurs at",
        "spatial": "",
        "temporal": "",
        "provenance": "Disaster-event metadata and spatial, temporal and thematic rules.",
        "frequency": "",
        "version": "",
        "license": "",
        "citation": "Tian, Y., & Li, W. (2022). GeoAI for Knowledge Graph Construction: Identifying Causality Between Cascading Events to Support Environmental Resilience Research. arXiv:2211.06011 (preprint).",
        "verified": "2026-11-28"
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
        "title": "Graph Abstract",
        "source": "https://www.sciencedirect.com/science/article/pii/S0950705125016958",
        "edges": [
          [
            "Landslide",
            "associated with",
            "Conditioning factor"
          ],
          [
            "Susceptibility rule",
            "uses",
            "Conditioning factor"
          ],
          [
            "Area",
            "has",
            "@Susceptibility class"
          ]
        ]
      },
      "fields": {
        "nodes": "",
        "relations": "",
        "triples": "",
        "entityTypes": "Landslide, Conditioning factor, Susceptibility rule, Area",
        "relationTypes": "associated with, uses",
        "spatial": "",
        "temporal": "",
        "provenance": "Landslide domain knowledge and study data used to extract knowledge and mine evaluation rules.",
        "frequency": "",
        "version": "",
        "license": "",
        "citation": "Xuexi Yang, Qian Xu, Qinghao Liu, Xin Hu and collaborators. Towards Intelligent Landslide Susceptibility Evaluation: Knowledge Extraction and Rule Mining (2025).",
        "verified": "2026-11-28"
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
        "title": "Graph Abstract",
        "source": "https://www.sciencedirect.com/science/article/pii/S1569843224005764",
        "edges": [
          [
            "Disaster event",
            "precedes",
            "Downstream event"
          ],
          [
            "Observation event",
            "targets",
            "Disaster event"
          ],
          [
            "Observation event",
            "occurs at",
            "@Observation time"
          ]
        ]
      },
      "fields": {
        "nodes": "",
        "relations": "",
        "triples": "",
        "entityTypes": "Disaster event, Downstream event, Observation event",
        "relationTypes": "precedes, targets",
        "spatial": "",
        "temporal": "",
        "provenance": "Observation event logic ontology and instantiated disaster-chain case knowledge.",
        "frequency": "",
        "version": "",
        "license": "",
        "citation": "Yunbo Zhang, Wenjie Chen, Bingshu Huang and collaborators. An event logic graph for geographic environment observation planning in disaster chain monitoring (2024).",
        "verified": "2026-11-28"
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
        "title": "Schema Overview",
        "source": "https://tim-a.ca/pdf/AlamenciakEtAl_2025b.pdf",
        "edges": [
          [
            "Environmental variable",
            "affects",
            "Ecological process"
          ],
          [
            "Ecological process",
            "influences",
            "Environmental variable"
          ],
          [
            "Relationship",
            "has direction",
            "@Effect direction"
          ]
        ]
      },
      "fields": {
        "nodes": "",
        "relations": "",
        "triples": "",
        "entityTypes": "Environmental variable, Ecological process, Relationship",
        "relationTypes": "affects, influences",
        "spatial": "Schema independent of study location",
        "temporal": "",
        "provenance": "Ecological modelling and environmental knowledge synthesis. The paper describes the LinkML schema.",
        "frequency": "",
        "version": "",
        "license": "",
        "citation": "Tim Alamenciak, C. A. Arnillas, H. Caufield and collaborators. EcoLink: Towards a Knowledge Graph Schema for Complex Environmental Systems (2025).",
        "verified": "2026-11-28"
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
        "url": "https://www.kdd.org/kdd2020/accepted-papers/view/dynamic-knowledge-graph-based-multi-event-forecasting.html"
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
        "title": "Graph Abstract",
        "source": "https://github.com/amy-deng/glean",
        "edges": [
          [
            "Source actor",
            "initiates",
            "Event"
          ],
          [
            "Event",
            "targets",
            "Target actor"
          ],
          [
            "Event",
            "has date",
            "@Timestamp"
          ]
        ]
      },
      "fields": {
        "nodes": "",
        "relations": "",
        "triples": "",
        "entityTypes": "Source actor, Event, Target actor",
        "relationTypes": "initiates, targets",
        "spatial": "Depends on the event corpus",
        "temporal": "",
        "provenance": "Dated, coded event records, including ICEWS, combined with textual context.",
        "frequency": "",
        "version": "",
        "license": "",
        "citation": "Songgaojun Deng, Huzefa Rangwala and Yue Ning. Dynamic Knowledge Graph Based Multi-Event Forecasting (2020).",
        "verified": "2026-11-28"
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
        "title": "Graph Abstract",
        "source": "https://onlinelibrary.wiley.com/doi/10.1111/exsy.70258",
        "edges": [
          [
            "Actor",
            "participates in",
            "Geopolitical event"
          ],
          [
            "Geopolitical event",
            "has context",
            "Context record"
          ],
          [
            "Geopolitical event",
            "has date",
            "@Timestamp"
          ]
        ]
      },
      "fields": {
        "nodes": "",
        "relations": "",
        "triples": "",
        "entityTypes": "Actor, Geopolitical event, Context record",
        "relationTypes": "participates in, has context",
        "spatial": "International geopolitical events",
        "temporal": "",
        "provenance": "Geopolitical event corpora and contextual information used in the forecasting framework.",
        "frequency": "",
        "version": "",
        "license": "",
        "citation": "Amira Mouakher, Nuno Morgado and Farah Ftouhi. LLM4Geopolitics: A Framework Leveraging Large Language Models for Predicting Geopolitical Events (2026).",
        "verified": "2026-11-28"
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
        "title": "Graph Abstract",
        "source": "https://www.mdpi.com/2220-9964/8/4/184",
        "edges": [
          [
            "Geographic object",
            "has state",
            "State"
          ],
          [
            "State",
            "has reference time",
            "@Reference time"
          ],
          [
            "Change",
            "connects",
            "State"
          ]
        ]
      },
      "fields": {
        "nodes": "",
        "relations": "",
        "triples": "",
        "entityTypes": "Geographic object, State, Change",
        "relationTypes": "has state, connects",
        "spatial": "General model, with Nanjing as an example",
        "temporal": "",
        "provenance": "Formal geographic concepts and examples of changes in geographic entities.",
        "frequency": "",
        "version": "",
        "license": "",
        "citation": "Shu Wang, Xueying Zhang, Peng Ye, Mi Du, Yanxu Lu and Haonan Xue. Geographic Knowledge Graph (GeoKG): A Formalized Geographic Knowledge Representation (2019).",
        "verified": "2026-11-28"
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
        "title": "Graph Abstract",
        "source": "https://www.tandfonline.com/doi/abs/10.1080/13658816.2021.1962527",
        "edges": [
          [
            "Geographic entity",
            "has state",
            "Entity state"
          ],
          [
            "Geo-event",
            "changes",
            "Entity state"
          ],
          [
            "Entity state",
            "valid at",
            "@Time interval"
          ]
        ]
      },
      "fields": {
        "nodes": "",
        "relations": "",
        "triples": "",
        "entityTypes": "Geographic entity, Entity state, Geo-event",
        "relationTypes": "has state, changes",
        "spatial": "Study-specific geographic processes",
        "temporal": "",
        "provenance": "Case data on geographic elements and their evolution, linked by the publisher.",
        "frequency": "",
        "version": "",
        "license": "",
        "citation": "Kun Zheng, Ming Hui Xie, Jin Biao Zhang, Juan Xie and Shu Hao Xia. A knowledge representation model based on the geographic spatiotemporal process (2022).",
        "verified": "2026-11-28"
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
        "title": "Schema Overview",
        "source": "https://eventkg.l3s.uni-hannover.de/data.html",
        "edges": [
          [
            "Event",
            "sem:hasPlace",
            "Place"
          ],
          [
            "Event",
            "sem:hasBeginTimeStamp",
            "@Start date"
          ],
          [
            "Event",
            "linked to",
            "Entity"
          ]
        ]
      },
      "fields": {
        "nodes": "",
        "relations": "",
        "triples": "",
        "entityTypes": "Event, Place, Entity",
        "relationTypes": "sem:hasPlace, linked to",
        "spatial": "Global and multilingual",
        "temporal": "Historical and contemporary events with source-dependent dates.",
        "provenance": "Wikidata, DBpedia and Wikipedia-derived event sources.",
        "frequency": "",
        "version": "3.2 (download page)",
        "license": "",
        "citation": "L3S Research Center; Simon Gottschalk and Elena Demidova. EventKG: A Multilingual Event-Centric Temporal Knowledge Graph (2018).",
        "verified": "2026-11-28"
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
        "title": "Schema Overview",
        "source": "https://doi.org/10.1080/20964471.2018.1469291",
        "edges": [
          [
            "Cruise",
            "has sampling activity",
            "Sampling event"
          ],
          [
            "Sample",
            "collected during",
            "Cruise"
          ],
          [
            "Dataset",
            "has investigator",
            "Person"
          ]
        ]
      },
      "fields": {
        "nodes": "",
        "relations": "",
        "triples": "More than 45 million (2018 paper)",
        "entityTypes": "Cruise, Sampling event, Sample, Dataset, Person",
        "relationTypes": "has sampling activity, collected during, has investigator",
        "spatial": "Partner geoscience repositories, including oceanographic cruises",
        "temporal": "",
        "provenance": "Partner metadata on expeditions, samples, publications, projects and investigators.",
        "frequency": "",
        "version": "",
        "license": "",
        "citation": "EarthCube GeoLink consortium; geoscience repositories and semantic-web researchers. The GeoLink Knowledge Graph (2018).",
        "verified": "2026-11-28"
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
        "title": "Schema Overview",
        "source": "https://www.tandfonline.com/doi/full/10.1080/17538947.2025.2510566",
        "edges": [
          [
            "Dataset",
            "has spatial coverage",
            "Coverage area"
          ],
          [
            "Dataset",
            "has sensor",
            "Sensor"
          ],
          [
            "Dataset",
            "has thematic variable",
            "Variable"
          ]
        ]
      },
      "fields": {
        "nodes": "",
        "relations": "",
        "triples": "",
        "entityTypes": "Dataset, Coverage area, Sensor, Variable",
        "relationTypes": "has spatial coverage, has sensor, has thematic variable",
        "spatial": "",
        "temporal": "",
        "provenance": "Earth Science Data Corpus from Science Data Bank and metadata from geospatial data catalogues.",
        "frequency": "",
        "version": "",
        "license": "",
        "citation": "Hao Li, Peng Yue, Haoru Wu, Baoxin Teng, Yongkun Zhao and Changfeng Liu. A Question-Answering Framework for Geospatial Data Retrieval Enhanced by a Knowledge Graph and Large Language Models (2025).",
        "verified": "2026-11-28"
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
      "extra_papers": [],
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
        "title": "Schema Overview",
        "source": "https://www.getty.edu/research/tools/vocabularies/Linked_Data_Getty_Vocabularies.pdf",
        "edges": [
          [
            "Place",
            "has preferred name",
            "@Place name"
          ],
          [
            "Place",
            "has parent",
            "Broader place"
          ],
          [
            "Place",
            "has type",
            "Place type"
          ]
        ]
      },
      "fields": {
        "nodes": "",
        "relations": "",
        "triples": "",
        "entityTypes": "Place, Broader place, Place type",
        "relationTypes": "has parent, has type",
        "spatial": "Historical and current places worldwide",
        "temporal": "",
        "provenance": "Getty Vocabulary Program editorial work and contributed geographic references.",
        "frequency": "Full N-Triples downloads refreshed monthly.",
        "version": "",
        "license": "Open Data Commons Attribution License 1.0",
        "citation": "Getty Research Institute. Getty TGN documentation.",
        "verified": "2026-11-28"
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
          "url": "https://vocab.nerc.ac.uk/scheme/SVX_GAZTR/current/",
          "label": "NERC Vocabulary Server linked records"
        }
      ],
      "graph": {
        "title": "Graph Abstract",
        "source": "https://www.bodc.ac.uk/resources/vocabularies/seavox/",
        "edges": [
          [
            "Water body",
            "has broader region",
            "Water body"
          ],
          [
            "Water body",
            "has preferred label",
            "@Region name"
          ],
          [
            "Water body",
            "has extent",
            "Geographic extent"
          ]
        ]
      },
      "fields": {
        "nodes": "Over 220 named regions in the BODC description",
        "relations": "",
        "triples": "",
        "entityTypes": "Water body, Geographic extent",
        "relationTypes": "has broader region, has extent",
        "spatial": "Named saltwater and freshwater regions worldwide",
        "temporal": "",
        "provenance": "SeaVoX terms and polygons maintained by the British Oceanographic Data Centre.",
        "frequency": "",
        "version": "",
        "license": "",
        "citation": "British Oceanographic Data Centre and SeaVoX. SeaVoX Gazetteer documentation.",
        "verified": "2026-11-28"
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
        "title": "Graph Abstract",
        "source": "https://docs.whgazetteer.org/content/technical/apis.html",
        "edges": [
          [
            "Place record",
            "has name",
            "Toponym"
          ],
          [
            "Place record",
            "matches",
            "Place record"
          ],
          [
            "Place record",
            "has geometry",
            "Geometry"
          ],
          [
            "Toponym",
            "used during",
            "@Time span"
          ]
        ]
      },
      "fields": {
        "nodes": "",
        "relations": "",
        "triples": "",
        "entityTypes": "Place record, Toponym, Geometry",
        "relationTypes": "has name, matches, has geometry",
        "spatial": "Worldwide, with coverage dependent on contributed collections",
        "temporal": "Historical periods vary by collection.",
        "provenance": "Contributed historical gazetteers and datasets, linked by reconciliation and editorial workflows.",
        "frequency": "",
        "version": "",
        "license": "Each contributed dataset carries its own license.",
        "citation": "World History Center, University of Pittsburgh. World Historical Gazetteer documentation.",
        "verified": "2026-11-28"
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
      "extra_papers": [],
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
        "title": "Graph Abstract",
        "source": "https://pleiades.stoa.org/downloads",
        "edges": [
          [
            "Place",
            "has name",
            "Name"
          ],
          [
            "Place",
            "has location",
            "Location"
          ],
          [
            "Name",
            "attested during",
            "@Historical period"
          ]
        ]
      },
      "fields": {
        "nodes": "",
        "relations": "",
        "triples": "",
        "entityTypes": "Place, Name, Location",
        "relationTypes": "has name, has location",
        "spatial": "Ancient world, with extensive coverage of the Mediterranean",
        "temporal": "Historical periods are recorded with individual entries.",
        "provenance": "The Barrington Atlas, published scholarship and community editorial contributions.",
        "frequency": "",
        "version": "",
        "license": "CC BY 3.0 for the data downloads.",
        "citation": "Ancient World Mapping Center and NYU Institute for the Study of the Ancient World. Pleiades data and citation guide.",
        "verified": "2026-11-28"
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
        "title": "Graph Abstract",
        "source": "https://data.gdeltproject.org/documentation/GDELT-Global_Knowledge_Graph_Codebook-V2.1.pdf",
        "edges": [
          [
            "News record",
            "mentions place",
            "Geocoded location"
          ],
          [
            "News record",
            "mentions actor",
            "Organization"
          ],
          [
            "News record",
            "has topic",
            "Theme"
          ]
        ]
      },
      "fields": {
        "nodes": "",
        "relations": "",
        "triples": "Not applicable to the tabular GKG distribution.",
        "entityTypes": "News record, Geocoded location, Organization, Theme",
        "relationTypes": "mentions place, mentions actor, has topic",
        "spatial": "Global, with coverage dependent on monitored media",
        "temporal": "GKG 2.x begins in February 2015.",
        "provenance": "Online news and broadcast or print material represented in the GDELT monitoring pipeline.",
        "frequency": "15-minute updates for the 2.x data feed.",
        "version": "GKG format 2.1",
        "license": "",
        "citation": "The GDELT Project. GDELT Global Knowledge Graph Codebook v2.1.",
        "verified": "2026-11-28"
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
        "title": "Schema Overview",
        "source": "https://pro.europeana.eu/page/edm-documentation",
        "edges": [
          [
            "Record proxy",
            "dcterms:spatial",
            "edm:Place"
          ],
          [
            "Record proxy",
            "ore:proxyFor",
            "Heritage object"
          ],
          [
            "edm:Place",
            "links to",
            "GeoNames place"
          ]
        ]
      },
      "fields": {
        "nodes": "",
        "relations": "",
        "triples": "",
        "entityTypes": "Record proxy, edm:Place, Heritage object, GeoNames place",
        "relationTypes": "dcterms:spatial, ore:proxyFor, links to",
        "spatial": "European cultural heritage collections with place references worldwide",
        "temporal": "",
        "provenance": "Metadata supplied by libraries, museums, archives and other heritage institutions.",
        "frequency": "",
        "version": "",
        "license": "CC0 for Europeana metadata. Rights in the underlying cultural objects vary.",
        "citation": "Europeana Foundation and cultural heritage institutions. Europeana Data Model specification.",
        "verified": "2026-11-28"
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
      "extra_papers": [],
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
        "title": "Schema Overview",
        "source": "https://linked.earth/pylipdTutorials/graph.html",
        "edges": [
          [
            "LiPD dataset",
            "has location",
            "Sampling location"
          ],
          [
            "LiPD dataset",
            "has paleo data",
            "Paleo data"
          ],
          [
            "Paleo data",
            "includes variable",
            "Proxy variable"
          ]
        ]
      },
      "fields": {
        "nodes": "",
        "relations": "",
        "triples": "",
        "entityTypes": "Data sets, paleoclimate variables and sampling locations. More than 7,000 LiPD data sets are reported.",
        "relationTypes": "has location, has paleo data, includes variable",
        "spatial": "Global, dependent on compilation and record location",
        "temporal": "Paleoclimate timescales vary by record and compilation.",
        "provenance": "Community-curated paleoclimate records, including international PAGES compilations.",
        "frequency": "",
        "version": "",
        "license": "See the terms accompanying each compilation.",
        "citation": "LinkedEarth community and NSF-supported collaborators. LinkedEarth Ontology.",
        "verified": "2026-11-28"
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
        "title": "Ontology of IGN administrative units",
        "url": "https://data.ign.fr/def/geofla/20210218.en.htm"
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
          "url": "https://data.ign.fr/endpoint.html",
          "label": "IGN SPARQL endpoint documentation"
        }
      ],
      "graph": {
        "title": "Schema Overview",
        "source": "https://data.ign.fr/def/geofla/20210218.en.htm",
        "edges": [
          [
            "Municipality",
            "geofla:dpt",
            "Department"
          ],
          [
            "Department",
            "geofla:region",
            "Region"
          ],
          [
            "Municipality",
            "geofla:codeComm",
            "@Municipality code"
          ]
        ]
      },
      "fields": {
        "nodes": "",
        "relations": "",
        "triples": "",
        "entityTypes": "Municipality, Department, Region",
        "relationTypes": "geofla:dpt, geofla:region",
        "spatial": "French administrative divisions, including mainland France",
        "temporal": "",
        "provenance": "IGN GEOFLA database and alignment with INSEE administrative geography.",
        "frequency": "",
        "version": "Ontology v1.2 (18 February 2021)",
        "license": "",
        "citation": "Institut national de l’information géographique et forestière (IGN). Ontology of IGN administrative units.",
        "verified": "2026-11-28"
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
        "title": "Schema Overview",
        "source": "https://www.loc.gov/standards/mads/rdf/",
        "edges": [
          [
            "Geographic authority",
            "madsrdf:authoritativeLabel",
            "@Authorized name"
          ],
          [
            "Geographic authority",
            "madsrdf:hasVariant",
            "Name variant"
          ]
        ]
      },
      "fields": {
        "nodes": "",
        "relations": "",
        "triples": "",
        "entityTypes": "Geographic authority, Name variant",
        "relationTypes": "madsrdf:hasVariant",
        "spatial": "Worldwide geographic names represented in the authority file",
        "temporal": "",
        "provenance": "Library of Congress and cooperative Name Authority File records.",
        "frequency": "",
        "version": "",
        "license": "",
        "citation": "Library of Congress. LC Linked Data Service.",
        "verified": "2026-11-28"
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
        "title": "Graph Abstract",
        "source": "https://www.cambridge.org/core/journals/data-centric-engineering/article/semantic-agent-framework-for-automated-flood-assessment-using-dynamic-knowledge-graphs/EADB36A4E444380428F12C3F06D365D9",
        "edges": [
          [
            "Flood warning",
            "applies to",
            "Flood area"
          ],
          [
            "Flood area",
            "contains affected",
            "Building"
          ],
          [
            "Assessment agent",
            "produces",
            "Impact estimate"
          ]
        ]
      },
      "fields": {
        "nodes": "",
        "relations": "",
        "triples": "",
        "entityTypes": "Flood warning, Flood area, Building, Assessment agent, Impact estimate",
        "relationTypes": "applies to, contains affected, produces",
        "spatial": "England, with flood-assessment demonstrations",
        "temporal": "",
        "provenance": "Environment Agency flood alert data, building information and computational assessment outputs.",
        "frequency": "Flood warning updates are ingested by the agent in the demonstration workflow.",
        "version": "",
        "license": "",
        "citation": "The World Avatar research team, University of Cambridge and collaborators. Semantic agent framework for automated flood assessment using dynamic knowledge graphs (2024).",
        "verified": "2026-11-28"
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
