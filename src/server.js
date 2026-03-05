const Application = require('./framework');
const app = new Application();

app.use(async (req, res, next) => {
  console.log(`🕐 [${new Date().toLocaleTimeString()}] ${req.method} ${req.url}`);
  await next();
});

app.use(async (req, res, next) => {
  req.philosophy = {
    timestamp: Date.now(),
    message: "Познай самого себя"
  };
  await next();
});

app.setErrorHandler((err, req, res) => {
  res.status(500).json({
    error: "Философский апокалипсис",
    message: err.message,
    solution: "Cogito ergo sum - подумай и исправь"
  });
});

app.get('/philosophers', (req, res) => {
  const philosophers = [
    { id: 1, name: "Сократ", period: "469–399 до н.э.", idea: "Я знаю, что ничего не знаю" },
    { id: 2, name: "Платон", period: "427–347 до н.э.", idea: "Мир идей" },
    { id: 3, name: "Аристотель", period: "384–322 до н.э.", idea: "Логика и этика" },
    { id: 4, name: "Кант", period: "1724–1804", idea: "Категорический императив" },
    { id: 5, name: "Ницше", period: "1844–1900", idea: "Сверхчеловек и воля к власти" }
  ];
  
  res.json({
    data: philosophers,
    count: philosophers.length,
    philosophy: req.philosophy.message
  });
});

app.get('/philosophers/:id', (req, res) => {
  const id = parseInt(req.params.id);
  
  const philosophers = {
    1: { name: "Сократ", quote: "Я знаю, что ничего не знаю", method: "Диалектика" },
    2: { name: "Платон", quote: "В человеке заключено дитя, которое хочет играть", work: "Государство" },
    3: { name: "Аристотель", quote: "Платон мне друг, но истина дороже", work: "Метафизика" },
    4: { name: "Кант", quote: "Имей мужество пользоваться собственным умом", work: "Критика чистого разума" },
    5: { name: "Ницше", quote: "Бог мертв", work: "Так говорил Заратустра" }
  };

  const philosopher = philosophers[id];
  
  if (philosopher) {
    res.json({
      data: philosopher,
      requestedId: id,
      philosophy: "Каждый философ уникален"
    });
  } else {
    res.status(404).json({ 
      error: "Философ не найден",
      message: "Такого мыслителя нет в нашем мире"
    });
  }
});

app.get('/search', (req, res) => {
  const { era, concept, philosopher } = req.query;
  
  const knowledge = {
    ancient: ["Сократ", "Платон", "Аристотель", "Эпикур"],
    enlightenment: ["Кант", "Руссо", "Вольтер", "Гоббс"],
    modern: ["Ницше", "Шопенгауэр", "Кьеркегор", "Хайдеггер"]
  };

  if (era && knowledge[era]) {
    res.json({
      searchParams: req.query,
      result: knowledge[era],
      note: `Философы эпохи ${era}`
    });
  } else if (concept) {
    res.json({
      searchParams: req.query,
      result: `Ищем концепцию: ${concept}`,
      note: "Философские концепции требуют глубокого изучения"
    });
  } else {
    res.json({
      searchParams: req.query,
      result: "Укажите параметры поиска: era, concept или philosopher",
      example: "/search?era=ancient&concept=диалектика"
    });
  }
});

app.post('/thoughts', (req, res) => {
  const thought = req.body;
  
  if (!thought.text || !thought.philosopher) {
    return res.status(400).json({
      error: "Неполная мысль",
      message: "Мысль должна содержать текст и автора",
      example: {
        text: "Человек есть мера всех вещей",
        philosopher: "Протагор",
        era: "Древняя Греция"
      }
    });
  }

  res.status(201).json({
    message: "Мысль добавлена в вечность",
    data: {
      id: Date.now(),
      ...thought,
      createdAt: new Date().toISOString()
    },
    philosophy: "Cogito ergo sum (Я мыслю, следовательно существую)"
  });
});

app.put('/concepts/:conceptId', (req, res) => {
  const conceptId = req.params.conceptId;
  const concept = req.body;

  res.json({
    message: `Концепция с ID ${conceptId} обновлена`,
    oldVersion: "Старая версия истины",
    newVersion: concept,
    philosophy: "Все течет, все меняется (Гераклит)"
  });
});

app.patch('/treatises/:id', (req, res) => {
  const id = req.params.id;
  const updates = req.body;

  res.json({
    message: `Трактат ${id} обновлен`,
    changes: updates,
    philosophy: "Истина всегда в становлении"
  });
});

app.delete('/school/:name', (req, res) => {
  const name = req.params.name;
  const confirm = req.query.confirm;

  if (confirm !== 'true') {
    return res.status(400).json({
      error: "Осторожно!",
      message: "Добавьте ?confirm=true чтобы удалить школу",
      philosophy: "Разрушать легче, чем созидать"
    });
  }

  res.json({
    message: `Школа "${name}" удалена из истории`,
    deletedAt: new Date().toISOString(),
    philosophy: "Конец - это всегда новое начало"
  });
});

app.get('/query-demo', (req, res) => {
  res.json({
    message: "Демонстрация req.query",
    query: req.query,
    explanation: "Все что после ? в URL попадает сюда"
  });
});

app.get('/params-demo/:param1/:param2', (req, res) => {
  res.json({
    message: "Демонстрация req.params",
    params: req.params,
    explanation: "Параметры из URL доступны через req.params"
  });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log("\n" + "=".repeat(50));
  console.log("🎭 ФИЛОСОФСКИЙ СЕРВЕР ЗАПУЩЕН");
  console.log("=".repeat(50));
  console.log(`📍 Порт: ${PORT}`);
  console.log(`🌐 URL: http://localhost:${PORT}`);
  console.log("\n📚 ДОСТУПНЫЕ МАРШРУТЫ:");
  console.log("-".repeat(40));
  console.log("GET    /philosophers           - список философов");
  console.log("GET    /philosophers/:id       - философ по ID");
  console.log("GET    /search?era=...         - поиск по эпохе");
  console.log("GET    /query-demo?key=value   - демо query");
  console.log("GET    /params-demo/:p1/:p2    - демо params");
  console.log("POST   /thoughts                - добавить мысль");
  console.log("PUT    /concepts/:id            - обновить концепцию");
  console.log("PATCH  /treatises/:id           - обновить трактат");
  console.log("DELETE /school/:name?confirm=true - удалить школу");
  console.log("=".repeat(50));
});