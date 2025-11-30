import Processo from "../abstracoes/processo";
import Armazem from "../dominio/armazem";
import Telefone from "../modelos/telefone";

export default class EditarCliente extends Processo {
    processar(): void {
        const armazem = Armazem.InstanciaUnica
        if (armazem.Clientes.length === 0) { console.log('Sem clientes.'); return }
        console.log('Clientes:')
        armazem.Clientes.forEach((c,i)=> console.log(`${i} - ${c.Nome}`))
        const indice = this.entrada.receberNumero('Índice do cliente para editar')
        const cliente = armazem.Clientes[indice]
        if (!cliente) { console.log('Índice inválido'); return }
        console.log('1 - Alterar nome | 2 - Adicionar telefone | 3 - Remover telefone')
        const op = this.entrada.receberNumero('Opção?')
        switch(op){
            case 1:
                const novoNome = this.entrada.receberTexto('Novo nome:')
                ;(cliente as any).nome = novoNome
                console.log('Nome atualizado.')
                break
            case 2:
                const ddd = this.entrada.receberTexto('DDD:')
                const numero = this.entrada.receberTexto('Número:')
                cliente.adicionarTelefone(new Telefone(ddd, numero))
                console.log('Telefone adicionado.')
                break
            case 3:
                cliente.Telefones.forEach((t,i)=> console.log(`${i} - (${t.Ddd}) ${t.Numero}`))
                const indTel = this.entrada.receberNumero('Índice do telefone para remover')
                cliente.removerTelefone(indTel)
                console.log('Remoção tentativa executada.')
                break
            default:
                console.log('Opção inválida.')
        }
    }
}
