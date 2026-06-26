// CloudFront Function (viewer-request) for the csshardwood.dk distribution.
//
// The S3 origin stores pages as /om/index.html, /produkt/<slug>/index.html, etc.
// An S3 REST origin does not resolve a directory request to its index document, so
// this function appends index.html to directory-style URIs. Requests for real files
// (anything containing a ".") pass through untouched.
//
// Deployed manually to CloudFront (create-function + publish-function, then associated
// to the default cache behaviour as the viewer-request handler). Kept here for the record.
function handler(event) {
  var request = event.request;
  var uri = request.uri;
  if (uri.endsWith('/')) {
    request.uri += 'index.html';
  } else if (!uri.includes('.')) {
    request.uri += '/index.html';
  }
  return request;
}
