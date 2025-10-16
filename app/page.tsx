"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { FileText, Download, Plus, Trash2 } from "lucide-react"
import { generateContractPDF } from "@/lib/generate-pdf"

interface ContratoData {
  // Locador
  locadorNome: string
  locadorNacionalidade: string
  locadorEstadoCivil: string
  locadorProfissao: string
  locadorRG: string
  locadorCPF: string

  // Locatário
  locatarioNome: string
  locatarioNacionalidade: string
  locatarioEstadoCivil: string
  locatarioProfissao: string
  locatarioRG: string
  locatarioCPF: string

  // Fiador 1
  fiador1Nome: string
  fiador1Nacionalidade: string
  fiador1EstadoCivil: string
  fiador1Profissao: string
  fiador1RG: string
  fiador1CPF: string
  fiador1Rua: string
  fiador1Numero: string
  fiador1Bairro: string
  fiador1CEP: string
  fiador1Cidade: string
  fiador1Estado: string

  // Fiador 2 (cônjuge)
  fiador2Nome: string
  fiador2Nacionalidade: string
  fiador2EstadoCivil: string
  fiador2Profissao: string
  fiador2RG: string
  fiador2CPF: string

  // Imóvel
  imovelRua: string
  imovelNumero: string
  imovelBairro: string
  imovelCEP: string
  imovelCidade: string
  imovelEstado: string

  // Contrato
  prazoMeses: string
  dataInicio: string
  dataTermino: string
  valorAluguel: string
  valorExtenso: string
  forum: string
  localData: string
  clausulasAdicionais: string[]
}

export default function ContratoLocacaoPage() {
  const [formData, setFormData] = useState<ContratoData>({
    locadorNome: "",
    locadorNacionalidade: "",
    locadorEstadoCivil: "",
    locadorProfissao: "",
    locadorRG: "",
    locadorCPF: "",
    locatarioNome: "",
    locatarioNacionalidade: "",
    locatarioEstadoCivil: "",
    locatarioProfissao: "",
    locatarioRG: "",
    locatarioCPF: "",
    fiador1Nome: "",
    fiador1Nacionalidade: "",
    fiador1EstadoCivil: "",
    fiador1Profissao: "",
    fiador1RG: "",
    fiador1CPF: "",
    fiador1Rua: "",
    fiador1Numero: "",
    fiador1Bairro: "",
    fiador1CEP: "",
    fiador1Cidade: "",
    fiador1Estado: "",
    fiador2Nome: "",
    fiador2Nacionalidade: "",
    fiador2EstadoCivil: "",
    fiador2Profissao: "",
    fiador2RG: "",
    fiador2CPF: "",
    imovelRua: "",
    imovelNumero: "",
    imovelBairro: "",
    imovelCEP: "",
    imovelCidade: "",
    imovelEstado: "",
    prazoMeses: "",
    dataInicio: "",
    dataTermino: "",
    valorAluguel: "",
    valorExtenso: "",
    forum: "",
    localData: "",
    clausulasAdicionais: [],
  })

  const [isGenerating, setIsGenerating] = useState(false)
  const [fieldErrors, setFieldErrors] = useState<Set<keyof ContratoData>>(new Set())

  const handleInputChange = (field: keyof ContratoData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (fieldErrors.has(field)) {
      setFieldErrors((prev) => {
        const newErrors = new Set(prev)
        newErrors.delete(field)
        return newErrors
      })
    }
  }

  const handleAddClausula = () => {
    setFormData((prev) => ({
      ...prev,
      clausulasAdicionais: [...prev.clausulasAdicionais, ""],
    }))
  }

  const handleRemoveClausula = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      clausulasAdicionais: prev.clausulasAdicionais.filter((_, i) => i !== index),
    }))
  }

  const handleUpdateClausula = (index: number, value: string) => {
    setFormData((prev) => ({
      ...prev,
      clausulasAdicionais: prev.clausulasAdicionais.map((clause, i) => (i === index ? value : clause)),
    }))
  }

  const validateForm = (): Set<keyof ContratoData> => {
    const errors = new Set<keyof ContratoData>()

    // Validar Locador
    if (!formData.locadorNome.trim()) errors.add("locadorNome")
    if (!formData.locadorNacionalidade.trim()) errors.add("locadorNacionalidade")
    if (!formData.locadorEstadoCivil.trim()) errors.add("locadorEstadoCivil")
    if (!formData.locadorProfissao.trim()) errors.add("locadorProfissao")
    if (!formData.locadorRG.trim()) errors.add("locadorRG")
    if (!formData.locadorCPF.trim()) errors.add("locadorCPF")

    // Validar Locatário
    if (!formData.locatarioNome.trim()) errors.add("locatarioNome")
    if (!formData.locatarioNacionalidade.trim()) errors.add("locatarioNacionalidade")
    if (!formData.locatarioEstadoCivil.trim()) errors.add("locatarioEstadoCivil")
    if (!formData.locatarioProfissao.trim()) errors.add("locatarioProfissao")
    if (!formData.locatarioRG.trim()) errors.add("locatarioRG")
    if (!formData.locatarioCPF.trim()) errors.add("locatarioCPF")

    // Validar Fiador 1
    if (!formData.fiador1Nome.trim()) errors.add("fiador1Nome")
    if (!formData.fiador1Nacionalidade.trim()) errors.add("fiador1Nacionalidade")
    if (!formData.fiador1EstadoCivil.trim()) errors.add("fiador1EstadoCivil")
    if (!formData.fiador1Profissao.trim()) errors.add("fiador1Profissao")
    if (!formData.fiador1RG.trim()) errors.add("fiador1RG")
    if (!formData.fiador1CPF.trim()) errors.add("fiador1CPF")
    if (!formData.fiador1Rua.trim()) errors.add("fiador1Rua")
    if (!formData.fiador1Numero.trim()) errors.add("fiador1Numero")
    if (!formData.fiador1Bairro.trim()) errors.add("fiador1Bairro")
    if (!formData.fiador1CEP.trim()) errors.add("fiador1CEP")
    if (!formData.fiador1Cidade.trim()) errors.add("fiador1Cidade")
    if (!formData.fiador1Estado.trim()) errors.add("fiador1Estado")

    // Validar Fiador 2
    if (!formData.fiador2Nome.trim()) errors.add("fiador2Nome")
    if (!formData.fiador2Nacionalidade.trim()) errors.add("fiador2Nacionalidade")
    if (!formData.fiador2EstadoCivil.trim()) errors.add("fiador2EstadoCivil")
    if (!formData.fiador2Profissao.trim()) errors.add("fiador2Profissao")
    if (!formData.fiador2RG.trim()) errors.add("fiador2RG")
    if (!formData.fiador2CPF.trim()) errors.add("fiador2CPF")

    // Validar Imóvel
    if (!formData.imovelRua.trim()) errors.add("imovelRua")
    if (!formData.imovelNumero.trim()) errors.add("imovelNumero")
    if (!formData.imovelBairro.trim()) errors.add("imovelBairro")
    if (!formData.imovelCEP.trim()) errors.add("imovelCEP")
    if (!formData.imovelCidade.trim()) errors.add("imovelCidade")
    if (!formData.imovelEstado.trim()) errors.add("imovelEstado")

    // Validar Contrato
    if (!formData.prazoMeses.trim()) errors.add("prazoMeses")
    if (!formData.dataInicio.trim()) errors.add("dataInicio")
    if (!formData.dataTermino.trim()) errors.add("dataTermino")
    if (!formData.valorAluguel.trim()) errors.add("valorAluguel")
    if (!formData.valorExtenso.trim()) errors.add("valorExtenso")
    if (!formData.forum.trim()) errors.add("forum")
    if (!formData.localData.trim()) errors.add("localData")

    return errors
  }

  const handleGeneratePDF = async () => {
    const errors = validateForm()
    setFieldErrors(errors)

    if (errors.size > 0) {
      return
    }

    setIsGenerating(true)
    try {
      await generateContractPDF(formData)
    } catch (error) {
      console.error("Erro ao gerar PDF:", error)
      alert("Erro ao gerar o PDF. Por favor, tente novamente.")
    } finally {
      setIsGenerating(false)
    }
  }

  const hasError = (field: keyof ContratoData) => fieldErrors.has(field)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-full mb-4">
            <FileText className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-2">Gerador de Contrato de Locação</h1>
          <p className="text-muted-foreground text-lg">Preencha os dados abaixo para gerar seu contrato em PDF</p>
        </div>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Dados do Contrato</CardTitle>
            <CardDescription>Preencha todos os campos para gerar o contrato de locação residencial</CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            {/* Dados do Locador */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-foreground border-b pb-2">Dados do Locador</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="locadorNome">Nome Completo</Label>
                  <Input
                    id="locadorNome"
                    value={formData.locadorNome}
                    onChange={(e) => handleInputChange("locadorNome", e.target.value)}
                    placeholder="João da Silva"
                    className={hasError("locadorNome") ? "border-red-500" : ""}
                  />
                  {hasError("locadorNome") && <p className="text-sm text-red-500">Este campo é obrigatório</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="locadorNacionalidade">Nacionalidade</Label>
                  <Input
                    id="locadorNacionalidade"
                    value={formData.locadorNacionalidade}
                    onChange={(e) => handleInputChange("locadorNacionalidade", e.target.value)}
                    placeholder="brasileiro"
                    className={hasError("locadorNacionalidade") ? "border-red-500" : ""}
                  />
                  {hasError("locadorNacionalidade") && <p className="text-sm text-red-500">Este campo é obrigatório</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="locadorEstadoCivil">Estado Civil</Label>
                  <Input
                    id="locadorEstadoCivil"
                    value={formData.locadorEstadoCivil}
                    onChange={(e) => handleInputChange("locadorEstadoCivil", e.target.value)}
                    placeholder="solteiro"
                    className={hasError("locadorEstadoCivil") ? "border-red-500" : ""}
                  />
                  {hasError("locadorEstadoCivil") && <p className="text-sm text-red-500">Este campo é obrigatório</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="locadorProfissao">Profissão</Label>
                  <Input
                    id="locadorProfissao"
                    value={formData.locadorProfissao}
                    onChange={(e) => handleInputChange("locadorProfissao", e.target.value)}
                    placeholder="empresário"
                    className={hasError("locadorProfissao") ? "border-red-500" : ""}
                  />
                  {hasError("locadorProfissao") && <p className="text-sm text-red-500">Este campo é obrigatório</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="locadorRG">RG</Label>
                  <Input
                    id="locadorRG"
                    value={formData.locadorRG}
                    onChange={(e) => handleInputChange("locadorRG", e.target.value)}
                    placeholder="12.345.678-9"
                    className={hasError("locadorRG") ? "border-red-500" : ""}
                  />
                  {hasError("locadorRG") && <p className="text-sm text-red-500">Este campo é obrigatório</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="locadorCPF">CPF</Label>
                  <Input
                    id="locadorCPF"
                    value={formData.locadorCPF}
                    onChange={(e) => handleInputChange("locadorCPF", e.target.value)}
                    placeholder="123.456.789-00"
                    className={hasError("locadorCPF") ? "border-red-500" : ""}
                  />
                  {hasError("locadorCPF") && <p className="text-sm text-red-500">Este campo é obrigatório</p>}
                </div>
              </div>
            </div>

            {/* Dados do Locatário */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-foreground border-b pb-2">Dados do Locatário</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="locatarioNome">Nome Completo</Label>
                  <Input
                    id="locatarioNome"
                    value={formData.locatarioNome}
                    onChange={(e) => handleInputChange("locatarioNome", e.target.value)}
                    placeholder="Maria dos Santos"
                    className={hasError("locatarioNome") ? "border-red-500" : ""}
                  />
                  {hasError("locatarioNome") && <p className="text-sm text-red-500">Este campo é obrigatório</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="locatarioNacionalidade">Nacionalidade</Label>
                  <Input
                    id="locatarioNacionalidade"
                    value={formData.locatarioNacionalidade}
                    onChange={(e) => handleInputChange("locatarioNacionalidade", e.target.value)}
                    placeholder="brasileira"
                    className={hasError("locatarioNacionalidade") ? "border-red-500" : ""}
                  />
                  {hasError("locatarioNacionalidade") && (
                    <p className="text-sm text-red-500">Este campo é obrigatório</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="locatarioEstadoCivil">Estado Civil</Label>
                  <Input
                    id="locatarioEstadoCivil"
                    value={formData.locatarioEstadoCivil}
                    onChange={(e) => handleInputChange("locatarioEstadoCivil", e.target.value)}
                    placeholder="casada"
                    className={hasError("locatarioEstadoCivil") ? "border-red-500" : ""}
                  />
                  {hasError("locatarioEstadoCivil") && <p className="text-sm text-red-500">Este campo é obrigatório</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="locatarioProfissao">Profissão</Label>
                  <Input
                    id="locatarioProfissao"
                    value={formData.locatarioProfissao}
                    onChange={(e) => handleInputChange("locatarioProfissao", e.target.value)}
                    placeholder="professora"
                    className={hasError("locatarioProfissao") ? "border-red-500" : ""}
                  />
                  {hasError("locatarioProfissao") && <p className="text-sm text-red-500">Este campo é obrigatório</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="locatarioRG">RG</Label>
                  <Input
                    id="locatarioRG"
                    value={formData.locatarioRG}
                    onChange={(e) => handleInputChange("locatarioRG", e.target.value)}
                    placeholder="98.765.432-1"
                    className={hasError("locatarioRG") ? "border-red-500" : ""}
                  />
                  {hasError("locatarioRG") && <p className="text-sm text-red-500">Este campo é obrigatório</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="locatarioCPF">CPF</Label>
                  <Input
                    id="locatarioCPF"
                    value={formData.locatarioCPF}
                    onChange={(e) => handleInputChange("locatarioCPF", e.target.value)}
                    placeholder="987.654.321-00"
                    className={hasError("locatarioCPF") ? "border-red-500" : ""}
                  />
                  {hasError("locatarioCPF") && <p className="text-sm text-red-500">Este campo é obrigatório</p>}
                </div>
              </div>
            </div>

            {/* Dados do Fiador 1 */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-foreground border-b pb-2">Dados do Fiador 1</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="fiador1Nome">Nome Completo</Label>
                  <Input
                    id="fiador1Nome"
                    value={formData.fiador1Nome}
                    onChange={(e) => handleInputChange("fiador1Nome", e.target.value)}
                    placeholder="Carlos Oliveira"
                    className={hasError("fiador1Nome") ? "border-red-500" : ""}
                  />
                  {hasError("fiador1Nome") && <p className="text-sm text-red-500">Este campo é obrigatório</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="fiador1Nacionalidade">Nacionalidade</Label>
                  <Input
                    id="fiador1Nacionalidade"
                    value={formData.fiador1Nacionalidade}
                    onChange={(e) => handleInputChange("fiador1Nacionalidade", e.target.value)}
                    placeholder="brasileiro"
                    className={hasError("fiador1Nacionalidade") ? "border-red-500" : ""}
                  />
                  {hasError("fiador1Nacionalidade") && <p className="text-sm text-red-500">Este campo é obrigatório</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="fiador1EstadoCivil">Estado Civil</Label>
                  <Input
                    id="fiador1EstadoCivil"
                    value={formData.fiador1EstadoCivil}
                    onChange={(e) => handleInputChange("fiador1EstadoCivil", e.target.value)}
                    placeholder="casado"
                    className={hasError("fiador1EstadoCivil") ? "border-red-500" : ""}
                  />
                  {hasError("fiador1EstadoCivil") && <p className="text-sm text-red-500">Este campo é obrigatório</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="fiador1Profissao">Profissão</Label>
                  <Input
                    id="fiador1Profissao"
                    value={formData.fiador1Profissao}
                    onChange={(e) => handleInputChange("fiador1Profissao", e.target.value)}
                    placeholder="engenheiro"
                    className={hasError("fiador1Profissao") ? "border-red-500" : ""}
                  />
                  {hasError("fiador1Profissao") && <p className="text-sm text-red-500">Este campo é obrigatório</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="fiador1RG">RG</Label>
                  <Input
                    id="fiador1RG"
                    value={formData.fiador1RG}
                    onChange={(e) => handleInputChange("fiador1RG", e.target.value)}
                    placeholder="11.222.333-4"
                    className={hasError("fiador1RG") ? "border-red-500" : ""}
                  />
                  {hasError("fiador1RG") && <p className="text-sm text-red-500">Este campo é obrigatório</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="fiador1CPF">CPF</Label>
                  <Input
                    id="fiador1CPF"
                    value={formData.fiador1CPF}
                    onChange={(e) => handleInputChange("fiador1CPF", e.target.value)}
                    placeholder="111.222.333-44"
                    className={hasError("fiador1CPF") ? "border-red-500" : ""}
                  />
                  {hasError("fiador1CPF") && <p className="text-sm text-red-500">Este campo é obrigatório</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="fiador1Rua">Rua</Label>
                  <Input
                    id="fiador1Rua"
                    value={formData.fiador1Rua}
                    onChange={(e) => handleInputChange("fiador1Rua", e.target.value)}
                    placeholder="Rua das Flores"
                    className={hasError("fiador1Rua") ? "border-red-500" : ""}
                  />
                  {hasError("fiador1Rua") && <p className="text-sm text-red-500">Este campo é obrigatório</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="fiador1Numero">Número</Label>
                  <Input
                    id="fiador1Numero"
                    value={formData.fiador1Numero}
                    onChange={(e) => handleInputChange("fiador1Numero", e.target.value)}
                    placeholder="123"
                    className={hasError("fiador1Numero") ? "border-red-500" : ""}
                  />
                  {hasError("fiador1Numero") && <p className="text-sm text-red-500">Este campo é obrigatório</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="fiador1Bairro">Bairro</Label>
                  <Input
                    id="fiador1Bairro"
                    value={formData.fiador1Bairro}
                    onChange={(e) => handleInputChange("fiador1Bairro", e.target.value)}
                    placeholder="Centro"
                    className={hasError("fiador1Bairro") ? "border-red-500" : ""}
                  />
                  {hasError("fiador1Bairro") && <p className="text-sm text-red-500">Este campo é obrigatório</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="fiador1CEP">CEP</Label>
                  <Input
                    id="fiador1CEP"
                    value={formData.fiador1CEP}
                    onChange={(e) => handleInputChange("fiador1CEP", e.target.value)}
                    placeholder="12345-678"
                    className={hasError("fiador1CEP") ? "border-red-500" : ""}
                  />
                  {hasError("fiador1CEP") && <p className="text-sm text-red-500">Este campo é obrigatório</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="fiador1Cidade">Cidade</Label>
                  <Input
                    id="fiador1Cidade"
                    value={formData.fiador1Cidade}
                    onChange={(e) => handleInputChange("fiador1Cidade", e.target.value)}
                    placeholder="São Paulo"
                    className={hasError("fiador1Cidade") ? "border-red-500" : ""}
                  />
                  {hasError("fiador1Cidade") && <p className="text-sm text-red-500">Este campo é obrigatório</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="fiador1Estado">Estado</Label>
                  <Input
                    id="fiador1Estado"
                    value={formData.fiador1Estado}
                    onChange={(e) => handleInputChange("fiador1Estado", e.target.value)}
                    placeholder="SP"
                    className={hasError("fiador1Estado") ? "border-red-500" : ""}
                  />
                  {hasError("fiador1Estado") && <p className="text-sm text-red-500">Este campo é obrigatório</p>}
                </div>
              </div>
            </div>

            {/* Dados do Fiador 2 (Cônjuge) */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-foreground border-b pb-2">Dados do Fiador 2 (Cônjuge)</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="fiador2Nome">Nome Completo</Label>
                  <Input
                    id="fiador2Nome"
                    value={formData.fiador2Nome}
                    onChange={(e) => handleInputChange("fiador2Nome", e.target.value)}
                    placeholder="Ana Oliveira"
                    className={hasError("fiador2Nome") ? "border-red-500" : ""}
                  />
                  {hasError("fiador2Nome") && <p className="text-sm text-red-500">Este campo é obrigatório</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="fiador2Nacionalidade">Nacionalidade</Label>
                  <Input
                    id="fiador2Nacionalidade"
                    value={formData.fiador2Nacionalidade}
                    onChange={(e) => handleInputChange("fiador2Nacionalidade", e.target.value)}
                    placeholder="brasileira"
                    className={hasError("fiador2Nacionalidade") ? "border-red-500" : ""}
                  />
                  {hasError("fiador2Nacionalidade") && <p className="text-sm text-red-500">Este campo é obrigatório</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="fiador2EstadoCivil">Estado Civil</Label>
                  <Input
                    id="fiador2EstadoCivil"
                    value={formData.fiador2EstadoCivil}
                    onChange={(e) => handleInputChange("fiador2EstadoCivil", e.target.value)}
                    placeholder="casada"
                    className={hasError("fiador2EstadoCivil") ? "border-red-500" : ""}
                  />
                  {hasError("fiador2EstadoCivil") && <p className="text-sm text-red-500">Este campo é obrigatório</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="fiador2Profissao">Profissão</Label>
                  <Input
                    id="fiador2Profissao"
                    value={formData.fiador2Profissao}
                    onChange={(e) => handleInputChange("fiador2Profissao", e.target.value)}
                    placeholder="médica"
                    className={hasError("fiador2Profissao") ? "border-red-500" : ""}
                  />
                  {hasError("fiador2Profissao") && <p className="text-sm text-red-500">Este campo é obrigatório</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="fiador2RG">RG</Label>
                  <Input
                    id="fiador2RG"
                    value={formData.fiador2RG}
                    onChange={(e) => handleInputChange("fiador2RG", e.target.value)}
                    placeholder="55.666.777-8"
                    className={hasError("fiador2RG") ? "border-red-500" : ""}
                  />
                  {hasError("fiador2RG") && <p className="text-sm text-red-500">Este campo é obrigatório</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="fiador2CPF">CPF</Label>
                  <Input
                    id="fiador2CPF"
                    value={formData.fiador2CPF}
                    onChange={(e) => handleInputChange("fiador2CPF", e.target.value)}
                    placeholder="555.666.777-88"
                    className={hasError("fiador2CPF") ? "border-red-500" : ""}
                  />
                  {hasError("fiador2CPF") && <p className="text-sm text-red-500">Este campo é obrigatório</p>}
                </div>
              </div>
            </div>

            {/* Dados do Imóvel */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-foreground border-b pb-2">Dados do Imóvel</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="imovelRua">Rua</Label>
                  <Input
                    id="imovelRua"
                    value={formData.imovelRua}
                    onChange={(e) => handleInputChange("imovelRua", e.target.value)}
                    placeholder="Rua Principal"
                    className={hasError("imovelRua") ? "border-red-500" : ""}
                  />
                  {hasError("imovelRua") && <p className="text-sm text-red-500">Este campo é obrigatório</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="imovelNumero">Número</Label>
                  <Input
                    id="imovelNumero"
                    value={formData.imovelNumero}
                    onChange={(e) => handleInputChange("imovelNumero", e.target.value)}
                    placeholder="456"
                    className={hasError("imovelNumero") ? "border-red-500" : ""}
                  />
                  {hasError("imovelNumero") && <p className="text-sm text-red-500">Este campo é obrigatório</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="imovelBairro">Bairro</Label>
                  <Input
                    id="imovelBairro"
                    value={formData.imovelBairro}
                    onChange={(e) => handleInputChange("imovelBairro", e.target.value)}
                    placeholder="Jardim América"
                    className={hasError("imovelBairro") ? "border-red-500" : ""}
                  />
                  {hasError("imovelBairro") && <p className="text-sm text-red-500">Este campo é obrigatório</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="imovelCEP">CEP</Label>
                  <Input
                    id="imovelCEP"
                    value={formData.imovelCEP}
                    onChange={(e) => handleInputChange("imovelCEP", e.target.value)}
                    placeholder="98765-432"
                    className={hasError("imovelCEP") ? "border-red-500" : ""}
                  />
                  {hasError("imovelCEP") && <p className="text-sm text-red-500">Este campo é obrigatório</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="imovelCidade">Cidade</Label>
                  <Input
                    id="imovelCidade"
                    value={formData.imovelCidade}
                    onChange={(e) => handleInputChange("imovelCidade", e.target.value)}
                    placeholder="São Paulo"
                    className={hasError("imovelCidade") ? "border-red-500" : ""}
                  />
                  {hasError("imovelCidade") && <p className="text-sm text-red-500">Este campo é obrigatório</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="imovelEstado">Estado</Label>
                  <Input
                    id="imovelEstado"
                    value={formData.imovelEstado}
                    onChange={(e) => handleInputChange("imovelEstado", e.target.value)}
                    placeholder="SP"
                    className={hasError("imovelEstado") ? "border-red-500" : ""}
                  />
                  {hasError("imovelEstado") && <p className="text-sm text-red-500">Este campo é obrigatório</p>}
                </div>
              </div>
            </div>

            {/* Dados do Contrato */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-foreground border-b pb-2">Dados do Contrato</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="prazoMeses">Prazo (meses)</Label>
                  <Input
                    id="prazoMeses"
                    value={formData.prazoMeses}
                    onChange={(e) => handleInputChange("prazoMeses", e.target.value)}
                    placeholder="12"
                    type="number"
                    className={hasError("prazoMeses") ? "border-red-500" : ""}
                  />
                  {hasError("prazoMeses") && <p className="text-sm text-red-500">Este campo é obrigatório</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dataInicio">Data de Início</Label>
                  <Input
                    id="dataInicio"
                    value={formData.dataInicio}
                    onChange={(e) => handleInputChange("dataInicio", e.target.value)}
                    placeholder="01/01/2025"
                    className={hasError("dataInicio") ? "border-red-500" : ""}
                  />
                  {hasError("dataInicio") && <p className="text-sm text-red-500">Este campo é obrigatório</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dataTermino">Data de Término</Label>
                  <Input
                    id="dataTermino"
                    value={formData.dataTermino}
                    onChange={(e) => handleInputChange("dataTermino", e.target.value)}
                    placeholder="31/12/2025"
                    className={hasError("dataTermino") ? "border-red-500" : ""}
                  />
                  {hasError("dataTermino") && <p className="text-sm text-red-500">Este campo é obrigatório</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="valorAluguel">Valor do Aluguel (R$)</Label>
                  <Input
                    id="valorAluguel"
                    value={formData.valorAluguel}
                    onChange={(e) => handleInputChange("valorAluguel", e.target.value)}
                    placeholder="1500,00"
                    className={hasError("valorAluguel") ? "border-red-500" : ""}
                  />
                  {hasError("valorAluguel") && <p className="text-sm text-red-500">Este campo é obrigatório</p>}
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="valorExtenso">Valor por Extenso</Label>
                  <Input
                    id="valorExtenso"
                    value={formData.valorExtenso}
                    onChange={(e) => handleInputChange("valorExtenso", e.target.value)}
                    placeholder="mil e quinhentos reais"
                    className={hasError("valorExtenso") ? "border-red-500" : ""}
                  />
                  {hasError("valorExtenso") && <p className="text-sm text-red-500">Este campo é obrigatório</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="forum">Fórum</Label>
                  <Input
                    id="forum"
                    value={formData.forum}
                    onChange={(e) => handleInputChange("forum", e.target.value)}
                    placeholder="São Paulo"
                    className={hasError("forum") ? "border-red-500" : ""}
                  />
                  {hasError("forum") && <p className="text-sm text-red-500">Este campo é obrigatório</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="localData">Local e Data</Label>
                  <Input
                    id="localData"
                    value={formData.localData}
                    onChange={(e) => handleInputChange("localData", e.target.value)}
                    placeholder="São Paulo, 15 de outubro de 2025"
                    className={hasError("localData") ? "border-red-500" : ""}
                  />
                  {hasError("localData") && <p className="text-sm text-red-500">Este campo é obrigatório</p>}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between border-b pb-2">
                <h3 className="text-lg font-semibold text-foreground">Cláusulas Adicionais</h3>
                <Button type="button" variant="outline" size="sm" onClick={handleAddClausula}>
                  <Plus className="mr-2 h-4 w-4" />
                  Adicionar Cláusula
                </Button>
              </div>

              {formData.clausulasAdicionais.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  Nenhuma cláusula adicional. Clique em "Adicionar Cláusula" para incluir cláusulas customizadas ao
                  contrato.
                </p>
              ) : (
                <div className="space-y-4">
                  {formData.clausulasAdicionais.map((clausula, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label htmlFor={`clausula-${index}`}>Cláusula {index + 1}</Label>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRemoveClausula(index)}
                          className="h-8 w-8 p-0"
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                      <Textarea
                        id={`clausula-${index}`}
                        value={clausula}
                        onChange={(e) => handleUpdateClausula(index, e.target.value)}
                        placeholder="Digite o texto da cláusula adicional..."
                        rows={3}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-6">
              <Button onClick={handleGeneratePDF} disabled={isGenerating} className="w-full md:w-auto" size="lg">
                {isGenerating ? (
                  <>Gerando PDF...</>
                ) : (
                  <>
                    <Download className="mr-2 h-5 w-5" />
                    Gerar Contrato em PDF
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
