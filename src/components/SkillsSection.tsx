import { portfolio } from '../data/portfolio'

const skills = portfolio.skills.flatMap((group) => group.items)

export function SkillsSection() {
    return (
        <section aria-label="Skills" className="mt-6">
            <p>What I work with</p>
            <ul className="flex flex-wrap gap-2 mt-3">
                {skills.map((skill) => (
                    <li
                        key={skill}
                        className="whitespace-nowrap border border-muted-foreground px-3 py-1 font-body text-label font-thin tracking-normal text-foreground uppercase"
                    >
                        {skill}
                    </li>
                ))}
            </ul>
        </section>
    )
}
