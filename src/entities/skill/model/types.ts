/** 1 = ouvi falar … 5 = fluente */
export type SkillLevel = 1 | 2 | 3 | 4 | 5

export interface Skill {
  /** Competência em alto nível, independente de ferramenta específica. */
  name: string
  level: SkillLevel
  /** Ferramentas usadas como evidência da competência (opcional, exibidas em segundo plano). */
  tools?: string
}

export interface SkillGroup {
  title: string
  skills: Skill[]
}
