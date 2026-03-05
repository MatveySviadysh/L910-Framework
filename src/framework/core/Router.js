class Router {
  constructor() {
    this.routes = {
      GET: [],
      POST: [],
      PUT: [],
      PATCH: [],
      DELETE: []
    };
    this.middlewares = [];
  }

  addMiddleware(middleware) {
    this.middlewares.push(middleware);
  }

  _addRoute(method, path, handler) {
    const paramNames = [];
    const pattern = path.replace(/:([^/]+)/g, (match, paramName) => {
      paramNames.push(paramName);
      return '([^/]+)';
    });

    const regex = new RegExp(`^${pattern}$`);

    this.routes[method].push({
      path,
      regex,
      paramNames,
      handler
    });
  }

  get(path, handler) {
    this._addRoute('GET', path, handler);
  }

  post(path, handler) {
    this._addRoute('POST', path, handler);
  }

  put(path, handler) {
    this._addRoute('PUT', path, handler);
  }

  patch(path, handler) {
    this._addRoute('PATCH', path, handler);
  }

  delete(path, handler) {
    this._addRoute('DELETE', path, handler);
  }

  findRoute(method, pathname) {
    const methodRoutes = this.routes[method] || [];
    
    for (const route of methodRoutes) {
      const match = pathname.match(route.regex);
      if (match) {
        const params = {};
        route.paramNames.forEach((name, index) => {
          params[name] = match[index + 1];
        });
        return { handler: route.handler, params };
      }
    }
    return null;
  }
}

module.exports = Router;