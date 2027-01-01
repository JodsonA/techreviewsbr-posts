# TechReviewsBR: posts do @techreviewsbroficial

O Claude cria os pacotes, o Muse confere e agenda, e o Jodson autoriza. **Nada é agendado sem o ok do Jodson.** Nunca publicar em @jodson.alves.

## Fluxo
1. O Claude envia uma pasta nova em `posts/` com `"status": "pendente"`.
2. O Muse confere formato, ordem, legenda e fatos contra as fontes, e mostra ao Jodson.
3. Com o ok, o Muse muda para `autorizado`, preenche `approved_by`, agenda e muda para `agendado`.
4. Depois do horário, o Muse muda para `publicado` e anota o link em `notes`.
5. Se o Jodson recusar, o status vira `recusado`, com o motivo em `notes`.

Se a autorização chegar depois do horário, o Muse pergunta ao Jodson qual é o novo horário. Não publica sozinho.

## Horários (America/Sao_Paulo)
| Lote | No repositório até | Publicação |
|---|---|---|
| Manhã | 06:30 | 07:00 e 12:00 |
| Tarde | 17:00 | 18:30 e 20:30 |

Pautas fixas e horários reservados: `calendario.md`.

## Pasta do post
`posts/AAAA-MM-DD-HHMM-slug-curto/` com `post.json` e as mídias.

```json
{
  "account": "techreviewsbroficial",
  "publish_at": "2027-01-02T12:00:00-03:00",
  "format": "carousel",
  "category": "noticia",
  "cards": ["card1.png", "card2.png", "card3.png"],
  "caption": "Legenda completa, com hashtags.",
  "topic": "Assunto em uma linha",
  "sources": ["https://..."],
  "status": "pendente",
  "approved_by": "",
  "notes": "Avisos para o Jodson e o Muse"
}
```
Reel: `"format": "reel"`, `"cards": ["video.mp4"]` e `"cover": "capa.jpg"`.

## Cores por categoria
| `category` | Uso | Cor | Fundo |
|---|---|---|---|
| `noticia` | Notícias | Amarelo `#ffc21f` | Azul-marinho `#101c3d` |
| `dica` | Dicas e checklists | Ciano `#3fd8ff` | Petróleo `#07293a` |
| `podcast` e `top5` | Cortes do podcast e Top 5 | Roxo `#b98aff` | Roxo-escuro `#26104d` |
| `jogo` | Jogos e reviews | Rosa `#ff7ac6` | Vinho `#3a0f2e` |

## Personagens
- **Gadw (Jodson):** aparece em todos os posts.
- **Hollow (Luiz):** só em `podcast` e `top5`.

## Gerar e conferir os cards
```
python3 kit/gerar_cards.py roteiro.json posts/AAAA-MM-DD-HHMM-slug
python3 kit/validar.py posts/AAAA-MM-DD-HHMM-slug
```
Precisa de Python com `playwright` e Chrome ou Chromium. A folha de conferência sai em `/tmp/conferencia.png`.

Exemplo de `roteiro.json`:
```json
{"categoria": "noticia", "etiqueta": "Celular", "data": "02/01/2027", "cards": [
  {"tipo": "capa", "titulo": "Manchete curta", "texto": "O que muda pra você", "pose": "surpreso", "objeto": "celular", "tela": {"icone": "alerta", "texto": "Aviso"}},
  {"tipo": "dado", "numero": "471 MIL", "titulo": "O que é o número", "texto": "Contexto em uma frase", "pose": "serio", "objeto": "placa", "tela": {"icone": "subindo", "valor": "+20%"}, "fonte": "Nome do site"},
  {"tipo": "texto", "ordem": "1", "titulo": "Na prática", "texto": "O que fazer ou evitar", "pose": "explicando", "objeto": "golpista", "fonte": "Nome do site"},
  {"tipo": "final", "titulo": "Pergunta de sim ou não?", "texto": "Comenta aí.", "pose": "comemorando", "botao": "Salva"}
]}
```
- **tipo:** `capa`, `dado`, `texto` (o `ordem` é opcional), `final`
- **pose:** `feliz`, `surpreso`, `serio`, `pensando`, `explicando`, `comemorando`
- **objeto:** `nenhum`, `celular`, `placa`, `cadeado`, `controle`, `oculos`, `foguete`, `robo`, `golpista`, `moeda`
- **tela** (só em `celular` e `placa`): `icone`, `valor`, `texto` ou `arquivo` (SVG ou PNG próprio)
- **icone:** check, x, alerta, moeda, play, coracao, cadeado, nuvem, download, chat, subindo, descendo, estrela, fone, teclado, carro, bateria, wifi, camera, chip, relogio, lupa, escudo, controle, satelite, pessoas, tv
- **hollow:** `true` mostra o Hollow na capa e no final, só em `podcast` e `top5`

`kit/fontes-3d/` guarda o código dos personagens e dos vídeos.

## Regras de conteúdo
- Confirmar cada fato em fonte recente e citar a fonte no card ou no `post.json`.
- Não inventar experiência, teste ou opinião de uso do Jodson. Pontos fortes e fracos vêm dele.
- Preço e promoção só com a data de conferência em `notes`.
- Link de afiliado: avisar na legenda.
- Jogos: os mais bem avaliados do mês anterior, lançados na Steam, Epic ou Play Store, com a nota pesada pelo volume de avaliações.
- Sem logos, personagens famosos, arte oficial ou imagens baixadas da internet.
- Legenda de até 2.200 caracteres, com chamada para salvar nos checklists e pergunta fácil no fim das notícias.
