// Free stotram PDFs served from /public/stotras. Add a new entry here to show another card.
export type Stotram = {
  id: string;
  title: string;
  englishTitle: string;
  description: string;
  pdf: string;
  pages: number;
};

export const stotras: Stotram[] = [
  {
    id: 'sri-mahalakshmi-ashtakam',
    title: 'శ్రీ మహాలక్ష్మీ అష్టకం',
    englishTitle: 'Sri Mahalakshmi Ashtakam',
    description: 'ఇంద్రకృతం • మార్గశిర గురువారం నుండి రోజుకు 3 సార్లు • 8 శ్లోకాలు + ఫలశ్రుతి',
    pdf: '/stotras/sri-mahalakshmi-ashtakam.pdf',
    pages: 2,
  },
  {
    id: 'sri-lakshmi-ashtottara-shatanama-stotram',
    title: 'శ్రీ లక్ష్మీ అష్టోత్తర శతనామ స్తోత్రం',
    englishTitle: 'Sri Lakshmi Ashtottara Shatanama Stotram',
    description: 'శ్రీ మహాలక్ష్మీ అనుగ్రహం కోసం నిత్య పారాయణ • 14 శ్లోకాలు',
    pdf: '/stotras/sri-lakshmi-ashtottara-shatanama-stotram.pdf',
    pages: 2,
  },
  {
    id: 'sri-subrahmanya-ashtottara-shatanamavali',
    title: 'శ్రీ సుబ్రహ్మణ్య అష్టోత్తర శతనామావళిః',
    englishTitle: 'Sri Subrahmanya Ashtottara Shatanamavali',
    description: 'శ్రీ సుబ్రహ్మణ్య స్వామి అనుగ్రహం కోసం • 108 నామాలు',
    pdf: '/stotras/sri-subrahmanya-ashtottara-shatanamavali.pdf',
    pages: 3,
  },
  {
    id: 'keshava-chaturvimsati-namalu',
    title: 'శ్రీ కేశవాది 24 నామాలు',
    englishTitle: 'Sri Keshavadi 24 Namalu (24 Govinda Namalu)',
    description: 'చతుర్వింశతి నామాలు • మార్గశిర మాసంలో రోజుకు 50 సార్లు జపం',
    pdf: '/stotras/keshava-chaturvimsati-namalu.pdf',
    pages: 1,
  },
  {
    id: 'sri-govinda-namalu',
    title: 'శ్రీ గోవింద నామాలు',
    englishTitle: 'Sri Govinda Namalu',
    description: 'శ్రీ వేంకటేశ్వర స్వామి అనుగ్రహం కోసం • 27 నామ శ్లోకాలు',
    pdf: '/stotras/sri-govinda-namalu.pdf',
    pages: 3,
  },
];
