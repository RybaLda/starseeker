# Documentation.md

## Текущий статус
- Дата инициализации: **2026-03-05**.
- Выполнены **M1 (Bootstrap)**, **M2**, **M2.1**, **M2.2**, **M3**, **M3.1**, **M4**, **M5**, **M6**, **M7**, **M8a**, **M8b**, **M9**, **M9.1**, **M10a** и **M10b** из `Plan.md`.
- Репозиторий готов к локальной установке, запуску `dev` (клиент + сервер) и `build`.
- Текущий vertical slice соответствует реализованному MVP: `spawn -> fly -> collect -> return -> deposit`, party-code join/spawn near friend, server-authoritative movement/spawn/scoring/effects.
- Release-pass поверх MVP добавляет:
  - публично-устойчивый WS endpoint resolution (`VITE_WS_URL` -> auto `ws/wss`);
  - профиль пилота (`name`, `shipId`) с синхронизацией между вкладками;
  - 4 варианта корабля;
  - статичный сферический starfield без ложного вращения мира;
  - объёмные hotspot-сферы и 3D-спавн бонусов/событий по всему сектору;
  - видимый 3D flyby кометы с рандомной прямой или дуговой траекторией;
  - расширенный радиус мира и cell-based симуляцию для интернет-релиза;
  - динамический spawn budget, который масштабируется от числа активных игроков;
  - interest-based snapshots, чтобы дальний мир не рендерился и не рассылался целиком;
  - процедурные астероиды, server-authoritative выстрелы и добычу ресурсов из астероидов;
  - компактные status bars для эффектов и событий мира;
  - секторный scanner для базовой 3D-навигации по дому, hotspots, anomaly и другим пилотам;
  - post-release combat contour: authoritative collisions, hull, respawn и реальное расходование `Shield`;
  - глобальный публичный мир по умолчанию + опциональные private rooms по invite-code;
  - сворачиваемая `Crew`-панель, которая не висит постоянно поверх обзора;
  - server-side persistent profile с `profileId`, XP, уровнями, title bands, mission chains и статистикой;
  - multiple discoverable bases, выбор `home base` и teleport между уже открытыми базами;
  - компактную `Career`-панель с разделами `Profile / Contracts / Bases`;
  - тихий аудиослой: ambient music с crossfade и процедурные SFX для UI / blaster / pickup;
  - client-side prediction + reconciliation для локального корабля и interpolation/extrapolation для удалённых кораблей на клиентском timeline.
- Ниже журнал ведётся по майлстоунам: временные debug-решения из ранних этапов помечены как исторические и заменены более поздними шагами.

## Журнал решений

### 2026-03-10 — Post-release: movement jitter fix
- Исправлен root cause визуального jitter локального корабля на публичном сервере:
  - клиент больше не рендерит локальный корабль напрямую по запаздывающему authoritative snapshot buffer;
  - вместо этого используется client-side prediction на том же наборе movement-констант, что и сервер.
- В протокол добавлены поля для reconciliation:
  - `input.seq`
  - `input.clientTimeMs`
  - `players[you].lastInputSeq`
  - `players[you].lastInputClientTimeMs`
  - `players[*].angularVel`
- При получении snapshot локальный клиент:
  - принимает authoritative state как базу;
  - переигрывает все неподтверждённые input changes;
  - плавно корректирует малую ошибку;
  - делает hard snap только при большом рассинхроне.
- Для удалённых игроков interpolation переведена на локальный `performance.now()` timeline клиента вместо сравнения wall-clock часов клиента и сервера.
- Добавлена короткая ограниченная extrapolation удалённых кораблей по `vel/angularVel`, чтобы уменьшить ступенчатость между snapshot-ами.

### 2026-03-05 — Базовая рамка проекта
- Зафиксирован source of truth в `Prompt.md`.
- Выбрана стратегия разработки через майлстоуны в `Plan.md` (10 шагов от bootstrap до вертикального среза).
- Зафиксирован обязательный процесс `stop-and-fix` в `Implement.md`.
- Принято ограничение на MVP: один сектор, одна комната, сервер authoritative для спавна и скоринга.

### 2026-03-05 — M1 Bootstrap завершён
- Добавлена структура `client/` и `server/` с npm workspaces.
- Реализован минимальный `ws` сервер на порту `8081`:
  - логирует подключения;
  - на этапе M1 отправлял `"hello"` при подключении; позже handshake заменён на `welcome`.
- Реализован минимальный клиент `Vite + Three.js`:
  - базовая 3D-сцена (чёрный фон, звёзды-точки, low-poly ориентир);
  - индикатор `server: connected/disconnected`;
  - подключение к `ws://localhost:8081`.
- На корне добавлены скрипты:
  - `npm run dev` — параллельный запуск сервера и клиента;
  - `npm run build` — сборка клиента + проверка сервера;
  - `npm run check` — синтакс-проверка сервера.
- Валидация M1 пройдена:
  - `npm install` ✅
  - `npm run dev` ✅ (сервер `8081`, клиент `5173`, HTTP 200 от `http://localhost:5173`)
  - `npm run build` ✅

### 2026-03-05 — M2 Базовая 3D-сцена и локальный полёт завершён
- В клиенте добавлен локальный полёт корабля:
  - `W/S` — тяга вперёд/назад;
  - `A/D` — yaw (поворот влево/вправо);
  - `Q/E` — roll (крен влево/вправо);
  - `Space` — короткий boost;
  - `Shift` — торможение.
- Добавлена плавная 3rd-person follow-камера за кораблём.
- HUD расширен до полей `Speed`, `Cargo`, `Score`, `Server`.
- Сохранено подключение к WebSocket серверу из M1 и отображение `connected/disconnected`.
- Валидация M2 пройдена:
  - `npm run dev` ✅
  - `npm run build` ✅

### 2026-03-05 — M2.1 Полировка управления и starfield завершена
- Управление переведено на полноценную 3D-ориентацию с кватернионами:
  - исправлены направления `A/D` (yaw) и `Q/E` (roll);
  - `Q/E` теперь даёт накопительное вращение ориентации;
  - добавлен `pitch` на `ArrowUp/ArrowDown`.
- Изменена раскладка:
  - `Shift` — boost;
  - `Space` — brake.
- Тяга `W/S` теперь всегда идёт по forward-вектору текущей ориентации корабля.
- Реализован бесконечный многослойный starfield (3 слоя `THREE.Points`) с параллаксом и пере-центрированием вокруг камеры.
- Валидация M2.1 пройдена:
  - `npm run dev` ✅
  - `npm run build` ✅

### 2026-03-05 — M2.2 Полировка навигации и читаемости сцены завершена
- Исправлен знак и коэффициенты смещения starfield:
  - при движении вперёд звёздные слои текут в ожидаемом направлении;
  - ближний слой двигается быстрее дальнего;
  - бесконечный фон сохранён (пере-центрирование + wrapping).
- В HUD добавлен индикатор ориентации:
  - `Pitch` и `Roll` в градусах;
  - значения берутся из текущего quaternion корабля.
- Добавлен `Home` marker:
  - показывает направление на HOME и дистанцию;
  - если цель вне экрана, маркер прилипает к краю и разворачивается стрелкой;
  - маркер активен только в радиусе `10000` units.
- Космос сделан чуть светлее: мягкий `HemisphereLight` + ослабленные направленные источники.
- Валидация M2.2 пройдена:
  - `npm run dev` ✅
  - `npm run build` ✅

### 2026-03-05 — M3 Игровой сервер и симуляция тика завершён
- Источник истины движения перенесён на сервер:
  - сервер хранит `players[playerId]` с `pos/vel/quat/keys`;
  - симуляция идёт в authoritative tick (`20 Hz`);
  - сервер рассылает снапшоты всем подключённым клиентам.
- Добавлен handshake `welcome` с `playerId`.
- Клиент отправляет только `input.keys`, а позицию/ориентацию/скорость получает из `snapshot`.
- Рендер по-прежнему показывает один корабль (текущего игрока), но структура `players` уже рассчитана на мультиплеер.
- Функциональность M2.2 сохранена: управление, starfield, HUD Pitch/Roll, Home marker, освещение, server status.
- Валидация M3 пройдена:
  - `npm run dev` ✅
  - `npm run build` ✅

### 2026-03-05 — M3.1 Сглаживание server-authoritative движения завершено
- В `snapshot` добавлен серверный timestamp `t` (миллисекунды сервера).
- На клиенте вместо мгновенного применения последнего snapshot добавлен буфер снапшотов.
- Рендер теперь использует `renderTime = now - interpolationDelay`:
  - позиция сглаживается через `lerp`;
  - ориентация сглаживается через `slerp` quaternion.
- При недостатке данных для интерполяции используется аккуратный catch-up к последнему состоянию без резких скачков.
- Валидация M3.1 пройдена:
  - `npm run dev` ✅
  - `npm run build` ✅

### 2026-03-05 — M4 Реалтайм-мультиплеер (видимость игроков) завершён
- На клиенте добавлен рендер удалённых игроков на основе `snapshot.players`.
- Для каждого `remote player` создаётся отдельный low-poly корабль.
- Добавлен жизненный цикл remote ships:
  - создание при появлении нового `playerId` в snapshot;
  - обновление по новым снапшотам;
  - удаление, если `playerId` исчезает из snapshot (disconnect).
- Добавлена интерполяция удалённых игроков:
  - отдельный buffer состояний на игрока;
  - `remoteInterpolationDelay`;
  - `lerp` для позиции и `slerp` для quaternion.
- Локальный игрок не дублируется как remote ship.
- Функции M2.2/M3.1 сохранены (управление, starfield, Home marker, HUD Pitch/Roll, lighting, server status, локальное сглаживание authoritative movement).
- Валидация M4 пройдена:
  - `npm run dev` ✅
  - ручная проверка в 2 окнах: по чеклисту ниже
  - `npm run build` ✅

### 2026-03-05 — M5 Станция и сдача добычи завершён
- Сервер authoritative по экономике первого цикла:
  - у игрока есть `cargo` и `score` в серверном состоянии;
  - при входе в радиус станции сдачи сервер переносит `cargo -> score`.
- Для простого теста M5 выбран узкий вариант: стартовый `cargo > 0` (историческое решение, убрано в M6).
- В snapshot добавлены `cargo` и `score` для каждого игрока.
- На клиенте:
  - HUD `Cargo/Score` берётся из серверного snapshot;
  - добавлена заметная зона депозита вокруг станции;
  - добавлена панель игроков (`Players`) с `cargo/score`, чтобы видеть изменения во второй вкладке.
- Валидация M5 пройдена:
  - `npm run dev` ✅
  - ручная проверка по чеклисту M5 ✅
  - `npm run build` ✅

### 2026-03-05 — M6 Базовый бонус (spawn → pickup → counter) завершён
- Убран временный debug-подход со стартовым `cargo > 0`:
  - новые игроки стартуют с `cargo = 0`.
- Добавлен первый authoritative бонус на сервере:
  - фиксированные точки спавна (`id`, `pos`, `value`, `active`);
  - проверка подбора по радиусу выполняется на серверном тике;
  - при подборе `active=false`, `cargo += value`.
- Snapshot расширен полем `bonuses`, чтобы клиент рендерил мир из серверного состояния.
- На клиенте добавлен минимальный рендер бонусов:
  - активные бонусы видны как отдельные low-poly объекты;
  - при серверном pickup объект исчезает.
- Полный цикл M5+M6:
  - `spawn bonus -> pickup -> cargo растёт -> deposit на станции -> score растёт`.
- Валидация M6 пройдена:
  - `npm run dev` ✅
  - ручная проверка по чеклисту M6 (см. раздел ниже)
  - `npm run build` ✅

### 2026-03-05 — M7 Источники спавна v1 (drift + hotspot) завершён
- Серверный спавн бонусов переведён с полностью статичного режима на динамический:
  - `drift-loot`: у бонуса есть `drift`-вектор, активные бонусы двигаются на каждом server tick;
  - добавлен простой контролируемый world-boundary для drift (без сложной физики).
- Добавлены `hotspots`:
  - минимум 3 зоны (`id`, `pos`, `radius`, `ttlMs`);
  - в базовой версии зоны мигрировали общим таймером; в актуальном release-state это заменено независимым lifecycle;
  - рядом с hotspot спавн происходит чаще (дополнительная попытка спавна на каждый hotspot).
- Сервер authoritative по `spawn/update/pickup`:
  - сервер генерирует бонусы и двигает их;
  - клиент рендерит `snapshot.bonuses` и `snapshot.hotspots`.
- Цикл M5/M6 не сломан:
  - pickup drifting bonus -> `cargo` растёт;
  - в зоне станции `cargo` сдаётся в `score`.
- Валидация M7 пройдена:
  - `npm run dev` ✅
  - ручная проверка по чеклисту M7 (см. раздел ниже)
  - `npm run build` ✅

### 2026-03-05 — M8a Comet trail event v1 завершён
- Добавлено серверное событие `Comet trail` по таймеру:
  - событие стартует авторитетно на сервере;
  - во время события сервер по шагам выкладывает цепочку `comet` бонусов вдоль траектории.
- Для comet бонусов добавлен TTL:
  - если бонус не подобран за время жизни, сервер удаляет его из мира.
- Pickup/deposit цикл сохранён:
  - подбор comet бонуса увеличивает `cargo`;
  - сдача на станции переносит `cargo -> score`.
- Snapshot расширен полем `comet` (`active`, `remainingMs`, `nextAt`) для синхронного статуса на клиентах.
- Клиент рендерит comet бонусы без тяжёлых эффектов:
  - отличает их цветом/размером от обычных;
  - в HUD добавлен компактный статус `Comet: active/idle`.
- Валидация M8a пройдена:
  - `npm run dev` ✅
  - ручная проверка по чеклисту M8a (см. раздел ниже)
  - `npm run build` ✅

### 2026-03-05 — M8b Anomaly event v1 завершён
- Добавлено редкое серверное событие `Anomaly`:
  - спавн по таймеру;
  - аномалия существует ограниченное время (`TTL`) и видна всем клиентам синхронно.
- Выбран один тип эффекта для M8b: `turbo` от anomaly (в M9 интегрирован в общий эффект-каркас).
  - при входе игрока в радиус аномалии она активируется (исчезает из мира);
  - игрок получает временный turbo-эффект (`acceleration`, `boost impulse`, `max speed` множители).
- Эффект authoritative на сервере:
  - сервер хранит активный эффект игрока;
  - сервер завершает эффект по времени без участия клиента.
- Snapshot расширен:
  - `anomaly` состояние мира (`id`, `pos`, `active`, `ttlMs`, `effectType`, `effectDurationMs`);
  - `players[*].effects[]` для HUD и синхронизации между вкладками.
- На клиенте:
  - добавлен простой low-poly визуал anomaly-зоны;
  - добавлены HUD-статусы `Anomaly` и `Effect`.

### 2026-03-08 — Post-release: public world + private rooms
- Room-infrastructure сохранена, но semantics изменены:
  - по умолчанию все новые игроки попадают в один `public` world;
  - дополнительные комнаты создаются только явным действием игрока.
- Добавлены private rooms по invite-code:
  - `Create private` создаёт отдельную комнату;
  - `Join room` переносит игрока в неё;
  - `Public` возвращает игрока в общий мир.
  - `Copy` копирует текущий room code кнопкой, без ручного выделения строки.
- `party join` остаётся рабочим:
  - если лидер в `public`, follower присоединяется в общем мире;
  - если лидер в private room, follower переносится туда и спавнится рядом.
- Crew UI больше не висит постоянно:
  - панель сворачивается;
  - открывается по клику как выпадающее окно;
  - party и room controls живут в одном компактном блоке.

### 2026-03-08 — M9 Эффекты MVP (5 шт.) завершён
- На сервере внедрена единая authoritative-система временных эффектов:
  - `player.effects[type] = { type, source, startsAt, endsAt, data }`;
  - завершение эффектов происходит только на серверном тике по времени.
- Реализованы 5 эффектов MVP:
  - `Turbo`: множители к acceleration/boost impulse/max speed;
  - `Shield`: серверный статус щита с `charges`;
  - `Magnet`: увеличение серверного радиуса подбора бонусов;
  - `Ping`: сервер вычисляет ближайшие бонусы и отдаёт `targetBonusIds`;
  - `Jammer`: удалённые игроки рендерятся ослабленно у других клиентов.
- `Anomaly` встроена в общую effect-system:
  - при активации anomaly сервер назначает общий эффект `turbo` с усиленными множителями.
- Добавлен test corridor эффект-пикапов рядом со станцией (5 фиксированных pickup-объектов с респавном).
- Snapshot расширен:
  - `players[*].effects[]` (`type`, `remainingMs`, `source`, `data`);
  - `effectPickups` для клиентского рендера и ручной проверки.
- На клиенте:
  - HUD и панель игроков показывают активные эффекты;
  - `Ping` подсвечивает серверные ближайшие бонусы;
  - `Jammer` ослабляет отображение удалённого корабля;
  - рендерятся pickup-объекты эффектов.

### 2026-03-08 — M9.1 Polish Magnet effect завершён
- Усилен контраст между обычным и магнитным подбором:
  - обычный pickup radius остался `1.5u`;
  - Magnet pickup radius увеличен до `5.25u`.
- Сервер по-прежнему authoritative:
  - при активном `Magnet` pickup бонусов считается только на сервере, но уже по расширенному радиусу.
- На клиенте добавлен простой визуальный индикатор Magnet:
  - полупрозрачное зелёное кольцо вокруг корабля;
  - видно только во время активного `Magnet`.
- В HUD добавлена строка `Pickup`, чтобы игрок видел текущий рабочий радиус подбора.
- Для удобной ручной проверки magnet pickup вынесен с точки спавна чуть дальше вперёд, чтобы эффект не активировался автоматически при входе в игру.

### 2026-03-08 — M10a Party code join + spawn near friend завершён
- Добавлен минимальный party-code flow без аккаунтов и постоянного хранения:
  - игрок может создать короткий код;
  - другой игрок может ввести код и присоединиться.
- Сервер authoritative хранит mapping `party code -> leaderId`.
- При успешном `join` игрок не остаётся в стартовой точке:
  - сервер подбирает безопасную позицию рядом с лидером;
  - новому игроку копируются `quat` и `vel` лидера, чтобы спавн рядом с движущимся игроком не выглядел как наложение или резкий разлёт.
- При невалидном коде клиент получает понятное сообщение об ошибке.
- Если лидер disconnect, код инвалидируется, а присоединившиеся игроки получают безопасный fallback в `solo`.
- На клиенте добавлена маленькая UI-панель `Party`:
  - `Create`;
  - `Join` по коду;
  - текущий код/роль/статус.

### 2026-03-08 — M10b Final MVP vertical-slice polish and acceptance pass завершён
- Подчищены финальные UI-состояния без изменения механик:
  - party-контролы теперь визуально блокируются при `server disconnected`, чтобы не провоцировать ложные действия;
  - статусы `Party` и HUD оставлены компактными и без дублирования логики.
- Документация приведена к фактическому состоянию проекта:
  - зафиксирован финальный MVP-статус;
  - отмечены исторические debug-шаги, которые были заменены в более поздних майлстоунах;
  - добавлен единый чеклист ручной приёмки vertical slice.
- `Prompt.md`, `Plan.md` и `Documentation.md` сверены с текущей реализацией без добавления post-MVP механик.

### 2026-03-08 — Post-M визуальная полировка пространства и comet flyby
- Убран ложный эффект вращения мира:
  - starfield больше не вращается от позиции камеры и времени;
  - фон остаётся статичным, но бесконечным за счёт сферических слоёв вокруг камеры;
  - станция убрана с постоянного вращения вокруг оси.
- Мир переведён из почти плоского в объёмный:
  - ambient bonuses, drifting bonuses, hotspots, anomaly и comet path теперь спавнятся по всему 3D-объёму сектора;
  - серверный drift и world-boundary для бонусов считаются в 3D, а не только в `XZ`.
- Comet event стал полноценным flyby:
  - следующее событие выбирается сервером в случайном окне времени;
  - траектория строится в случайной точке сектора;
  - траектория бывает либо прямой, либо дуговой (`quadratic bezier`);
  - клиент рендерит видимую голову кометы поверх trail-бонусов.
- Дополнительная полировка comet flyby:
  - повышена вероятность дуговой траектории;
  - усилена кривизна дуги, чтобы пролёт визуально чаще читался как arc, а не как почти прямая;
  - тело кометы сделано заметно ярче и крупнее, с выраженным glow и световым хвостом.
  - trail-бонусы теперь появляются с временным лагом после головы кометы, чтобы читаться как настоящий след, а не как точки впереди пролёта.
- Hotspot-визуал усилен вторым кольцом, чтобы объём зоны лучше читался вне основной плоскости.
- Исправлен turnover лута в hotspots:
  - обычный и hotspot-лут получили ограниченное время жизни;
  - при миграции hotspot-зон старый hotspot-лут помечается на быстрое исчезновение;
  - новые hotspots сразу добирают минимальную плотность лута и продолжают пополняться со временем.

### 2026-03-08 — Post-MVP release pass завершён
- Публичный WS endpoint сделан environment-aware:
  - `VITE_WS_URL` имеет приоритет;
  - в `vite dev` клиент идёт на `ws://localhost:8081`;
  - в production URL собирается автоматически как `ws://` или `wss://` от текущего `window.location` с путём `/ws`.
- Добавлен authoritative profile игрока:
  - `name` с серверной валидацией и сохранением на клиенте в `localStorage`;
  - `shipId` с серверной валидацией и синхронизацией в snapshot.
- Добавлены 4 визуально различимых корабля (`Scout`, `Hauler`, `Interceptor`, `Prospector`) без тяжёлых ассетов.
- Клиент рендерит имена над кораблями через `CanvasTexture -> Sprite`:
  - локальный корабль не закрывается собственной плашкой;
  - remote pilots показываются как простая надпись без тяжёлой карточки;
  - party-member выделен цветом, остальные остаются нейтральными.
- Starfield переведён на сферические слои вокруг камеры, hotspot-зоны стали объёмными сферами.
- Мир расширен для релизного теста:
  - ранний release-pass увеличил радиус мира и вынес hotspots глубже от базы;
  - в актуальном build это уже заменено большим world-radius с cell-based симуляцией;
  - дальние hotspot-зоны вынесены глубже в мир;
  - `DEFAULT_PICKUP_RADIUS = 1.5`;
  - `MAGNET_PICKUP_RADIUS = 5.25`.
- Для чистого обзора:
  - вход в игру перенесён в preflight overlay;
  - имя и корабль выбираются до подключения к серверу;
  - смена имени/корабля теперь только через `Rejoin`;
  - HUD и список игроков стали компактнее и не занимают центр экрана.

### 2026-03-08 — Release audit и финальная доводка public build
- Проведён повторный аудит текущего репозитория перед новым релизным проходом:
  - уже реализованные profile / ship selection / ws routing / comet / 3D-space / party flow не переписывались;
  - доработки внесены только в слабые места release-версии.
- Серверный spawn переведён с фиксированного глобального cap на динамический budget:
  - базовый объём мира сохранён для одного пилота;
  - при росте онлайна budget активного лута и минимальная плотность hotspot-лута растут постепенно;
  - при падении онлайна мир разрежается естественно через TTL.
- Распределение мира стало аккуратнее:
  - ambient bonuses и special pickups стараются не пересекаться с hotspot-сферами;
  - hotspot-центры теперь разводятся по минимальной дистанции и не скучиваются.
- Lifetime обычного и hotspot-лута приведён ближе к release-диапазону `2–5 min`, при этом turnover hotspots сохранён через миграцию и stale-cleanup.
- На клиенте добавлены компактные визуальные подсказки без перегруза:
  - status bars для активных эффектов, `Comet`, `Anomaly` и таймера следующего сдвига hotspots;
  - scanner, который показывает `HOME`, hotspots, anomaly и других пилотов в локальной 3D-ориентации.

### 2026-03-08 — Post-release combat contour и реальное Shield consumption
- Добавлен server-authoritative боевой слой без переписывания core movement:
  - ship-vs-ship collisions;
  - impact со станцией при слишком жёстком входе в её ядро;
  - hull (`MAX_HULL = 100`) и respawn с короткой защитой после возрождения.
- `Shield` больше не только декоративный state:
  - active shield теперь тратит `charges` при столкновениях;
  - после исчерпания зарядов эффект снимается;
  - если щита нет, урон уходит в `hull`.
- При разрушении корабль authoritative respawn-ится:
  - cargo теряется;
  - score сохраняется;
  - если игрок состоит в party как follower, respawn старается вернуть его рядом с лидером.
- Клиент обновлён без тяжёлого UI:
  - HUD показывает `Hull`, `Shield charges` и `Respawn safe`;
  - `Shield` в status bars отображается с актуальным числом зарядов;
  - добавлена лёгкая screen-flash обратная связь на impact/respawn.

### 2026-03-08 — Hotspots переведены на независимый жизненный цикл
- Hotspots больше не живут одним общим таймером.
- Каждая зона теперь имеет:
  - собственный `durationMs`;
  - собственный `ttlMs`;
  - независимый момент исчезновения.
- Число активных hotspot-зон стало плавающим:
  - сервер держит целевой диапазон;
  - периодически рероллит target count;
  - фактическое количество меняется со временем, а не остаётся постоянным.
- География hotspots стала дальше от базы:
  - зоны появляются не ближе `260u` от станции;
  - могут возникать в случайных местах по всему объёму мира;
  - сохраняется минимальная дистанция между зонами, чтобы они не скучивались.
- Клиентский status bar `Hotspot turnover` теперь показывает ближайшую по времени смену одной из зон, а не общий глобальный цикл.

### 2026-03-09 — Post-release: big world cells, asteroid mining и interest culling
- Мир расширен до дальнего радиуса:
  - `BONUS_WORLD_RADIUS = 2400`;
  - генерация и симуляция теперь опираются на невидимую сетку ячеек (`SPACE_CELL_SIZE = 240`);
  - активируются только ячейки около игроков и базы, а пустые старые ячейки очищаются по keepalive.
- Равномерность мира больше не держится на одном "центральном" кластере:
  - каждая активная ячейка получает собственный target на ambient bonuses и asteroids;
  - hotspots, anomaly, comet и effect pickups остаются server-authoritative, но распределяются внутри большого 3D-объёма;
  - hotspots продолжают держаться далеко от базы и не скучиваются слишком близко друг к другу.
- Snapshot-система переведена на interest-based выдачу:
  - клиент получает только nearby `players`, `bonuses`, `resources`, `asteroids`, `projectiles`, `hotspots`, `effectPickups`;
  - comet/anomaly отдаются только если реально находятся в радиусе наблюдения игрока.
- Добавлен новый loop для астероидов:
  - в активных ячейках спавнятся астероиды случайной формы, размера, дрейфа и вращения;
  - клиент может стрелять (`F` или левый клик), сервер authoritative считает projectile flight и попадания;
  - уничтоженный астероид даёт persistent resource drops (`ore`) и иногда `effect` ресурс;
  - resource echo queue иногда создаёт отложенный вторичный спавн в мире после разрушения астероида;
  - одновременно активных ресурсов ограничено бюджетом, чтобы мир не заспамливался.
- Визуально для читаемости:
  - астероиды и ресурсы получили мягкий halo;
  - разрушение астероида сопровождается короткой минималистичной вспышкой.

### 2026-03-09 — Ребаланс большого мира и ресурсной экономики
- Астероиды больше не переполняют домашнюю зону:
  - у ячеек рядом со станцией действует safe radius, в котором asteroid target почти обнулён;
  - общий asteroid budget снижен и теперь зависит от числа активных ячеек и игроков, а не только от жёсткого cap;
  - астероиды из давно неактивных ячеек удаляются, чтобы бюджет освобождался для новых дальних областей.
- В результате дальние активные ячейки снова получают астероиды, когда игрок уходит от базы, а локальное пространство вокруг станции не забивается камнями.
- Hotspots теперь поддерживают не только bonus floor, но и resource floor:
  - внутри актуальных hotspot-зон появляются `ore` ресурсы;
  - их число держится на минимально полезном уровне и может слегка пополняться поверх floor;
  - это делает hotspot не только зоной drift-loot, но и зоной стабильной ресурсной добычи.
- Кометный след стал полезнее для маршрута сбора:
  - trail-бонусы живут случайные `1–3 min`, а не несколько десятков секунд;
  - теперь есть время увидеть след, долететь до него и реально собрать его в cargo.

### 2026-03-09 — Persistent progression, contracts и сеть баз
- На сервере добавлен устойчивый профиль пилота с сохранением в `server/data/profiles.json`:
  - `profileId`
  - `name`
  - `shipId`
  - `xp`
  - `level`
  - `title`
  - `badgeTier`
  - `discoveredBases`
  - `homeBaseId`
  - базовая статистика (`asteroidsDestroyed`, `lootCollected`, `missionsCompleted`, `basesDiscovered`, `cargoDeposited`, `teleportsUsed`, `homeBaseChanges`)
- Клиент теперь отправляет `profileId` в `set_profile`, поэтому имя, корабль и прогресс переживают перезаход.
- Добавлена XP/level система:
  - максимальный уровень `50`;
  - функция роста XP — `xpRequiredForLevel(level) = round(60 + level * 18 + level^1.45 * 10)`;
  - основной XP приходит из контрактов;
  - за уничтожение астероида даётся малый пассивный XP (`ASTEROID_DESTROY_XP = 6`).
- Добавлены title bands:
  - `1–5 Dock Cadet`
  - `6–10 Sector Scout`
  - `11–15 Void Ranger`
  - `16–20 Drift Hunter`
  - `21–25 Nebula Runner`
  - `26–30 Stellar Corsair`
  - `31–35 Orbit Marshal`
  - `36–40 Nova Commander`
  - `41–45 Eclipse Warden`
  - `46–49 Celestial Admiral`
  - `50 Starseeker Prime`
- Над кораблями добавлен компактный rank badge:
  - рядом с именем показывается уровень;
  - цвет badge зависит от текущего title band;
  - локальный корабль по-прежнему не перекрывается собственной плашкой.
- Добавлена первая устойчивая система sequential contracts:
  - `Salvage Contracts` (`lootCollected`)
  - `Depot Contracts` (`cargoDeposited`)
  - `Excavation Contracts` (`asteroidsDestroyed`)
  - `Exploration Tasks` (`basesDiscovered`, `homeBaseChanges`, `teleportsUsed`)
- Каждая цепочка открывает следующий шаг только после выполнения текущего.
- Добавлены frontier bases:
  - `Solara Station` (starter)
  - `Cinder Gate`
  - `Veil Orbit`
  - `Lumen Rest`
- Базы расположены в разных областях большого мира; frontier bases открываются только при фактическом достижении их радиуса.
- После открытия базы можно:
  - сделать её `home base`;
  - телепортироваться между уже открытыми базами;
  - teleport доступен только в состоянии docking у базы.
- На клиенте добавлена сворачиваемая `Career`-панель:
  - `Profile` — имя, корабль, уровень, XP, title, home base, stats;
  - `Contracts` — активные mission chains и прогресс;
  - `Bases` — открытые базы, действия `Set Home` и `Teleport`.

### 2026-03-09 — Ambient music и базовый sound layer
- В клиент добавлен минимальный audio manager без внешних зависимостей:
  - `preflight` использует отдельный loop;
  - в полёте играют два ambient tracks с мягким crossfade без паузы.
- Текущий выбор музыки:
  - `SpacyLoop` — только preflight / выбор имени и корабля;
  - `Calm Ambient 1 (Synthwave 4k)` — gameplay pool;
  - `Ambient Relaxing Loop` — gameplay pool.
- Музыка хранится локально в `client/public/audio/music/`, чтобы не зависеть от third-party runtime hosting.
- SFX сделаны процедурно через `Web Audio API`:
  - blaster shot;
  - click / confirm / close для UI;
  - мягкий typing tick для ввода имени;
  - pickup / deposit / mission / discovery / promotion cues.
- Аудиополировка поверх этого слоя:
  - громкость UI и typing поднята, чтобы звуки были читаемы на фоне эмбиента;
  - добавлен тихий `engine hum`, зависящий от скорости корабля и немного отличающийся по профилю у разных ship variants;
  - добавлен `asteroid break` sound с набором процедурных `rock scatter` вариаций, чтобы разрушение камней не повторяло один и тот же тон.
- Позже UI был дополнительно приведён к текущему состоянию:
  - misleading `Hotspot turnover` bar убран, потому что у hotspot-зон теперь независимые lifetimes и единый timer вводил в заблуждение;
  - вместо этого в HUD оставлены только эффекты и действительно синхронные глобальные события (`Comet`, `Anomaly`).
- Аудио стартует только после первого пользовательского жеста из-за autoplay policy браузера.
- Для `Calm Ambient 1` страница источника указывает рекомендованную attribution notice автора; её стоит сохранить в релизных credits.

## Как запустить

### Предварительные требования
- Node.js 20+
- npm 10+

### Установка зависимостей
```bash
npm install
```

### Dev-режим (клиент + сервер)
```bash
npm run dev
```

### Сборка
```bash
npm run build
```

### Проверка сервера
```bash
npm run check
```

## Управление
- `W/S` — тяга вперёд/назад
- `A/D` — поворот (yaw) влево/вправо
- `ArrowUp/ArrowDown` — pitch (нос вверх/вниз)
- `Q/E` — roll (накопительное вращение, теперь с лёгкой угловой инерцией)
- `Shift` — удерживаемый afterburner
- `Space` — торможение
- `F` или левый клик — выстрел вперёд из текущей ориентации корабля

## Аудио
- `Preflight`:
  - `SpacyLoop` (`OpenGameArt`) как тихий loop на экране выбора пилота и корабля.
- `Gameplay`:
  - `Calm Ambient 1 (Synthwave 4k)` (`OpenGameArt`)
  - `Ambient Relaxing Loop` (`OpenGameArt`)
  - треки сменяются через мягкий crossfade примерно за `10s`.
- `SFX`:
  - выстрел бластера, UI clicks, закрытие/сворачивание, typing tick, pickup/deposit и progression cues генерируются локально через `Web Audio API`.
  - разрушение астероида использует короткие процедурные `rock scatter` вариации вместо одного повторяющегося звука.
  - двигатель даёт очень тихий sci-fi hum, причём профиль слегка отличается у `Scout / Hauler / Interceptor / Prospector`.
- Практически это означает:
  - в проект не тянется длинный demo-SFX file целиком;
  - нет пауз между ambient tracks;
  - первый звук/музыка стартуют только после пользовательского жеста из-за autoplay policy браузера.

## Ориентация
- Основной источник ориентации: follow-camera за кораблём + `Home` marker.
- Дополнительно в release-pass добавлен компактный `scanner`:
  - центр — текущий корабль;
  - `HOME` показывается отдельным маркером;
  - hotspots, anomaly и другие пилоты рисуются в локальной системе координат корабля;
  - цели впереди рисуются заполненными, позади — контуром.

## Навигация
- `Home` marker указывает направление и дистанцию до домашней точки.
- `HOME_POINT` больше не фиксирован в центре мира:
  - по умолчанию он указывает на `Solara Station`;
  - после выбора новой `home base` переключается на неё.
- Радиус чувствительности маркера: `10000` units.
- `Scanner` внизу справа помогает не терять 3D-ориентацию вдали от станции и во время высотного манёвра.
- Hotspots и anomaly остаются видимыми как объёмные world-маркеры в самой сцене и как упрощённые точки на scanner.
- После progression-pass scanner дополнительно показывает уже открытые базы.
- Если `Home` вне экрана, маркер прижимается к краю экрана и показывает стрелку направления.

## WS протокол
- `welcome` (server -> client): выдаёт `playerId`.
```json
{
  "type": "welcome",
  "playerId": "p1",
  "roomId": "public",
  "room": {
    "id": "public",
    "kind": "public",
    "code": null,
    "ownerId": null
  },
  "profile": {
    "id": null,
    "name": "Pilot P1",
    "shipId": "scout",
    "xp": 0,
    "level": 1,
    "title": "Dock Cadet",
    "badgeTier": 1
  }
}
```

- `input` (client -> server): передаёт состояние клавиш.
```json
{
  "type": "input",
  "seq": 14,
  "clientTimeMs": 12845.6,
  "keys": {
    "w": false,
    "s": false,
    "a": false,
    "d": false,
    "q": false,
    "e": false,
    "up": false,
    "down": false,
    "shift": false,
    "space": false
  }
}
```

- `set_profile` (client -> server): обновляет имя пилота и выбранный корабль.
```json
{
  "type": "set_profile",
  "profile": {
    "profileId": "prf_lx2qd5s5r0m4",
    "name": "Alpha Scout",
    "shipId": "interceptor"
  }
}
```

- `profile_state` (server -> client): authoritative состояние persistent profile.
```json
{
  "type": "profile_state",
  "message": "Profile synchronized.",
  "profile": {
    "id": "prf_lx2qd5s5r0m4",
    "name": "Alpha Scout",
    "shipId": "interceptor",
    "xp": 420,
    "level": 4,
    "title": "Dock Cadet",
    "badgeTier": 1,
    "xpIntoLevel": 68,
    "xpForNextLevel": 149,
    "discoveredBases": ["solara", "cinder-gate"],
    "homeBaseId": "solara",
    "stats": {
      "asteroidsDestroyed": 5,
      "lootCollected": 18,
      "missionsCompleted": 3,
      "basesDiscovered": 1
    },
    "activeMissions": [
      {
        "id": "salvage_03",
        "chainId": "salvage",
        "chainLabel": "Salvage Contracts",
        "label": "Collect 24 loot units",
        "progress": 7,
        "target": 24,
        "xpReward": 220
      }
    ]
  }
}
```

- `set_home_base` (client -> server): назначает открытую базу домом.
```json
{
  "type": "set_home_base",
  "baseId": "cinder-gate"
}
```

- `teleport_base` (client -> server): телепортирует на уже открытую базу, если игрок докнут на базе.
```json
{
  "type": "teleport_base",
  "baseId": "veil-orbit"
}
```

- `base_state` / `base_error` (server -> client): короткая обратная связь по discovery/home/teleport операциям.
```json
{
  "type": "base_state",
  "homeBaseId": "cinder-gate",
  "discoveredBases": ["solara", "cinder-gate"],
  "message": "Cinder Gate is now your home base."
}
```

- `fire` (client -> server): создаёт authoritative projectile.
```json
{
  "type": "fire"
}
```

- `party_create` (client -> server): запрашивает party code.
```json
{
  "type": "party_create"
}
```

- `party_join` (client -> server): присоединяется по коду.
```json
{
  "type": "party_join",
  "code": "Q7K4NZ"
}
```

- `room_create` (client -> server): создаёт private room и переносит игрока туда.
```json
{
  "type": "room_create"
}
```

- `room_join` (client -> server): заходит в private room по коду.
```json
{
  "type": "room_join",
  "code": "R8M2KT"
}
```

- `room_leave_public` (client -> server): возвращает игрока в общий публичный мир.
```json
{
  "type": "room_leave_public"
}
```

- `snapshot` (server -> client): authoritative состояние игроков.
```json
{
  "type": "snapshot",
  "t": 1762735980123,
  "roomId": "public",
  "room": {
    "id": "public",
    "kind": "public",
    "code": null,
    "ownerId": null
  },
  "profile": {
    "id": "prf_lx2qd5s5r0m4",
    "name": "Alpha Scout",
    "shipId": "interceptor",
    "xp": 420,
    "level": 4,
    "title": "Dock Cadet",
    "badgeTier": 1,
    "xpIntoLevel": 68,
    "xpForNextLevel": 149,
    "discoveredBases": ["solara", "cinder-gate"],
    "homeBaseId": "solara",
    "stats": {
      "asteroidsDestroyed": 5,
      "lootCollected": 18,
      "missionsCompleted": 3,
      "basesDiscovered": 1
    },
    "activeMissions": []
  },
  "bases": {
    "currentBaseId": null,
    "items": {
      "solara": {
        "id": "solara",
        "name": "Solara Station",
        "pos": { "x": 0, "y": 1.2, "z": 0 },
        "variant": "starter",
        "colors": {
          "hull": 3104722,
          "trim": 9426175,
          "glow": 6809599
        },
        "discovered": true,
        "isHome": true,
        "docked": false,
        "canSetHome": false,
        "canTeleport": false
      }
    }
  },
  "you": "p1",
  "players": {
    "p1": {
      "pos": { "x": 0, "y": 1.2, "z": 14 },
      "vel": { "x": 0, "y": 0, "z": 0 },
      "angularVel": { "yaw": 0, "pitch": 0, "roll": 0 },
      "quat": { "x": 0, "y": 0, "z": 0, "w": 1 },
      "keys": {
        "w": false,
        "s": false,
        "a": false,
        "d": false,
        "q": false,
        "e": false,
        "up": false,
        "down": false,
        "shift": false,
        "space": false
      },
      "lastInputSeq": 14,
      "lastInputClientTimeMs": 12845.6,
      "name": "Alpha Scout",
      "shipId": "interceptor",
      "level": 4,
      "title": "Dock Cadet",
      "badgeTier": 1,
      "partyLeaderId": "p1",
      "cargo": 0,
      "score": 0,
      "hull": 100,
      "shieldCharges": 2,
      "respawnMs": 0,
      "lastImpactType": null,
      "impactFlashMs": 0,
      "effects": [
        {
          "type": "turbo",
          "source": "anomaly",
          "remainingMs": 6200,
          "durationMs": 9000,
          "data": {
            "accelMultiplier": 2.1,
            "boostImpulseMultiplier": 1.7,
            "maxSpeedMultiplier": 1.5
          }
        }
      ]
    }
  },
  "bonuses": {
    "b1": {
      "id": "b1",
      "pos": { "x": 184.2, "y": -36.8, "z": 422.4 },
      "value": 1,
      "active": true,
      "source": "ambient",
      "hotspotId": null
    }
  },
  "resources": {
    "r3": {
      "id": "r3",
      "pos": { "x": 218.4, "y": -28.1, "z": 396.6 },
      "kind": "ore",
      "value": 1,
      "effectType": null
    }
  },
  "asteroids": {
    "ast9": {
      "id": "ast9",
      "pos": { "x": 212.6, "y": -31.3, "z": 388.1 },
      "radius": 5.7,
      "hp": 4,
      "active": true,
      "destroyFxMs": 0,
      "drift": { "x": 0.04, "y": -0.03, "z": 0.1 },
      "spin": { "x": 0.16, "y": -0.28, "z": 0.19 },
      "shapeSeed": 3
    }
  },
  "projectiles": {
    "pr12": {
      "id": "pr12",
      "pos": { "x": 1.4, "y": 1.2, "z": -64.1 },
      "dir": { "x": 0, "y": 0, "z": -1 },
      "ownerId": "p1",
      "ttlMs": 1680
    }
  },
  "hotspots": {
    "h1": {
      "id": "h1",
      "pos": { "x": -1180, "y": 264, "z": 1524 },
      "radius": 96,
      "ttlMs": 17340,
      "durationMs": 42000
    }
  },
  "effectPickups": {
    "ep_turbo": {
      "id": "ep_turbo",
      "type": "turbo",
      "pos": { "x": 238.1, "y": -12.4, "z": 516.8 },
      "active": true,
      "respawnMs": 0,
      "ttlMs": 22110
    }
  },
  "comet": {
    "active": true,
    "remainingMs": 4300,
    "durationMs": 8600,
    "nextAt": 1762736025000,
    "pathType": "arc",
    "headPos": { "x": 48.2, "y": -12.4, "z": 77.8 },
    "dir": { "x": 0.31, "y": 0.58, "z": -0.75 }
  },
  "anomaly": {
    "id": "a3",
    "pos": { "x": 0.4, "y": 1.4, "z": 24.2 },
    "active": true,
    "ttlMs": 18000,
    "durationMs": 26000,
    "effectType": "turbo",
    "effectDurationMs": 9000,
    "nextAt": 1762736100000
  }
}
```

- Snapshot culling:
  - `players`, `bonuses`, `resources`, `asteroids`, `projectiles`, `hotspots`, `effectPickups` приходят только в радиусе интереса вокруг игрока;
  - `party`-лидер и связанные игроки сохраняют видимость стабильнее, даже если кратковременно уходят дальше базового радиуса;
  - `comet` и `anomaly` скрываются из snapshot, если событие физически слишком далеко от текущего игрока.

- `party_state` (server -> client): текущее состояние party-контекста игрока.
```json
{
  "type": "party_state",
  "role": "member",
  "code": "Q7K4NZ",
  "leaderId": "p1",
  "roomId": "public",
  "message": "Joined Q7K4NZ. Spawned near p1."
}
```

- `party_error` (server -> client): ошибка party-flow.
```json
{
  "type": "party_error",
  "message": "Party code Q7K4NZ is invalid."
}
```

- `room_state` (server -> client): текущее состояние room-контекста игрока.
```json
{
  "type": "room_state",
  "room": {
    "id": "sector-1",
    "kind": "private",
    "code": "R8M2KT",
    "ownerId": "p1"
  },
  "message": "Private room ready: R8M2KT"
}
```

- `room_error` (server -> client): ошибка room-flow.
```json
{
  "type": "room_error",
  "message": "Room code R8M2KT is invalid."
}
```

## Порты
- Клиент (Vite dev server): `http://localhost:5173`
- WebSocket сервер: `ws://localhost:8081`
- Production по умолчанию:
  - если `VITE_WS_URL` не задан, клиент строит URL как `ws(s)://<current-host>/ws`;
  - если `VITE_WS_URL` задан при сборке, используется он.

## Что сделано в M1
- Bootstrap mono-repo на npm workspaces (`client`, `server`).
- Минимальная сцена Three.js для проверки рендера.
- Минимальный WebSocket сервер для проверки соединения клиента и сервера.
- Корневые скрипты для единообразного запуска и сборки.

## Что сделано в M2
- Добавлено локальное управление кораблём и базовая физика полёта.
- Реализована follow-камера 3rd-person с плавным сглаживанием.
- Добавлен HUD со скоростью и полями `Cargo`/`Score` (пока фиксированные `0`).
- Обновлён HUD-статус сервера `connected/disconnected`.

## Что сделано в M2.1
- Исправлены знаки поворотов для `yaw` и `roll`.
- Добавлен `pitch` и полная 3D-ориентация корабля через кватернионы.
- Переназначены клавиши: `Shift=boost`, `Space=brake`.
- Starfield сделан бесконечным: три слоя точек с разной плотностью, размером и коэффициентом параллакса.

## Что сделано в M2.2
- Исправлен инвертированный параллакс и перенастроены слои starfield (near быстрее, far медленнее).
- Добавлен HUD-индикатор `Pitch/Roll`.
- Добавлен `Home` marker (направление + дистанция, с ограничением по радиусу `10000`).
- Улучшена читаемость сцены за счёт мягкой дополнительной подсветки.

## Что сделано в M3
- Сервер хранит authoritative state игроков и симулирует движение на тике.
- Добавлены сообщения протокола `welcome`, `input`, `snapshot`.
- Клиент рендерит корабль по серверным `pos/vel/quat`; локально хранит только `keys`.
- HUD Speed берётся из серверной скорости (`snapshot.vel`).

## Что сделано в M3.1
- В протокол `snapshot` добавлено поле `t` для времени серверного тика.
- Добавлен snapshot buffer на клиенте (последние несколько состояний игрока).
- Добавлена интерполяция с `interpolationDelay = 100ms` для визуального сглаживания движения.
- Позиция интерполируется `lerp`, ориентация `slerp`, скорость в HUD сглажена по интерполированному `vel`.

## Что сделано в M4
- Реализован визуальный мультиплеер: вторая вкладка видит корабль другой вкладки.
- Добавлены remote ship объекты с синхронизацией по `playerId`.
- Добавлена удалённая интерполяция:
  - отдельный буфер состояний для каждого remote player;
  - задержка рендера (`remoteInterpolationDelay`) для стабильности;
  - `lerp` (позиция), `slerp` (ориентация).
- При закрытии вкладки соответствующий remote ship исчезает у остальных клиентов.

## Что сделано в M5
- На сервере добавлены `cargo` и `score` в authoritative player state.
- Добавлена серверная зона сдачи (радиус вокруг станции): при входе `cargo` обнуляется, `score` увеличивается на сданное количество.
- Для простого теста M5 каждый новый игрок стартовал с положительным `cargo`; в актуальном MVP это убрано в M6.
- Snapshot расширен полями `cargo/score`.
- На клиенте HUD и панель игроков показывают серверные `cargo/score`.
- Добавлена визуальная зона депозита у станции.

## Что сделано в M6
- Стартовый debug `cargo` отключён: теперь `cargo` набирается только через pickup бонуса.
- Сервер authoritative спавнит базовые бонусы в фиксированных точках (минимальный набор).
- Сервер authoritative обрабатывает pickup:
  - проверяет радиус;
  - выключает бонус (`active=false`);
  - увеличивает `cargo` игрока.
- Snapshot дополнен `bonuses` для рендера клиента.
- Клиент рендерит только активные бонусы из snapshot и удаляет их из сцены после pickup.

## Что сделано в M7
- Добавлен `drift-loot`: часть/большинство активных бонусов двигаются по простому drift-вектору.
- Добавлены базовые hotspot-зоны; в актуальном release-state они позже переведены на независимый lifecycle и плавающее количество.
- Спавн сделан неравномерным:
  - базовый ambient spawn;
  - дополнительный spawn у каждого hotspot с повышенной вероятностью.
- Snapshot расширен полем `hotspots`; `bonuses` дополнены метаданными источника.
- Клиент рендерит hotspot-зоны ненавязчивыми кольцами для визуальной проверки миграции и концентрации бонусов.

## Что сделано в M8a
- Сервер запускает `Comet trail` событие через фиксированный интервал.
- Во время `comet`-события создаётся линейная цепочка бонусов (`source: "comet"`).
- Для comet бонусов введено ограниченное время жизни (`TTL`).
- Snapshot дополнен полем `comet` для синхронного статуса события.
- Клиент рендерит comet бонусы как отдельный визуальный вариант (отличие цветом/размером) и показывает маленький HUD-индикатор `Comet`.

## Что сделано в M8b
- Добавлено событие `Anomaly` с редким спавном.
- У аномалии есть `id`, `pos`, `active`, `ttlMs`, `effectType`, `effectDurationMs`.
- Выбран и реализован один эффект: `turbo` от anomaly (сильный временный буст движения).
- При активации аномалии игроком эффект назначается на сервере и автоматически истекает по таймеру.
- Клиент рендерит anomaly-зону и показывает активный эффект в HUD.

## Что сделано в M9
- Добавлена единая server-authoritative effect-system для временных эффектов игрока.
- Реализованы 5 MVP-эффектов:
  - `Turbo`
  - `Shield`
  - `Magnet`
  - `Ping`
  - `Jammer`
- Добавлены effect pickups для ручной проверки всех 5 эффектов.
- Snapshot расширен:
  - `players[*].effects[]` (`type`, `remainingMs`, `source`, `data`);
  - `effectPickups` (для рендера и проверки респавна).
- Поведение эффектов:
  - `Turbo` усиливает движение;
  - `Shield` даёт серверный shield-state (`charges`);
  - `Magnet` увеличивает серверный pickup radius;
  - `Ping` подсвечивает ближайшие бонусы через серверные `targetBonusIds`;
  - `Jammer` ослабляет рендер удалённого игрока у других клиентов.

## Что сделано в M9.1
- `Magnet` сделан ощутимо сильнее:
  - базовый pickup radius: `1.5u`;
  - pickup radius с Magnet: `5.25u`.
- Сервер использует расширенный радиус Magnet как authoritative источник истины.
- На клиенте добавлен видимый Magnet indicator вокруг корабля.
- В HUD добавлено поле `Pickup`, показывающее текущий радиус подбора.

## Что сделано в M10a
- Добавлен рабочий `party code` flow:
  - `Create` выдаёт короткий код;
  - `Join` принимает код и отправляет запрос на сервер.
- Сервер authoritative хранит `party code -> leaderId`.
- При успешном join сервер спавнит игрока рядом с лидером, а не в базовой стартовой точке.
- Для безопасного появления рядом:
  - сервер выбирает позицию из набора оффсетов вокруг лидера;
  - проверяет расстояние до уже существующих игроков;
  - копирует ориентацию и скорость лидера.
- При ошибке кодирования/поиска клиент получает понятный `party_error`.

## Что сделано в M10b
- Выполнен финальный acceptance pass по vertical slice без расширения скоупа.
- Подчищены мелкие UI-шероховатости:
  - party-панель явно показывает недоступность `Create/Join`, когда сервер offline;
  - убран legacy page title `Bootstrap`, теперь вкладка браузера соответствует MVP;
  - финальные текстовые статусы сведены к актуальному MVP-состоянию.
- Документация синхронизирована с фактической реализацией и дополнена финальным manual QA checklist.

## Что сделано в post-MVP release pass
- Добавлен client/server profile sync:
  - `name` и `shipId` сохраняются на клиенте и валидируются на сервере;
  - изменения видны во второй вкладке без reload.
- Добавлены nameplates над кораблями:
  - `YOU` для локального игрока;
  - отдельная тема для party-member;
  - нейтральная тема для остальных.
- Добавлены 4 варианта корабля:
  - `Scout`
  - `Hauler`
  - `Interceptor`
  - `Prospector`
- Клиент автоматически выбирает корректный WS endpoint:
  - `ws://localhost:8081` в dev;
  - `wss://<host>/ws` или `ws://<host>/ws` в production без ручного патча кода;
  - `VITE_WS_URL` переопределяет поведение, если нужен отдельный endpoint.
- Starfield переведён на сферические слои, hotspot-зоны стали объёмными.
- Мир расширен для интернет-теста без перестройки server-authoritative ядра.

## Что сделано в post-MVP visual polish
- Возвращено ощущение полёта сквозь пространство:
  - добавлен near-field слой световых частиц рядом с камерой;
  - при разгоне они текут навстречу игроку, но не крутят весь мир.
- Effect pickups больше не стоят фиксированной линией у базы:
  - каждая точка эффекта живёт ограниченное время;
  - после исчезновения или подбора она возрождается через случайный интервал;
  - новая точка появляется в случайном месте 3D-сектора.
- Улучшены name labels удалённых игроков:
  - надпись больше не клипается кораблём;
  - offset считается относительно камеры, а не крена корабля;
  - на близкой дистанции лейбл чуть уходит в сторону, чтобы меньше перекрывать силуэт.
- Бонусы и effect pickups получили мягкий halo для лучшей читаемости.
- Magnet indicator переведён из плоского кольца в лёгкую полупрозрачную сферу.

## Как проверить M5 вручную
1. Запустить `npm run dev`.
2. Открыть `http://localhost:5173` в двух окнах.
3. Убедиться, что у локального игрока в HUD есть `Cargo > 0`.
4. Долететь до станции и войти в зону депозита (светящееся кольцо вокруг станции).
5. Проверить:
   - `Cargo` становится `0`;
   - `Score` увеличивается (на размер сданного cargo).
6. Во втором окне в панели `Players` проверить, что у нужного `playerId` обновились `C` и `S`.

## Как проверить M6 вручную
1. Запустить `npm run dev`.
2. Открыть `http://localhost:5173` в двух окнах.
3. Проверить, что при старте `Cargo = 0`.
4. Подлететь к видимому бонусу (светящийся low-poly объект):
   - бонус исчезает после подбора;
   - `Cargo` увеличивается.
5. Вернуться в зону депозита у станции:
   - `Cargo` уменьшается до `0`;
   - `Score` увеличивается на сданный объём.
6. Во втором окне проверить:
   - обновление `C/S` у соответствующего `playerId`;
   - исчезновение подобранного бонуса (серверное состояние общее).

## Как проверить M7 вручную
1. Запустить `npm run dev`.
2. Открыть `http://localhost:5173` в двух окнах.
3. Проверить, что бонусы присутствуют в мире.
4. Наблюдать 10–20 секунд:
   - часть бонусов медленно дрейфует (не стоит на месте);
   - hotspot-сферы видны как зоны повышенного спавна.
5. Подождать независимую смену hotspot-зон:
   - часть зон исчезает раньше других;
   - новые зоны появляются в новых позициях;
   - общее количество зон со временем меняется в разумных пределах;
   - новые бонусы чаще появляются около актуальных зон.
6. Подобрать drifting bonus:
   - `Cargo` увеличивается;
   - бонус исчезает.
7. Вернуться на станцию и войти в зону депозита:
   - `Cargo` уменьшается до `0`;
   - `Score` увеличивается.
8. Во втором окне проверить синхронность:
   - обновление `cargo/score` игрока;
   - общую картину по бонусам/hotspots из серверного snapshot.

## Как проверить M8a вручную
1. Запустить `npm run dev`.
2. Открыть `http://localhost:5173` в двух окнах.
3. Подождать старт comet-события:
   - в HUD появляется `Comet: active`;
   - в мире появляется линия comet бонусов (отличаются цветом/размером).
4. Проверить, что линия видна в обоих окнах синхронно.
5. Подобрать один или несколько comet бонусов:
   - `Cargo` увеличивается.
6. Вернуться на станцию и сдать добычу:
   - `Cargo` уменьшается до `0`;
   - `Score` увеличивается.
7. Проверить TTL:
   - не подобранные comet бонусы исчезают через время жизни.

## Как проверить M8b вручную
1. Запустить `npm run dev`.
2. Открыть `http://localhost:5173` в двух окнах.
3. Подождать спавн аномалии:
   - в мире появляется отдельный anomaly-объект/зона.
4. Влететь в радиус anomaly:
   - anomaly исчезает;
   - в HUD появляется `Effects: Turbo(...)`.
5. Проверить, что эффект ощущается:
   - корабль ускоряется заметно сильнее, boost резче, верхняя скорость выше.
6. Подождать окончание эффекта:
   - `Turbo` в HUD исчезает по таймеру.
7. Проверить вторая вкладка:
   - anomaly и её исчезновение синхронны;
   - у нужного игрока в панели `Players` видно активный/истёкший эффект.
8. Убедиться, что loop не сломан:
   - pickup бонусов и сдача `cargo -> score` работают как раньше.

## Как проверить M9 вручную
1. Запустить `npm run dev`.
2. Открыть `http://localhost:5173` в двух окнах.
3. Найти effect pickups в секторе и активировать по очереди:
   - `Turbo`
   - `Shield`
   - `Magnet`
   - `Ping`
   - `Jammer`
4. Проверить HUD в окне игрока:
   - каждый активированный эффект появляется с таймером;
   - после истечения времени эффект исчезает.
5. Проверить влияние эффектов:
   - `Turbo`: заметно сильнее разгон/boost/max speed;
   - `Shield`: в HUD присутствует активный щит;
   - `Magnet`: бонусы подбираются с увеличенного радиуса;
   - `Ping`: часть ближайших бонусов временно подсвечена;
   - `Jammer`: во втором окне удалённый корабль становится заметно менее видимым.
6. Проверить, что базовый цикл не сломан:
   - pickup бонусов увеличивает `cargo`;
   - на станции `cargo` сдаётся в `score`.

## Как проверить M9.1 вручную
1. Запустить `npm run dev`.
2. Открыть `http://localhost:5173` в двух окнах.
3. Без Magnet подлететь к любому обычному бонусу и отметить, что pickup происходит только на близкой дистанции (`1.5u`).
4. Вернуться к станции и подобрать `Magnet` pickup.
5. Проверить локально:
   - в HUD строка `Pickup` меняется с `1.5u` на `5.3u magnet`;
   - вокруг корабля появляется зелёная полупрозрачная сфера.
6. С активным Magnet снова подлететь к обычному бонусу:
   - pickup должен происходить заметно раньше, чем без эффекта.
7. Во втором окне проверить синхронность:
   - у игрока виден активный `Magnet` в панели `Players`;
   - остальные механики остаются рабочими.

## Как использовать party code (M10a)
1. Игрок A нажимает `Create` в панели `Party`.
2. Игрок A получает короткий код в той же панели.
3. Игрок B вводит код в поле `Party code` и нажимает `Join`.
4. При успехе игрок B получает статус `member`, а сервер переносит его рядом с лидером.

## Как проверить M10a вручную
1. Запустить `npm run dev`.
2. Открыть `http://localhost:5173` в двух окнах.
3. В окне A нажать `Create` и зафиксировать выданный код.
4. В окне B ввести этот код и нажать `Join`.
5. Проверить:
   - окно B получает success-статус, а не ошибку;
   - игрок B появляется рядом с A;
   - оба игрока сразу видят друг друга.
6. Пока игрок A двигается, повторить join свежим окном B:
   - новый игрок всё равно появляется рядом безопасно, без наложения.
7. Ввести невалидный код:
   - клиент должен получить понятное сообщение об ошибке.
8. Убедиться, что существующие механики не сломаны:
   - полёт;
   - remote ships;
   - бонусы/effects/deposit loop.

## Как сервер считает cargo/score
- Сервер хранит `cargo` и `score` внутри player state.
- Проверка радиуса депозита выполняется на серверном тике.
- Клиент не считает сдачу: он только отправляет input и отображает server snapshot.

## Как сервер считает spawn/pickup (authoritative)
- Сервер хранит `bonuses[id] = { id, pos, value, active, drift, source }`.
- Спавн выполняется только на сервере (ambient + hotspot), клиент не генерирует бонусы.
- На каждом тике сервер проверяет пересечение игрока с радиусом pickup:
  - при успехе только сервер меняет `active` и начисляет `cargo`;
  - клиент только визуализирует `bonuses` из snapshot.

## Как устроены drift-loot и hotspots (M7)
- `drift-loot`:
  - сервер хранит у бонуса drift-вектор;
  - на каждом тике позиция бонуса обновляется;
  - если бонус достигает границы сектора, drift разворачивается обратно.
- `hotspots`:
  - сервер хранит набор hotspot-зон (`id`, `pos`, `radius`, `ttlMs`, `durationMs`);
  - каждая зона живёт собственный случайный промежуток времени;
  - количество зон не фиксировано и плавает в допустимом диапазоне;
  - зоны появляются не ближе `260u` от станции и разводятся по минимальной дистанции;
  - при каждом спавн-цикле сервер делает базовый spawn + дополнительные попытки около актуальных hotspot-зон.
- Клиент:
  - не считает spawn/pickup/migration;
  - только рендерит `snapshot.bonuses` и `snapshot.hotspots`.

## Как устроен Comet trail v1 (M8a)
- Сервер хранит состояние `comet`-события с таймингом запуска и окончания.
- Когда событие активно:
  - сервер спавнит comet бонусы по траектории с фиксированным шагом;
  - бонусы получают `source: "comet"` и ограниченный TTL.
- Сервер отправляет в snapshot:
  - `bonuses` (включая comet),
  - `comet`-статус (`active`, `remainingMs`, `nextAt`).
- Клиент:
  - рендерит comet бонусы по их `source`,
  - показывает компактный статус активности comet в HUD.

## Как устроен Anomaly v1 (M8b)
- Сервер хранит состояние редкой anomaly-точки и её тайминги спавна/TTL.
- Когда игрок входит в радиус anomaly:
  - anomaly деактивируется;
  - игрок получает `turbo` на фиксированное время.
- Сервер применяет эффект напрямую в симуляции:
  - множители к `acceleration`, `boost impulse`, `max speed`.
- Сервер сам завершает эффект по времени и отправляет итоговое состояние в snapshot.
- Клиент:
  - рендерит anomaly-объект из `snapshot.anomaly`;
  - показывает `Anomaly`/`Effect` статусы из серверного состояния.

## Как устроена единая effect-system (M9)
- Сервер хранит эффекты в `player.effects` по `type`.
- Активация эффекта происходит только на сервере:
  - через `effect pickups`;
  - через anomaly (встраивается в тип `turbo`).
- В каждом эффекте есть `type`, `source`, `startsAt`, `endsAt`, `data`.
- На каждом тике сервер:
  - завершает просроченные эффекты;
  - применяет модификаторы эффектов к симуляции;
  - отправляет клиентам `players[*].effects[]` с `remainingMs`.
- Клиент не рассчитывает эффекты, только рендерит и показывает их в HUD.
- `Ping`:
  - сервер вычисляет `targetBonusIds`;
  - клиент подсвечивает только бонусы из этого списка.
- `Jammer`:
  - эффект хранится у игрока на сервере;
  - у других клиентов удалённый корабль рендерится ослабленно, пока `jammer` активен.
- `Magnet`:
  - сервер хранит расширенный `pickupRadius` в `effect.data`;
  - клиент использует это значение только для HUD и визуального кольца, но не для расчёта pickup.

## Как работает party-code на сервере (M10a)
- Сервер хранит короткоживущий mapping `party code -> leaderId`.
- `Create`:
  - создаёт новый код для лидера или возвращает уже существующий код лидера.
- `Join`:
  - валидирует код;
  - находит текущего лидера;
  - вычисляет безопасный spawn рядом с ним;
  - переносит нового игрока рядом и отправляет `party_state`.
- Если лидер disconnect:
  - код удаляется из server mapping;
  - участники получают fallback в `solo`.

## Финальный статус MVP
- Реализованный MVP vertical slice покрывает:
  - полёт и 3D-управление;
  - server-authoritative movement;
  - remote players;
  - station deposit loop;
  - bonuses + pickup;
  - drift + hotspots;
  - comet trail;
  - anomaly;
  - unified effects (`Turbo`, `Shield`, `Magnet`, `Ping`, `Jammer`);
  - magnet polish;
  - party code join + spawn near friend.
- Definition of Done из `Prompt.md` закрыт на текущем уровне:
  - 3D сцена открывается по ссылке;
  - кораблём можно летать;
  - другие игроки видны в реальном времени;
  - есть станция сдачи;
  - есть server-authoritative бонусы, pickup и счёт;
  - инструкция запуска и проверки есть в этом документе.
- Release-layer поверх MVP дополнительно покрывает:
  - public-safe websocket resolution;
  - имя пилота и выбор корабля;
  - labels над кораблями;
  - сферический starfield;
  - расширенный радиус мира и более дальние hotspot-зоны.

## Как проверить progression вручную
1. Запустить `npm run dev`.
2. Открыть `http://localhost:5173` в 2 окнах.
3. В preflight задать имя и корабль, нажать `Launch`.
4. Проверить profile persistence:
   - после подключения открыть `Career`;
   - убедиться, что показываются `Level`, `XP`, `Title`, `Home`;
   - нажать `Rejoin`, затем снова `Launch` и проверить, что имя, корабль и progression восстановились.
5. Проверить badge:
   - во второй вкладке убедиться, что над кораблём игрока видны имя и маленький rank badge с уровнем;
   - badge не должен перекрывать половину корпуса.
6. Проверить contracts:
   - собирать лут, сдавать cargo, уничтожать астероиды;
   - открыть `Career -> Contracts` и убедиться, что прогресс цепочек растёт;
   - после закрытия одного шага должен автоматически появиться следующий шаг той же цепочки.
7. Проверить XP/level:
   - выполнить хотя бы один контракт;
   - убедиться, что `XP` растёт сильнее, чем от одиночного астероида;
   - при достижении следующего уровня обновляются `Level`, `Title` и badge tier.
8. Проверить asteroid XP:
   - разрушить несколько астероидов без выполнения миссии;
   - убедиться, что XP всё равно растёт, но малыми шагами.
9. Проверить base discovery:
   - долететь до одной из дальних баз (`Cinder Gate`, `Veil Orbit`, `Lumen Rest`);
   - убедиться, что база попадает в список `Bases` как discovered;
   - счётчик `basesDiscovered` и exploration contracts должны обновиться.
10. Проверить home base:
   - на discovered base нажать `Set Home`;
   - убедиться, что `Home` marker переключился на новую базу;
   - после `Rejoin` home base должен сохраниться.
11. Проверить teleport:
   - находясь docked на открытой базе, в `Bases` нажать `Teleport` на другую открытую базу;
   - убедиться, что teleport работает только между discovered bases и только из docking состояния.
12. Проверить compact UI:
   - свернуть/развернуть `Career`;
   - свернуть/развернуть секции `Profile / Contracts / Bases`;
   - перезайти и убедиться, что состояние свёрнутости сохранилось.

## Как проверить release vertical slice вручную
1. Запустить `npm run dev`.
2. Открыть `http://localhost:5173` в двух окнах.
3. Проверить profile/UI слой:
   - до входа появляется preflight overlay;
   - в окне A выбрать имя и корабль и нажать `Launch`;
   - убедиться, что во втором окне видны новое имя, новый silhouette и простая надпись над кораблём;
   - нажать `Rejoin` и убедиться, что имя/корабль меняются только через новый вход.
4. Проверить базовый цикл:
   - спавн у станции;
   - полёт по сектору;
   - подбор обычных бонусов;
   - возврат на станцию;
   - сдача `cargo -> score`.
5. Проверить сетевую часть:
   - корабли видят друг друга;
   - удалённый корабль движется плавно;
   - при закрытии окна remote ship исчезает;
   - name label удалённого корабля не клипается самим кораблём и не перекрывает его так агрессивно на близкой дистанции.
6. Проверить party flow:
   - в окне A нажать `Create`;
   - в окне B ввести код и нажать `Join`;
   - убедиться, что B спавнится рядом с A и оба игрока продолжают видеть друг друга;
   - проверить, что party-member читается по цвету name label без большой карточки.
7. Проверить rooms UI:
   - убедиться, что `Crew`-панель по умолчанию не висит открытой;
   - открыть её по клику;
   - создать private room, во второй вкладке зайти по room code;
   - нажать `Copy` и убедиться, что room code уходит в clipboard;
   - вернуться кнопкой `Public` в общий мир.
8. Проверить расширенный мир и спавн:
   - улететь заметно дальше от станции;
   - пройти расстояния порядка `1000+` и убедиться, что мир не "заканчивается";
   - убедиться, что сферический starfield не имеет видимого края и не вращает сцену сам по себе;
   - при наборе скорости должно появляться ощущение полёта сквозь пространство;
   - встретить бонусы и объёмные hotspot-зоны далеко от центра;
   - увидеть спавн не только в основной плоскости, но и выше/ниже станции;
   - открыть 3–4 вкладки и убедиться, что мир постепенно насыщается плотнее, а при закрытии вкладок лишний лут потом уходит по TTL.
9. Проверить источники спавна и события:
  - часть бонусов дрейфует;
  - effect pickups появляются не только у базы, а в случайных точках объёма;
  - у effect pickups есть случайные интервалы повторного появления и ограниченное время жизни;
  - hotspot-сферы исчезают и появляются независимо друг от друга;
  - hotspot-сферы держатся далеко от базы (не ближе `260u`);
  - общее количество hotspot-зон со временем меняется, но не скачет в крайности;
   - hotspot-сферы не скучиваются слишком близко друг к другу;
   - после смены hotspots в новых сферах действительно должен появляться новый лут, а не только оставаться старый;
   - comet trail появляется синхронно в обоих окнах;
   - во время comet event виден яркий светящийся объект кометы, а не только хвост из бонусов;
   - часть пролётов должна визуально читатьcя как явная 3D-дуга, а не только как почти прямая;
   - anomaly появляется, активируется и истекает по таймеру.
10. Проверить asteroid/resource loop:
   - найти астероид вдали от станции;
   - выстрелить по нему (`F` или левый клик) несколько раз;
   - убедиться, что астероид разрушается со вспышкой;
   - подобрать выпавшие ресурсы;
   - при effect-drop убедиться, что активируется соответствующий эффект;
   - спустя время проверить, что иногда появляется delayed echo resource, но мир не забивается бесконечным количеством ресурсов.
11. Проверить эффект-систему:
   - активировать `Turbo`, `Shield`, `Magnet`, `Ping`, `Jammer`;
   - убедиться, что каждый эффект виден в HUD и заканчивается по времени;
   - проверить, что `Magnet` заметно увеличивает pickup radius;
   - проверить, что `Jammer` ослабляет видимость удалённого корабля.
12. Проверить combat contour:
   - подобрать `Shield`;
   - влететь в другого пилота на заметной скорости или слишком жёстко в ядро станции;
   - убедиться, что сначала тратятся shield charges, а затем начинает падать `Hull`;
   - при разрушении корабль должен respawn-иться, cargo должен пропасть, score должен сохраниться.
13. Проверить негативный сценарий:
   - ввести невалидный party code и получить понятную ошибку.
14. Проверить негативный сценарий rooms:
   - ввести невалидный room code и получить понятную ошибку;
   - закрыть и снова открыть `Crew`-панель, не потеряв текущее состояние комнаты.
15. Проверить интерфейс релизного слоя:
   - status bars показывают активные эффекты и только синхронные world events без перегруза HUD;
   - scanner внизу справа помогает понять, где `HOME`, hotspots, anomaly и другие пилоты;
   - `Crew` остаётся компактной и не мешает обзору, пока панель скрыта;
   - HUD по-прежнему не закрывает обзор.
16. Завершить проверку сборкой: `npm run build`.

## Как деплоить
1. Подготовить репозиторий на GitHub:
   - закоммитить текущее состояние;
   - запушить в `origin`.
2. В репозитории уже подготовлен single-service deploy:
   - `npm run build` собирает `client/dist`;
   - `npm run start` запускает Node server;
   - сервер сам раздаёт `client/dist` и держит WebSocket на `/ws`.
3. Это значит, что для интернета можно деплоить весь проект как **одну** Node web service.
4. Самый короткий GitHub-based путь:
   - GitHub хранит код;
   - Render / Railway / Fly.io / VPS тянут этот репозиторий и запускают его.
5. Для Render в репозитории уже лежит [`render.yaml`](/Users/ryba_lda_mac/starseeker/render.yaml):
   - build: `npm install && npm run build`
   - start: `npm run start`
6. Если деплоить руками на VPS:
   ```bash
   git clone <your-repo-url>
   cd starseeker
   npm install
   npm run build
   PORT=8081 npm run start
   ```
7. Для продакшена:
   - Node service слушает `process.env.PORT` (если хостинг выдаёт свой порт);
   - браузерный клиент автоматически подключается к `wss://<same-host>/ws`, если `VITE_WS_URL` не задан.
8. Отдельный статический хостинг вроде GitHub Pages теперь **не обязателен**.
9. В dev никаких env не нужно:
   - клиент сам идёт на `ws://localhost:8081`.

## Релизные константы мира
- `PUBLIC_ROOM_ID = "public"`
- `BONUS_WORLD_RADIUS = 2400`
- `BONUS_MIN_Y = -740`
- `BONUS_MAX_Y = 760`
- `SPACE_CELL_SIZE = 240`
- `SPACE_ACTIVE_CELL_RADIUS = 2`
- `SPACE_ACTIVE_RADIUS_DISTANCE = 620`
- `SPACE_CELL_KEEPALIVE_MS = 180000`
- `HOTSPOT_MIN_CENTER_DISTANCE = 260`
- `HOTSPOT_MAX_CENTER_DISTANCE = 2160`
- `HOTSPOT_CLUSTER_MIN_SEPARATION = 520`
- `HOTSPOT_MIN_COUNT = 2`
- `HOTSPOT_MAX_COUNT = 5`
- `DEFAULT_PICKUP_RADIUS = 1.5`
- `MAGNET_PICKUP_RADIUS = 5.25`
- `BASE_ACTIVE_BONUSES = 168`
- `ACTIVE_BONUSES_PER_EXTRA_PLAYER = 28`
- `MAX_ACTIVE_BONUS_BUDGET = 480`
- `AMBIENT_BONUSES_PER_CELL_MIN = 2`
- `AMBIENT_BONUSES_PER_CELL_MAX = 4`
- `ASTEROID_HOME_SAFE_RADIUS = 420`
- `ASTEROID_NEAR_BAND_RADIUS = 960`
- `ASTEROID_DORMANT_DESPAWN_MS = 45000`
- `BASE_ACTIVE_ASTEROIDS = 24`
- `ACTIVE_ASTEROIDS_PER_EXTRA_PLAYER = 8`
- `ACTIVE_ASTEROIDS_PER_ACTIVE_CELL = 0.45`
- `MAX_ACTIVE_ASTEROIDS = 96`
- `BASE_ACTIVE_RESOURCES = 54`
- `ACTIVE_RESOURCES_PER_EXTRA_PLAYER = 10`
- `ACTIVE_RESOURCES_PER_HOTSPOT = 4`
- `MAX_ACTIVE_RESOURCES = 180`
- `SNAPSHOT_BONUS_RADIUS = 820`
- `SNAPSHOT_ASTEROID_RADIUS = 720`
- `SNAPSHOT_RESOURCE_RADIUS = 860`
- `SNAPSHOT_PROJECTILE_RADIUS = 760`
- `SNAPSHOT_HOTSPOT_RADIUS = 1320`
- `SNAPSHOT_EVENT_RADIUS = 1200`

## Константы asteroid/resource mining
- `ASTEROIDS_PER_CELL_MIN`
- `ASTEROIDS_PER_CELL_MAX`
- `ASTEROID_DRIFT_MIN_SPEED`
- `ASTEROID_DRIFT_MAX_SPEED`
- `ASTEROID_SPIN_MIN_SPEED`
- `ASTEROID_SPIN_MAX_SPEED`
- `ASTEROID_MIN_RADIUS`
- `ASTEROID_MAX_RADIUS`
- `ASTEROID_DESTROY_FX_MS`
- `ASTEROID_HIT_DAMAGE`
- `ASTEROID_BONUS_DROP_CHANCE`
- `ASTEROID_RESOURCE_DROP_MIN`
- `ASTEROID_RESOURCE_DROP_MAX`
- `RESOURCE_PICKUP_RADIUS`
- `RESOURCE_ECHO_DELAY_MIN_MS`
- `RESOURCE_ECHO_DELAY_MAX_MS`
- `RESOURCE_ECHO_SPAWN_CHANCE`
- `HOTSPOT_MIN_ACTIVE_RESOURCES`
- `HOTSPOT_MIN_ACTIVE_RESOURCES_MAX`
- `HOTSPOT_RESOURCE_SPAWN_CHANCE`
- `HOTSPOT_RESOURCE_VALUE_MIN`
- `HOTSPOT_RESOURCE_VALUE_MAX`
- `FIRE_COOLDOWN_MS`
- `PROJECTILE_SPEED`
- `PROJECTILE_TTL_MS`
- `PROJECTILE_RADIUS`

## Константы M8a (comet)
- `COMET_EVENT_INITIAL_DELAY_MS`
- `COMET_EVENT_MIN_INTERVAL_MS`
- `COMET_EVENT_MAX_INTERVAL_MS`
- `COMET_EVENT_ACTIVE_MS`
- `COMET_TRAIL_BONUS_COUNT`
- `COMET_TRAIL_POINT_INTERVAL_MS`
- `COMET_TRAIL_LAG_MS`
- `COMET_BONUS_TTL_MIN_MS`
- `COMET_BONUS_TTL_MAX_MS`
- `COMET_BONUS_VALUE`
- `COMET_PATH_MIN_CENTER_DISTANCE`
- `COMET_PATH_MAX_CENTER_DISTANCE`
- `COMET_PATH_MIN_HALF_LENGTH`
- `COMET_PATH_MAX_HALF_LENGTH`
- `COMET_PATH_MIN_ARC_OFFSET`
- `COMET_PATH_MAX_ARC_OFFSET`
- `COMET_CURVE_CHANCE`

## Константы M8b (anomaly)
- `ANOMALY_EVENT_INITIAL_DELAY_MS`
- `ANOMALY_EVENT_INTERVAL_MS`
- `ANOMALY_LIFETIME_MS`
- `ANOMALY_TRIGGER_RADIUS`
- `ANOMALY_EFFECT_TYPE`
- `ANOMALY_EFFECT_DURATION_MS`
- `ANOMALY_ACCEL_MULTIPLIER`
- `ANOMALY_BOOST_IMPULSE_MULTIPLIER`
- `ANOMALY_MAX_SPEED_MULTIPLIER`

## Константы M9 (effects)
- `BONUS_PICKUP_RADIUS`
- `MAGNET_PICKUP_RADIUS`
- `MAGNET_PICKUP_RADIUS_SQ`
- `EFFECT_TYPES`
- `EFFECT_DURATION_TURBO_MS`
- `EFFECT_DURATION_SHIELD_MS`
- `EFFECT_DURATION_MAGNET_MS`
- `EFFECT_DURATION_PING_MS`
- `EFFECT_DURATION_JAMMER_MS`
- `EFFECT_PICKUP_RADIUS`
- `EFFECT_PICKUP_RESPAWN_MIN_MS`
- `EFFECT_PICKUP_RESPAWN_MAX_MS`
- `EFFECT_PICKUP_LIFETIME_MIN_MS`
- `EFFECT_PICKUP_LIFETIME_MAX_MS`
- `EFFECT_PICKUP_MIN_CENTER_DISTANCE`
- `EFFECT_PICKUP_MAX_CENTER_DISTANCE`
- `EFFECT_PICKUP_DEFS`
- `TURBO_ACCEL_MULTIPLIER`
- `TURBO_BOOST_IMPULSE_MULTIPLIER`
- `TURBO_MAX_SPEED_MULTIPLIER`
- `MAGNET_PICKUP_RADIUS_MULTIPLIER`
- `SHIELD_CHARGES`
- `PING_TARGET_COUNT`

## Константы post-M hotspot turnover
- `HOTSPOT_TARGET_ROLL_MIN_MS`
- `HOTSPOT_TARGET_ROLL_MAX_MS`
- `HOTSPOT_LIFETIME_MIN_MS`
- `HOTSPOT_LIFETIME_MAX_MS`
- `AMBIENT_BONUS_LIFETIME_MIN_MS`
- `AMBIENT_BONUS_LIFETIME_MAX_MS`
- `HOTSPOT_BONUS_LIFETIME_MIN_MS`
- `HOTSPOT_BONUS_LIFETIME_MAX_MS`
- `HOTSPOT_MIN_ACTIVE_BONUSES`
- `HOTSPOT_MIN_ACTIVE_BONUSES_MAX`
- `HOTSPOT_MIGRATION_SEED_COUNT`
- `HOTSPOT_STALE_BONUS_CLEANUP_MS`
- `AMBIENT_HOTSPOT_CLEARANCE`
- `SPECIAL_EVENT_HOTSPOT_CLEARANCE`

## Как проверить M4 вручную (2 окна)
1. Запустить `npm run dev`.
2. Открыть `http://localhost:5173` в двух отдельных вкладках/окнах.
3. Двигать корабль в окне A:
   - в окне B должен быть виден второй корабль;
   - движение удалённого корабля должно быть плавным, без телепортов.
4. Закрыть окно A:
   - в окне B удалённый корабль должен исчезнуть.
5. Повторить в обратную сторону (двигать окно B и наблюдать в окне A).

## Интерполяция remote players
- Каждый удалённый игрок имеет собственный буфер последних snapshot-состояний.
- Клиент рендерит удалённого игрока с задержкой относительно server time (`renderTime = now - remoteInterpolationDelay`).
- Между двумя состояниями выполняется:
  - позиция: `lerp`;
  - ориентация: `slerp` quaternion.
- Если данных для интерполяции пока мало, применяется мягкий catch-up к последнему состоянию.

## Известные проблемы
- В `npm run dev` процессы работают в foreground; для остановки использовать `Ctrl+C`.
- Нет мини-чата и нет постоянного хранения party-состояния между сессиями.
- Баланс спавна/скоростей/таймеров событий настроен для релизного smoke-test, а не для финальной live-экономики.
- Большой мир строится вокруг активных ячеек игроков: глубокий дальний космос вне interest-радиуса не симулируется непрерывно и не рендерится целиком.
- Private rooms пока invite-only:
  - списка комнат нет;
  - moderation/visibility settings нет;
  - persistence между рестартами сервера нет.
- Party-система пока решает `join near friend` и совместима с private rooms, но не даёт состава группы, ролей и persistence.
- Projectile loop пока нужен для asteroid mining; полноценного ship-vs-ship оружия, PvE-целей и боевого баланса ещё нет.
- Нет отдельной UI-панели громкости/mute; текущий sound layer deliberately quiet и рассчитан на baseline ambience.

## Что дальше после релиза
- Более глубокая social layer поверх public/private rooms.
- Косметическая прогрессия, апгрейды и монетизация.
- Полноценная боевая система поверх текущего collision-based contour.
- Дополнительные world events, UI-карта, чат и friend/account system.
