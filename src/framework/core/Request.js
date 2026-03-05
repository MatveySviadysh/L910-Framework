const url = require('url');
const querystring = require('querystring');

class Request {
  constructor(req, params = {}) {
    this.req = req;
    this._body = null;
    this._params = params;
    this._query = null;
    this._parseQuery();
  }

  _parseQuery() {
    const parsedUrl = url.parse(this.req.url, true);
    this._query = parsedUrl.query || {};
  }

  async parseBody() {
    return new Promise((resolve, reject) => {
      let body = [];
      this.req.on('data', (chunk) => {
        body.push(chunk);
      }).on('end', () => {
        body = Buffer.concat(body).toString();
        
        if (body) {
          try {
            this._body = JSON.parse(body);
          } catch (e) {
            this._body = querystring.parse(body);
          }
        } else {
          this._body = {};
        }
        resolve(this._body);
      }).on('error', (err) => {
        reject(err);
      });
    });
  }

  get body() {
    return this._body || {};
  }

  get params() {
    return this._params;
  }

  get query() {
    return this._query;
  }

  get method() {
    return this.req.method;
  }

  get url() {
    return this.req.url;
  }

  get headers() {
    return this.req.headers;
  }
}

module.exports = Request;