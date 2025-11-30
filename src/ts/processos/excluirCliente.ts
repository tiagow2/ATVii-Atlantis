import Processo from "../abstracoes/processo";
import Armazem from "../dominio/armazem";

export default class ExcluirCliente extends Processo {
    processar(): void {
        const armazem = Armazem.InstanciaUnica
        if (armazem.Clientes.length === 0) { console.log('Sem clientes.'); return }
        console.log('Clientes:')
        armazem.Clientes.forEach((c,i)=> console.log(`${i} - ${c.Nome} ${c.Titular===undefined? '(Titular)':''}`))
        const indice = this.entrada.receberNumero('Índice do cliente para excluir')
        const cliente = armazem.Clientes[indice]
        if (!cliente) { console.log('Índice inválido'); return }
        if (cliente.Titular === undefined) {
            const dependentes = [...cliente.Dependentes]
            dependentes.forEach(dep => {
                const idxDep = armazem.Clientes.findIndex(c => c === dep)
                if (idxDep >= 0) armazem.Clientes.splice(idxDep,1)
            })
            armazem.Clientes.splice(indice,1)
            console.log(`Titular e ${dependentes.length} dependente(s) removidos.`)
        } else {
            const titular = cliente.Titular
            const idxDep = titular.Dependentes.indexOf(cliente)
            if (idxDep >= 0) titular.Dependentes.splice(idxDep,1)
            armazem.Clientes.splice(indice,1)
            console.log('Dependente removido.')
        }
    }
}
