import Processo from "../abstracoes/processo"
import { TipoDocumento } from "../enumeracoes/TipoDocumento"
import Cliente from "../modelos/cliente"
import Documento from "../modelos/documento"

export default class CadastroCpf extends Processo {
    constructor(private cliente: Cliente) { super() }
    processar(): void {
        const numero = this.entrada.receberTexto('Número do CPF?')
        const doc = new Documento(numero, TipoDocumento.CPF, new Date())
        this.cliente.Documentos.push(doc)
        console.log('CPF cadastrado.')
    }
}
