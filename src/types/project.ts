export type Project = {
  title: string;
  description: string;
  tags: string[];
  type: "physical" | "digital";
  images?: string[];
  videos?: string[];
  github?: string | null;
  live?: string | null;
  gradient: string;
};
