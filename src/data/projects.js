import generatedProjects from "./generated-projects.json";

const publicAsset = (src) => `${import.meta.env.BASE_URL}${src.replace(/^\//, "")}`;

export const projects = generatedProjects.map((project) => ({
  ...project,
  cover: publicAsset(project.cover),
  homeCover: publicAsset(project.homeCover || project.cover),
  images: project.images.map((image) => ({ ...image, src: publicAsset(image.src) })),
  summary: `${project.type} explored through complete renderings, plans, sections and analytical drawings.`,
}));

export const categories = [
  "All",
  "Architecture",
  "Urban Design",
  "Research",
  "Visualization",
  "Mobility",
  "Cultural Tourism",
];

export const getProject = (id) => projects.find((project) => project.id === id);

export const researchTopics = [
  ["01", "Architectural Design", "建筑设计", ["Architecture"]],
  ["02", "Urban Design", "城市设计", ["Urban Design"]],
  ["03", "Spatial Systems", "空间系统", ["Research"]],
  ["04", "Mobility & Flow", "交通与流线", ["Mobility"]],
  ["05", "Visualization", "建筑可视化", ["Visualization"]],
  ["06", "Cultural Interface", "文化与场所界面", ["Cultural Tourism"]],
].map(([number, title, titleCn, tags]) => ({
  number,
  title,
  titleCn,
  projects: projects.filter((project) => tags.some((tag) => project.tags.includes(tag))),
}));
