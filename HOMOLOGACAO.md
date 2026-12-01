# Homologação — FBSJ Tecnologia

## Objetivo

Validar a versão comercial do site antes de qualquer promoção para produção.

## Ambiente

- Branch de referência: `homologacao-site`.
- Branch de desenvolvimento de origem: `reformulacao-site-comercial`.
- Produção: `main` / domínio oficial.
- Estado desta preparação: snapshot criado no GitHub; hospedagem de preview ainda não configurada.
- Importante: o endereço da branch no GitHub exibe código-fonte, não o site navegável.

## Roteiro funcional

### Navegação e layout
- [ ] Abrir a página inicial em desktop e celular.
- [ ] Conferir o cabeçalho e o menu hamburger em todas as páginas.
- [ ] Conferir links do menu, rodapé e navegação entre páginas.
- [ ] Confirmar que o WhatsApp aparece somente no botão flutuante inferior, sem CTA duplicado no cabeçalho.
- [ ] Conferir rolagem horizontal, espaçamentos, títulos e cards em larguras de 320, 375, 390, 768 e  desktop.

### Conteúdo comercial
- [ ] Conferir a proposta de valor da página inicial.
- [ ] Conferir os cinco grupos de soluções.
- [ ] Conferir páginas de desenvolvimento, integrações, modernização e automação.
- [ ] Conferir mensagens e links dos CTAs.
- [ ] Conferir dados institucionais e contatos.

### Formulários e interações
- [ ] Enviar formulário de contato com dados de teste autorizados.
- [ ] Confirmar recebimento no e-mail institucional.
- [ ] Testar validação de campos obrigatórios e e-mail inválido.
- [ ] Testar o diagnóstico digital do início ao resultado.
- [ ] Testar abas, botões e interações das demonstrações.
- [ ] Testar accordions de perguntas frequentes.
- [ ] Testar botão flutuante do WhatsApp em dispositivo móvel.

### Acessibilidade e SEO
- [ ] Navegar pelo menu e formulários usando teclado.
- [ ] Conferir foco visível e ordem de tabulação.
- [ ] Conferir leitura dos campos por leitor de tela.
- [ ] Conferir títulos, descrições, canonical, Open Graph e Twitter Cards.
- [ ] Conferir sitemap, robots.txt, favicon e manifesto.
- [ ] Verificar console do navegador e requisições com erro.

## Critérios de aprovação

A versão poderá ser considerada aprovada quando:
1. Os fluxos de navegação e formulários funcionarem.
2. Não houver defeitos visuais impeditivos em celular e desktop.
3. O recebimento de mensagens for confirmado.
4. Os dados institucionais e textos comerciais forem validados.
5. O responsável pelo site der aprovação explícita.

## Registro de defeitos

Para cada defeito, registrar:
- Página e endereço.
- Dispositivo e navegador.
- Passos para reproduzir.
- Resultado esperado.
- Resultado observado.
- Captura de tela, quando possível.

## Publicação

A aprovação de homologação não publica o site. A promoção para produção exige autorização explícita e revisão do diff contra `main`.
