# GitHub Actions — перевірка захисту main

Активний ruleset вимагає pull request, актуальну відносно `main` гілку і зелені перевірки `UI lint (ESLint)`, `UI types (vue-tsc)` та `UI build (Vite)`. Застарілі схвалення скидаються після нових комітів. Force-push і видалення `main` заборонені. Список винятків порожній. Для індивідуальної роботи мінімальна кількість схвалень дорівнює нулю. [Ruleset](https://github.com/IgroIhroc/wishlist-ui/rules/28691007)

## Блокування злиття

1. У демонстраційному PR не проходить обов’язкова перевірка. GitHub показує `Required checks failing`, а `Merge pull request` заблокована. [Pull request #2](https://github.com/IgroIhroc/wishlist-ui/pull/2)

   ![Обов’язкова перевірка UI червона, кнопка злиття заблокована](assets/blocked.jpg)

2. ESLint показав помилку `no-debugger` у `src/ci-probe.ts:1:1` через навмисно доданий `debugger`. [Журнал ESLint](https://github.com/IgroIhroc/wishlist-ui/actions/runs/47191718929/job/144558725956#step:5:10)

   ![Рядок no-debugger у журналі GitHub Actions](assets/error.jpg)

3. Після видалення `debugger` обов’язкові перевірки пройшли і `Merge pull request` стала активною в тому самому PR.

   ![Той самий PR після виправлення, кнопка злиття активна](assets/passed.jpg)

## Вимірювання кешу

Дві спроби одного прогону на тому самому коміті. Час узято з поля `Total duration` на сторінках GitHub Actions.

| Прогін | Час |
| --- | --- |
| [Без кешу](https://github.com/IgroIhroc/wishlist-ui/actions/runs/47190553416/attempts/1) | 1 хв 05 с |
| [З кешем](https://github.com/IgroIhroc/wishlist-ui/actions/runs/47190553416/attempts/2) | 1 хв 19 с |

Найдовший крок — `Set up Node.js`, до 7 с без кешу і 6 с з кешем.

У першій спробі `UI lint (ESLint)` створив кеш npm. Під час повторного прогону кеш відновився, встановлення залежностей у цьому job’і скоротилося з 4 до 3 с, а загальний прогін тривав на 14 с довше. [Перший журнал](https://github.com/IgroIhroc/wishlist-ui/actions/runs/47190553416/job/144554543447), [повторний журнал](https://github.com/IgroIhroc/wishlist-ui/actions/runs/47190553416/job/144556117790)
