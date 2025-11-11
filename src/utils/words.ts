export type Challenge = {
  id: number
  word: string
  tip: string
}

export const WORDS: Challenge[] = [
  { id: 1, word: "CSS", tip: "Linguagem de estilos" },
  { id: 2, word: "REACT", tip: "Biblioteca para criar interfaces Web" },
  { id: 3, word: "HTML", tip: "Linguagem de marcação" },
  {
    id: 4,
    word: "Javascript",
    tip: "Uma das linguagens de programação mais utilizadas no mundo",
  },
  { id: 5, word: "Typescript", tip: "Para adicionar tipagem no Javascript" },
  { id: 6, word: "NODE", tip: "Ambiente de execução Javascript no servidor" },
  { id: 7, word: "ANGULAR", tip: "Framework para criar aplicações web" },
  { id: 8, word: "VUE", tip: "Framework progressivo para interfaces web" },
  { id: 10, word: "GIT", tip: "Sistema de controle de versão" },
  { id: 11, word: "DOCKER", tip: "Plataforma de conteinerização de aplicações" },
  { id: 12, word: "SPRING", tip: "Framework Java para aplicações web e APIs" },
  { id: 13, word: "JAVA", tip: "Linguagem de programação orientada a objetos" },
  { id: 14, word: "PYTHON", tip: "Linguagem de programação fácil e versátil" },
  { id: 15, word: "SQL", tip: "Linguagem para gerenciar bancos de dados" }
]
