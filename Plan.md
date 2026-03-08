# Starseeker MVP Plan (Vertical Slice)

## Правило исполнения для всех майлстоунов
- **Stop-and-fix:** если любая команда валидации падает, исправить причину до зелёного состояния и только потом переходить к следующему майлстоуну.

## M1. Bootstrap: пустой проект запускается
**Acceptance criteria**
- Инициализированы клиент (`Vite + Three.js`) и сервер (`Node.js + ws`) в одном репозитории.
- В корне есть npm-скрипты: `dev` (клиент + сервер), `build` (сборка клиента + проверка сервера), `check` (проверка сервера).
- Локальный запуск поднимает клиент и сервер без ошибок.
- Клиент подключается к `ws://localhost:8081` и показывает статус подключения.

**Validation commands**
```bash
npm install
npm run dev
npm run build
npm run check
```

## M2. Базовая 3D-сцена и локальный полёт
**Acceptance criteria**
- В браузере рендерится 3D-сцена (космос + простая станция/ориентир).
- Игрок управляет кораблём (минимум: тяга + поворот).
- Отображаются HUD-поля: скорость, cargo, score (пока локально).

**Validation commands**
```bash
npm run dev
npm run build
```

## M3. Игровой сервер и симуляция тика
**Acceptance criteria**
- Сервер держит одну комнату/сектор.
- Есть тик-цикл и authoritative игровое состояние.
- Клиент подключается по WebSocket и получает снапшоты состояния.

**Validation commands**
```bash
npm run dev
npm run build
```

## M4. Реалтайм-мультиплеер (видимость игроков)
**Acceptance criteria**
- Минимум два клиента видят друг друга.
- Репликация позиции/поворота работает стабильно.
- На клиенте есть интерполяция/сглаживание удалённых игроков.

**Validation commands**
```bash
npm run dev
npm run build
```

## M5. Станция и сдача добычи
**Acceptance criteria**
- В мире есть станция с зоной сдачи.
- Игрок может вернуться и сдать накопленный cargo.
- Score изменяется только по серверной логике.

**Validation commands**
```bash
npm run dev
npm run build
```

## M6. Базовый бонус: spawn → pickup → counter
**Acceptance criteria**
- Сервер спавнит минимум один тип бонуса.
- Клиент видит бонусы и может их подбирать.
- Cargo/score/counter обновляются корректно и сервер-авторитетно.

**Validation commands**
```bash
npm run dev
npm run build
```

## M7. Источники спавна v1 (drift + hotspot)
**Acceptance criteria**
- Реализован дрейфующий спавн (drift-loot) в упрощённом виде.
- Реализованы hotspot-зоны (минимум 3), мигрирующие каждые N минут.
- Логи сервера подтверждают работу правил спавна.

**Validation commands**
```bash
npm run dev
npm run build
```

## M8. События мира v1 (comet trail + anomaly)
**Acceptance criteria**
- Comet trail генерирует временную линию бонусов (интервал 5–10 минут, настраиваемый).
- Anomaly появляется редко и даёт сильный временный эффект.
- События синхронизированы для всех клиентов через сервер.

**Validation commands**
```bash
npm run dev
npm run build
```

## M9. Эффекты MVP (минимум 5)
**Acceptance criteria**
- Есть 5 эффектов: Turbo, Shield, Magnet, Ping, Jammer.
- Эффекты имеют фиксированную длительность и серверную валидацию.
- Базовые UI-индикаторы эффекта присутствуют.

**Validation commands**
```bash
npm run dev
npm run build
```

## M10. Party-код + полировка вертикального среза
**Execution note**
- Для узких диффов и стабильной приёмки M10 допускается выполнять двумя подпунктами: `M10a` (party-code join/spawn near friend) и `M10b` (final MVP polish + acceptance pass).

**Acceptance criteria**
- Игрок может войти по party-коду и заспавниться рядом с лидером/другом.
- Полный цикл работает: spawn → fly → collect → return → deposit.
- `Documentation.md` содержит рабочую инструкцию запуска и актуальный журнал решений.
- MVP соответствует Definition of Done из `Prompt.md`.

**Validation commands**
```bash
npm run dev
npm run build
```
