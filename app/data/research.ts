import type { EntryLink, MarginBlock, SpecRow } from '#shared/types/content'
import type { SchemaNode } from '~/utils/schema'
import { mailAbout } from './contact'

export const RESEARCH_MARGIN: MarginBlock[] = [
  { key: 'Count', html: '2 papers<br/><em>1 published · 1 under review</em>' },
  { key: 'Period', html: '2022 — present' },
  { key: 'Domains', html: 'Computer vision<br/>IoT / embedded systems<br/>Agriculture' },
  { key: 'See also', cls: 'see-also', html: '<a href="/education/">§ 07 Education</a><br/><a href="/about/">§ 02 About</a>' },
  { key: 'Contact', contact: true },
]

export interface Paper {
  id: string
  num: string
  status: { label: string; cls: 'pub' | 'review' }
  title: string
  /** Co-authors after "H. Ahmed", inline text. */
  authors: string
  venueAccent: string
  venue: string
  /** Status callout for a paper that is not out yet, inline HTML after the tag. */
  statusNote?: string
  abstract: string
  keywords: string[]
  methodTitle: string
  method: SpecRow[]
  actions: EntryLink[]
}

export const PAPERS: Paper[] = [
  {
    id: 'p-04-1',
    num: '04.1',
    status: { label: 'Published · Dec 2022', cls: 'pub' },
    title: 'Detection and classification of plant diseases in leaves through machine learning.',
    authors: ' · M. A. Hossain · I. Hossain · S. S. Akhi · I. J. Lima',
    venueAccent: 'IJEECS',
    venue: ' · Indonesian Journal of Electrical Engineering and Computer Science · Vol. 28, No. 3 · pp. 1676–1683 · December 2022',
    abstract: 'We train a convolutional neural network to recognise plant diseases from photos of leaves, using the <em>PlantVillage</em> dataset (<span class="accent">55,306 images across 39 classes</span>) and a custom architecture in Keras. The resulting model reaches 98.7% validation accuracy after 40 epochs, and most remaining errors are between diseases that look alike. We document preprocessing, augmentation, architecture and hyperparameters so the work can be reproduced on a commodity GPU.',
    keywords: ['CNN', 'Plant Disease', 'PlantVillage', 'Keras · TensorFlow', 'Classification', 'Agriculture'],
    methodTitle: 'Methodology',
    method: [
      { dt: 'Model', dd: 'CNN · custom architecture' },
      { dt: 'Framework', dd: 'Keras on TensorFlow' },
      { dt: 'Dataset', dd: 'PlantVillage<br/><span class="muted">55,306 images · 39 classes</span>' },
      { dt: 'Augmentation', dd: 'ImageDataGenerator<br/><span class="muted">rotation, shear, zoom, h-flip</span>' },
      { dt: 'Optimizer', dd: 'Adam · lr=1e-4' },
      { dt: 'Epochs', dd: '40' },
      { dt: 'Result', dd: '<span class="accent">98.7% val. accuracy</span>' },
    ],
    actions: [
      { label: 'Read paper (PDF)', href: 'https://ijeecs.iaescore.com/index.php/IJEECS/article/view/27561/17077' },
      { label: 'DOI · IJEECS', href: 'https://doi.org/10.11591/ijeecs.v28.i3.pp1676-1683' },
    ],
  },
  {
    id: 'p-04-2',
    num: '04.2',
    status: { label: 'Under review', cls: 'review' },
    title: 'Design and implementation of a smart soil-quality monitoring system for agricultural fields, using IoT.',
    authors: ' · and co-authors',
    venueAccent: 'Manuscript',
    venue: ' · submitted to a journal',
    statusNote: 'The system is built, the data is collected, and the paper is under review at a journal.',
    abstract: 'Smallholder farmers rarely have instruments for measuring their soil. We built a low-cost sensor system on an Arduino Nano and a Node MCU ESP8266 that samples <span class="accent">temperature, humidity, moisture, nitrogen and rainfall</span> in the field and sends the readings on for analysis. The collected data is used to judge soil fertility and to recommend which crops suit a given parcel this season.',
    keywords: ['Cultivation', 'Soil Quality', 'Temp · Humidity', 'IoT', 'Nitrogen Detection'],
    methodTitle: 'Apparatus',
    method: [
      { dt: 'MCU', dd: 'Arduino Nano<br/>Node MCU ESP8266' },
      { dt: 'Sensors', dd: 'DHT11 · temp + humidity<br/>YL-69 · soil moisture<br/>Rainfall / humidity probe<br/>Nitrogen sensor' },
      { dt: 'Relay', dd: '5V relay module' },
      { dt: 'Measured', dd: 'Temperature · Humidity<br/>Soil moisture · Nitrogen<br/>Rainfall' },
      { dt: 'Output', dd: 'Crop-suitability decision<br/><span class="muted">per-parcel, per-season</span>' },
      { dt: 'Status', dd: '<span class="accent">Built · data collected</span>' },
    ],
    actions: [
      { label: 'Ask about this paper', href: mailAbout('Paper: IoT soil-quality monitoring') },
    ],
  },
]

/** schema.org entry for the published paper (04.1). The paper under review is left out until it is published. */
export const publishedPaperSchema = (site: string): SchemaNode[] => [{
  '@type': 'ScholarlyArticle',
  '@id': `${site}/research/#p-04-1`,
  'headline': 'Detection and classification of plant diseases in leaves through machine learning',
  'author': [
    { '@id': `${site}/#person` },
    ...['M. A. Hossain', 'I. Hossain', 'S. S. Akhi', 'I. J. Lima'].map(name => ({ '@type': 'Person', name })),
  ],
  'datePublished': '2022-12',
  'pageStart': '1676',
  'pageEnd': '1683',
  'inLanguage': 'en',
  'identifier': { '@type': 'PropertyValue', 'propertyID': 'DOI', 'value': '10.11591/ijeecs.v28.i3.pp1676-1683' },
  'sameAs': 'https://doi.org/10.11591/ijeecs.v28.i3.pp1676-1683',
  'isPartOf': {
    '@type': 'PublicationIssue',
    'issueNumber': '3',
    'isPartOf': {
      '@type': 'PublicationVolume',
      'volumeNumber': '28',
      'isPartOf': { '@type': 'Periodical', 'name': 'Indonesian Journal of Electrical Engineering and Computer Science' },
    },
  },
  'mainEntityOfPage': { '@id': `${site}/research/#webpage` },
}]
