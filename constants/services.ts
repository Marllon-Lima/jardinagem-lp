// Caminho: constants/services.ts

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string; // Aqui usaremos o nome da classe do Bootstrap Icons (ex: bi-tree)
}

export const SERVICES: Service[] = [
  {
    id: 1,
    title: "Paisagismo",
    description: "Projetos personalizados para transformar seu quintal ou área externa em um refúgio natural.",
    icon: "bi-tree"
  },
  {
    id: 2,
    title: "Manutenção Geral",
    description: "Corte de grama, poda de árvores e arbustos, e limpeza completa para manter seu jardim impecável.",
    icon: "bi-scissors"
  },
  {
    id: 3,
    title: "Recuperação de Solo",
    description: "Adubação técnica, controle de pragas e revitalização para plantas mais fortes e saudáveis.",
    icon: "bi-flower1"
  }
];