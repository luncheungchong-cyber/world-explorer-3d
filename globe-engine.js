/**
 * globe-engine.js
 * Zero-dependency 3D WebGL Globe Engine with:
 * - High-resolution procedural Earth Day + Ocean Specular + Drifting Cloud textures
 * - Custom GLSL shaders (Blinn-Phong ocean specular, Fresnel atmospheric halo, drifting clouds)
 * - True 3D camera projection, inertia dragging, pinch/wheel zoom, smooth fly-to animations
 * - Synchronized HiDPI 2D overlay for crisp interactive 3D markers, labels, great-circle arcs,
 *   and animated Plane / Car / Ship journeys starting from Hong Kong!
 * - Automatic graceful Canvas-2D 3D-projected fallback if WebGL is unavailable.
 */
(function () {
  const DEG2RAD = Math.PI / 180;
  const RAD2DEG = 180 / Math.PI;

  function latLonToVec3(latDeg, lonDeg, r = 1) {
    const phi = latDeg * DEG2RAD;
    const lam = lonDeg * DEG2RAD;
    const cPhi = Math.cos(phi);
    return [
      r * cPhi * Math.sin(lam),
      r * Math.sin(phi),
      r * cPhi * Math.cos(lam)
    ];
  }

  function dot3(a, b) {
    return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  }

  function len3(v) {
    return Math.hypot(v[0], v[1], v[2]);
  }

  function norm3(v) {
    const l = len3(v) || 1;
    return [v[0] / l, v[1] / l, v[2] / l];
  }

  function slerpVec3(a, b, t) {
    const na = norm3(a);
    const nb = norm3(b);
    let d = Math.max(-1, Math.min(1, dot3(na, nb)));
    const omega = Math.acos(d);
    if (omega < 0.0001) {
      return norm3([
        na[0] + (nb[0] - na[0]) * t,
        na[1] + (nb[1] - na[1]) * t,
        na[2] + (nb[2] - na[2]) * t
      ]);
    }
    const sinO = Math.sin(omega);
    const s0 = Math.sin((1 - t) * omega) / sinO;
    const s1 = Math.sin(t * omega) / sinO;
    return [
      na[0] * s0 + nb[0] * s1,
      na[1] * s0 + nb[1] * s1,
      na[2] * s0 + nb[2] * s1
    ];
  }

  // Column-major 4x4 matrix utilities (OpenGL / WebGL convention)
  function mat4Perspective(fovRad, aspect, near, far) {
    const f = 1.0 / Math.tan(fovRad / 2);
    const nf = 1 / (near - far);
    return new Float32Array([
      f / aspect, 0, 0, 0,
      0, f, 0, 0,
      0, 0, (far + near) * nf, -1,
      0, 0, 2 * far * near * nf, 0
    ]);
  }

  function mat4Multiply(a, b) {
    const out = new Float32Array(16);
    for (let c = 0; c < 4; c++) {
      for (let r = 0; r < 4; r++) {
        out[c * 4 + r] =
          a[0 * 4 + r] * b[c * 4 + 0] +
          a[1 * 4 + r] * b[c * 4 + 1] +
          a[2 * 4 + r] * b[c * 4 + 2] +
          a[3 * 4 + r] * b[c * 4 + 3];
      }
    }
    return out;
  }

  function mat4RotateX(rad) {
    const c = Math.cos(rad);
    const s = Math.sin(rad);
    return new Float32Array([
      1, 0, 0, 0,
      0, c, s, 0,
      0, -s, c, 0,
      0, 0, 0, 1
    ]);
  }

  function mat4RotateY(rad) {
    const c = Math.cos(rad);
    const s = Math.sin(rad);
    return new Float32Array([
      c, 0, -s, 0,
      0, 1, 0, 0,
      s, 0, c, 0,
      0, 0, 0, 1
    ]);
  }

  function mat4Translate(x, y, z) {
    return new Float32Array([
      1, 0, 0, 0,
      0, 1, 0, 0,
      0, 0, 1, 0,
      x, y, z, 1
    ]);
  }

  function mat4Scale(s) {
    return new Float32Array([
      s, 0, 0, 0,
      0, s, 0, 0,
      0, 0, s, 0,
      0, 0, 0, 1
    ]);
  }

  function transformVec3(m, v) {
    const x = v[0], y = v[1], z = v[2];
    const rx = m[0] * x + m[4] * y + m[8] * z + m[12];
    const ry = m[1] * x + m[5] * y + m[9] * z + m[13];
    const rz = m[2] * x + m[6] * y + m[10] * z + m[14];
    const rw = m[3] * x + m[7] * y + m[11] * z + m[15];
    return [rx, ry, rz, rw];
  }

  // Generate high-res colorful Earth texture + ocean specular mask + drifting clouds
  function buildEarthTextures() {
    const W = 2048;
    const H = 1024;

    const colorCanvas = document.createElement("canvas");
    colorCanvas.width = W;
    colorCanvas.height = H;
    const ctx = colorCanvas.getContext("2d");

    // 1. Vibrant storybook ocean gradient
    const oceanGrad = ctx.createLinearGradient(0, 0, 0, H);
    oceanGrad.addColorStop(0.0, "#1d6fa3");
    oceanGrad.addColorStop(0.15, "#1b82c2");
    oceanGrad.addColorStop(0.5, "#1997d6");
    oceanGrad.addColorStop(0.85, "#1b82c2");
    oceanGrad.addColorStop(1.0, "#246ea0");
    ctx.fillStyle = oceanGrad;
    ctx.fillRect(0, 0, W, H);

    // Subtle ocean wave texture & latitude/longitude lines
    ctx.strokeStyle = "rgba(255, 255, 255, 0.09)";
    ctx.lineWidth = 1.2;
    for (let lat = -60; lat <= 60; lat += 30) {
      const y = ((90 - lat) / 180) * H;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }
    // Equator slightly brighter dashed line
    ctx.save();
    ctx.strokeStyle = "rgba(255, 240, 175, 0.28)";
    ctx.setLineDash([12, 10]);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, H / 2);
    ctx.lineTo(W, H / 2);
    ctx.stroke();
    ctx.restore();

    for (let lon = -150; lon <= 180; lon += 30) {
      const x = ((lon + 180) / 360) * W;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }

    // Helper to trace landmass polygons
    const tracePolygons = (c) => {
      const lands = (window.WORLD_MAP_DATA && window.WORLD_MAP_DATA.landmasses) || [];
      for (const poly of lands) {
        c.beginPath();
        poly.coords.forEach(([lon, lat], idx) => {
          const x = ((lon + 180) / 360) * W;
          const y = ((90 - lat) / 180) * H;
          if (idx === 0) c.moveTo(x, y);
          else c.lineTo(x, y);
        });
        c.closePath();
        c.fillStyle = poly.color;
        c.fill();
      }
    };

    // 2. Coastal turquoise shallow-water halo
    ctx.save();
    ctx.shadowColor = "rgba(95, 232, 245, 0.65)";
    ctx.shadowBlur = 16;
    tracePolygons(ctx);
    ctx.restore();

    // 3. Draw solid landmasses onto a separate mask canvas so biomes stay cleanly inside land
    const landCanvas = document.createElement("canvas");
    landCanvas.width = W;
    landCanvas.height = H;
    const lctx = landCanvas.getContext("2d");
    tracePolygons(lctx);

    // Paint biomes clipped to landmass shapes
    lctx.save();
    lctx.globalCompositeOperation = "source-atop";
    const biomes = (window.WORLD_MAP_DATA && window.WORLD_MAP_DATA.biomes) || [];
    for (const b of biomes) {
      const cx = ((b.lon + 180) / 360) * W;
      const cy = ((90 - b.lat) / 180) * H;
      const rx = (b.rx / 360) * W;
      const ry = (b.ry / 180) * H;
      lctx.save();
      lctx.translate(cx, cy);
      lctx.scale(1, ry / rx);
      const rg = lctx.createRadialGradient(0, 0, rx * 0.1, 0, 0, rx);
      rg.addColorStop(0, b.color);
      rg.addColorStop(1, "rgba(255,255,255,0)");
      lctx.fillStyle = rg;
      lctx.beginPath();
      lctx.arc(0, 0, rx, 0, Math.PI * 2);
      lctx.fill();
      lctx.restore();
    }

    // Subtle organic landmass mottling so continents look lush and tactile
    for (let i = 0; i < 320; i++) {
      const rx = ((i * 1973) % W);
      const ry = ((i * 887) % H);
      const rad = 12 + (i % 34);
      lctx.fillStyle = i % 2 === 0 ? "rgba(255,255,255,0.06)" : "rgba(20,90,40,0.06)";
      lctx.beginPath();
      lctx.arc(rx, ry, rad, 0, Math.PI * 2);
      lctx.fill();
    }
    lctx.restore();

    // Composite landmasses onto main color canvas
    ctx.drawImage(landCanvas, 0, 0);

    // Crisp warm coastline outline
    const lands = (window.WORLD_MAP_DATA && window.WORLD_MAP_DATA.landmasses) || [];
    ctx.strokeStyle = "rgba(246, 238, 195, 0.65)";
    ctx.lineWidth = 2.2;
    ctx.lineJoin = "round";
    for (const poly of lands) {
      ctx.beginPath();
      poly.coords.forEach(([lon, lat], idx) => {
        const x = ((lon + 180) / 360) * W;
        const y = ((90 - lat) / 180) * H;
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.stroke();
    }

    // 4. Specular mask canvas (white = ocean specular, black = matte land)
    const specCanvas = document.createElement("canvas");
    specCanvas.width = 1024;
    specCanvas.height = 512;
    const sctx = specCanvas.getContext("2d");
    sctx.fillStyle = "#ffffff";
    sctx.fillRect(0, 0, 1024, 512);
    sctx.save();
    sctx.scale(0.5, 0.5);
    sctx.fillStyle = "#000000";
    for (const poly of lands) {
      sctx.beginPath();
      poly.coords.forEach(([lon, lat], idx) => {
        const x = ((lon + 180) / 360) * W;
        const y = ((90 - lat) / 180) * H;
        if (idx === 0) sctx.moveTo(x, y);
        else sctx.lineTo(x, y);
      });
      sctx.closePath();
      sctx.fill();
    }
    sctx.restore();

    // 5. Soft fluffy cloud layer canvas
    const cloudCanvas = document.createElement("canvas");
    cloudCanvas.width = 1024;
    cloudCanvas.height = 512;
    const cctx = cloudCanvas.getContext("2d");
    cctx.clearRect(0, 0, 1024, 512);
    let seed = 42;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < 65; i++) {
      const cx = rand() * 1024;
      const cy = 50 + rand() * 412;
      const clusters = 4 + Math.floor(rand() * 5);
      for (let k = 0; k < clusters; k++) {
        const ox = cx + (rand() - 0.5) * 90;
        const oy = cy + (rand() - 0.5) * 26;
        const r = 14 + rand() * 34;
        const rg = cctx.createRadialGradient(ox, oy, 2, ox, oy, r);
        rg.addColorStop(0, "rgba(255, 255, 255, 0.52)");
        rg.addColorStop(0.6, "rgba(255, 255, 255, 0.22)");
        rg.addColorStop(1, "rgba(255, 255, 255, 0)");
        cctx.fillStyle = rg;
        cctx.beginPath();
        cctx.arc(ox, oy, r, 0, Math.PI * 2);
        cctx.fill();
      }
    }

    return { colorCanvas, specCanvas, cloudCanvas };
  }

  function createSphereGeometry(latBands, lonBands, radius) {
    const positions = [];
    const normals = [];
    const uvs = [];
    const indices = [];

    for (let j = 0; j <= latBands; j++) {
      const v = j / latBands;
      const lat = (90 - v * 180) * DEG2RAD;
      const sinLat = Math.sin(lat);
      const cosLat = Math.cos(lat);

      for (let i = 0; i <= lonBands; i++) {
        const u = i / lonBands;
        const lon = (u * 360 - 180) * DEG2RAD;
        const nx = cosLat * Math.sin(lon);
        const ny = sinLat;
        const nz = cosLat * Math.cos(lon);

        positions.push(radius * nx, radius * ny, radius * nz);
        normals.push(nx, ny, nz);
        uvs.push(u, v);
      }
    }

    const stride = lonBands + 1;
    for (let j = 0; j < latBands; j++) {
      for (let i = 0; i < lonBands; i++) {
        const a = j * stride + i;
        const b = (j + 1) * stride + i;
        const c = (j + 1) * stride + (i + 1);
        const d = j * stride + (i + 1);
        indices.push(a, b, d);
        indices.push(b, c, d);
      }
    }

    return {
      positions: new Float32Array(positions),
      normals: new Float32Array(normals),
      uvs: new Float32Array(uvs),
      indices: new Uint16Array(indices)
    };
  }

  class WorldGlobeEngine {
    constructor(containerEl, options = {}) {
      this.container = containerEl;
      this.onSelectPlace = options.onSelectPlace || (() => {});
      this.onHoverPlace = options.onHoverPlace || (() => {});

      // Create stacked canvases: WebGL 3D scene + HiDPI 2D interactive overlay
      this.glCanvas = document.createElement("canvas");
      this.glCanvas.className = "globe-canvas-gl";
      this.overlayCanvas = document.createElement("canvas");
      this.overlayCanvas.className = "globe-canvas-overlay";
      this.container.appendChild(this.glCanvas);
      this.container.appendChild(this.overlayCanvas);
      this.octx = this.overlayCanvas.getContext("2d");

      // Camera / globe state (starts centered smoothly near Hong Kong & Asia!)
      this.centerLon = 114.17;
      this.centerLat = 20.0;
      this.velLon = 0;
      this.velLat = 0;
      this.camDist = 3.1;
      this.targetCamDist = 3.1;
      this.fovDeg = 40;
      this.autoRotate = true;
      this.showClouds = true;
      this.cloudAngle = 0;

      // Fly-to animation
      this.flyAnim = null;

      // Places & filters
      this.places = [];
      this.filterType = "all"; // all | country | city | town
      this.filterContinent = "all";
      this.selectedPlaceId = "hong-kong";
      this.hoveredPlaceId = null;
      this.visitedIds = new Set(["hong-kong"]);
      this.hintRegion = null; // { lat, lon, label }
      this.screenPins = [];

      // Live travel animation from Hong Kong
      this.activeJourney = null; // { destPlace, mode, progress, points3D, distanceKm, unavailable }

      // Stars for space background (used in 2D overlay behind/around globe)
      this.stars = Array.from({ length: 140 }, (_, i) => ({
        x: ((i * 7919) % 1000) / 1000,
        y: ((i * 6271) % 1000) / 1000,
        r: 0.7 + ((i * 37) % 18) / 10,
        phase: i * 0.9,
        speed: 0.6 + (i % 5) * 0.35
      }));

      // Pointer interaction state
      this.isDragging = false;
      this.dragMoved = false;
      this.lastX = 0;
      this.lastY = 0;
      this.pinchStartDist = null;
      this.pinchStartCam = 3.1;

      this.textures = buildEarthTextures();
      this.initWebGL();
      this.bindEvents();
      this.resize();
      this.lastFrameTime = performance.now();
      this.loop = this.loop.bind(this);
      requestAnimationFrame(this.loop);
    }

    initWebGL() {
      const gl =
        this.glCanvas.getContext("webgl", { alpha: true, antialias: true }) ||
        this.glCanvas.getContext("experimental-webgl", { alpha: true, antialias: true });
      this.gl = gl;
      if (!gl) {
        this.useFallback2D = true;
        return;
      }
      this.useFallback2D = false;

      const compile = (type, src) => {
        const sh = gl.createShader(type);
        gl.shaderSource(sh, src);
        gl.compileShader(sh);
        if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
          console.error("Shader compile error:", gl.getShaderInfoLog(sh));
          return null;
        }
        return sh;
      };

      const link = (vsSrc, fsSrc) => {
        const p = gl.createProgram();
        gl.attachShader(p, compile(gl.VERTEX_SHADER, vsSrc));
        gl.attachShader(p, compile(gl.FRAGMENT_SHADER, fsSrc));
        gl.linkProgram(p);
        if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
          console.error("Program link error:", gl.getProgramInfoLog(p));
          return null;
        }
        return p;
      };

      // 1. Earth shader (bright daytime storybook lighting + ocean specular + soft atmospheric rim)
      const earthVS = `
        attribute vec3 aPos;
        attribute vec3 aNorm;
        attribute vec2 aUv;
        uniform mat4 uMVP;
        uniform mat4 uMV;
        varying vec2 vUv;
        varying vec3 vNormalView;
        varying vec3 vPosView;
        void main() {
          vUv = aUv;
          vec4 mvPos = uMV * vec4(aPos, 1.0);
          vPosView = mvPos.xyz;
          vNormalView = normalize((uMV * vec4(aNorm, 0.0)).xyz);
          gl_Position = uMVP * vec4(aPos, 1.0);
        }
      `;
      const earthFS = `
        precision mediump float;
        uniform sampler2D uColorMap;
        uniform sampler2D uSpecMap;
        varying vec2 vUv;
        varying vec3 vNormalView;
        varying vec3 vPosView;
        void main() {
          vec3 baseColor = texture2D(uColorMap, vUv).rgb;
          float oceanMask = texture2D(uSpecMap, vUv).r;
          vec3 N = normalize(vNormalView);
          vec3 V = normalize(-vPosView);
          vec3 L = normalize(vec3(0.55, 0.45, 0.85));
          vec3 L2 = normalize(vec3(-0.6, -0.3, 0.4));

          float diff = max(dot(N, L), 0.0);
          float fill = max(dot(N, L2), 0.0) * 0.22;
          float lighting = 0.46 + diff * 0.62 + fill;

          // Ocean sunlight glint
          vec3 H = normalize(L + V);
          float spec = pow(max(dot(N, H), 0.0), 34.0) * oceanMask * 0.42;

          // Bright atmospheric limb Fresnel glow
          float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.8);
          vec3 atmosColor = vec3(0.42, 0.80, 1.0);

          vec3 col = baseColor * lighting + vec3(1.0, 0.98, 0.90) * spec;
          col = mix(col, atmosColor, fresnel * 0.48);
          gl_FragColor = vec4(col, 1.0);
        }
      `;
      this.earthProg = link(earthVS, earthFS);

      // 2. Clouds shader
      const cloudVS = `
        attribute vec3 aPos;
        attribute vec3 aNorm;
        attribute vec2 aUv;
        uniform mat4 uMVP;
        uniform mat4 uMV;
        varying vec2 vUv;
        varying vec3 vNormalView;
        void main() {
          vUv = aUv;
          vNormalView = normalize((uMV * vec4(aNorm, 0.0)).xyz);
          gl_Position = uMVP * vec4(aPos, 1.0);
        }
      `;
      const cloudFS = `
        precision mediump float;
        uniform sampler2D uCloudMap;
        varying vec2 vUv;
        varying vec3 vNormalView;
        void main() {
          vec4 c = texture2D(uCloudMap, vUv);
          vec3 N = normalize(vNormalView);
          vec3 L = normalize(vec3(0.55, 0.45, 0.85));
          float lit = 0.72 + max(dot(N, L), 0.0) * 0.35;
          gl_FragColor = vec4(c.rgb * lit, c.a * 0.75);
        }
      `;
      this.cloudProg = link(cloudVS, cloudFS);

      // 3. Outer Atmosphere Halo shader
      const haloVS = `
        attribute vec3 aPos;
        attribute vec3 aNorm;
        uniform mat4 uMVP;
        uniform mat4 uMV;
        varying vec3 vNormalView;
        varying vec3 vPosView;
        void main() {
          vec4 mvPos = uMV * vec4(aPos, 1.0);
          vPosView = mvPos.xyz;
          vNormalView = normalize((uMV * vec4(aNorm, 0.0)).xyz);
          gl_Position = uMVP * vec4(aPos, 1.0);
        }
      `;
      const haloFS = `
        precision mediump float;
        varying vec3 vNormalView;
        varying vec3 vPosView;
        void main() {
          vec3 N = normalize(vNormalView);
          vec3 V = normalize(-vPosView);
          float c = max(dot(-N, V), 0.0);
          float glow = pow(c, 2.2) * 1.65;
          gl_FragColor = vec4(0.32, 0.78, 1.0, clamp(glow, 0.0, 0.85));
        }
      `;
      this.haloProg = link(haloVS, haloFS);

      // Geometry buffers
      const geo = createSphereGeometry(48, 64, 1.0);
      this.indexCount = geo.indices.length;

      this.posBuf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, this.posBuf);
      gl.bufferData(gl.ARRAY_BUFFER, geo.positions, gl.STATIC_DRAW);

      this.normBuf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, this.normBuf);
      gl.bufferData(gl.ARRAY_BUFFER, geo.normals, gl.STATIC_DRAW);

      this.uvBuf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, this.uvBuf);
      gl.bufferData(gl.ARRAY_BUFFER, geo.uvs, gl.STATIC_DRAW);

      this.idxBuf = gl.createBuffer();
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.idxBuf);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, geo.indices, gl.STATIC_DRAW);

      const uploadTex = (canvas, wrapRepeatX = true) => {
        const tex = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, canvas);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrapRepeatX ? gl.REPEAT : gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        return tex;
      };

      this.colorTex = uploadTex(this.textures.colorCanvas, true);
      this.specTex = uploadTex(this.textures.specCanvas, true);
      this.cloudTex = uploadTex(this.textures.cloudCanvas, true);
    }

    setPlaces(places) {
      this.places = places || [];
    }

    setFilter(type, continent = this.filterContinent) {
      this.filterType = type;
      this.filterContinent = continent;
    }

    setSelected(placeId) {
      this.selectedPlaceId = placeId;
      if (placeId) this.visitedIds.add(placeId);
    }

    setHintRegion(region) {
      this.hintRegion = region;
    }

    setAutoRotate(enabled) {
      this.autoRotate = enabled;
    }

    setShowClouds(enabled) {
      this.showClouds = enabled;
    }

    zoomBy(delta) {
      this.targetCamDist = Math.max(1.65, Math.min(4.6, this.targetCamDist + delta));
    }

    flyTo(lat, lon, targetDist = null, durationMs = 950) {
      this.autoRotate = false;
      this.velLon = 0;
      this.velLat = 0;
      // Shortest angular longitude path
      let startLon = this.centerLon;
      let diffLon = ((lon - startLon + 540) % 360) - 180;
      this.flyAnim = {
        startTime: performance.now(),
        duration: durationMs,
        startLon,
        endLon: startLon + diffLon,
        startLat: this.centerLat,
        endLat: Math.max(-75, Math.min(75, lat)),
        startDist: this.camDist,
        endDist: targetDist !== null ? Math.max(1.65, Math.min(4.6, targetDist)) : this.targetCamDist
      };
    }

    startJourney(destPlace, mode) {
      if (!destPlace || destPlace.isHome) {
        this.activeJourney = null;
        return;
      }
      const hk = window.HK_COORDS || { lat: 22.3193, lon: 114.1694 };
      const pStart = latLonToVec3(hk.lat, hk.lon, 1.0);
      const pEnd = latLonToVec3(destPlace.lat, destPlace.lon, 1.0);
      const angle = Math.acos(Math.max(-1, Math.min(1, dot3(pStart, pEnd))));
      const travelInfo = destPlace.travelFromHK && destPlace.travelFromHK[mode];
      const available = travelInfo ? travelInfo.available !== false : true;

      // Build 3D elevated arc points (higher arc for plane, skimming earth for car/ship)
      const steps = 64;
      const peakLift = mode === "plane"
        ? Math.min(0.42, 0.08 + angle * 0.16)
        : mode === "ship"
          ? Math.min(0.14, 0.03 + angle * 0.05)
          : Math.min(0.10, 0.025 + angle * 0.035);

      const points3D = [];
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const base = slerpVec3(pStart, pEnd, t);
        const lift = Math.sin(Math.PI * t) * peakLift;
        const r = 1.008 + lift;
        points3D.push([base[0] * r, base[1] * r, base[2] * r]);
      }

      // Compute midpoint to frame both Hong Kong and destination nicely!
      const mid = slerpVec3(pStart, pEnd, 0.5);
      const midLat = Math.asin(Math.max(-1, Math.min(1, mid[1]))) * RAD2DEG;
      const midLon = Math.atan2(mid[0], mid[2]) * RAD2DEG;
      const niceDist = Math.max(2.3, Math.min(3.85, 2.15 + angle * 0.85));

      this.activeJourney = {
        destPlace,
        mode,
        available,
        progress: 0,
        completed: false,
        speed: mode === "plane" ? 0.28 : mode === "car" ? 0.22 : 0.18,
        points3D,
        distanceKm: (destPlace.travelFromHK && destPlace.travelFromHK.distanceKm) || Math.round(angle * 6371)
      };

      this.flyTo(midLat, midLon, niceDist, 1000);
    }

    clearJourney() {
      this.activeJourney = null;
    }

    resize() {
      const rect = this.container.getBoundingClientRect();
      this.width = Math.max(300, rect.width);
      this.height = Math.max(300, rect.height);
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);

      this.glCanvas.width = Math.round(this.width * this.dpr);
      this.glCanvas.height = Math.round(this.height * this.dpr);
      this.overlayCanvas.width = Math.round(this.width * this.dpr);
      this.overlayCanvas.height = Math.round(this.height * this.dpr);

      if (this.gl) {
        this.gl.viewport(0, 0, this.glCanvas.width, this.glCanvas.height);
      }
    }

    bindEvents() {
      const el = this.overlayCanvas;

      window.addEventListener("resize", () => this.resize());

      el.addEventListener("pointerdown", (e) => {
        if (e.button !== undefined && e.button !== 0) return;
        this.isDragging = true;
        this.dragMoved = false;
        this.flyAnim = null;
        this.autoRotate = false;
        this.lastX = e.clientX;
        this.lastY = e.clientY;
        el.setPointerCapture(e.pointerId);
      });

      el.addEventListener("pointermove", (e) => {
        const rect = el.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;

        if (this.isDragging) {
          const dx = e.clientX - this.lastX;
          const dy = e.clientY - this.lastY;
          if (Math.hypot(dx, dy) > 3) this.dragMoved = true;

          const sens = 0.22 * (this.camDist / 3.1);
          this.centerLon -= dx * sens;
          this.centerLat = Math.max(-78, Math.min(78, this.centerLat + dy * sens));
          this.velLon = -dx * sens * 0.55;
          this.velLat = dy * sens * 0.55;
          this.lastX = e.clientX;
          this.lastY = e.clientY;
          el.style.cursor = "grabbing";
          return;
        }

        // Hover hit-test on projected pins
        const hit = this.hitTestPin(mx, my);
        const newHover = hit ? hit.place.id : null;
        if (newHover !== this.hoveredPlaceId) {
          this.hoveredPlaceId = newHover;
          this.onHoverPlace(hit ? hit.place : null);
        }
        el.style.cursor = hit ? "pointer" : "grab";
      });

      el.addEventListener("pointerup", (e) => {
        if (!this.isDragging) return;
        this.isDragging = false;
        if (el.hasPointerCapture(e.pointerId)) {
          el.releasePointerCapture(e.pointerId);
        }
        if (!this.dragMoved) {
          const rect = el.getBoundingClientRect();
          const hit = this.hitTestPin(e.clientX - rect.left, e.clientY - rect.top);
          if (hit) {
            this.onSelectPlace(hit.place);
          }
        }
      });

      el.addEventListener("wheel", (e) => {
        e.preventDefault();
        this.flyAnim = null;
        this.zoomBy(e.deltaY * 0.0018);
      }, { passive: false });

      // Touch pinch-to-zoom support
      el.addEventListener("touchstart", (e) => {
        if (e.touches.length === 2) {
          this.isDragging = false;
          const dx = e.touches[0].clientX - e.touches[1].clientX;
          const dy = e.touches[0].clientY - e.touches[1].clientY;
          this.pinchStartDist = Math.hypot(dx, dy);
          this.pinchStartCam = this.targetCamDist;
        }
      }, { passive: true });

      el.addEventListener("touchmove", (e) => {
        if (e.touches.length === 2 && this.pinchStartDist) {
          e.preventDefault();
          const dx = e.touches[0].clientX - e.touches[1].clientX;
          const dy = e.touches[0].clientY - e.touches[1].clientY;
          const dist = Math.hypot(dx, dy);
          const ratio = this.pinchStartDist / Math.max(10, dist);
          this.targetCamDist = Math.max(1.65, Math.min(4.6, this.pinchStartCam * ratio));
        }
      }, { passive: false });

      el.addEventListener("touchend", () => {
        this.pinchStartDist = null;
      });
    }

    hitTestPin(mx, my) {
      // Check front-most / highest-priority pins first
      let best = null;
      let bestDist = Infinity;
      for (let i = this.screenPins.length - 1; i >= 0; i--) {
        const pin = this.screenPins[i];
        const d = Math.hypot(mx - pin.x, my - pin.y);
        const hitR = pin.radius + 10;
        if (d <= hitR && d < bestDist) {
          best = pin;
          bestDist = d;
        }
      }
      return best;
    }

    getMatrices() {
      const aspect = this.width / this.height;
      const proj = mat4Perspective(this.fovDeg * DEG2RAD, aspect, 0.1, 30.0);
      const view = mat4Translate(0, 0, -this.camDist);
      const rotX = mat4RotateX(this.centerLat * DEG2RAD);
      const rotY = mat4RotateY(-this.centerLon * DEG2RAD);
      const model = mat4Multiply(rotX, rotY);
      const mv = mat4Multiply(view, model);
      const mvp = mat4Multiply(proj, mv);
      return { proj, view, model, mv, mvp };
    }

    project3D(vec3, mv, mvp) {
      const viewP = transformVec3(mv, vec3);
      const clip = transformVec3(mvp, vec3);
      if (clip[3] <= 0.0001) return null;
      const ndcX = clip[0] / clip[3];
      const ndcY = clip[1] / clip[3];
      const x = (ndcX * 0.5 + 0.5) * this.width;
      const y = (1 - (ndcY * 0.5 + 0.5)) * this.height;
      // Compute surface normal facing camera check
      // Camera in view space is at (0,0,0), globe center at (0,0,-camDist)
      const nx = viewP[0];
      const ny = viewP[1];
      const nz = viewP[2] + this.camDist;
      const rLen = Math.hypot(nx, ny, nz) || 1;
      // Vector from point to camera = (-viewP[0], -viewP[1], -viewP[2])
      const vx = -viewP[0], vy = -viewP[1], vz = -viewP[2];
      const vLen = Math.hypot(vx, vy, vz) || 1;
      const facing = (nx * vx + ny * vy + nz * vz) / (rLen * vLen);
      return { x, y, depth: viewP[2], facing };
    }

    renderWebGL(mats) {
      const gl = this.gl;
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.DEPTH_TEST);
      gl.enable(gl.CULL_FACE);

      const bindSphereAttribs = (prog, hasUv) => {
        const aPos = gl.getAttribLocation(prog, "aPos");
        gl.bindBuffer(gl.ARRAY_BUFFER, this.posBuf);
        gl.enableVertexAttribArray(aPos);
        gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, 0, 0);

        const aNorm = gl.getAttribLocation(prog, "aNorm");
        if (aNorm >= 0) {
          gl.bindBuffer(gl.ARRAY_BUFFER, this.normBuf);
          gl.enableVertexAttribArray(aNorm);
          gl.vertexAttribPointer(aNorm, 3, gl.FLOAT, false, 0, 0);
        }

        if (hasUv) {
          const aUv = gl.getAttribLocation(prog, "aUv");
          gl.bindBuffer(gl.ARRAY_BUFFER, this.uvBuf);
          gl.enableVertexAttribArray(aUv);
          gl.vertexAttribPointer(aUv, 2, gl.FLOAT, false, 0, 0);
        }
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.idxBuf);
      };

      // 1. Atmospheric outer halo (rendered behind with back-face culling inverted)
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
      gl.depthMask(false);
      gl.cullFace(gl.FRONT);
      gl.useProgram(this.haloProg);
      bindSphereAttribs(this.haloProg, false);
      const haloScale = mat4Scale(1.135);
      const haloMV = mat4Multiply(mats.mv, haloScale);
      const haloMVP = mat4Multiply(mats.proj, haloMV);
      gl.uniformMatrix4fv(gl.getUniformLocation(this.haloProg, "uMV"), false, haloMV);
      gl.uniformMatrix4fv(gl.getUniformLocation(this.haloProg, "uMVP"), false, haloMVP);
      gl.drawElements(gl.TRIANGLES, this.indexCount, gl.UNSIGNED_SHORT, 0);

      // 2. Main Earth sphere
      gl.disable(gl.BLEND);
      gl.depthMask(true);
      gl.cullFace(gl.BACK);
      gl.useProgram(this.earthProg);
      bindSphereAttribs(this.earthProg, true);
      gl.uniformMatrix4fv(gl.getUniformLocation(this.earthProg, "uMV"), false, mats.mv);
      gl.uniformMatrix4fv(gl.getUniformLocation(this.earthProg, "uMVP"), false, mats.mvp);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, this.colorTex);
      gl.uniform1i(gl.getUniformLocation(this.earthProg, "uColorMap"), 0);

      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, this.specTex);
      gl.uniform1i(gl.getUniformLocation(this.earthProg, "uSpecMap"), 1);

      gl.drawElements(gl.TRIANGLES, this.indexCount, gl.UNSIGNED_SHORT, 0);

      // 3. Drifting 3D clouds sphere
      if (this.showClouds) {
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        gl.depthMask(false);
        gl.useProgram(this.cloudProg);
        bindSphereAttribs(this.cloudProg, true);

        const cloudModel = mat4Multiply(
          mat4Multiply(mats.model, mat4RotateY(this.cloudAngle)),
          mat4Scale(1.018)
        );
        const cloudMV = mat4Multiply(mats.view, cloudModel);
        const cloudMVP = mat4Multiply(mats.proj, cloudMV);
        gl.uniformMatrix4fv(gl.getUniformLocation(this.cloudProg, "uMV"), false, cloudMV);
        gl.uniformMatrix4fv(gl.getUniformLocation(this.cloudProg, "uMVP"), false, cloudMVP);

        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, this.cloudTex);
        gl.uniform1i(gl.getUniformLocation(this.cloudProg, "uCloudMap"), 0);

        gl.drawElements(gl.TRIANGLES, this.indexCount, gl.UNSIGNED_SHORT, 0);
        gl.depthMask(true);
      }
    }

    renderFallback2D(mats) {
      const ctx = this.octx;
      // Compute projected sphere radius on screen
      const center = this.project3D([0, 0, 0], mats.mv, mats.mvp);
      const edge = this.project3D([1, 0, 0], mat4Translate(0, 0, -this.camDist), mat4Multiply(mats.proj, mat4Translate(0, 0, -this.camDist)));
      if (!center || !edge) return;
      const r = Math.abs(edge.x - center.x);

      // Atmosphere glow
      const halo = ctx.createRadialGradient(center.x, center.y, r * 0.9, center.x, center.y, r * 1.18);
      halo.addColorStop(0, "rgba(75, 195, 255, 0.55)");
      halo.addColorStop(1, "rgba(75, 195, 255, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(center.x, center.y, r * 1.18, 0, Math.PI * 2);
      ctx.fill();

      // Ocean disc
      const grad = ctx.createRadialGradient(center.x - r * 0.3, center.y - r * 0.3, r * 0.1, center.x, center.y, r);
      grad.addColorStop(0, "#38b6f2");
      grad.addColorStop(0.7, "#167ec0");
      grad.addColorStop(1, "#0d4a80");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(center.x, center.y, r, 0, Math.PI * 2);
      ctx.fill();

      // Project landmass polygons
      ctx.save();
      ctx.beginPath();
      ctx.arc(center.x, center.y, r, 0, Math.PI * 2);
      ctx.clip();

      const lands = (window.WORLD_MAP_DATA && window.WORLD_MAP_DATA.landmasses) || [];
      for (const poly of lands) {
        let visibleCount = 0;
        const pts = poly.coords.map(([lon, lat]) => {
          const p = this.project3D(latLonToVec3(lat, lon, 1), mats.mv, mats.mvp);
          if (p && p.facing > -0.15) visibleCount++;
          return p;
        });
        if (visibleCount < 3) continue;
        ctx.beginPath();
        let started = false;
        for (const p of pts) {
          if (!p) continue;
          if (!started) {
            ctx.moveTo(p.x, p.y);
            started = true;
          } else {
            ctx.lineTo(p.x, p.y);
          }
        }
        ctx.closePath();
        ctx.fillStyle = poly.color;
        ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,0.4)";
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      ctx.restore();
    }

    renderOverlay(mats, nowSec) {
      const ctx = this.octx;
      ctx.save();
      ctx.scale(this.dpr, this.dpr);
      ctx.clearRect(0, 0, this.width, this.height);

      // Subtle twinkling stars around the edges
      for (const s of this.stars) {
        const tw = 0.35 + 0.65 * Math.sin(nowSec * s.speed + s.phase);
        const sx = s.x * this.width;
        const sy = s.y * this.height;
        // Skip stars behind the globe disc
        const dx = sx - this.width * 0.5;
        const dy = sy - this.height * 0.5;
        const approxR = (this.height * 0.52) / (this.camDist / 2.2);
        if (dx * dx + dy * dy < approxR * approxR * 0.72) continue;
        ctx.fillStyle = `rgba(255, 250, 220, ${(tw * 0.75).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (this.useFallback2D) {
        this.renderFallback2D(mats);
      }

      // 1. Optional Quiz Hint glowing beacon
      if (this.hintRegion) {
        const hp = this.project3D(latLonToVec3(this.hintRegion.lat, this.hintRegion.lon, 1.015), mats.mv, mats.mvp);
        if (hp && hp.facing > 0.05) {
          const pulse = 18 + Math.sin(nowSec * 5) * 8;
          ctx.save();
          ctx.strokeStyle = "rgba(255, 220, 70, 0.9)";
          ctx.lineWidth = 3;
          ctx.setLineDash([6, 4]);
          ctx.beginPath();
          ctx.arc(hp.x, hp.y, pulse, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = "rgba(255, 220, 70, 0.22)";
          ctx.fill();
          ctx.restore();
        }
      }

      // 2. Active Hong Kong Travel 3D Route Arc & Animated Vehicle!
      if (this.activeJourney) {
        this.renderJourney(ctx, mats, nowSec);
      }

      // 3. Interactive 3D Place Pins (Countries, Cities, Towns)
      this.renderPins(ctx, mats, nowSec);

      ctx.restore();
    }

    renderJourney(ctx, mats, nowSec) {
      const j = this.activeJourney;
      const pts = j.points3D.map((v) => this.project3D(v, mats.mv, mats.mvp));

      const colors = {
        plane: { line: "#ffd94a", glow: "rgba(255, 217, 74, 0.8)", emoji: "✈️" },
        car: { line: "#4bf09a", glow: "rgba(75, 240, 154, 0.8)", emoji: "🚗" },
        ship: { line: "#54e8ff", glow: "rgba(84, 232, 255, 0.8)", emoji: "🚢" }
      };
      const cfg = colors[j.mode] || colors.plane;

      // Draw full dotted route guide
      ctx.save();
      ctx.lineCap = "round";
      ctx.lineWidth = j.available ? 3.5 : 2.5;
      ctx.strokeStyle = j.available ? cfg.line : "rgba(255, 130, 130, 0.7)";
      ctx.setLineDash(j.available ? [8, 7] : [4, 8]);
      ctx.lineDashOffset = j.completed ? 0 : -nowSec * 30;
      ctx.beginPath();
      let penDown = false;
      for (const p of pts) {
        if (p && p.facing > -0.1) {
          if (!penDown) {
            ctx.moveTo(p.x, p.y);
            penDown = true;
          } else {
            ctx.lineTo(p.x, p.y);
          }
        } else {
          penDown = false;
        }
      }
      ctx.stroke();

      // Solid glowing traveled segment
      if (j.available) {
        const curIdx = Math.min(pts.length - 1, Math.floor(j.progress * (pts.length - 1)));
        ctx.setLineDash([]);
        ctx.lineWidth = 4.5;
        ctx.shadowColor = cfg.glow;
        ctx.shadowBlur = 12;
        ctx.strokeStyle = "#ffffff";
        ctx.beginPath();
        penDown = false;
        for (let i = 0; i <= curIdx; i++) {
          const p = pts[i];
          if (p && p.facing > -0.05) {
            if (!penDown) {
              ctx.moveTo(p.x, p.y);
              penDown = true;
            } else {
              ctx.lineTo(p.x, p.y);
            }
          } else {
            penDown = false;
          }
        }
        ctx.stroke();

        // Moving animated vehicle icon
        const exactF = j.progress * (pts.length - 1);
        const i0 = Math.min(pts.length - 2, Math.floor(exactF));
        const frac = exactF - i0;
        const p0 = pts[i0];
        const p1 = pts[i0 + 1];
        if (p0 && p1 && p0.facing > -0.05) {
          const vx = p0.x + (p1.x - p0.x) * frac;
          const vy = p0.y + (p1.y - p0.y) * frac;

          // Vehicle halo badge
          ctx.shadowBlur = 14;
          ctx.shadowColor = cfg.glow;
          ctx.fillStyle = "rgba(18, 32, 68, 0.85)";
          ctx.strokeStyle = cfg.line;
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(vx, vy, 18, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          ctx.shadowBlur = 0;
          ctx.font = "20px 'Segoe UI Emoji', 'Apple Color Emoji', sans-serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(cfg.emoji, vx, vy + 1);
        }
      }
      ctx.restore();
    }

    renderPins(ctx, mats, nowSec) {
      const visible = [];
      for (const place of this.places) {
        // Always show Hong Kong + currently selected place
        const alwaysShow = place.isHome || place.id === this.selectedPlaceId;
        if (!alwaysShow) {
          if (this.filterType !== "all" && place.type !== this.filterType) continue;
          if (this.filterContinent !== "all") {
            const matchMain = place.continent === this.filterContinent;
            const matchExtra = Array.isArray(place.extraContinents) && place.extraContinents.includes(this.filterContinent);
            if (!matchMain && !matchExtra) continue;
          }
        }

        const p3 = latLonToVec3(place.lat, place.lon, 1.012);
        const proj = this.project3D(p3, mats.mv, mats.mvp);
        if (!proj || proj.facing <= 0.08) continue;

        // Priority for z-ordering & clutter reduction when zoomed out
        const isSelected = place.id === this.selectedPlaceId;
        const isHovered = place.id === this.hoveredPlaceId;
        let priority = place.type === "country" ? 2 : place.type === "city" ? 1 : 1;
        if (place.isHome) priority = 4;
        if (isSelected) priority = 5;
        if (isHovered) priority = 6;

        visible.push({ place, proj, priority, isSelected, isHovered });
      }

      // Sort back-to-front so front/selected pins draw on top
      visible.sort((a, b) => a.priority - b.priority || a.proj.depth - b.proj.depth);

      // Gentle collision avoidance for labels (pins always remain clickable)
      const placedLabels = [];
      this.screenPins = [];

      for (const item of visible) {
        const { place, proj, isSelected, isHovered } = item;
        const alpha = Math.min(1, (proj.facing - 0.08) / 0.22);
        const baseR = place.isHome
          ? 17
          : place.type === "country"
            ? 14
            : place.type === "city"
              ? 11.5
              : 11;
        const bounce = isSelected ? Math.sin(nowSec * 6) * 2.5 : 0;
        const r = (isSelected || isHovered ? baseR * 1.2 : baseR);
        const py = proj.y - bounce;

        ctx.save();
        ctx.globalAlpha = alpha;

        // Pulsing beacon for Hong Kong or Selected Place
        if (place.isHome || isSelected) {
          const pulseR = r + 5 + ((nowSec * 18) % 14);
          const pulseAlpha = Math.max(0, 1 - ((nowSec * 18) % 14) / 14) * 0.7;
          ctx.strokeStyle = place.isHome
            ? `rgba(255, 214, 70, ${pulseAlpha})`
            : `rgba(110, 240, 255, ${pulseAlpha})`;
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(proj.x, py, pulseR, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Pin bubble colors by place type
        let bg = "#ffffff";
        let border = "#ff7a59";
        if (place.isHome) {
          bg = "#fff6cc";
          border = "#ffb800";
        } else if (place.type === "country") {
          bg = "#ffffff";
          border = "#ff6b6b";
        } else if (place.type === "city") {
          bg = "#e6f6ff";
          border = "#1ca3ec";
        } else if (place.type === "town") {
          bg = "#e9ffe8";
          border = "#2ec26b";
        }

        if (isSelected) {
          border = "#ffd700";
          ctx.shadowColor = "rgba(255, 220, 70, 0.9)";
          ctx.shadowBlur = 14;
        } else {
          ctx.shadowColor = "rgba(0, 0, 0, 0.35)";
          ctx.shadowBlur = 6;
        }

        // Pin circle
        ctx.fillStyle = bg;
        ctx.strokeStyle = border;
        ctx.lineWidth = isSelected ? 3.5 : 2.5;
        ctx.beginPath();
        ctx.arc(proj.x, py, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Crisp colorful SVG flag OR Town house icon inside 3D pin
        ctx.shadowBlur = 0;
        const flagImg = (place.type !== "town" || isSelected) && window.FlagKit
          ? window.FlagKit.getFlagImage(place.flag)
          : null;
        if (flagImg) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(proj.x, py, r - 2.2, 0, Math.PI * 2);
          ctx.clip();
          const fw = (r - 1.5) * 2.55;
          const fh = (r - 1.5) * 2.05;
          ctx.drawImage(flagImg, proj.x - fw / 2, py - fh / 2, fw, fh);
          ctx.restore();
        } else {
          ctx.font = `${Math.round(r * 1.12)}px 'Segoe UI Emoji', 'Apple Color Emoji', sans-serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          const icon = place.type === "town" && !isSelected ? "🏡" : place.flag;
          ctx.fillText(icon, proj.x, py + 1);
        }

        // Visited mini star badge
        if (this.visitedIds.has(place.id) && !place.isHome) {
          ctx.fillStyle = "#ffc400";
          ctx.beginPath();
          ctx.arc(proj.x + r * 0.72, py - r * 0.72, 4.2, 0, Math.PI * 2);
          ctx.fill();
        }

        // Crisp pill label below pin (hide overlapping low-priority labels when zoomed far out)
        const label = place.isHome ? "🏠 香港" : place.nameZh;
        ctx.font = `700 ${isSelected || place.isHome ? 13 : 11.5}px 'Microsoft JhengHei', 'PingFang TC', 'Noto Sans TC', sans-serif`;
        const textW = ctx.measureText(label).width;
        const pillW = textW + 12;
        const pillH = 20;
        const lx = proj.x - pillW / 2;
        const ly = py + r + 4;

        let overlaps = false;
        if (!isSelected && !isHovered && !place.isHome) {
          for (const box of placedLabels) {
            if (lx < box.x + box.w + 2 && lx + pillW + 2 > box.x && ly < box.y + box.h + 2 && ly + pillH + 2 > box.y) {
              overlaps = true;
              break;
            }
          }
        }

        if (!overlaps) {
          placedLabels.push({ x: lx, y: ly, w: pillW, h: pillH });
          ctx.fillStyle = place.isHome
            ? "rgba(255, 174, 0, 0.94)"
            : isSelected
              ? "rgba(255, 86, 120, 0.95)"
              : "rgba(15, 29, 64, 0.82)";
          roundRect(ctx, lx, ly, pillW, pillH, 10);
          ctx.fill();

          ctx.strokeStyle = isSelected ? "#ffe66d" : "rgba(255,255,255,0.28)";
          ctx.lineWidth = 1;
          ctx.stroke();

          ctx.fillStyle = place.isHome ? "#241600" : "#ffffff";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(label, proj.x, ly + pillH / 2 + 0.5);
        }

        ctx.restore();

        this.screenPins.push({
          place,
          x: proj.x,
          y: py,
          radius: r
        });
      }
    }

    loop(now) {
      const dt = Math.min(0.05, (now - this.lastFrameTime) / 1000);
      this.lastFrameTime = now;

      // Update fly-to animation
      if (this.flyAnim) {
        const elapsed = now - this.flyAnim.startTime;
        const t = Math.min(1, elapsed / this.flyAnim.duration);
        // Smooth cubic ease in-out
        const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        this.centerLon = this.flyAnim.startLon + (this.flyAnim.endLon - this.flyAnim.startLon) * ease;
        this.centerLat = this.flyAnim.startLat + (this.flyAnim.endLat - this.flyAnim.startLat) * ease;
        this.camDist = this.flyAnim.startDist + (this.flyAnim.endDist - this.flyAnim.startDist) * ease;
        this.targetCamDist = this.camDist;
        if (t >= 1) {
          this.centerLon = ((this.centerLon + 540) % 360) - 180;
          this.flyAnim = null;
        }
      } else {
        // Smooth zoom damping
        this.camDist += (this.targetCamDist - this.camDist) * Math.min(1, dt * 10);

        if (!this.isDragging) {
          if (this.autoRotate) {
            this.centerLon += dt * 7.5;
          } else {
            this.centerLon += this.velLon;
            this.centerLat = Math.max(-78, Math.min(78, this.centerLat + this.velLat));
            this.velLon *= 0.92;
            this.velLat *= 0.92;
            if (Math.abs(this.velLon) < 0.005) this.velLon = 0;
            if (Math.abs(this.velLat) < 0.005) this.velLat = 0;
          }
          if (this.centerLon > 180) this.centerLon -= 360;
          if (this.centerLon < -180) this.centerLon += 360;
        }
      }

      // Drift clouds slowly
      this.cloudAngle += dt * 0.032;

      // Advance live travel vehicle animation ONCE (no infinite loop; plays once per click!)
      if (this.activeJourney && this.activeJourney.available && !this.activeJourney.completed) {
        this.activeJourney.progress += dt * this.activeJourney.speed;
        if (this.activeJourney.progress >= 1.0) {
          this.activeJourney.progress = 1.0;
          this.activeJourney.completed = true;
          if (this.onJourneyTick) this.onJourneyTick(this.activeJourney);
          if (this.onJourneyArrive) this.onJourneyArrive(this.activeJourney);
        } else if (this.onJourneyTick) {
          this.onJourneyTick(this.activeJourney);
        }
      }

      const mats = this.getMatrices();
      if (!this.useFallback2D && this.gl) {
        this.renderWebGL(mats);
      }
      this.renderOverlay(mats, now / 1000);

      requestAnimationFrame(this.loop);
    }
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  window.WorldGlobeEngine = WorldGlobeEngine;
})();
