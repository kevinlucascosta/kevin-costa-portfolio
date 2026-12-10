export type Project = {
  nome: string
  descrição: string
  tecnologias: string[]
  imagemDeDemonstração: string
  linkDoRepositório: string
  linkDaAplicação?: string
}

export const projects: Project[] = []
