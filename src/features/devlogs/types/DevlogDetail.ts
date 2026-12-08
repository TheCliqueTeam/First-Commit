export type DevlogDetailSection = {
  heading?: string;
  paragraphs: string[];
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
  };
  introduction: string[];
  sections: DevlogDetailSection[];
};
