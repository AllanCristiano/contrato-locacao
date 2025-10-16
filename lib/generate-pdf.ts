import jsPDF from "jspdf"

interface ContratoData {
  locadorNome: string
  locadorNacionalidade: string
  locadorEstadoCivil: string
  locadorProfissao: string
  locadorRG: string
  locadorCPF: string
  locatarioNome: string
  locatarioNacionalidade: string
  locatarioEstadoCivil: string
  locatarioProfissao: string
  locatarioRG: string
  locatarioCPF: string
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
  fiador2Nome: string
  fiador2Nacionalidade: string
  fiador2EstadoCivil: string
  fiador2Profissao: string
  fiador2RG: string
  fiador2CPF: string
  imovelRua: string
  imovelNumero: string
  imovelBairro: string
  imovelCEP: string
  imovelCidade: string
  imovelEstado: string
  prazoMeses: string
  dataInicio: string
  dataTermino: string
  valorAluguel: string
  valorExtenso: string
  forum: string
  localData: string
  clausulasAdicionais: string[]
}

export async function generateContractPDF(data: ContratoData) {
  const doc = new jsPDF()

  const pageWidth = doc.internal.pageSize.getWidth()
  const margin = 20
  const maxWidth = pageWidth - 2 * margin
  let yPosition = 20

  // Helper function to add text with word wrap
  const addText = (text: string, fontSize = 10, isBold = false, align: "left" | "center" = "left") => {
    doc.setFontSize(fontSize)
    doc.setFont("helvetica", isBold ? "bold" : "normal")

    const lines = doc.splitTextToSize(text, maxWidth)

    for (const line of lines) {
      if (yPosition > 280) {
        doc.addPage()
        yPosition = 20
      }

      if (align === "center") {
        const textWidth = doc.getTextWidth(line)
        doc.text(line, (pageWidth - textWidth) / 2, yPosition)
      } else {
        doc.text(line, margin, yPosition)
      }

      yPosition += fontSize * 0.5
    }
  }

  const addSpace = (space = 5) => {
    yPosition += space
  }

  // Título
  addText("CONTRATO DE LOCAÇÃO DE IMÓVEL RESIDENCIAL", 12, true, "center")
  addSpace(8)

  // Locador
  addText(
    `LOCADOR: ${data.locadorNome}, ${data.locadorNacionalidade}, ${data.locadorEstadoCivil}, ${data.locadorProfissao}, portador da cédula de identidade R.G. nº ${data.locadorRG} e CPF nº ${data.locadorCPF}.`,
    10,
    true,
  )
  addSpace(5)

  // Locatário
  addText(
    `LOCATÁRIO: ${data.locatarioNome}, ${data.locatarioNacionalidade}, ${data.locatarioEstadoCivil}, ${data.locatarioProfissao}, portador da cédula de identidade R.G. nº ${data.locatarioRG}, e CPF nº ${data.locatarioCPF}.`,
    10,
    true,
  )
  addSpace(5)

  // Fiadores
  addText(
    `FIADORES: ${data.fiador1Nome}, ${data.fiador1Nacionalidade}, ${data.fiador1EstadoCivil}, ${data.fiador1Profissao}, portador da cédula de identidade R.G. nº ${data.fiador1RG}, e CPF nº ${data.fiador1CPF}, residente e domiciliado à ${data.fiador1Rua}, ${data.fiador1Numero}, ${data.fiador1Bairro}, ${data.fiador1CEP}, ${data.fiador1Cidade}, ${data.fiador1Estado}, e sua esposa, ${data.fiador2Nome}, ${data.fiador2Nacionalidade}, ${data.fiador2EstadoCivil}, ${data.fiador2Profissao}, portadora da cédula de identidade R.G. nº ${data.fiador2RG}, e CPF nº ${data.fiador2CPF}.`,
    10,
    true,
  )
  addSpace(8)

  // Cláusulas
  addText(
    `CLÁUSULA PRIMEIRA: O objeto deste contrato de locação é o imóvel residencial, situado à ${data.imovelRua}, ${data.imovelNumero}, ${data.imovelBairro}, ${data.imovelCEP}, ${data.imovelCidade}, ${data.imovelEstado}.`,
  )
  addSpace(5)

  addText(
    `CLÁUSULA SEGUNDA: O prazo da locação é de ${data.prazoMeses} meses, iniciando-se em ${data.dataInicio} com término em ${data.dataTermino}, independentemente e aviso, notificação ou interpelação judicial ou mesmo extrajudicial.`,
  )
  addSpace(5)

  addText(
    `CLÁUSULA TERCEIRA: O aluguel mensal, deverá ser pago até o dia 10 (dez) do mês subseqüente ao vencido, no local indicado pelo LOCADOR, é de R$ ${data.valorAluguel} (${data.valorExtenso}) mensais, reajustados anualmente, de conformidade com a variação do IGP-M apurada no ano anterior, e na sua falta, por outro índice criado pelo Governo Federal e, ainda, em sua substituição, pela Fundação Getúlio Vargas, reajustamento este sempre incidente e calculado sobre o último aluguel pago no último mês do ano anterior.`,
  )
  addSpace(5)

  addText(
    "CLÁUSULA QUARTA: O LOCATÁRIO será responsável por todos os tributos incidentes sobre o imóvel bem como despesas ordinárias de condomínio, e quaisquer outras despesas que recaírem sobre o imóvel, arcando tambem com as despesas provenientes de sua utilização seja elas, ligação e consumo de luz, força, água e gás que serão pagas diretamente às empresas concessionárias dos referidos serviços.",
  )
  addSpace(5)

  addText(
    "CLÁUSULA QUINTA: Em caso de mora no pagamento do aluguel, será aplicada multa de 2% (dois por cento) sobre o valor devido e juros mensais de 1% (um por cento) do montante devido.",
  )
  addSpace(5)

  addText(
    "CLÁUSULA SEXTA: Fica ao LOCATÁRIO, a responsabilidade em zelar pela conservação, limpeza do imóvel, efetuando as reformas necessárias para sua manutenção sendo que os gastos e pagamentos decorrentes da mesma, correrão por conta do mesmo. O LOCATÁRIO está obrigado a devolver o imóvel em perfeitas condições de limpeza, conservação e pintura, quando finda ou rescindida esta avença, conforme constante no termo de vistoria em anexo. O LOCATÁRIO não poderá realizar obras que alterem ou modifiquem a estrutura do imóvel locado, sem prévia autorização por escrito da LOCADORA. Caso este consinta na realização das obras, estas ficarão desde logo, incorporadas ao imóvel, sem que assista ao LOCATÁRIO qualquer indenização pelas obras ou retenção por benfeitorias. As benfeitorias removíveis poderão ser retiradas, desde que não desfigurem o imóvel locado.",
  )
  addSpace(5)

  addText(
    "PARÁGRAFO ÚNICO: O LOCATÁRIO declara receber o imóvel em perfeito estado de conservação e perfeito funcionamento devendo observar o que consta no termo de vistoria.",
  )
  addSpace(5)

  addText(
    "CLÁUSULA SÉTIMA: O LOCATÁRIO declara, que o imóvel ora locado, destina-se única e exclusivamente para o seu uso residencial e de sua família.",
  )
  addSpace(5)

  addText(
    "PARÁGRAFO ÚNICO: O LOCATÁRIO, obriga por si e sua família, a cumprir e a fazer cumprir integralmente as disposições legais sobre o Condomínio, a sua Convenção e o seu Regulamento Interno.",
  )
  addSpace(5)

  addText(
    "CLÁUSULA OITAVA: O LOCATÁRIO não poderá sublocar, transferir ou ceder o imóvel, sendo nulo de pleno direito qualquer ato praticado com este fim sem o consentimento prévio e por escrito do LOCADOR.",
  )
  addSpace(5)

  addText(
    "CLÁUSULA NONA: Em caso de sinistro parcial ou total do prédio, que impossibilite a habitação o imóvel locado, o presente contrato estará rescindido, independentemente de aviso ou interpelação judicial ou extrajudicial; no caso de incêndio parcial, obrigando a obras de reconstrução, o presente contrato terá suspensa a sua vigência e reduzida a renda do imóvel durante o período da reconstrução à metade do que na época for o aluguel, e sendo após a reconstrução devolvido o LOCATÁRIO pelo prazo restante do contrato, que ficará prorrogado pelo mesmo tempo de duração das obras de reconstrução.",
  )
  addSpace(5)

  addText(
    "CLÁUSULA DÉCIMA : Em caso de desapropriação total ou parcial do imóvel locado, ficará rescindido de pleno direito o presente contrato de locação, independente de quaisquer indenizações de ambas as partes ou contratantes.",
  )
  addSpace(5)

  addText(
    "CLÁUSULA DÉCIMA PRIMEIRA: Falecendo o FIADOR, o LOCATÁRIO, em 30 (trinta) dias, dar substituto idôneo que possa garantir o valor locativo e encargos do referido imóvel, ou prestar seguro fiança de empresa idônea.",
  )
  addSpace(5)

  addText(
    "CLÁUSULA DÉCIMA SEGUNDA: No caso de alienação do imóvel, obriga-se o LOCADOR, dar preferência ao LOCATÁRIO, e se o mesmo não utilizar-se dessa prerrogativa, o LOCADOR deverá constar da respectiva escritura pública, a existência do presente contrato, para que o adquirente o respeite nos termos da legislação vigente.",
  )
  addSpace(5)

  addText(
    "CLÁUSULA DÉCIMA TERCEIRA: O FIADOR e principal pagador do LOCATÁRIO, responde solidariamente por todos os pagamentos descritos neste contrato bem como, não só até o final de seu prazo, como mesmo depois, até a efetiva entrega das chaves ao LOCADOR e termo de vistoria do imóvel.",
  )
  addSpace(5)

  addText(
    "CLÁUSULA DÉCIMA QUARTA: È facultado ao LOCADOR vistoriar, por si ou seus procuradores, sempre que achar conveniente, para a certeza do cumprimento das obrigações assumidas neste contrato.",
  )
  addSpace(5)

  addText(
    "CLÁUSULA DÉCIMA QUINTA: A infração de qualquer das cláusulas do presente contrato, sujeita o infrator à multa de duas vezes o valor do aluguel, tomando-se por base, o último aluguel vencido.",
  )
  addSpace(5)

  addText(
    `CLÁUSULA DÉCIMA SEXTA: As partes contratantes obrigam-se por si, herdeiros e/ou sucessores, elegendo o Foro da Cidade do ${data.forum}, para a propositura de qualquer ação.`,
  )
  addSpace(5)

  if (data.clausulasAdicionais && data.clausulasAdicionais.length > 0) {
    const clausulasNumeradas = [
      "DÉCIMA SÉTIMA",
      "DÉCIMA OITAVA",
      "DÉCIMA NONA",
      "VIGÉSIMA",
      "VIGÉSIMA PRIMEIRA",
      "VIGÉSIMA SEGUNDA",
      "VIGÉSIMA TERCEIRA",
      "VIGÉSIMA QUARTA",
      "VIGÉSIMA QUINTA",
      "VIGÉSIMA SEXTA",
      "VIGÉSIMA SÉTIMA",
      "VIGÉSIMA OITAVA",
      "VIGÉSIMA NONA",
      "TRIGÉSIMA",
    ]

    data.clausulasAdicionais.forEach((clausula, index) => {
      if (clausula.trim()) {
        const numeroClausula = clausulasNumeradas[index] || `ADICIONAL ${index + 1}`
        addText(`CLÁUSULA ${numeroClausula}: ${clausula}`)
        addSpace(5)
      }
    })
  }

  addText(
    "E, por assim estarem justos e contratados, mandaram extrair o presente instrumento em três (03) vias, para um só efeito, assinando-as, juntamente com as testemunhas, a tudo presentes.",
  )
  addSpace(8)

  addText(data.localData, 10, false, "center")
  addSpace(15)

  // Assinaturas
  addText("________________________________", 10, false, "center")
  addText("LOCADOR", 10, false, "center")
  addSpace(10)

  addText("________________________________", 10, false, "center")
  addText("LOCATÁRIO", 10, false, "center")
  addSpace(10)

  addText("________________________________", 10, false, "center")
  addText("FIADORES", 10, false, "center")
  addSpace(10)

  addText("________________________________", 10, false, "center")
  addText("TESTEMUNHAS", 10, false, "center")

  // Salvar PDF
  doc.save("contrato-locacao.pdf")
}
