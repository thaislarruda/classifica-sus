# Classifica SUS

**Plataforma de apoio à classificação de risco obstétrico, educação permanente e gestão assistencial.**

[Aplicação publicada](https://thaisdelimarruda1797430917107.0960118.meusite.hostgator.com.br) · [Repositório GitHub](https://github.com/thaislarruda/classifica-sus)

## Sobre o projeto

O Classifica SUS é uma solução tecnológica desenvolvida para apoiar o acolhimento e a classificação de risco obstétrico nos serviços de saúde pública.

A proposta surgiu da necessidade de fortalecer a organização do atendimento às gestantes, apoiar a atuação dos profissionais de enfermagem e oferecer informações que contribuam para a gestão dos serviços.

A plataforma reúne recursos de apoio à avaliação clínica, consulta a protocolos, educação permanente e visualização de indicadores assistenciais.

## Problema identificado

A organização do acolhimento obstétrico exige profissionais capacitados, aplicação consistente dos critérios de classificação de risco e capacidade de gestão da demanda assistencial.

Desafios relacionados à padronização dos processos, capacitação das equipes e disponibilidade de informações gerenciais podem dificultar a organização do atendimento e o planejamento dos serviços.

## A solução

O Classifica SUS apresenta dois ambientes de acesso:

### 1. Perfil do enfermeiro

Plataforma de apoio à classificação de risco obstétrico, com quatro fluxogramas baseados no Manual de Acolhimento e Classificação de Risco em Obstetrícia, do Ministério da Saúde (2018):

- Dor abdominal, lombar e contrações uterinas.
- Sangramento vaginal.
- Dor de cabeça, tontura e vertigem.
- Falta de ar e sintomas respiratórios.

A avaliação é orientada por critérios clínicos e apresenta a prioridade correspondente, apoiando a organização do acolhimento.

### 2. Perfil do gestor

Ambiente demonstrativo de gestão institucional, organizado em três módulos:

- **Treinamentos e Capacitações:** acompanhamento demonstrativo das ações de educação permanente e participação dos profissionais.
- **Protocolos Institucionais:** consulta e organização de referências, critérios e fluxogramas.
- **Indicadores e Gestão Assistencial:** visualização de dados demonstrativos sobre perfil dos atendimentos, distribuição de prioridades, horários de maior demanda e ocupação de leitos.

Os indicadores ilustram possibilidades de utilização de informações assistenciais para apoiar o dimensionamento das equipes, o planejamento do atendimento e a articulação futura com o Núcleo Interno de Regulação (NIR).

## Tecnologias utilizadas

- React
- TypeScript
- Vite
- HTML5
- CSS3
- Git e GitHub
- HostGator para hospedagem

## Segurança e limitações

O Classifica SUS é um MVP desenvolvido para demonstração de conceito e avaliação de funcionalidades.

- Utiliza exclusivamente dados fictícios.
- Não possui banco de dados ou persistência de informações.
- Não realiza integração real com ERP, prontuário eletrônico ou sistemas hospitalares.
- Não realiza transmissão ou armazenamento de dados de pacientes.
- Os indicadores apresentados no perfil do gestor são demonstrativos.
- Não substitui avaliação clínica, julgamento profissional ou protocolo institucional aprovado.

A classificação deve ser realizada por profissional habilitado, considerando a avaliação clínica e as diretrizes institucionais aplicáveis.

## Objetivo e potencial de aplicação

A proposta é demonstrar como a integração entre tecnologia, protocolos assistenciais, educação permanente e indicadores pode contribuir para qualificar os processos de acolhimento e classificação de risco obstétrico no SUS.

Em futuras evoluções, a solução poderá explorar integração com sistemas hospitalares, acompanhamento de tempos de atendimento e apoio à gestão da capacidade assistencial.

## Como executar localmente

Requisitos: Node.js e npm instalados.

```bash
# Clonar o repositório
git clone https://github.com/thaislarruda/classifica-sus.git

# Entrar na pasta
cd classifica-sus

# Instalar dependências
npm install

# Executar a aplicação
npm run dev
```

Para gerar a versão de produção:

```bash
npm run build
```

Os arquivos de produção serão gerados na pasta `dist`.

---

**Projeto desenvolvido para o 1º Hackathon Tech Girls — Tema: Saúde Pública.**