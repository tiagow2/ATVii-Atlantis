import Processo from "../abstracoes/processo";
import Armazem from "../dominio/armazem";
import ImpressaorCliente from "../impressores/impressorCliente";
import Impressor from "../interfaces/impressor";

export default class ListagemDependentesDeTitular extends Processo {
    private impressor!: Impressor
    processar(): void {
        const armazem = Armazem.InstanciaUnica
        if (armazem.Clientes.length === 0) {
            console.log('Sem clientes cadastrados.')
            return
        }
        console.clear()
        console.log('Selecione o titular:')
        armazem.Clientes.forEach((c, i) => { if (c.Titular === undefined) console.log(`${i} - ${c.Nome}`) })
        const indice = this.entrada.receberNumero('Índice do titular')
        const titular = armazem.Clientes[indice]
        if (!titular || titular.Titular !== undefined) {
            console.log('Índice inválido ou não é titular.')
            return
        }
        if (titular.Dependentes.length === 0) {
            console.log('Este titular não possui dependentes.')
            return
        }
        console.log(`Dependentes de ${titular.Nome}:`)
        titular.Dependentes.forEach(dep => {
            this.impressor = new ImpressaorCliente(dep)
            console.log(this.impressor.imprimir())
        })
    }
}
