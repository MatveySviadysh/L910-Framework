class Response {
  constructor(res) {
    this.res = res;
    this.statusCode = 200;
    this.headers = {
      'Content-Type': 'text/plain'
    };
  }

  status(code) {
    this.statusCode = code;
    return this;
  }

  send(data) {
    this.res.writeHead(this.statusCode, this.headers);
    
    if (typeof data === 'string' || data instanceof Buffer) {
      this.res.end(data);
    } else {
      this.res.end(String(data));
    }
    return this;
  }

  json(data) {
  this.headers['Content-Type'] = 'application/json; charset=utf-8';
  this.res.writeHead(this.statusCode, this.headers);
  this.res.end(JSON.stringify(data, null, 2));
  return this;
}

  setHeader(name, value) {
    this.headers[name] = value;
    return this;
  }
}

module.exports = Response;