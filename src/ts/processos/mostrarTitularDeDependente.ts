import Processo from "../abstracoes/processo";
import Armazem from "../dominio/armazem";
import ImpressaorCliente from "../impressores/impressorCliente";

export default class MostrarTitularDeDependente extends Processo {
    processar(): void {
        const armazem = Armazem.InstanciaUnica
        const dependentes = armazem.Clientes.filter(c => c.Titular !== undefined)
        if (dependentes.length === 0) {
            console.log('Não há dependentes cadastrados.')
            return
        }
        console.clear()
        console.log('Selecione o dependente:')
        dependentes.forEach((c, i) => console.log(`${i} - ${c.Nome}`))
        const indice = this.entrada.receberNumero('Índice do dependente')
        const dependente = dependentes[indice]
        if (!dependente) { console.log('Índice inválido.'); return }
        const titular = dependente.Titular
        if (!titular) { console.log('Dependente sem titular associado.'); return }
        const impressor = new ImpressaorCliente(titular)
        console.log('Titular do dependente selecionado:')
        console.log(impressor.imprimir())
    }
}
