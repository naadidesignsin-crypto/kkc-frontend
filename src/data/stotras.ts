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
    id: 'sri-lakshmi-ashtottara-shatanama-stotram',
    title: 'శ్రీ లక్ష్మీ అష్టోత్తర శతనామ స్తోత్రం',
    englishTitle: 'Sri Lakshmi Ashtottara Shatanama Stotram',
    description: 'శ్రీ మహాలక్ష్మీ అనుగ్రహం కోసం నిత్య పారాయణ • 14 శ్లోకాలు',
    pdf: '/stotras/sri-lakshmi-ashtottara-shatanama-stotram.pdf',
    pages: 2,
  },
];
