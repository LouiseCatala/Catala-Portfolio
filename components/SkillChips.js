import SkillIcon from "./SkillIcon"

export function SkillChip({ name, className = "" }) {
  return <li className={className}><SkillIcon name={name} /><span>{name}</span></li>
}

export default function SkillList({ items }) {
  return <ul className="skill-chips">{items.map(name => <SkillChip key={name} name={name} />)}</ul>
}
