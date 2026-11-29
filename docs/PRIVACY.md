# Privacy

[Português (Brasil)](pt-BR/PRIVACIDADE.md)

The current local application has no accounts, analytics integration or application backend. Graphics diagnostics are calculated and displayed in the browser and are not intentionally transmitted by the project. The language preference is stored in localStorage under `where-the-waters-meet.language`. Clearing the site's browser data removes it.

The browser requests map tiles directly from OpenStreetMap. The service may receive IP addresses, request headers, referrer information and tile coordinates, which reveal the approximate map area being viewed. Browser caching follows HTTP headers. See the [OSMF privacy policy](https://osmfoundation.org/wiki/Privacy_Policy) and [tile policy](https://operations.osmfoundation.org/policies/tiles/).

When experimental 3D terrain is enabled, the browser also requests elevation tiles from AWS/Mapzen; those requests expose similar network and tile-coordinate information. Optional local water and satellite assets are served from the loopback development or preview server and are not intentionally uploaded by the application.

External links are subject to their providers' policies. The project does not request device geolocation. Public hosting, if introduced, may add provider logs and require this document to be updated.

Avoid including credentials, personal information or precise private locations in public bug reports.
