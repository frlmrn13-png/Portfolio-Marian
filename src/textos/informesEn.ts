import type { Informe, InformeObs } from './informesEs'

/** Lab reports in English: same structure as the Spanish ones. */
export const informesEn: Record<InformeObs, Informe> = {
  socio: {
    categoria: 'Open data · AI · Interactive map',
    lead: 'An observatory that tries to understand what divides each society, what people talk about and from which angle, and what its social fabric looks like. Every morning it publishes a world map and a map of Spain by region with political polarisation, risk and its trend, built from open sources.',
    ficha: [
      { k: 'Client', v: 'Personal project' },
      { k: 'My role', v: 'Concept, information design, web interface and direction of the AI agent system' },
      { k: 'Team', v: 'Solo project' },
      { k: 'Context', v: 'Personal project · 2026 · published daily' },
      { k: 'Tools', v: 'Claude (AI agents) · GDELT · V-Dem · UCDP · INFORM · Eurostat · Bluesky' },
    ],
    url: 'https://observatorio-sociocultural.vercel.app/',
    resumen: {
      problema:
        'Information about a country’s social climate is scattered across yearly indices, conflict records and thousands of daily news stories, and it rarely explains where each figure comes from or how far to trust it.',
      papel:
        'I came up with and designed the observatory: what to measure, how to read it on a map and how to show uncertainty. I built it with AI agents, keeping the code that calculates apart from the AI that writes.',
      decision:
        'AI never calculates or changes a figure: a rule-based program does the maths, AI agents only read headlines and write, and the code rejects any text with a number that is not in the data.',
    },
    resultado:
      'An observatory that publishes itself every morning: 249 countries and 19 Spanish regions on the map, with country files, narratives, a log of every step and an audit of what is published.',
    reto: {
      titulo: 'Context and challenge',
      texto: [
        'To understand a society it is not enough to know whether it is in crisis: you need to know what divides it, what people talk about and from which angle. The indices that measure this come out once a year, while the press changes every day.',
        'Combining both has pitfalls: a country with lots of press looks tenser, a region with five stories can turn red because of a single event, and a language model can make up a figure.',
        'The challenge was to design a daily barometer anyone can understand and that is honest about what it does not know.',
      ],
      objetivo: 'That anyone can see each country’s and each region’s social climate at a glance, and check where every figure comes from.',
    },
    investigacion: {
      titulo: 'Research',
      nota: 'Before designing the map I defined what is measured and with which sources. I separated three layers that are often confused (social climate, social fabric and risk) and chose public sources and aggregated data for each one, never data about specific people.',
      metodos: ['Open sources', 'Composite indices', 'Press analysis · GDELT', 'Sensitivity analysis', 'External validation', 'Information design'],
      hallazgos: [
        'Counting stories is misleading: a big country always has more. So it looks at what share of its press covers each topic, not how many stories there are.',
        'With few stories, a single event fills everything; it happened with Murcia and Castilla-La Mancha. Now every area starts from a cautious baseline and, with fewer than 50 events in 7 days, it is shown hatched.',
        'The press reports, but it is not what happens: risk relies on verified events (UCDP) and on underlying fragility (INFORM and the World Bank), with the press as an early signal.',
        'Polarisation is not risk: a very polarised country can be stable, so they are two separate indices.',
        'Weights are a choice: recalculated every day with 18 different combinations, the ranking stays at least 99 % the same.',
        'Against the 30 countries ACLED places in extreme or high conflict, the index gives more risk to the country in conflict 99 times out of 100.',
      ],
    },
    solucion: {
      titulo: 'The solution',
      nota: 'A light map at the centre, with three layers (polarisation, risk and trend), a daily overview and a file for each country. Each layer is shown on its own, and the methodology and the AI’s work are not hidden: they have their own tabs.',
      grupos: [
        {
          titulo: 'The observatory, tab by tab',
          formato: 'escritorio',
          pasos: [
            { img: 'mundo', titulo: 'World', texto: 'Political polarisation map, the daily overview and the most polarised countries. Areas with little data are hatched.' },
            { img: 'ficha', titulo: 'Country file', texto: 'Its summary, polarisation broken down piece by piece, social fabric and other signals, with a link to see its risk.' },
            { img: 'segunda', titulo: 'Spain by region', texto: 'The same barometer by Spanish region, on the same scale as countries. On the risk layer, each region is coloured by the tension in its press.' },
            { img: 'ia', titulo: 'How the AI works', texto: 'Three rules and the ten steps of every morning, in two phases, with the audit of what is published.' },
            { img: 'metodo', titulo: 'Methodology', texto: 'How the figures are made, step by step and in plain language, with their limits and today’s sources.' },
          ],
        },
        {
          titulo: 'On mobile',
          formato: 'movil',
          pasos: [{ img: 'movil', titulo: 'Mobile', texto: 'The map fills the screen and the ranking moves below.' }],
        },
      ],
    },
    decisiones: {
      titulo: 'Design decisions',
      nota: 'The decisions that make the observatory readable and honest. Flip through the tabs.',
      items: [
        { tab: 'Measure', antes: 'Counting stories makes big countries look tenser.', despues: 'It looks at what share of each area’s press covers each topic and compares it with the rest of the world, from 0 to 100.' },
        { tab: 'Little data', antes: 'A region with five stories could turn red because of a single event.', despues: 'A cautious baseline and hatching on the map when there is not enough data to draw conclusions.' },
        { tab: 'AI', antes: 'A language model can invent or round a figure.', despues: 'AI only writes; the code calculates and rejects any text with a number that is not in the data.' },
        { tab: 'Weights', antes: 'Fixed weights look like a single truth.', despues: 'The legend lets you pick the weights (the observatory’s, equal or custom) and everything recalculates instantly.' },
        { tab: 'Map', antes: 'A map on a black background, like a control panel.', despues: 'A light map: light grey sea, areas without data in mid grey, reds for risk and purples for polarisation; the darker, the higher.' },
        { tab: 'Layers', antes: 'Polarisation and risk shared the same file and texts.', despues: 'Each layer is shown on its own: with one selected, the file and texts show nothing of the other, and a link switches layer.' },
        { tab: 'Language', antes: 'One side’s labels can slip into the summaries.', despues: 'A reviewer agent discards narratives that adopt them and the auditor fixes any that are not neutral.' },
      ],
    },
    ia: {
      intro: 'Every morning a rule-based program first calculates every figure and then several AI agents (Claude) read the headlines and write the texts. Three rules: AI does not calculate or change figures, it only puts them into words; what one agent writes is reviewed by a different one; and if a text uses a number that is not in the data, it is discarded.',
      etiquetas: ['AI agents', 'Claude', 'Rule-based code', 'Cross-review', 'Audit', 'Traceability'],
      pasos: [
        { titulo: 'Collector', texto: 'Around 07:17 Madrid time, with no AI, it gathers the last 7 days of news, Bluesky and official data, by country and region.' },
        { titulo: 'Analyst', texto: 'Calculates every figure: polarisation, risk, trends and how far to trust each area.' },
        { titulo: 'Orchestrator and presenter', texto: 'They pick the countries analysed in depth and publish the map; until the AI arrives, each file carries an automatic sentence with its figures.' },
        { titulo: 'Reader and reviewer', texto: 'Around 08:47, one agent suggests what each country is talking about and a different one discards what does not hold up or adopts one side’s labels.' },
        { titulo: 'Writer', texto: 'Writes the overview and each country summary: social climate and debates first, risk after, and each sentence about one layer only.' },
        { titulo: 'Auditors and translator', texto: 'The maths is redone, anything that does not match the data is fixed and the reviewed texts are translated into English.' },
      ],
    },
    resultados: {
      conclusiones: [
        'A world map and a map of Spain that publish themselves every morning.',
        'Every figure can be traced back to its source, and every step of the day is logged.',
        'Uncertainty is visible: hatching when there is little data and warnings when a figure depends on the weights.',
        'AI writes but does not calculate, and what one agent writes is reviewed by a different one.',
        'It works in Spanish and English, on desktop and on mobile.',
      ],
      limites: [
        'The press measures what is talked about, not what happens, and verified events arrive one or two months late.',
        'English-language press weighs more: countries with little digital press are less visible.',
        'Bluesky does not represent the population; it is only a secondary signal.',
      ],
    },
    alt: {
      mundo: 'Sociocultural observatory: world map on a light grey background, in purples by political polarisation, with the daily overview and the ranking',
      ficha: 'Sociocultural observatory: Myanmar’s file, with its political polarisation of 99 and its breakdown',
      segunda: 'Sociocultural observatory: map of Spain by region',
      ia: 'Sociocultural observatory: “How the AI works” tab with its three rules and the morning steps',
      metodo: 'Sociocultural observatory: methodology, with each step of the calculation',
      movil: 'Sociocultural observatory on a phone: the world map',
    },
  },

  desinfo: {
    categoria: 'Open data · AI · Interactive map',
    lead: 'An observatory that measures how exposed the information environment of 177 countries is to disinformation and which false narratives, already fact-checked, its media cover, with the methodology, weights and limits in plain sight.',
    ficha: [
      { k: 'Client', v: 'Personal project' },
      { k: 'My role', v: 'Concept, index and information design, web interface and direction of the AI agents' },
      { k: 'Team', v: 'Solo project' },
      { k: 'Context', v: 'Personal project · 2026 · narratives updated daily' },
      { k: 'Tools', v: 'AI agents · V-Dem · RSF · EDMO · GDELT · ClaimReview' },
    ],
    url: 'https://observatorio-desinformacion.vercel.app/',
    resumen: {
      problema:
        'Disinformation is talked about a lot, but it is hard to know which countries are most exposed, why, and which hoaxes circulate, and rankings rarely explain where their scores come from.',
      papel:
        'I designed the index and the way to tell it: four factors, a map, a ranking, a file for each country and a readable methodology. I built it with AI agents that collect, calculate and write following fixed rules.',
      decision:
        'AI does not give opinions: it does not decide what a hoax is or how exposed a country is. Human experts and fact-checkers do; AI only gathers and shows it.',
    },
    resultado:
      'An exposure index for 177 countries, seven fact-checked narratives with their coverage in each country and a daily task that only publishes if two reviews approve it.',
    reto: {
      titulo: 'Context and challenge',
      texto: [
        'Disinformation is not the same as a mistake or an opinion. I started from the European Commission’s definition: verifiably false or misleading information spread to deceive or for gain, which may cause public harm.',
        'Disinformation enters a country through different doors (its own government, other countries, political parties), and press freedom decides how much can be debunked. Lumping it all into one score hides where it comes in.',
        'Also, a darker map can be read as a more gullible or guilty population, and it is not.',
      ],
      objetivo: 'That anyone understands how exposed each country is, why, and which hoaxes circulate, without the map blaming its people.',
    },
    investigacion: {
      titulo: 'Research',
      nota: 'I started from primary sources and the European Commission’s definition. I combined V-Dem and RSF indicators, surveyed some 4,500 fact-checks from the European EDMO network and checked the result against independent sources.',
      metodos: ['Primary sources', 'Composite index', 'Sensitivity analysis', 'External validation', 'Press analysis · GDELT', 'Information design'],
      hallazgos: [
        'Four doors, measured separately: the government itself (25 %), other countries (20 %), parties and hate speech (25 %) and lack of press freedom (30 %).',
        'With 2,000 random weight combinations, the country ranking barely changes: median agreement of 0.99 out of 1.',
        'Against sources that are not part of the calculation, agreement is 0.7 with Freedom on the Net 2026 and 0.83 with the Media Literacy Index 2026.',
        'In October’s European fact-checks, AI-generated content is the narrative that weighs most (18 %), ahead of immigration (9 %).',
        'WhatsApp and Telegram barely appear in fact-checkers’ links: their messages cannot be linked to.',
        'A rule counted “zbulon” (Albanian for “reveals”) as the Spanish word for hoax, pushing up Albania and Kosovo. The review caught it and the data was recalculated.',
      ],
    },
    solucion: {
      titulo: 'The solution',
      nota: 'A light map with the total index and its four factors as layers, a ranking, a file for each country and a narratives tab. Every view states when its data is from.',
      grupos: [
        {
          titulo: 'The observatory, tab by tab',
          formato: 'escritorio',
          pasos: [
            { img: 'mundo', titulo: 'World', texto: 'Exposure index from 0 to 100, with the definition of disinformation, the date of each dataset and the country ranking.' },
            { img: 'ficha', titulo: 'Country file', texto: 'The score, its uncertainty margin, the change since 2024 and where it comes from: each factor against the world average.' },
            { img: 'segunda', titulo: 'Narratives', texto: 'The most fact-checked narratives, how much each country’s media cover them compared with the average, and examples of checked hoaxes.' },
            { img: 'ia', titulo: 'How the AI works', texto: 'What it does, what it does not do and where a person decides, in plain language.' },
            { img: 'metodo', titulo: 'Methodology', texto: 'Factors, calculation, weights, uncertainty, comparison with other sources and limits, one by one.' },
          ],
        },
        {
          titulo: 'On mobile',
          formato: 'movil',
          pasos: [{ img: 'movil', titulo: 'Mobile', texto: 'The same map and its layers, made for the thumb.' }],
        },
      ],
    },
    decisiones: {
      titulo: 'Design decisions',
      nota: 'The decisions that make the index understandable and hard to misread. Flip through the tabs.',
      items: [
        { tab: 'Definition', antes: 'Calling anything debatable a hoax.', despues: 'The European Commission’s definition: honest mistakes and opinions do not count.' },
        { tab: 'Factors', antes: 'One score that hides where disinformation comes in.', despues: 'Four factors measured separately, each one a layer on the map.' },
        { tab: 'Reading', antes: 'A dark country can be read as a gullible population.', despues: 'Next to the map: “darker = more exposed environment, not a more gullible or guilty population”.' },
        { tab: 'Scale', antes: 'On a relative scale, if everyone gets worse nobody’s score changes.', despues: 'A fixed scale since 2000 to see whether the world is improving or getting worse.' },
        { tab: 'Weights', antes: 'Hand-picked weights, with no way to check them.', despues: 'They can be compared with equal weights, and the sensitivity analysis shows the ranking barely depends on them.' },
        { tab: 'Dates', antes: 'Yearly and daily data mixed in the same view.', despues: 'Every view states the dates of the data it uses.' },
        { tab: 'Map', antes: 'A map on a black background, like a control panel.', despues: 'A light map, with a blue-grey sea and countries without data in grey; the index in indigo and the narratives in teal, darker the higher they are.' },
      ],
    },
    ia: {
      intro: 'AI is the observatory’s technical team: it collects the data, sorts it, does the maths, writes the texts and checks that everything adds up. It gives no opinions: what a hoax is and how exposed a country is are decided by human experts and fact-checkers.',
      etiquetas: ['AI agents', 'Fixed rules', 'Human review', 'Independent auditor', 'Primary sources', 'Traceability'],
      pasos: [
        { titulo: 'Download', texto: 'Every day at 7:58 (Madrid time), GDELT news and ClaimReview fact-checks from the last 12 weeks.' },
        { titulo: 'Classification', texto: 'Fixed rules, readable in the code, assign each story to a narrative: the result can be reproduced.' },
        { titulo: 'New sources', texto: 'If EDMO, RSF or V-Dem publish new data, it flags it for a person to review; it never adds it on its own.' },
        { titulo: 'Double review', texto: 'A script checks countries, ranges and links, and another independent agent approves or rejects the changes.' },
        { titulo: 'Publishing', texto: 'Only if both reviews approve. Otherwise nothing is published that day.' },
      ],
    },
    resultados: {
      conclusiones: [
        'An exposure index for 177 countries, with a file, an uncertainty margin and its evolution since 2000.',
        'Seven fact-checked narratives, with how much each country’s media cover them.',
        'The methodology, weights and limits are explained on the site itself.',
        'AI does not decide what a hoax is: human experts and fact-checkers do.',
        'Everything can be traced back to its source, and errors can be reported on GitHub.',
      ],
      limites: [
        'Covering is not spreading: GDELT measures what the media talk about, not what circulates among people.',
        'WhatsApp, Telegram and TikTok videos are outside the public data.',
        'V-Dem relies on expert ratings and may carry cultural biases.',
      ],
    },
    alt: {
      mundo: 'Disinformation observatory: world map in indigo tones with the exposure index and the country ranking',
      ficha: 'Disinformation observatory: Georgia’s file, with its score of 88 and the breakdown by factor',
      segunda: 'Disinformation observatory: narratives tab with immigration coverage by country',
      ia: 'Disinformation observatory: “How the AI works” tab',
      metodo: 'Disinformation observatory: methodology, with the definition of disinformation',
      movil: 'Disinformation observatory on a phone: the world map',
    },
  },
}
