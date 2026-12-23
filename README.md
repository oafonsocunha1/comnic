# comNIC

Ferramentas da comunicação da NIC Sede e da CNCT (Itapeva). *Nunca perca Jesus de vista.*

## O que tem aqui

- `app/`: o app **ComNIC 2027**, um painel de demandas, agenda e peças.
  - `app.tpl.html` é o modelo.
  - `comunic-app.html` é a versão montada com os eventos de `raw.txt`.
  - `testes/` guarda os scripts Playwright usados para conferir o app.
- `dados/`: cópia dos dados do app (`db/ajustes`, `db/eventos`) e da agenda (`agenda/`). Os nomes de voluntários foram trocados por "Voluntário N".
- `video/`: scripts de vídeo.
  - `legenda_rezpector.py` gera a legenda animada estilo CNCT (arquivo .ass): fonte Rezpector, letras juntas, palavra cantada em verde-limão com brilho. Uso: `python3 legenda_rezpector.py 150`, depois `ffmpeg ... -vf "ass=leg.ass:fontsdir=..."`.
  - `extrair_legenda.py` e `remover_legenda_antiga.py` tiram uma legenda gravada no vídeo.
  - `inpaint.py` remove um logo.
- `paginas/fluxo-comunic.html`: o fluxo de trabalho da ComNIC.

## O que não fica aqui

- **Vídeos:** ficam no Drive e no Metricool, porque o repositório é público e eles mostram rostos de jovens.
- **Fonte Rezpector:** a versão demo é só para uso pessoal. Para posts, compre a licença em [MyFonts](https://myfonts.com/fonts/garisman-studio/rezpector) ou na [Garisman](http://www.garisman.com).
- **Chaves, senhas e links privados.**
