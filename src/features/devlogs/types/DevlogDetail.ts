export type DevlogDetailSection = {
  heading?: string;
  paragraphs: string[];
  codeBlocks?: {
    language: string;
    code: string;
  }[];
  paragraphsAfterCode?: string[];
  callout?: {
    title: string;
    body: string;
  };
};

export type DevlogDetail = {
  id: number;
  slug: string;
  category: string;
  dateTime: string;
  title: string;
  author: {
    name: string;
    role: string;
    slug: string;
  };
  introduction: string[];
  sections: DevlogDetailSection[];
};
