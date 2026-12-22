const sections = [
    {
        title: "Dados do atendimento",
        fields: [
            {label:"Nº de cadastro",type:"text"},
            {label:"Nº do atendimento",type:"text"},
            {label:"Data do atendimento",type:"date"},
            {label:"Horário",type:"time"}
        ]
    },

    {
        title: "1. Identificação da criança ou adolescente",
        fields: [
            {label:"Nome completo",type:"text",full:true},
            {label:"Data de nascimento",type:"date"},
            {label:"Idade",type:"number"},
            {label:"Sexo",type:"text"},
            {label:"CPF",type:"text"},
            {label:"RG",type:"text"},
            {label:"Naturalidade",type:"text"},
            {label:"Endereço residencial",type:"text",full:true},
            {label:"Bairro",type:"text"},
            {label:"Cidade",type:"text"},
            {label:"Telefone de contato",type:"tel"},
            {label:"Nome da escola",type:"text"},
            {label:"Ano/Série",type:"text"},
            {label:"Turno escolar",type:"text"}
        ]
    },

    {
        title: "2. Identificação dos pais ou responsáveis",
        fields: [
            {label:"Nome da mãe",type:"text"},
            {label:"CPF da mãe",type:"text"},
            {label:"RG da mãe",type:"text"},
            {label:"Profissão da mãe",type:"text"},
            {label:"Telefone da mãe",type:"tel"},
            {label:"Endereço da mãe",type:"text",full:true},
            {label:"Nome do pai",type:"text"},
            {label:"CPF do pai",type:"text"},
            {label:"RG do pai",type:"text"},
            {label:"Profissão do pai",type:"text"},
            {label:"Telefone do pai",type:"tel"},
            {label:"Endereço do pai",type:"text",full:true},
            {label:"Nome do responsável legal",type:"text"},
            {label:"CPF do responsável",type:"text"},
            {label:"Grau de parentesco",type:"text"},
            {label:"Telefone",type:"tel"},
            {label:"Endereço",type:"text",full:true},
            {label:"Possui guarda judicial?",type:"radio",options:["Sim","Não"]}
        ]
    },

    {
        title: "3. Composição familiar",
        fields: [
            {label:"Com quem reside?",type:"checks",full:true,
                options:["Pai e mãe","Somente com a mãe","Somente com o pai","Avós","Tios ou outros familiares","Responsável legal","Família acolhedora","Instituição de acolhimento"]},
            {label:"Quantidade de pessoas na casa",type:"number"},
            {label:"Existem outros irmãos?",type:"radio",options:["Sim","Não"]},
            {label:"Nome e idade dos irmãos",type:"textarea",full:true},
            {label:"Benefício social",type:"checks",full:true,
                options:["Bolsa Família","BPC","Outro","Não recebe"]},
            {label:"Observações familiares",type:"textarea",full:true}
        ]
    },

    {
        title: "4. Identificação da violação de direitos",
        fields: [
            {label:"Violação identificada ou relatada",type:"checks",full:true,
                options:["Negligência","Abandono material","Abandono afetivo ou ausência de cuidados","Violência física","Violência psicológica","Violência sexual","Abuso sexual","Exploração sexual","Trabalho infantil","Evasão escolar","Infrequência escolar","Maus-tratos","Conflito familiar","Falta de acesso à saúde","Falta de acesso à educação","Situação de rua","Discriminação","Ameaça ou exposição a risco","Alienação parental","Outras violações"]},
            {label:"Como foi comunicada?",type:"checks",full:true,
                options:["Relatada pelo responsável","Relatada pela criança ou adolescente","Comunicada por terceiros","Identificada durante visita domiciliar","Encaminhada por órgão da rede de proteção","Denúncia anônima"]}
        ]
    },

    {
        title: "5. Data, local e circunstâncias da violação",
        fields: [
            {label:"Data da violação",type:"date"},
            {label:"Horário aproximado",type:"text"},
            {label:"Local onde ocorreu",type:"text"},
            {label:"Bairro/Comunidade",type:"text"},
            {label:"Município",type:"text"},
            {label:"A situação continua acontecendo?",type:"radio",options:["Sim","Não","Não foi possível identificar"]},
            {label:"Existe risco atualmente?",type:"radio",options:["Sim","Não","Necessita de avaliação imediata"]},
            {label:"Pessoa apontada como possível autora",type:"radio",options:["Pai","Mãe","Padrasto/Madrasta","Familiar","Conhecido da família","Pessoa desconhecida","Outra pessoa"]},
            {label:"Nome, se conhecido",type:"text"},
            {label:"Vínculo com a criança",type:"text"}
        ]
    },

    {
        title: "6. Histórico e relato do atendimento",
        fields: [
            {label:"Histórico detalhado da situação apresentada ao Conselho Tutelar",type:"textarea",full:true},
            {label:"Existem atendimentos anteriores?",type:"radio",options:["Sim","Não"]},
            {label:"Número do atendimento anterior",type:"text"},
            {label:"Histórico de acompanhamentos",type:"textarea",full:true}
        ]
    },

    {
        title: "7. Situação atual da criança ou adolescente",
        fields: [
            {label:"Frequenta a escola?",type:"radio",options:["Sim","Não"]},
            {label:"Possui acompanhamento de saúde?",type:"radio",options:["Sim","Não"]},
            {label:"Possui acompanhamento psicológico?",type:"radio",options:["Sim","Não"]},
            {label:"Acompanhamento pelo CRAS?",type:"radio",options:["Sim","Não"]},
            {label:"Acompanhamento pelo CREAS?",type:"radio",options:["Sim","Não"]},
            {label:"Acompanhamento por outro serviço?",type:"radio",options:["Sim","Não"]},
            {label:"Qual serviço?",type:"text"},
            {label:"Outras informações",type:"textarea",full:true}
        ]
    },

    {
        title: "8. Providências adotadas",
        fields: [
            {label:"Providências",type:"checks",full:true,
                options:["Orientação aos pais ou responsáveis","Aplicação de medida de proteção","Encaminhamento ao CRAS","Encaminhamento ao CREAS","Secretaria de Saúde","Secretaria de Educação","Atendimento médico","Atendimento psicológico","Ministério Público","Autoridade policial","Poder Judiciário","Visita domiciliar","Acompanhamento familiar","Acolhimento institucional","Outras providências"]},
            {label:"Descrição das providências",type:"textarea",full:true},
            {label:"Órgão ou serviço de encaminhamento",type:"text"},
            {label:"Data do encaminhamento",type:"date"}
        ]
    },

    {
        title: "9. Documentos e registros anexados",
        fields: [
            {label:"Documentos anexados",type:"checks",full:true,
                options:["Documento de identificação","Certidão de nascimento","Documento dos responsáveis","Comprovante de residência","Declaração escolar","Relatório médico","Relatório psicológico","Fotografias","Boletim de ocorrência","Documentos judiciais","Outros"]},
            {label:"Observações",type:"textarea",full:true}
        ]
    },

    {
        title: "10. Acompanhamento do caso",
        fields: [
            {label:"Necessita de retorno?",type:"radio",options:["Sim","Não"]},
            {label:"Data prevista para retorno",type:"date"},
            {label:"Necessita de visita domiciliar?",type:"radio",options:["Sim","Não"]},
            {label:"Acompanhamento pela rede de proteção?",type:"radio",options:["Sim","Não"]},
            {label:"Responsável pelo acompanhamento",type:"text",full:true},
            {label:"Data do registro de evolução",type:"date"},
            {label:"Descrição da evolução",type:"textarea",full:true}
        ]
    },

    {
        title: "11. Declaração e registro do atendimento",
        fields: [
            {label:"Nome de quem prestou as informações",type:"text"},
            {label:"Grau de parentesco ou vínculo",type:"text"},
            {label:"Assinatura do declarante",type:"text",full:true},
            {label:"Conselheiro(a) responsável",type:"text",full:true},
            {label:"Assinatura",type:"text"},
            {label:"Data",type:"date"}
        ]
    }
];

const root = document.getElementById("formSections");

function createField(field, sectionIndex, fieldIndex) {
    const wrap = document.createElement("div");

    wrap.className = `field ${field.full ? "full" : ""}`;

    const id = `campo-${sectionIndex}-${fieldIndex}`;

    const label = document.createElement("label");
    label.textContent = field.label;
    label.htmlFor = id;

    wrap.appendChild(label);

    if (field.type === "checks" || field.type === "radio") {

        const options = document.createElement("div");
        options.className = "options";

        field.options.forEach((option, index) => {

            const item = document.createElement("label");
            item.className = "option";

            const input = document.createElement("input");

            input.type = field.type === "checks" ? "checkbox" : "radio";

            input.name = field.type === "radio" ? id : `${id}-${index}`;
            input.value = option;

            const span = document.createElement("span");
            span.textContent = option;

            item.append(input, span);
            options.appendChild(item);
        });

        wrap.appendChild(options);
        return wrap;
    }

    const control = document.createElement(
        field.type === "textarea" ? "textarea" : "input"
    );

    if (field.type !== "textarea") {
        control.type = field.type;
    }

    control.id = id;
    control.name = id;

    wrap.appendChild(control);

    return wrap;
}

sections.forEach((section, index) => {

    const sectionEl = document.createElement("section");
    sectionEl.className = "form-section";

    const heading = document.createElement("div");
    heading.className = "section-heading";

    const number = document.createElement("span");
    number.className = "section-number";
    number.textContent = index === 0 ? "•" : index;

    const title = document.createElement("h2");
    title.textContent = section.title;

    const headingContent = document.createElement("div");
    headingContent.appendChild(title);

    heading.append(number, headingContent);
    sectionEl.appendChild(heading);

    const fields = document.createElement("div");
    fields.className = "fields";

    section.fields.forEach((field, fieldIndex) => {
        fields.appendChild(
            createField(field, index, fieldIndex)
        );
    });

    sectionEl.appendChild(fields);
    root.appendChild(sectionEl);
});

// Fotografia
const photoInput = document.getElementById("photoInput");
const photoPreview = document.getElementById("photoPreview");
const photoPlaceholder = document.getElementById("photoPlaceholder");

let photoUrl = null;

photoInput.addEventListener("change", () => {

    const file = photoInput.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Selecione um arquivo de imagem.");
        photoInput.value = "";
        return;
    }

    if (photoUrl) {
        URL.revokeObjectURL(photoUrl);
    }

    photoUrl = URL.createObjectURL(file);

    photoPreview.src = photoUrl;
    photoPreview.hidden = false;

    photoPlaceholder.hidden = true;
});

// Imprimir formulário
document.getElementById("printButton")
    .addEventListener("click", () => {
        window.print();
    });

// Limpar formulário
document.getElementById("clearButton")
    .addEventListener("click", () => {

        setTimeout(() => {

            photoInput.value = "";

            photoPreview.removeAttribute("src");
            photoPreview.hidden = true;

            photoPlaceholder.hidden = false;

            if (photoUrl) {
                URL.revokeObjectURL(photoUrl);
                photoUrl = null;
            }

        }, 0);
    });