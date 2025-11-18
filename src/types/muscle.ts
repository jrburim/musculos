export interface Muscle {
  nome: string;
  localizacao: string[];
  funcoes: string[];
  obs: string;
  exercicio_ativo: string;
  exercicio_passivo: string;
}

export interface MusculosData {
  musculos: Muscle[];
}

export type TabType = 'sorteio' | 'lista';

export interface ToastState {
  message: string;
  visible: boolean;
}
