# Plano de evolução — SV Engenharia

## Objetivo
Transformar a página demonstrativa em uma ferramenta comercial: explicar com clareza o que a empresa oferece, gerar confiança e facilitar pedidos de orçamento.

## Método aplicado
Revisão inspirada no MegaBrain de Thiago Finch. Esta entrega é uma aplicação metodológica dentro deste projeto; não representa instalação nem execução do software MegaBrain, ingestão automatizada de especialistas ou clonagem cognitiva.

## 1. Base de conhecimento disponível
Fontes usadas nesta revisão:
- Protótipo atual em `index.html`.
- Contexto fornecido na conversa: a página será apresentada a Manoel, ligado à SV Engenharia; o protótipo deve permanecer em pasta separada no repositório da FBSJ.
- Documentação pública do projeto Mega Brain: https://github.com/thiagofinch/mega-brain

Não foram fornecidos documentos institucionais da SV Engenharia, lista oficial de serviços, fotos de obras, dados de contato, endereço, registros profissionais ou depoimentos. Portanto, nenhum desses dados deve ser presumido.

## 2. Conselho de revisão (Conclave)

### Diretor de Marketing (CMO)
- Posicionar a página em torno das necessidades do cliente, não apenas de uma lista genérica de serviços.
- Usar linguagem objetiva e orientada a benefícios, sem prometer resultados não comprovados.
- Priorizar uma mensagem principal e uma chamada para orçamento.

### Diretor de Receita (CRO)
- O objetivo principal deve ser gerar contatos comerciais qualificados.
- O CTA precisa levar a um canal real e funcional (WhatsApp, telefone ou formulário).
- Sem canal de contato confirmado, a página ainda não está pronta para uma campanha de aquisição.

### Especialista em UX/UI
- Manter navegação curta, leitura rápida e boa experiência mobile.
- Exibir serviços, portfólio e contato em ordem lógica.
- Substituir imagens genéricas por fotos reais autorizadas antes da publicação comercial.

### Especialista em SEO
- Cada serviço confirmado deve ter texto próprio e específico.
- Incluir cidade/região de atendimento somente após confirmação.
- Adicionar dados estruturados locais apenas com razão social/nome comercial, endereço e contatos corretos.
- Evitar páginas e palavras-chave que anunciem serviços não prestados.

### Crítico metodológico
- A lista atual de serviços (engenharia civil, instalações elétricas, hidráulicas, projetos e reformas) é ilustrativa e não foi validada pela empresa.
- As imagens do portfólio são ilustrativas; não podem ser apresentadas como obras executadas pela SV Engenharia.
- Não há evidência para alegações de tempo de mercado, quantidade de obras, certificações, equipe, garantias ou diferenciais técnicos.

### Advogado do diabo
- Uma página visualmente bonita, mas com serviços genéricos e sem contato funcional, pode reduzir a confiança em vez de gerar negócios.
- Publicar fotos de banco de imagens como se fossem projetos próprios criaria risco de comunicação enganosa.
- Um botão de orçamento que apenas rola até um bloco sem telefone, WhatsApp ou formulário não conclui a conversão.

### Sintetizador
A estrutura visual atual é uma boa base de apresentação, mas ainda é um protótipo. A maior melhoria comercial não é adicionar mais efeitos visuais: é substituir conteúdo provisório por informações verificadas e conectar o CTA a um canal real.

## 3. Prioridades para a próxima versão

| Prioridade | Ação | Critério de aceite |
|---|---|---|
| P0 | Confirmar serviços realmente oferecidos | Lista aprovada por Manoel |
| P0 | Adicionar WhatsApp/telefone/e-mail | Testar clique e recebimento |
| P0 | Trocar imagens ilustrativas | Fotos reais autorizadas ou identificação explícita de imagem ilustrativa |
| P1 | Escrever apresentação institucional | Texto aprovado pela empresa |
| P1 | Informar região de atendimento | Cidade/UF confirmadas |
| P1 | Incluir projetos/cases | Descrição, fotos e autorização |
| P2 | SEO local e dados estruturados | Dados comerciais completos e consistentes |
| P2 | Medição de conversões | Evento de clique/contato validado |

## 4. Dados necessários para fechar a versão comercial
1. Nome oficial que deve aparecer no site.
2. Serviços que a SV Engenharia realmente executa.
3. Cidade e região de atendimento.
4. WhatsApp e e-mail comercial.
5. Fotos reais de obras/projetos (se houver).
6. Diferenciais comprováveis, registros e certificações que a empresa autorize divulgar.

## 5. Regra de governança
Não publicar como fato nenhum serviço, projeto, certificação, depoimento, número, endereço ou resultado que não tenha sido confirmado pela SV Engenharia. O protótipo permanece isolado em `sv-engenharia/` e não altera a página principal da FBSJ.
