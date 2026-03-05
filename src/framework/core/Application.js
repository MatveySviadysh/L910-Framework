const http = require('http');
const url = require('url');
const Router = require('./Router');
const Request = require('./Request');
const Response = require('./Response');
const EventEmitter = require('events');

class Application extends EventEmitter {
  constructor() {
    super();
    this.router = new Router();
    this.middlewares = [];
    this.errorHandler = null;
  }

  use(middleware) {
    if (typeof middleware === 'function') {
      this.middlewares.push(middleware);
    }
    return this;
  }

  get(path, handler) {
    this.router.get(path, handler);
  }

  post(path, handler) {
    this.router.post(path, handler);
  }

  put(path, handler) {
    this.router.put(path, handler);
  }

  patch(path, handler) {
    this.router.patch(path, handler);
  }

  delete(path, handler) {
    this.router.delete(path, handler);
  }

  setErrorHandler(handler) {
    this.errorHandler = handler;
  }

  async _handleRequest(req, res) {
    const request = new Request(req);
    const response = new Response(res);
    
    try {
      if (['POST', 'PUT', 'PATCH'].includes(req.method)) {
        await request.parseBody();
      }

      let middlewareIndex = 0;
      const runMiddleware = async () => {
        if (middlewareIndex < this.middlewares.length) {
          const middleware = this.middlewares[middlewareIndex];
          middlewareIndex++;
          await middleware(request, response, runMiddleware);
        }
      };

      await runMiddleware();

      const parsedUrl = url.parse(req.url, true);
      const route = this.router.findRoute(req.method, parsedUrl.pathname);

      if (route) {
        request._params = route.params;
        this.emit('routeMatched', { method: req.method, path: req.url });
        await route.handler(request, response);
      } else {
        this.emit('routeNotFound', { method: req.method, path: req.url });
        response.status(404).json({ error: 'Философский путь не найден', message: 'Такой страницы не существует в мире идей' });
      }
    } catch (error) {
      this.emit('error', error);
      
      if (this.errorHandler) {
        this.errorHandler(error, request, response);
      } else {
        response.status(500).json({ error: 'Философский кризис', message: error.message });
      }
    }
  }

  listen(port, callback) {
    const server = http.createServer((req, res) => {
      this._handleRequest(req, res);
    });

    this.on('routeMatched', (data) => {
      console.log(`📚 Найден путь: ${data.method} ${data.path}`);
    });

    this.on('routeNotFound', (data) => {
      console.log(`❓ Путь не найден: ${data.method} ${data.path}`);
    });

    this.on('error', (error) => {
      console.error('💥 Ошибка:', error);
    });

    return server.listen(port, callback);
  }
}

module.exports = Application;