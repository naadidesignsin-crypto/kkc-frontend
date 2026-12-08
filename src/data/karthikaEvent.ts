import seoFacts from './seoEvents.json';
import margashiraPoster from '../assets/events/margashira-lakshmi-narayana-2026.jpg';

// Venues of the completed Karthika Masam 2026 programme (still used by its archived /events pages).
export const karthikaVenues = seoFacts.venues;

// Current programme: Margashirsha Masam 2026 – Sri Lakshmi Narayana Aradhana.
// (Export names are kept from the Karthika programme so existing components and links keep working.)
export const karthikaEvent = {
  id: 'margashira-2026',
  title: 'Margashirsha Masam 2026',
  teluguTitle: 'మార్గశీర్ష మాసం · శ్రీ లక్ష్మీనారాయణ ఆరాధన',
  subtitle: 'Sri Lakshmi Narayana Aradhana · Purusha Suktam, Sri Suktam & Srinivasa Vidya Parayanam',
  description: 'This Margashirsha Masam, KKC offers Purusha Suktam, Sri Suktam and Srinivasa Vidya parayanams for the grace of Sri Lakshmi Narayana — for the removal of difficulties and for all auspiciousness. A great opportunity for all devotees.',
  date: 'Margashirsha Masam 2026',
  time: '',
  venue: '',
};

// Programme status follows Margashirsha Masam dates in India, independent of visitor timezone.
export function getKarthikaStatus(now = new Date()): 'Upcoming' | 'Ongoing' | 'Completed' {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(now);
  const part = (type: string) => parts.find(value => value.type === type)?.value;
  const date = part('year') + '-' + part('month') + '-' + part('day');
  return date < '2026-12-09' ? 'Upcoming' : date <= '2027-01-08' ? 'Ongoing' : 'Completed';
}

// Organiser-supplied Telugu copy (exact wording).
export const margashiraContent = {
  sankalpa: 'ఈ మార్గశీర్ష మాసంలో లక్ష్మీనారాయణ ప్రీత్యర్థం పురుష సూక్తం, శ్రీ సూక్తం, శ్రీనివాస విద్య పారాయణాలతో సమస్త కష్టాలు తొలగి సకల శుభాలు కలుగుటకై దైవానుగ్రహం చేత ఈ సంకల్పము జరిగినది',
  lead: 'ఈ ఆరాధన ద్వారా లౌకిక భోగాలు పొందటమే కాకుండా విష్ణు సహస్ర నామములో చెప్పినట్టు -',
  sloka: ['ధర్మార్థీ ప్రాప్నుయాద్ధర్మం అర్థార్థీ చార్థమాప్నుయాత్ ।', 'కామానవాప్నుయాత్కామీ ప్రజార్థీ ప్రాప్నుయాత్ప్రజామ్ ॥'],
  benefits: ['ధర్మాన్ని ఆచరింగలిగే సద్బుద్ధి', 'ధనాన్ని ఆశించే వారికి వారివారి కర్మాను సారంగా ధన ప్రాప్తి', 'లక్ష్మీనారాయణల అనుగ్రహం చేత సత్సంతాన ప్రాప్తి', 'సకల అభీష్టాలు నెరవేరుటకై'],
  closing: 'భక్తులందరికి గొప్ప అవకాశం',
  parayanams: ['పురుష సూక్తం', 'శ్రీ సూక్తం', 'శ్రీనివాస విద్య'],
  phone: '+91 63020 38162',
};

export const karthikaPosters = [
  {
    id: 'main', title: 'Margashirsha Masam 2026', teluguTitle: 'మార్గశీర్ష మాసం',
    image: margashiraPoster, timing: 'శ్రీ లక్ష్మీనారాయణ ఆరాధన · KKC', dates: [] as string[],
    alt: 'KKC Margashirsha Masam 2026 poster: Sri Lakshmi Narayana Aradhana with Purusha Suktam, Sri Suktam and Srinivasa Vidya parayanams. The complete Telugu text is typeset on screen.',
  },
];
