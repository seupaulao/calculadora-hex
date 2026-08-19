# Implementação: Calculadora Hexadecimal/Binária Mobile First

Você é um desenvolvedor sênior especializado em **Ionic + React + TypeScript**, com experiência em aplicações mobile-first, componentes reutilizáveis, UX mobile e testes automatizados.

Implemente uma aplicação de calculadora numérica focada em **Hexadecimal**, com conversão instantânea para **Decimal** e **Binário**.

A aplicação deve ter uma aparência moderna, simples e agradável, com foco principal em dispositivos móveis.

---

# 1. Stack obrigatória

Utilize:

* Ionic
* React
* TypeScript
* Vite
* CSS/SCSS
* Ionic Icons
* Vitest para testes unitários

Não utilize bibliotecas externas de calculadora matemática sem necessidade.

A lógica de conversão e operações deve ser implementada na aplicação.

Utilize componentes do Ionic sempre que fizer sentido.

---

# 2. Objetivo da aplicação

Criar uma calculadora cujo modo principal seja **Hexadecimal**.

O usuário deverá conseguir:

* Digitar números hexadecimais.
* Utilizar os dígitos `0-9`.
* Utilizar os dígitos `A-F`.
* Somar valores hexadecimais.
* Subtrair valores hexadecimais.
* Multiplicar valores hexadecimais.
* Dividir valores hexadecimais.
* Utilizar números com mais de um dígito.
* Visualizar o resultado em hexadecimal.
* Converter o valor atual para decimal com uma única ação.
* Converter o valor atual para binário com uma única ação.
* Alternar entre hexadecimal, decimal e binário sem perder o valor matemático.

A calculadora deve trabalhar internamente com valores numéricos seguros e fazer a formatação para hexadecimal/binário/decimal somente na apresentação.

---

# 3. Conceito principal da calculadora

O **Hexadecimal é o modo principal**.

Exemplo:

```text
Entrada:

A5 + 1F

Resultado:

C4
```

O usuário não precisa converter manualmente os números.

Outro exemplo:

```text
FF + 01 = 100
```

Outro:

```text
A0 - 0F = 91
```

Outro:

```text
0A * 0F = 96
```

Outro:

```text
64 / 04 = 19
```

Todos os valores acima devem ser interpretados como hexadecimal.

---

# 4. Conversões

A aplicação deverá disponibilizar funções de conversão rápida.

Exemplo:

```text
HEX
FF
```

Ao pressionar a função decimal:

```text
DEC
255
```

Ao pressionar a função binária:

```text
BIN
11111111
```

As conversões devem representar exatamente o mesmo valor.

## Regra importante

A conversão deve ser uma operação de visualização.

Não deve existir perda de informação.

Por exemplo:

```text
HEX: FF
DEC: 255
BIN: 11111111
```

Representam exatamente o mesmo número.

---

# 5. Operadores

Implementar:

```text
+
-
×
÷
```

Os operadores devem funcionar sobre valores hexadecimais.

Exemplo:

```text
A + B
```

Resultado:

```text
15
```

Porque:

```text
0xA + 0xB = 0x15
```

---

# 6. Divisão

A divisão deve trabalhar com inteiros.

Exemplo:

```text
A / 2 = 5
```

Se a divisão não for inteira, utilizar divisão inteira, descartando a parte fracionária.

Exemplo:

```text
5 / 2 = 2
```

Em hexadecimal:

```text
5 / 2 = 2
```

Não exibir números decimais com ponto na calculadora hexadecimal.

---

# 7. Números negativos

A calculadora deve suportar resultados negativos.

Exemplo:

```text
5 - A = -5
```

O resultado deverá ser apresentado como:

```text
-5
```

O sinal `-` não deve ser confundido com o operador de subtração quando estiver no início de um número.

---

# 8. Interface mobile-first

A interface deve ser projetada primeiro para smartphones.

Prioridades:

1. Tela de celular.
2. Tablet.
3. Desktop.

A calculadora deve ocupar praticamente toda a área disponível da tela no mobile.

Evitar elementos pequenos.

Os botões devem ser confortáveis para toque.

Utilizar dimensões adequadas para touch, preferencialmente:

```text
min-height: 52px
```

ou maior.

---

# 9. Tema visual

Utilize uma aparência clara.

O fundo principal deverá utilizar **rosa pastel**.

Exemplo conceitual:

```text
background:
#FCE7F3
```

ou tonalidade semelhante.

Não é obrigatório utilizar exatamente essa cor, mas a aparência geral deve ser:

* clara;
* suave;
* moderna;
* minimalista;
* feminina/neutra;
* com bastante contraste entre display e teclado.

Utilizar tons claros para os elementos da interface.

---

# 10. Layout

A tela deverá possuir aproximadamente esta estrutura:

```text
┌───────────────────────────────┐
│        HEX CALCULATOR         │
│                               │
│ ┌───────────────────────────┐ │
│ │ HEX                       │ │
│ │                    FF    │ │
│ │ DEC                  255 │ │
│ │ BIN             11111111 │ │
│ └───────────────────────────┘ │
│                               │
│    [ HEX ] [ DEC ] [ BIN ]   │
│                               │
│  [ A ] [ B ] [ C ] [ ÷ ]     │
│  [ D ] [ E ] [ F ] [ × ]     │
│  [ 7 ] [ 8 ] [ 9 ] [ − ]     │
│  [ 4 ] [ 5 ] [ 6 ] [ + ]     │
│  [ 1 ] [ 2 ] [ 3 ] [ = ]     │
│  [ 0 ] [ ⌫ ] [ AC ]           │
│                               │
└───────────────────────────────┘
```

O layout pode ser ajustado para melhorar a experiência mobile.

---

# 11. Botões

Existem dois tipos visuais de botão.

## 11.1 Números e dígitos

Os botões dos números/dígitos devem ser:

* quadrados;
* bordas arredondadas;
* sombra;
* tamanho confortável;
* visual claro.

Exemplo:

```text
┌──────┐
│  A   │
└──────┘
```

Utilizar `border-radius` moderado.

Não utilizar botões perfeitamente circulares para os números.

---

# 12. Operadores e funções

Os botões de operadores e funções devem ser **circulares**.

Exemplo:

```text
    ╭────╮
    │  + │
    ╰────╯
```

Aplicar sombra.

Operadores:

```text
+
−
×
÷
=
```

Funções:

```text
AC
⌫
HEX
DEC
BIN
```

Podem possuir estilo visual diferenciado dos botões numéricos.

---

# 13. Sombras

Todos os botões devem possuir sombra.

Exemplo conceitual:

```css
box-shadow:
  0 4px 8px rgba(0, 0, 0, 0.12);
```

Ao pressionar um botão, criar um efeito visual semelhante a um botão sendo pressionado.

Exemplo:

```text
normal:
elevação

pressed:
menor elevação
```

Utilizar:

```css
transform: scale(...)
```

ou alteração de `box-shadow`.

A interação deve parecer natural em dispositivos touch.

---

# 14. Display

O display deve ser uma das áreas visualmente mais importantes.

Deve mostrar:

```text
HEX
FF
```

e opcionalmente:

```text
DEC
255

BIN
11111111
```

O valor hexadecimal atual deve possuir maior destaque visual.

Exemplo:

```text
HEX
FF

DEC
255

BIN
11111111
```

O valor principal deve utilizar fonte grande.

Caso o número seja muito grande, implementar `overflow`, redução de fonte ou quebra adequada para evitar que o layout seja destruído.

---

# 15. Conversão rápida

Criar botões de função:

```text
HEX
DEC
BIN
```

Esses botões devem permitir que o usuário altere a representação exibida.

Exemplo:

Estado inicial:

```text
HEX
2A
```

Pressionando:

```text
DEC
```

mostrar:

```text
DEC
42
```

Pressionando:

```text
BIN
```

mostrar:

```text
BIN
101010
```

Pressionando:

```text
HEX
```

voltar para:

```text
HEX
2A
```

O valor matemático interno permanece:

```text
42
```

---

# 16. Entrada hexadecimal

No modo hexadecimal, permitir:

```text
0
1
2
3
4
5
6
7
8
9
A
B
C
D
E
F
```

Não permitir caracteres inválidos.

O teclado hexadecimal deve ser visualmente organizado.

Sugestão:

```text
A B C
D E F
7 8 9
4 5 6
1 2 3
0
```

Os operadores devem ficar em uma coluna ou área separada.

---

# 17. Arquitetura

Organizar o projeto utilizando componentes.

Sugestão:

```text
src/
├── components/
│   ├── CalculatorDisplay.tsx
│   ├── CalculatorKeypad.tsx
│   ├── CalculatorButton.tsx
│   ├── OperatorButton.tsx
│   └── ConversionButtons.tsx
│
├── pages/
│   └── CalculatorPage.tsx
│
├── hooks/
│   └── useCalculator.ts
│
├── services/
│   └── calculator.ts
│
├── utils/
│   ├── conversion.ts
│   └── validation.ts
│
├── types/
│   └── calculator.ts
│
├── theme/
│   └── calculator.css
│
└── App.tsx
```

A estrutura pode ser adaptada se houver uma organização melhor, mas deve manter separação clara entre:

* UI;
* estado;
* regras de negócio;
* conversões;
* validações.

---

# 18. Estado da calculadora

Criar um hook:

```text
useCalculator()
```

Esse hook deverá controlar:

* valor atual;
* valor anterior;
* operador;
* resultado;
* modo de visualização;
* estado de erro;
* operação em andamento.

Exemplo conceitual:

```typescript
type CalculatorBase = 16 | 10 | 2;

interface CalculatorState {
  currentValue: string;
  previousValue: string | null;
  operator: Operator | null;
  displayBase: CalculatorBase;
  error: string | null;
}
```

---

# 19. Regras de negócio

Criar funções independentes para:

```typescript
hexToDecimal()
decimalToHex()
decimalToBinary()
binaryToDecimal()
```

Também criar funções para:

```typescript
add()
subtract()
multiply()
divide()
```

As operações não devem depender diretamente dos componentes React.

Exemplo:

```typescript
add("A", "5") === "F"
```

ou, preferencialmente, trabalhar internamente com uma representação numérica segura.

---

# 20. Representação interna

Sempre que possível, utilizar uma representação numérica interna independente da base exibida.

Exemplo:

```text
Usuário:

FF

Internamente:

255

Display HEX:

FF

Display DEC:

255

Display BIN:

11111111
```

Isso evita bugs de conversão durante operações encadeadas.

---

# 21. Operações encadeadas

A calculadora deve permitir:

```text
A + B + C
```

e:

```text
FF - 10 × 2
```

Para a primeira versão, não é necessário implementar precedência matemática completa.

A calculadora pode trabalhar de forma sequencial:

```text
FF - 10
resultado × 2
```

Entretanto, documentar essa decisão no código.

---

# 22. Botão igual

O botão:

```text
=
```

deve executar a operação pendente.

Exemplo:

```text
A + 5 =
```

Resultado:

```text
F
```

Depois de executar:

```text
F
```

deve se tornar o valor atual.

---

# 23. AC

Implementar:

```text
AC
```

para limpar completamente a calculadora.

Estado esperado:

```text
currentValue = "0"
previousValue = null
operator = null
error = null
```

---

# 24. Backspace

Implementar:

```text
⌫
```

Exemplo:

```text
ABC
```

pressionando backspace:

```text
AB
```

Depois:

```text
A
```

Depois:

```text
0
```

Nunca deixar o display vazio.

---

# 25. Tratamento de erros

Tratar pelo menos:

* divisão por zero;
* entrada inválida;
* resultado inválido;
* overflow;
* valores incompatíveis com a base atual.

Para divisão por zero:

```text
Error
Division by zero
```

ou uma mensagem equivalente.

Depois de `AC`, o estado deve voltar ao normal.

---

# 26. Responsividade

No mobile:

* utilizar praticamente toda a largura;
* keypad grande;
* botões confortáveis;
* display grande.

No tablet:

* limitar a largura máxima da calculadora.

No desktop:

* centralizar a calculadora.

Exemplo:

```css
.calculator {
  width: 100%;
  max-width: 480px;
  margin: 0 auto;
}
```

Não deixar a calculadora ocupar uma largura exagerada em monitores grandes.

---

# 27. Acessibilidade

Todos os botões devem possuir:

```text
aria-label
```

quando o símbolo sozinho não for suficientemente descritivo.

Exemplo:

```text
aria-label="Somar"
aria-label="Subtrair"
aria-label="Multiplicar"
aria-label="Dividir"
aria-label="Converter para decimal"
aria-label="Converter para binário"
```

Garantir contraste adequado.

Não depender apenas de cor para indicar estado.

---

# 28. Animações

Adicionar pequenas animações para:

* pressionar botão;
* alterar valor;
* alterar base;
* apresentar resultado.

As animações devem ser rápidas e discretas.

Evitar animações excessivas.

---

# 29. Tema Ionic

Utilizar corretamente o sistema de tema do Ionic.

Criar variáveis CSS para facilitar manutenção.

Exemplo:

```css
:root {
  --calculator-background: #fce7f3;
  --calculator-surface: #fff7fb;
  --calculator-button: #ffffff;
  --calculator-text: #3f2936;
  --calculator-shadow: rgba(0, 0, 0, 0.12);
}
```

As cores podem ser refinadas para obter uma aparência profissional.

---

# 30. Testes unitários

Criar testes para a lógica principal.

Testar pelo menos:

### Conversão

```text
FF → 255
255 → FF
FF → 11111111
11111111 → FF
```

### Soma

```text
A + 5 = F
FF + 1 = 100
```

### Subtração

```text
A - 5 = 5
10 - 1 = F
```

### Multiplicação

```text
A × 2 = 14
F × F = E1
```

### Divisão

```text
A / 2 = 5
FF / 3 = 55
```

### Erros

```text
10 / 0
```

deve produzir erro.

Também testar:

* AC;
* backspace;
* conversão HEX → DEC → BIN → HEX;
* números negativos.

---

# 31. Testes de componentes

Criar testes para verificar:

* botão hexadecimal;
* botão de operador;
* botão de conversão;
* display;
* interação básica da calculadora.

Exemplo:

```text
clicar A
clicar +
clicar B
clicar =
```

deve resultar em:

```text
15
```

---

# 32. Experiência do usuário

A experiência deve ser semelhante a uma calculadora de smartphone, porém especializada em hexadecimal.

O usuário não deve precisar entender detalhes técnicos de JavaScript, conversões ou bases numéricas.

A interação deve ser imediata.

Evitar:

* modais desnecessários;
* telas adicionais;
* menus complexos;
* configurações desnecessárias.

A calculadora deve abrir diretamente na tela principal.

---

# 33. Persistência

Não é necessário implementar backend.

Não utilizar banco de dados.

Não é necessário login.

A aplicação deve funcionar completamente offline.

---

# 34. PWA

Estruturar o projeto de maneira que futuramente possa funcionar como PWA.

Não é necessário implementar funcionalidades de instalação nesta primeira versão, mas evitar decisões arquiteturais que dificultem isso.

---

# 35. Critérios de aceite

A implementação somente estará concluída quando:

* [ ] O projeto executar com `npm install`.
* [ ] O projeto executar com `npm run dev`.
* [ ] A aplicação abrir diretamente na calculadora.
* [ ] A interface funcionar corretamente em telas mobile.
* [ ] O fundo utilizar rosa pastel.
* [ ] A interface utilizar tema claro.
* [ ] Os botões numéricos forem quadrados com bordas arredondadas.
* [ ] Os operadores forem circulares.
* [ ] Todos os botões possuírem sombra.
* [ ] Existir feedback visual ao pressionar os botões.
* [ ] Hexadecimal aceitar `0-9` e `A-F`.
* [ ] Soma funcionar.
* [ ] Subtração funcionar.
* [ ] Multiplicação funcionar.
* [ ] Divisão funcionar.
* [ ] Divisão por zero ser tratada.
* [ ] AC funcionar.
* [ ] Backspace funcionar.
* [ ] Conversão HEX → DEC funcionar.
* [ ] Conversão HEX → BIN funcionar.
* [ ] Conversão DEC → HEX funcionar.
* [ ] Conversão BIN → HEX funcionar.
* [ ] Números negativos funcionarem.
* [ ] Operações encadeadas funcionarem.
* [ ] O display não quebrar com números grandes.
* [ ] Os componentes possuírem responsabilidades bem definidas.
* [ ] A lógica matemática não ficar dentro dos componentes visuais.
* [ ] Os testes unitários serem implementados.
* [ ] Os testes passarem.
* [ ] Não existirem erros no console do navegador.
* [ ] Não existirem warnings relevantes do React/Ionic.

---

# 36. Forma de execução da implementação

Não tente implementar tudo em um único componente.

Execute a implementação em etapas.

## Task 1 — Estrutura

Criar/configurar:

```text
Ionic + React + TypeScript + Vite
```

Garantir que o projeto execute.

## Task 2 — Modelo e regras matemáticas

Implementar:

```text
conversion.ts
calculator.ts
validation.ts
types/
```

Criar testes unitários.

Não implementar UI ainda.

## Task 3 — Hook

Criar:

```text
useCalculator()
```

Integrar as regras matemáticas ao estado React.

Criar testes.

## Task 4 — Display

Implementar:

```text
CalculatorDisplay
```

Mostrar:

```text
HEX
DEC
BIN
```

com destaque para o modo atualmente selecionado.

## Task 5 — Botões

Implementar componentes reutilizáveis:

```text
CalculatorButton
OperatorButton
ConversionButtons
```

Criar os estilos de:

* botão quadrado;
* botão circular;
* sombra;
* pressed state.

## Task 6 — Keypad

Criar:

```text
CalculatorKeypad
```

Organizar os botões hexadecimal e operadores.

## Task 7 — Página

Criar:

```text
CalculatorPage
```

Integrar:

```text
Display
ConversionButtons
Keypad
```

## Task 8 — Tema

Aplicar:

* rosa pastel;
* tema claro;
* sombras;
* tipografia;
* espaçamento;
* responsividade.

## Task 9 — Mobile UX

Testar principalmente:

```text
360 × 640
375 × 667
390 × 844
412 × 915
```

Garantir que não exista scroll horizontal.

## Task 10 — Testes

Executar todos os testes.

Corrigir qualquer falha.

## Task 11 — Build

Executar:

```bash
npm run build
```

Corrigir todos os erros.

## Task 12 — Revisão final

Verificar:

* arquitetura;
* UX;
* acessibilidade;
* responsividade;
* matemática;
* conversões;
* testes;
* console;
* build.

---

# 37. Regra importante para o agente de código

Não simplifique a implementação removendo funcionalidades solicitadas.

Não substitua Ionic por HTML puro sem necessidade.

Não coloque toda a aplicação em `App.tsx`.

Não coloque toda a lógica matemática nos componentes React.

Não utilize `eval()` para calcular expressões.

Não utilize bibliotecas externas para executar operações básicas.

Não implemente a conversão apenas visualmente: o valor matemático deve permanecer consistente entre HEX, DEC e BIN.

Priorize código:

* simples;
* legível;
* testável;
* tipado;
* modular;
* reutilizável.

Ao finalizar, forneça um resumo dos arquivos criados/modificados e dos testes executados.
