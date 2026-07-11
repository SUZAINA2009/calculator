import SkillPill from './SkillPill'

function SkillList({ skills }) {
    return (
        <ul>
        {skills.map((skill, i) =>
        <SkillList key={i} name={skill} />
        )}    
            </ul>
    );
}

export default SkillList;