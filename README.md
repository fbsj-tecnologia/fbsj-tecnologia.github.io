# Site institucional — FBSJ Tecnologia

Site institucional estático em HTML, CSS e JavaScript, sem etapa de build. O conteúdo comercial está organizado em páginas independentes e páginas de serviço.

## Estrutura

- `index.html`: página inicial.
- `solucoes/index.html`: visão geral das frentes de atuação.
- `diagnostico/index.html`: diagnóstico digital interativo.
- `demonstracoes/index.html`: demonstrações interativas.
- `desenvolvimento-sistemas/index.html`: desenvolvimento sob medida.
- `integracao-sistemas-apis/index.html`: integrações e APIs.
- `modernizacao-sistemas-legados/index.html`: modernização de sistemas legados.
- `automacao-processos/index.html`: automação de processos.
- `politica-de-privacidade.html`: política de privacidade.
- `404.html`: página de erro.
- `assets/css/`: folhas de estilo.
- `assets/js/main.js`: navegação, interações, animações e formulário.
- `assets/img/`: logotipo, ícones e imagens.
- `sitemap.xml` e `robots.txt`: recursos de SEO.

## Desenvolvimento e homologação

- Branch de desenvolvimento: `reformulacao-site-comercial`.
- Snapshot preparado para homologação: `homologacao-site`.
- Branches são versões do código no GitHub; não são, por si só, endereços de pré-visualização navegáveis.
- A homologação pública exige configurar uma hospedagem de preview (por exemplo, Vercel) conectada ao repositório, ou configurar um ambiente de Pages separado. Isso ainda não foi configurado nesta etapa.
- A branch `main` é a produção atual e não foi alterada nesta preparação.

Consulte [HOMOLOGACAO.md](HOMOLOGACAO.md) para o roteiro de testes e aprovação.

## Formulário de contato

O formulário principal tenta enviar via EmailJS quando as credenciais estiverem configuradas; como alternativa, utiliza o endpoint AJAX do FormSubmit para encaminhar as mensagens ao e-mail institucional. A entrega real deve ser validada em homologação, incluindo confirmação da ativação do FormSubmit, se solicitada pelo serviço.

## Publicação

Não publique a branch de homologação no domínio oficial. Após a aprovação, as alterações deverão ser promovidas para produção por um processo explícito de revisão e merge. Não faça merge automático.
