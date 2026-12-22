import type { EntryLink, MarginBlock, SpecRow } from '#shared/types/content'
import type { SchemaNode } from '~/utils/schema'
import { mailAbout } from './contact'

export const RESEARCH_MARGIN: MarginBlock[] = [
  { key: 'Count', html: '2 manuscripts<br/><em>1 published · 1 drafting</em>' },
  { key: 'Period', html: '2022 — present' },
  { key: 'Domains', html: 'Computer vision<br/>IoT / embedded systems<br/>Agriculture' },
  { key: 'See also', cls: 'see-also', html: '<a href="/education/">§ 07 Education</a><br/><a href="/about/">§ 02 About</a>' },
  { key: 'Contact', contact: true },
]

export interface Paper {
  id: string
  num: string
  status: { label: string; cls: 'pub' | 'draft' }
  title: string
  /** Co-authors after "H. Ahmed", inline text. */
  authors: string
  venueAccent: string
  venue: string
  /** Draft-status callout, inline HTML after the tag. */
  draftNote?: string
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
    abstract: 'Plant disease identification at the leaf stage is a well-bounded problem with outsized consequences for smallholder agriculture. We train a convolutional neural network on the <em>PlantVillage</em> dataset — <span class="accent">55,306 images across 39 classes</span> — using a custom architecture in Keras, augmented with standard geometric transforms. The resulting model reaches 98.7% validation accuracy after 40 epochs, with the confusion matrix concentrated along the diagonal and remaining errors clustered around visually proximate classes. We document the full pipeline — preprocessing, augmentation strategy, architecture, and hyperparameters — so that the work is reproducible on a commodity GPU.',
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
    status: { label: 'Drafting · Unpublished', cls: 'draft' },
    title: 'Design and implementation of a smart soil-quality monitoring system for agricultural fields, using IoT.',
    authors: ' · collaborators to be confirmed at submission',
    venueAccent: 'Manuscript',
    venue: ' · target venue TBD · Bangladesh, 2022 — drafting',
    draftNote: '<em>Working system, unpublished manuscript.</em> The hardware is built and the dataset collected; the paper itself is waiting for a month of writing time. Target: submit to an IoT or smart-agriculture conference once the write-up is complete.',
    abstract: 'Soil is the most consequential variable in small-scale cultivation, and the one smallholder farmers have the least instrumentation for. We describe an <em>IoT-based soil-quality measurement and smart-agriculture analysis system</em> that samples soil parameters — <span class="accent">temperature, humidity, moisture, nitrogen, and rainfall</span> — through a cluster of low-cost sensors wired to an Arduino Nano and a Node MCU ESP8266, with data relayed upstream for analysis. The system provides an instant read of soil-element values to support the central decision in cultivation: whether a given parcel is eligible for a given crop this season. A smart monitoring system can produce that read; the instrument array here demonstrates it using a DHT11 sensor, a YL-69 soil-moisture probe, a 5V relay, and a rainfall-humidity sensor. Collected datasets are used to analyse soil fertility, surface crop weaknesses, and recommend which plants suit a given soil type. The contribution is the <em>parameter set</em> chosen for multi-sensor analysis and the practical arrangement that makes it deployable in the field.',
    keywords: ['Cultivation', 'Soil Quality', 'Temp · Humidity', 'IoT', 'Nitrogen Detection'],
    methodTitle: 'Apparatus',
    method: [
      { dt: 'MCU', dd: 'Arduino Nano<br/>Node MCU ESP8266' },
      { dt: 'Sensors', dd: 'DHT11 · temp + humidity<br/>YL-69 · soil moisture<br/>Rainfall / humidity probe<br/>Nitrogen sensor' },
      { dt: 'Relay', dd: '5V relay module' },
      { dt: 'Measured', dd: 'Temperature · Humidity<br/>Soil moisture · Nitrogen<br/>Rainfall' },
      { dt: 'Output', dd: 'Crop-suitability decision<br/><span class="muted">per-parcel, per-season</span>' },
      { dt: 'Status', dd: '<span class="accent">Built · collecting data</span>' },
    ],
    actions: [
      { label: 'Read paper (PDF)' },
      { label: 'DOI' },
      { label: 'Request early draft', href: mailAbout('Early draft: IoT soil-quality monitoring') },
    ],
  },
]

/** schema.org entry for the published paper (04.1). The draft is left out until it is published. */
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
