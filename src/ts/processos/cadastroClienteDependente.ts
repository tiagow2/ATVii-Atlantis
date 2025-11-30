import Processo from "../abstracoes/processo";
import Armazem from "../dominio/armazem";
import Cliente from "../modelos/cliente";

export default class CadastroClienteDependente extends Processo {
    processar(): void {
        console.log('Cadastro de dependente iniciado...')
        const armazem = Armazem.InstanciaUnica
        if (armazem.Clientes.length === 0) {
            console.log('Não há titulares cadastrados. Cadastre um titular primeiro.')
            return
        }
        console.log('Titulares disponíveis:')
        armazem.Clientes.forEach((c, i) => {
            if (c.Titular === undefined) {
                console.log(`${i} - ${c.Nome}`)
            }
        })
        const indiceTitular = this.entrada.receberNumero('Informe o índice do titular')
        const titular = armazem.Clientes[indiceTitular]
        if (!titular || titular.Titular !== undefined) {
            console.log('Índice inválido ou cliente selecionado não é titular.')
            return
        }
        const nome = this.entrada.receberTexto('Nome do dependente?')
        const nomeSocial = this.entrada.receberTexto('Nome social do dependente?')
        const dataNascimento = this.entrada.receberData('Data de nascimento do dependente')

        const dependente = titular.criarDependenteComClones(nome, nomeSocial, dataNascimento)
        armazem.Clientes.push(dependente)
        console.log(`Dependente '${dependente.Nome}' cadastrado para titular '${titular.Nome}'.`)
    }
}
