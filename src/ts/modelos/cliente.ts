import Documento from "./documento"
import Endereco from "./endereco"
import Telefone from "./telefone"

export default class Cliente {
    private nome: string
    private nomeSocial: string
    private dataNascimento: Date
    private dataCadastro: Date
    private telefones: Telefone[] = []
    private endereco!: Endereco
    private documentos: Documento[] = []
    private dependentes: Cliente[] = []
    private titular!: Cliente

    constructor(nome: string, nomeSocial: string, dataNascimento: Date) {
        this.nome = nome
        this.nomeSocial = nomeSocial
        this.dataNascimento = dataNascimento
        this.dataCadastro = new Date()
    }

    public get Nome() { return this.nome }
    public get NomeSocial() { return this.nomeSocial }
    public get DataNascimento() { return this.dataNascimento }
    public get DataCadastro() { return this.dataCadastro }
    public get Telefones() { return this.telefones }
    public get Endereco() { return this.endereco }
    public get Documentos() { return this.documentos }
    public get Dependentes() { return this.dependentes }
    public get Titular() { return this.titular }

    public set Endereco(endereco: Endereco) { this.endereco = endereco }

    public adicionarTelefone(telefone: Telefone) { this.telefones.push(telefone) }
    public removerTelefone(indice: number) {
        if (indice >= 0 && indice < this.telefones.length) this.telefones.splice(indice, 1)
    }
    public adicionarDocumento(documento: Documento) { this.documentos.push(documento) }
    public adicionarDependente(dep: Cliente) {
        this.dependentes.push(dep)
        dep.titular = this
    }

    public criarDependenteComClones(nome: string, nomeSocial: string, dataNascimento: Date): Cliente {
        const dep = new Cliente(nome, nomeSocial, dataNascimento)
        if (this.endereco) {
            const enderecoClonado = this.endereco.clonar() as Endereco
            dep.Endereco = enderecoClonado
        }
        if (this.telefones.length) {
            this.telefones.forEach(t => dep.adicionarTelefone(t.clonar()))
        }
        this.adicionarDependente(dep)
        return dep
    }
}