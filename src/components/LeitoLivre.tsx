import { useId } from 'react';
import { useApp } from '../state/store';

/**
 * Campo de leito em texto livre (decidido em 22/12/2026).
 *
 * A pessoa digita o leito como ele é chamado no plantão ("A", "12", "Extra 1",
 * "Corredor"). Se já existe na sessão, a paciente vai para ele; se não existe,
 * ele nasce na hora. Não há leito fixo para liberar antes de admitir.
 *
 * As sugestões vêm dos leitos que a sessão já usou. Se o nome digitado já tem
 * outra paciente, o campo avisa, mas não impede: quem está no plantão sabe se
 * é erro de digitação ou leito compartilhado.
 */
/** Aviso para mostrar embaixo do campo (não impede salvar). */
export function useAvisoLeito(valor: string, pacienteId?: string): string | undefined {
  const { estado, sessaoAtiva } = useApp();
  const digitado = valor.trim().toLowerCase();
  if (!digitado) return 'Digite o leito. Se ainda não existir nesta sessão, ele é criado.';
  const existente = estado.leitos.find(
    (l) => l.sessaoId === sessaoAtiva.id && l.ativo && l.nome.trim().toLowerCase() === digitado
  );
  if (!existente) return '＋ Leito novo nesta sessão: será criado ao salvar.';
  const outra = estado.pacientes.find(
    (p) => !p.arquivada && p.leitoId === existente.id && p.id !== pacienteId
  );
  return outra ? `◐ Já está com ${outra.nome}. As duas ficarão no mesmo leito.` : undefined;
}

export function LeitoLivre({
  valor,
  onChange,
  rotuloAcessivel = 'Leito',
  id,
}: {
  valor: string;
  onChange(nome: string): void;
  rotuloAcessivel?: string;
  id?: string;
}) {
  const { estado, sessaoAtiva } = useApp();
  const lista = useId();
  const daSessao = estado.leitos
    .filter((l) => l.sessaoId === sessaoAtiva.id && l.ativo)
    .sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR', { numeric: true }));
  return (
    <>
      <input
        id={id}
        value={valor}
        onChange={(e) => onChange(e.target.value)}
        list={lista}
        aria-label={rotuloAcessivel}
        placeholder="Ex.: A, 12, Extra 1"
        autoComplete="off"
      />
      <datalist id={lista}>
        {daSessao.map((l) => (
          <option key={l.id} value={l.nome} />
        ))}
      </datalist>
    </>
  );
}
