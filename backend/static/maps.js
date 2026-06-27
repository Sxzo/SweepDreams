// Real Leaflet maps for Sweep Dreams. Light CARTO/OSM tiles, the ward/section
// boundary from our zones.geojson, and a Chicago-star pin at the address.
(function () {
  "use strict";

  var CHICAGO = [41.8781, -87.6298];
  var POLY_STYLE = {
    color: "#1E9FD6", // --sky-500
    weight: 3,
    opacity: 1,
    fillColor: "#41B6E6", // --sky-400
    fillOpacity: 0.16,
    lineJoin: "round",
  };

  var STAR_SVG =
    '<svg width="34" height="34" viewBox="0 0 44 44" aria-hidden="true">' +
    '<ellipse cx="22" cy="40" rx="9" ry="3" fill="rgba(14,34,56,0.18)"/>' +
    '<circle cx="22" cy="22" r="13" fill="#fff" stroke="#1E9FD6" stroke-width="3"/>' +
    '<path transform="translate(15,15) scale(0.14)" d="M50 2 L61 31 L91.6 26 L72 50 L91.6 74 L61 69 L50 98 L39 69 L8.4 74 L28 50 L8.4 26 L39 31 Z" fill="#1E9FD6"/>' +
    "</svg>";

  function starIcon() {
    return L.divIcon({
      className: "star-pin",
      html: STAR_SVG,
      iconSize: [34, 40],
      iconAnchor: [17, 36],
    });
  }

  function tileLayer() {
    return L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
      subdomains: "abcd",
      maxZoom: 19,
      attribution: "",
    });
  }

  // Create a map bound to an element. `interactive: false` makes a calm,
  // non-draggable display map (used for the rotating hero).
  function create(el, opts) {
    opts = opts || {};
    var interactive = opts.interactive !== false;
    var map = L.map(el, {
      zoomControl: interactive,
      attributionControl: false,
      scrollWheelZoom: interactive,
      dragging: interactive,
      doubleClickZoom: interactive,
      boxZoom: interactive,
      keyboard: interactive,
      tap: interactive,
    });
    map.setView(CHICAGO, 11);
    tileLayer().addTo(map);

    var overlay = L.layerGroup().addTo(map);

    function clear() {
      overlay.clearLayers();
    }

    // data: { geometry, bounds, point }
    function setZone(data) {
      clear();
      if (!data) return;
      if (data.geometry) {
        L.geoJSON(data.geometry, { style: function () { return POLY_STYLE; } }).addTo(overlay);
      }
      if (data.bounds) {
        map.fitBounds(data.bounds, { padding: [28, 28], maxZoom: 16 });
      }
      if (data.point && typeof data.point.lat === "number") {
        L.marker([data.point.lat, data.point.lng], {
          icon: starIcon(),
          keyboard: false,
          interactive: false,
        }).addTo(overlay);
      }
    }

    // Like setZone but eases the camera (used by the hero rotation).
    function flyZone(data) {
      clear();
      if (!data) return;
      if (data.geometry) {
        L.geoJSON(data.geometry, { style: function () { return POLY_STYLE; } }).addTo(overlay);
      }
      if (data.bounds) {
        map.flyToBounds(data.bounds, { padding: [28, 28], maxZoom: 15, duration: 1.6 });
      }
    }

    return {
      map: map,
      setZone: setZone,
      flyZone: flyZone,
      invalidate: function () {
        map.invalidateSize();
      },
    };
  }

  // Fetch a ward/section shape from the API. Returns a Promise<{geometry,bounds}>.
  var shapeCache = {};
  function fetchShape(ward, section) {
    var key = ward + "/" + (section || "");
    if (shapeCache[key]) return Promise.resolve(shapeCache[key]);
    var url = "/api/zone-shape?ward=" + encodeURIComponent(ward);
    if (section) url += "&section=" + encodeURIComponent(section);
    return fetch(url)
      .then(function (r) {
        return r.ok ? r.json() : null;
      })
      .then(function (data) {
        if (data) shapeCache[key] = data;
        return data;
      })
      .catch(function () {
        return null;
      });
  }

  window.SweepMaps = { create: create, fetchShape: fetchShape };
})();
