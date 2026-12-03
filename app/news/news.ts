export type NewsItem = {
  slug: string;
  date: string;
  category: string;
  title: string;
  excerpt: string;
  intro: string;
  image?: string;
  imageAlt?: string;
sections: {
  heading?: string;
  paragraphs: string[];
  image?: string;
  imageAlt?: string;
  imageCredit?: string;
  imageCreditUrl?: string;
  link?: string;
linkText?: string;
}[];
};

export const newsItems: NewsItem[] = [



{
  slug: "energy-dependence-of-beef-production",
  date: "December 2026",
  category: "Research",
  title: "The energy dependence of beef production in Ireland",
  excerpt:
    "Research presented at TUS Research Day examines the energy requirements of Irish beef production and explores their implications for regenerative agriculture.",
  intro:
    "At TUS Research Day on 30 November 2026, CAgriLab team member Mark Kelly presented recently published research examining the energy dependence of Irish beef production and its implications for the renewable energy transition.",
  sections: [
    {
      heading: "Measuring the energy return of food production",
      paragraphs: [
        "Energy Return on Energy Invested (EROI) is a measure commonly used to assess energy sources such as oil, wind and solar power. It compares the amount of energy obtained with the amount of energy required to obtain it.",
        "In the 1970s, ecologists Charles Hall and David Pimentel began applying this concept to food production. The development of industrial agriculture has enabled significant increases in food production, accompanied by changes in the amount and type of energy used.",
        "Applying EROI to agriculture provides a way of examining the relationship between food production and its external energy requirements.",
      ],
      image: "/eroir_over_time.png",
      imageAlt:
        "Illustrative changes in the energy return of food production over time",
    },
    {
      heading: "A case study of an Irish beef farm",
      paragraphs: [
        "The research examined a 52-hectare beef finishing farm in County Tipperary, finishing approximately 100 steers annually. The farm employed several low-input practices, including rotational grazing, clover and high-density impact grazing, with cattle finished on grass without concentrates.",
        "The study compared the human-edible energy gained during beef finishing with the external energy inputs associated with the farm. These included recurring inputs such as diesel, fertiliser and silage plastic, as well as the energy embodied in buildings and machinery.",
        "When all these inputs were included, approximately 12 units of external energy were required for every unit of human-edible energy gained during beef finishing.",
        "Renewable energy accounted for 2.48% of total energy inputs, while final electricity consumption accounted for 1.63%. These findings highlight the importance of considering energy inputs beyond electricity when examining the renewable energy transition in agriculture.",
      ],
      image: "/eroi_results.png",
      imageAlt:
        "Breakdown of recurring and embodied energy inputs on an Irish beef finishing farm",
    },
    {
      heading: "Exploring opportunities to reduce energy dependence",
      paragraphs: [
        "The presentation explored several potential approaches to reducing fossil fuel dependence in agriculture, including biomethane production from animal slurry, geothermal-heated polytunnels and renewable-powered electric farm machinery.",
        "Alongside technological alternatives, the presentation considered how different approaches to farm management and food production might influence overall energy requirements.",
        "These are areas where further research and practical experimentation could help establish what is technically and economically feasible.",
      ],
    },
    {
      heading: "Regenerative agriculture and the wider food system",
      paragraphs: [
        "The presentation also explored the relationship between farming practices and the wider food system, drawing on the work of agricultural thinker Gunnar Rundgren.",
        "Farmers adopting regenerative practices operate within the same markets as conventional producers. Understanding how these markets influence farm management, mechanisation and external energy inputs is therefore relevant to the development of regenerative agriculture.",
        "Examples of alternative approaches were presented, including Cloughjordan Community Farm in Ireland, Herenboeren in the Netherlands and community-supported agriculture in Germany. These initiatives offer different ways of connecting farmers and consumers through food production.",
      ],
      image: "/eroi_system_change.png",
      imageAlt:
        "Presentation slide exploring the relationship between farming practices and the wider food system",
    },
    {
      heading: "Opportunities for further research",
      paragraphs: [
        "One proposed direction for further research is to examine the energy requirements of alternative agricultural systems, including permaculture food forests with integrated livestock, alongside their economic viability and contribution to local food supply.",
        "Agricultural Living Labs provide an opportunity to investigate these questions under real farming conditions. Sharing data and findings through platforms such as CAgriLab could support comparisons between different agricultural practices and production systems.",
"The research paper, The edible energy return on investment in dairy-bred beef finishing in Ireland, was published in Frontiers in Sustainable Resource Management in October 2026.",
      ],
      link: "https://doi.org/10.3389/fsrma.2026.1948659",
linkText: "Read the full open-access research paper",
    },
  ],
},



 {
  slug: "low-cost-soil-structure-assessment",
  date: "September 2026",
  category: "Soil Health",
  title: "From spade to smartphone: making soil assessment more accessible",
  excerpt:
    "CAgriLab partner HAMK is exploring how simple field-based soil assessment can be combined with image analysis and low-cost digital tools.",
  intro:
    "Assessing soil structure does not necessarily require expensive equipment. CAgriLab partner HAMK is exploring whether simple field assessments can be combined with image analysis to make soil monitoring more accessible.",

  sections: [    
    {
      heading: "Looking at the soil",
      paragraphs: [
        "The Finnish MARA (Maan rakenteen aistinvarainen arviointi) method is a practical way of assessing soil structure in the field. A block of soil is dug out with a spade and carefully broken apart by hand.",
        "The person carrying out the assessment looks at things such as the size and shape of soil aggregates, how easily they crumble, pore space, root growth and the presence of earthworms. These observations can then be compared with reference examples to assess the physical condition of the soil.",
        "This gives farmers and researchers a simple way of examining soil structure while standing in the field.",
      ],
      image: "/soil-structure-assessment.png",
      imageAlt:
        "Visual guide showing the process of assessing soil structure in the field",
      imageCredit:
        "Maan rakenteen aistinvarainen arviointi (MARA), University of Helsinki Ruralia Institute / OSMO project. CC BY-SA 4.0.",
      imageCreditUrl: "https://aoe.fi/materiaali/1126",
    },
    {
      heading: "Can a camera do some of this?",
      paragraphs: [
        "HAMK's work in CAgriLab is exploring image-based soil structure assessment.",
        "The idea is straightforward: if soil structure can be assessed visually by examining a soil sample, can some of that assessment also be made from photographs?",
        "This links directly to one of CAgriLab's objectives: investigating whether widely available technologies such as smartphones and cameras can be used to help measure indicators of soil health.",
      ],
      image: "/vess-score-chart.png",
      imageAlt:
        "Soil structure reference chart showing examples of different soil structure conditions",
      imageCredit:
        "Maan rakenteen aistinvarainen arviointi (MARA), University of Helsinki Ruralia Institute / OSMO project. CC BY-SA 4.0.",
      imageCreditUrl: "https://aoe.fi/materiaali/1126",
    },
    {
      heading: "Why this matters",
      paragraphs: [
        "Laboratory soil analysis remains important, but soil health also has a physical dimension. Simple visual methods can provide useful information about soil structure directly in the field.",
        "If photographs can help record or quantify some of these observations, the same approach could make it easier to collect comparable information across farms and Living Labs.",
        "That is what HAMK is exploring as part of CAgriLab.",
      ],
    },
  ],
}, 

  {
    slug: "exploring-cagrilab-catalogue",
    date: "September 2026",
    category: "Platform Development",
    title: "Exploring agricultural data in the CAgriLab Catalogue",
    excerpt:
      "The CAgriLab Catalogue provides a place to find agricultural datasets, algorithms and digital tools.",
    intro:
      "The CAgriLab Catalogue provides a place to find agricultural datasets, algorithms and digital tools.",
    sections: [
      {
        heading: "What's in the Catalogue?",
        paragraphs: [
          "Users can browse the catalogue to see what data and digital tools are available. The catalogue currently contains resources including field measurements, agricultural datasets and data-processing tools.",
        ],
        image: "/pic1.png",
        imageAlt: "CAgriLab Catalogue showing agricultural datasets and algorithms",
      },
      {
        heading: "Searching for agricultural data",
        paragraphs: [
          "Users can also search for a particular topic. A search for “soil moisture”, for example, returns several datasets containing measurements from agricultural fields.",
          "These include soil moisture measurements from sugar beet fields in Poland, as well as data from the OpenAgri project.",
        ],
        image: "/pic3.png",
        imageAlt: "CAgriLab Catalogue search results for soil moisture",
      },
      {
        heading: "Looking inside a dataset",
        paragraphs: [
          "Each catalogue entry provides more information about the resource. For example, one dataset contains ground temperature measurements from a sugar beet field in Poland between April and August 2026.",
          "The description explains where the measurements were taken, how the sensors were installed and what information is contained in the dataset.",
        ],
        image: "/pic2.png",
        imageAlt: "Ground temperature dataset in the CAgriLab Catalogue",
      },
      {
        heading: "Making agricultural data easier to find",
        paragraphs: [
          "The catalogue brings information about agricultural datasets and digital tools together in one place. Users can search the catalogue and filter resources by type, making it easier to see what is available for a particular topic.",
          "This supports CAgriLab's wider goal of making information from agricultural Living Labs easier to find, understand and reuse.",
        ],
      },
    ],
  },
  {
    slug: "integrated-living-lab-platform",
    date: "August 2026",
    category: "Platform Development",
    title: "CAgriLab moves towards an integrated Living Lab platform",
    excerpt:
      "CAgriLab is bringing its core technologies together, including the Digital Twin viewer and builder, data-space infrastructure and a container-based computing environment.",
    intro:
      "CAgriLab has entered a new phase of development as the project's individual technologies are brought together into a more integrated platform for Agricultural Living Labs.",
    sections: [
      {
        paragraphs: [
          "The project is developing digital infrastructure to help Living Labs manage, share and make better use of agricultural research data. Rather than creating a single data repository, CAgriLab combines technologies for data sharing, Digital Twins, data harmonisation, computation and intelligent search.",
          "By August 2026, work was progressing on integrating the project's Digital Twin viewer and builder with the Pontus-X infrastructure. Development was also underway to integrate a container-based computing environment, allowing computational tools to operate alongside data held within the platform.",
        ],
      },
      {
        heading: "From individual tools to a connected platform",
        paragraphs: [
          "Earlier phases of CAgriLab focused on developing and testing individual components. These include tools for publishing and harmonising Living Lab data, Digital Twin functionality, natural-language search and AI-supported agricultural measurements.",
          "Integration is an important next step because the value of these technologies increases when they can work together.",
          "For example, a Living Lab Digital Twin could provide structured information about an experiment and its local context, while harmonisation tools make the underlying data comparable and search tools help users discover relevant information.",
          "The project will continue integrating these components and applying them to practical Living Lab use cases as development progresses.",
        ],
      },
    ],
  },

  {
    slug: "natural-language-search",
    date: "July 2026",
    category: "Artificial Intelligence",
    title: "Natural-language search prototype developed for CAgriLab",
    excerpt:
      "A new prototype explores how users can discover Living Lab data using natural-language questions, making agricultural evidence easier to find without specialist knowledge of datasets or search systems.",
    intro:
      "CAgriLab has developed a prototype natural-language search capability designed to make information from Agricultural Living Labs easier to discover.",
    sections: [
      {
        paragraphs: [
          "Living Labs can produce large amounts of information from field experiments, soil measurements, farm-management activities and other research. Finding the relevant information can be difficult when users need to understand where particular datasets are stored or how they have been structured.",
          "Natural-language search offers a different approach: allowing users to search using ordinary language.",
          "By July 2026, CAgriLab had developed a natural-language search prototype, alongside prototype functionality for uploading and visualising Digital Twins. The project's wallet-free publishing and data-harmonisation tools had also reached production status.",
        ],
      },
      {
        heading: "Making Living Lab evidence easier to find",
        paragraphs: [
          "The longer-term opportunity is particularly relevant to regenerative agriculture.",
          "The effect of a regenerative practice can vary according to soil, climate, crop, management history and other local conditions. Finding evidence therefore involves more than searching for the name of a practice: researchers need to understand the context in which an experiment took place.",
          "CAgriLab is exploring how natural-language interfaces can make this growing body of Living Lab information easier to navigate.",
          'Instead of manually searching individual datasets, a future user might ask a question such as: "What experiments have tested cover crops under conditions similar to mine?"',
          "The prototype represents an important step towards making CAgriLab's underlying data and knowledge accessible without requiring users to understand the technical infrastructure behind it.",
        ],
      },
    ],
  },

  {
    slug: "hamk-ai-agricultural-measurement",
    date: "June 2026",
    category: "Artificial Intelligence",
    title: "HAMK develops AI tools for agricultural measurement",
    excerpt:
      "CAgriLab partner HAMK has developed prototype algorithms for measuring grass and clover ratios, estimating forage biomass and detecting cow activity, alongside work on soil structure and biodiversity assessment.",
    intro:
      "Researchers at HAMK are developing artificial-intelligence and computer-vision tools to support agricultural measurement as part of the CAgriLab project.",
    sections: [
      {
        paragraphs: [
          "Agricultural Living Labs depend on observations and measurements collected under real farming conditions. Some measurements, however, can be time-consuming to collect and analyse manually.",
          "CAgriLab is exploring how image analysis and machine learning can complement these methods.",
          "By June 2026, HAMK had developed prototype algorithms addressing three agricultural measurement tasks: estimating grass and clover ratios, estimating above-ground forage biomass in multi-species systems, and detecting cow activity.",
          "The work builds on earlier development involving image-based approaches to soil structure, biodiversity and vegetation assessment.",
        ],
      },
      {
        heading: "Turning field observations into usable data",
        paragraphs: [
          "These tools demonstrate how AI could help Living Labs generate useful measurements from imagery and other field data.",
          "The resulting information could ultimately form part of the wider digital record associated with a Living Lab, allowing measurements, experiments and outcomes to be brought together within CAgriLab.",
          "The work also provides practical examples of how computational tools can be combined with agricultural datasets within the wider CAgriLab environment.",
        ],
      },
    ],
  },

  {
    slug: "wallet-free-data-publishing",
    date: "March 2026",
    category: "Platform Development",
    title: "CAgriLab simplifies data publishing with wallet-free access",
    excerpt:
      "New functionality allows users to publish data through CAgriLab without requiring a blockchain wallet, removing an important barrier to using the platform.",
    intro:
      "CAgriLab has introduced a simpler way for users to publish data through its digital infrastructure without requiring a blockchain wallet.",
    sections: [
      {
        paragraphs: [
          "The project uses Pontus-X infrastructure to support data sharing and data sovereignty. While this provides mechanisms for controlling and exchanging data, requiring users to interact directly with blockchain technologies can also create an unnecessary barrier for researchers whose main objective is simply to publish or access agricultural information.",
          "By March 2026, functionality had been introduced allowing data to be published without requiring the user to have a wallet.",
        ],
      },
      {
        heading: "Making the technology easier to use",
        paragraphs: [
          "Reducing technical barriers is important if digital research infrastructure is to be useful outside specialist technology communities.",
          "Agricultural researchers and Living Lab participants should not need detailed knowledge of the underlying data-space or blockchain architecture simply to contribute their data.",
          "The wallet-free approach therefore represents an important usability improvement for CAgriLab.",
          "During the same period, the project's first system architecture was drafted as partners continued defining how Living Labs, Digital Twins and the wider CAgriLab infrastructure would interact.",
          "Development will continue with the goal of making increasingly sophisticated data infrastructure accessible through a straightforward user experience.",
        ],
      },
    ],
  },

  {
    slug: "cagrilab-portal-launched",
    date: "December 2025",
    category: "Project Milestone",
    title: "CAgriLab portal goes online",
    excerpt:
      "The CAgriLab portal is now operational, providing the digital foundation for sharing Living Lab data, algorithms and other resources across the project.",
    intro:
      "The CAgriLab project has brought its online portal into operation, establishing the digital foundation for sharing data and computational resources from Agricultural Living Labs.",
    sections: [
      {
        paragraphs: [
          "Living Labs generate valuable information through experiments conducted under real agricultural conditions. However, differences in data formats, infrastructure and access arrangements can make this information difficult to share and reuse across projects and countries.",
          "CAgriLab is developing a common digital environment to address these challenges.",
          "By December 2025, the project's Pontus-X portal was online and successfully tested, with functionality allowing data and algorithms to be published and accessed. PSNC had also deployed its own Pontus-X provider node as part of the project's infrastructure.",
        ],
      },
      {
        heading: "A foundation for CAgriLab",
        paragraphs: [
          "The portal provides a foundation on which additional CAgriLab capabilities can be built.",
          "These include harmonisation of agricultural data, Living Lab Digital Twins, computational tools and new approaches to discovering information held across the platform.",
          "The objective is not simply to collect more agricultural data. CAgriLab is investigating how information from different Living Labs can be made easier to discover, understand, compare and reuse.",
          "As development continues, the platform will increasingly be demonstrated using real Living Lab data and practical use cases.",
        ],
      },
    ],
  },

  {
    slug: "living-lab-data-harmonisation",
    date: "October 2025",
    category: "Data",
    title: "CAgriLab develops tools to harmonise Living Lab data",
    excerpt:
      "New harmonisation tools are being developed to make agricultural data from different Living Labs easier to combine, compare and reuse, including work based on the GLOSIS standard.",
    intro:
      "CAgriLab partners are developing data-harmonisation tools to make information generated by different Agricultural Living Labs easier to combine and reuse.",
    sections: [
      {
        paragraphs: [
          "Agricultural research produces highly diverse datasets. Individual Living Labs may use different sensors, terminology, file structures and data models even when measuring similar characteristics.",
          "This creates a basic interoperability problem: having access to multiple datasets does not necessarily mean they can easily be compared or analysed together.",
          "CAgriLab is addressing this challenge through the development of common data structures and harmonisation tools.",
          "By October 2025, the project had developed harmonisation functionality using GLOSIS, the Global Soil Information System, as a foundation for standardising soil information.",
        ],
      },
      {
        heading: "Why harmonisation matters",
        paragraphs: [
          "Making data comparable is particularly important when studying regenerative agriculture.",
          "Results observed at one location may depend on soil conditions, climate, crop type, previous management and experimental design. Researchers therefore need both the measured outcome and sufficient contextual information to determine whether evidence from another site is relevant.",
          "A common structure makes it easier to connect these different pieces of information.",
          "During the same period, HAMK completed field-season data collection covering forage, soil and biodiversity measurements, providing real Living Lab information with which CAgriLab's wider data infrastructure could be developed and tested.",
          "The harmonisation work provides one of the foundations for CAgriLab's broader goal: enabling evidence generated across different Living Labs to become more discoverable, comparable and reusable.",
        ],
      },
    ],
  },
];

export function getNewsItem(slug: string) {
  return newsItems.find((item) => item.slug === slug);
}