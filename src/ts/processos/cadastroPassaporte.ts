import Processo from "../abstracoes/processo"
import { TipoDocumento } from "../enumeracoes/TipoDocumento"
import Cliente from "../modelos/cliente"
import Documento from "../modelos/documento"

export default class CadastroPassaporte extends Processo {
    constructor(private cliente: Cliente) { super() }
    processar(): void {
        const numero = this.entrada.receberTexto('Número do passaporte?')
        const dataExpedicao = this.entrada.receberData('Data de expedição do passaporte')
        const passaporte = new Documento(numero, TipoDocumento.Passaporte, dataExpedicao)
        this.cliente.Documentos.push(passaporte)
        console.log('Passaporte cadastrado.')
    }
}
