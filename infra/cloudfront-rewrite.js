// CloudFront Function (viewer-request) for the csshardwood.dk distribution.
//
// 1. Redirects www.csshardwood.dk -> csshardwood.dk with a 301 (canonical host).
// 2. Appends index.html to directory-style URIs, because the S3 REST origin does not
//    resolve a directory request to its index document. Requests for real files
//    (anything containing a ".") pass through untouched.
//
// Deployed manually to CloudFront (update-function + publish-function). The function is
// associated to the default cache behaviour as the viewer-request handler. Kept here for
// the record.
function handler(event) {
  var request = event.request;
  var host = request.headers.host && request.headers.host.value;

  // 1. www -> non-www, preserving path and query string.
  if (host === 'www.csshardwood.dk') {
    var qs = request.querystring;
    var query = '';
    if (qs) {
      var parts = [];
      for (var key in qs) {
        var v = qs[key];
        if (v.multiValue) {
          for (var i = 0; i < v.multiValue.length; i++) {
            parts.push(key + '=' + v.multiValue[i].value);
          }
        } else {
          parts.push(v.value === '' ? key : key + '=' + v.value);
        }
      }
      if (parts.length) query = '?' + parts.join('&');
    }
    return {
      statusCode: 301,
      statusDescription: 'Moved Permanently',
      headers: { location: { value: 'https://csshardwood.dk' + request.uri + query } },
    };
  }

  // 2. Append index.html to directory URIs for the S3 origin.
  var uri = request.uri;
  if (uri.endsWith('/')) {
    request.uri += 'index.html';
  } else if (!uri.includes('.')) {
    request.uri += '/index.html';
  }
  return request;
}
