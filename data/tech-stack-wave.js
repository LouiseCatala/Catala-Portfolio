import { capabilities, projects, stackGroups, tech, tools } from "@/data/content"
import { engineeringToolkit, skillCategories } from "@/data/skills"

const excludedServiceTags = new Set(["Communication", "Teamwork", "Delivery Support"])

export const techStackWaveItems = [...new Set([
  ...engineeringToolkit,
  ...tech,
  ...tools,
  ...stackGroups.flatMap(group => group.items),
  ...skillCategories.flatMap(category => [
    ...category.featured,
    ...category.groups.flatMap(group => group.items),
  ]),
  ...capabilities.flatMap(capability => capability.tags),
  ...projects.flatMap(project => project.stack || []),
])].filter(name => !excludedServiceTags.has(name))
