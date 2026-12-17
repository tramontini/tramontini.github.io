---
layout: ../../Post.astro
title: "Quando o histórico ocupa o espaço da resposta"
date: "2026-12-17"
description: "Uma conta simples para entender a janela de contexto de uma IA."
---

Você cola uma conversa longa no chat e pede um resumo detalhado. Quanto espaço ainda há para o modelo escrever?

## Faça a conta de trás para frente

Imagine um modelo com uma janela compartilhada de 8.192 tokens. Um token é um pedaço de texto que pode representar uma palavra, parte dela ou até um sinal de pontuação.

Se a resposta precisa de até 2.048 tokens, a entrada pode ocupar no máximo 6.144. Desconte mais 1.024 para as instruções e a pergunta. Restam **5.120 tokens para o histórico**.

Com 6.000 tokens de conversa, seria preciso cortar 880 para manter a reserva. Por onde começar?

## O que vale guardar?

Em uma conversa sobre um erro de código, por exemplo, eu manteria a mensagem de erro completa, o trecho que falha e o resultado das tentativas anteriores. As cinco versões antigas do mesmo arquivo são boas candidatas ao corte.

[Experimente mudar o tamanho do histórico no Lab](/lab/) e veja em que ponto a reserva deixa de caber.
